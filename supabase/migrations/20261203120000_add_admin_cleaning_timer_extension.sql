alter table public.cleaning_timer_extension_requests
  drop constraint if exists cleaning_timer_extension_requests_minutes_check;
alter table public.cleaning_timer_extension_requests
  add constraint cleaning_timer_extension_requests_minutes_check
  check (minutes between 5 and 240 and minutes % 5 = 0);

create or replace function public.add_cleaning_timer_extension(
  p_service_id uuid,
  p_minutes integer,
  p_reason text default null
) returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_timer public.cleaning_service_timers%rowtype;
  v_service public.services%rowtype;
  v_request_id uuid;
begin
  if private.current_role() not in ('admin','supervisor') then
    raise exception 'Solo Administración o Supervisión puede añadir tiempo';
  end if;
  if p_minutes is null or p_minutes < 5 or p_minutes > 240 or p_minutes % 5 <> 0 then
    raise exception 'El tiempo debe estar entre 5 y 240 minutos, en múltiplos de 5';
  end if;
  select * into v_service from public.services
  where id = p_service_id and company_id = private.current_company_id() for update;
  if not found then raise exception 'Servicio no encontrado'; end if;
  if not private.is_cleaning_service_type(v_service.service_type) then
    raise exception 'La ampliación solo se aplica a servicios de limpieza';
  end if;
  select * into v_timer from public.cleaning_service_timers
  where service_id = p_service_id and company_id = private.current_company_id() for update;
  if not found or v_timer.status <> 'running' then
    raise exception 'No hay un cronómetro activo para este servicio';
  end if;
  insert into public.cleaning_timer_extension_requests(
    company_id,service_id,requested_by,minutes,reason,status,reviewed_by,reviewed_at
  ) values (
    v_timer.company_id,p_service_id,auth.uid(),p_minutes,
    coalesce(nullif(trim(p_reason),''),'Tempo adicional autorizado pela Administração'),
    'approved',auth.uid(),now()
  ) returning id into v_request_id;
  update public.cleaning_service_timers
  set extra_minutes = extra_minutes + p_minutes, updated_at = now()
  where id = v_timer.id;
  insert into public.service_events(company_id,service_id,actor_id,event_type,metadata)
  values (
    v_timer.company_id,p_service_id,auth.uid(),'cleaning_timer_extension_added',
    jsonb_build_object('minutes',p_minutes,'reason',coalesce(nullif(trim(p_reason),''),'Tempo adicional autorizado pela Administração'),'request_id',v_request_id,'source','admin_direct')
  );
  return jsonb_build_object('ok',true,'minutes_added',p_minutes,'request_id',v_request_id);
end;
$$;
revoke all on function public.add_cleaning_timer_extension(uuid,integer,text) from public;
grant execute on function public.add_cleaning_timer_extension(uuid,integer,text) to authenticated;
