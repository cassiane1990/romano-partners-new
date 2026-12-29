create or replace function public.start_cleaning_service_timer(p_service_id uuid)
returns public.cleaning_service_timers
language plpgsql
security definer
set search_path to ''
as $function$
declare
  v_s public.services%rowtype;
  v_count integer;
  v_base integer;
  v_timer public.cleaning_service_timers%rowtype;
begin
  select * into v_s
  from public.services s
  where s.id = p_service_id
    and s.company_id = private.current_company_id()
  for update;

  if not found then
    raise exception 'Servicio no encontrado';
  end if;

  if not private.is_cleaning_service_type(v_s.service_type) then
    raise exception 'El cronómetro solo se aplica a limpieza';
  end if;

  if not (private.current_role() in ('admin','supervisor') or private.is_cleaning_service_worker(p_service_id)) then
    raise exception 'No tiene permiso para iniciar este cronómetro';
  end if;

  if v_s.status not in ('on_the_way','in_progress') then
    raise exception 'El servicio debe estar en camino para iniciar la limpieza';
  end if;

  select count(distinct ep.id) into v_count
  from public.service_team_assignments sta
  join public.employee_profiles ep on ep.id = sta.employee_profile_id
  where sta.service_id = p_service_id
    and sta.company_id = v_s.company_id
    and ep.active = true
    and ep.company_id = v_s.company_id;

  if v_count = 0 and v_s.assigned_employee_id is not null then
    v_count := 1;
  end if;

  if v_count = 0 then
    raise exception 'Asigne al menos un funcionario antes de iniciar';
  end if;

  v_base := case upper(split_part(trim(coalesce(v_s.typology,'')),'-',1))
    when 'T1' then case when v_count >= 2 then 25 else 35 end
    when 'T2' then case when v_count >= 2 then 30 else 45 end
    when 'T3' then case when v_count >= 2 then 40 else 60 end
    when 'T4' then case when v_count >= 2 then 40 else 80 end
    when 'T5' then case when v_count >= 2 then 40 else 80 end
    else null
  end;

  if v_base is null then
    raise exception 'Cronómetro configurado para T1, T2, T3, T4 y T5';
  end if;

  insert into public.cleaning_service_timers(company_id,service_id,started_at,started_by,base_minutes,status)
  values(v_s.company_id,p_service_id,now(),auth.uid(),v_base,'running')
  on conflict(service_id) do nothing;

  select * into v_timer
  from public.cleaning_service_timers
  where service_id = p_service_id;

  if v_s.status = 'on_the_way' then
    update public.services
    set status = 'in_progress',
        started_at = coalesce(started_at,now()),
        started_by = coalesce(started_by,auth.uid()),
        updated_at = now(),
        updated_by = auth.uid(),
        updated_by_at = now()
    where id = p_service_id;
  end if;

  insert into public.service_events(company_id,service_id,actor_id,event_type,metadata)
  values(
    v_s.company_id,
    p_service_id,
    auth.uid(),
    'cleaning_timer_started',
    jsonb_build_object('base_minutes',v_timer.base_minutes,'team_size',v_count)
  );

  return v_timer;
end
$function$;