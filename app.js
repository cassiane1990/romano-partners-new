

const MASTER_PRICES={
 cleaning:[
  {code:"T1-1B",name:"T1 · 1 dormitorio + 1 baño",price:49.71,tax:false},
  {code:"T2-1B",name:"T2 · 2 dormitorios + 1 baño",price:73.20,tax:false},
  {code:"T2-2B",name:"T2 · 2 dormitorios + 2 baños",price:73.20,tax:false},
  {code:"T3-2B",name:"T3 · 3 dormitorios + 2 baños",price:98.93,tax:false},
  {code:"T3-3B",name:"T3 · 3 dormitorios + 3 baños",price:98.93,tax:false},
  {code:"T4-2B",name:"T4 · 4 dormitorios + 2 baños",price:85,tax:false},
  {code:"T4-3B",name:"T4 · 4 dormitorios + 3 baños",price:95,tax:false},
  {code:"T4-4B",name:"T4 · 4 dormitorios + 4 baños",price:110,tax:false},
  {code:"T5",name:"T5 · según propiedad",price:null,tax:false}
 ],
 maintenance:[
  {code:"M1",name:"Mantenimiento · 1ª hora",price:45,tax:true},{code:"M2",name:"2ª hora",price:40,tax:true},
  {code:"M3",name:"3ª hora",price:32,tax:true},{code:"M4",name:"4ª hora",price:30,tax:true},
  {code:"M5",name:"5ª hora",price:29,tax:true},{code:"M6",name:"6ª hora",price:28,tax:true},
  {code:"M7",name:"7ª hora",price:27,tax:true},{code:"URG",name:"Urgencia",price:60,tax:true},
  {code:"NIGHT",name:"Noche / madrugada",price:80,tax:true},{code:"HOL",name:"Domingos y festivos",price:90,tax:true},
 ],
 linen_catalog:[
  {code:"SINGLE",name:"Cama individual / soltero + 1 baño",price:18,tax:true},
  {code:"SINGLE-MULTI",name:"Varias camas individuales",price:12.8,tax:true},
  {code:"KING",name:"Cama casal / king + 1 baño",price:19.42,tax:true},
  {code:"SOFA-S",name:"Sofá cama solteiro + ropa",price:18,tax:true},
  {code:"SOFA-K",name:"Sofá cama casal + ropa",price:19.42,tax:true}
 ],
 amenities_catalog:[
  {code:"KITCHEN",name:"Kit bienvenida cocina",price:2.5,tax:true},
  {code:"SHAMPOO",name:"Kit shampoo + jabón",price:1.5,tax:true},
  {code:"PREMIUM",name:"Kit bienvenida Premium",price:null,tax:true}
 ],
 laundry_catalog:[
  {code:"GT70",name:"Toallas y sábanas · superior a 70 kg",price:3,tax:false},
  {code:"LT70",name:"Toallas y sábanas · inferior a 70 kg",price:3.5,tax:false}
 ]
};
function masterMoney(v){return Number(v||0).toLocaleString("es-ES",{style:"currency",currency:"EUR"})}function serviceUrgencyBadge(x){
 const urgent=String(x?.priority||"").toLowerCase()==="urgent";
 if(!urgent)return "";
 const cleaning=/limp|airbnb|alojamiento|hotel/i.test(String(x?.service_type||""));
 return '<span class="service-urgent-badge">⚠ '+(cleaning?"LIMPIEZA URGENTE":"PRIORIDAD URGENTE")+'</span>';
}
if(!document.getElementById("romanoUrgentStyle")){const st=document.createElement("style");st.id="romanoUrgentStyle";st.textContent="@keyframes romanoUrgentBlink{50%{opacity:.35;transform:scale(.98)}}";document.head.appendChild(st);}

const SERVICE_CLEANING_CATALOG={
 airbnb:{label:"Limpieza Airbnb / Alojamiento Local",basis:"tipologia",tax:false,options:MASTER_PRICES.cleaning.map(p=>({code:p.code,name:p.name,price:p.price}))},
 hotel:{label:"Limpieza hotel 5 estrellas",basis:"consultar",tax:false,options:[{code:"HOTEL-CONSULTA",name:"Hotel 5 estrellas · tarifa a confirmar",price:null}]},
 office:{label:"Limpieza de oficina",basis:"mixto",tax:false,options:[{code:"OFF-PRO",name:"Limpieza profesional de oficina · 18 €/hora",price:18,unit:"hora"},{code:"OFF-REC",name:"Limpieza estándar recurrente · 16 €/hora",price:16,unit:"hora"},{code:"OFF-DEEP",name:"Limpieza profunda · 20 €/hora",price:20,unit:"hora"},{code:"OFF-SPECIAL",name:"Servicio especial / fuera de horario · 22 €/hora",price:22,unit:"hora"},{code:"OFF-DES",name:"Desinfección reforzada · desde 20 €/hora",price:20,unit:"hora"},{code:"OFF-GLASS",name:"Cristales · 5 €/m²",price:5,unit:"m²"},{code:"OFF-INITIAL",name:"Limpieza profunda inicial · 1,50–2,50 €/m²",price:1.5,maxPrice:2.5,unit:"m²",range:true}]},
 postobra:{label:"Limpieza post-obra",basis:"m2",tax:false,options:[{code:"POST-LIGHT",name:"Post-obra ligera · 4,50 €/m²",price:4.5,unit:"m²"},{code:"POST-STANDARD",name:"Post-obra estándar · 5,50 €/m²",price:5.5,unit:"m²"},{code:"POST-INTENSIVE",name:"Post-obra intensiva · 7,00 €/m²",price:7,unit:"m²"},{code:"POST-SPECIAL",name:"Post-obra especial · 8,00–10,00 €/m²",price:8,maxPrice:10,unit:"m²",range:true},{code:"POST-GLASS",name:"Cristales y ventanas post-obra · 3,00–6,00 €/m²",price:3,maxPrice:6,unit:"m²",range:true},{code:"POST-PAINT",name:"Restos de pintura / adhesivo · desde 4,00 €/m²",price:4,unit:"m²"},{code:"POST-CEMENT",name:"Restos de cemento / mortero · desde 5,00 €/m²",price:5,unit:"m²"}]},
 clinic:{label:"Limpieza de clínica",basis:"hora",tax:false,options:[{code:"CLI-PRO",name:"Limpieza profesional de clínica · 20 €/hora",price:20,unit:"hora"},{code:"CLI-DES",name:"Desinfección reforzada · 22 €/hora",price:22,unit:"hora"},{code:"CLI-SPEC",name:"Limpieza especializada · 25 €/hora",price:25,unit:"hora"},{code:"CLI-DEEP",name:"Limpieza profunda inicial · desde 3 €/m²",price:3,unit:"m²"},{code:"CLI-GLASS",name:"Cristales · 4,00–7,00 €/m²",price:4,maxPrice:7,unit:"m²",range:true}]}
};

function buildMasterNav(){
 const groups=[
  ["INICIO",[["dashboard","◈","Dashboard 360"]]],
  ["OPERACIÓN",[["operations","⌖","Centro operativo"],["services","◉","Servicios"],["newservice","＋","Nuevo servicio ▾"],["emergency","🚨","Urgencia 24H"],["calendar","▦","Calendario / Agenda"],["change_requests","⚡","Solicitudes de cambio de horario"],["schedule_requests","▦","Pedidos de alteração de escala"],["maintenance_catalog","€","Catálogo de Mantenimiento"],["cleaning_catalog","🧹","Catálogo de Limpieza"]]],
  ["CLIENTES · PROPIEDADES",[["clients","♙","Clientes"],["properties","⌂","Propiedades / Apartamentos"],["units","▤","Unidades / Áreas"],["prepostos","♙","Representantes"]]],
  ["EQUIPO · JORNADAS",[["employees","♧","Empleados"],["teams","♙","Equipos / Plan mensul"],["journey","◷","Mi Jornada"],["my_schedule","▦","Mi escala mensual"],["locations","◎","Geolocalización / Radar"],["materialsreq","▥","Solicitudes de materiales"],["stock_inventory","📦","Stock de productos y materiales"]]],
  ["SERVICIOS · PRECIOS",[["recurring","↻","Servicios recurrentes"],["quotes","◇","Presupuestos"]]],
  ["FINANZAS",[["profitability","▥","Rentabilidad por tipología"],["finance","€","Finanzas"],["receipts","▧","Recibos / Comprobantes"],["invoices","▤","Facturas"]]],
  ["DOCUMENTOS · COMUNICACIÓN",[["documents","▤","Documentos / Contratos"],["service_history","◷","Histórico de servicios"],["evidence_archive","▣","Arquivo de fotos, vídeos e incidências"],["property_inspections","☑","Inspeção de apartamentos"],["chat","◌","Chat"],["notifications","!","Notificaciones"],["search","⌕","Búsqueda global"]]],
  ["GESTIÓN",[["reports","▥","Informes"],["sync","⇄","Sincronización offline"],["backup","◫","Backup / Recuperación"],["ai","✦","ROMANO IA"],["audit","◫","Auditoría"],["privacy","◇","Privacidad / RGPD"],["security","⌘","Seguridad / MFA"],["profile","◎","Mi perfil"]]]
 ];
 const ok=romanoProfileMaster().allowed;
 let h="";
 groups.forEach(g=>{
  const visible=g[1].filter(i=>(ok.includes(i[0]) || (i[0]==="schedule_requests" && ["admin","supervisor"].includes(role()))) && !(["supervisor","maintenance_technician","employee"].includes(role()) && i[0]==="service_history"));
  if(!visible.length)return;
  h+='<div class="master-group">'+g[0]+'</div>';
  visible.forEach(i=>{
   if(i[0]==="newservice"){
    if(ok.includes("newservice_cleaning")) h+='<button data-page="newservice_cleaning"><span class="nav-icon">🧹</span><span>Crear servicio de limpieza</span></button>';
    if(ok.includes("newservice_maintenance")) h+='<button data-page="newservice_maintenance"><span class="nav-icon">🔧</span><span>Crear servicio de mantenimiento</span></button>';
    if(ok.includes("packs_amenities")) h+='<button data-page="packs_amenities"><span class="nav-icon">📦</span><span>Solicitar pack ropa</span></button>';
    return;
   }
   h+='<button data-page="'+i[0]+'"><span class="nav-icon">'+i[1]+'</span><span>'+i[2]+'</span></button>';
  });
 });
 $("masterNav").innerHTML=h;
 document.querySelectorAll("#masterNav button").forEach(b=>b.onclick=()=>openPage(b.dataset.page));
}
async function renderDashboardMaster(){
 const name=currentProfile?.full_name||currentUser?.email||"equipo";updateDate();
 let counts=[0,0,0,0,0,0,0];
 if(!demoMode) counts=await Promise.all(["services","clients","properties","employee_profiles","notifications","invoices","stock_items"].map(count));
 else counts=[5,3,4,16,4,4,18];
 $("content").innerHTML='<div class="master-hero"><h1>'+greeting()+', '+esc(name)+'</h1><p>ROMANO PARTNERS · gestión empresarial, limpieza premium, mantenimiento y operación en tiempo real.</p><div class="master-sign">PROPIEDADES IMPECABLES</div></div><div class="master-kpis">'+[
 ["Servicios hoy",counts[0]],["Clientes",counts[1]],["Propiedades",counts[2]],["Profesionales",counts[3]],["Alertas",counts[4]],["Facturado",canSeeFinance()?counts[5]:"—"],["Stock",counts[6]]
 ].map(x=>'<div class="master-kpi"><small>'+x[0]+'</small><strong>'+x[1]+'</strong></div>').join("")+'</div><div class="master-cols"><div class="panel"><div class="panel-head"><div><h3>Operación en vivo</h3><div class="muted">Mapa · radar · estados operacionais</div></div><button class="btn" onclick="openPage(\'locations\')">Radar</button></div><div id="masterMap" class="master-map"></div></div><div class="panel"><div class="panel-head"><div><h3>Equipe ativa</h3><div class="muted">3D operacional</div></div></div><div class="master-team"><div class="master-person"><div class="p3d staff3d female-clean">👩🏻‍🧹</div><b>Limpeza</b><small>En camino</small></div><div class="master-person"><div class="p3d staff3d male-maint">👨🏻‍🔧</div><b>Mantenimiento</b><small>En curso</small></div><div class="master-person"><div class="p3d staff3d female-super">👩🏻‍💼</div><b>Supervisión</b><small>Supervisado</small></div><div class="master-person"><div class="p3d staff3d male-paint">👨🏻‍🎨</div><b>Pintura</b><small>Disponible</small></div></div></div></div><div class="cols"><div class="panel"><div class="panel-head"><h3>Acciones rápidas</h3></div><div class="actions"><button class="btn gold" onclick="openPage(\'newservice\')">＋ Nuevo servicio ▾</button><button class="btn" onclick="openPage(\'properties\')">＋ Propiedad</button><button class="btn" onclick="openPage(\'journey\')">◷ Jornada</button><button class="btn" onclick="openPage(\'documents\')">▤ Documento</button><button class="btn" onclick="openPage(\'chat\')">◌ Chat</button></div></div><div class="panel"><div class="panel-head"><h3>ROMANO IA</h3><span class="pill">Análise</span></div><p class="muted">Conflitos, dispatch, stock e alertas a partir de dados registrados.</p><button class="btn gold" onclick="openPage(\'ai\')">Abrir IA</button></div></div>';
 await renderAdminCleaningTimers();
 if(window.L){const m=L.map("masterMap").setView([40.4168,-3.7038],12);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(m);if(demoMode){[[40.4168,-3.7038,"👩🏻‍🧹 Limpieza · DEMO"],[40.421,-3.69,"👨🏻‍🔧 Mantenimiento · DEMO"],[40.405,-3.72,"👩🏻‍💼 Supervisão · DEMO"]].forEach(p=>L.marker([p[0],p[1]]).addTo(m).bindPopup(p[2]))}else{const r=await sb.from("employee_locations").select("profile_id,latitude,longitude,recorded_at").order("recorded_at",{ascending:false}).limit(30);const seen={};(r.data||[]).forEach(x=>{if(seen[x.profile_id])return;seen[x.profile_id]=1;L.marker([x.latitude,x.longitude]).addTo(m).bindPopup("Última atualização: "+romanoMadridLabel(x.recorded_at))})}}
}

async function renderAdminCleaningTimers(){
 if(!["admin","supervisor"].includes(role())||demoMode)return;
 if(window.__romanoAdminTimerRefresh)clearInterval(window.__romanoAdminTimerRefresh);
 if(window.__romanoAdminTimerTick)clearInterval(window.__romanoAdminTimerTick);
 const host=document.getElementById("content");if(!host)return;
 const q=await sb.from("cleaning_service_timers").select("id,service_id,started_at,base_minutes,extra_minutes,status").eq("status","running").order("started_at",{ascending:true}).limit(100);
 if(q.error){console.warn("Admin cleaning timers:",q.error.message);return}
 const timers=q.data||[];
 if(!timers.length){const old=document.getElementById("romanoAdminCleaningTimers");if(old)old.remove();return}
 const ids=[...new Set(timers.map(t=>t.service_id).filter(Boolean))];
 const [sr,ar]=await Promise.all([
  sb.from("services").select("id,code,typology,service_type,assigned_employee_id,property_id,status").in("id",ids),
  sb.from("service_team_assignments").select("service_id,employee_profile_id").in("service_id",ids).eq("company_id",currentProfile.company_id)
 ]);
 if(sr.error){console.warn("Admin timer services:",sr.error.message);return}
 const services=sr.data||[],smap=Object.fromEntries(services.map(x=>[x.id,x]));
 const employeeProfileIds=[...new Set((ar.data||[]).map(x=>x.employee_profile_id).filter(Boolean))];
 const assignedProfileIds=[...new Set(services.map(x=>x.assigned_employee_id).filter(Boolean))];
 const propertyIds=[...new Set(services.map(x=>x.property_id).filter(Boolean))];
 const [er,ar2,pr]=await Promise.all([
  employeeProfileIds.length?sb.from("employee_profiles").select("id,profile_id,full_name,employee_code").in("id",employeeProfileIds).eq("company_id",currentProfile.company_id):Promise.resolve({data:[]}),
  assignedProfileIds.length?sb.from("employee_profiles").select("id,profile_id,full_name,employee_code").in("profile_id",assignedProfileIds).eq("company_id",currentProfile.company_id):Promise.resolve({data:[]}),
  propertyIds.length?sb.from("properties").select("id,name,code").in("id",propertyIds).eq("company_id",currentProfile.company_id):Promise.resolve({data:[]})
 ]);
 const employees=[...new Map([...(er.data||[]),...(ar2.data||[])].map(e=>[e.id,e])).values()],props=pr.data||[];
 const emById=Object.fromEntries(employees.map(e=>[e.id,e])),emByProfile=Object.fromEntries(employees.map(e=>[e.profile_id,e]));
 const propMap=Object.fromEntries(props.map(p=>[p.id,p]));
 const teamByService={};(ar.data||[]).forEach(a=>{(teamByService[a.service_id]||(teamByService[a.service_id]=[])).push(emById[a.employee_profile_id]?.full_name||"Equipa")});
 const rows=timers.filter(t=>smap[t.service_id]).map(t=>{
  const service=smap[t.service_id],assigned=emByProfile[service.assigned_employee_id]||emById[service.assigned_employee_id];
  const names=[assigned?.full_name,...(teamByService[t.service_id]||[])].filter(Boolean);
  return {timer:t,service,employee:[...new Set(names)].join(", ")||"Funcionária não identificada",property:propMap[service.property_id]?.name||propMap[service.property_id]?.code||"Propriedade"};
 });
 if(!rows.length)return;
 const old=document.getElementById("romanoAdminCleaningTimers");if(old)old.remove();
 const html='<section id="romanoAdminCleaningTimers" class="panel" style="margin:14px 0;border:1px solid #d8c6a5"><div class="panel-head"><div><h3>⏱ Cronómetros das limpezas</h3><div class="muted">Acompanhamento em tempo real · os registos permanecem na ficha de cada serviço</div></div><span class="pill">'+rows.length+' em andamento</span></div><div style="display:grid;gap:10px">'+rows.map((r,i)=>{
  const t=r.timer,deadline=new Date(t.started_at).getTime()+(Number(t.base_minutes||0)+Number(t.extra_minutes||0))*60000,overdue=Date.now()>deadline;
  return '<button type="button" class="romano-admin-timer-row" data-timer-index="'+i+'" onclick="viewService(\''+r.service.id+'\')" style="width:100%;text-align:left;border:1px solid '+(overdue?'#c62828':'#e5dac8')+';border-radius:12px;padding:12px;background:'+(overdue?'#fff0f0':'#fffdf9')+';cursor:pointer;color:inherit"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><b>'+esc(r.service.code||"Servicio")+' · '+esc(r.service.typology||"Limpeza")+'</b><strong class="romano-admin-timer-status" style="color:'+(overdue?'#b71c1c':'#9b7436')+'">'+(overdue?'🔴 TEMPO ESGOTADO':'EM ANDAMENTO')+'</strong></div><div style="margin-top:5px;font-size:13px;color:#62584b">'+esc(r.employee)+' · '+esc(r.property)+'</div><div style="display:flex;gap:18px;flex-wrap:wrap;margin-top:8px"><span>Tempo realizado: <b class="romano-admin-elapsed" data-start="'+esc(t.started_at)+'" style="font-variant-numeric:tabular-nums">--:--:--</b></span><span>Previsto: <b>'+Number(t.base_minutes||0)+Number(t.extra_minutes||0)+' min</b></span><span class="romano-admin-overdue" style="color:#b71c1c;font-weight:700"></span></div><div style="font-size:11px;color:#81776b;margin-top:5px">Início: '+new Date(t.started_at).toLocaleString("es-ES")+' · Clique para abrir a limpeza</div></button>';
 }).join("")+'</div></section>';
 const anchor=host.querySelector(".master-cols");if(anchor)anchor.insertAdjacentHTML("beforebegin",html);else host.insertAdjacentHTML("afterbegin",html);
 const tick=()=>{document.querySelectorAll("#romanoAdminCleaningTimers .romano-admin-timer-row").forEach(row=>{
  const el=row.querySelector(".romano-admin-elapsed");if(!el)return;
  const start=new Date(el.dataset.start).getTime(),elapsed=Math.max(0,Math.floor((Date.now()-start)/1000));
  el.textContent=Math.floor(elapsed/3600).toString().padStart(2,"0")+":"+Math.floor(elapsed%3600/60).toString().padStart(2,"0")+":"+String(elapsed%60).padStart(2,"0");
  const i=Number(row.dataset.timerIndex),t=rows[i]?.timer;if(!t)return;
  const deadline=start+(Number(t.base_minutes||0)+Number(t.extra_minutes||0))*60000,overdue=Date.now()>deadline;
  row.style.borderColor=overdue?"#c62828":"#e5dac8";row.style.background=overdue?"#fff0f0":"#fffdf9";
  const status=row.querySelector(".romano-admin-timer-status");if(status){status.textContent=overdue?"🔴 TEMPO ESGOTADO":"EM ANDAMENTO";status.style.color=overdue?"#b71c1c":"#9b7436";}
  const over=row.querySelector(".romano-admin-overdue");if(over)over.textContent=overdue?"Atraso: "+Math.floor((Date.now()-deadline)/60000)+" min":"";
 });};
 tick();window.__romanoAdminTimerTick=setInterval(tick,1000);
 window.__romanoAdminTimerRefresh=setInterval(()=>{if(document.getElementById("romanoAdminCleaningTimers"))renderAdminCleaningTimers();else{clearInterval(window.__romanoAdminTimerRefresh);clearInterval(window.__romanoAdminTimerTick)}},15000);
}

async function renderDashboardReference(){
 if(role()==="client"){
  const name=currentProfile?.full_name||currentUser?.email||"Rita";
  let services=[],properties=[],alerts=[];
  if(demoMode){
   services=DEMO_SERVICES.filter(s=>s.client_id===currentProfile?.id||s.client_id==="demo-client"||!s.client_id).slice(0,5);
   properties=DEMO_PROPERTIES.slice(0,12);
   alerts=[];
  }else{
   const [sr,pr,nr]=await Promise.all([
    sb.from("services").select("id,code,service_type,typology,status,scheduled_at,priority").order("scheduled_at",{ascending:true}).limit(5),
    sb.from("properties").select("id,name,address,city").order("created_at",{ascending:false}).limit(12),
    sb.from("notifications").select("id").order("created_at",{ascending:false}).limit(20)
   ]);
   services=sr.data||[];properties=pr.data||[];alerts=nr.data||[];
  }
  const statusLabel={requested:"Solicitado",scheduled:"Programado",on_the_way:"En camino",in_progress:"Iniciado",paused:"Pausado",supervised:"Supervisado",completed:"Finalizado",approved:"Aprobado",rejected:"Rechazado"};
  const avatar=(s)=>{
   const t=String(s?.service_type||"").toLowerCase();
   const cls=t.includes("pint")?"male-paint":(t.includes("manten")||t.includes("electric")||t.includes("plumb")?"male-maint":"female-clean");
   const face=cls==="female-clean"?"👩🏻‍🧹":"👨🏻‍🔧";
   return '<div class="client-avatar staff3d '+cls+'">'+face+'</div>';
  };
  const rows=services.map((s,i)=>'<div class="dash-service"><div class="dash-avatar">'+avatar(s)+'</div><div><b>'+esc(s.service_type||"Servicio")+'</b><small>⌖ '+esc(s.typology||"—")+'</small><small>⌂ '+esc(s.code||"")+'</small></div><div><div class="dash-time">'+(s.scheduled_at?romanoMadridTimeLabel(s.scheduled_at):"—")+'</div><span class="dash-pill dp-work client-live-status"><i class="live-dot"></i>'+esc(statusLabel[s.status]||s.status||"Pendiente")+'</span></div></div>').join("");
  $("content").innerHTML='<div class="dashboard-shell"><div class="dashboard-header"><div class="dashboard-welcome"><h1>☼&nbsp; '+esc(greeting())+', '+esc(name.split("@")[0])+'</h1><p>Que hoy sea más un día de conquistas.</p><div class="verse">“Todo lo que haga, hágalo de corazón, como para el Señor y no para los hombres.”<br><span>Colosenses 3:23</span></div></div><div class="dashboard-actions"><input id="dashSearch" class="dash-search" placeholder="⌕  Buscar..."><button id="dashBell" class="dash-bell">♟<i>'+alerts.length+'</i></button><div class="dash-brand-badge"><strong>♛ R</strong><small>ROMANO PARTNERS</small></div></div></div><div class="dash-hero"><div class="dash-hero-copy"><div class="eyebrow">ROMANO PROPERTY CARE · MANAGEMENT</div><h2>PROPIEDADES IMPECABLES<br>CLIENTE SATISFECHO</h2><p>Excelencia en cada detalle · seguimiento de sus servicios</p></div><div class="room-art"><div class="room-window"></div><div class="room-sofa"></div><div class="room-table"></div><div class="room-plant">🌿</div></div></div><div class="dash-kpis"><div class="dash-kpi"><div class="ki">▣</div><div><small>Mis servicios</small><strong>'+services.length+'</strong><em>Programados</em></div></div><div class="dash-kpi"><div class="ki">⌂</div><div><small>Mis propiedades</small><strong>'+properties.length+'</strong><em>Registradas</em></div></div><div class="dash-kpi"><div class="ki">◷</div><div><small>En seguimiento</small><strong>'+services.filter(s=>["on_the_way","in_progress","paused","supervised"].includes(s.status)).length+'</strong><em>En operación</em></div></div><div class="dash-kpi"><div class="ki">!</div><div><small>Alertas</small><strong>'+alerts.length+'</strong><em>Actualizadas</em></div></div><div class="dash-kpi"><div class="ki">＋</div><div><small>Nueva solicitud</small><strong>+</strong><em>Solicitar servicio</em></div></div><div class="dash-kpi"><div class="ki">✓</div><div><small>Estado</small><strong>OK</strong><em>Cuenta activa</em></div></div></div><div class="dash-grid"><div class="dash-card"><div class="dash-card-head"><h3>♧ Mis servicios</h3><span id="dashAll">Ver todos</span></div><div class="dash-list">'+(rows||'<div class="empty">No hay servicios.</div>')+'</div><div class="dash-quick"><button class="primary-q" data-go="newservice">＋<br>Nuevo servicio ▾</button><button data-go="properties">⌂<br>Mis propiedades</button><button data-go="notifications">!<br>Alertas</button><button data-go="documents">▤<br>Documentos</button></div></div><div class="dash-card"><div class="dash-card-head"><h3>⌂ Mis propiedades</h3><span>Privado</span></div><div class="dash-next">'+(properties.slice(0,4).map((p,i)=>'<div class="next-row"><div class="next-time">⌂</div><div><b>'+esc(p.name||"Propiedad")+'</b><small>'+esc(p.city||p.address||"")+'</small></div><div class="next-arrow">›</div></div>').join("")||'<div class="empty">No hay propiedades.</div>')+'</div></div><div><div class="dash-card"><div class="dash-card-head"><h3>▣ Próximos servicios</h3><span id="dashAgenda">Ver agenda</span></div><div class="dash-next">'+services.slice(0,4).map(s=>'<div class="next-row"><div class="next-time">'+(s.scheduled_at?romanoMadridTimeLabel(s.scheduled_at):"—")+'</div><div><b>'+esc(s.service_type||"Servicio")+' '+esc(s.typology||"")+'</b><small>'+esc(statusLabel[s.status]||s.status||"Pendiente")+'</small></div><div class="next-arrow">›</div></div>').join("")+'</div></div><div class="dash-support"><div class="wa">◉</div><b>Soporte rápido</b><small>Hable con el equipo</small><button id="dashChat">Abrir comunicación →</button></div></div></div>';
  document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>openPage(b.dataset.go));
  $("dashSearch").onkeydown=e=>{if(e.key==="Enter")openPage("search")};
  $("dashBell").onclick=()=>openPage("notifications");$("dashAll").onclick=()=>openPage("services");$("dashAgenda").onclick=()=>openPage("calendar");$("dashChat").onclick=()=>openPage("chat");
  return;
 }
 if(!demoMode){return renderDashboardMaster();}
 const name=currentProfile?.full_name||currentUser?.email||"Rita";
 const services=DEMO_SERVICES.slice(0,5);
 const faces=["👩🏻‍🧹","👩🏻‍🧹","👩🏻‍💼","👨🏻‍🎨","👨🏻‍🔧"];
 const places=["Apartamento T2 · Málaga","Villa T4 · Marbella","Apartamento T1 · Madrid","Pintura · Madrid Centro","Clínica · Retiro"];
 const rows=services.map((s,i)=>'<div class="dash-service"><div class="dash-avatar">'+faces[i]+'</div><div><b>'+esc(s.employee_name||["Ana Silva","Carla Santos","Laura Mendes","Pedro Costa","João Martins"][i])+'</b><small>⌖ '+esc(s.service_type)+' · '+esc(s.typology)+'</small><small>⌂ '+places[i]+'</small></div><div><div class="dash-time">'+romanoMadridTimeLabel(s.scheduled_at)+'</div><span class="dash-pill '+(s.status==="on_the_way"?"dp-way":s.status==="supervised"?"dp-super":s.status==="completed"?"dp-done":"dp-work")+'">'+esc(statusNames[s.status])+'</span></div></div>').join("");
 const next=services.slice(0,4).map((s,i)=>'<div class="next-row"><div class="next-time">'+romanoMadridTimeLabel(s.scheduled_at)+'</div><div><b>'+esc(s.service_type)+' '+esc(s.typology)+'</b><small>'+["Madrid Centro","Salamanca","Chamberí","Clínica · Retiro"][i]+'</small></div><div class="next-arrow">›</div></div>').join("");
 $("content").innerHTML='<div class="dashboard-shell"><div class="dashboard-header"><div class="dashboard-welcome"><h1>☼&nbsp; '+esc(greeting())+', '+esc(name.split("@")[0])+'</h1><p>Que hoy sea más un día de conquistas.</p><div class="verse">“Todo lo que fizer, faça de coração, como para el Señor y no para los hombres.”<br><span>Colossenses 3:23</span></div></div><div class="dashboard-actions"><input id="dashSearch" class="dash-search" placeholder="⌕  Buscar..."><button id="dashBell" class="dash-bell">♟<i>3</i></button><div class="dash-brand-badge"><strong>♛ R</strong><small>ROMANO PARTNERS</small></div></div><div class="dashboard-date">miércoles, 23 de septiembre<strong>08:24</strong></div></div><div class="dash-hero"><div class="dash-hero-copy"><div class="eyebrow">ROMANO PROPERTY CARE · MANAGEMENT</div><h2>PROPIEDADES IMPECABLES<br>CLIENTES SATISFECHOS</h2><p>Excelencia en cada detalle · operación 5★ en tiempo real</p></div><div class="room-art"><div class="room-window"></div><div class="room-sofa"></div><div class="room-table"></div><div class="room-plant">🌿</div></div></div><div class="dash-kpis"><div class="dash-kpi"><div class="ki">▣</div><div><small>Servicios hoy</small><strong>8</strong><em>3 en andamento</em></div></div><div class="dash-kpi"><div class="ki">♟</div><div><small>Clientes</small><strong>5</strong><em>Activos</em></div></div><div class="dash-kpi"><div class="ki">⌂</div><div><small>Propiedades</small><strong>12</strong><em>En servicio</em></div></div><div class="dash-kpi"><div class="ki">♧</div><div><small>Funcionarios</small><strong>16</strong><em>Disponibles</em></div></div><div class="dash-kpi"><div class="ki">€</div><div><small>Facturado (mes)</small><strong>€ 4.250</strong><em>↑ 12%</em></div></div><div class="dash-kpi"><div class="ki">◷</div><div><small>Pendientes</small><strong>2</strong><em style="color:#b94c3d">Atención</em></div></div></div><div class="dash-grid"><div class="dash-card"><div class="dash-card-head"><h3>♧ Servicios en tiempo real</h3><span id="dashAll">Ver todos</span></div><div class="dash-list">'+rows+'</div><div class="dash-quick"><button class="primary-q" data-go="newservice">＋<br>Nuevo servicio ▾</button><button data-go="properties">⌂<br>Nueva propiedad</button><button data-go="clients">♙<br>Nuevo cliente</button><button data-go="employees">♧<br>Nuevo funcionario</button></div></div><div class="dash-card"><div class="dash-card-head"><h3>⌖ Mapa de la equipe</h3><span>🟢 Tiempo real</span></div><div class="dash-map-wrap"><div id="dashMap" class="dash-map"></div></div></div><div><div class="dash-card"><div class="dash-card-head"><h3>▣ Próximos servicios</h3><span id="dashAgenda">Ver agenda</span></div><div class="dash-next">'+next+'</div></div><div class="dash-devotional"><h4>▣ Devocional del día</h4><p>“Confía en el Señor todo lo que haces, y tus planes serán bien-sucedidos.”</p><small>Proverbios 16:3</small></div></div></div><div class="dash-bottom"><div class="dash-brand-panel"><strong>Excelencia<br>en cada detalle</strong><span>♛ R</span><small>ROMANO PROPERTY CARE · MANAGEMENT</small><div class="dash-cleaner">👩🏻‍🧹</div></div><div class="dash-support"><div class="wa">◉</div><b>Soporte rápido</b><small>Hable con el equipo</small><button id="dashChat">Abrir comunicación →</button></div></div></div>';
 document.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>openPage(b.dataset.go));
 $("dashSearch").onkeydown=e=>{if(e.key==="Enter")openPage("search")};$("dashBell").onclick=()=>openPage("notifications");$("dashAll").onclick=()=>openPage("services");$("dashAgenda").onclick=()=>openPage("calendar");$("dashChat").onclick=()=>openPage("chat");
 if(window.L){const m=L.map("dashMap").setView([40.4168,-3.7038],12);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(m);[[40.425,-3.695,"Ana Silva · A camino"],[40.415,-3.69,"Pedro Costa · En servicio"],[40.405,-3.72,"Laura Mendes · Supervisado"]].forEach(p=>L.marker([p[0],p[1]]).addTo(m).bindPopup(p[2]));}
}
async function rejectServiceRequest(id){
 if(!["admin","supervisor","employee","maintenance_technician"].includes(role()))return;
 if(!confirm("Recusar este pedido?"))return;
 const q=await sb.rpc("admin_reject_service_request",{p_service_id:id});
 if(q.error){toast("No se pudo rechazar: "+q.error.message);return}
 toast("Pedido rechazado.");await renderServicesMaster();
}
async function acceptServiceRequest(id){
 if(role()!=="supervisor"){toast("Solo el Supervisor puede aceptar solicitudes de servicio.");return}
 if(!id)return;
 if(!confirm("Aceptar esta solicitud de servicio?"))return;
 const q=await sb.rpc("admin_accept_service_request",{p_service_id:id});
 if(q.error){toast("No se pudo aceptar: "+q.error.message);return}
 toast("✓ Solicitud aceptada. Ahora queda pendiente de designación.");
 await renderServicesMaster();
}
async function acceptAssignedService(serviceId){
 if(!["employee","maintenance_technician"].includes(role())){toast("Solo el funcionario puede aceptar.");return}
 const r=await sb.rpc("employee_accept_service_assignment",{p_service_id:serviceId});
 if(r.error){toast("No se pudo aceptar: "+r.error.message);return}
 toast("✓ Servicio aceptado. Estado: A camino.");
 if(window.__romanoCurrentPage==="service_journey")await renderServiceJourneyBoard();else if(window.__romanoCurrentPage==="journey")await renderJourneyMaster();else await renderServicesMaster();
}
async function openServiceAssignment(serviceId){
 if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede designar.");return}
 const s=await sb.from("services").select("id,code,property_id,service_type,priority,scheduled_at,status,assigned_employee_id").eq("id",serviceId).single();
 if(s.error){toast(s.error.message);return}
 if(!["requested","scheduled"].includes(s.data.status)){toast("El servicio ya no está disponible para designación.");return}
 const [pr,er,lr]=await Promise.all([
   sb.from("properties").select("id,name,code,latitude,longitude").eq("id",s.data.property_id).maybeSingle(),
   sb.from("profiles").select("id,full_name,email,role").eq("company_id",currentProfile.company_id).in("role",["employee","maintenance_technician"]).eq("active",true).order("full_name"),
   sb.from("employee_locations").select("profile_id,latitude,longitude,recorded_at").eq("company_id",currentProfile.company_id).order("recorded_at",{ascending:false}).limit(500)
 ]);
 if(er.error){toast(er.error.message);return}
 const prop=pr.data, latest={};
 (lr.data||[]).forEach(x=>{if(!latest[x.profile_id])latest[x.profile_id]=x});
 const rad=x=>x*Math.PI/180;
 const dist=(a,b,c,d)=>{if([a,b,c,d].some(v=>v==null)||prop?.latitude==null||prop?.longitude==null)return null;const R=6371,la1=rad(prop.latitude),la2=rad(c),dl=rad(c)-la1,dlo=rad(d)-rad(prop.longitude);const h=Math.sin(dl/2)**2+Math.cos(la1)*Math.cos(la2)*Math.sin(dlo/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
 const maintenanceService=privateMaintenanceServiceType(s.data.service_type);
 const employees=(er.data||[]).filter(e=>maintenanceService?e.role==="maintenance_technician":e.role==="employee").map(e=>({...e,location:latest[e.id]||null,distance:latest[e.id]?dist(prop?.latitude,prop?.longitude,latest[e.id].latitude,latest[e.id].longitude):null})).sort((a,b)=>{const ac=a.id===s.data.assigned_employee_id?0:1,bc=b.id===s.data.assigned_employee_id?0:1;return ac-bc||(a.distance==null?1:b.distance==null?-1:a.distance-b.distance)});
 const isMaintenance=privateMaintenanceServiceType(s.data.service_type);
 const dispatchRole=isMaintenance?"Técnicos de Mantenimiento":"Funcionarios de Limpieza";
 const dispatchTitle=isMaintenance?(s.data.priority==="urgent"?"🚨 Designar Técnico · URGENCIA 24H · ":"🔧 Designar Técnico de Mantenimiento · "):"🧹 Designar Funcionario de Limpieza · ";
 openModal(dispatchTitle+esc(s.data.code),
   '<div class="notice"><strong>Tipo de servicio:</strong> '+(isMaintenance?"🔧 MANTENIMIENTO":"🧹 LIMPIEZA")+(s.data.priority==="urgent"?' · <strong style="color:#b00020">🚨 URGENCIA</strong>':"")+'<br><strong>Propiedad:</strong> '+esc(prop?.name||prop?.code||"—")+'<br><strong>Horario:</strong> '+esc(s.data.scheduled_at?romanoMadridLabel(s.data.scheduled_at):"—")+'</div>'+
   (s.data.assigned_employee_id?'<div class="notice" style="margin:10px 0"><strong>⚠️ Este servicio ya tiene una designación pendiente.</strong><br>Puede mantenerla o <strong>designar otro profesional</strong>. Esto no bloquea la designación de otros servicios.</div>':'')+
   '<div class="muted" style="margin:10px 0"><strong>'+dispatchRole+' activos</strong> · primero aparece el profesional actualmente designado y después los demás. Puede designar cada servicio de forma independiente. La designación no inicia el servicio: el profesional aún debe aceptar.</div>'+
   '<div>'+(employees.length?employees.map(e=>'<div class="panel" style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;border:'+(e.id===s.data.assigned_employee_id?'2px solid #c59643':'1px solid #eadfce')+'"><div><strong>'+esc(e.full_name||e.email||"Funcionario")+'</strong>'+(e.id===s.data.assigned_employee_id?'<span class="pill" style="margin-left:8px">ACTUAL</span>':'')+'<div class="muted">'+(e.distance!=null?e.distance.toFixed(1)+" km da propriedade":"Localização GPS no disponible")+(e.location?.recorded_at?" · "+romanoMadridTimeLabel(e.location.recorded_at):"")+'</div></div><button class="btn '+(e.id===s.data.assigned_employee_id?'':'gold')+'" onclick="assignServiceEmployee(\''+s.data.id+'\',\''+e.id+'\')">'+(e.id===s.data.assigned_employee_id?'Mantener':'Designar')+'</button></div>').join(""):'<div class="empty">Nenhum funcionario ativo disponível.</div>')+'</div>');
}
async function assignServiceEmployee(serviceId,employeeId,force=false){
 if(!["admin","supervisor"].includes(role()))return;
 const r=await sb.rpc("assign_service_employee",{p_service_id:serviceId,p_employee_id:employeeId,p_force:force});
 if(r.error){
   const msg=String(r.error.message||"");
   if(msg.startsWith("DIVERGENCIA_HORARIO:")&&!force){
     const detail=msg.replace("DIVERGENCIA_HORARIO:","").trim();
     if(confirm("⚠️ Divergência de horário.\\n\\n"+detail+"\\n\\n¿Desea usar DESIGNAR EXTRA y enviarlo de todos modos para el funcionario?")){
       return assignServiceEmployee(serviceId,employeeId,true);
     }
   }
   toast("No fue posible designar: "+msg.replace("DIVERGENCIA_HORARIO:","").trim());return
 }
 closeModal();toast(r.data?.extra?"✓ Designación EXTRA enviada. El funcionario verá o conflito e decidirá se pode aceitar.":"✓ Funcionario designado. Aguardando aceitação dele.");await renderServicesMaster();
}
function privateMaintenanceServiceType(v){return /manten|pint|electric|fontan|hidraulic|hydraulic|silic|monta|instal|repar/i.test(String(v||""))}
function serviceTypeLabel(v){
 const m={limpieza_alojamiento:"Limpieza alojamiento",limpieza_hotel_5_estrellas:"Limpieza hotel 5★",oficina:"Limpieza oficina",clinica:"Limpieza clínica",mantenimiento:"Mantenimiento",pintura:"Pintura",fontaneria:"Fontanería",electricidad:"Electricidad",lavanderia:"Lavandería",airbnb:"Limpieza Airbnb",hotel:"Limpieza hotel 5★"};
 return m[v]||String(v||"Servicio").replaceAll("_"," ");
}
function romanoMadridDateLabel(date=new Date()){return new Intl.DateTimeFormat("es-ES",{timeZone:ROMANO_TIME_ZONE,dateStyle:"long"}).format(date)}
function romanoMadridTimeLabel(date=new Date()){const d=romanoMadridValidDate(date);return d?new Intl.DateTimeFormat("es-ES",{timeZone:ROMANO_TIME_ZONE,hour:"2-digit",minute:"2-digit"}).format(d):"—"}
function servicePriorityLabel(v){return ({low:"Baja",normal:"Normal",high:"Alta",urgent:"Urgente"})[v]||v||"—"}
async function loadEmployeeOperationalServices(){
 if(!["employee","maintenance_technician"].includes(role()))return [];
 const cols="id,code,service_type,typology,status,priority,scheduled_at,created_at,accepted_at,assigned_employee_id,assigned_supervisor_id,property_id,client_id,pricing";
 const base=await sb.from("services").select(cols).eq("assigned_employee_id",currentUser.id).order("created_at",{ascending:false}).limit(100);
 if(base.error)throw base.error;
 let own=base.data||[];
 const ep=await sb.from("employee_profiles").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(ep.error)throw ep.error;
 let teamRows=[];
 if(ep.data?.id){
  const ta=await sb.from("service_team_assignments").select("service_id").eq("employee_profile_id",ep.data.id).eq("company_id",currentProfile.company_id);
  if(ta.error)throw ta.error;
  const ids=[...new Set((ta.data||[]).map(x=>x.service_id))].filter(id=>!own.some(x=>x.id===id));
  if(ids.length){const tq=await sb.from("services").select(cols).in("id",ids).order("created_at",{ascending:false});if(tq.error)throw tq.error;teamRows=tq.data||[];}
 }
 own=own.concat(teamRows.map(x=>({...x,__teamAssigned:true})));
 if(isMaintenanceTechnician()) return own.filter(x=>privateMaintenanceServiceType(x.service_type));
 const related=await sb.rpc("maintenance_employee_cleaning_context");
 if(related.error)throw related.error;
 const ownIds=new Set(own.map(x=>x.id));
 const relatedRows=(related.data||[]).filter(x=>!ownIds.has(x.id)).map(x=>({...x,__relatedCleaning:true}));
 return own.concat(relatedRows);
}
function romanoIsServiceScheduledToday(service){
 const value=service&&service.scheduled_at;
 if(!value)return false;
 const parts=romanoMadridParts(new Date(value));
 const today=romanoMadridParts();
 return parts.year===today.year&&parts.month===today.month&&parts.day===today.day;
}
async function renderServicesMaster(){
 const r=demoMode?{data:DEMO_SERVICES,error:null}:{data:null,error:null};
 if(!demoMode){
   if(["employee","maintenance_technician"].includes(role())){
     try{r.data=await loadEmployeeOperationalServices()}catch(e){r.data=[];r.error=e}
   }else{
     let q=sb.from("services").select("id,code,service_type,typology,status,priority,scheduled_at,created_at,accepted_at,assigned_employee_id,assigned_supervisor_id,supervisor_approved_at,property_id,client_id").order("scheduled_at",{ascending:true}).limit(500);
     if(role()==="client"){
       const own=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
       if(own.error){r.data=[];r.error=own.error}
       else if(own.data?.id)q=q.eq("client_id",own.data.id);
       else{r.data=[];r.error=null}
     }
     if(!r.error){const qr=await q;r.data=qr.data;r.error=qr.error}
   }
 }
 let fin={};
 if(canSeeFinance()&&r.data?.length){
   const q=await sb.from("service_financials").select("service_id,subtotal,tax_amount,total").in("service_id",r.data.map(x=>x.id));
   (q.data||[]).forEach(x=>fin[x.service_id]=x);
 }
 if(r.error){
   $("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';
   return;
 }
 const rows=(r.data||[]).filter(x=>{const st=String(x.status||"").toLowerCase();if(st==="supervision_pending")return romanoIsServiceScheduledToday(x);return !["completed","approved","supervised","cancelled","rejected","returned"].includes(st)});
 let propertiesMap={},clientsMap={};
 if(rows.length&&!demoMode){
   const propertyIds=[...new Set(rows.map(x=>x.property_id).filter(Boolean))];
   const clientIds=[...new Set(rows.map(x=>x.client_id).filter(Boolean))];
   if(propertyIds.length){
     const pq=await sb.from("properties").select("id,name,code,address,city,client_id,latitude,longitude").in("id",propertyIds).eq("company_id",currentProfile.company_id);
     if(pq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(pq.error.message)+'</div></div>';return}
     propertiesMap=Object.fromEntries((pq.data||[]).map(p=>[p.id,p]));
   }
   if(clientIds.length||Object.values(propertiesMap).some(p=>p.client_id)){
     const allClientIds=[...new Set(clientIds.concat(Object.values(propertiesMap).map(p=>p.client_id).filter(Boolean)))];
     const cq=await sb.from("clients").select("id,name").in("id",allClientIds).eq("company_id",currentProfile.company_id);
     if(cq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(cq.error.message)+'</div></div>';return}
     clientsMap=Object.fromEntries((cq.data||[]).map(c=>[c.id,c]));
   }
 }
 let teamAssignmentsMap={};
 if(rows.length&&!demoMode){
   const serviceIds=rows.map(x=>x.id);
   const tq=await sb.from("service_team_assignments").select("service_id,employee_profile_id,team_name").in("service_id",serviceIds).eq("company_id",currentProfile.company_id);
   if(tq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(tq.error.message)+'</div></div>';return}
   const assignments=tq.data||[];
   const employeeProfileIds=[...new Set(assignments.map(a=>a.employee_profile_id).filter(Boolean))];
   let employeeNames={};
   if(employeeProfileIds.length){
     const eq=await sb.from("employee_profiles").select("id,full_name").in("id",employeeProfileIds).eq("company_id",currentProfile.company_id);
     if(eq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(eq.error.message)+'</div></div>';return}
     employeeNames=Object.fromEntries((eq.data||[]).map(e=>[e.id,e.full_name||"Funcionário"]));
   }
   assignments.forEach(a=>{(teamAssignmentsMap[a.service_id]||(teamAssignmentsMap[a.service_id]=[])).push({team_name:a.team_name||"Equipa",full_name:employeeNames[a.employee_profile_id]||"Funcionário"});});
 }
 const serviceProximity={};
 // Em ecrãs de telefone, não executar a comparação quadrática de todos os apartamentos.
 // Mantém a indicação de proximidade no desktop/iPad e evita bloquear o Safari móvel.
 const isPhoneViewport=window.matchMedia("(max-width: 767px)").matches;
 if(!isPhoneViewport){
  const serviceLocations=rows.map(x=>({service:x,property:propertiesMap[x.property_id]})).filter(x=>x.property&&Number.isFinite(Number(x.property.latitude))&&Number.isFinite(Number(x.property.longitude)));
  const distanceKm=(a,b)=>{const rad=v=>v*Math.PI/180;const dLat=rad(Number(b.latitude)-Number(a.latitude)),dLon=rad(Number(b.longitude)-Number(a.longitude));const h=Math.sin(dLat/2)**2+Math.cos(rad(Number(a.latitude)))*Math.cos(rad(Number(b.latitude)))*Math.sin(dLon/2)**2;return 6371*2*Math.atan2(Math.sqrt(h),Math.sqrt(1-h));};
  serviceLocations.forEach(item=>{let nearest=null;serviceLocations.forEach(other=>{if(other.service.id===item.service.id)return;const km=distanceKm(item.property,other.property);if(km<=2&&(!nearest||km<nearest.km))nearest={...other,km};});if(nearest)serviceProximity[item.service.id]=nearest;});
 }
 const clientName=role()==="client"?(currentProfile?.full_name||"Cliente"):"";
 const cards=rows.length?rows.map(x=>{
   const p=propertiesMap[x.property_id]||null;
   const assignedTeamMembers=teamAssignmentsMap[x.id]||[];
   const hasTeamAssignment=assignedTeamMembers.length>0;
   const c=clientsMap[x.client_id]||null;
   const fallbackClient=p?.client_id?clientsMap[p.client_id]:null;
   const visibleClient=role()==="client"?clientName:(c?.name||fallbackClient?.name||"—");
   const visibleProperty=p?.name||p?.code||"—";
   const visibleAddress=[p?.address,p?.city].filter(Boolean).join(" · ")||"—";
   const actions='<button class="btn" onclick="'+(x.__relatedCleaning?"viewRelatedCleaning":"viewService")+'(\''+x.id+'\')">Ver '+(x.__relatedCleaning?"seguimiento":"detalle")+'</button>'+ (canManage()?' <button class="btn" onclick="deleteService(\''+x.id+'\')">Eliminar</button>':'')+
     (["employee","maintenance_technician"].includes(role())&&(x.assigned_employee_id===currentUser.id||x.__teamAssigned)&&x.status==="scheduled"?' <button class="btn gold" onclick="acceptAssignedService(\''+x.id+'\')">Aceptar pedido</button>':
      role()==="supervisor"&&x.status==="requested"&&!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="acceptServiceRequest(\''+x.id+'\')">Aceptar solicitud</button>':
      role()==="supervisor"&&x.status==="scheduled"&&!x.supervisor_approved_at&&!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="acceptServiceRequest(\''+x.id+'\')">Aceptar solicitud</button>':
      role()==="admin"&&["requested","scheduled"].includes(x.status)&&!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="openServiceAssignment(\''+x.id+'\')">Designar funcionario</button>':
      role()==="supervisor"&&x.status==="scheduled"&&x.supervisor_approved_at&&!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="openServiceAssignment(\''+x.id+'\')">Designar funcionario</button>':
      role()==="admin"&&x.status==="scheduled"&&!!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="openServiceAssignment(\''+x.id+'\')">Alterar funcionário</button>':
      role()==="supervisor"&&x.status==="scheduled"&&x.supervisor_approved_at&&!!x.assigned_employee_id&&!hasTeamAssignment?' <button class="btn gold" onclick="openServiceAssignment(\''+x.id+'\')">Alterar funcionário</button>':'');
   const f=fin[x.id];
   const serviceContext='<div class="service-card-context"><div><small>Cliente</small><strong>'+esc(visibleClient)+'</strong></div><div><small>Apartamento</small><strong>'+esc(visibleProperty)+'</strong></div><div><small>Dirección</small><strong>'+esc(visibleAddress)+'</strong></div></div>';
   const nearby=serviceProximity[x.id];
   const nearbyHtml=nearby?'<div class="service-assigned" style="background:#f7f1e5;color:#765b2b;border:1px solid #e7d8b7">📍 Apartamento próximo: <b>'+esc(nearby.property.name||nearby.property.code||"Apartamento")+'</b> · '+(nearby.km<1?Math.round(nearby.km*1000)+" m":nearby.km.toFixed(1)+" km")+'</div>':"";
   return '<article class="service-card">'+
     '<div class="service-card-head"><div><span class="service-code">'+esc(x.code)+'</span><h3>'+esc(serviceTypeLabel(x.service_type))+'</h3>'+serviceUrgencyBadge(x)+'</div><span class="status '+esc(x.status)+'">'+esc(statusNames[x.status]||x.status)+'</span></div>'+
     serviceContext+nearbyHtml+
     '<div class="service-card-meta">'+
       '<div><small>Tipología</small><strong>'+esc(x.typology||"—")+'</strong></div>'+
       '<div><small>Fecha</small><strong>'+esc(x.scheduled_at?romanoMadridLabel(x.scheduled_at):"Sin programar")+'</strong></div>'+
       '<div><small>Prioridad</small><strong>'+esc(servicePriorityLabel(x.priority))+'</strong></div>'+
     '</div>'+
     (canSeeFinance()?'<div class="service-card-finance"><div><small>Sin IVA</small><b>'+masterMoney(f?.subtotal||0)+'</b></div><div><small>IVA</small><b>'+masterMoney(f?.tax_amount||0)+'</b></div><div><small>Total</small><b>'+masterMoney(f?.total||0)+'</b></div></div>':'')+
     (hasTeamAssignment?'<div class="service-assigned"><strong>Equipa '+esc(assignedTeamMembers[0].team_name)+'</strong> · '+assignedTeamMembers.map(m=>esc(m.full_name)).join(' · ')+'</div>':(x.assigned_employee_id?'<div class="service-assigned">Funcionario designado · pendiente de aceptación</div>':''))+
     '<div class="service-card-actions">'+actions+'</div>'+
   '</article>';
 }).join(""):'<div class="empty service-empty">No hay servicios registrados.</div>';
 let emergencyCards="";
 if(["admin","supervisor","employee","maintenance_technician"].includes(role())&&!demoMode){
   let erq=sb.from("occurrences").select("id,service_id,property_id,service_type,category,priority,description,status,created_at,assigned_employee_id").eq("company_id",currentProfile.company_id).ilike("description","%EMERGENCIA 24H%");if(["employee","maintenance_technician"].includes(role()))erq=erq.eq("assigned_employee_id",currentUser.id);const er=await erq.order("created_at",{ascending:false}).limit(200);
   if(er.error){console.error("Não foi possível carregar Emergências 24H nos Serviços:",er.error.message)}
   else if(er.data?.length){
     const epids=[...new Set(er.data.map(x=>x.property_id).filter(Boolean))],esids=[...new Set(er.data.map(x=>x.service_id).filter(Boolean))];
     const [epr,esr]=await Promise.all([epids.length?sb.from("properties").select("id,name,code,address,city,client_id").in("id",epids):Promise.resolve({data:[]}),esids.length?sb.from("services").select("id,code,client_id").in("id",esids):Promise.resolve({data:[]})]);
     const eprops=new Map((epr.data||[]).map(x=>[x.id,x])),eservices=new Map((esr.data||[]).map(x=>[x.id,x]));
     const ecids=[...new Set([...(epr.data||[]).map(x=>x.client_id),...(esr.data||[]).map(x=>x.client_id)].filter(Boolean))],eclients=ecids.length?(await sb.from("clients").select("id,name").in("id",ecids)).data||[]:[];
     const eclientMap=new Map(eclients.map(x=>[x.id,x]));
     emergencyCards='<section class="panel" style="grid-column:1/-1"><div class="panel-head"><div><h3>🚨 Emergencias 24H</h3></div><span class="pill">'+er.data.length+' registro(s)</span></div>'+er.data.map(x=>{const p=eprops.get(x.property_id),sv=eservices.get(x.service_id),cl=eclientMap.get(p?.client_id||sv?.client_id);return '<article class="service-card" style="margin-top:10px"><div class="service-card-head"><div><span class="service-code">EMERGENCIA 24H</span><h3>'+esc(serviceTypeLabel(x.service_type||x.category||"urgent"))+'</h3></div><span class="status urgent">'+esc(x.status==="open"?"Pendiente":x.status==="accepted"?"Recibido":x.status==="resolved"?"Finalizado":x.status==="completed"?"Finalizado":x.status)+'</span></div><div class="service-card-context"><div><small>Cliente</small><strong>'+esc(cl?.name||"—")+'</strong></div><div><small>Apartamento</small><strong>'+esc(p?.name||p?.code||"—")+'</strong></div><div><small>Dirección</small><strong>'+esc([p?.address,p?.city].filter(Boolean).join(" · ")||"—")+'</strong></div></div><div class="service-card-meta"><div><small>Creada</small><strong>'+esc(romanoMadridLabel(x.created_at))+'</strong></div><div><small>Servicio relacionado</small><strong>'+esc(sv?.code||"Sin servicio previo")+'</strong></div><div><small>Tipo</small><strong>Urgencia 24H</strong></div></div><div>'+esc(x.description)+'</div><div class="service-card-actions"><button class="btn gold" onclick="openEmergencyRecord(\''+x.id+'\')">Abrir incidencia</button>'+(role()==="admin"?' <button class="btn danger" onclick="deleteEmergencyRecord(\''+x.id+'\')">Eliminar</button>':"")+'</div></article>'}).join("")+'</section>';
   }
 }
 $("content").innerHTML='<section class="services-shell"><div class="services-head"><div><div class="eyebrow">OPERACIÓN</div><h2>Servicios</h2><p>Consulta cada servicio de forma clara y acompaña su estado sin sobrecargar la pantalla.</p></div>'+(["employee","maintenance_technician"].includes(role())?"":"<button class=\"btn gold\" onclick=\"openNewServiceMenu()\">＋ Nuevo servicio ▾</button>")+'</div><div class="services-flow"><span>Programado</span><i>→</i><span>En camino</span><i>→</i><span>Iniciado</span><i>→</i><span>Finalizado</span></div><div class="services-grid">'+cards+emergencyCards+'</div></section>';
}
async function renderCleaningCatalog(){
 const q=demoMode?{data:window.__DEMO_CLEANING_CATALOG||[],error:null}:await sb.from("service_catalog").select("id,code,name,description,unit,price,tax_included,active,updated_at").eq("category","cleaning").order("name");
 const rows=q.data||[];
 let h='<div class="panel rpc-standard-panel"><div class="panel-head"><div><h3>Catálogo de servicios de limpieza</h3><div class="muted">Edita tipologías, valores e IVA. Este catálogo no crea pedidos.</div></div><button class="btn gold" onclick="newCleaningCatalogItem()">＋ Añadir línea</button></div>';
 if(q.error)h+='<div class="msg">'+esc(q.error.message)+'</div>';
 else if(rows.length)h+='<div class="rpc-table-scroll"><table class="table rpc-standard-table"><thead><tr><th>Código</th><th>Servicio</th><th>Valor (€)</th><th>IVA</th><th>Activo</th><th></th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+esc(x.code)+'</td><td><b>'+esc(x.name)+'</b></td><td>'+ (x.price==null?'Consultar':Number(x.price).toFixed(2)+' €')+'</td><td>'+(x.price==null?'Consultar':x.tax_included?'Incluido':'No incluido')+'</td><td>'+(x.active?'Sí':'No')+'</td><td><button class="btn" onclick="editCleaningCatalogItem(\''+x.id+'\')">Editar</button> <button class="btn" onclick="deleteCleaningCatalogItem(\''+x.id+'\')">Eliminar</button></td></tr>').join("")+'</tbody></table>';
 else h+='<div class="empty">No hay servicios de limpieza en el catálogo.</div>';
 h+='</div>';$("content").innerHTML=h;
}
async function deleteMaintenanceCatalogItem(id){
 if(!canManage()||!id)return;
 const x=await sb.from("service_catalog").select("name,code").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(x.error){toast(x.error.message);return}
 if(!confirm("¿Eliminar el servicio "+(x.data?.name||x.data?.code||"")+"? Esta acción no se puede deshacer."))return;
 const q=await sb.from("service_catalog").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(q.error){toast(q.error.message);return}
 toast("Servicio eliminado.");await maintenance();
}
async function newCleaningCatalogItem(){openCleaningCatalogModal(null)}
async function deleteCleaningCatalogItem(id){
 if(!canManage()||!id)return;
 const x=await sb.from("service_catalog").select("name,code").eq("id",id).single();
 if(x.error){toast(x.error.message);return}
 if(!confirm("¿Eliminar el servicio "+(x.data?.name||x.data?.code||"")+"? Esta acción no se puede deshacer."))return;
 const q=await sb.from("service_catalog").delete().eq("id",id);
 if(q.error){toast(q.error.message);return}
 toast("Servicio de limpieza eliminado.");await renderCleaningCatalog();
}
async function editCleaningCatalogItem(id){
 const q=demoMode?{data:(window.__DEMO_CLEANING_CATALOG||[]).find(x=>x.id===id),error:null}:await sb.from("service_catalog").select("id,code,name,description,unit,price,tax_included,active").eq("id",id).single();
 if(q.error||!q.data){toast(q.error?.message||"Servicio no encontrado.");return}
 openCleaningCatalogModal(q.data);
}
function openCleaningCatalogModal(x){
 const isEdit=!!x;
 const saveId=isEdit?"'"+x.id+"'":"null";
 openModal(isEdit?"Editar servicio de limpieza":"Añadir servicio de limpieza",'<div class="two"><div class="field"><label>Código</label><input id="ccCode" value="'+esc(x?.code||"")+'" placeholder="Ej. T1-1B" required></div><div class="field"><label>Servicio</label><input id="ccName" value="'+esc(x?.name||"")+'" placeholder="Ej. T1 · 1 dormitorio + 1 baño" required></div></div><div class="two"><div class="field"><label>Valor (€)</label><input id="ccPrice" type="number" min="0" step="0.01" value="'+(x?.price==null?"":Number(x.price))+'"></div><div class="field"><label>IVA</label><select id="ccTax"><option value="true" '+(x?.tax_included?'selected':'')+'>Incluido</option><option value="false" '+(x?.tax_included?'':'selected')+'>No incluido</option></select></div></div><div class="field"><label>Activo</label><select id="ccActive"><option value="true" '+(x?.active!==false?'selected':'')+'>Sí</option><option value="false" '+(x?.active===false?'selected':'')+'>No</option></select></div><button type="button" class="primary" onclick="saveCleaningCatalogItem('+saveId+')">Guardar</button>');
}
async function saveCleaningCatalogItem(id=null){
 const code=$("ccCode").value.trim(),name=$("ccName").value.trim(),raw=$("ccPrice").value,price=raw===""?null:Math.max(0,Number(raw)),taxIncluded=$("ccTax").value==="true",active=$("ccActive").value==="true";
 if(!code||!name){toast("Indique código y servicio.");return}
 if(demoMode){
  window.__DEMO_CLEANING_CATALOG=window.__DEMO_CLEANING_CATALOG||[];
  const arr=window.__DEMO_CLEANING_CATALOG,idx=id?arr.findIndex(x=>x.id===id):-1,row={id:id||"demo-cc-"+Date.now(),category:"cleaning",code,name,unit:"hour",price,tax_included:taxIncluded,active};
  if(idx>=0)arr[idx]={...arr[idx],...row};else arr.unshift(row);
  closeModal();toast("Catálogo de limpieza actualizado");renderCleaningCatalog();return;
 }
 const q=id?await sb.from("service_catalog").update({code,name,price,tax_included:taxIncluded,active,updated_at:new Date().toISOString()}).eq("id",id).select("id").maybeSingle():await sb.from("service_catalog").insert({company_id:currentProfile.company_id,category:"cleaning",code,name,unit:"service",price,tax_included:taxIncluded,active}).select("id").single();
 if(q.error){
  const msg=String(q.error.message||"");
  if(msg.includes("service_catalog_company_id_code_key")){toast("El código "+code+" ya existe. Use otro código.");return}
  toast(q.error.message);return
 }
 if(!q.data){toast("No se pudo confirmar el guardado. Revise la sesión y los permisos.");return}
 closeModal();toast(id?"Catálogo de limpieza actualizado":"Servicio de limpieza creado");renderCleaningCatalog();
}

async function renderCatalogMaster(){
 const fallback=[...(MASTER_PRICES?.cleaning||[]),...(MASTER_PRICES?.maintenance||[]),...(MASTER_PRICES?.linen||[]),...(MASTER_PRICES?.amenities||[]),...(MASTER_PRICES?.laundry||[])];
 const byCode=new Map(fallback.map(x=>[String(x.code||""),x]));
 try{
  const q=await sb.from("service_catalog").select("id,code,name,price,tax_included,active,category").eq("company_id",currentProfile.company_id).eq("active",true).order("category").order("name");
  if(!q.error) (q.data||[]).filter(x=>["cleaning","maintenance","linen","amenities","laundry"].includes(x.category)).forEach(x=>{
   const code=String(x.code||"");if(code)byCode.set(code,{id:x.id,code:x.code,name:x.name,price:x.price,tax:x.tax_included,category:x.category});
  });
 }catch(e){}
 const all=[...byCode.values()];
 const t1t5=all.filter(x=>/^T[1-5](?:-|$)/.test(String(x.code||"")));
 const others=all.filter(x=>!/^T[1-5](?:-|$)/.test(String(x.code||"")));
 const ordered=[...t1t5,...others];
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Tipologías y Precios</h3><div class="muted">Tarifas de ROMANO PROPERTY CARE · T1 a T5 y servicios complementarios.</div></div></div><div class="notice">Las tipologías T1, T2, T3, T4 y T5 están disponibles aquí. T5 puede quedar como “Consultar” cuando la propiedad requiera valoración.</div><table class="table"><thead><tr><th>Código</th><th>Servicio</th><th>Precio</th><th>IVA</th></tr></thead><tbody>'+ordered.map(x=>'<tr><td><b>'+esc(x.code)+'</b></td><td>'+esc(x.name)+'</td><td>'+esc(x.price==null?"Consultar":masterMoney(x.price))+'</td><td>'+esc(x.price==null?"Consultar":x.tax?"Incluido":"No incluido")+'</td></tr>').join("")+'</tbody></table><div class="muted" style="margin-top:12px">España 21% · Portugal 23%. El IVA se muestra según la tarifa configurada.</div></div>';
}

function renderTechnicianFinishButton(service){
 const technician=role()==="maintenance_technician";
 const assigned=String(service&&service.assigned_employee_id||"")===String(currentUser&&currentUser.id||"");
 const active=["in_progress","paused"].includes(String(service&&service.status||""));
 const maintenance=privateMaintenanceServiceType(service&&service.service_type);
 if(!technician||!assigned||!active||!maintenance)return "";
 return '<div class="notice" style="margin:12px 0;padding:14px;border:1px solid #c7a76a"><b>¿Terminaste el mantenimiento?</b><div style="margin:6px 0 10px">Comprueba que las fotos ya están guardadas. Se requieren al menos 5 evidencias.</div><button type="button" class="btn gold" style="width:100%;min-height:46px" data-service-id="'+esc(service.id)+'" onclick="finishTechnicianService(this)">✓ FINALIZAR SERVICIO</button></div>';
}
async function finishTechnicianService(button){
 const id=button&&button.dataset?button.dataset.serviceId:"";
 if(!id){toast("No se pudo identificar el servicio.");return}
 button.disabled=true;
 try{await setServiceStatusPremium(id,"completed")}finally{if(button.isConnected)button.disabled=false}
}

function journeyActionsForService(s){
 const r=role(),own=["employee","maintenance_technician"].includes(r)&&s.assigned_employee_id===currentUser.id;
 if(["completed","approved","supervised","cancelled","rejected","returned"].includes(s.status))return "";
 const maint=privateMaintenanceServiceType(s.service_type);
 const sid=JSON.stringify(s.id);
 const btn=(label,status,gold=false)=>'<button type="button" class="btn '+(gold?"gold":"")+'" onclick="setServiceStatusPremium(\''+s.id+'\',\''+status+'\')">'+label+'</button>';
 if((r==="employee"||r==="maintenance_technician")&&!own)return "";
 if(r==="supervisor"&&!s.assigned_employee_id&&(s.status==="requested"||(s.status==="scheduled"&&!s.supervisor_approved_at)))return '<button type="button" class="btn gold" onclick="event.stopPropagation();acceptServiceRequest('+sid+')">✓ ACEPTAR SOLICITUD</button>';
 if(s.status==="scheduled")return ["employee","maintenance_technician"].includes(r)?'<button type="button" class="btn gold" onclick="event.stopPropagation();acceptAssignedService('+sid+')">✓ ACEPTAR</button>':(r==="admin"||r==="supervisor")&&s.supervisor_approved_at&&!s.assigned_employee_id?'<button type="button" class="btn gold" onclick="event.stopPropagation();openServiceAssignment('+sid+')">DESIGNAR FUNCIONARIO</button>':(r==="admin"||r==="supervisor")&&!!s.assigned_employee_id?'<button type="button" class="btn gold" onclick="event.stopPropagation();openServiceAssignment('+sid+')">ALTERAR FUNCIONÁRIO</button>':"";
 if(r==="admin"&&s.status==="requested"&&!s.assigned_employee_id)return '<button type="button" class="btn gold" onclick="event.stopPropagation();openServiceAssignment('+sid+')">DESIGNAR FUNCIONARIO</button>';
 if(["employee","maintenance_technician"].includes(r)&&own&&s.status==="on_the_way")return btn("▶ Iniciar","in_progress",true);
 if(["employee","maintenance_technician"].includes(r)&&own&&s.status==="in_progress")return btn("Ⅱ Pausar","paused",false)+(maint&&r==="maintenance_technician"?btn("✓ Finalizar","completed",true):"");
 if(["employee","maintenance_technician"].includes(r)&&own&&s.status==="paused")return btn("▶ Continuar","in_progress",true)+(maint&&r==="maintenance_technician"?btn("✓ Finalizar","completed",true):"");
 return "";
}
function renderServiceStatusAvatarSequence(s){
 const status=String(s?.status||"scheduled");
 const maint=privateMaintenanceServiceType(s?.service_type);
 const steps=maint
  ? [
    {key:"received",label:"Recibido",icon:"📄"},
    {key:"accepted",label:"Aceptado",icon:"✓"},
    {key:"on_the_way",label:"A camino",icon:"📍"},
    {key:"in_progress",label:"En curso",icon:"🔧"},
    {key:"completed",label:"Finalizado",icon:"✓"}
   ]
  : [
    {key:"received",label:"Recibido",icon:"📄"},
    {key:"accepted",label:"Aceptado",icon:"✓"},
    {key:"on_the_way",label:"A camino",icon:"📍"},
    {key:"in_progress",label:"En curso",icon:"🔧"},
    {key:"supervised",label:"Supervisado",icon:"🔎"},
    {key:"completed",label:"Finalizado",icon:"✓"}
   ];
 const progress=maint
  ? {scheduled:0,requested:0,on_the_way:2,in_progress:3,paused:3,completed:4,approved:4,rejected:-1,returned:-1,cancelled:-1}
  : {scheduled:0,requested:0,on_the_way:2,in_progress:3,paused:3,supervision_pending:4,supervised:4,completed:5,approved:5,rejected:-1,returned:-1,cancelled:-1};
 const current=Object.prototype.hasOwnProperty.call(progress,status)?progress[status]:0;
 const activeStatus=status==="paused"?"Pausado":(!maint&&status==="supervision_pending"?"Esperando supervisión":"");
 return '<div class="sj-avatar-sequence" aria-label="Secuencia del servicio">'+steps.map((x,i)=>{
   const done=current>i,now=current===i;
   const extra=x.key==="completed"&&current===steps.length-1?" final":"";
   const sub=now&&activeStatus?activeStatus:"";
   return '<div class="sj-avatar-step '+(done?"done ":"")+(now?"current ":"")+extra+'"><div class="sj-avatar" title="'+esc(x.label)+'">'+x.icon+'</div><div class="sj-avatar-label">'+esc(x.label)+'</div>'+(sub?'<div class="sj-avatar-time">'+esc(sub)+'</div>':"")+'</div>';
 }).join("")+'</div>';
}
async function renderServiceJourneyBoard(){
 const day=window.__sjDay||new Date().toLocaleDateString("sv-SE");
 let services=[],props=[],clients=[],employees=[];
 if(demoMode){
  services=(DEMO_SERVICES||[]).filter(x=>String(x.scheduled_at||"").slice(0,10)===day);
  props=DEMO_PROPERTIES||[];clients=DEMO_CLIENTS||[];employees=DEMO_EMPLOYEES||[];
 }else{
  const startDay=day+"T00:00:00",endDay=day+"T23:59:59.999";let q;
  const fields="id,code,property_id,client_id,assigned_employee_id,service_type,typology,status,scheduled_at,priority,accepted_at,supervisor_approved_at";
  if(role()==="client"){const cr=await sb.from("clients").select("id").eq("profile_id",currentUser.id).single();if(cr.error||!cr.data){$("content").innerHTML='<div class="panel"><div class="msg">No se encontró el cliente asociado.</div></div>';return}q=await sb.from("services").select(fields).eq("client_id",cr.data.id).gte("scheduled_at",startDay).lt("scheduled_at",endDay).order("scheduled_at",{ascending:true});
  }else if(["employee","maintenance_technician"].includes(role()))q=await sb.from("services").select(fields).eq("assigned_employee_id",currentUser.id).gte("scheduled_at",startDay).lt("scheduled_at",endDay).order("scheduled_at",{ascending:true});
  else if(role()==="supervisor")q=await sb.from("services").select(fields).eq("company_id",currentProfile.company_id).gte("scheduled_at",startDay).lt("scheduled_at",endDay).order("scheduled_at",{ascending:true});
  else q=await sb.from("services").select(fields).gte("scheduled_at",startDay).lt("scheduled_at",endDay).order("scheduled_at",{ascending:true});
  if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(q.error.message)+'</div></div>';return}
  services=q.data||[];
  // A jornada/tempo real mostra exclusivamente os serviços agendados para o dia selecionado.
  // Não recuperar serviços antigos só porque ainda estão ativos.
  window.__sjShowingActiveAssigned=false;
  if(role()==="maintenance_technician")services=services.filter(s=>privateMaintenanceServiceType(s.service_type));
  const ids=[...new Set(services.map(s=>s.property_id).filter(Boolean))],cids=[...new Set(services.map(s=>s.client_id).filter(Boolean))],eids=[...new Set(services.map(s=>s.assigned_employee_id).filter(Boolean))];
  const [pr,cr,er]=await Promise.all([
   ids.length?sb.from("properties").select("id,code,name,address,city,country,photo_url,property_type,client_id").in("id",ids):Promise.resolve({data:[]}),
   cids.length?sb.from("clients").select("id,name").in("id",cids):Promise.resolve({data:[]}),
   eids.length?sb.from("employee_profiles").select("id,profile_id,full_name,employee_code,function_title,photo_url").in("profile_id",eids):Promise.resolve({data:[]})
  ]);
  if(pr.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(pr.error.message)+'</div></div>';return}
  props=pr.data||[];clients=cr.data||[];employees=er.data||[];
 }
 const pm=Object.fromEntries(props.map(p=>[p.id,p])),cm=Object.fromEntries(clients.map(x=>[x.id,x])),em=Object.fromEntries(employees.map(x=>[x.profile_id||x.id,x]));
 const photos={};if(!demoMode){const photoProps=props.filter(p=>p.photo_url);if(photoProps.length){const signed=await sb.storage.from("property-media").createSignedUrls(photoProps.map(p=>p.photo_url),900);if(!signed.error){const urls=Object.fromEntries((signed.data||[]).map(u=>[u.path,u.signedUrl]));photoProps.forEach(p=>{if(urls[p.photo_url])photos[p.id]=urls[p.photo_url]})}}}
 const labels={requested:"Solicitado",scheduled:"Programado",on_the_way:"A camino",in_progress:"Iniciado",paused:"Pausado",supervision_pending:"Esperando supervisión",supervised:"Supervisado",completed:"Finalizado",approved:"Aprobado",rejected:"Rechazado",returned:"Devuelto",cancelled:"Cancelado"};
 const statusIcon={requested:"○",scheduled:"◷",on_the_way:"🚗",in_progress:"▶",paused:"Ⅱ",supervision_pending:"🔎",supervised:"✓",completed:"✓",approved:"✓",rejected:"×",returned:"↩",cancelled:"×"};
 const isMaint=s=>privateMaintenanceServiceType(s.service_type);
 const cleaning=services.filter(s=>!isMaint(s)).length,maintenance=services.length-cleaning;
 const active=services.filter(s=>["on_the_way","in_progress","paused","supervision_pending"].includes(s.status)).length;
 const cards=services.map(s=>{
  const p=pm[s.property_id]||{},cl=cm[s.client_id]||{},emp=em[s.assigned_employee_id]||{},own=["employee","maintenance_technician"].includes(role())&&s.assigned_employee_id===currentUser.id;
  const action=journeyActionsForService(s),terminal=["supervised","completed","approved","cancelled","rejected","returned"].includes(s.status);
  const stageText=s.status==="supervision_pending"?"Esperando revisión del Supervisor/Administrador":terminal?"Estado bloqueado":
   s.status==="requested"?"Esperando programación":
   s.status==="scheduled"?(["employee","maintenance_technician"].includes(role())&&s.assigned_employee_id===currentUser.id?"Próximo paso: aceptar":s.assigned_employee_id?"Esperando aceptación del funcionario":"Próximo paso: designar funcionario"):
   s.status==="on_the_way"?(["employee","maintenance_technician"].includes(role())&&s.assigned_employee_id===currentUser.id?"Próximo paso: iniciar":"En camino"):
   s.status==="in_progress"?"Trabajo en curso":
   s.status==="paused"?"Próximo paso: continuar":"Estado";
  const stages=["scheduled","on_the_way","in_progress","paused","supervision_pending","completed"];
  const currentIndex=s.status==="paused"?3:s.status==="supervision_pending"?4:s.status==="completed"||s.status==="approved"?5:["scheduled","on_the_way","in_progress"].indexOf(s.status);
  const stageHtml=renderServiceStatusAvatarSequence(s);
  const sid=JSON.stringify(s.id);
  return '<article class="sj-card '+(own?"sj-own":"")+'" onclick="viewService('+sid+')"><div class="sj-photo">'+(p.photo_url?'<img src="'+esc(photos[p.id]||"")+'" alt="'+esc(p.name||"Propiedad")+'">':"⌂")+'</div><div class="sj-main"><h3>'+esc(p.name||"Apartamento")+'</h3><p>'+esc(p.code||"Sin código")+' · '+esc(s.typology||"—")+'</p><span class="sj-type '+(isMaint(s)?"maint":"clean")+'">'+(isMaint(s)?"🔧 MANTENIMIENTO":"🧹 LIMPIEZA")+'</span>'+serviceUrgencyBadge(s)+'<div class="sj-employee">👤 '+esc(emp.full_name||emp.employee_code||"Sin funcionario asignado")+'</div><div class="sj-client">Cliente: '+esc(cl.name||"—")+'</div></div><div class="sj-location"><div class="sj-time">'+(s.scheduled_at?romanoMadridTimeLabel(s.scheduled_at):"Sin hora")+'</div><p>⌖ '+esc([p.address,p.city,p.country].filter(Boolean).join(", ")||"Dirección no registrada")+'</p><p>'+esc(serviceTypeLabel(s.service_type))+'</p><span class="sj-priority">'+esc(servicePriorityLabel(s.priority))+'</span></div><div class="sj-status"><div class="sj-current"><span class="sj-dot"></span><b>'+statusIcon[s.status]+" "+esc(labels[s.status]||s.status||"Pendiente")+'</b><small>'+esc(stageText)+'</small></div>'+stageHtml+'<button type="button" class="sj-btn" onclick="event.preventDefault();event.stopPropagation();window.__romanoOpenServiceFicha('+sid+')">Ver ficha</button>'+(action?'<div class="sj-quick">'+action+'</div>':"")+'</div></article>';
 }).join("");
 const sjHint=window.__sjShowingActiveAssigned?'Mostrando también servicios activos que siguen asignados a ti, aunque su fecha programada ya haya pasado.': 'Una sola acción siguiente por servicio. Los estados verificados/finalizados quedan bloqueados.';
 $("content").innerHTML='<div class="sj-board"><div class="sj-head"><div><div class="sj-kicker">ROMANO PROPERTY CARE · OPERACIÓN</div><h2>Jornada de servicios</h2><p>'+esc(sjHint)+'</p></div><div class="sj-date"><label>Seleccionar día</label><input id="sjDay" type="date" value="'+day+'"></div></div><div class="sj-summary"><div class="sj-stat"><small>Servicios del día</small><strong>'+services.length+'</strong></div><div class="sj-stat"><small>En operación</small><strong>'+active+'</strong></div><div class="sj-stat"><small>🧹 Limpiezas</small><strong>'+cleaning+'</strong></div><div class="sj-stat"><small>🔧 Mantenimiento</small><strong>'+maintenance+'</strong></div><div class="sj-stat"><small>Finalizados / cerrados</small><strong>'+services.filter(s=>["completed","approved","supervised"].includes(s.status)).length+'</strong></div></div><div class="sj-legend"><span>🚗 A camino</span><span>▶ Iniciado</span><span>Ⅱ Pausado</span><span class="sj-legend-cleaning">🔎 Esperando supervisión (limpieza)</span><span>✓ Finalizado</span></div><div class="sj-list">'+(cards||'<div class="sj-empty">No hay servicios programados para este día.</div>')+'</div></div>';
 $("sjDay").onchange=()=>{window.__sjDay=$("sjDay").value;renderServiceJourneyBoard()};
}
async function renderJourneyMaster(){
 const isManagement=["admin","supervisor"].includes(role());
 const isSupervisor=role()==="supervisor";
 const madridNow=(()=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());return Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,x.value]))})();
 const todayKey=String(madridNow.year).padStart(4,"0")+"-"+String(madridNow.month).padStart(2,"0")+"-"+String(madridNow.day).padStart(2,"0");

 if(!isManagement){
   let journal={data:[],error:null};
   if(demoMode)journal={data:[{work_date:todayKey,check_in_at:null,check_out_at:null,status:"open",profile_id:"demo-e1"}],error:null};
   else journal=await sb.from("work_journal_entries").select("id,work_date,check_in_at,check_out_at,status,profile_id,notes").eq("profile_id",currentUser.id).order("work_date",{ascending:false}).limit(100);
   if(journal.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(journal.error.message||"No se pudo cargar la jornada.")+'</div></div>';return}
   const open=journal.data?.find(x=>x.status==="open");
   $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Mi Jornada</h3><div class="muted">Entrada, salida y horas registradas. El historial queda guardado para consulta posterior.</div></div><div class="actions"><button class="btn dark" '+(open?'disabled style="opacity:.55;cursor:not-allowed"':'onclick="masterClockIn()"')+'>◉ Entrada</button><button class="btn gold" '+(!open?'disabled style="opacity:.55;cursor:not-allowed"':'onclick="masterClockOut()"')+'>◉ Salida</button></div></div><div class="notice">'+(open?'Jornada abierta desde '+esc(romanoMadridLabel(open.check_in_at))+'.':'Registre Entrada al comenzar y Salida al terminar.')+'</div><table class="table" style="margin-top:14px"><thead><tr><th>Fecha</th><th>Entrada</th><th>Salida</th><th>Horas</th><th>Estado</th></tr></thead><tbody>'+
     (journal.data?.length?journal.data.map(x=>'<tr><td>'+esc(x.work_date)+'</td><td>'+esc(x.check_in_at?romanoMadridTimeLabel(x.check_in_at):"—")+'</td><td>'+esc(x.check_out_at?romanoMadridTimeLabel(x.check_out_at):"—")+'</td><td>'+esc(journeyHoursLabel(x.check_in_at,x.check_out_at))+'</td><td>'+esc(x.status==="open"?"En jornada":"Cerrada")+'</td></tr>').join(""):'<tr><td colspan="5"><div class="empty">Sin registros.</div></td></tr>')+
     '</tbody></table></div>';
   return;
 }

 let supervisorJourneyHtml="";
 if(isSupervisor){
  let sj={data:[],error:null};
  if(demoMode)sj={data:[{work_date:todayKey,check_in_at:null,check_out_at:null,status:"open"}],error:null};
  else sj=await sb.from("work_journal_entries").select("id,work_date,check_in_at,check_out_at,status,notes").eq("profile_id",currentUser.id).order("work_date",{ascending:false}).limit(100);
  if(sj.error)supervisorJourneyHtml='<div class="panel"><div class="msg">'+esc(sj.error.message||"No se pudo cargar mi jornada.")+'</div></div>';
  else{
   const open=sj.data?.find(x=>x.status==="open");
   supervisorJourneyHtml='<div class="panel" style="margin-bottom:14px"><div class="panel-head"><div><h3>Mi Jornada</h3><div class="muted">Entrada, salida y horas registradas del Supervisor.</div></div><div class="actions"><button class="btn dark" '+(open?'disabled style="opacity:.55;cursor:not-allowed"':'onclick="masterClockIn()"')+'>◉ Entrada</button><button class="btn gold" '+(!open?'disabled style="opacity:.55;cursor:not-allowed"':'onclick="masterClockOut()"')+'>◉ Salida</button></div></div><div class="notice">'+(open?'Jornada abierta desde '+esc(romanoMadridLabel(open.check_in_at))+'.':'Registre Entrada al comenzar y Salida al terminar.')+'</div><table class="table" style="margin-top:14px"><thead><tr><th>Fecha</th><th>Entrada</th><th>Salida</th><th>Horas</th><th>Estado</th></tr></thead><tbody>'+
   (sj.data?.length?sj.data.map(x=>'<tr><td>'+esc(x.work_date)+'</td><td>'+esc(x.check_in_at?romanoMadridTimeLabel(x.check_in_at):"—")+'</td><td>'+esc(x.check_out_at?romanoMadridTimeLabel(x.check_out_at):"—")+'</td><td>'+esc(journeyHoursLabel(x.check_in_at,x.check_out_at))+'</td><td>'+esc(x.status==="open"?"En jornada":"Cerrada")+'</td></tr>').join(""):'<tr><td colspan="5"><div class="empty">Sin registros.</div></td></tr>')+
   '</tbody></table></div>';
  }
 }
 const employeeFilter=window.__journeyAdminEmployee||"";
 const nameFilter=window.__journeyAdminName||"";

 if(demoMode){
   const employees=DEMO_EMPLOYEES||[];
   const schedules=(window.__DEMO_SCHEDULES||[]).filter(x=>String(x.work_date||"").slice(0,10)===todayKey).map(x=>({...x,profile_id:x.employee_profile_id}));
   const journals=[];
   $("content").innerHTML=supervisorJourneyHtml+renderAdminJourneyHtml(employees,schedules,journals,todayKey,employeeFilter,nameFilter);
   if(window.__journeyAdminTimer)clearInterval(window.__journeyAdminTimer);
   window.__journeyAdminTimer=null;
   return;
 }

 const ep=await sb.from("employee_profiles").select("id,profile_id,employee_code,full_name,function_title,active").eq("company_id",currentProfile.company_id).eq("active",true).order("full_name",{ascending:true});
 if(ep.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(ep.error.message)+'</div></div>';return}
 let employees=ep.data||[];
 if(employeeFilter)employees=employees.filter(x=>x.profile_id===employeeFilter||x.id===employeeFilter);
 if(nameFilter)employees=employees.filter(x=>String(x.full_name||"").toLowerCase().includes(nameFilter.toLowerCase())||String(x.employee_code||"").toLowerCase().includes(nameFilter.toLowerCase()));

 const employeeIds=employees.map(x=>x.id);
 const profileIds=employees.map(x=>x.profile_id).filter(Boolean);
 const [sq,wq]=await Promise.all([
   employeeIds.length?sb.from("employee_schedules").select("id,employee_profile_id,work_date,start_time,end_time,day_type,notes").eq("company_id",currentProfile.company_id).eq("work_date",todayKey).in("employee_profile_id",employeeIds).order("employee_profile_id"):Promise.resolve({data:[],error:null}),
   profileIds.length?sb.from("work_journal_entries").select("id,work_date,check_in_at,check_out_at,status,profile_id,notes").eq("company_id",currentProfile.company_id).eq("work_date",todayKey).in("profile_id",profileIds).order("created_at",{ascending:false}):Promise.resolve({data:[],error:null})
 ]);
 if(sq.error||wq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(sq.error?.message||wq.error?.message||"No se pudo cargar la jornada.")+'</div></div>';return}
 $("content").innerHTML=supervisorJourneyHtml+renderAdminJourneyHtml(employees,sq.data||[],wq.data||[],todayKey,employeeFilter,nameFilter);
 if(window.__journeyAdminTimer)clearInterval(window.__journeyAdminTimer);
 window.__journeyAdminTimer=null;
}

function journeyHoursLabel(checkIn,checkOut){
 if(!checkIn)return "—";
 const a=new Date(checkIn),b=checkOut?new Date(checkOut):new Date();
 const mins=Math.max(0,Math.round((b-a)/60000));
 return Math.floor(mins/60)+"h "+String(mins%60).padStart(2,"0")+"m";
}
function journeyMadridDateTime(date,time){
 if(!date||!time)return null;
 return new Date(date+"T"+String(time).slice(0,5)+":00+02:00");
}
function journeyRowStatus(schedule,journal,date,todayKey){
 if(schedule?.day_type==="off")return {cls:"off",label:"Folga"};
 if(schedule?.day_type==="holiday"||schedule?.day_type==="vacation"||schedule?.day_type==="vacaciones")return {cls:"holiday",label:"Vacaciones"};
 if(schedule?.day_type==="sick")return {cls:"absent",label:"Baja / ausencia"};
 if(journal?.check_in_at)return {cls:journal.check_out_at?"work":"working",label:journal.check_out_at?"Cerrada":"Trabajando"};
 if(schedule?.day_type==="work"&&schedule?.start_time){
   if(date<todayKey)return {cls:"absent",label:"Falta"};
   if(date===todayKey){
     const parts=String(schedule.start_time).slice(0,5).split(":").map(Number),start=(parts[0]||0)*60+(parts[1]||0);
     const nowParts=(()=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());return Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,Number(x.value)]))})();
     const nowMin=nowParts.hour*60+nowParts.minute;
     if(nowMin>=start+60)return {cls:"absent",label:"Falta"};
     if(nowMin>=start+10)return {cls:"late",label:"Atrasado"};
   }
   return {cls:"scheduled",label:"Programado"};
 }
 return journal?{cls:"work",label:"Registrada"}:{cls:"unset",label:"No programado"};
}
function renderAdminJourneyHtml(employees,schedules,journals,todayKey,employeeFilter,nameFilter){
 const em=Object.fromEntries((employees||[]).map(e=>[e.id,e]));
 const bySchedule=new Map((schedules||[]).map(x=>[x.employee_profile_id+"|"+x.work_date,x]));
 const byJournal=new Map();
 (journals||[]).forEach(x=>{
   const k=x.profile_id+"|"+x.work_date;
   if(!byJournal.has(k)||(!byJournal.get(k).check_in_at&&x.check_in_at))byJournal.set(k,x);
 });
 const rows=(employees||[]).map(e=>{
   const date=todayKey;
   const s=bySchedule.get(e.id+"|"+date);
   const j=byJournal.get((e.profile_id||"")+"|"+date);
   const st=journeyRowStatus(s,j,date,todayKey);
   return {e,date,s,j,st};
 }).sort((a,b)=>{
   const order={absent:0,late:1,working:2,work:3,scheduled:4,off:5,holiday:6,unset:7};
   return (order[a.st.cls]??9)-(order[b.st.cls]??9)||String(a.e.full_name||"").localeCompare(String(b.e.full_name||""));
 });
 const counts={
   total:rows.length,
   working:rows.filter(x=>["working","work"].includes(x.st.cls)).length,
   late:rows.filter(x=>x.st.cls==="late").length,
   absent:rows.filter(x=>x.st.cls==="absent").length,
   off:rows.filter(x=>["off","holiday"].includes(x.st.cls)).length
 };
 const options=(employees||[]).map(e=>'<option value="'+esc(e.profile_id||e.id)+'" '+((employeeFilter===(e.profile_id||e.id))?"selected":"")+'>'+esc(e.full_name||e.employee_code)+'</option>').join("");
 const dateLabel=new Date(todayKey+"T12:00:00").toLocaleDateString("es-ES",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
 let h='<div class="panel"><div class="panel-head"><div><h3>Jornada · Todos los funcionarios</h3><div class="muted">Solo se muestra el día actual: <b>'+esc(dateLabel)+'</b>. Entrada, salida y faltas se actualizan automáticamente.</div></div><span class="pill">Admin · Día actual</span></div>';
 h+='<div class="two" style="margin-top:12px"><div class="field"><label>Funcionario</label><select id="journeyAdminEmployee" onchange="window.__journeyAdminEmployee=this.value;renderJourneyMaster()"><option value="">Todos los funcionarios</option>'+options+'</select></div><div class="field"><label>Buscar por nombre o código</label><input id="journeyAdminName" value="'+esc(nameFilter)+'" placeholder="Nombre o código..." onkeydown="if(event.key===\'Enter\'){window.__journeyAdminName=this.value;renderJourneyMaster()}"><div class="actions" style="margin-top:8px"><button class="btn gold" onclick="window.__journeyAdminName=$(\'journeyAdminName\').value;renderJourneyMaster()">Buscar</button><button class="btn" onclick="window.__journeyAdminEmployee=\'\';window.__journeyAdminName=\'\';renderJourneyMaster()">Limpiar</button></div></div></div>';
 h+='<div class="master-kpis" style="grid-template-columns:repeat(5,1fr);margin-top:12px"><div class="master-kpi"><small>Funcionarios</small><strong>'+counts.total+'</strong></div><div class="master-kpi"><small>Entrada / jornada</small><strong>'+counts.working+'</strong></div><div class="master-kpi"><small>Atrasados</small><strong>'+counts.late+'</strong></div><div class="master-kpi"><small>Faltas</small><strong>'+counts.absent+'</strong></div><div class="master-kpi"><small>Folga / vacaciones</small><strong>'+counts.off+'</strong></div></div>';
 h+='<div class="rpc-calendar-legend" style="margin:12px 0"><span style="border-left:4px solid #7d7d7d">● Folga</span><span style="border-left:4px solid #3f8b57">● Trabajando / Cerrada</span><span style="border-left:4px solid #d59b22">● Atrasado</span><span style="border-left:4px solid #c84b43">● Falta</span></div>';
 h+='<div class="panel" style="padding:0;overflow:auto"><table class="table"><thead><tr><th>Funcionario</th><th>Horario previsto</th><th>Entrada</th><th>Salida</th><th>Horas</th><th>Estado</th><th></th></tr></thead><tbody>';
 h+=rows.length?rows.map(x=>'<tr><td><b>'+esc(x.e.full_name||x.e.employee_code)+'</b><small class="muted" style="display:block">'+esc(x.e.employee_code||"")+'</small></td><td>'+esc(x.s?.start_time?String(x.s.start_time).slice(0,5):"—")+(x.s?.end_time?"–"+esc(String(x.s.end_time).slice(0,5)):"")+'</td><td>'+esc(x.j?.check_in_at?romanoMadridTimeLabel(x.j.check_in_at):"—")+'</td><td>'+esc(x.j?.check_out_at?romanoMadridTimeLabel(x.j.check_out_at):"—")+'</td><td>'+esc(journeyHoursLabel(x.j?.check_in_at,x.j?.check_out_at))+'</td><td><span class="status '+esc(x.st.cls)+'">'+esc(x.st.label)+'</span></td><td><button class="btn" onclick="viewEmployee(\''+esc(x.e.id)+'\')">Ficha</button></td></tr>').join(""):'<tr><td colspan="7"><div class="empty">No hay funcionarios activos para mostrar.</div></td></tr>';
 h+='</tbody></table></div></div>';
 return h;
}

async function masterClockIn(){
 const pos=await masterGeo();
 const r=await sb.rpc("clock_in_work_journal",{p_lat:pos?.lat||null,p_lng:pos?.lng||null});
 if(r.error){toast("No se pudo registrar la entrada: "+(r.error.message||"Error desconocido"));return}
 toast("✓ Entrada registrada");
 await renderJourneyMaster();
}
async function masterClockOut(){
 const pos=await masterGeo();
 const r=await sb.rpc("clock_out_work_journal",{p_lat:pos?.lat||null,p_lng:pos?.lng||null});
 if(r.error){toast("No se pudo registrar la salida: "+(r.error.message||"Error desconocido"));return}
 toast("✓ Salida registrada");
 await renderJourneyMaster();
}
function masterGeo(){return new Promise(resolve=>{if(!navigator.geolocation)return resolve(null);navigator.geolocation.getCurrentPosition(p=>resolve({lat:p.coords.latitude,lng:p.coords.longitude}),()=>resolve(null),{enableHighAccuracy:true,timeout:7000})})}
async function renderEmployeeWorkPanel(){
 if(!["employee","maintenance_technician"].includes(role()))return "";
 let rows=[];
 try{rows=await loadEmployeeOperationalServices()}catch(e){return '<div class="panel"><div class="msg">'+esc(e.message||"No se pudieron cargar sus trabajos.")+'</div></div>'}
 const pids=[...new Set(rows.map(x=>x.property_id).filter(Boolean))];
 const cids=[...new Set(rows.map(x=>x.client_id).filter(Boolean))];
 let pm={},cm={};
 if(pids.length){const q=await sb.from("properties").select("id,name,code,address,city,client_id").in("id",pids).eq("company_id",currentProfile.company_id);(q.data||[]).forEach(p=>pm[p.id]=p)}
 if(cids.length){const q=await sb.from("clients").select("id,name").in("id",cids).eq("company_id",currentProfile.company_id);(q.data||[]).forEach(x=>cm[x.id]=x)}
 const body=rows.length?rows.map(x=>{
   const p=pm[x.property_id],cl=cm[x.client_id],related=!!x.__relatedCleaning;
   return '<div class="line-item" style="align-items:flex-start;gap:12px"><span style="flex:1"><b>'+esc(related?"🧹 Limpieza · seguimiento":"🔧 "+serviceTypeLabel(x.service_type))+'</b><small style="display:block;margin-top:3px">'+esc(x.code||"—")+' · '+esc(cl?.name||"Cliente")+'</small><small style="display:block">'+esc(p?.name||p?.code||"Apartamento")+(p?.address?" · "+esc(p.address):"")+'</small></span><span style="text-align:right"><span class="status '+esc(x.status||"")+'">'+esc(statusNames[x.status]||x.status||"—")+'</span><small style="display:block;margin-top:5px">'+esc(x.scheduled_at?romanoMadridLabel(x.scheduled_at):"Sin horario")+'</small><button class="btn" style="margin-top:6px" onclick="'+(related?"viewRelatedCleaning":"viewService")+'(\''+x.id+'\')">'+(related?"Seguimiento":"Ver")+'</button></span></div>';
 }).join(""):'<div class="empty">No tiene trabajos asignados.</div>';
 return '<div class="panel" style="margin-bottom:14px"><div class="panel-head"><div><h3>Mis trabajos</h3><div class="muted">Mantenimiento asignado y, para funcionarios de mantenimiento, el estado de la limpieza relacionada.</div></div><span class="pill">'+rows.length+'</span></div>'+body+'</div>';
}
async function renderLocationsMaster(){
 const r=role(),isStaff=["employee","maintenance_technician"].includes(r),isManager=["admin","supervisor"].includes(r);
 const work=isStaff?await renderEmployeeWorkPanel():"";
 const mapIntro=r==="client"?"Mapa de sus propiedades autorizadas.":(isStaff?"Su ubicación GPS durante los servicios.":"Seguimiento del equipo en tiempo real · ubicación compartida durante los servicios.");
 $("content").innerHTML=work+'<div class="panel" style="margin-bottom:14px"><div class="panel-head"><div><h2 style="margin:0;font:25px Georgia,serif">Centro de Operaciones</h2><div class="muted">'+mapIntro+'</div></div><button class="btn" onclick="openPage(\'operations\')">↻ Actualizar</button></div><div id="rpcOpsKpis" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:9px;margin:14px 0"></div><div class="rpc-ops-layout" style="display:grid;grid-template-columns:minmax(0,1.7fr) minmax(260px,1fr);gap:14px"><section class="panel" style="padding:10px;margin:0"><div class="panel-head"><div><h3 style="margin:0">Mapa del equipo</h3><small class="muted">Avatares con última posición GPS registrada</small></div><span class="pill" id="rpcOpsMapCount">0 localizaciones</span></div><div id="radarMap" class="master-map" style="height:520px;min-height:360px;border-radius:14px;overflow:hidden"></div><div class="muted" style="font-size:11px;margin-top:8px">La posición só aparece quando a funcionária inicia/usa o GPS do serviço e autoriza a localização no telemóvel.</div></section><section class="panel" style="margin:0"><div class="panel-head"><div><h3 style="margin:0">Equipa em serviço</h3><small class="muted">Estado e atividade atual</small></div><span class="pill" id="rpcOpsTeamCount">0</span></div><div id="rpcOpsTeamList"><div class="muted">A carregar equipa…</div></div></section></div></div>';
 const cssId="rpc-ops-style";if(!document.getElementById(cssId)){const st=document.createElement("style");st.id=cssId;st.textContent=".rpc-ops-kpi{background:var(--soft,#f7f2e9);border:1px solid var(--line,#e8dfd1);border-radius:12px;padding:12px}.rpc-ops-kpi small{display:block;color:var(--muted,#777);font-size:11px}.rpc-ops-kpi b{display:block;font:24px Georgia,serif;margin-top:3px}.rpc-ops-person{display:flex;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--line,#eee5d9)}.rpc-ops-avatar{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#e8dcc8;color:#6d5431;font-weight:700;border:2px solid #c6a66a;flex-shrink:0}.rpc-ops-dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:5px;background:#aaa}.rpc-ops-marker{width:48px;height:48px;border-radius:50%;background:#fff;border:3px solid #c6a66a;box-shadow:0 2px 12px #0003;display:grid;place-items:center;font-weight:700;color:#6d5431;font-size:13px}.rpc-ops-marker.active{border-color:#3c9b69}.rpc-ops-marker.paused{border-color:#d49a38}@media(max-width:760px){.rpc-ops-layout{grid-template-columns:1fr!important}.rpc-ops-layout #radarMap{height:390px!important}}";document.head.appendChild(st)}
 if(!window.L){$("rpcOpsTeamList").innerHTML='<div class="notice">O mapa não está disponível neste momento.</div>';return}
 const m=L.map("radarMap").setView([40.4168,-3.7038],12);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(m);
 if(demoMode){$("rpcOpsTeamList").innerHTML='<div class="notice">Modo de demonstração: não são apresentadas localizações reais.</div>';$("rpcOpsKpis").innerHTML='<div class="rpc-ops-kpi"><small>Localizações reais</small><b>0</b></div>';return}
 if(r==="client"){
  const cr=await sb.from("clients").select("id,name").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
  if(cr.error||!cr.data){toast(cr.error?.message||"No se encontró el cliente asociado.");return}
  const pr=await sb.from("properties").select("id,name,code,address,city,latitude,longitude").eq("company_id",currentProfile.company_id).eq("client_id",cr.data.id).not("latitude","is",null).not("longitude","is",null).order("name");
  (pr.data||[]).forEach(p=>L.marker([Number(p.latitude),Number(p.longitude)]).addTo(m).bindPopup("<b>"+esc(p.name||p.code||"Propiedad")+"</b><br>"+esc([p.address,p.city].filter(Boolean).join(" · ")||"Sin dirección")));
  $("rpcOpsTeamList").innerHTML='<div class="notice">Solo se muestran las propiedades de su propia cuenta.</div>';$("rpcOpsKpis").innerHTML='<div class="rpc-ops-kpi"><small>Propiedades en mapa</small><b>'+(pr.data||[]).length+'</b></div>';return;
 }
 if(isStaff){
  const loc=await sb.from("employee_locations").select("profile_id,latitude,longitude,accuracy_m,recorded_at").eq("company_id",currentProfile.company_id).eq("profile_id",currentUser.id).order("recorded_at",{ascending:false}).limit(1);
  const x=loc.data?.[0];if(x&&Number.isFinite(Number(x.latitude))&&Number.isFinite(Number(x.longitude)))L.marker([Number(x.latitude),Number(x.longitude)]).addTo(m).bindPopup("Minha última posição<br>"+esc(romanoMadridLabel(x.recorded_at)));
  $("rpcOpsTeamList").innerHTML=x?'<div class="notice">Última posição registada: '+esc(romanoMadridLabel(x.recorded_at))+'</div>':'<div class="empty">Ainda não existe localização GPS registada.</div>';return;
 }
 if(!isManager)return;
 const [ep,lr,sr]=await Promise.all([
  sb.from("employee_profiles").select("id,profile_id,full_name,employee_code,function_title,active").eq("company_id",currentProfile.company_id).eq("active",true).order("full_name"),
  sb.from("employee_locations").select("profile_id,latitude,longitude,accuracy_m,recorded_at,service_id").eq("company_id",currentProfile.company_id).order("recorded_at",{ascending:false}).limit(1000),
  sb.from("services").select("id,code,service_type,typology,status,scheduled_at,assigned_employee_id,property_id").eq("company_id",currentProfile.company_id).order("scheduled_at",{ascending:true}).limit(500)
 ]);
 if(ep.error||lr.error||sr.error){$("rpcOpsTeamList").innerHTML='<div class="notice">'+esc(ep.error?.message||lr.error?.message||sr.error?.message||"Erro ao carregar o Centro de Operações")+'</div>';return}
 const employees=ep.data||[],latest={};(lr.data||[]).forEach(x=>{if(!latest[x.profile_id])latest[x.profile_id]=x});
 const activeStatuses=["on_the_way","in_progress","paused","supervision_pending","scheduled"],services=sr.data||[];
 const byEmployee={};services.forEach(x=>{if(x.assigned_employee_id&&activeStatuses.includes(String(x.status||"").toLowerCase()))(byEmployee[x.assigned_employee_id]||(byEmployee[x.assigned_employee_id]=[])).push(x)});
 const propertyIds=[...new Set(services.map(x=>x.property_id).filter(Boolean))],propertyMap={};
 if(propertyIds.length){const pr=await sb.from("properties").select("id,name,code,address,city,latitude,longitude").eq("company_id",currentProfile.company_id).in("id",propertyIds);(pr.data||[]).forEach(x=>propertyMap[x.id]=x)}
 const locEmployees=employees.filter(e=>e.profile_id&&latest[e.profile_id]&&Number.isFinite(Number(latest[e.profile_id].latitude))&&Number.isFinite(Number(latest[e.profile_id].longitude)));
 const bounds=[];
 const statusText={on_the_way:"A caminho",in_progress:"Em serviço",paused:"Pausado",supervision_pending:"Aguardando supervisão",scheduled:"Agendado",completed:"Finalizado"};
 const cards=employees.map(e=>{
  const sv=(byEmployee[e.profile_id]||[])[0],loc=latest[e.profile_id],prop=sv?propertyMap[sv.property_id]:null,st=sv?.status||"Sem serviço ativo";
  const initials=String(e.full_name||"R").trim().split(/\s+/).slice(0,2).map(x=>x[0]).join("").toUpperCase();
  const dot=st==="in_progress"?"#3c9b69":st==="paused"?"#d49a38":st==="on_the_way"?"#4c83c5":"#aaa";
  if(loc&&Number.isFinite(Number(loc.latitude))&&Number.isFinite(Number(loc.longitude))){
   const ll=[Number(loc.latitude),Number(loc.longitude)];bounds.push(ll);
   const icon=L.divIcon({className:"",html:'<div class="rpc-ops-marker '+(st==="in_progress"?"active":st==="paused"?"paused":"")+'">'+esc(initials)+'</div>',iconSize:[48,48],iconAnchor:[24,24]});
   const popup='<b>'+esc(e.full_name||"Funcionária")+'</b><br>'+esc(statusText[st]||st)+'<br>'+esc(prop?.name||prop?.code||"Sem apartamento associado")+'<br><small>GPS: '+esc(romanoMadridLabel(loc.recorded_at))+'</small>';
   L.marker(ll,{icon}).addTo(m).bindPopup(popup);
  }
  return '<div class="rpc-ops-person"><div class="rpc-ops-avatar">'+esc(initials)+'</div><div style="min-width:0;flex:1"><b style="display:block">'+esc(e.full_name||"Funcionária")+'</b><small class="muted">'+esc(e.function_title||e.employee_code||"Equipa")+'</small><div style="font-size:12px;margin-top:4px"><i class="rpc-ops-dot" style="background:'+dot+'"></i>'+esc(statusText[st]||st)+'</div>'+(prop?'<small class="muted">'+esc(prop.name||prop.code||"Apartamento")+'</small>':"")+'</div><small class="muted" style="white-space:nowrap">'+(loc?esc(romanoMadridTimeLabel(loc.recorded_at)):"Sem GPS")+'</small></div>';
 }).join("");
 $("rpcOpsTeamList").innerHTML=cards||'<div class="empty">Não existem funcionárias ativas registadas.</div>';
 $("rpcOpsTeamCount").textContent=employees.length+" funcionárias";
 $("rpcOpsMapCount").textContent=locEmployees.length+" localizações";
 const inService=Object.values(byEmployee).filter(a=>a.some(x=>["on_the_way","in_progress","paused"].includes(x.status))).length,paused=services.filter(x=>x.status==="paused").length,done=services.filter(x=>x.status==="completed").length;
 $("rpcOpsKpis").innerHTML=[["Equipa ativa",employees.length],["Com GPS",locEmployees.length],["Em serviço",inService],["Pausados",paused],["Finalizados",done]].map(x=>'<div class="rpc-ops-kpi"><small>'+x[0]+'</small><b>'+x[1]+'</b></div>').join("");
 if(bounds.length>1)m.fitBounds(bounds,{padding:[35,35],maxZoom:14});else if(bounds.length===1)m.setView(bounds[0],15);
}
async function renderMaterialsMaster(){
 const r=await sb.from("material_requests").select("id,company_id,requested_by,item_name,quantity,unit,status,created_at,notes").eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(200);
 if(r.error){$("content").innerHTML='<div class="panel"><h3>Solicitações de materiais</h3><div class="empty">'+esc(r.error.message)+'</div></div>';return}
 const canManage=["admin","supervisor"].includes(role());
 const resolved=s=>["resolved","completed","done","closed","fulfilled"].includes(String(s||"").toLowerCase());
 const statusLabel=s=>resolved(s)?"Finalizado":String(s||"requested")==="requested"?"Solicitado":String(s||"");
 const rows=r.data||[];
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Solicitações de materiais</h3><div class="muted">Sacos de lixo · vidro · móvel · WC · ferramentas · outros</div></div><button class="btn gold" onclick="masterMaterialRequest()">＋ Pedir material</button></div>'+(rows.length?rows.map(x=>{
  const done=resolved(x.status);
  const deleteAction=canManage&&done?'<button type="button" class="material-swipe-delete" data-id="'+esc(x.id)+'" aria-label="Apagar solicitação" onclick="deleteResolvedMasterMaterial(this.dataset.id)">Apagar</button>':"";
  return '<div class="material-swipe-row" style="position:relative;overflow:hidden;border-bottom:1px solid var(--line,#e9dfd1);margin:0;border-radius:10px">'+deleteAction+'<div class="line-item material-swipe-card" style="position:relative;z-index:1;align-items:center;gap:12px;background:var(--panel,#fffdf9);transition:transform .2s ease;touch-action:pan-y;padding:12px 0"><span style="flex:1;min-width:0"><b>'+esc(x.item_name)+'</b> · '+esc(x.quantity)+' '+esc(x.unit||"un")+'<br><small>'+esc(romanoMadridShortDateTime(x.created_at))+'</small>'+(x.notes?'<br><small>'+esc(x.notes)+'</small>':"")+'</span><span class="status">'+esc(statusLabel(x.status))+'</span>'+(canManage&&!done?'<button class="btn" onclick="resolveMasterMaterial(\''+x.id+'\')">Marcar como concluído</button>':"")+'</div></div>';
 }).join(""):'<div class="empty">Sem solicitações.</div>')+'</div>';
 $("content").querySelectorAll(".material-swipe-row").forEach(row=>{
  const card=row.querySelector(".material-swipe-card");let sx=0,sy=0;
  card.addEventListener("touchstart",ev=>{const t=ev.touches&&ev.touches[0];if(t){sx=t.clientX;sy=t.clientY}},{passive:true});
  card.addEventListener("touchend",ev=>{const t=ev.changedTouches&&ev.changedTouches[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2){if(dx<0&&row.querySelector(".material-swipe-delete")){card.style.transform="translateX(-92px)";row.classList.add("is-swiped")}else if(dx>0){card.style.transform="translateX(0)";row.classList.remove("is-swiped")}}},{passive:true});
  let sxMouse=0,mouseDown=false;
  card.addEventListener("mousedown",ev=>{sxMouse=ev.clientX;mouseDown=true});
  card.addEventListener("mouseup",ev=>{if(!mouseDown)return;mouseDown=false;const dx=ev.clientX-sxMouse;if(Math.abs(dx)>45){if(dx<0&&row.querySelector(".material-swipe-delete")){card.style.transform="translateX(-92px)";row.classList.add("is-swiped")}else if(dx>0){card.style.transform="translateX(0)";row.classList.remove("is-swiped")}}});
 });
}
async function resolveMasterMaterial(id){
 if(!["admin","supervisor"].includes(role())){toast("Só o administrador ou supervisor pode resolver pedidos.");return}
 if(!confirm("Marcar esta solicitação de material como resolvida?"))return;
 const r=await sb.from("material_requests").update({status:"fulfilled"}).eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível resolver: "+r.error.message);return}
 toast("Solicitação marcada como resolvida.");await renderMaterialsMaster();
}
async function deleteResolvedMasterMaterial(id){
 if(!["admin","supervisor"].includes(role())){toast("Só o administrador ou supervisor pode apagar pedidos.");return}
 const check=await sb.from("material_requests").select("id,status").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(check.error){toast("Não foi possível verificar a solicitação: "+check.error.message);return}
 if(!["resolved","completed","done","closed","fulfilled"].includes(String(check.data.status||"").toLowerCase())){toast("Só é possível apagar solicitações finalizadas.");return}
 if(!confirm("Apagar definitivamente esta solicitação finalizada? O stock recebido não será alterado. Esta ação não pode ser desfeita."))return;
 const r=await sb.from("material_requests").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível apagar: "+r.error.message);return}
 toast("Solicitação finalizada apagada.");await renderMaterialsMaster();
}
function masterMaterialRequest(){openModal("Pedir material","<form onsubmit='saveMasterMaterial(event)'><div class='two'><div class='field'><label>Material</label><input id='mmName' required placeholder='Sacos de lixo, produto vidro...'></div><div class='field'><label>Quantidade</label><input id='mmQty' type='number' min='1' value='1'></div></div><div class='field'><label>Observación</label><textarea id='mmNote'></textarea></div><button class='primary'>Enviar al supervisor</button></form>")}
async function saveMasterMaterial(e){e.preventDefault();const r=await sb.from("material_requests").insert({company_id:currentProfile.company_id,requested_by:currentUser.id,item_name:$("mmName").value.trim(),quantity:Number($("mmQty").value||1),unit:"un",notes:$("mmNote").value.trim()||null});if(r.error)toast(r.error.message);else{closeModal();toast("Pedido de material enviado");renderMaterialsMaster()}}
async function renderAIMaster(){$("content").innerHTML='<div class="master-cols"><div class="panel"><h3>ROMANO IA</h3><p class="muted">Alertas e análises sem alteração automática de dados.</p><div class="actions"><button class="btn gold" onclick="aiConflict()">Conflictos de horario</button><button class="btn" onclick="aiStock()">Stock crítico</button><button class="btn" onclick="aiDispatch()">Dispatch</button></div><div id="aiMasterResult" style="margin-top:12px"></div></div><div class="panel"><h3>Regras</h3><p class="muted">A IA usa somente dados registrados/verificáveis. Toda decisão sensível permanece auditável.</p></div></div>'}
async function aiConflict(){
 const box=$("aiMasterResult");if(!box)return;
 box.innerHTML='<div class="notice">ROMANO IA está analizando agenda, funcionário, cliente, apartamento, horários y estados dos serviços…</div>';
 const r=await sb.from("services").select("id,assigned_employee_id,scheduled_at,code,status,client_id,property_id,service_type,typology,priority").not("assigned_employee_id","is",null).not("scheduled_at","is",null).in("status",["scheduled","on_the_way","in_progress","paused","supervision_pending"]).eq("company_id",currentProfile.company_id).order("scheduled_at");
 if(r.error){box.innerHTML='<div class="danger2">'+esc(r.error.message)+'</div>';return}
 const rows=r.data||[],eids=[...new Set(rows.map(x=>x.assigned_employee_id).filter(Boolean))],cids=[...new Set(rows.map(x=>x.client_id).filter(Boolean))],pids=[...new Set(rows.map(x=>x.property_id).filter(Boolean))];
 const [er,cr,pr]=await Promise.all([
   eids.length?sb.from("profiles").select("id,full_name,role").in("id",eids):Promise.resolve({data:[]}),
   cids.length?sb.from("clients").select("id,name").in("id",cids):Promise.resolve({data:[]}),
   pids.length?sb.from("properties").select("id,name,code,address,city").in("id",pids):Promise.resolve({data:[]})
 ]);
 const em=Object.fromEntries((er.data||[]).map(x=>[x.id,x])),cm=Object.fromEntries((cr.data||[]).map(x=>[x.id,x])),pm=Object.fromEntries((pr.data||[]).map(x=>[x.id,x])),groups={};
 rows.forEach(x=>(groups[x.assigned_employee_id]??=[]).push(x));
 const conflicts=[];
 Object.entries(groups).forEach(([employeeId,list])=>{
   list.sort((a,b)=>new Date(a.scheduled_at)-new Date(b.scheduled_at));
   for(let i=0;i<list.length;i++)for(let j=i+1;j<list.length;j++){
     const a=list[i],b=list[j],gap=Math.round((new Date(b.scheduled_at)-new Date(a.scheduled_at))/60000);
     if(gap<120)conflicts.push({employeeId,a,b,gap});
   }
 });
 let html='<div class="panel" style="margin:0"><div class="panel-head"><div><h3>ROMANO IA · Análise operacional</h3><div class="muted">'+rows.length+' serviços ativos analisados</div></div><span class="pill">'+conflicts.length+' conflito(s)</span></div>';
 if(!conflicts.length){
   html+='<div class="notice"><b>Nenhum conflito de horário detectado.</b><br>Foram comparados funcionário, horário, cliente, apartamento e estado dos serviços ativos.</div>';
 }else{
   html+='<div class="danger2"><b>Conflitos encontrados</b></div>';
   html+=conflicts.map((z,n)=>{
     const emp=em[z.employeeId],a=z.a,b=z.b;
     const ac=cm[a.client_id]?.name||"Cliente não identificado",bc=cm[b.client_id]?.name||"Cliente não identificado";
     const ap=pm[a.property_id]?.name||pm[a.property_id]?.code||"Apartamento não identificado",bp=pm[b.property_id]?.name||pm[b.property_id]?.code||"Apartamento não identificado";
     const ta=new Date(a.scheduled_at).toLocaleString("es-ES"),tb=new Date(b.scheduled_at).toLocaleString("es-ES");
     const explanation=z.gap<0?"Os horários se sobrepõem.":"Há menos de 2 horas entre os dois serviços; é necessário verificar deslocamento e duração.";
     return '<div class="panel" style="margin-top:10px"><div><b>Conflito '+(n+1)+'</b> · '+esc(emp?.full_name||"Funcionário")+'</div>'+
       '<div class="two" style="margin-top:10px"><div><small class="muted">Serviço A</small><p><b>'+esc(a.code)+'</b><br>'+esc(ac)+' · '+esc(ap)+'<br>'+esc(ta)+'<br>'+esc(serviceTypeLabel(a.service_type))+'</p></div>'+
       '<div><small class="muted">Serviço B</small><p><b>'+esc(b.code)+'</b><br>'+esc(bc)+' · '+esc(bp)+'<br>'+esc(tb)+'<br>'+esc(serviceTypeLabel(b.service_type))+'</p></div></div>'+
       '<div class="notice"><b>O que está acontecendo:</b> '+esc(explanation)+'<br><b>Intervalo:</b> '+Math.abs(z.gap)+' min.<br><b>Prioridades:</b> '+esc(servicePriorityLabel(a.priority))+' / '+esc(servicePriorityLabel(b.priority))+'</div>'+
       '<div class="actions"><button class="btn" onclick="viewService(\''+esc(a.id)+'\')">Abrir A</button><button class="btn" onclick="viewService(\''+esc(b.id)+'\')">Abrir B</button></div></div>';
   }).join("");
 }
 html+='<div class="notice" style="margin-top:12px"><b>ROMANO IA não altera a agenda automaticamente.</b> Ela explica o conflito para que Administração/Supervisão possa decidir.</div></div>';
 box.innerHTML=html;
}
async function aiStock(){const r=await sb.from("stock_items").select("name,quantity,min_quantity").order("name");const c=(r.data||[]).filter(x=>Number(x.quantity)<=Number(x.min_quantity));$("aiMasterResult").innerHTML=c.length?c.map(x=>'<div class="danger2" style="margin-top:6px">'+esc(x.name)+' · '+x.quantity+' / mínimo '+x.min_quantity+'</div>').join(""):'<div class="notice">Stock dentro dos mínimos.</div>'}
async function aiDispatch(){const r=await sb.from("service_dispatch_attempts").select("service_id,employee_id,response,expires_at").eq("response","pending").order("expires_at");$("aiMasterResult").innerHTML=r.data?.length?r.data.map(x=>'<div class="notice" style="margin-top:6px">Dispatch pendente · expira '+new Date(x.expires_at).toLocaleTimeString("es-ES")+'</div>').join(""):'<div class="notice">Nenhum dispatch pendente.</div>'}

const SUPABASE_URL="https://ztjfvqcutwlfbqmtclyv.supabase.co";
const SUPABASE_KEY="sb_publishable_OwekejMFUr_3hdujnJzxOw_SI-5vEJj";
const sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,experimental:{passkey:true}}});
const $=id=>document.getElementById(id); let currentUser=null,currentProfile=null;const demoMode=false;
const roleNames={admin:"Administrador",supervisor:"Supervisor",employee:"Funcionario de Limpieza",maintenance_technician:"Técnico de Mantenimiento",client:"Cliente"};
/* ROMANO PROFILE MASTER · one interface model per role, shared by every user of that role. */
const ROMANO_PROFILE_MASTER=Object.freeze({
 admin:Object.freeze({key:"admin",label:"Administrador",allowed:["profitability","packs_amenities","stock_inventory","property_inspections","evidence_archive","dashboard","service_journey","operations","services","newservice","newservice_cleaning","newservice_maintenance","calendar","change_requests","schedule_requests","emergency","maintenance_catalog","cleaning_catalog","clients","properties","units","prepostos","employees","teams","journey","locations","materialsreq","stock_catalog","linen_catalog","laundry_catalog","amenities_catalog","recurring","catalog","quotes","finance","company_costs","receipts","invoices","documents","service_history","chat","notifications","search","reports","sync","backup","ai","audit","privacy","security","profile"]}),
 supervisor:Object.freeze({key:"supervisor",label:"Supervisor",allowed:["packs_amenities","stock_inventory","property_inspections","evidence_archive","dashboard","service_journey","operations","services","newservice","newservice_cleaning","newservice_maintenance","calendar","change_requests","schedule_requests","emergency","clients","properties","units","employees","teams","journey","locations","materialsreq","recurring","quotes","documents","service_history","chat","notifications","search","reports","sync","ai","audit","privacy","security","profile"]}),
 employee:Object.freeze({key:"employee",label:"Funcionario de Limpieza",allowed:["packs_amenities","dashboard","service_journey","services","calendar","journey","my_schedule","materialsreq","locations","chat","documents","employee_documents","notifications","sync","profile","security"]}),
 maintenance_technician:Object.freeze({key:"maintenance_technician",label:"Técnico de Mantenimiento",allowed:["packs_amenities","property_inspections","evidence_archive","dashboard","service_journey","operations","services","newservice","newservice_maintenance","calendar","journey","locations","materialsreq","emergency","chat","notifications","employee_documents","sync","profile","security"]}),
 client:Object.freeze({key:"client",label:"Cliente",allowed:["packs_amenities","property_inspections","evidence_archive","dashboard","service_journey","services","newservice","newservice_cleaning","newservice_maintenance","calendar","change_requests","properties","units","prepostos","quotes","documents","service_history","chat","notifications","emergency","locations","sync","profile"]})
});
function romanoProfileMaster(roleKey=role()){return ROMANO_PROFILE_MASTER[roleKey]||ROMANO_PROFILE_MASTER.client}
function romanoProfileCan(page,roleKey=role()){if(page==="schedule_requests"&&["admin","supervisor"].includes(String(roleKey||"").toLowerCase()))return true;return romanoProfileMaster(roleKey).allowed.includes(page)}
function isMaintenanceTechnician(){return role()==="maintenance_technician"}
function isCleaningEmployee(){return role()==="employee"}
const statusNames={requested:"Solicitado",scheduled:"Programado",on_the_way:"A camino",in_progress:"Iniciado",paused:"Pausado",supervised:"Supervisado",completed:"Finalizado",approved:"Aprobado",rejected:"Rechazado",returned:"Devuelto",cancelled:"Cancelado"};
const DEMO_CLIENTS=[{id:"demo-c1",name:"Alehost",email:"operaciones@alehost.demo",phone:"+34 600 100 201",created_at:"2026-09-20T09:00:00Z"},{id:"demo-c2",name:"Booking Premium Madrid",email:"madrid@booking.demo",phone:"+34 600 100 202",created_at:"2026-09-19T10:00:00Z"},{id:"demo-c3",name:"Málaga Luxury Stays",email:"malaga@luxury.demo",phone:"+34 600 100 203",created_at:"2026-09-18T11:00:00Z"},{id:"demo-c4",name:"Clínica Retiro",email:"contacto@clinica.demo",phone:"+34 600 100 204",created_at:"2026-09-17T12:00:00Z"},{id:"demo-c5",name:"Hotel Boutique Salamanca",email:"hotel@boutique.demo",phone:"+34 600 100 205",created_at:"2026-09-16T13:00:00Z"}];
const DEMO_PROPERTIES=[{id:"demo-p1",code:"ALE-T2-001",name:"Apartamento Alehost · Serrano",property_type:"T2",beds_single:0,beds_double:0,address:"Calle de Serrano 42",city:"Madrid",country:"España",client_id:"demo-c1",status:"Activo"},{id:"demo-p2",code:"ALE-T1-002",name:"Apartamento Alehost · Retiro",property_type:"T1",beds_single:0,beds_double:0,address:"Calle de Alcalá 118",city:"Madrid",country:"España",client_id:"demo-c1",status:"Activo"},{id:"demo-p3",code:"BKG-T4-003",name:"Villa Premium · Marbella",property_type:"T4",beds_single:0,beds_double:0,address:"Nueva Andalucía",city:"Marbella",country:"España",client_id:"demo-c2",status:"En servicio"},{id:"demo-p4",code:"MLS-T3-004",name:"Luxury Stay · Málaga Centro",property_type:"T3",beds_single:0,beds_double:0,address:"Calle Larios 18",city:"Málaga",country:"España",client_id:"demo-c3",status:"Activo"},{id:"demo-p5",code:"CLI-T2-005",name:"Clínica Retiro",property_type:"T2",beds_single:0,beds_double:0,address:"Calle Ibiza 11",city:"Madrid",country:"España",client_id:"demo-c4",status:"Mantenimiento"}];
const DEMO_EMPLOYEES=[{id:"demo-e1",employee_code:"RPC-001",phone:"+34 610 100 301",email:"ana.demo@romano.test",nif_nie:"DEMO001",hire_date:"2025-02-10",function_title:"Limpieza · 5★",salary:1450,active:true},{id:"demo-e2",employee_code:"RPC-002",phone:"+34 610 100 302",email:"carla.demo@romano.test",nif_nie:"DEMO002",hire_date:"2025-03-14",function_title:"Limpieza · Supervisión",salary:1650,active:true},{id:"demo-e3",employee_code:"RPC-003",phone:"+34 610 100 303",email:"pedro.demo@romano.test",nif_nie:"DEMO003",hire_date:"2025-04-18",function_title:"Pintura y mantenimiento",salary:1600,active:true},{id:"demo-e4",employee_code:"RPC-004",phone:"+34 610 100 304",email:"joao.demo@romano.test",nif_nie:"DEMO004",hire_date:"2025-05-20",function_title:"Mantenimiento",salary:1580,active:true}];
const DEMO_INVOICES=[{id:"demo-inv-1",number:"DEMO-RPC-001",status:"paid",subtotal:420,tax_rate:21,tax_amount:88.2,total:508.2,due_at:"2026-10-05T00:00:00Z",paid_at:"2026-09-22T14:00:00Z",created_at:"2026-09-20T09:00:00Z"},{id:"demo-inv-2",number:"DEMO-RPC-002",status:"sent",subtotal:310,tax_rate:21,tax_amount:65.1,total:375.1,due_at:"2026-10-10T00:00:00Z",paid_at:null,created_at:"2026-09-21T09:00:00Z"},{id:"demo-inv-3",number:"DEMO-RPC-003",status:"overdue",subtotal:190,tax_rate:21,tax_amount:39.9,total:229.9,due_at:"2026-09-15T00:00:00Z",paid_at:null,created_at:"2026-08-30T09:00:00Z"}];
let DEMO_PAYMENTS=[{id:"demo-pay-1",amount:508.2,method:"Transferencia",paid_at:"2026-09-22T14:00:00Z",reference:"DEMO-001",notes:"Pago demo"},{id:"demo-pay-2",amount:242,method:"Tarjeta",paid_at:"2026-09-21T12:30:00Z",reference:"DEMO-002",notes:"Pago demo"},{id:"demo-pay-3",amount:180,method:"Transferencia",paid_at:"2026-09-19T16:00:00Z",reference:"DEMO-003",notes:"Pago demo"}];
/* old demo payments disabled */ const __OLD_DEMO_PAYMENTS=[{amount:508.2,method:"Transferencia",paid_at:"2026-09-22T14:00:00Z"},{amount:242,method:"Tarjeta",paid_at:"2026-09-21T12:30:00Z"},{amount:180,method:"Transferencia",paid_at:"2026-09-19T16:00:00Z"}];
function demoPhotoData(id){try{return localStorage.getItem("romano-demo-photo-"+id)||""}catch(e){return ""}}
function demoSavePhoto(id,data){try{if(data)localStorage.setItem("romano-demo-photo-"+id,data);else localStorage.removeItem("romano-demo-photo-"+id)}catch(e){console.warn("photo storage",e)}}
function demoPropertyPhotoData(id){try{return localStorage.getItem("romano-demo-property-photo-"+id)||""}catch(e){return ""}}
function demoSavePropertyPhoto(id,data){try{if(data)localStorage.setItem("romano-demo-property-photo-"+id,data);else localStorage.removeItem("romano-demo-property-photo-"+id)}catch(e){console.warn("property photo storage",e)}}
function photoBox(url,name,small=false){const initial=esc((name||"R").trim().charAt(0).toUpperCase());return url?'<img class="profile-photo'+(small?"-sm":"")+'" src="'+esc(url)+'" alt="Foto de perfil">':'<span class="profile-photo-placeholder'+(small?"-sm":"")+'">'+initial+'</span>'}
function photoPreview(inputId,previewId,name){const f=$(inputId)?.files?.[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{const el=$(previewId);if(el)el.innerHTML=photoBox(rd.result,name,false)};rd.readAsDataURL(f)}
function readDemoPhoto(inputId){return new Promise(resolve=>{const f=$(inputId)?.files?.[0];if(!f)return resolve("");const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const size=320,scale=Math.min(1,size/Math.max(img.width,img.height)),w=Math.max(1,Math.round(img.width*scale)),h=Math.max(1,Math.round(img.height*scale)),cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(img,0,0,w,h);resolve(cv.toDataURL("image/jpeg",.82))};img.src=rd.result};rd.readAsDataURL(f)})}
function demoFindClient(id){return DEMO_CLIENTS.find(x=>x.id===id)}
function demoFindProperty(id){return DEMO_PROPERTIES.find(x=>x.id===id)}
const ROMANO_TIME_ZONE="Europe/Madrid";
const ROMANO_TIME_LOCALE="es-ES";
function romanoMadridParts(date=new Date()){
 const parts=new Intl.DateTimeFormat("en-CA",{timeZone:ROMANO_TIME_ZONE,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(date);
 return Object.fromEntries(parts.filter(p=>p.type!=="literal").map(p=>[p.type,p.value]));
}
function romanoMadridValidDate(value){const d=value instanceof Date?value:new Date(value);return Number.isFinite(d.getTime())?d:null}
function romanoMadridLabel(date=new Date()){
 const d=romanoMadridValidDate(date);if(!d)return "—";
 return new Intl.DateTimeFormat(ROMANO_TIME_LOCALE,{timeZone:ROMANO_TIME_ZONE,dateStyle:"short",timeStyle:"medium"}).format(d);
}
function romanoMadridShortDateTime(date){const d=romanoMadridValidDate(date);if(!d)return "—";return new Intl.DateTimeFormat(ROMANO_TIME_LOCALE,{timeZone:ROMANO_TIME_ZONE,day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).format(d)}
function romanoMadridInputValue(date=new Date()){
 const p=romanoMadridParts(date);
 return p.year+"-"+p.month+"-"+p.day+"T"+p.hour+":"+p.minute;
}
function romanoMadridOffsetMinutes(date=new Date()){
 const p=new Intl.DateTimeFormat("en-US",{timeZone:ROMANO_TIME_ZONE,timeZoneName:"shortOffset",hour:"2-digit"}).formatToParts(date);
 const z=p.find(x=>x.type==="timeZoneName")?.value||"GMT";
 const m=z.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
 if(!m)return 0;
 return (m[1]==="-"?-1:1)*(Number(m[2])*60+Number(m[3]||0));
}
function romanoMadridInputToDate(value){
 const m=String(value||"").match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
 if(!m)return null;
 const base=Date.UTC(Number(m[1]),Number(m[2])-1,Number(m[3]),Number(m[4]),Number(m[5]),0);
 let guess=new Date(base);
 for(let i=0;i<3;i++)guess=new Date(base-romanoMadridOffsetMinutes(guess)*60000);
 return guess;
}
function romanoServiceScheduleKind(serviceType){
 const t=String(serviceType||"").toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g,"");
 if(/check[ -]?in|entrada/.test(t))return "checkin";
 if(/check[ -]?out|salida/.test(t))return "checkout";
 return null;
}
function romanoRequiredHour(serviceType){
 const kind=romanoServiceScheduleKind(serviceType);
 return kind==="checkin"?15:kind==="checkout"?11:null;
}
function romanoValidateServiceTime(serviceType,iso){
 const hour=romanoRequiredHour(serviceType);
 if(hour==null||!iso)return null;
 const d=new Date(iso);
 const madridHour=Number(romanoMadridParts(d).hour),madridMinute=Number(romanoMadridParts(d).minute);
 const ok=madridHour===hour&&madridMinute===0;
 return ok?null:(romanoServiceScheduleKind(serviceType)==="checkin"?"El check-in debe programarse a las 15:00.":"El check-out debe programarse a las 11:00.");
}
function romanoAdvanceDefault(scheduledAt){
 const now=new Date(),scheduled=scheduledAt?new Date(scheduledAt):null;
 if(!scheduled||Number.isNaN(scheduled.getTime())||scheduled<=now)return {scheduled,desired:null};
 const desired=new Date(scheduled.getTime()-60*60000);
 return {scheduled,desired};
}
const DEMO_CHANGE_REQUESTS=[];
const DEMO_SERVICES=[{id:"demo-s1",code:"DEMO-SRV-001",service_type:"Check-in · Limpieza 5★",typology:"T2",status:"on_the_way",priority:"normal",scheduled_at:"2026-09-24T15:00:00+02:00",assigned_employee_id:"demo-e1",property_id:"demo-p1",employee_name:"Ana Silva",client_id:"demo-c1"},{id:"demo-s2",code:"DEMO-SRV-002",service_type:"Check-in · Limpieza Airbnb",typology:"T4",status:"in_progress",priority:"high",scheduled_at:"2026-09-24T15:00:00+02:00",assigned_employee_id:"demo-e2",property_id:"demo-p3",employee_name:"Carla Santos",client_id:"demo-c2"},{id:"demo-s3",code:"DEMO-SRV-003",service_type:"Supervisión",typology:"T1",status:"supervised",priority:"normal",scheduled_at:"2026-09-23T10:20:00+02:00",assigned_employee_id:"demo-e2",property_id:"demo-p2",employee_name:"Laura Mendes",client_id:"demo-c1"},{id:"demo-s4",code:"DEMO-SRV-004",service_type:"Pintura",typology:"T3",status:"in_progress",priority:"normal",scheduled_at:"2026-09-23T09:00:00+02:00",assigned_employee_id:"demo-e3",property_id:"demo-p4",employee_name:"Pedro Costa",client_id:"demo-c3"},{id:"demo-s5",code:"DEMO-SRV-005",service_type:"Mantenimiento",typology:"T2",status:"completed",priority:"normal",scheduled_at:"2026-09-23T11:45:00+02:00",assigned_employee_id:"demo-e4",property_id:"demo-p5",employee_name:"João Martins",client_id:"demo-c4"}];

async function getPremiumDashboardData(){
 const isDemo=demoMode, r=role();
 // "Servicios en tiempo real" = exclusivamente serviços da data de hoje em Madrid.
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:ROMANO_TIME_ZONE}).format(new Date());
 const dayStart=today+"T00:00:00";
 const dayEnd=today+"T23:59:59.999";
 if(isDemo){
  const name=currentProfile?.full_name||currentUser?.email||"Rita";
  const props=DEMO_PROPERTIES.slice(0,6);
  const services=DEMO_SERVICES.filter(s=>String(s.scheduled_at||"").slice(0,10)===today)
    .map((s,i)=>({...s,client_id:s.client_id||DEMO_CLIENTS[i%DEMO_CLIENTS.length].id}));
  return {name,avatar:currentProfile?.avatar_display_url||"",role:r,services,properties:props,unread:3};
 }
 let sq=sb.from("services").select("id,code,service_type,typology,status,scheduled_at,priority,property_id,client_id,assigned_employee_id")
   .gte("scheduled_at",dayStart).lt("scheduled_at",dayEnd).order("scheduled_at",{ascending:true}).limit(100);
 let pq=sb.from("properties").select("id,name,code,photo_url,city,address,property_type,client_id").order("created_at",{ascending:false}).limit(12);
 if(r==="employee"||r==="maintenance_technician")sq=sq.eq("assigned_employee_id",currentUser.id);
 if(r==="maintenance_technician")pq=pq.in("id",[]);
 const [sr,pr,nr]=await Promise.all([sq,pq,sb.from("notifications").select("id").eq("recipient_id",currentUser.id).is("read_at",null)]);
 let services=sr.data||[],properties=pr.data||[];
 if(r==="maintenance_technician"){services=services.filter(s=>privateMaintenanceServiceType(s.service_type));const pids=[...new Set(services.map(s=>s.property_id).filter(Boolean))];if(pids.length){const pp=await sb.from("properties").select("id,name,code,photo_url,city,address,property_type,client_id").in("id",pids);properties=pp.data||[]}}
 return {name:currentProfile?.full_name||currentUser?.email||"Usurio",avatar:currentProfile?.avatar_display_url||"",role:r,services,properties,unread:(nr.data||[]).length};
}
function premiumDashboardPropertyPhoto(p){return p?.photo_url||""}
async function renderPremiumDashboard(){
 const d=await getPremiumDashboardData(), roleLabel=roleNames[d.role]||d.role, first=d.services[0];
 const propertyMap=Object.fromEntries(d.properties.map(p=>[p.id,p]));
 const serviceRows=d.services.slice(0,6).map(s=>{
  const p=propertyMap[s.property_id],photo=premiumDashboardPropertyPhoto(p),status=s.status||"requested",cls=status==="completed"?"done":(["on_the_way","in_progress","paused","supervised"].includes(status)?"work":"");
  return '<div class="rpc-home-service" onclick="viewService(\''+s.id+'\')"><div class="rpc-home-thumb">'+(photo?'<img src="'+esc(photo)+'" alt="'+esc(p?.name||"Apartamento")+'">':esc((p?.name||"R").charAt(0)))+'</div><div><b>'+esc(p?.name||s.code||"Servicio")+'</b><small>'+esc(s.service_type||"Servicio")+' · '+esc(s.typology||"—")+'</small><small>Cliente: '+esc(d.role==="client"?(currentProfile?.full_name||"Cliente"):"Operación")+'</small></div><div><div class="rpc-home-time">'+esc(s.scheduled_at?romanoMadridTimeLabel(s.scheduled_at):"—")+'</div><span class="rpc-home-status '+cls+'">'+esc(statusNames[status]||status)+'</span></div></div>';
 }).join("")||'<div class="empty">No hay servicios programados.</div>';
 const showMyProperties=!["employee","maintenance_technician"].includes(role());
 const propRows=d.properties.slice(0,5).map(p=>'<div class="rpc-home-property"><div class="rpc-home-thumb">'+(premiumDashboardPropertyPhoto(p)?'<img src="'+esc(premiumDashboardPropertyPhoto(p))+'" alt="'+esc(p.name||"Propiedad")+'">':esc((p.name||"R").charAt(0)))+'</div><div><b>'+esc(p.name||p.code||"Propiedad")+'</b><small>'+esc(p.city||p.address||"")+'</small></div><span class="rpc-home-badge">›</span></div>').join("")||'<div class="empty">No hay propiedades.</div>';
 const showTechnicianPropertyContext=!["employee","maintenance_technician"].includes(role());
 const firstProp=showTechnicianPropertyContext?(first?propertyMap[first.property_id]:d.properties[0]):null; const heroPhoto=premiumDashboardPropertyPhoto(firstProp)||"https://images.unsplash.com/photo-1776876648949-63ccabf63b10?auto=format&fit=crop&fm=jpg&q=82&w=2200";
 const locationText=firstProp?[firstProp.name,firstProp.city].filter(Boolean).join(" · "):"ROMANO PROPERTY CARE";
 const firstLabel=first?((first.service_type||"Servicio")+" · "+(first.typology||"")):"Sin servicio en curso";
 const actions=["employee","maintenance_technician"].includes(role())
  ? [["▦","Calendario","calendar"],["▤","Documentos","documents"],["▣","Archivo e incidencias","evidence_archive"],["◌","Chat","chat"]]
  : [
    ["＋","Nuevo servicio ▾","newservice"],["▦","Calendario","calendar"],["⚡","Adelantar check-in","change_requests"],["⌂","Mis propiedades","properties"],["▤","Documentos","documents"],["▣","Archivo e incidencias","evidence_archive"],["◌","Chat","chat"]
  ];
 let h='<div class="rpc-home">'+
 '<div class="rpc-home-top"><div class="rpc-home-welcome"><h1>'+esc(greeting())+', '+esc((d.name||"Usurio").split("@")[0])+' 😊</h1><p>Excelencia en cada detalle · ROMANO PROPERTY CARE</p></div><div class="rpc-home-meta"><div class="rpc-home-location">📍 '+esc(locationText)+'</div><div class="rpc-home-date">📅 '+esc(romanoMadridDateLabel())+'<strong>'+esc(romanoMadridTimeLabel())+'</strong></div><div class="rpc-home-language"><label for="romanoHomeLanguageSelect">Idioma</label><select id="romanoHomeLanguageSelect" aria-label="Idioma de la aplicación" onchange="setRomanoLanguage(this.value)"><option value="es">Español (original)</option><option value="pt">Português</option></select></div><div class="rpc-notice-count">🔔 '+d.unread+'</div></div></div>'+
 '<div class="rpc-home-hero"><div class="rpc-home-hero-photo" style="background-image:url("'+esc(heroPhoto)+'")"></div><div class="rpc-home-hero-copy"><div class="rpc-home-brand">ROMANO<small>PROPERTY CARE · PARTNERS</small></div><div class="rpc-home-eyebrow">GESTIÓN PREMIUM · '+esc(roleLabel.toUpperCase())+'</div><h2>PROPIEDADES IMPECABLES<br>CLIENTE SATISFECHO</h2><p>Todo bajo control para que cada propiedad y cada servicio estén impecables.</p></div><div class="rpc-home-current"><small>Servicio actual</small><strong>'+esc(firstLabel)+'</strong><span>'+esc(first?.code||"—")+' · '+esc(statusNames[first?.status]||first?.status||"Programado")+'</span></div></div>'+
 '<div class="rpc-home-actions">'+actions.map(a=>'<button class="rpc-home-action" onclick="openPage(\''+a[2]+'\')"><div class="ico">'+a[0]+'</div><b>'+a[1]+'</b></button>').join("")+'<button class="rpc-home-action" onclick="openPage(\'notifications\')"><div class="ico">🔔</div><b>Alertas <span class="rpc-notice-count">'+d.unread+'</span></b></button></div>'+
 '<div class="rpc-home-grid"><div class="rpc-home-card"><div class="rpc-home-card-head"><h3>▣ Servicios en tiempo real</h3><span onclick="openPage(\'services\')">Ver todos →</span></div>'+serviceRows+'</div>'+(showMyProperties?'<div class="rpc-home-card"><div class="rpc-home-card-head"><h3>⌂ Mis propiedades</h3><span onclick="openPage(\'properties\')">Ver todas →</span></div>'+propRows+'</div>':'')+'<div><div class="rpc-home-card"><div class="rpc-home-card-head"><h3>◉ Mi perfil</h3><span onclick="openPage(\'profile\')">Ver perfil →</span></div><div class="rpc-profile-card"><div class="rpc-profile-photo">'+(d.avatar?'<img src="'+esc(d.avatar)+'" alt="Foto de perfil">':esc((d.name||"R").charAt(0)))+'</div><div><b>'+esc(d.name)+'</b><small>'+esc(roleLabel)+'</small><small>'+esc(currentUser?.email||"")+'</small></div></div><div style="padding:0 14px 14px"><div class="rpc-home-kpi"><small>Notificaciones pendientes</small><strong>'+d.unread+'</strong></div></div></div><div class="rpc-home-card" style="margin-top:13px"><div class="rpc-home-card-head"><h3>◷ Resumen</h3></div><div style="padding:12px 14px"><div class="rpc-home-kpi"><small>Servicios</small><strong>'+d.services.length+'</strong></div>'+(showMyProperties?'<div class="rpc-home-kpi" style="margin-top:8px"><small>Propiedades</small><strong>'+d.properties.length+'</strong></div>':'')+'</div></div></div></div>'+
 '<div class="rpc-home-kpis"><div class="rpc-home-kpi"><small>Servicios</small><strong>'+d.services.length+'</strong></div>'+(showMyProperties?'<div class="rpc-home-kpi"><small>Propiedades</small><strong>'+d.properties.length+'</strong></div>':'')+'<div class="rpc-home-kpi"><small>En operación</small><strong>'+d.services.filter(s=>["on_the_way","in_progress","paused","supervised"].includes(s.status)).length+'</strong></div><div class="rpc-home-kpi"><small>Alertas</small><strong>'+d.unread+'</strong></div></div></div>';
 $("content").innerHTML=h;
}
async function renderEmployeeDocumentsPage(){
 if(!["employee","maintenance_technician"].includes(role())){toast("Esta sección es exclusiva del funcionario.");return}
 const ep=await sb.from("employee_profiles").select("id,full_name,employee_code").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(ep.error||!ep.data){$("content").innerHTML='<div class="panel"><div class="msg">No se encontró su ficha de funcionario. Contacte con Administración.</div></div>';return}
 $("content").innerHTML='<div class="rpc-profile-page"><div class="panel"><div class="panel-head"><div><h2 style="margin:0;font:25px Georgia,serif">Mis documentos</h2><div class="muted">Anexe sus documentos. Solo usted y Administración podrán verlos.</div></div><span class="pill">Ficha '+esc(ep.data.employee_code||"")+'</span></div><div class="notice">Puede subir contrato, identificación, recibos, certificados u otros documentos. Los archivos quedan privados y vinculados a su ficha de funcionario.</div><div id="employeeSelfDocs" class="panel" style="margin-top:12px"><div class="muted">Cargando documentos…</div></div></div></div>';
 await loadEmployeeDocuments(ep.data.id);
}
async function profile(){
 const p=currentProfile||{},avatar=roleAvatarUrl(p.role);let employeeHtml="",employeeProfileId=null;const employeePasswordHtml=["admin","supervisor","employee","maintenance_technician","client"].includes(p.role)?'<div class="panel" style="margin-top:15px"><div class="panel-head"><div><h3>🔑 Cambiar contraseña</h3><div class="muted">Puedes cambiar tu contraseña cuando quieras. Por seguridad, se solicitará la contraseña actual.</div></div></div><div class="field"><label>Contraseña actual</label><input id="securityCurrentPassword" type="password" autocomplete="current-password" placeholder="Introduce tu contraseña actual"></div><div class="field"><label>Nueva contraseña</label><input id="securityNewPassword" type="password" autocomplete="new-password" minlength="8" placeholder="Mínimo 8 caracteres"></div><div class="field"><label>Confirmar nueva contraseña</label><input id="securityConfirmPassword" type="password" autocomplete="new-password" minlength="8" placeholder="Repite la nueva contraseña"></div><button type="button" class="btn gold" onclick="changeRomanoPassword()">Guardar nueva contraseña</button></div>':'';
 if(["employee","maintenance_technician"].includes(p.role)&&!demoMode){const ep=await sb.from("employee_profiles").select("id,full_name,employee_code").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(ep.data?.id){employeeProfileId=ep.data.id;employeeHtml='<div id="employeeSelfDocs" class="panel" style="margin-top:15px"><div class="muted">Cargando documentos…</div></div>'}}
 $("content").innerHTML='<div class="rpc-profile-page"><div class="rpc-profile-hero"><div class="rpc-profile-avatar"><img src="'+avatar+'" alt="Avatar de '+esc(roleNames[p.role]||p.role||"usuario")+'"></div><div><h2>'+esc(p.full_name||"Usuario")+'</h2><p>'+esc(roleNames[p.role]||p.role||"")+' · '+esc(p.email||"")+'</p><div class="rpc-profile-actions"><label class="btn gold" for="profilePhotoInput">📷 Cambiar foto</label><input id="profilePhotoInput" type="file" accept="image/*" style="display:none" onchange="uploadProfilePhoto(this)"></div></div></div><div class="rpc-profile-body"><div class="rpc-profile-upload"><b>Foto de perfil</b><div class="muted" style="margin:5px 0 10px">La foto se guarda de forma privada en ROMANO y se muestra en el dashboard, cabecera y perfil.</div><label for="profilePhotoInput2">📷 Seleccionar foto</label><input id="profilePhotoInput2" type="file" accept="image/*" style="display:none" onchange="uploadProfilePhoto(this)"></div><div class="two" style="margin-top:14px"><div><small class="muted">Nombre</small><p><strong>'+esc(p.full_name||"—")+'</strong></p></div><div><small class="muted">Perfil</small><p>'+esc(roleNames[p.role]||p.role||"—")+'</p></div><div><small class="muted">Email</small><p>'+esc(p.email||"—")+'</p></div><div><small class="muted">Ubicación actual</small><p>📍 Se identifica por la propiedad/servicio activo; el GPS se registra únicamente cuando el flujo correspondiente tiene permiso.</p></div></div>'+employeeHtml+'</div></div>'+employeePasswordHtml;
 if(employeeProfileId)await loadEmployeeDocuments(employeeProfileId);
}

async function uploadProfilePhoto(input){
 const file=input?.files?.[0];if(!file)return;
 if(!file.type.startsWith("image/")){toast("Seleccione una imagen.");return}
 if(file.size>5*1024*1024){toast("La foto debe tener máximo 5 MB.");return}
 const path="profiles/"+currentUser.id+"/avatar-"+Date.now()+"."+((file.name.split(".").pop()||"jpg").toLowerCase());
 const up=await sb.storage.from("profile-media").upload(path,file,{upsert:true,contentType:file.type});
 if(up.error){toast(up.error.message);return}
 const u=await sb.from("profiles").update({avatar_url:path,updated_at:new Date().toISOString()}).eq("id",currentUser.id);
 if(u.error){toast(u.error.message);return}
 const signed=await sb.storage.from("profile-media").createSignedUrl(path,3600);
 currentProfile.avatar_url=path;currentProfile.avatar_display_url=signed.data?.signedUrl||"";
 showApp();toast("Foto de perfil actualizada");
}

async function renderPrepostosPremium(){
 if(demoMode){
  const rows=window.__DEMO_PREPOSTOS||[];
  return renderPrepostosRows(rows,[]);
 }
 const [pr,cr]=await Promise.all([
  sb.from("prepostos").select("id,client_id,name,role_title,phone,email,address,notes,active,created_at").order("created_at",{ascending:false}),
  sb.from("clients").select("id,name,client_code").order("name")
 ]);
 if(pr.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(pr.error.message)+'</div></div>';return}
 return renderPrepostosRows(pr.data||[],cr.data||[]);
}
function renderPrepostosRows(rows,clients){
 const cm=new Map((clients||[]).map(x=>[x.id,x]));
 const canWrite=demoMode||canManage();
 const body=(rows||[]).map(x=>{
  const cl=cm.get(x.client_id);
  return '<tr><td><b>'+esc(x.name)+'</b><small class="muted" style="display:block">'+esc(x.role_title||"Representante")+'</small></td><td>'+esc(cl?.name||"—")+'</td><td>'+esc(x.email||"—")+'</td><td>'+esc(x.phone||"—")+'</td><td>'+esc(x.address||"—")+'</td><td><span class="status '+(x.active?"approved":"urgent")+'">'+(x.active?"Activo":"Inactivo")+'</span></td><td><div class="actions">'+(canWrite?'<button class="btn" onclick="editPreposto(\''+esc(x.id)+'\')">Editar</button><button class="btn" onclick="deletePreposto(\''+esc(x.id)+'\')">Eliminar</button>':'<button class="btn" onclick="viewPreposto(\''+esc(x.id)+'\')">Ver</button>')+'</div></td></tr>';
 }).join("");
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Prepostos / Representantes</h3><div class="muted">Contactos de representación vinculados a cada cliente.</div></div><div class="actions"><span class="pill">'+rows.length+' registros</span>'+(canWrite?'<button class="btn gold" onclick="newPreposto()">＋ Nuevo preposto</button>':'')+'</div></div>'+
 (rows.length?'<table class="table"><thead><tr><th>Nombre</th><th>Cliente</th><th>Email</th><th>Teléfono</th><th>Dirección</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>'+body+'</tbody></table>':'<div class="empty">No hay prepostos registrados.</div>')+'</div>';
}
async function prepostoClientsOptions(selected=""){
 if(demoMode)return (DEMO_CLIENTS||[]).map(x=>'<option value="'+esc(x.id)+'" '+(x.id===selected?"selected":"")+'>'+esc(x.name||"Cliente")+' · '+esc(x.client_code||"")+'</option>').join("");
 const q=await sb.from("clients").select("id,name,client_code").order("name");
 if(q.error)throw q.error;
 return (q.data||[]).map(x=>'<option value="'+esc(x.id)+'" '+(x.id===selected?"selected":"")+'>'+esc(x.name||"Cliente")+' · '+esc(x.client_code||"")+'</option>').join("");
}
async function newPreposto(){
 if(!canManage()){toast("Solo Admin/Supervisor puede crear prepostos.");return}
 openModal("Nuevo preposto",await prepostoFormHtml({active:true}));
}
async function editPreposto(id){
 if(!canManage()){return viewPreposto(id)}
 const q=demoMode?{data:(window.__DEMO_PREPOSTOS||[]).find(x=>x.id===id),error:null}:await sb.from("prepostos").select("*").eq("id",id).single();
 if(q.error||!q.data){toast(q.error?.message||"Preposto no encontrado.");return}
 openModal("Editar preposto",await prepostoFormHtml(q.data));
}
async function prepostoFormHtml(x={}){
 let opts=await prepostoClientsOptions(x.client_id||"");
 return '<form onsubmit="savePreposto(event,'+JSON.stringify(x.id||null)+')"><div class="field"><label>Cliente</label><select id="ppClient"><option value="">— Sin cliente —</option>'+opts+'</select></div><div class="two"><div class="field"><label>Nombre *</label><input id="ppName" value="'+esc(x.name||"")+'" required></div><div class="field"><label>Cargo / función</label><input id="ppRole" value="'+esc(x.role_title||"")+'"></div></div><div class="two"><div class="field"><label>Email</label><input id="ppEmail" type="email" value="'+esc(x.email||"")+'"></div><div class="field"><label>Teléfono</label><input id="ppPhone" value="'+esc(x.phone||"")+'"></div></div><div class="field"><label>Dirección</label><input id="ppAddress" value="'+esc(x.address||"")+'"></div><div class="field"><label>Observaciones</label><textarea id="ppNotes">'+esc(x.notes||"")+'</textarea></div><div class="field"><label>Estado</label><select id="ppActive"><option value="true" '+(x.active!==false?"selected":"")+'>Activo</option><option value="false" '+(x.active===false?"selected":"")+'>Inactivo</option></select></div><div class="actions"><button class="primary" type="submit">Guardar preposto</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>';
}
async function savePreposto(e,id=null){
 e.preventDefault();
 if(!canManage()){toast("Solo Admin/Supervisor puede guardar prepostos.");return}
 const data={client_id:$("ppClient")?.value||null,name:$("ppName")?.value.trim(),role_title:$("ppRole")?.value.trim()||null,email:$("ppEmail")?.value.trim()||null,phone:$("ppPhone")?.value.trim()||null,address:$("ppAddress")?.value.trim()||null,notes:$("ppNotes")?.value.trim()||null,active:$("ppActive")?.value==="true",updated_at:new Date().toISOString()};
 if(!data.name){toast("El nombre es obligatorio.");return}
 if(demoMode){
  window.__DEMO_PREPOSTOS=window.__DEMO_PREPOSTOS||[];
  const row={id:id||"demo-pp-"+Date.now(),...data};
  if(id){const i=window.__DEMO_PREPOSTOS.findIndex(x=>x.id===id);if(i>=0)window.__DEMO_PREPOSTOS[i]=row;else window.__DEMO_PREPOSTOS.unshift(row)}else window.__DEMO_PREPOSTOS.unshift(row);
  closeModal();toast("Preposto guardado en demo");return renderPrepostosPremium();
 }
 try{
  let q;
  if(id)q=await sb.from("prepostos").update(data).eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
  else q=await sb.from("prepostos").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,created_by:currentUser.id,...data}).select("id").single();
  if(q.error)throw q.error;
  if(id&&!q.data)throw new Error("Preposto no encontrado o no pertenece a esta empresa.");
  closeModal();toast(id?"Preposto actualizado correctamente":"Preposto creado correctamente");await renderPrepostosPremium();
 }catch(err){toast("No se pudo guardar el preposto: "+(err?.message||String(err)))}
}
async function viewPreposto(id){
 const q=demoMode?{data:(window.__DEMO_PREPOSTOS||[]).find(x=>x.id===id),error:null}:await sb.from("prepostos").select("*").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error||!q.data){toast(q.error?.message||"Preposto no encontrado.");return}
 const x=q.data;openModal("Ficha del preposto",'<div class="panel"><div class="two"><div><b>Nombre</b><div>'+esc(x.name)+'</div></div><div><b>Cargo</b><div>'+esc(x.role_title||"—")+'</div></div><div><b>Email</b><div>'+esc(x.email||"—")+'</div></div><div><b>Teléfono</b><div>'+esc(x.phone||"—")+'</div></div><div><b>Dirección</b><div>'+esc(x.address||"—")+'</div></div><div><b>Estado</b><div>'+esc(x.active?"Activo":"Inactivo")+'</div></div></div><div style="margin-top:12px"><b>Observaciones</b><div>'+esc(x.notes||"—")+'</div></div></div>');
}
async function deletePreposto(id){
 if(!canManage()){toast("Solo Admin/Supervisor puede eliminar prepostos.");return}
 const q=demoMode?{data:(window.__DEMO_PREPOSTOS||[]).find(x=>x.id===id),error:null}:{data:{name:"este preposto"},error:null};
 if(q.error||!q.data){toast(q.error?.message||"Preposto no encontrado.");return}
 if(!confirm("¿Eliminar "+(q.data.name||"este preposto")+"? Esta acción no se puede deshacer."))return;
 if(demoMode){window.__DEMO_PREPOSTOS=window.__DEMO_PREPOSTOS||[];window.__DEMO_PREPOSTOS=window.__DEMO_PREPOSTOS.filter(x=>x.id!==id);toast("Preposto eliminado");return renderPrepostosPremium()}
 try{
  const r=await sb.from("prepostos").delete().eq("id",id).eq("company_id",currentProfile.company_id);
  if(r.error)throw r.error;
  toast("Preposto eliminado correctamente");await renderPrepostosPremium();
 }catch(err){toast("No se puede eliminar el preposto: "+(err?.message||String(err)))}
}

async function renderMyMonthlySchedule(){
 if(!["employee","maintenance_technician"].includes(role())){toast("Esta escala é exclusiva do funcionário.");return}
 if(!currentUser?.id||!currentProfile?.company_id){$("content").innerHTML='<div class="panel"><div class="msg">Sessão não identificada.</div></div>';return}
 const ref=window.__romanoMyScheduleMonth?new Date(window.__romanoMyScheduleMonth+"-01T12:00:00"):new Date();
 const y=ref.getFullYear(),m=ref.getMonth(),start=new Date(y,m,1),end=new Date(y,m+1,1),daysInMonth=new Date(y,m+1,0).getDate();
 const ep=await sb.from("employee_profiles").select("id,full_name,employee_code,company_id,active").eq("profile_id",currentUser.id).maybeSingle();
 if(ep.error||!ep.data){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(ep.error?.message||"Não foi possível localizar a sua ficha de funcionário. Contacte a Administração para associar o seu acesso.")+'</div></div>';return}
 if(ep.data.company_id!==currentProfile.company_id){$("content").innerHTML='<div class="panel"><div class="msg">A ficha encontrada não pertence à empresa desta sessão. Contacte a Administração.</div></div>';return}
 const key=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
 const q=await sb.from("employee_schedules").select("id,work_date,start_time,end_time,day_type,notes").eq("company_id",currentProfile.company_id).eq("employee_profile_id",ep.data.id).gte("work_date",key(start)).lt("work_date",key(end)).order("work_date");
 if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">Não foi possível carregar a sua escala: '+esc(q.error.message)+'</div></div>';return}
 // Realtime is scoped to this employee; RLS remains the authority for row access.
 if(window.__romanoMyScheduleProfileId!==ep.data.id){
  if(window.__romanoMyScheduleChannel){try{await sb.removeChannel(window.__romanoMyScheduleChannel)}catch(e){}}
  window.__romanoMyScheduleProfileId=ep.data.id;
  window.__romanoMyScheduleChannel=sb.channel("romano-my-schedule-"+ep.data.id)
   .on("postgres_changes",{event:"*",schema:"public",table:"employee_schedules",filter:"employee_profile_id=eq."+ep.data.id},()=>{
    if(window.__romanoCurrentPage!=="my_schedule")return;
    clearTimeout(window.__romanoMyScheduleRefreshTimer);
    window.__romanoMyScheduleRefreshTimer=setTimeout(()=>{if(window.__romanoCurrentPage==="my_schedule")renderMyMonthlySchedule()},250);
   }).subscribe();
 }
 const map=new Map((q.data||[]).map(x=>[String(x.work_date).slice(0,10),x]));
 const days=Array.from({length:daysInMonth},(_,i)=>{const d=new Date(y,m,i+1,12),date=key(d);return {date,d,x:map.get(date)}});
 const weekdayNames=["Segunda","Terça","Quarta","Quinta","Sexta","Sábado","Domingo"];
 const monthStartOffset=(start.getDay()+6)%7;
 const cells=Array.from({length:monthStartOffset},()=>'<div class="rpc-my-day rpc-my-day-empty" aria-hidden="true"></div>');
 const rows=days.map(({date,d,x})=>{
  const kind=x?.day_type||"unset",off=kind==="off",vac=["holiday","vacation","vacaciones"].includes(kind),sick=kind==="sick",work=kind==="work";
  const cls=off?"off":vac?"holiday":sick?"sick":work?"work":"unset";
  const status=off?"FOLGA":vac?"FÉRIAS":sick?"AUSÊNCIA":work?"TRABALHO":"SEM ESCALA";
  const hours=work?(String(x.start_time||"").slice(0,5)+" – "+String(x.end_time||"").slice(0,5)):"";
  const weekday=d.toLocaleDateString("pt-PT",{weekday:"short"}).replace(".","");
  return '<div class="rpc-my-day '+cls+'" aria-label="'+esc(d.toLocaleDateString("pt-PT",{weekday:"long",day:"numeric",month:"long"}))+' · '+status+'"><div class="rpc-my-day-top"><b>'+String(d.getDate()).padStart(2,"0")+'</b><span>'+esc(weekday)+'</span></div><strong>'+status+'</strong>'+(hours?'<small>'+esc(hours)+'</small>':"")+(x?.notes?'<small class="rpc-my-day-note">'+esc(x.notes)+'</small>':"")+'</div>';
 }).join("");
 const offCount=days.filter(z=>z.x?.day_type==="off").length,workCount=days.filter(z=>z.x?.day_type==="work").length;
 const monthLabel=ref.toLocaleDateString("pt-PT",{month:"long",year:"numeric"});
 const prev=new Date(y,m-1,1),next=new Date(y,m+1,1);
 const prevKey=prev.getFullYear()+"-"+String(prev.getMonth()+1).padStart(2,"0");
 const nextKey=next.getFullYear()+"-"+String(next.getMonth()+1).padStart(2,"0");
 $("content").innerHTML='<div class="panel rpc-my-schedule-panel"><div class="rpc-my-schedule-head"><div><div class="rpc-my-schedule-eyebrow">ROMANO PARTNERS · EQUIPA</div><h2>Minha escala mensal</h2><div class="rpc-my-schedule-name">'+esc(ep.data.full_name)+' <span>'+esc(ep.data.employee_code||"")+'</span></div></div><button class="btn" onclick="renderMyMonthlySchedule()">↻ Atualizar</button></div><div class="rpc-my-schedule-nav"><button class="btn" aria-label="Mês anterior" onclick="window.__romanoMyScheduleMonth=\''+prevKey+'\';renderMyMonthlySchedule()">‹</button><b>'+esc(monthLabel)+'</b><button class="btn" aria-label="Mês seguinte" onclick="window.__romanoMyScheduleMonth=\''+nextKey+'\';renderMyMonthlySchedule()">›</button></div><div class="rpc-my-schedule-summary"><span class="rpc-my-summary-work"><b>'+workCount+'</b> dias de trabalho</span><span class="rpc-my-summary-off"><b>'+offCount+'</b> dias de folga</span></div><div class="rpc-my-weekdays">'+weekdayNames.map(d=>'<span>'+d+'</span>').join("")+'</div><div class="rpc-my-month-grid">'+cells.join("")+rows+'</div><div class="rpc-my-schedule-legend"><span><i class="work"></i> Trabalho</span><span><i class="off"></i> Folga</span><span><i class="holiday"></i> Férias</span><span><i class="unset"></i> Sem escala</span></div><p class="rpc-my-schedule-foot">A escala é atualizada automaticamente quando o Admin ou Supervisor altera os seus dias.</p><div class="panel" style="margin-top:16px"><h3>Solicitar alteração da minha escala</h3><p class="muted">Pode pedir uma folga, férias ou alteração de horário. A escala oficial só muda depois da aprovação da Administração.</p><div class="two"><div class="field"><label>Data</label><input id="scheduleReqDate" type="date" min="2026-11-15"></div><div class="field"><label>Pedido</label><select id="scheduleReqType"><option value="off">Folga</option><option value="vacation">Férias</option><option value="work">Alterar horário de trabalho</option><option value="sick">Ausência / baixa</option></select></div></div><div class="two"><div class="field"><label>Início (se aplicável)</label><input id="scheduleReqStart" type="time"></div><div class="field"><label>Fim (se aplicável)</label><input id="scheduleReqEnd" type="time"></div></div><div class="field"><label>Motivo / observação</label><textarea id="scheduleReqReason" rows="2" placeholder="Explique o pedido..."></textarea></div><button class="btn gold" type="button" onclick="submitMyScheduleChangeRequest(&quot;'+ep.data.id+'&quot;)">Enviar pedido à Administração</button><div id="myScheduleRequests" class="muted" style="margin-top:12px">A carregar pedidos...</div></div></div>';
 const myReq=await sb.from("employee_schedule_change_requests").select("id,work_date,requested_day_type,status,reason").eq("employee_profile_id",ep.data.id).order("created_at",{ascending:false}).limit(30);
 const reqBox=$("myScheduleRequests");
 if(reqBox){reqBox.innerHTML=myReq.error?'<span class="msg">'+esc(myReq.error.message)+'</span>':(myReq.data||[]).length?'<div><b>Os meus pedidos</b></div>'+myReq.data.map(x=>'<div class="line-item"><span>'+esc(x.work_date)+' · '+esc(({off:"Folga",vacation:"Férias",work:"Alteração de horário",sick:"Ausência"}[x.requested_day_type]||x.requested_day_type))+'</span><b>'+esc(x.status==="requested"?"Pendente":x.status==="approved"?"Aprovado":"Rejeitado")+'</b></div>').join(""):'Ainda não enviou pedidos.'}

}
async function submitMyScheduleChangeRequest(employeeProfileId){
 const date=$("scheduleReqDate")?.value,type=$("scheduleReqType")?.value,start=$("scheduleReqStart")?.value||null,end=$("scheduleReqEnd")?.value||null,reason=$("scheduleReqReason")?.value?.trim()||null;
 if(!date||!type){toast("Selecione a data e o tipo de pedido.");return}
 if(type==="work"&&(!start||!end)){toast("Indique o horário de início e fim.");return}
 const r=await sb.from("employee_schedule_change_requests").insert({company_id:currentProfile.company_id,employee_profile_id:employeeProfileId,requested_by:currentUser.id,work_date:date,requested_day_type:type,requested_start_time:start,requested_end_time:end,reason});
 if(r.error){toast("Não foi possível enviar o pedido: "+r.error.message);return}
 toast("Pedido enviado à Administração.");renderMyMonthlySchedule();
}
async function renderEmployeeScheduleRequests(){
 if(!["admin","supervisor"].includes(role())){toast("Apenas Administração e Supervisão podem rever pedidos.");return}
 const q=await sb.from("employee_schedule_change_requests").select("*").eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(200);
 if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(q.error.message)+'</div></div>';return}
 const ids=[...new Set((q.data||[]).map(x=>x.employee_profile_id))];
 const ep=ids.length?await sb.from("employee_profiles").select("id,full_name,employee_code").in("id",ids):{data:[]};
 const names=Object.fromEntries((ep.data||[]).map(x=>[x.id,x]));
 $("content").innerHTML='<div class="panel"><h2>Pedidos de alteração de escala</h2><p class="muted">Pedidos da equipa. Aprovar aplica a alteração à escala oficial.</p>'+((q.data||[]).map(x=>'<div class="panel" style="margin-top:10px"><div class="panel-head"><b>'+esc(names[x.employee_profile_id]?.full_name||"Funcionário")+'</b><span class="status '+(x.status==="requested"?"urgent":x.status==="approved"?"approved":"rejected")+'">'+esc(x.status)+'</span></div><p>'+esc(x.work_date)+' · '+esc(({off:"Folga",vacation:"Férias",work:"Alteração de horário",sick:"Ausência"}[x.requested_day_type]||x.requested_day_type))+'</p><p>'+esc(x.requested_start_time||"")+(x.requested_end_time?" – "+esc(x.requested_end_time):"")+'</p><p>'+esc(x.reason||"Sem observação")+'</p>'+(x.status==="requested"?'<div class="actions"><button class="btn gold" onclick="decideEmployeeScheduleRequest(\''+x.id+'\',true)">Aprovar</button><button class="btn" onclick="decideEmployeeScheduleRequest(\''+x.id+'\',false)">Rejeitar</button></div>':"")+'</div>').join("")||'<div class="empty">Sem pedidos de alteração.</div>')+'</div>';
}
async function decideEmployeeScheduleRequest(id,approve){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("employee_schedule_change_requests").select("*").eq("id",id).eq("company_id",currentProfile.company_id).eq("status","requested").single();
 if(q.error){toast(q.error.message);return}
 const x=q.data;
 if(approve){
  const r=await sb.from("employee_schedules").upsert({company_id:x.company_id,employee_profile_id:x.employee_profile_id,work_date:x.work_date,day_type:x.requested_day_type,start_time:x.requested_day_type==="work"?x.requested_start_time:null,end_time:x.requested_day_type==="work"?x.requested_end_time:null,notes:x.reason||"Alteração solicitada pelo funcionário"},{onConflict:"employee_profile_id,work_date"});
  if(r.error){toast("Não foi possível atualizar a escala: "+r.error.message);return}
 }
 const u=await sb.from("employee_schedule_change_requests").update({status:approve?"approved":"rejected",reviewed_by:currentUser.id,reviewed_at:new Date().toISOString(),updated_at:new Date().toISOString()}).eq("id",id).eq("status","requested");
 if(u.error){toast(u.error.message);return}
 toast(approve?"Pedido aprovado e escala atualizada.":"Pedido rejeitado.");renderEmployeeScheduleRequests();
}
const pages={dashboard:["Dashboard 360",renderPremiumDashboard],packs_amenities:["Solicitar pack ropa",renderPacksAmenities],operations:["Centro operativo",renderLocationsMaster],services:["Servicios",renderServicesMaster],newservice:["Nuevo servicio",openNewServiceMenu],newservice_cleaning:["Crear servicio de limpieza",newServicePremium],newservice_maintenance:["Crear servicio de mantenimiento",newMaintenanceServicePremium],calendar:["Calendario",renderCalendar],change_requests:["Solicitudes de cambio de horario",renderServiceChangeRequests],schedule_requests:["Pedidos de alteração de escala",renderEmployeeScheduleRequests],emergency:["Emergencia 24H",renderEmergencyPremium],maintenance_catalog:["Catálogo de Mantenimiento",maintenance],maintenance:["Mantenimiento / Proyectos",renderMaintenancePremium],clients:["Clientes",renderClientsPremium],prepostos:["Prepostos / Representantes",renderPrepostosPremium],properties:["Propiedades / Apartamentos",renderPropertiesPremium],units:["Unidades / Áreas",renderUnitsPremium],employees:["Funcionarios",renderEmployeesPremium],teams:["Equipos / Plan mensul",renderTeamsPremium],journey:["Mi Jornada",renderJourneyMaster],my_schedule:["Minha escala mensual",renderMyMonthlySchedule],service_journey:["Jornada de servicios",renderServiceJourneyBoard],locations:["Geolocalización / Radar",renderLocationsMaster],materialsreq:["Solicitudes de materiales",renderMaterialsMaster],stock_inventory:["Stock de productos y materiales",renderStock],stock_catalog:["Catálogo de Materiales",()=>romanoCatalogManager("material")],linen_catalog:["Catálogo de Ropa",()=>romanoCatalogManager("linen")],laundry_catalog:["Catálogo de Lavandería",()=>romanoCatalogManager("laundry")],amenities_catalog:["Catálogo de Amenities",()=>romanoCatalogManager("amenities")],recurring:["Servicios recurrentes",renderRecurringPremium],cleaning_catalog:["Catálogo de Limpieza",renderCleaningCatalog],catalog:["Tipologías y Precios",renderCatalogMaster],quotes:["Presupuestos",renderQuotesPremium],profitability:["Rentabilidad por tipología",renderProfitabilityDashboard],finance:["Finanzas",renderFinancePremium],company_costs:["Custos da empresa",renderCompanyCostsPage],receipts:["Recibos / Comprobantes",renderReceiptsPremium],invoices:["Facturas",renderInvoicesPremium],documents:["Documentos / Contratos",renderDocumentsPremium],employee_documents:["Mis documentos",renderEmployeeDocumentsPage],service_history:["Histórico de servicios",renderServiceHistoryPremium],evidence_archive:["Arquivo de fotos, vídeos e incidências",renderEvidenceArchive],property_inspections:["Inspeção de apartamentos",renderPropertyInspections],chat:["Chat",renderChatPremium],notifications:["Notificaciones",renderNotificationsPremium],search:["Búsqueda global",renderSearchPremium],reports:["Informes",renderReportsPremium],sync:["Sincronización offline",renderSyncPremium],backup:["Backup / Recuperación",renderBackupPremium],ai:["ROMANO IA",renderAIMaster],audit:["Auditoría",renderAuditPremium],privacy:["Privacidad / RGPD",renderPrivacyPremium],security:["Seguridad / MFA",renderSecurity],profile:["Mi perfil",renderProfilePremium]};

const ROMANO_PACK_PRICES=Object.freeze({individual:18.84,double:20.41,single_beds:13.25,amenities:1.50});
const ROMANO_PACK_STATUSES={submitted:"Enviado",under_review:"En análisis",confirmed:"Confirmado",organizing:"En organización",ready:"Listo para entrega",delivered:"Entregado",rejected:"Rechazado"};
function romanoPackMoney(n){return new Intl.NumberFormat("es-ES",{style:"currency",currency:"EUR"}).format(Number(n)||0)}
function romanoPackStatus(s){return ROMANO_PACK_STATUSES[s]||s||"—"}
function romanoPackTotal(items){return (Number(items?.individual||0)*ROMANO_PACK_PRICES.individual)+(Number(items?.double||0)*ROMANO_PACK_PRICES.double)+(Number(items?.single_beds||0)*ROMANO_PACK_PRICES.single_beds)+(Number(items?.amenities||0)*ROMANO_PACK_PRICES.amenities)}
let __romanoPackDiscount={clientId:"",percent:0,enabled:false,clientEnabled:false};
function romanoPackDiscountToggle(){
 const d=__romanoPackDiscount;
 if(!d.clientId||d.percent<=0||!d.clientEnabled){toast("Este cliente não tem desconto de roupa configurado.");return}
 d.enabled=!d.enabled;
 const btn=$("rpcPackDiscountToggle"),status=$("rpcPackDiscountStatus");
 if(btn){btn.textContent=d.enabled?"Desativar desconto":"Ativar desconto";btn.classList.toggle("gold",d.enabled)}
 if(status)status.textContent=d.enabled?"Desconto de roupa ativado: "+d.percent+"%":"Desconto disponível: "+d.percent+"% · desativado";
 romanoPackUpdateTotal();
}
async function romanoPackLoadDiscount(){
 const sel=$("rpcPackClient"),clientId=role()==="client"?null:(sel?.value||null);
 let row=null;
 if(role()==="client"){
  const q=await sb.from("clients").select("id,name,laundry_discount_percent,discounts_enabled").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
  if(q.error){toast("Não foi possível carregar o desconto do cliente.");return}
  row=q.data;
 }else if(clientId){
  const q=await sb.from("clients").select("id,name,laundry_discount_percent,discounts_enabled").eq("id",clientId).eq("company_id",currentProfile.company_id).maybeSingle();
  if(q.error){toast("Não foi possível carregar o desconto do cliente.");return}
  row=q.data;
 }
 const percent=Math.max(0,Math.min(100,Number(row?.laundry_discount_percent||0)));
 __romanoPackDiscount={clientId:row?.id||"",percent,enabled:percent>0&&row?.discounts_enabled!==false,clientEnabled:percent>0&&row?.discounts_enabled!==false};
 const panel=$("rpcPackDiscountPanel");
 if(panel){
  panel.style.display=row?"block":"none";
  const status=$("rpcPackDiscountStatus"),btn=$("rpcPackDiscountToggle");
  if(status)status.textContent=percent>0&&row?.discounts_enabled!==false?( __romanoPackDiscount.enabled?"Desconto de roupa ativado: "+percent+"%":"Desconto disponível: "+percent+"% · desativado"):"Este cliente não tem desconto de roupa ativo.";
  if(btn){btn.disabled=!(percent>0&&row?.discounts_enabled!==false);btn.textContent=__romanoPackDiscount.enabled?"Desativar desconto":"Ativar desconto";btn.classList.toggle("gold",__romanoPackDiscount.enabled)}
 }
 romanoPackUpdateTotal();
}
function romanoPackUpdateTotal(){
 const items={individual:$("rpcPackIndividual")?.value,double:$("rpcPackDouble")?.value,single_beds:$("rpcPackSingleBeds")?.value,amenities:$("rpcPackAmenities")?.value};
 const d=__romanoPackDiscount;
 const clothing=Number(items.individual||0)*ROMANO_PACK_PRICES.individual+Number(items.double||0)*ROMANO_PACK_PRICES.double+Number(items.single_beds||0)*ROMANO_PACK_PRICES.single_beds;
 const discount=d.enabled?Math.round(clothing*d.percent)/100:0;
 const original=romanoPackTotal(items);
 const el=$("rpcPackTotal");if(el)el.textContent=romanoPackMoney(Math.max(0,Math.round((original-discount)*100)/100));
 const detail=$("rpcPackDiscountAmount");if(detail)detail.textContent=d.enabled?"Desconto aplicado: − "+romanoPackMoney(discount):"Desconto: "+romanoPackMoney(0);
}

async function renderPacksAmenities(){
 const admin=["admin","supervisor"].includes(role()),client=role()==="client";
 let properties=[],orders=[],profiles=[],customers=[],error=null;
 try{
  if(client){
   const c=await sb.from("clients").select("id").eq("profile_id",currentUser.id).maybeSingle();
   if(c.error)throw c.error;
   if(c.data){const p=await sb.from("properties").select("id,name,code,address,city,client_id").eq("client_id",c.data.id).order("name");if(p.error)throw p.error;properties=p.data||[];}
  }else if(admin){
   const p=await sb.from("properties").select("id,name,code,address,city,client_id").eq("company_id",currentProfile.company_id).order("name");if(p.error)throw p.error;properties=p.data||[];
   const cp=await sb.from("profiles").select("id,full_name,email").eq("company_id",currentProfile.company_id).eq("active",true);if(cp.error)throw cp.error;profiles=cp.data||[];
   const cc=await sb.from("clients").select("id,profile_id,name,email,client_code").eq("company_id",currentProfile.company_id).order("name");if(cc.error)throw cc.error;customers=cc.data||[];
  }
  let q=sb.from("romano_pack_orders").select("id,order_code,property_id,client_profile_id,company_id,items,estimated_total,requested_date,status,admin_notes,assigned_to,created_at,accepted_at,delivered_at,updated_at").order("created_at",{ascending:false}).limit(500);
  const r=await q;if(r.error)throw r.error;orders=r.data||[];
 }catch(e){error=e?.message||String(e)}
 const propertyMap=new Map(properties.map(p=>[p.id,p]));
 const profileMap=new Map(profiles.map(p=>[p.id,p]));
 const customerMap=new Map(customers.map(c=>[c.profile_id,c]));
 const customerById=new Map(customers.map(c=>[c.id,c]));
 const statusOptions=Object.entries(ROMANO_PACK_STATUSES).map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join("");
 let html='<div class="rpc-home"><div class="rpc-home-top"><div class="rpc-home-welcome"><h1>Solicitar pack ropa</h1><p>Solicitudes adicionales independientes de los servicios de limpieza.</p></div><div class="pill">IVA incluido · precio sujeto a validación</div></div>';
 if(error)html+='<div class="panel"><div class="msg">No se pudieron cargar los pedidos o las propiedades: '+esc(error)+'. Compruebe que la migración de base de datos está aplicada y que su perfil tiene acceso.</div></div>';
 if(client||admin){
  html+='<div class="panel"><div class="panel-head"><div><h3>Solicitar productos</h3><div class="muted">Seleccione apartamento, cantidades y fecha deseada.</div></div></div>';
  if(!properties.length)html+='<div class="msg">No hay propiedades asociadas. Compruebe la asociación del cliente con el apartamento.</div>';
  else html+='<form id="romanoPackOrderForm" onsubmit="submitRomanoPackOrder(event)">'+(admin?'<div class="field"><label for="rpcPackClientSearch">Buscar cliente por nombre</label><input id="rpcPackClientSearch" type="search" placeholder="Escriba el nombre del cliente"><label for="rpcPackClient">Cliente</label><select id="rpcPackClient" required><option value="">Seleccione cliente</option>'+customers.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name||c.email||c.client_code||"Cliente")+'</option>').join("")+'</select></div>':'')+'<div class="field"><label for="rpcPackPropertySearch">Buscar apartamento por nombre o código</label><input id="rpcPackPropertySearch" type="search" placeholder="Escriba el nombre o código"><label for="rpcPackProperty">Apartamento</label><select id="rpcPackProperty" required><option value="">'+(admin?'Seleccione primero el cliente':'Seleccione apartamento')+'</option>'+properties.filter(p=>!admin||customers.some(c=>c.id===p.client_id)).map(p=>'<option data-client-id="'+esc(p.client_id||"")+'" value="'+esc(p.id)+'" '+(admin?'disabled':'')+'>'+esc(p.name)+' · '+esc(p.code||"")+'</option>').join("")+'</select></div><div class="two"><div class="field"><label for="rpcPackIndividual">Pack individual · '+romanoPackMoney(18.84)+'</label><input id="rpcPackIndividual" type="number" min="0" max="500" step="1" value="0"></div><div class="field"><label for="rpcPackDouble">Pack casal / Double / King · '+romanoPackMoney(20.41)+'</label><input id="rpcPackDouble" type="number" min="0" max="500" step="1" value="0"></div><div class="field"><label for="rpcPackSingleBeds">Pack de camas individuales · '+romanoPackMoney(13.25)+'</label><input id="rpcPackSingleBeds" type="number" min="0" max="500" step="1" value="0"></div><div class="field"><label for="rpcPackAmenities">Amenities · '+romanoPackMoney(1.50)+' / unidad</label><input id="rpcPackAmenities" type="number" min="0" max="1000" step="1" value="0"></div></div><div class="panel" id="rpcPackDiscountPanel" style="display:none;margin-top:12px;background:#fff7e8"><div class="panel-head"><div><h3>Descuento de ropa del cliente</h3><div id="rpcPackDiscountStatus" class="muted">Seleccione un cliente para consultar el descuento.</div><div id="rpcPackDiscountAmount" class="muted">Descuento: 0,00 €</div></div><button type="button" class="btn" id="rpcPackDiscountToggle" onclick="romanoPackDiscountToggle()">Activar descuento</button></div></div><div class="field"><label for="rpcPackDate">Fecha deseada de entrega</label><input id="rpcPackDate" type="date" min="'+new Date().toISOString().slice(0,10)+'" required></div><div class="field"><label for="rpcPackNotes">Observaciones (opcional)</label><textarea id="rpcPackNotes" maxlength="1000" placeholder="Indique detalles útiles para preparar el pedido."></textarea></div><div class="panel" style="margin-top:14px;background:#f7f1e7"><div class="panel-head"><h3>Total estimado</h3><strong id="rpcPackTotal">'+romanoPackMoney(0)+'</strong></div><div class="muted">Importe orientativo con IVA incluido. El pedido y el precio quedan pendientes de validación por Romano.</div></div><button class="btn gold" type="submit" style="margin-top:14px">Solicitar pedido</button></form>';
  html+='</div>';
 }
 html+='<div class="panel"><div class="panel-head"><div><h3>'+(client?"Mis pedidos":"Pedidos de packs recibidos")+'</h3><div class="muted">'+(admin?"Revise precios, disponibilidad, asignación y entrega.":client?"Consulte el estado de cada solicitud.":"Tareas de preparación y entrega asignadas a su perfil.")+'</div></div><button class="btn" onclick="openPage(\'packs_amenities\')">Actualizar</button></div>';
 if(admin)html+='<div class="field" style="margin-bottom:14px"><label for="rpcPackSearch">Buscar por cliente o apartamento</label><input id="rpcPackSearch" type="search" placeholder="Nombre del cliente o apartamento"></div>';
 if(!orders.length)html+='<div class="empty">Todavía no hay pedidos.</div>';
 else html+='<div class="rpc-pack-orders">'+orders.map(o=>{
  const p=propertyMap.get(o.property_id),profile=profileMap.get(o.client_profile_id),customer=customerMap.get(o.client_profile_id);
  const clientName=customer?.name||profile?.full_name||customer?.email||profile?.email||"Cliente";
  const apartmentName=p?.name||"Apartamento sin nombre";
  const items=o.items||{};
  const productLines=[
   Number(items.individual||0)?Number(items.individual)+' × Pack individual':"",
   Number(items.double||0)?Number(items.double)+' × Pack Double/King':"",
   Number(items.single_beds||0)?Number(items.single_beds)+' × Camas individuales':"",
   Number(items.amenities||0)?Number(items.amenities)+' × Amenities':""
  ].filter(Boolean);
  const dateTime=v=>v?new Date(v).toLocaleString("es-ES",{dateStyle:"short",timeStyle:"short",timeZone:"Europe/Madrid"}):"Pendiente";
  const status=romanoPackStatus(o.status);
  let actions="";
  if(admin)actions='<button class="btn" onclick="reviewRomanoPackOrder(&#39;'+o.id+'&#39;)">Gestionar pedido</button> <button class="btn" style="border-color:#b42318;color:#b42318" onclick="deleteRomanoPackOrder(&#39;'+o.id+'&#39;)">Eliminar</button>';
  else if(role()==="employee"||role()==="maintenance_technician")actions='<button class="btn" onclick="updateRomanoPackStatus(&#39;'+o.id+'&#39;,&#39;ready&#39;)">Producción lista</button> <button class="btn" onclick="updateRomanoPackStatus(&#39;'+o.id+'&#39;,&#39;delivered&#39;)">Marcar entregado</button>';
  const searchText=(clientName+" "+apartmentName).toLocaleLowerCase("es");
  return '<details class="panel rpc-pack-order" data-pack-search="'+esc(searchText)+'" ontouchstart="romanoPackTouchStart(event,\''+o.id+'\')" ontouchend="romanoPackTouchEnd(event,\''+o.id+'\')" style="margin-top:12px;touch-action:pan-y;transition:transform .18s ease"><summary style="cursor:pointer;display:flex;align-items:center;flex-wrap:wrap;gap:10px;list-style:none"><span style="font-size:24px">📁</span><strong style="flex:1;min-width:180px">'+esc(clientName)+' · '+esc(apartmentName)+'</strong><span class="pill">'+esc(status)+'</span></summary><div style="margin-top:18px"><div class="two"><div><div class="muted">Cliente que solicitó</div><strong>'+esc(clientName)+'</strong></div><div><div class="muted">Apartamento</div><strong>'+esc(apartmentName)+'</strong><div class="muted">'+esc(p?.code||"")+'</div></div><div><div class="muted">Código del pedido</div><strong>'+esc(o.order_code||String(o.id).slice(0,8))+'</strong></div><div><div class="muted">Productos</div>'+esc(productLines.join(" · ")||"Sin productos")+'</div><div><div class="muted">Total estimado</div><strong>'+romanoPackMoney(o.estimated_total)+'</strong></div><div><div class="muted">Entrega prevista</div><strong>'+esc(o.requested_date?new Date(o.requested_date+"T12:00:00").toLocaleDateString("es-ES"):"Sin fecha")+'</strong></div></div><h4 style="margin:18px 0 10px">Seguimiento del pedido</h4><div class="two"><div class="panel" style="margin:0"><strong>1. Solicitud creada</strong><div>'+esc(dateTime(o.created_at))+'</div><small class="muted">Solicitante: '+esc(clientName)+'</small></div><div class="panel" style="margin:0"><strong>2. Recibido por Romano</strong><div>'+esc(dateTime(o.accepted_at))+'</div><small class="muted">La persona que acepta no se registra todavía en el historial.</small></div><div class="panel" style="margin:0"><strong>3. Producción</strong><div>'+esc(["ready","delivered"].includes(o.status)?"Preparación marcada como lista":"Estado: "+status)+'</div><small class="muted">'+esc(o.assigned_to?(profileMap.get(o.assigned_to)?.full_name||"Responsable asignado"):"Responsable no asignado")+'</small></div><div class="panel" style="margin:0"><strong>4. Entrega</strong><div>'+esc(dateTime(o.delivered_at))+'</div><small class="muted">La persona que entrega no se registra todavía en el historial.</small></div></div>'+(o.admin_notes?'<div class="msg" style="margin-top:12px">Observaciones: '+esc(o.admin_notes)+'</div>':"")+'<div class="actions" style="margin-top:16px">'+actions+'</div></div></details>';
 }).join("")+'</div>';
 html+='</div></div>';
 $("content").innerHTML=html;
 if(admin){
  const applyPackFilters=()=>{const term=($("rpcPackSearch")?.value||"").trim().toLocaleLowerCase("es");document.querySelectorAll("#content details[data-pack-search]").forEach(folder=>{folder.style.display=(!term||folder.dataset.packSearch.includes(term))?"":"none";});};
  $("rpcPackSearch")?.addEventListener("input",applyPackFilters);
 }
 if(admin&&properties.length){
  const customerSelect=$("rpcPackClient"),propertySelect=$("rpcPackProperty");
  const clientSearch=$("rpcPackClientSearch"),propertySearch=$("rpcPackPropertySearch");
  const filterClients=()=>{const term=(clientSearch?.value||"").trim().toLocaleLowerCase("es");Array.from(customerSelect?.options||[]).forEach(opt=>{if(!opt.value)return;opt.hidden=!!term&&!opt.textContent.toLocaleLowerCase("es").includes(term);});};
  const filterProperties=()=>{const cid=customerSelect?.value||"",term=(propertySearch?.value||"").trim().toLocaleLowerCase("es");if(propertySelect){propertySelect.value="";Array.from(propertySelect.options).forEach(opt=>{if(!opt.value)return;const allowed=!!cid&&opt.dataset.clientId===cid;const matches=!term||opt.textContent.toLocaleLowerCase("es").includes(term);opt.disabled=!allowed||!matches;opt.hidden=!allowed||!matches;});}};
  clientSearch?.addEventListener("input",filterClients);
  customerSelect?.addEventListener("change",()=>{if(propertySearch)propertySearch.value="";filterProperties();});
  propertySearch?.addEventListener("input",filterProperties);
  filterClients();filterProperties();
 }
 if((client||admin)&&properties.length){
  ["rpcPackIndividual","rpcPackDouble","rpcPackSingleBeds","rpcPackAmenities"].forEach(id=>$(id)?.addEventListener("input",romanoPackUpdateTotal));
  if(admin)$("rpcPackClient")?.addEventListener("change",romanoPackLoadDiscount);
  if(client)romanoPackLoadDiscount();
 }
}
async function submitRomanoPackOrder(e){
 e.preventDefault();if(!["client","admin","supervisor"].includes(role()))return;
 const items={individual:Number($("rpcPackIndividual")?.value||0),double:Number($("rpcPackDouble")?.value||0),single_beds:Number($("rpcPackSingleBeds")?.value||0),amenities:Number($("rpcPackAmenities")?.value||0)};
 if(!Object.values(items).some(n=>n>0)){toast("Seleccione al menos un producto o pack.");return}
 const propertyId=$("rpcPackProperty")?.value,date=$("rpcPackDate")?.value,userNotes=$("rpcPackNotes")?.value?.trim()||"",d=__romanoPackDiscount,discountValue=d.enabled?Math.round((items.individual*ROMANO_PACK_PRICES.individual+items.double*ROMANO_PACK_PRICES.double+items.single_beds*ROMANO_PACK_PRICES.single_beds)*d.percent)/100:0,notes=[userNotes,d.enabled?"Desconto roupa aplicado na estimativa: "+d.percent+"% (− "+romanoPackMoney(discountValue)+").":d.clientEnabled?"Desconto roupa disponível ("+d.percent+"%), mas desativado.":""].filter(Boolean).join("\n");
 if(!propertyId||!date){toast("Seleccione el apartamento y la fecha deseada.");return}
 if(role()!=="client"){const clientId=$("rpcPackClient")?.value;const prop=await sb.from("properties").select("client_id").eq("id",propertyId).maybeSingle();if(!clientId||prop.error||!prop.data||prop.data.client_id!==clientId){toast("Seleccione primero el cliente y después su apartamento.");return}}
 const btn=e.submitter;if(btn){btn.disabled=true;btn.textContent="Enviando…"}
 try{
  const r=await sb.rpc("romano_create_pack_order",{p_property_id:propertyId,p_items:items,p_requested_date:date,p_customer_notes:notes});
  if(r.error)throw r.error;
  toast("Pedido enviado a ROMANO PROPERTY CARE para revisión.");
  await renderPacksAmenities();
 }catch(err){toast("No se pudo enviar el pedido: "+(err?.message||String(err)))}
 finally{if(btn){btn.disabled=false;btn.textContent="Solicitar pedido"}}
}
let __romanoPackSwipeStart=null;
function romanoPackTouchStart(e,id){const t=e.touches?.[0];if(t)__romanoPackSwipeStart={id,x:t.clientX,y:t.clientY,time:Date.now()}}
function romanoPackTouchEnd(e,id){const t=e.changedTouches?.[0],st=__romanoPackSwipeStart;__romanoPackSwipeStart=null;if(!t||!st||st.id!==id)return;const dx=t.clientX-st.x,dy=t.clientY-st.y;if(dx < -85 && Math.abs(dx)>Math.abs(dy)*1.35){e.preventDefault();deleteRomanoPackOrder(id)}}
async function deleteRomanoPackOrder(id){
 if(!["admin","supervisor"].includes(role())){toast("No autorizado.");return}
 const ok=confirm("¿Eliminar definitivamente este pedido de pack ropa? Esta acción não se pode desfazer.");
 if(!ok)return;
 try{const r=await sb.rpc("romano_delete_pack_order",{p_order_id:id});if(r.error)throw r.error;toast("Pedido eliminado.");await renderPacksAmenities();}
 catch(err){toast("No se pudo eliminar el pedido: "+(err?.message||String(err)))}
}

async function reviewRomanoPackOrder(id){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("romano_pack_orders").select("id,order_code,status,estimated_total,admin_notes,assigned_to").eq("id",id).maybeSingle();
 if(q.error||!q.data){toast(q.error?.message||"Pedido no disponible.");return}
 const o=q.data;
 const staff=await sb.from("profiles").select("id,full_name,role").eq("company_id",currentProfile.company_id).in("role",["employee","maintenance_technician"]).eq("active",true).order("full_name");
 const staffOptions=(staff.data||[]).map(p=>'<option value="'+esc(p.id)+'" '+(p.id===o.assigned_to?"selected":"")+'>'+esc(p.full_name||p.role)+'</option>').join("");
 openModal("Gestionar pedido "+esc(o.order_code||String(o.id).slice(0,8)),'<form onsubmit="saveRomanoPackReview(event,\''+id+'\')"><div class="field"><label>Estado</label><select id="rpcPackReviewStatus">'+Object.entries(ROMANO_PACK_STATUSES).map(([v,l])=>'<option value="'+v+'" '+(o.status===v?"selected":"")+'>'+l+'</option>').join("")+'</select></div><div class="field"><label>Precio total confirmado (€)</label><input id="rpcPackReviewTotal" type="number" min="0" step="0.01" value="'+Number(o.estimated_total||0).toFixed(2)+'" required></div><div class="field"><label>Asignar equipo responsable</label><select id="rpcPackReviewAssignee"><option value="">Sin asignar</option>'+staffOptions+'</select></div><div class="field"><label>Nota para el cliente / equipo</label><textarea id="rpcPackReviewNotes" maxlength="1000">'+esc(o.admin_notes||"")+'</textarea></div><button class="btn gold" type="submit">Guardar gestión</button></form>');
}
async function saveRomanoPackReview(e,id){
 e.preventDefault();if(!["admin","supervisor"].includes(role()))return;
 const status=$("rpcPackReviewStatus").value,total=Number($("rpcPackReviewTotal").value),assigned=$("rpcPackReviewAssignee").value||null,notes=$("rpcPackReviewNotes").value.trim();
 const r=await sb.rpc("romano_review_pack_order",{p_order_id:id,p_status:status,p_confirmed_total:total,p_assigned_to:assigned,p_admin_notes:notes});
 if(r.error){toast("No se pudo guardar: "+r.error.message);return}
 closeModal();toast("Pedido actualizado.");await renderPacksAmenities();
}
async function updateRomanoPackStatus(id,status){
 if(!["employee","maintenance_technician","supervisor","admin"].includes(role()))return;
 const r=await sb.rpc("romano_update_pack_order_status",{p_order_id:id,p_status:status});
 if(r.error){toast("No se pudo actualizar el pedido: "+r.error.message);return}
 toast("Estado actualizado.");await renderPacksAmenities();
}

function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}

const OFFLINE_DB_NAME="romano-partners-offline-v1";
const OFFLINE_STORE="mutations";
let __offlineDb=null;
let __offlineSyncing=false;
let __offlineListenersReady=false;

function offlineDb(){
 return new Promise((resolve,reject)=>{
  if(__offlineDb)return resolve(__offlineDb);
  const req=indexedDB.open(OFFLINE_DB_NAME,1);
  req.onupgradeneeded=()=>{const db=req.result;if(!db.objectStoreNames.contains(OFFLINE_STORE)){const s=db.createObjectStore(OFFLINE_STORE,{keyPath:"id"});s.createIndex("user_status",["userId","localStatus"]);s.createIndex("created_at","createdAt")}};
  req.onsuccess=()=>{__offlineDb=req.result;resolve(__offlineDb)};
  req.onerror=()=>reject(req.error);
 });
}
async function offlinePut(item){
 const db=await offlineDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(OFFLINE_STORE,"readwrite");tx.objectStore(OFFLINE_STORE).put(item);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
}
async function offlineAll(){
 const db=await offlineDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(OFFLINE_STORE,"readonly");const req=tx.objectStore(OFFLINE_STORE).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)});
}
async function offlineDelete(id){
 const db=await offlineDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(OFFLINE_STORE,"readwrite");tx.objectStore(OFFLINE_STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
}
function networkError(error){const m=String(error?.message||error||"").toLowerCase();return !navigator.onLine||/failed to fetch|network|offline|load failed|fetch error|connection/i.test(m)}
async function queueOfflineMutation(mutationType,payload,baseUpdatedAt=null){
 if(!currentUser||!currentProfile)throw new Error("Sesión no disponible para guardar offline.");
 const item={id:crypto.randomUUID(),userId:currentUser.id,companyId:currentProfile.company_id,mutationType,payload,baseUpdatedAt,localStatus:"pending",createdAt:new Date().toISOString(),attempts:0,lastError:null};
 await offlinePut(item);updateOfflineIndicator();return item;
}
async function syncOfflineQueue(){
 if(__offlineSyncing||!navigator.onLine||!currentUser||!currentProfile)return;
 __offlineSyncing=true;updateOfflineIndicator("Sincronizando…");
 try{
  const all=await offlineAll();
  const pending=all.filter(x=>x.userId===currentUser.id&&x.localStatus==="pending").sort((a,b)=>a.createdAt.localeCompare(b.createdAt));
  for(const item of pending){
   try{
    const ins=await sb.from("offline_mutations").insert({id:item.id,company_id:item.companyId,user_id:item.userId,mutation_type:item.mutationType,payload:item.payload,base_updated_at:item.baseUpdatedAt,status:"pending"}).select("id,status,last_error,attempts,applied_at").single();
    let row=ins.data;
    if(ins.error&&ins.error.code!=="23505")throw ins.error;
    if(!row){
      const q=await sb.from("offline_mutations").select("id,status,last_error,attempts,applied_at").eq("id",item.id).single();
      if(q.error)throw q.error; row=q.data;
    }
    item.localStatus=row.status;item.lastError=row.last_error||null;item.attempts=(row.attempts||item.attempts||0);item.syncedAt=row.applied_at||new Date().toISOString();
    await offlinePut(item);
    if(row.status==="applied"){await offlineDelete(item.id)}
   }catch(err){
    item.attempts=(item.attempts||0)+1;item.lastError=err.message||String(err);
    await offlinePut(item);
    if(networkError(err))break;
   }
  }
 }finally{__offlineSyncing=false;updateOfflineIndicator()}
}
async function pendingOfflineCount(){
 const all=await offlineAll().catch(()=>[]);
 return all.filter(x=>x.userId===currentUser?.id&&x.localStatus==="pending").length;
}
async function updateOfflineIndicator(override){
 const el=$("syncStatus");if(!el)return;
 const n=await pendingOfflineCount();
 el.textContent=override||(!navigator.onLine?("OFFLINE · "+n+" pendientes"):(n?("ONLINE · "+n+" pendientes"):"ONLINE · sincronizado"));
 el.classList.toggle("gold",!navigator.onLine||n>0);
}
async function showSyncCenter(){
 const all=(await offlineAll().catch(()=>[])).filter(x=>x.userId===currentUser?.id).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,50);
 const pending=all.filter(x=>x.localStatus==="pending").length;
 const conflicts=all.filter(x=>x.localStatus==="conflict").length;
 const failed=all.filter(x=>["failed","rejected"].includes(x.localStatus)).length;
 openModal("Sincronización offline","<div class='panel' style='margin:0'><div class='master-kpis' style='grid-template-columns:repeat(3,1fr)'><div class='master-kpi'><small>Pendientes</small><strong>"+pending+"</strong></div><div class='master-kpi'><small>Conflictos</small><strong>"+conflicts+"</strong></div><div class='master-kpi'><small>Errores</small><strong>"+failed+"</strong></div></div><div class='notice'>La cola offline guarda únicamente operaciones pendientes en IndexedDB. No sustituye PostgreSQL, RLS ni la sesión de Supabase.</div><div class='actions' style='margin-top:12px'><button class='btn gold' onclick='syncOfflineQueue();setTimeout(showSyncCenter,900)'>⇄ Sincronizar ahora</button><button class='btn' onclick='closeModal()'>Cerrar</button></div><div style='margin-top:14px'>"+(all.length?all.map(x=>"<div class='line-item'><span><b>"+esc(x.mutationType)+"</b><br><small>"+esc(new Date(x.createdAt).toLocaleString("es-ES"))+"</small></span><span class='pill'>"+esc(x.localStatus)+(x.lastError?" · "+esc(x.lastError.slice(0,80)):"")+"</span></div>").join(""):"<div class='empty'>No hay operaciones offline registradas.</div>")+"</div></div>");
}

async function processRomanoBackupFiles(exportId){
 const init=await sb.functions.invoke("romano-backup-files",{body:{export_id:exportId,action:"init"}});
 if(init.error||init.data?.ok===false)throw new Error(init.data?.error||init.error?.message||"Não foi possível iniciar a cópia.");
 let result=null;
 for(let i=0;i<12;i++){
  const p=await sb.functions.invoke("romano-backup-files",{body:{export_id:exportId,action:"process"}});
  if(p.error||p.data?.ok===false)throw new Error(p.data?.error||p.error?.message||"Falha ao copiar ficheiros.");
  result=p.data;if(result.status==="completed"||result.status==="failed")break;
 }
 await renderBackupPremium();
 if(result?.status==="completed")toast("Backup dos dados e ficheiros concluído: "+result.copied_files+"/"+result.total_files+".");
 else if(result?.status==="failed")toast("Cópia parcial: "+result.copied_files+" copiados; "+result.failed_files+" falharam.");
 else toast("Cópia em andamento: "+result?.copied_files+"/"+result?.total_files+". Carregue em Continuar cópia.");
}
async function continueRomanoBackupFiles(exportId){try{toast("A continuar cópia…");await processRomanoBackupFiles(exportId)}catch(e){toast("Erro na cópia: "+(e.message||e))}}
async function generateRomanoBackup(){
 if(role()!=="admin"){toast("Solo administración puede generar backups.");return}
 if(!navigator.onLine){toast("Necesita conexión para generar el backup.");return}
 toast("Generando backup lógico seguro…");
 try{
  const r=await sb.functions.invoke("romano-backup",{body:{scope:"company"}});
  if(r.error||r.data?.ok===false)throw new Error(r.data?.error||r.error?.message||"Não foi possível gerar o backup.");
  const exportId=String(r.data?.export_id||"").trim();
  if(!exportId)throw new Error("Backup lógico recebido sem identificador. A cópia dos ficheiros não foi iniciada.");
  toast("Dados guardados. A iniciar cópia de fotos, vídeos e documentos…");
  await processRomanoBackupFiles(exportId);
  if(r.data?.signed_url)toast("Backup criado. Use o histórico para descarregar o ficheiro lógico.");
 }catch(e){toast("Backup: "+(e.message||e))}
 await renderBackupPremium();
}
async function renderBackupPremium(){
 if(role()!=="admin"){$("content").innerHTML='<div class="panel"><div class="msg">El centro de backup está restringido a Administración.</div></div>';return}
 const r=await sb.from("backup_exports").select("id,status,storage_path,row_counts,bytes,created_at,completed_at,error_message,storage_backup_status,storage_files_total,storage_files_copied,storage_bytes_total,storage_bytes_copied").order("created_at",{ascending:false}).limit(20);
 const rows=r.data||[],last=rows.find(x=>x.status==="completed");
 const totalRows=last?.row_counts?Object.values(last.row_counts).reduce((a,b)=>a+Number(b||0),0):0;
 let job=null;
 if(last){const j=await sb.from("backup_file_jobs").select("id,status,total_files,copied_files,total_bytes,copied_bytes,error_message").eq("export_id",last.id).maybeSingle();job=j.data||null}
 const status=job?.status||last?.storage_backup_status||"pendente";
 const files=Number(job?.total_files??last?.storage_files_total??0);
 const copied=Number(job?.copied_files??last?.storage_files_copied??0);
 const fileStatus=String(job?.status||last?.storage_backup_status||"").toLowerCase();
 const pending=!!last&&((!!job&&job.status!=="completed")||["pending","running","failed","in_progress","queued"].includes(fileStatus));
 const resume=pending?'<button class="btn gold" style="display:inline-flex!important;visibility:visible!important;opacity:1!important;min-height:36px;font-size:12px;font-weight:600;padding:8px 13px;margin:8px 0;border:1px solid #e7d8c3;border-radius:10px;background:#fffdf9;color:#80602f;box-shadow:none;letter-spacing:.1px" onclick="continueRomanoBackupFiles(\''+last.id+'\')">↻ Continuar cópia ('+copied+'/'+files+')</button>':"";
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Backup / Recuperación</h3><div class="muted">Cópia dos dados e ficheiros · acesso exclusivo de Administração</div></div><div class="actions"><button class="btn gold" onclick="generateRomanoBackup()">＋ Gerar backup agora</button></div></div><div class="master-kpis" style="grid-template-columns:repeat(4,1fr)"><div class="master-kpi"><small>Último backup</small><strong>'+(last?esc(new Date(last.created_at).toLocaleDateString("es-ES")):"—")+'</strong></div><div class="master-kpi"><small>Estado dos dados</small><strong>'+(last?esc(last.status):"—")+'</strong></div><div class="master-kpi"><small>Registos</small><strong>'+totalRows+'</strong></div><div class="master-kpi"><small>Tamanho</small><strong>'+(last?.bytes?Math.round(last.bytes/1024)+" KB":"—")+'</strong></div></div><div class="notice"><b>Ficheiros:</b> '+esc(status)+' · '+copied+'/'+files+' copiados'+(job?.total_bytes?' · '+Math.round(Number(job.copied_bytes||0)/1024)+' / '+Math.round(Number(job.total_bytes||0)/1024)+' KB':'')+'.</div>'+(pending?'<div class="actions" style="margin:14px 0;justify-content:flex-start">'+resume+'</div>':'')+(job?.error_message?'<div class="notice"><b>Erro:</b> '+esc(job.error_message)+'</div>':'')+'<div class="notice"><b>Recuperação:</b> os ficheiros são guardados no armazenamento privado. A restauração completa ainda exige um teste controlado num projeto separado; nenhuma restauração destrutiva é executada aqui.</div></div><div class="panel"><div class="panel-head"><h3>Historial de backups</h3><span class="pill">20 últimos</span></div>'+(rows.length?rows.map(x=>'<div class="line-item"><span><b>'+esc(x.status)+' · '+esc(x.storage_backup_status||"ficheiros pendentes")+'</b><br><small>'+esc(romanoMadridLabel(x.created_at))+' · '+esc(x.storage_path)+'</small></span><span class="pill">'+(x.bytes?Math.round(x.bytes/1024)+" KB":"—")+'</span></div>').join(""):'<div class="empty">Todavía no hay backups lógicos generados desde ROMANO PARTNERS.</div>')+'</div><div class="panel"><div class="panel-head"><h3>Plan de recuperación</h3></div><div class="line-item"><span>1 · Base de datos</span><b>Backup lógico privado</b></div><div class="line-item"><span>2 · Archivos</span><b>Cópia privada por lotes</b></div><div class="line-item"><span>3 · Aplicação</span><b>GitHub · ROMANO PARTNERS</b></div><div class="line-item"><span>4 · Prova</span><b>Restaurar em projeto independente e validar</b></div></div>';
}

async function renderSyncPremium(){
 const all=(await offlineAll().catch(()=>[])).filter(x=>x.userId===currentUser?.id);
 const pending=all.filter(x=>x.localStatus==="pending").length,conflicts=all.filter(x=>x.localStatus==="conflict").length,failed=all.filter(x=>["failed","rejected"].includes(x.localStatus)).length;
 $("content").innerHTML="<div class='panel'><div class='panel-head'><div><h3>Sincronización offline</h3><div class='muted'>Cola local segura para operaciones cuando no hay red · servidor sigue siendo la fuente de verdad</div></div><button class='btn gold' onclick='syncOfflineQueue()'>⇄ Sincronizar</button></div><div class='master-kpis' style='grid-template-columns:repeat(3,1fr)'><div class='master-kpi'><small>Pendientes</small><strong>"+pending+"</strong></div><div class='master-kpi'><small>Conflictos</small><strong>"+conflicts+"</strong></div><div class='master-kpi'><small>Errores</small><strong>"+failed+"</strong></div></div><div class='notice'>Los cambios de estado de servicios usan control de versión: si el servicio cambió mientras el dispositivo estaba offline, el servidor no sobrescribe el cambio y marca un conflicto para revisión.</div></div><div class='panel'><div class='panel-head'><h3>Historial de sincronización</h3></div>"+(all.length?all.sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,100).map(x=>"<div class='line-item'><span><b>"+esc(x.mutationType)+"</b><br><small>"+esc(new Date(x.createdAt).toLocaleString("es-ES"))+"</small></span><span class='pill'>"+esc(x.localStatus)+(x.lastError?" · "+esc(x.lastError.slice(0,100)):"")+"</span></div>").join(""):"<div class='empty'>Sin operaciones.</div>")+"</div>";
 updateOfflineIndicator();
}
window.addEventListener("online",()=>{updateOfflineIndicator();syncOfflineQueue()});
window.addEventListener("offline",()=>updateOfflineIndicator());
async function initOfflineSync(){if(__offlineListenersReady)return;__offlineListenersReady=true;await updateOfflineIndicator();if(navigator.onLine)syncOfflineQueue()}

function toast(t){const el=$("toast");if(!el)return;el.textContent=t;el.classList.remove("hidden");clearTimeout(window.__romanoToastTimer);window.__romanoToastTimer=setTimeout(()=>el.classList.add("hidden"),4000)}
function serviceActionError(message){const body=$("modalBody");const text="⚠️ "+String(message||"No se pudo completar la operación.");if(body){let box=$("romanoServiceActionError");if(!box){box=document.createElement("div");box.id="romanoServiceActionError";box.style.cssText="position:sticky;top:0;z-index:1105;margin:0 0 12px;padding:12px 14px;border:1px solid #d8a6a0;border-radius:12px;background:#fff3f1;color:#8a3329;font-weight:700;font-size:12px;box-shadow:0 8px 22px rgba(0,0,0,.12)";body.prepend(box)}box.textContent=text;box.scrollIntoView({block:"nearest",behavior:"smooth"})}toast(String(message||"No se pudo completar la operación."))}
function clearServiceActionError(){const box=$("romanoServiceActionError");if(box)box.remove()}
function romanoStyleServiceFicha(){
 const modal=$("modal"),body=$("modalBody");if(!modal||!body)return;
 modal.classList.add("romano-service-ficha");
 if(!document.getElementById("romano-service-ficha-style")){
  const style=document.createElement("style");style.id="romano-service-ficha-style";
  style.textContent=`
  #modal.romano-service-ficha{padding:18px!important;backdrop-filter:blur(8px)}
  #modal.romano-service-ficha .modal-card{width:min(1180px,96vw)!important;max-width:1180px!important;max-height:92vh!important;overflow:auto!important;border:1px solid #e8d7b8!important;border-radius:28px!important;background:linear-gradient(145deg,#fffdf9 0%,#fbf5eb 100%)!important;box-shadow:0 28px 90px rgba(48,35,18,.28)!important;padding:0!important}
  #modal.romano-service-ficha .modal-card>.panel-head{position:sticky;top:0;z-index:5;display:flex!important;align-items:center!important;gap:22px!important;padding:20px 30px!important;margin:0!important;border-bottom:1px solid #eadcc5!important;background:linear-gradient(105deg,#f8efdf 0%,#fffdf9 68%,#f2e4ca 100%)!important}
  #modal.romano-service-ficha #modalTitle{font-size:25px!important;font-weight:800!important;letter-spacing:-.5px!important;color:#302518!important}
  #modal.romano-service-ficha .modal-card>.panel-head:before{content:"♛ R";display:inline-flex;align-items:center;justify-content:center;flex:0 0 64px;height:58px;border-right:1px solid #c9a66c;padding-right:18px;color:#a77b32;font-family:Georgia,serif;font-size:31px;font-weight:700}
  #modal.romano-service-ficha .modal-card>.panel-head:after{display:none!important}
  #modal.romano-service-ficha .modal-card>.panel-head .btn{margin-left:auto;border:1px solid #d6b77f!important;border-radius:999px!important;background:#fffaf1!important;color:#62491f!important;padding:10px 20px!important;font-weight:750!important}
  #modal.romano-service-ficha #modalBody{padding:22px 30px 30px!important;color:#332b21!important}
  #modal.romano-service-ficha .romano-service-hero{position:relative;display:flex;align-items:center;justify-content:space-between;gap:20px;overflow:hidden;margin:0 0 18px;padding:20px 24px;border:1px solid #ead9ba;border-radius:20px;background:linear-gradient(110deg,#f5ead7 0%,#fffaf1 60%,#f0e2c8 100%)}
  #modal.romano-service-ficha .romano-service-hero:after{content:"♜";position:absolute;right:20px;bottom:-38px;font-size:128px;color:rgba(173,132,62,.09);pointer-events:none}
  #modal.romano-service-ficha .romano-service-hero small{display:block;color:#8b7b65;font-size:12px;margin-bottom:5px}
  #modal.romano-service-ficha .romano-service-hero h2{margin:0;color:#302518;font-size:23px;font-weight:800;letter-spacing:-.35px}
  #modal.romano-service-ficha .romano-service-hero p{margin:5px 0 0;color:#756653;font-size:14px}
  #modal.romano-service-ficha .romano-service-state{position:relative;z-index:1;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border:1px solid #b8d7b5;border-radius:999px;background:#edf7eb;color:#315d34;font-size:13px;font-weight:800;white-space:nowrap}
  #modal.romano-service-ficha .two{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important;margin:0 0 18px!important}
  #modal.romano-service-ficha .two>div{min-width:0;padding:15px 17px;border:1px solid #eadcc7;border-radius:16px;background:rgba(255,253,249,.9);box-shadow:0 3px 12px rgba(94,68,31,.035)}
  #modal.romano-service-ficha .two small{display:block;margin-bottom:7px;color:#8b7d6a!important;font-size:12px!important;font-weight:600}
  #modal.romano-service-ficha .two p{margin:0!important;color:#302a22!important;font-size:15px!important;font-weight:650;overflow-wrap:anywhere}
  #modal.romano-service-ficha .two .status{display:inline-flex;padding:6px 11px;border-radius:999px;background:#edf5e9;color:#37633b;font-weight:800}
  #modal.romano-service-ficha .field{margin:14px 0!important;padding:18px 20px;border:1px solid #eadcc7;border-radius:18px;background:#fffdf9}
  #modal.romano-service-ficha .field>label{color:#493a27!important;font-weight:800!important;font-size:15px!important}
  #modal.romano-service-ficha .field textarea{border:1px solid #e6d7c2!important;border-radius:14px!important;background:#fffefa!important;padding:14px!important}
  #modal.romano-service-ficha .panel{border:1px solid #eadcc7!important;border-radius:18px!important;background:#fffdf9!important;box-shadow:0 3px 14px rgba(94,68,31,.035)!important;padding:18px!important}
  #modal.romano-service-ficha .panel-head{border-bottom:1px solid #efe5d6;padding-bottom:10px;margin-bottom:12px}
  #modal.romano-service-ficha .panel-head h3{color:#493a27!important;font-weight:800!important}
  #modal.romano-service-ficha .btn.gold{background:linear-gradient(135deg,#bd9148,#9d7431)!important;border-color:#a77b32!important;color:#fff!important;border-radius:11px!important}
  #modal.romano-service-ficha .btn:not(.gold){border-radius:11px!important;border-color:#e4d7c4!important;background:#fffaf2!important}
  @media(max-width:760px){#modal.romano-service-ficha{padding:5px!important}#modal.romano-service-ficha .modal-card{width:100%!important;max-height:96vh!important;border-radius:18px!important}#modal.romano-service-ficha .modal-card>.panel-head{padding:16px!important;gap:10px!important}#modal.romano-service-ficha .modal-card>.panel-head:before{flex-basis:42px;height:42px;padding-right:8px;font-size:23px}#modal.romano-service-ficha .modal-card>.panel-head:after{display:none}#modal.romano-service-ficha #modalBody{padding:14px!important}#modal.romano-service-ficha .two{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}#modal.romano-service-ficha .two>div{padding:12px!important}#modal.romano-service-ficha .romano-service-hero{padding:16px!important;align-items:flex-start;flex-direction:column}}
  `;
  document.head.appendChild(style);
 }
 const grid=body.querySelector(".two");
 if(grid&&!body.querySelector(".romano-service-hero")){
  const values={};grid.querySelectorAll(":scope > div").forEach(cell=>{const label=cell.querySelector("small")?.textContent?.trim().toLowerCase();const value=cell.querySelector("p")?.textContent?.trim();if(label)values[label]=value||"—"});
  const prop=values["propriedade / apartamento"]||values["apartamento"]||"Servicio";
  const code=values["código"]||"";
  const status=values["estado"]||"En proceso";
  const client=values["cliente"]||"";
  const hero=document.createElement("section");hero.className="romano-service-hero";
  hero.innerHTML='<div><small>PROPIEDAD · '+esc(code)+'</small><h2>'+esc(prop)+'</h2><p>'+esc(client)+(values["tipo de serviço"]?" · "+esc(values["tipo de serviço"]):"")+'</p></div><span class="romano-service-state">✓ '+esc(status)+'</span>';
  grid.parentNode.insertBefore(hero,grid);
 }
}
function openModal(t,html){$("modalTitle").textContent=t;$("modalBody").innerHTML=html;$("modal").classList.remove("hidden");$("modal").classList.toggle("romano-client-ficha",String(t).toLowerCase().includes("ficha del cliente"));if(String(t).toLowerCase().includes("ficha del servicio"))romanoStyleServiceFicha();else $("modal").classList.remove("romano-service-ficha")}
window.__romanoOpenServiceFicha=async function(id){
  try{
    openModal("Ficha del servicio",'<div class="notice">Cargando ficha del servicio…</div>');
    await viewService(id);
  }catch(err){
    const msg=err?.message||String(err||"No se pudo abrir la ficha.");
    const body=$("modalBody");
    if(body) body.innerHTML='<div class="msg">No se pudo abrir la ficha del servicio.<br><small>'+esc(msg)+'</small></div>';
    toast("No se pudo abrir la ficha: "+msg);
  }
};
function closeModal(){const modal=$("modal");const refreshServices=modal?.dataset.romanoServiceDetail==="1"&&window.__romanoCurrentPage==="services";if(modal){modal.classList.add("hidden");delete modal.dataset.romanoServiceDetail;}if(refreshServices&&typeof renderServicesMaster==="function"){renderServicesMaster().catch(e=>console.error("No se pudo actualizar la lista de servicios:",e));}}
function closeMobileMenu(){const a=$("app");if(a)a.classList.remove("mobile-menu-open")}
function toggleMobileMenu(){const a=$("app");if(a)a.classList.toggle("mobile-menu-open")}
document.addEventListener("click",e=>{
 if(e.target.closest("#mobileMenuToggle")){toggleMobileMenu();return}
 if(e.target.closest("#mobileMenuBackdrop")){closeMobileMenu();return}
 const b=e.target.closest("#masterNav button");if(b)closeMobileMenu();
});
function role(){return String(currentProfile?.role||"").toLowerCase().trim()}
function canManage(){return ["admin","supervisor"].includes(role())}
function canSeeFinance(){return ["admin","client"].includes(role())}
function canManageDocuments(){return role()==="admin"}
function canOwnDocument(doc){return !!doc && (role()==="admin" || doc.uploaded_by===currentUser?.id)}
function greeting(){const h=Number(romanoMadridParts(new Date()).hour);return h<12?"Buenos días":h<19?"Buenas tardes":"Buenas noches"}
function updateDate(){const el=$("dateLine");if(el)el.textContent=new Intl.DateTimeFormat("es-ES",{timeZone:ROMANO_TIME_ZONE,weekday:"long",day:"2-digit",month:"long",hour:"2-digit",minute:"2-digit"}).format(new Date())+" · España (Madrid)"}
let __romanoClockTimer=null,__romanoRefreshBusy=false,__romanoPullStartY=0,__romanoPullTracking=false;
function startRomanoMadridClock(){
 if(__romanoClockTimer)clearInterval(__romanoClockTimer);
 updateDate();
 __romanoClockTimer=null;
}
async function refreshRomanoApp(){
 if(__romanoRefreshBusy)return;
 if(romanoHasUnsafeWorkInProgress()){window.__romanoUpdatePending=true;toast("Guarde os seus dados e feche a janela antes de atualizar.");return}
 __romanoRefreshBusy=true;
 const noticeButton=document.getElementById("romanoUpdateNow");
 const b=$("refreshAppBtn"),old=b?.textContent;
 if(b){b.disabled=true;b.textContent="↻ A atualizar…";}
 if(noticeButton){noticeButton.disabled=true;noticeButton.textContent="A ATUALIZAR…";noticeButton.style.opacity=".7";}
 try{
  const response=await fetch("/version.json?manual="+Date.now(),{method:"GET",cache:"no-store",credentials:"same-origin",headers:{"Cache-Control":"no-cache, no-store, max-age=0","Pragma":"no-cache"}});
  if(!response.ok)throw new Error("Não foi possível confirmar a versão publicada.");
  const data=await response.json();
  const published=String(data?.build||"").trim();
  const installed=String(document.querySelector('meta[name="romano-build"]')?.content||"").trim();
  if(!published)throw new Error("O servidor não informou a versão da aplicação.");
  if(published===installed){
   window.__romanoUpdatePending=false;
   hideRomanoUpdateNotice();
   toast("✓ ROMANO PARTNERS já está atualizado.");
   return;
  }
  // Ativa a nova versão apenas após a ação explícita do utilizador.
  window.__romanoUpdatePending=true;
  const registration=window.__romanoSW||await navigator.serviceWorker.getRegistration("/");
  if(registration?.waiting){
   await new Promise(resolve=>{
    let finished=false;
    const finish=()=>{if(finished)return;finished=true;resolve()};
    navigator.serviceWorker.addEventListener("controllerchange",finish,{once:true});
    registration.waiting.postMessage({type:"SKIP_WAITING"});
    setTimeout(finish,2500);
   });
  }
  window.location.replace("/?romano_refresh="+Date.now());
 }catch(e){
  console.warn("ROMANO update failed:",e);
  toast("Não foi possível concluir a atualização: "+(e.message||e));
  if(noticeButton){noticeButton.disabled=false;noticeButton.textContent="ATUALIZAR AGORA";noticeButton.style.opacity="1";}
 }finally{
  __romanoRefreshBusy=false;
  if(b){b.disabled=false;b.textContent=old||"↻ Atualizar";}
 }
}
function initRomanoPullToRefresh(){
 // Atualização dos dados somente pelo botão manual; gesto de puxar para atualizar desativado.
 return;
 if(window.__romanoPullReady)return;
 window.__romanoPullReady=true;
 const indicator=document.createElement("div");
 indicator.id="romanoPullIndicator";
 indicator.textContent="↓ Suelte para actualizar";
 indicator.style.cssText="position:fixed;top:8px;left:50%;transform:translate(-50%,-70px);opacity:0;z-index:10000;background:#1c1c19;color:#fff;padding:8px 14px;border-radius:999px;font-size:12px;font-weight:800;pointer-events:none;transition:transform .12s,opacity .12s;box-shadow:0 8px 24px rgba(0,0,0,.16)";
 document.body.appendChild(indicator);
 window.addEventListener("touchstart",e=>{
   if(window.__romanoRefreshBusy||window.scrollY>0||!$("app")||$("app").classList.contains("hidden")||!$("modal")?.classList.contains("hidden"))return;
   const t=e.touches?.[0];if(!t)return;
   const tag=String(e.target?.tagName||"").toLowerCase();
   if(["input","textarea","select","button"].includes(tag))return;
   __romanoPullStartY=t.clientY;__romanoPullTracking=true;
 },{passive:true});
 window.addEventListener("touchmove",e=>{
   if(!__romanoPullTracking)return;
   const t=e.touches?.[0];if(!t)return;
   const dy=t.clientY-__romanoPullStartY;
   if(dy<=0){indicator.style.transform="translate(-50%,-70px)";indicator.style.opacity="0";return}
   const p=Math.min(1,dy/90);
   indicator.style.transform="translate(-50%,"+(-70+80*p)+"px)";
   indicator.style.opacity=String(.25+.75*p);
   if(dy>90)indicator.textContent="↻ Suelte para actualizar";
 },{passive:true});
 window.addEventListener("touchend",()=>{
   if(!__romanoPullTracking)return;
   __romanoPullTracking=false;
   const shown=indicator.style.opacity!=="0";
   const y=indicator.style.transform||"";
   indicator.style.transform="translate(-50%,-70px)";indicator.style.opacity="0";
   if(shown&&y.includes("10px"))refreshRomanoApp();
 },{passive:true});
}


async function profileLoad(){
 const {data,error}=await sb.from("profiles").select("id,company_id,full_name,email,avatar_url,role,active").eq("id",currentUser.id).maybeSingle();
 if(error||!data)throw error||new Error("Perfil no encontrado.");
 currentProfile=data;
 currentProfile.employee_function_title="";
 if(["employee","maintenance_technician"].includes(data.role)){const ep=await sb.from("employee_profiles").select("function_title").eq("profile_id",currentUser.id).eq("company_id",data.company_id).maybeSingle();currentProfile.employee_function_title=ep.data?.function_title||"";}
 currentProfile.avatar_display_url="";
 if(data.avatar_url){
  if(/^https?:\/\//i.test(data.avatar_url)) currentProfile.avatar_display_url=data.avatar_url;
  else {const signed=await sb.storage.from("profile-media").createSignedUrl(data.avatar_url,3600);if(!signed.error)currentProfile.avatar_display_url=signed.data?.signedUrl||"";}
 }
}
async function ensureMFA(){const f=await sb.auth.mfa.listFactors();if(f.error)throw f.error;const verified=(f.data?.totp||[]).some(x=>x.status==="verified");if(!verified)return true;const a=await sb.auth.mfa.getAuthenticatorAssuranceLevel();if(a.error)throw a.error;if(a.data.currentLevel==="aal1"&&a.data.nextLevel==="aal2"){$("mfa").classList.remove("hidden");return false}return true}
async function mfaVerify(){const code=$("mfaCode").value.trim();if(!code)return;$("mfaMsg").classList.add("hidden");const f=await sb.auth.mfa.listFactors();if(f.error||!f.data.totp.length){$("mfaMsg").textContent="No se encontró un factor TOTP activo.";$("mfaMsg").classList.remove("hidden");return}const factorId=f.data.totp[0].id;const c=await sb.auth.mfa.challenge({factorId});if(c.error){$("mfaMsg").textContent=c.error.message;$("mfaMsg").classList.remove("hidden");return}const v=await sb.auth.mfa.verify({factorId,challengeId:c.data.id,code});if(v.error){$("mfaMsg").textContent=v.error.message;$("mfaMsg").classList.remove("hidden");return}$("mfa").classList.add("hidden");showApp()}
$("mfaBtn").onclick=mfaVerify;

async function count(table){const r=await sb.from(table).select("*",{count:"exact",head:true});return r.count||0}
async function renderDashboard(){const list=[["Clientes","clients"],["Propiedades","properties"],["Servicios","services"],["Funcionarios","employee_profiles"],["Facturas","invoices"],["Alertas","notifications"]];const counts=await Promise.all(list.map(x=>count(x)));const recent=await sb.from("services").select("id,code,status,service_type,typology,scheduled_at").order("scheduled_at",{ascending:true}).limit(8);$("content").innerHTML='<div class="grid">'+counts.map((n,i)=>'<div class="stat"><small>'+list[i][0]+'</small><strong>'+n+'</strong></div>').join("")+'</div><div class="panel"><div class="panel-head"><h3>Acciones rápidas</h3><div class="actions"><button class="btn gold" onclick="openPage(\'clients\')">Clientes</button><button class="btn" onclick="openPage(\'properties\')">Propiedades</button><button class="btn" onclick="openPage(\'services\')">Servicios</button><button class="btn" onclick="openPage(\'finance\')">Finanzas</button><button class="btn" onclick="openPage(\'notifications\')">Alertas</button></div></div></div><div class="panel"><div class="panel-head"><h3>Servicios próximos</h3><span class="pill">'+roleNames[role()]+'</span></div>'+serviceTable(recent.data||[])+'</div><div class="panel"><div class="panel-head"><h3>Arquitectura de producción</h3><span class="pill">PostgreSQL · RLS</span></div><p class="muted">La base está preparada para operación por roles, aislamiento por cliente/funcionario, trazabilidad de estados, documentos, finanzas, stock, recurrencias y MFA. Los datos operativos permanecen vacíos hasta que sean introducidos por la empresa.</p></div>'}
function serviceTable(rows){if(!rows.length)return'<div class="empty">No hay servicios registrados.</div>';return'<table class="table"><thead><tr><th>Código</th><th>Tipo</th><th>Tipología</th><th>Estado</th><th>Programado</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+esc(x.code)+'</td><td>'+esc(x.service_type)+'</td><td>'+esc(x.typology||"—")+'</td><td><span class="status '+esc(x.status)+'">'+esc(statusNames[x.status]||x.status)+'</span></td><td>'+esc(x.scheduled_at?new Date(x.scheduled_at).toLocaleString("es-ES"):"—")+'</td></tr>').join("")+'</tbody></table>'}

async function renderClients(){const r=demoMode?{data:DEMO_CLIENTS,error:null}:{data:null,error:null};if(!demoMode){const q=await sb.from("clients").select("id,client_code,name,email,phone,created_at").order("created_at",{ascending:false});r.data=q.data;r.error=q.error}let h='<div class="panel"><div class="panel-head"><div><h3>Clientes</h3><div class="muted">'+(demoMode?'Datos ficticios para pruebas completas':'Clientes reales')+'</div></div><div class="actions"><button class="btn" onclick="reloadCurrentPage()">Actualizar</button>'+((demoMode||canManage())?'<button class="btn gold" onclick="newClient()">+ Nuevo cliente</button>':'')+'</div></div>';h+=r.error?'<div class="msg">'+esc(r.error.message)+'</div>':r.data?.length?'<table class="table"><thead><tr><th>Perfil</th><th>Cliente</th><th>Email</th><th>Teléfono</th><th>Código</th><th></th></tr></thead><tbody>'+r.data.map(x=>'<tr><td>'+photoBox(demoMode?demoPhotoData(x.id):x.photo_url,x.name,true)+'</td><td><strong>'+esc(x.name)+'</strong></td><td>'+esc(x.email||"—")+'</td><td>'+esc(x.phone||"—")+'</td><td>'+esc(x.client_code||"—")+'</td><td><div class="actions"><button class="btn" onclick="viewClient(\''+x.id+'\')">Ver</button>'+((demoMode||canManage())?'<button class="btn" onclick="editClient(\''+x.id+'\')">Editar</button> <button class="btn" onclick="deleteClient(\''+x.id+'\')">Eliminar</button>':'')+'</div></td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay clientes.</div>';$("content").innerHTML=h+"</div>"}
async function deleteClient(id){
 if(!canManage()||!id)return;
 if(demoMode){const i=DEMO_CLIENTS.findIndex(x=>x.id===id);if(i<0){toast("Cliente no encontrado.");return}if(!confirm("¿Eliminar este cliente ficticio?"))return;DEMO_CLIENTS.splice(i,1);renderClients();toast("Cliente eliminado.");return}
 const q=await sb.from("clients").select("name").eq("id",id).eq("company_id",currentProfile.company_id).single();if(q.error){toast(q.error.message);return}
 if(!confirm("¿Eliminar el cliente "+(q.data?.name||"")+" y sus propiedades y servicios asociados? La operación se bloqueará si hay registros financieros protegidos. Esta acción no se puede deshacer."))return;
 const r=await sb.rpc("romano_delete_client_property",{p_kind:"client",p_id:id});
 if(r.error){toast("No se puede eliminar el cliente: "+r.error.message);return}
 toast("Cliente eliminado con sus dependencias.");await renderClients();
}
async function deleteProperty(id){
 if(!canManage()||!id)return;
 if(demoMode){const i=DEMO_PROPERTIES.findIndex(x=>x.id===id);if(i<0){toast("Propiedad no encontrada.");return}if(!confirm("¿Eliminar esta propiedad ficticia?"))return;DEMO_PROPERTIES.splice(i,1);renderProperties();toast("Propiedad eliminada.");return}
 const q=await sb.from("properties").select("name,code").eq("id",id).eq("company_id",currentProfile.company_id).single();if(q.error){toast(q.error.message);return}
 if(!confirm("¿Eliminar la propiedad "+(q.data?.name||q.data?.code||"")+" y sus servicios asociados? La operación se bloqueará si hay registros financieros protegidos. Esta acción no se puede deshacer."))return;
 const r=await sb.rpc("romano_delete_client_property",{p_kind:"property",p_id:id});
 if(r.error){toast("No se puede eliminar la propiedad: "+r.error.message);return}
 toast("Propiedad eliminada con sus dependencias.");await renderProperties();
}
async function deleteEmployee(id){
 if(!canManage()||!id)return;
 if(demoMode){const i=DEMO_EMPLOYEES.findIndex(x=>x.id===id);if(i<0){toast("Funcionario no encontrado.");return}if(!confirm("¿Eliminar este funcionario ficticio?"))return;DEMO_EMPLOYEES.splice(i,1);renderEmployees();toast("Funcionario eliminado.");return}
 const q=await sb.from("employee_profiles").select("full_name,employee_code,profile_id").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(q.error||!q.data){toast(q.error?.message||"Funcionario no encontrado.");return}
 if(!confirm("¿Retirar "+(q.data.full_name||q.data.employee_code||"este funcionario")+" do app? O acesso será desativado e os registos históricos preservados."))return;
 const r=await sb.from("employee_profiles").update({active:false,updated_at:new Date().toISOString()}).eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível retirar o funcionário: "+r.error.message);return}
 if(q.data.profile_id){const p=await sb.from("profiles").update({active:false,updated_at:new Date().toISOString()}).eq("id",q.data.profile_id).eq("company_id",currentProfile.company_id);if(p.error){toast("Ficha desativada, mas não foi possível desativar o acesso: "+p.error.message);await renderEmployees();return}}
 toast("Funcionário retirado e acesso desativado. Histórico preservado.");await renderEmployees();
}
async function deleteService(id){
 if(!canManage()||!id)return;
 const svc=await sb.from("services").select("id,code,service_type,status").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(svc.error||!svc.data){toast("Servicio no encontrado.");return}
 const x=svc.data;
 const confirmed=confirm("¿Eliminar este servicio de PRUEBA?\\n\\n"+x.code+" · "+serviceTypeLabel(x.service_type)+"\\n\\nSe eliminarán sus registros operativos, financieros, eventos, fotos y notificaciones asociadas. Esta acción no se puede deshacer.\\n\\nUse esta opción solo para servicios de prueba.");
 if(!confirmed)return;
 const invoiceQ=await sb.from("invoices").select("id").eq("service_id",id).eq("company_id",currentProfile.company_id);
 if(invoiceQ.error){toast("No se pudo comprobar la facturación: "+invoiceQ.error.message);return}
 if((invoiceQ.data||[]).length){toast("Este servicio tiene una factura asociada. Elimínela primero para no alterar la contabilidad.");return}
 const r=await sb.rpc("delete_test_service",{p_service_id:id});
 if(r.error){toast("No se pudo eliminar el servicio: "+r.error.message);return}
 const paths=Array.isArray(r.data?.storage_paths)?r.data.storage_paths.filter(Boolean):[];
 if(paths.length){
   const del=await sb.storage.from("service-media").remove(paths);
   if(del.error){toast("Servicio eliminado, pero algunas fotos no pudieron borrarse del almacenamiento.");}
 }
 toast("✓ Servicio de prueba eliminado. No queda contabilizado.");
 await renderServicesMaster();
}

function newClient(){
 openModal("Nuevo cliente",'<form onsubmit="saveClient(event)"><div class="demo-flag">MODO DEMOSTRACIÓN · CLIENTE FICTICIO</div><div style="display:flex;gap:15px;align-items:center;margin-bottom:12px"><div id="cPhotoPreview">'+photoBox("","Cliente",false)+'</div><div class="field" style="flex:1;margin-top:0"><label>Foto de perfil</label><input id="cPhoto" type="file" accept="image/*" onchange="photoPreview(\'cPhoto\',\'cPhotoPreview\',\'Cliente\')"><small class="muted">JPG/PNG · se redimensiona para la prueba</small></div></div><div class="two"><div class="field"><label>Nombre</label><input id="cName" required></div><div class="field"><label>Email</label><input id="cEmail" type="email"></div></div><div class="field"><label>Teléfono</label><input id="cPhone"></div><div class="field"><label>Notas</label><textarea id="cNotes"></textarea></div><div class="panel" style="margin:14px 0"><div class="panel-head"><div><h3>Acceso a ROMANO PARTNERS</h3><div class="muted">Envíe una invitación para que el cliente cree su propia contraseña.</div></div></div><label><input id="cSendInvite" type="checkbox" checked> Enviar invitación por e-mail al crear</label></div><button class="primary">Guardar cliente</button></form>')
}
async function saveClient(e){
 e.preventDefault();
 const name=$("cName").value.trim(),email=$("cEmail").value.trim(),phone=$("cPhone").value.trim(),notes=$("cNotes").value.trim(),photo=await readDemoPhoto("cPhoto");
 if(demoMode){
  const next=Math.max(0,...DEMO_CLIENTS.map(x=>Number(String(x.id).replace("demo-c",""))||0))+1,id="demo-c"+next;
  if(photo)demoSavePhoto(id,photo);
  DEMO_CLIENTS.push({id,client_code:"DEMO-CLI-"+String(next).padStart(6,"0"),name,email,phone,notes,created_at:new Date().toISOString()});
  closeModal();toast("Cliente ficticio creado · DEMO-C"+next);renderClients();return
 }
 const r=await sb.from("clients").insert({company_id:currentProfile.company_id,name,email:email||null,phone:phone||null,notes:notes||null}).select("id").single();
 if(r.error){toast(r.error.message);return}
 const clientId=r.data.id;
 if($("cSendInvite")?.checked===true){
   if(!email) toast("Cliente creado, pero falta el e-mail para enviar la invitación.");
   else{
     const inv=await sb.functions.invoke("romano-create-access",{body:{entity_type:"client",entity_id:clientId,email,full_name:name,role:"client",redirect_to:ROMANO_AUTH_REDIRECT}});
     if(inv.error||inv.data?.error) toast("Cliente criado. La invitación no fue enviada: "+(inv.data?.error||inv.error?.message||"erro desconhecido"));
     else toast("Cliente creado e invitación de acceso enviada.");
   }
 }else toast("Cliente creado");
 closeModal();renderClients()
}
async function editClient(id){
 let x;
 if(demoMode){x=demoFindClient(id);if(!x){toast("Cliente demo no encontrado");return}}
 else {const q=await sb.from("clients").select("*").eq("id",id).single();if(q.error){toast(q.error.message);return}x=q.data}
 openClientEditModal(x);
}
async function openClientEditModal(x){
 const photo=demoMode?demoPhotoData(x.id):x.photo_url||"";
 let ps=[];
 if(demoMode) ps=DEMO_PROPERTIES.filter(p=>p.client_id===x.id);
 else {const q=await sb.from("properties").select("id,name,code,property_type,city,address,postal_code,country,status,photo_url,beds_single,beds_double,latitude,longitude").eq("client_id",x.id).order("created_at",{ascending:false});ps=q.data||[]}
 const props=ps.length?ps.map(p=>clientPropertyInlineHtml(p,x,demoMode?"demo":"real")).join(""):'<div class="empty">No hay apartamentos asociados a este cliente.</div>';
 openModal("Editar cliente",'<div id="ecClientEditForm"><div style="display:flex;gap:15px;align-items:center;margin-bottom:12px"><div id="ecPhotoPreview">'+photoBox(photo,x.name,false)+'</div><div class="field" style="flex:1;margin-top:0"><label>Foto de perfil</label><input id="ecPhoto" type="file" accept="image/*" onchange="photoPreview(\'ecPhoto\',\'ecPhotoPreview\',\''+esc(x.name||"Cliente")+'\')"><small class="muted">Seleccione una nueva foto para reemplazarla</small></div></div><div class="two"><div class="field"><label>Nombre</label><input id="ecName" value="'+esc(x.name||"")+'" required></div><div class="field"><label>Email</label><input id="ecEmail" type="email" value="'+esc(x.email||"")+'"></div></div><div class="field"><label>Teléfono</label><input id="ecPhone" value="'+esc(x.phone||"")+'"></div><div class="field"><label>Notas</label><textarea id="ecNotes">'+esc(x.notes||"")+'</textarea></div><div class="panel" style="margin:15px 0"><div class="panel-head" style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap"><div><h3>Descuento exclusivo (%)</h3><div class="muted">Solo se aplica a este cliente.</div><span id="ecDiscountStatus" class="pill">'+(x.discounts_enabled===false?'Desativados':'Ativados')+'</span></div><input type="hidden" id="ecDiscountsEnabled" value="'+(x.discounts_enabled===false?'false':'true')+'"></div><div style="display:flex;justify-content:flex-start;margin:10px 0 14px"><button type="button" id="ecDiscountToggle" class="btn gold" style="display:inline-flex!important;visibility:visible!important;opacity:1!important;position:relative;z-index:5;min-height:44px;padding:12px 20px;font-weight:700;border:1px solid #c99a48;border-radius:12px;background:#f8edda;color:#3d2c16" onclick="toggleClientDiscounts(\''+esc(x.id)+'\')">'+(x.discounts_enabled===false?'Ativar descontos':'Desativar descontos')+'</button></div><div class="two"><div class="field"><label>Descuento en limpieza (%)</label><input id="ecCleaningDiscount" type="number" min="0" max="100" step="0.01" onchange="saveClientDiscountSettings(\''+esc(x.id)+'\')" value="'+Number(x.cleaning_discount_percent||0)+'"></div><div class="field"><label>Descuento en packs de ropa (%)</label><input id="ecLaundryDiscount" type="number" min="0" max="100" step="0.01" onchange="saveClientDiscountSettings(\''+esc(x.id)+'\')" value="'+Number(x.laundry_discount_percent||0)+'"></div></div></div><div class="panel" style="margin:15px 0"><div class="panel-head"><div><h3>Propiedades / Apartamentos</h3><div class="muted">'+ps.length+' apartamento(s) asociados</div></div><button type="button" class="btn gold" onclick="newClientProperty(\''+esc(x.id)+'\')">+ Nuevo inmueble</button></div>'+props+'<div class="panel" style="margin:15px 0"><div class="panel-head"><div><h3>Acceso a ROMANO PARTNERS</h3><div class="muted">Envíe o reenvíe la invitación de acceso al cliente.</div></div></div><button type="button" class="btn gold" onclick="sendClientAccessInvite(\''+esc(x.id)+'\')">✉ Enviar invitación de acceso</button></div></div><button type="button" class="primary" onclick="saveClientEdit(event,\''+esc(x.id)+'\')">Guardar cambios</button></div>');
}
const ROMANO_AUTH_REDIRECT="https://romano-partners-new.pages.dev";
const ROMANO_RECOVERY_PATH="/reset-password";
async function sendExistingAccessRecovery(email){
 const e=String(email||"").trim().toLowerCase();
 if(!e)return{error:new Error("Falta el e-mail.")};
 const rr=await sb.auth.resetPasswordForEmail(e,{redirectTo:ROMANO_AUTH_REDIRECT+ROMANO_RECOVERY_PATH+"?recovery=1"});
 return rr;
}
async function sendClientAccessInvite(id){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("clients").select("name,email").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error||!q.data){toast(q.error?.message||"Cliente no encontrado.");return}
 if(!q.data.email){toast("Este cliente no tiene e-mail registrado.");return}
 const inv=await sb.functions.invoke("romano-create-access",{body:{entity_type:"client",entity_id:id,email:q.data.email,full_name:q.data.name,role:"client",redirect_to:ROMANO_AUTH_REDIRECT}});
 if(inv.error||inv.data?.error){toast("No se pudo enviar la invitación: "+(inv.data?.error||inv.error?.message||"error desconocido"));return}
 if(inv.data?.existing){
   const recovery=await sendExistingAccessRecovery(q.data.email);
   if(recovery.error){toast("El usuario ya existe, pero no se pudo enviar el correo de acceso: "+recovery.error.message);return}
   toast("Correo de acceso enviado a "+q.data.email);return;
 }
 toast("Invitación de acceso enviada a "+q.data.email);
}
async function toggleClientDiscounts(id){const input=$("ecDiscountsEnabled");if(!input)return;const enabled=input.value!=="true";input.value=enabled?"true":"false";const btn=$("ecDiscountToggle"),status=$("ecDiscountStatus");if(btn){btn.textContent=enabled?"Desativar descontos":"Ativar descontos";btn.classList.toggle("gold",enabled)}if(status)status.textContent=enabled?"Ativados":"Desativados";await saveClientDiscountSettings(id) }
async function saveClientDiscountSettings(id){const cleaningDiscount=Number($("ecCleaningDiscount")?.value||0),laundryDiscount=Number($("ecLaundryDiscount")?.value||0),discountsEnabled=$("ecDiscountsEnabled")?.value!=="false";if(!Number.isFinite(cleaningDiscount)||cleaningDiscount<0||cleaningDiscount>100||!Number.isFinite(laundryDiscount)||laundryDiscount<0||laundryDiscount>100){toast("Os descontos devem estar entre 0 e 100%.");return false}if(demoMode){const x=demoFindClient(id);if(!x){toast("Cliente não encontrado.");return false}Object.assign(x,{cleaning_discount_percent:cleaningDiscount,laundry_discount_percent:laundryDiscount,discounts_enabled:discountsEnabled});toast("Descontos guardados.");return true}const r=await sb.from("clients").update({cleaning_discount_percent:cleaningDiscount,laundry_discount_percent:laundryDiscount,discounts_enabled:discountsEnabled}).eq("id",id).eq("company_id",currentProfile.company_id);if(r.error){toast("Não foi possível guardar os descontos: "+r.error.message);return false}toast("Descontos guardados.");return true}
async function saveClientEdit(e,id){
 e.preventDefault();
 const name=$("ecName").value.trim(),email=$("ecEmail").value.trim(),phone=$("ecPhone").value.trim(),notes=$("ecNotes").value.trim(),cleaningDiscount=Number($("ecCleaningDiscount")?.value||0),laundryDiscount=Number($("ecLaundryDiscount")?.value||0),discountsEnabled=$("ecDiscountsEnabled")?.value!=="false";if(!Number.isFinite(cleaningDiscount)||cleaningDiscount<0||cleaningDiscount>100||!Number.isFinite(laundryDiscount)||laundryDiscount<0||laundryDiscount>100){toast("Los descuentos deben estar entre 0 y 100%.");return}
 if(demoMode){
  const x=demoFindClient(id); if(!x){toast("Cliente demo no encontrado");return}
  Object.assign(x,{name,email,phone,notes,cleaning_discount_percent:cleaningDiscount,laundry_discount_percent:laundryDiscount,discounts_enabled:discountsEnabled});
  closeModal(); toast("Cliente ficticio actualizado"); renderClients(); return;
 }
 const r=await sb.from("clients").update({name,email:email||null,phone:phone||null,notes:notes||null,cleaning_discount_percent:cleaningDiscount,laundry_discount_percent:laundryDiscount,discounts_enabled:discountsEnabled}).eq("id",id);
 if(r.error){toast(r.error.message);return}
 closeModal(); toast("Cliente actualizado"); renderClients();
}
async function geocodePropertyAddress(prefix){
 const get=(...ids)=>{for(const id of ids){const el=$(id);if(el)return el}return null};
 const a=get(prefix+"Address",prefix+"address"),city=get(prefix+"City",prefix+"city"),postal=get(prefix+"Postal",prefix+"postal"),country=get(prefix+"Country",prefix+"country"),lat=get(prefix+"Lat",prefix+"lat"),lon=get(prefix+"Lon",prefix+"lon"),status=get(prefix+"GpsStatus",prefix+"GpsStatus");
 const address=String(a?.value||"").trim(),postalCode=String(postal?.value||"").trim(),cityName=String(city?.value||"").trim(),countryName=String(country?.value||"España").trim();
 if(!postalCode){if(status)status.textContent="Introduza o código postal para procurar a localização do imóvel.";if(postal)postal.focus();return false}
 if(status)status.textContent="A procurar a localização pelo código postal…";
 try{
  const params=new URLSearchParams({format:"jsonv2",addressdetails:"1",limit:"5",postalcode:postalCode,country:countryName});
  if(cityName)params.set("city",cityName);
  const res=await fetch("https://nominatim.openstreetmap.org/search?"+params.toString(),{headers:{"Accept":"application/json","Accept-Language":"es"}});
  if(!res.ok)throw new Error("geocode");
  let rows=await res.json();
  if(!rows?.length){
   const q=[postalCode,cityName,countryName].filter(Boolean).join(", ");
   const fallback=await fetch("https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=5&q="+encodeURIComponent(q),{headers:{"Accept":"application/json","Accept-Language":"es"}});
   if(fallback.ok)rows=await fallback.json();
  }
  const hit=(rows||[]).find(x=>x.lat&&x.lon);
  if(!hit){if(status)status.textContent="Não encontrámos esse código postal. Confirme o código postal, a cidade e o país.";return false}
  const parts=hit.address||{};
  const foundCity=parts.city||parts.town||parts.village||parts.municipality||parts.county||parts.state||"";
  const street=[parts.road,parts.house_number].filter(Boolean).join(", ");
  if(a&&!address){const area=parts.suburb||parts.neighbourhood||parts.residential||parts.quarter||parts.road||hit.name||hit.display_name||"";a.value=street||area;}
  if(city&&foundCity)city.value=foundCity;
  if(lat)lat.value=Number(hit.lat).toFixed(7);
  if(lon)lon.value=Number(hit.lon).toFixed(7);
  if(status)status.textContent=(street?"Rua/localização encontrada. ":"Zona do código postal encontrada. ")+"O código postal pode abranger várias ruas; confirme o endereço exato antes de guardar.";
  return true;
 }catch(e){if(status)status.textContent="Não foi possível procurar agora. Verifique a ligação e tente novamente.";return false}
}
async function capturePropertyGPS(prefix){
 const latEl=$(prefix+"Lat"),lonEl=$(prefix+"Lon"),statusEl=$(prefix+"GpsStatus");
 if(!navigator.geolocation){toast("Este dispositivo no permite obtener GPS.");return}
 if(statusEl)statusEl.textContent="Obteniendo ubicación…";
 navigator.geolocation.getCurrentPosition(pos=>{if(latEl)latEl.value=Number(pos.coords.latitude).toFixed(7);if(lonEl)lonEl.value=Number(pos.coords.longitude).toFixed(7);if(statusEl)statusEl.textContent="GPS capturado · precisión aproximada "+Math.round(pos.coords.accuracy)+" m";toast("GPS de la propiedad capturado")},err=>{if(statusEl)statusEl.textContent="No se pudo obtener el GPS: "+err.message;toast("No se pudo obtener el GPS.")},{enableHighAccuracy:true,timeout:15000,maximumAge:0});
}
function propertyGpsLink(lat,lon,label="Abrir GPS"){if(lat==null||lon==null||lat===""||lon==="")return "";const url="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(lat+","+lon);return '<a class="btn" href="'+url+'" target="_blank" rel="noopener">📍 '+esc(label)+'</a>'}

async function renderPropertyProximity(radiusKm){
 if(radiusKm!==undefined)window.__romanoProximityRadius=Number(radiusKm)||1;
 const radius=Number(window.__romanoProximityRadius||1);
 const box=$("content");
 box.innerHTML='<div class="panel"><div class="panel-head"><div><h3>📍 Apartamentos próximos</h3><div class="muted">Agrupamento por distância real entre as coordenadas GPS guardadas nas propriedades.</div></div><div class="actions"><button class="btn" onclick="openPage(\'properties\')">← Voltar às propriedades</button></div></div><div class="actions" style="align-items:center;margin:12px 0 16px"><label for="proximityRadius" class="muted">Considerar próximos até:</label><select id="proximityRadius" class="btn" style="min-width:130px" onchange="renderPropertyProximity(this.value)"><option value="0.5" '+(radius===0.5?'selected':'')+'>500 metros</option><option value="1" '+(radius===1?'selected':'')+'>1 km</option><option value="2" '+(radius===2?'selected':'')+'>2 km</option><option value="5" '+(radius===5?'selected':'')+'>5 km</option></select><span class="pill">Distância em linha reta</span></div><div id="proximitySummary" class="muted">A carregar propriedades…</div><div id="proximityMap" class="master-map" style="height:380px;min-height:300px;margin:14px 0;border-radius:16px;overflow:hidden"></div><div id="proximityGroups"></div></div>';
 let result;
 if(demoMode)result={data:DEMO_PROPERTIES||[],error:null};
 else result=await sb.from("properties").select("id,code,name,property_type,address,city,country,latitude,longitude,client_id").eq("company_id",currentProfile.company_id).order("name");
 if(result.error){$("proximitySummary").innerHTML='<div class="msg">'+esc(result.error.message)+'</div>';return}
 const all=result.data||[];
 const located=all.filter(p=>Number.isFinite(Number(p.latitude))&&Number.isFinite(Number(p.longitude))&&p.latitude!==null&&p.longitude!==null&&Math.abs(Number(p.latitude))<=90&&Math.abs(Number(p.longitude))<=180).map(p=>({...p,latitude:Number(p.latitude),longitude:Number(p.longitude)}));
 const missing=all.length-located.length;
 const rad=v=>v*Math.PI/180;
 const distance=(a,b)=>{const R=6371,lat1=rad(a.latitude),lat2=rad(b.latitude),dLat=lat2-lat1,dLon=rad(b.longitude-a.longitude),h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
 const pairs=[];
 for(let i=0;i<located.length;i++)for(let j=i+1;j<located.length;j++){const km=distance(located[i],located[j]);if(km<=radius)pairs.push({a:located[i],b:located[j],km})}
 pairs.sort((a,b)=>a.km-b.km);
 const adjacency=new Map(located.map(p=>[p.id,[]]));
 pairs.forEach(pair=>{adjacency.get(pair.a.id).push({property:pair.b,km:pair.km});adjacency.get(pair.b.id).push({property:pair.a,km:pair.km})});
 const visited=new Set(),groups=[];
 located.forEach(p=>{if(visited.has(p.id)||!adjacency.get(p.id).length)return;const stack=[p],items=[];visited.add(p.id);while(stack.length){const current=stack.pop();items.push(current);(adjacency.get(current.id)||[]).forEach(n=>{if(!visited.has(n.property.id)){visited.add(n.property.id);stack.push(n.property)}})}groups.push(items)});
 groups.sort((a,b)=>b.length-a.length);
 $("proximitySummary").innerHTML='<b>'+all.length+'</b> propriedades · <b>'+located.length+'</b> com GPS · <b>'+groups.length+'</b> grupos próximos · raio de <b>'+((radius*1000).toLocaleString("es-ES"))+' m</b>'+(missing?' · <span style="color:#9a6a25">'+missing+' sem coordenadas GPS</span>':'');
 let html='';
 if(!groups.length)html='<div class="empty">Não foram encontrados apartamentos dentro de '+(radius*1000)+' metros. Aumente o raio ou confirme as coordenadas GPS das propriedades.</div>';
 else html=groups.map((items,index)=>{const names=items.map(p=>p.name||p.code||"Apartamento").join(" · ");const rows=items.map(p=>{const near=(adjacency.get(p.id)||[]).slice().sort((a,b)=>a.km-b.km)[0];return '<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #eee7dc"><span><b>'+esc(p.name||p.code||"Apartamento")+'</b><small class="muted" style="display:block">'+esc([p.code,p.address,p.city].filter(Boolean).join(" · ")||"Sem endereço")+'</small></span><span class="pill">'+(near?(near.km<1?Math.round(near.km*1000)+' m':near.km.toFixed(2)+' km')+' do mais próximo':'—')+'</span></div>'}).join("");return '<section class="panel" style="margin:12px 0"><div class="panel-head"><div><h3>Grupo '+(index+1)+' · '+items.length+' apartamentos</h3><div class="muted">'+esc(names)+'</div></div><span class="pill">'+items.length+' imóveis</span></div>'+rows+'</section>'}).join("");
 if(missing)html+='<div class="notice" style="margin-top:12px">Para incluir os apartamentos sem GPS, abra cada propriedade, confirme o código postal e a cidade para procurar a localização, ou use “Usar GPS actual” quando estiver no local. Confirme sempre o ponto antes de guardar.</div>';
 $("proximityGroups").innerHTML=html;
 if(window.L&&$("proximityMap")){
  const center=located.length?[located.reduce((n,p)=>n+p.latitude,0)/located.length,located.reduce((n,p)=>n+p.longitude,0)/located.length]:[40.4168,-3.7038];
  const map=L.map("proximityMap").setView(center,located.length?12:6);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);
  located.forEach(p=>{const near=(adjacency.get(p.id)||[]).slice().sort((a,b)=>a.km-b.km)[0];const label=(p.name||p.code||"Apartamento");const detail=[p.address,p.city,p.country].filter(Boolean).join(", ");L.marker([p.latitude,p.longitude]).addTo(map).bindPopup("<b>"+esc(label)+"</b><br>"+esc(detail||"Sem endereço")+(near?"<br>Mais próximo: "+esc(near.property.name||near.property.code||"Apartamento")+" · "+(near.km<1?Math.round(near.km*1000)+" m":near.km.toFixed(2)+" km"):"<br>Sem vizinho dentro do raio"))});
  if(located.length>1)map.fitBounds(L.latLngBounds(located.map(p=>[p.latitude,p.longitude])).pad(0.15));
  setTimeout(()=>map.invalidateSize(),120);
 }else $("proximityMap").innerHTML='<div class="empty">O mapa não está disponível neste momento. A lista de proximidade continua disponível abaixo.</div>';
}
async function renderProperties(){
 const r=demoMode?{data:DEMO_PROPERTIES,error:null}:{data:null,error:null};
 let clients=[];
 if(!demoMode){
  const [pq,cq]=await Promise.all([
   sb.from("properties").select("id,code,name,property_type,address,city,country,client_id,status,photo_url").order("created_at",{ascending:false}),
   sb.from("clients").select("id,name,client_code").order("name")
  ]);
  r.data=pq.data;r.error=pq.error;clients=cq.data||[];
  if(!r.error&&r.data?.length){const photoRows=r.data.filter(x=>x.photo_url);if(photoRows.length){const signed=await sb.storage.from("property-media").createSignedUrls(photoRows.map(x=>x.photo_url),900);if(!signed.error){const urls=Object.fromEntries((signed.data||[]).map(u=>[u.path,u.signedUrl]));photoRows.forEach(x=>{x._photoUrl=urls[x.photo_url]||""})}}}
 }else clients=DEMO_CLIENTS;
 const clientName=id=>clients.find(c=>c.id===id)?.name||"Cliente no asignado";
 const row=x=>'<tr><td>'+photoBox(demoMode?demoPropertyPhotoData(x.id):x._photoUrl||"",x.name,true)+'</td><td>'+esc(x.code||"—")+'</td><td>'+esc(x.name)+'</td><td>'+esc(x.property_type||"—")+'</td><td>'+esc([x.city,x.country].filter(Boolean).join(", ")||x.address||"—")+'</td><td>'+esc(x.status||"Activo")+'</td><td><div class="actions"><button class="btn" onclick="viewProperty(\''+x.id+'\')">Ver</button><button class="btn" onclick="editProperty(\''+x.id+'\')">Editar</button><button class="btn" onclick="deleteProperty(\''+x.id+'\')">Eliminar</button></div></td></tr>';
 const groups=clients.map(c=>({client:c,items:(r.data||[]).filter(p=>p.client_id===c.id)})).filter(g=>g.items.length);
 const unassigned=(r.data||[]).filter(p=>!p.client_id||!clients.some(c=>c.id===p.client_id));
 let h='<div class="panel"><div class="panel-head"><div><h3>Propiedades por cliente</h3><div class="muted">Cada inmueble aparece dentro del cliente al que pertenece.</div></div><div class="actions"><button class="btn" onclick="reloadCurrentPage()">Actualizar</button><button class="btn" onclick="renderPropertyProximity()">📍 Apartamentos próximos</button><button class="btn gold" onclick="newProperty()">+ Nueva propiedad</button></div></div>';
 if(r.error)h+='<div class="msg">'+esc(r.error.message)+'</div>';
 else if(!(r.data||[]).length)h+='<div class="empty">No hay propiedades.</div>';
 else{
  h+=groups.map(g=>'<details class="panel" style="margin:14px 0;border:1px solid var(--line)"><summary style="cursor:pointer;padding:14px;font-weight:700;display:flex;justify-content:space-between;gap:12px"><span>📁 '+esc(g.client.name)+' · '+esc(g.client.client_code||"")+'</span><span class="muted">'+g.items.length+' inmueble(s)　⌄</span></summary><div style="padding:0 14px 14px;overflow-x:auto"><table class="table"><thead><tr><th>Foto</th><th>Código</th><th>Propiedad</th><th>Tipología</th><th>Ubicación</th><th>Estado</th><th></th></tr></thead><tbody>'+g.items.map(row).join("")+'</tbody></table></div></details>').join("");
  if(unassigned.length)h+='<section class="panel" style="margin:14px 0;border:1px solid var(--line)"><div class="panel-head"><div><h3>Sin cliente asignado</h3><div class="muted">Estas propiedades necesitan ser vinculadas al cliente correcto.</div></div></div><div style="overflow-x:auto"><table class="table"><thead><tr><th>Foto</th><th>Código</th><th>Propiedad</th><th>Tipología</th><th>Ubicación</th><th>Estado</th><th></th></tr></thead><tbody>'+unassigned.map(row).join("")+'</tbody></table></div></section>';
 }
 $("content").innerHTML=h+"</div>";
}
async function newProperty(){let own=[];if(demoMode)own=DEMO_CLIENTS;else if(role()==="client"){const q=await sb.from("clients").select("id,name").eq("profile_id",currentUser.id).single();if(q.error||!q.data){toast(q.error?.message||"No se encontró el cliente asociado.");return}own=[q.data]}else own=(await sb.from("clients").select("id,name").order("name")).data||[];openModal("Nueva propiedad",'<form onsubmit="saveProperty(event)"><div class="demo-flag">'+(demoMode?'MODO DEMOSTRACIÓN · PROPIEDAD FICTICIA':'PROPIEDAD REAL')+'</div><div style="display:flex;gap:15px;align-items:center;margin-bottom:12px"><div id="pPhotoPreview">'+photoBox("","Propiedad",false)+'</div><div class="field" style="flex:1;margin-top:0"><label>Foto de la propiedad</label><input id="pPhoto" type="file" accept="image/*" onchange="photoPreview(\'pPhoto\',\'pPhotoPreview\',\'Propiedad\')"><small class="muted">JPG/PNG · foto principal</small></div></div><div class="two"><div class="field"><label>Nombre</label><input id="pName" required></div><div class="field"><label>Código</label><input value="Se genera automáticamente" disabled></div></div><div class="two"><div class="field"><label>Tipología y baños</label><select id="pType"><option value="T1|1" selected>T1 · 1 baño</option><option value="T1|2" >T1 · 2 baños</option><option value="T1|3" >T1 · 3 baños</option><option value="T1|4" >T1 · 4 baños</option><option value="T1|5" >T1 · 5 baños</option><option value="T2|1" >T2 · 1 baño</option><option value="T2|2" >T2 · 2 baños</option><option value="T2|3" >T2 · 3 baños</option><option value="T2|4" >T2 · 4 baños</option><option value="T2|5" >T2 · 5 baños</option><option value="T3|1" >T3 · 1 baño</option><option value="T3|2" >T3 · 2 baños</option><option value="T3|3" >T3 · 3 baños</option><option value="T3|4" >T3 · 4 baños</option><option value="T3|5" >T3 · 5 baños</option><option value="T4|1" >T4 · 1 baño</option><option value="T4|2" >T4 · 2 baños</option><option value="T4|3" >T4 · 3 baños</option><option value="T4|4" >T4 · 4 baños</option><option value="T4|5" >T4 · 5 baños</option><option value="T5|1" >T5 · 1 baño</option><option value="T5|2" >T5 · 2 baños</option><option value="T5|3" >T5 · 3 baños</option><option value="T5|4" >T5 · 4 baños</option><option value="T5|5" >T5 · 5 baños</option></select><small class="muted">Tipo de inmueble y baños en una sola selección.</small></div><div class="field"><label>Cliente</label><select id="pClient" required>'+own.map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Camas individuales</label><input id="pBedsSingle" type="number" min="0" step="1" value="0"></div><div class="field"><label>Camas dobles / King</label><input id="pBedsDouble" type="number" min="0" step="1" value="0"></div></div><div class="notice">La composición de camas queda guardada en la propiedad y se cargará automáticamente al crear el próximo servicio.</div><div class="field"><label>Dirección completa</label><input id="pAddress" placeholder="Calle, número, piso y puerta" onblur="geocodePropertyAddress(&quot;p&quot;)"></div><div class="two"><div class="field"><label>Código postal</label><input id="pPostal" inputmode="numeric" autocomplete="postal-code" placeholder="Ej. 28001" required onblur="geocodePropertyAddress(&quot;p&quot;)"></div><div class="field"><label>Ciudad</label><input id="pCity" autocomplete="address-level2" onblur="geocodePropertyAddress(&quot;p&quot;)"></div></div><div class="field"><label>País</label><input id="pCountry" value="España" autocomplete="country-name" onblur="geocodePropertyAddress(&quot;p&quot;)"></div><div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Chaves e acessos / Llaves y accesos / Keys and access</h3></div><div class="field"><label>Depósito da chave / Depósito de la llave</label><input id="pKeyLocation" placeholder="Nome do local / Nombre del lugar"></div><div class="field"><label>Direção depósito da chave / Dirección del depósito de llaves</label><input id="pKeyDepositAddress" placeholder="Morada completa / Dirección completa"></div><div class="two"><div class="field"><label>Código depósito / Código del depósito</label><input id="pKeyDepositCode" inputmode="numeric" placeholder="Números"></div><div class="field"><label>Código da porta exterior / Código de la puerta exterior</label><input id="pExteriorDoorCode" inputmode="numeric" placeholder="Números"></div></div><div class="field"><label>Entrega das chaves / Entrega de llaves</label><textarea id="pEntryInstructions" placeholder="Escreva as instruções para ficar guardado no imóvel / Escriba las instrucciones para guardarlas en el inmueble"></textarea></div></div><div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Ubicación GPS</h3><button type="button" class="btn" onclick="geocodePropertyAddress(&quot;p&quot;)">📍 Localizar por código postal</button><button type="button" class="btn gold" onclick="capturePropertyGPS(&quot;p&quot;)">Usar GPS actual</button></div><div class="two"><div class="field"><label>Latitud</label><input id="pLat" type="number" step="any" readonly></div><div class="field"><label>Longitud</label><input id="pLon" type="number" step="any" readonly></div></div><div id="pGpsStatus" class="muted">Aún no hay GPS capturado.</div></div><button class="primary">Guardar propiedad</button></form>')}
async function saveProperty(e){e.preventDefault();const typologyParts=String($("pType").value||"T1|1").split("|");const data={name:$("pName").value.trim(),property_type:typologyParts[0]||"T1",bathrooms:Math.max(1,Number(typologyParts[1]||1)),key_location:$("pKeyLocation").value.trim(),key_deposit_address:$("pKeyDepositAddress").value.trim(),key_deposit_code:$("pKeyDepositCode").value.trim(),exterior_door_code:$("pExteriorDoorCode").value.trim(),entry_instructions:$("pEntryInstructions").value.trim(),beds_single:Math.max(0,Number($("pBedsSingle").value||0)),beds_double:Math.max(0,Number($("pBedsDouble").value||0)),address:$("pAddress").value.trim(),postal_code:$("pPostal").value.trim(),city:$("pCity").value.trim(),country:$("pCountry").value.trim(),latitude:$("pLat").value?Number($("pLat").value):null,longitude:$("pLon").value?Number($("pLon").value):null,client_id:$("pClient").value},photo=await readDemoPhoto("pPhoto");if(demoMode){const next=Math.max(0,...DEMO_PROPERTIES.map(x=>Number(String(x.id).replace("demo-p",""))||0))+1,id="demo-p"+next;if(photo)demoSavePropertyPhoto(id,photo);DEMO_PROPERTIES.push({id,code:"DEMO-APT-"+String(next).padStart(6,"0"),status:"Activo",...data});closeModal();toast("Propiedad ficticia creada · DEMO-P"+next);renderProperties();return}const realData=Object.assign({},data);const r=await sb.from("properties").insert({company_id:currentProfile.company_id,...realData}).select("id").single();if(r.error){toast(r.error.message);return}if(photo&&r.data?.id){const up=await uploadPropertyPhoto(photo,r.data.id);if(up.error){toast(up.error.message);return}}closeModal();toast("Propiedad creada");renderProperties()}
async function editProperty(id){if(demoMode){const x=demoFindProperty(id);if(!x){toast("Propiedad demo no encontrada");return}openPropertyEditModal(x);return}const r=await sb.from("properties").select("*").eq("id",id).single();if(r.error){toast(r.error.message);return}openPropertyEditModal(r.data)}
async function openPropertyEditModal(x){
 let clients=[];
 if(demoMode) clients=DEMO_CLIENTS;
 else if(role()==="client"){const q=await sb.from("clients").select("id,name").eq("id",x.client_id).single();if(q.data)clients=[q.data]}
 else clients=(await sb.from("clients").select("id,name").order("name")).data||[];
 const photo=demoMode?demoPropertyPhotoData(x.id):x.photo_url||"";
 const clientOptions=clients.map(q=>"<option value=\""+q.id+"\" "+(q.id===x.client_id?"selected":"")+">"+esc(q.name)+"</option>").join("");
 const html=`<form onsubmit="savePropertyEdit(event,'${esc(x.id)}')">
 <div style="display:flex;gap:15px;align-items:center;margin-bottom:12px"><div id="epPhotoPreview">${photoBox(photo,x.name,false)}</div><div class="field" style="flex:1;margin-top:0"><label>Foto de la propiedad</label><input id="epPhoto" type="file" accept="image/*" onchange="photoPreview('epPhoto','epPhotoPreview','${esc(x.name||"Propiedad")}')"><small class="muted">Seleccione una nueva foto para reemplazarla</small></div></div>
 <div class="two"><div class="field"><label>Nombre</label><input id="epName" value="${esc(x.name)}" required></div><div class="field"><label>Código</label><input value="${esc(x.code)}" disabled></div></div>
 <div class="two"><div class="field"><label>Tipología y baños</label><select id="epType">${["T1","T2","T3","T4","T5"].flatMap(t=>[1,2,3,4,5].map(b=>{const v=t+"|"+b;return "<option value=\""+v+"\" "+((x.property_type===t&&Number(x.bathrooms||1)===b)?"selected":"")+">"+t+" · "+b+(b===1?" baño":" baños")+"</option>"})).join("")}</select></div><div class="field"><label>Cliente</label><select id="epClient" required>${clientOptions}</select></div></div>
 <div class="two"><div class="field"><label>Camas individuales</label><input id="epBedsSingle" type="number" min="0" step="1" value="${Number(x.beds_single||0)}"></div><div class="field"><label>Camas dobles / King</label><input id="epBedsDouble" type="number" min="0" step="1" value="${Number(x.beds_double||0)}"></div></div>
 <div class="notice">La composición de camas queda guardada en la propiedad y se cargará automáticamente al crear el próximo servicio.</div>
 <div class="field"><label>Dirección</label><input id="epAddress" value="${esc(x.address||"")}"></div>
 <div class="two"><div class="field"><label>Código postal *</label><input id="epPostal" inputmode="numeric" autocomplete="postal-code" value="${esc(x.postal_code||"")}" placeholder="Ej. 28001" required onblur="geocodePropertyAddress(&quot;ep&quot;)"></div><div class="field"><label>Ciudad</label><input id="epCity" value="${esc(x.city||"")}"></div></div>
 <div class="field"><label>País</label><input id="epCountry" value="${esc(x.country||"España")}"></div>
 <div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Chaves e acessos / Llaves y accesos / Keys and access</h3></div><div class="field"><label>Depósito da chave / Depósito de la llave</label><input id="epKeyLocation" value="${esc(x.key_location||"")}" placeholder="Nome do local / Nombre del lugar"></div><div class="field"><label>Direção depósito da chave / Dirección del depósito de llaves</label><input id="epKeyDepositAddress" value="${esc(x.key_deposit_address||"")}" placeholder="Morada completa / Dirección completa"></div><div class="two"><div class="field"><label>Código depósito / Código del depósito</label><input id="epKeyDepositCode" inputmode="numeric" value="${esc(x.key_deposit_code||"")}" placeholder="Números"></div><div class="field"><label>Código da porta exterior / Código de la puerta exterior</label><input id="epExteriorDoorCode" inputmode="numeric" value="${esc(x.exterior_door_code||"")}" placeholder="Números"></div></div><div class="field"><label>Entrega das chaves / Entrega de llaves</label><textarea id="epEntryInstructions" placeholder="Escreva as instruções para ficar guardado no imóvel / Escriba las instrucciones para guardarlas en el inmueble">${esc(x.entry_instructions||"")}</textarea></div></div>
 <div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Ubicación GPS</h3><button type="button" class="btn gold" onclick="geocodePropertyAddress(&quot;ep&quot;)">📍 Actualizar GPS</button></div><div class="two"><div class="field"><label>Latitud</label><input id="epLat" type="number" step="any" value="${x.latitude??""}" readonly></div><div class="field"><label>Longitud</label><input id="epLon" type="number" step="any" value="${x.longitude??""}" readonly></div></div><div id="epGpsStatus" class="muted">${x.latitude!=null&&x.longitude!=null?"GPS guardado.":"Aún no hay GPS guardado."}</div></div>
 <div class="field"><label>Estado</label><select id="epStatus"><option ${x.status==="Activo"?"selected":""}>Activo</option><option ${x.status==="En servicio"?"selected":""}>En servicio</option><option ${x.status==="Mantenimiento"?"selected":""}>Mantenimiento</option><option ${x.status==="Inactivo"?"selected":""}>Inactivo</option></select></div>
 <button class="primary">Guardar cambios</button></form>`;
 openModal("Editar propiedad",html);
}
async function uploadPropertyPhoto(file,propertyId){if(!file)return{error:null};if(!file.type.startsWith("image/"))return{error:{message:"Seleccione una imagen."}};if(file.size>10*1024*1024)return{error:{message:"La foto debe tener máximo 10 MB."}};const safe=(file.name||"property").replace(/[^a-zA-Z0-9._-]+/g,"_");const path=currentProfile.company_id+"/"+propertyId+"/"+crypto.randomUUID()+"-"+safe;const up=await sb.storage.from("property-media").upload(path,file,{upsert:false,contentType:file.type});if(up.error)return up;const u=await sb.from("properties").update({photo_url:path}).eq("id",propertyId);if(u.error){await sb.storage.from("property-media").remove([path]);return u}return{error:null,path}}
async function savePropertyEdit(e,id){e.preventDefault();const photo=$("epPhoto")?.files?.[0]||null,typologyParts=String($("epType").value||"T1|1").split("|"),data={name:$("epName").value.trim(),property_type:typologyParts[0]||"T1",bathrooms:Math.max(1,Number(typologyParts[1]||1)),key_location:$("epKeyLocation").value.trim(),key_deposit_address:$("epKeyDepositAddress").value.trim(),key_deposit_code:$("epKeyDepositCode").value.trim(),exterior_door_code:$("epExteriorDoorCode").value.trim(),entry_instructions:$("epEntryInstructions").value.trim(),beds_single:Math.max(0,Number($("epBedsSingle").value||0)),beds_double:Math.max(0,Number($("epBedsDouble").value||0)),address:$("epAddress").value.trim(),postal_code:$("epPostal").value.trim(),city:$("epCity").value.trim(),country:$("epCountry").value.trim(),latitude:$("epLat").value?Number($("epLat").value):null,longitude:$("epLon").value?Number($("epLon").value):null,client_id:$("epClient").value,status:$("epStatus").value};if(!data.client_id){toast("Seleccione el cliente asociado.");return}if(demoMode){const x=demoFindProperty(id);if(!x){toast("Propiedad demo no encontrada");return}if(photo)demoSavePropertyPhoto(id,await readDemoPhoto("epPhoto"));Object.assign(x,data);closeModal();toast("Propiedad ficticia guardada");renderProperties();return}const realData=Object.assign({},data);const r=await sb.from("properties").update(realData).eq("id",id);if(r.error){toast(r.error.message);return}if(photo){const up=await uploadPropertyPhoto(photo,id);if(up.error){toast(up.error.message);return}}closeModal();toast("Propiedad actualizada");renderProperties()}
async function renderServices(){const r=await sb.from("services").select("id,code,service_type,typology,status,priority,scheduled_at,created_at,assigned_employee_id,assigned_supervisor_id").order("created_at",{ascending:false}).limit(100);let h='<div class="panel"><div class="panel-head"><h3>Servicios</h3><div class="actions"><button class="btn" onclick="reloadCurrentPage()">Actualizar</button><button class="btn gold" onclick="openNewServiceMenu()">+ Nuevo servicio ▾</button></div></div>';h+=r.error?'<div class="msg">'+esc(r.error.message)+'</div>':r.data?.length?'<table class="table"><thead><tr><th>Código</th><th>Servicio</th><th>Tipología</th><th>Prioridad</th><th>Fecha / hora de llegada</th><th>Estado</th><th>Acción</th></tr></thead><tbody>'+r.data.map(x=>'<tr><td>'+esc(x.code)+'</td><td>'+esc(x.service_type)+'</td><td>'+esc(x.typology||"—")+'</td><td>'+esc(x.priority)+serviceUrgencyBadge(x)+'</td><td><span class="status '+esc(x.status)+'">'+esc(statusNames[x.status]||x.status)+'</span></td><td>'+statusAction(x)+(canManage()?' <button class="btn" onclick="deleteService(\''+x.id+'\')">Eliminar</button>':'')+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay servicios.</div>';$("content").innerHTML=h+"</div>"}
function formatMadridDateTime(v){if(!v)return"—";try{return new Intl.DateTimeFormat("es-ES",{timeZone:"Europe/Madrid",day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",hour12:false}).format(new Date(v))}catch{return"—"}}
function statusAction(x){if(!["admin","supervisor","employee"].includes(role()))return"—";const allowed=["employee","maintenance_technician"].includes(role())?["on_the_way","in_progress","paused","supervision_pending"]:["scheduled","on_the_way","in_progress","paused","supervision_pending","supervised","completed","approved","rejected"];return'<select class="btn" onchange="changeStatus(\''+x.id+'\',this.value)"><option value="">Cambiar estado</option>'+allowed.map(s=>'<option value="'+s+'">'+statusNames[s]+'</option>').join("")+'</select>'}
async function changeStatus(id,status){if(!status)return;const r=await sb.from("services").update({status}).eq("id",id);if(r.error)toast(r.error.message);else{toast("Estado actualizado");renderServices()}}
async function newService(){
  // Compatibilidad interna: cualquier llamada antigua queda redirigida
  // al selector oficial de servicios separados.
  return openNewServiceMenu();
}

function clientPropertyInlineHtml(p,client,mode){
 const k="cpi_"+p.id+"_";
 const photo=mode==="demo"?demoPropertyPhotoData(p.id):p.photo_url||"";
 const types=["T1","T2","T3","T4","T5"];
 return '<details class="panel" style="margin:10px 0;padding:0" open><summary style="cursor:pointer;padding:16px;font-weight:700;list-style:none"><span style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span>'+esc(p.name||"Apartamento")+' · '+esc(p.code||"—")+'</span><span class="muted">⌄</span></span></summary><div style="padding:0 16px 16px"><form onsubmit="saveClientPropertyInline(event,\''+esc(p.id)+'\',\''+esc(client.id)+'\',\''+mode+'\')">'+
 '<div style="display:flex;gap:15px;align-items:center;margin-bottom:12px"><div id="'+k+'photoPreview">'+photoBox(photo,p.name,false)+'</div><div class="field" style="flex:1;margin-top:0"><label>Foto de la propiedad</label><input id="'+k+'photo" type="file" accept="image/*" onchange="photoPreview(\''+k+'photo\',\''+k+'photoPreview\',\''+esc(p.name||"Propiedad")+'\')"><small class="muted">Seleccione una nueva foto para reemplazarla</small></div></div>'+
 '<div class="two"><div class="field"><label>Nombre</label><input id="'+k+'name" value="'+esc(p.name||"")+'" required></div><div class="field"><label>Código</label><input id="'+k+'code" value="'+esc(p.code||"")+'" required></div></div>'+
 '<div class="two"><div class="field"><label>Tipología</label><select id="'+k+'type">'+types.map(t=>'<option '+(p.property_type===t?"selected":"")+'>'+t+'</option>').join("")+'</select></div><div class="field"><label>Cliente</label><select id="'+k+'client"><option value="'+esc(client.id)+'" selected>'+esc(client.name)+'</option></select></div></div>'+
 '<div class="two"><div class="field"><label>Camas individuales</label><input id="'+k+'bedsSingle" type="number" min="0" step="1" value="'+Number(p.beds_single||0)+'"></div><div class="field"><label>Camas dobles / King</label><input id="'+k+'bedsDouble" type="number" min="0" step="1" value="'+Number(p.beds_double||0)+'"></div></div>'+
 '<div class="notice">La composición de camas queda guardada en la propiedad y se cargará automáticamente al crear el próximo servicio.</div>'+
 '<div class="field"><label>Dirección</label><input id="'+k+'address" value="'+esc(p.address||"")+'"></div>'+
 '<div class="two"><div class="field"><label>Código postal *</label><input id="'+k+'Postal" inputmode="numeric" autocomplete="postal-code" value="'+esc(p.postal_code||"")+'" placeholder="Ej. 28001" required onblur="geocodePropertyAddress(\''+k+'\')"></div><div class="field"><label>Ciudad</label><input id="'+k+'city" value="'+esc(p.city||"")+'" onblur="geocodePropertyAddress(\''+k+'\')"></div></div><div class="field"><label>País</label><input id="'+k+'country" value="'+esc(p.country||"España")+'" onblur="geocodePropertyAddress(\''+k+'\')"><small class="muted">El GPS se calcula por código postal; no necesita estar físicamente en el inmueble.</small></div>'+'<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Ubicación GPS</h3><button type="button" class="btn" onclick="geocodePropertyAddress(\''+k+'\')">📍 Localizar dirección</button></div><div class="two"><div class="field"><label>Latitud</label><input id="'+k+'Lat" type="number" step="any" value="'+(p.latitude??"")+'" readonly></div><div class="field"><label>Longitud</label><input id="'+k+'Lon" type="number" step="any" value="'+(p.longitude??"")+'" readonly></div></div><div id="'+k+'GpsStatus" class="muted">'+(p.latitude!=null&&p.longitude!=null?"Ubicación guardada.":"Se obtiene automáticamente al completar la dirección.")+'</div>'+(p.latitude!=null&&p.longitude!=null?propertyGpsLink(p.latitude,p.longitude,"Abrir en Google Maps"):"")+'</div>'+
 '<div class="field"><label>Estado</label><select id="'+k+'status"><option '+(p.status==="Activo"?"selected":"")+'>Activo</option><option '+(p.status==="En servicio"?"selected":"")+'>En servicio</option><option '+(p.status==="Mantenimiento"?"selected":"")+'>Mantenimiento</option><option '+(p.status==="Inactivo"?"selected":"")+'>Inactivo</option></select></div>'+
 '<button class="primary">Guardar cambios</button></form></div></details>';
}
async function saveClientPropertyInline(e,id,clientId,mode){
 e.preventDefault();
 const k="cpi_"+id+"_";
 const data={name:$(k+"name").value.trim(),property_type:$(k+"type").value,beds_single:Math.max(0,Number($(k+"bedsSingle").value||0)),beds_double:Math.max(0,Number($(k+"bedsDouble").value||0)),address:$(k+"address").value.trim(),postal_code:$(k+"Postal").value.trim(),city:$(k+"city").value.trim(),country:$(k+"country").value.trim(),latitude:$(k+"Lat")?.value?Number($(k+"Lat").value):null,longitude:$(k+"Lon")?.value?Number($(k+"Lon").value):null,client_id:$(k+"client").value,status:$(k+"status").value};
 const photo=$(k+"photo")?.files?.[0]||null;
 if(!data.client_id){toast("Seleccione el cliente asociado.");return}
 if(mode==="demo"){
  const x=demoFindProperty(id);if(!x){toast("Propiedad demo no encontrada");return}
  if(photo)demoSavePropertyPhoto(id,await readDemoPhoto(k+"photo"));
  Object.assign(x,data);toast("Propiedad ficticia guardada");await viewClient(clientId);return;
 }
 const r=await sb.from("properties").update(data).eq("id",id).eq("client_id",clientId);
 if(r.error){toast(r.error.message);return}
 if(photo){const up=await uploadPropertyPhoto(photo,id);if(up.error){toast(up.error.message);return}}
 toast("Propiedad actualizada");await viewClient(clientId);
}
async function newClientProperty(clientId){
 let client;
 if(demoMode) client=demoFindClient(clientId);
 else {const q=await sb.from("clients").select("id,name").eq("id",clientId).single();client=q.data}
 if(!client){toast("Cliente no encontrado.");return}
 openModal("Nuevo inmueble · "+esc(client.name),'<form onsubmit="saveClientProperty(event,\''+esc(clientId)+'\')"><div class="demo-flag">'+(demoMode?'MODO DEMOSTRACIÓN · PROPIEDAD FICTICIA':'NUEVO INMUEBLE DEL CLIENTE')+'</div><div class="two"><div class="field"><label>Nombre</label><input id="ncpName" required></div><div class="field"><label>Código</label><input value="Se genera automáticamente" disabled></div></div><div class="two"><div class="field"><label>Tipología</label><select id="ncpType"><option>T1</option><option>T2</option><option>T3</option><option>T4</option><option>T5</option></select></div><div class="field"><label>Cliente</label><input value="'+esc(client.name)+'" disabled></div></div><div class="two"><div class="field"><label>Camas individuales</label><input id="ncpSingle" type="number" min="0" value="0"></div><div class="field"><label>Camas dobles / King</label><input id="ncpDouble" type="number" min="0" value="0"></div></div><div class="field"><label>Dirección</label><input id="ncpAddress" placeholder="Calle y número (opcional)"></div><div class="two"><div class="field"><label>Código postal *</label><input id="ncpPostal" inputmode="numeric" autocomplete="postal-code" placeholder="Ej. 28001" required onblur="geocodePropertyAddress(&quot;ncp&quot;)"></div><div class="field"><label>Ciudad</label><input id="ncpCity" autocomplete="address-level2" onblur="geocodePropertyAddress(&quot;ncp&quot;)"></div></div><div class="field"><label>País</label><input id="ncpCountry" value="España" autocomplete="country-name"><div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Ubicación GPS</h3><button type="button" class="btn" onclick="geocodePropertyAddress(&quot;ncp&quot;)">📍 Localizar dirección</button></div><div class="two"><div class="field"><label>Latitud</label><input id="ncpLat" type="number" step="any" readonly></div><div class="field"><label>Longitud</label><input id="ncpLon" type="number" step="any" readonly></div></div><div id="ncpGpsStatus" class="muted">Se obtiene automáticamente al completar la dirección.</div></div><button class="primary">Guardar inmueble</button></form>');
}
async function saveClientProperty(e,clientId){
 e.preventDefault();
 const data={name:$("ncpName").value.trim(),property_type:$("ncpType").value,beds_single:Math.max(0,Number($("ncpSingle").value||0)),beds_double:Math.max(0,Number($("ncpDouble").value||0)),address:$("ncpAddress").value.trim(),postal_code:$("ncpPostal").value.trim(),city:$("ncpCity").value.trim(),country:$("ncpCountry").value.trim(),latitude:$("ncpLat")?.value?Number($("ncpLat").value):null,longitude:$("ncpLon")?.value?Number($("ncpLon").value):null,client_id:clientId};
 if(demoMode){const next=Math.max(0,...DEMO_PROPERTIES.map(x=>Number(String(x.id).replace("demo-p",""))||0))+1;DEMO_PROPERTIES.push({id:"demo-p"+next,code:"DEMO-APT-"+String(next).padStart(6,"0"),status:"Activo",...data});closeModal();toast("Inmueble ficticio creado");await viewClient(clientId);return}
 const r=await sb.from("properties").insert({company_id:currentProfile.company_id,...data}).select("id").single();
 if(r.error){toast(r.error.message);return}
 closeModal();toast("Inmueble creado");await viewClient(clientId);
}
async function viewClient(id){
 if(demoMode){
  const x=demoFindClient(id);if(!x){toast("Cliente demo no encontrado");return}
  const ps=DEMO_PROPERTIES.filter(p=>p.client_id===id),photo=demoPhotoData(x.id);
  const propsHtml=ps.length?ps.map(p=>clientPropertyInlineHtml(p,x,"demo")).join(""):'<div class="rpc-client-empty">No hay inmuebles asociados a este cliente.</div>';
  const propCards=ps.map(p=>'<div class="rpc-client-property"><div class="rpc-client-property-photo">'+photoBox(demoPropertyPhotoData(p.id),p.name,false)+'</div><div class="rpc-client-property-main"><div class="rpc-client-property-name">'+esc(p.name||"Apartamento")+'</div><span class="rpc-client-code">'+esc(p.code||"—")+'</span><div class="rpc-client-address">⌖ '+esc([p.city,p.country].filter(Boolean).join(", ")||"Dirección pendiente")+'</div></div><div class="rpc-client-property-type">'+esc(p.property_type||"—")+'</div><button class="btn" type="button" onclick="this.closest(\'.rpc-client-property\').nextElementSibling?.querySelector(\'summary\')?.click()">Ver ficha</button></div>'+clientPropertyInlineHtml(p,x,"demo")).join("");
  openModal("Ficha del cliente",'<div class="rpc-client-shell"><div class="rpc-client-banner"><div class="rpc-client-brand"><span class="rpc-client-crown">♛</span><strong>ROMANO PARTNERS</strong><small>PROPERTY CARE</small></div><div class="rpc-client-banner-title"><h2>Ficha del cliente</h2><p>Gestión del cliente, propiedades y servicios</p></div></div><div class="rpc-client-overview"><div class="rpc-client-avatar">'+esc((x.name||"R").trim().charAt(0).toUpperCase())+'</div><div class="rpc-client-identity"><h2>'+esc(x.name)+'</h2><span class="rpc-client-code">'+esc(x.client_code||x.id.replace("demo-","DEMO-").toUpperCase())+'</span><span class="rpc-client-status">● Cliente demo</span></div><div class="rpc-client-contact"><div>✉ '+esc(x.email||"Email no indicado")+'</div><div>☎ '+esc(x.phone||"Teléfono no indicado")+'</div><div>▤ '+esc(x.notes||"Sin observaciones")+'</div></div><div class="rpc-client-actions"><button class="btn gold" onclick="editClient(\''+esc(id)+'\')">✎ Editar cliente</button><button class="btn" onclick="newClientProperty(\''+esc(id)+'\')">＋ Nuevo inmueble</button></div></div><div class="rpc-client-metrics"><div><strong>'+ps.length+'</strong><span>Propiedades</span></div><div><strong>'+esc(x.client_code||"—")+'</strong><span>Código de cliente</span></div><div><strong>Demo</strong><span>Tipo de registro</span></div></div><section class="rpc-client-section"><div class="rpc-client-section-head"><div><h3>Propiedades del cliente</h3><p>Inmuebles asociados a este cliente</p></div><button class="btn gold" onclick="newClientProperty(\''+esc(id)+'\')">＋ Añadir propiedad</button></div>'+propCards+'</section><div class="rpc-client-hidden-forms">'+propsHtml+'</div></div>');
  return;
 }
 const r=await sb.from("clients").select("*").eq("id",id).single();if(r.error){toast(r.error.message);return}
 const x=r.data;
 const pr=await sb.from("properties").select("id,name,code,property_type,city,address,country,status,photo_url,beds_single,beds_double,latitude,longitude").eq("client_id",id).order("created_at",{ascending:false});
 if(pr.error){toast(pr.error.message);return}
 const ps=pr.data||[];
 const signedPhotos=await Promise.all(ps.map(async p=>p.photo_url?(await sb.storage.from("property-media").createSignedUrl(p.photo_url,900)).data?.signedUrl||"": ""));
 const docs=await loadClientDocuments(id).catch(e=>{toast(e.message||"No se pudieron cargar los documentos.");return []});
 const propsHtml=ps.length?ps.map(p=>clientPropertyInlineHtml(p,x,"real")).join(""):'<div class="rpc-client-empty">No hay inmuebles asociados a este cliente.</div>';
 const propCards=ps.map((p,i)=>'<div class="rpc-client-property"><div class="rpc-client-property-photo">'+(signedPhotos[i]?'<img src="'+esc(signedPhotos[i])+'" alt="'+esc(p.name||"Propiedad")+'">':photoBox("",p.name,false))+'</div><div class="rpc-client-property-main"><div class="rpc-client-property-name">'+esc(p.name||"Apartamento")+'</div><span class="rpc-client-code">'+esc(p.code||"—")+'</span><div class="rpc-client-address">⌖ '+esc([p.address,p.city,p.country].filter(Boolean).join(", ")||"Dirección pendiente")+'</div></div><div class="rpc-client-property-type"><strong>'+esc(p.property_type||"—")+'</strong><small>Tipología</small></div><div class="rpc-client-property-actions"><button class="btn" type="button" onclick="viewProperty(\''+esc(p.id)+'\')">◉ Ver</button><button class="btn" type="button" onclick="editProperty(\''+esc(p.id)+'\')">✎ Editar</button></div></div>'+clientPropertyInlineHtml(p,x,"real")).join("");
 const active=String(x.status||"active").toLowerCase();
 openModal("Ficha del cliente",'<div class="rpc-client-shell"><div class="rpc-client-banner"><div class="rpc-client-brand"><span class="rpc-client-crown">♛</span><strong>ROMANO PARTNERS</strong><small>PROPERTY CARE</small></div><div class="rpc-client-banner-title"><h2>Ficha del cliente</h2><p>Gestión completa del cliente, propiedades y servicios</p></div></div><div class="rpc-client-overview"><div class="rpc-client-avatar">'+esc((x.name||"R").trim().charAt(0).toUpperCase())+'</div><div class="rpc-client-identity"><h2>'+esc(x.name)+'</h2><span class="rpc-client-code">'+esc(x.client_code||"—")+'</span><span class="rpc-client-status '+(active==="active"||active==="activo"?"":"inactive")+'">● '+(active==="active"||active==="activo"?"Cliente activo":"Cliente")+'</span></div><div class="rpc-client-contact"><div>✉ '+esc(x.email||"Email no indicado")+'</div><div>☎ '+esc(x.phone||"Teléfono no indicado")+'</div><div>▤ '+esc(x.notes||"Sin observaciones")+'</div></div><div class="rpc-client-actions"><button class="btn gold" onclick="editClient(\''+esc(id)+'\')">✎ Editar cliente</button><button class="btn" onclick="newClientProperty(\''+esc(id)+'\')">＋ Nuevo inmueble</button></div></div><div class="rpc-client-metrics"><div><strong>'+ps.length+'</strong><span>Propiedades</span></div><div><strong>'+docs.length+'</strong><span>Documentos</span></div><div><strong>'+esc(x.client_code||"—")+'</strong><span>Código de cliente</span></div><div><strong>'+(active==="active"||active==="activo"?"Activo":"Registrado")+'</strong><span>Estado</span></div></div><section class="rpc-client-section"><div class="rpc-client-section-head"><div><h3>Propiedades del cliente</h3><p>Listado de inmuebles asociados a este cliente</p></div><button class="btn gold" onclick="newClientProperty(\''+esc(id)+'\')">＋ Añadir propiedad</button></div>'+propCards+'</section><section class="rpc-client-docs"><h3>Documentación del cliente</h3><p>Contratos, facturas y documentos asociados</p>'+clientDocumentsHtml(id,docs)+'</section><div class="rpc-client-hidden-forms">'+propsHtml+'</div></div>');
}
async function viewProperty(id){
 if(demoMode){
  const x=demoFindProperty(id);
  if(!x){toast("Propiedad demo no encontrada");return}
  const c=demoFindClient(x.client_id),photo=demoPropertyPhotoData(x.id);
  openModal("Ficha de propiedad · DEMOSTRACIÓN",'<div class="demo-flag">DATOS FICTICIOS · NO PRODUCCIÓN</div><div style="display:flex;gap:16px;align-items:center;margin-bottom:14px"><div>'+photoBox(photo,x.name,false)+'</div><div><h3 style="margin:0">'+esc(x.name)+'</h3><div class="muted">'+esc(x.code)+' · '+esc(x.property_type||"—")+'</div></div></div><div class="master-hero"><h1>'+esc(x.name)+'</h1><p>'+esc(x.address||"")+' · '+esc(x.city||"")+', '+esc(x.country||"")+'</p><div class="master-sign">'+esc(x.code)+' · '+esc(x.property_type||"—")+'</div></div><div class="two"><div><small class="muted">Cliente</small><p><strong>'+esc(c?.name||"—")+'</strong></p></div><div><small class="muted">Estado</small><p><span class="status approved">'+esc(x.status||"Activo")+'</span></p></div></div>');
  return
 }
 const r=await sb.from("properties").select("*").eq("id",id).single();
 if(r.error){toast(r.error.message);return}
 const x=r.data,photo=x.photo_url?(await sb.storage.from("property-media").createSignedUrl(x.photo_url,900)).data?.signedUrl||"":"";
 const canAdd=["admin","supervisor","employee","maintenance_technician"].includes(role());
 let observations=[];
 const oq=await sb.from("property_observations").select("id,observation,created_at,created_by").eq("property_id",id).order("created_at",{ascending:false}).limit(100);
 if(!oq.error)observations=oq.data||[];
 const observationsHtml='<div class="panel" style="margin-top:14px"><div class="panel-head"><div><h3>📝 Observações do apartamento</h3><div class="muted">Registos da equipa associados a este imóvel.</div></div><span class="pill">'+observations.length+' registo(s)</span></div>'+(observations.length?observations.map(o=>'<div class="line" style="align-items:flex-start"><div><div style="white-space:pre-wrap">'+esc(o.observation)+'</div><small class="muted">'+esc(formatMadridDateTime(o.created_at))+'</small></div></div>').join(""):'<div class="empty">Ainda não há observações registadas.</div>')+(canAdd?'<div class="field" style="margin-top:12px"><label>Adicionar observação</label><textarea id="propertyObservationInput" rows="3" maxlength="4000" placeholder="Ex.: lâmpada fundida, material em falta, dano encontrado, instrução importante..."></textarea></div><button type="button" class="btn gold" onclick="savePropertyObservation(\''+esc(id)+'\')">Guardar observação</button>':'')+'</div>';
 openModal("Ficha de propiedad",'<div style="margin-bottom:14px">'+photoBox(photo,x.name,false)+'</div><div class="two"><div><small class="muted">Código</small><p><strong>'+esc(x.code)+'</strong></p></div><div><small class="muted">Nombre</small><p>'+esc(x.name)+'</p></div><div><small class="muted">Tipología</small><p>'+esc(x.property_type||"—")+'</p></div><div><small class="muted">Estado</small><p>'+esc(x.status||"—")+'</p></div><div style="grid-column:1/-1"><small class="muted">Dirección</small><p>'+esc([x.address,x.city,x.country].filter(Boolean).join(", ")||"—")+'</p></div></div>'+observationsHtml)
}
async function savePropertyObservation(id){
 const input=$("propertyObservationInput"),observation=String(input?.value||"").trim();
 if(observation.length<2){toast("Escreva uma observação antes de guardar.");return}
 if(!["admin","supervisor","employee","maintenance_technician"].includes(role())){toast("Sem permissão para adicionar observações.");return}
 const r=await sb.from("property_observations").insert({company_id:currentProfile.company_id,property_id:id,created_by:currentUser.id,observation});
 if(r.error){toast("Não foi possível guardar: "+r.error.message);return}
 toast("Observação guardada no apartamento.");
 await viewProperty(id);
}
function renderServiceItemsPremium(items,hideFinance=false){
 const rows=(items||[]).filter(x=>x&&x.name).map(x=>{
   const qty=Math.max(1,Number(x.quantity||1)),unit=Number(x.unit_price||0),total=unit*qty;
   const taxLabel=x.tax?"IVA incluido":"SIN IVA";
   const detail=esc(x.category||"Adicional")+' · '+qty+(x.detail?" · "+esc(x.detail):"");
   return hideFinance
    ? '<div class="line-item"><span><strong>'+esc(x.name)+'</strong><small class="muted" style="display:block;margin-top:3px">'+detail+'</small></span></div>'
    : '<div class="line-item"><span><strong>'+esc(x.name)+'</strong><small class="muted" style="display:block;margin-top:3px">'+detail+' × '+masterMoney(unit)+' · '+taxLabel+'</small></span><b>'+masterMoney(total)+'</b></div>';
 }).join("");
 return rows||'<div class="empty">Sin adicionales registrados.</div>';
}
function renderMaintenanceBillingSummary(x){
 if(!privateMaintenanceServiceType(x?.service_type))return "";
 const p=(x?.pricing&&typeof x.pricing==="object")?x.pricing:{};
 const rate=Number(p.hourly_rate||0);
 if(rate<=0)return '<div class="notice" style="margin-top:12px"><strong>💶 Cálculo del servicio</strong><br>La tarifa específica de mantenimiento todavía no está disponible.</div>';
 const fmtDate=d=>d?new Date(d).toLocaleString("es-ES",{timeZone:ROMANO_TIME_ZONE,day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}):"—";
 const mins=Math.max(0,Number(p.worked_minutes||0));
 const hours=mins/60;
 const net=Math.round(hours*rate*100)/100;
 const taxRate=Number(p.tax_rate||((x.tax_country||"ES")==="PT"?0.23:0.21));
 const taxIncluded=!!p.catalog_tax_included;
 const tax=taxIncluded?Math.round((net-net/(1+taxRate))*100)/100:Math.round(net*taxRate*100)/100;
 const total=taxIncluded?net:Math.round((net+tax)*100)/100;
 const done=String(x.status)==="completed"||!!x.finished_at;
 return '<div class="panel" style="margin-top:12px;border:2px solid #ead7b5"><div class="panel-head"><div><h3>💶 Cálculo real del servicio</h3><div class="muted">El importe se calcula exclusivamente con el tiempo real trabajado y la tarifa del servicio específico del catálogo.</div></div><span class="pill">'+(done?"FINAL":"EN CURSO")+'</span></div>'+
 '<div class="line-item"><span>Servicio específico</span><b>'+esc(p.catalog_service_name||"Mantenimiento")+'</b></div>'+
 '<div class="line-item"><span>Tarifa del catálogo</span><b>'+masterMoney(rate)+' / hora</b></div>'+
 '<div class="line-item"><span>Hora de inicio</span><b>'+esc(fmtDate(x.started_at||p.started_at))+'</b></div>'+
 '<div class="line-item"><span>Hora de finalización</span><b>'+esc(fmtDate(x.finished_at||p.finished_at))+'</b></div>'+
 '<div class="line-item"><span>Tiempo real trabajado</span><b>'+esc(String(Math.floor(mins/60)).padStart(2,"0"))+'h '+esc(String(Math.floor(mins%60)).padStart(2,"0"))+'min '+esc(String(Math.round((mins%1)*60)).padStart(2,"0"))+'s</b></div>'+
 '<div class="notice" style="margin-top:10px"><strong>Fórmula real:</strong> '+esc(hours.toFixed(4))+' h × '+masterMoney(rate)+' = <strong>'+masterMoney(net)+'</strong> '+(taxIncluded?"IVA incluido":"SIN IVA")+'</div>'+
 '<div class="line-item"><span>Base del servicio</span><b>'+masterMoney(net)+'</b></div>'+
 '<div class="line-item"><span>IVA ('+esc(String(Math.round(taxRate*100)))+'%)</span><b>'+masterMoney(tax)+'</b></div>'+
 '<div class="line-item" style="font-size:18px;border-top:2px solid #ead7b5;padding-top:12px"><span><strong>TOTAL DEL SERVICIO</strong></span><b>'+masterMoney(total)+'</b></div>'+
 '<div class="muted" style="margin-top:8px">Se factura el tiempo real trabajado. No se aplica un mínimo de 30 minutos. Las pausas registradas se excluyen del tiempo trabajado.</div></div>';
}

function renderServiceAudit(auditRows,actorNames){
 if(!auditRows.length)return '<div class="empty">Sin cambios relevantes registrados.</div>';
 const rows=[...auditRows].sort((a,b)=>new Date(a.created_at)-new Date(b.created_at));
 const fmt=d=>new Date(d).toLocaleString("es-ES",{timeZone:ROMANO_TIME_ZONE,day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"});
 const statusLabel=st=>({
   requested:"📨 Solicitud creada",
   scheduled:"📅 Servicio programado",
   on_the_way:"🚗 A camino",
   in_progress:"▶ Servicio iniciado",
   paused:"⏸ Servicio pausado",
   supervision_pending:"🔎 Esperando supervisión",
   supervised:"✓ Supervisado",
   completed:"🏁 Finalizado",
   approved:"✓ Aprobado",
   cancelled:"✕ Cancelado",
   rejected:"✕ Rechazado",
   returned:"↩ Devuelto"
 })[st]||st;
 const transitions=[];
 let lastStatus=null;
 rows.forEach(a=>{
   const from=a.metadata?.from_status||a.metadata?.previous_status;
   const to=a.metadata?.to_status||a.metadata?.status;
   const status=to||((a.action==="service_created"||a.action==="insert_service")?"scheduled":null);
   if(!status||status===from||status===lastStatus)return;
   lastStatus=status;
   transitions.push({a,status});
 });
 if(!transitions.length)return '<div class="empty">Sin cambios relevantes registrados.</div>';
 const timeline=transitions.map(({a,status})=>'<div class="line" style="border-left:3px solid #c59643;padding-left:12px"><span><strong>'+esc(statusLabel(status))+'</strong><br><small>Por: '+esc(actorNames[a.actor_id]||"Sistema")+'</small></span><span><strong>'+esc(fmt(a.created_at))+'</strong></span></div>').join("");
 return '<div class="notice" style="margin-bottom:12px"><strong>⏱ Evolución del servicio</strong><div style="margin-top:8px">'+timeline+'</div></div>';
}

const ROMANO_CLEANING_CHECKLIST=[
 {key:"quarto",label:"Quarto"},{key:"sala",label:"Sala"},{key:"banheiro",label:"Baño"},{key:"cozinha",label:"Cocina"},
 {key:"lixeiros",label:"Lixeiros"},{key:"geladeira",label:"Geladeira / Nevera"},{key:"forno",label:"Forno"},
 {key:"microondas",label:"Microondas"},{key:"debaixo_cama",label:"Debajo de la cama"},{key:"dentro_armarios",label:"Dentro de los armarios"},{key:"amenities",label:"Amenities"}
];
function isCleaningServiceType(type){
 const s=String(type||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 if(/manten|maintenance|electric|plumb|pint|silicone|assembly|installation|hydraulic|repar/.test(s))return false;
 return s.includes("limp")||s==="cleaning"||s==="airbnb"||s.includes("hotel")||s.includes("housekeeping")||s.includes("alojamiento");
}
async function ensureCleaningChecklist(service){
 if(!isCleaningServiceType(service?.service_type)||!["employee","admin","supervisor"].includes(role()))return [];
 const r=await sb.rpc("ensure_cleaning_checklist",{p_service_id:service.id});if(r.error)throw r.error;
 const q=await sb.from("service_checklist_items").select("id,item_key,item_label,checked,notes,checked_by,checked_at").eq("service_id",service.id).order("created_at",{ascending:true});
 if(q.error)throw q.error;return q.data||[];
}
async function toggleServiceChecklist(itemId,checked,serviceId){
 if(role()!=="employee"){toast("Solo el funcionario de limpieza puede completar este checklist.");return}
 const r=await sb.from("service_checklist_items").update({checked:!!checked,checked_by:currentUser.id,checked_at:checked?new Date().toISOString():null,updated_at:new Date().toISOString()}).eq("id",itemId).eq("service_id",serviceId);
 if(r.error){toast(r.error.message);return} await viewService(serviceId);
}
async function requestCleaningSupervision(serviceId){
 const locks=window.__romanoCleaningActionLocks||(window.__romanoCleaningActionLocks={});
 const lockKey="supervision:"+serviceId;if(locks[lockKey])return;locks[lockKey]=true;
 try{
  if(role()!=="employee"){serviceActionError("Solo un funcionario de limpieza asignado al servicio puede solicitar la supervisión.");return}
  clearServiceActionError();
  const current=await sb.from("services").select("id,code,service_type,property_id,client_id,status,company_id").eq("id",serviceId).eq("company_id",currentProfile.company_id).single();
  if(current.error)throw current.error;
  if(current.data.status==="supervision_pending"){toast("✓ A solicitação já está na fila de Supervisão.");await viewService(serviceId);return}
  if(!["in_progress","paused"].includes(current.data.status)){serviceActionError("Primeiro deve iniciar o serviço. Estado atual: "+(statusNames[current.data.status]||current.data.status)+".");return}
  const media=await sb.from("service_media").select("id").eq("service_id",serviceId).in("media_type",["photo","image","video"]).limit(5);
  if(media.error)throw media.error;
  if((media.data||[]).length<5){serviceActionError("Adicione pelo menos 5 fotos ou vídeos antes de solicitar a supervisão.");return}
  const sent=await sb.rpc("request_cleaning_supervision",{p_service_id:serviceId});if(sent.error)throw sent.error;
  const verify=await sb.from("services").select("status").eq("id",serviceId).eq("company_id",currentProfile.company_id).single();
  if(verify.error)throw verify.error;
  if(verify.data.status!=="supervision_pending")throw new Error("O pedido ainda não foi confirmado pela base de dados. Atualize a ficha antes de repetir.");
  toast("✓ Limpeza enviada. Administração e Supervisão foram notificadas.");await viewService(serviceId);
 }catch(err){serviceActionError("Não foi possível enviar à Supervisão: "+(err.message||String(err)));}
 finally{delete locks[lockKey]}
}
async function deleteServiceMedia(mediaId,path,serviceId){
 if(!["admin","supervisor"].includes(role())){toast("Solo Supervisor o Administrador puede eliminar fotos.");return}
 if(!confirm("¿Eliminar esta foto?\\n\\nSi no corresponde al servicio, se retirará para que el cliente no pueda verla."))return;
 const r=await sb.rpc("delete_service_media",{p_media_id:mediaId});
 if(r.error){toast(r.error.message);return}
 const storagePath=r.data?.storage_path||path;
 if(storagePath){
   const del=await sb.storage.from("service-media").remove([storagePath]);
   if(del.error) toast("Foto retirada del servicio, pero no se pudo borrar del almacenamiento: "+del.error.message);
   else toast("✓ Foto eliminada y retirada de la vista del cliente.");
 }else toast("✓ Foto retirada del servicio.");
 await viewService(serviceId);
}
async function reviewServiceMedia(mediaId,path,serviceId){
 if(!["admin","supervisor"].includes(role())){toast("Solo Supervisor o Administrador puede revisar las evidencias.");return}
 const r=await sb.rpc("review_cleaning_photo",{p_media_id:mediaId});if(r.error){toast(r.error.message);return}
 const u=await sb.storage.from("service-media").createSignedUrl(path,300);if(u.error){toast("No se pudo abrir la evidencia: "+u.error.message);return}
 window.open(u.data.signedUrl,"_blank","noopener");toast("✓ Evidencia abierta y registrada como revisada.");setTimeout(()=>viewService(serviceId),350);
}
async function reviewAllAndApproveCleaning(serviceId){
 if(!["admin","supervisor"].includes(role())){toast("Solo Supervisor o Administrador puede finalizar la limpieza.");return}
 if(!confirm("¿Confirma que revisó todas las evidencias de este servicio y desea FINALIZAR la limpieza? Esta acción marcará todas las fotos como revisadas y concluirá el servicio."))return;
 const q=await sb.from("service_media").select("id").eq("service_id",serviceId).eq("company_id",currentProfile.company_id).eq("media_type","photo");
 if(q.error){toast("No fue posible cargar las fotos: "+q.error.message);return}
 if((q.data||[]).length<5){toast("Faltan fotos: se necesitan al menos 5 para finalizar.");return}
 for(const photo of q.data||[]){const r=await sb.rpc("review_cleaning_photo",{p_media_id:photo.id});if(r.error){toast("No se pudo registrar la revisión: "+r.error.message);return}}
 const done=await sb.rpc("approve_cleaning_supervision",{p_service_id:serviceId});
 if(done.error){toast("No se pudo finalizar: "+done.error.message);await viewService(serviceId);return}
 toast("✓ Limpieza revisada y finalizada correctamente.");await viewService(serviceId);
}
async function approveCleaningService(serviceId){
 if(!["admin","supervisor"].includes(role())){toast("Solo Supervisor y Administrador pueden dar el OK.");return}
 const r=await sb.rpc("approve_cleaning_supervision",{p_service_id:serviceId});if(r.error){toast(r.error.message);return}
 toast("✓ Limpieza aprobada.");await viewService(serviceId);
}
async function openServiceMediaGallery(serviceId){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("service_media").select("id,media_type,file_name,storage_path,mime_type").eq("service_id",serviceId).in("media_type",["photo","image","video"]).order("created_at",{ascending:true});
 if(q.error){toast(q.error.message);return}
 const items=q.data||[];
 if(!items.length){openModal("Evidências do serviço",'<div class="empty">Ainda não há fotos ou vídeos neste serviço.</div>');return}
 const cards=await Promise.all(items.map(async (m,index)=>{
  const u=await sb.storage.from("service-media").createSignedUrl(m.storage_path,900);
  const url=u.data?.signedUrl||"";
  const video=m.media_type==="video"||/\.(mp4|mov|webm|m4v)$/i.test(m.file_name||"");
  const preview=video
   ? '<video controls playsinline preload="metadata" style="width:100%;height:155px;object-fit:contain;background:#171717;border-radius:9px" src="'+esc(url)+'"></video>'
   : '<button type="button" data-romano-open="'+index+'" aria-label="Ampliar '+esc(m.file_name||"foto")+'" style="display:block;width:100%;padding:0;border:0;background:#171717;border-radius:9px;overflow:hidden"><img loading="lazy" src="'+esc(url)+'" alt="'+esc(m.file_name||"Evidência")+'" style="display:block;width:100%;height:155px;object-fit:cover;cursor:zoom-in"></button>';
  const html='<article style="border:1px solid #e5dac8;border-radius:12px;padding:7px;background:#fff;min-width:0"><div>'+preview+'</div><div style="font-size:11px;font-weight:700;overflow-wrap:anywhere;margin:6px 0">'+esc(m.file_name||"Evidência")+'</div><button class="btn" type="button" data-romano-delete="'+index+'">🗑 Apagar</button></article>';
  return {html,url,video};
 }));
 openModal("Todas as evidências · "+items.length,'<div class="notice">Toque numa foto para ampliar. Os vídeos podem ser reproduzidos aqui. Use Apagar apenas se algum ficheiro estiver incorreto.</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:9px;margin-top:12px">'+cards.map(x=>x.html).join("")+'</div>');
 const evidenceBody=$("modalBody");
 evidenceBody.querySelectorAll("[data-romano-open]").forEach(button=>{
  button.addEventListener("click",()=>{
   const item=cards[Number(button.dataset.romanoOpen)];
   const media=items[Number(button.dataset.romanoOpen)];
   if(item?.url)openServiceEvidenceViewer(item.url,"image",media?.file_name||"Foto");
   else toast("Não foi possível abrir esta evidência.");
  });
 });
 evidenceBody.querySelectorAll("[data-romano-delete]").forEach(button=>{
  button.addEventListener("click",()=>{
   const index=Number(button.dataset.romanoDelete),media=items[index];
   if(media)deleteServiceMedia(media.id,media.storage_path,serviceId);
  });
 });
}
function closeServiceEvidenceViewer(){
 const layer=document.getElementById("romanoEvidenceLightbox");
 if(layer){const media=layer.querySelector("video");if(media){media.pause();media.removeAttribute("src");media.load()}layer.remove()}
}
function openServiceEvidenceViewer(url,type,name){
 if(!url){toast("Não foi possível abrir esta evidência.");return}
 closeServiceEvidenceViewer();
 const layer=document.createElement("div");layer.id="romanoEvidenceLightbox";
 layer.style.cssText="position:fixed;inset:0;z-index:2147483000;background:rgba(10,10,10,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:18px;box-sizing:border-box";
 layer.addEventListener("click",e=>{if(e.target===layer)closeServiceEvidenceViewer()});
 const top=document.createElement("div");top.style.cssText="width:100%;max-width:1100px;display:flex;align-items:center;justify-content:space-between;gap:12px;color:white;margin-bottom:12px;font:600 14px system-ui";
 const label=document.createElement("div");label.textContent=name||"Evidência";label.style.cssText="overflow-wrap:anywhere;min-width:0";
 const close=document.createElement("button");close.type="button";close.textContent="✕ Fechar";close.setAttribute("aria-label","Fechar imagem ampliada");close.style.cssText="flex:none;border:1px solid rgba(255,255,255,.5);border-radius:10px;background:#292929;color:white;padding:10px 14px;font:600 14px system-ui";close.addEventListener("click",closeServiceEvidenceViewer);
 top.append(label,close);layer.appendChild(top);
 let media;
 if(type==="video"){media=document.createElement("video");media.controls=true;media.autoplay=true;media.playsInline=true;media.style.cssText="display:block;max-width:96vw;max-height:82vh;width:auto;height:auto;object-fit:contain;background:#111";media.src=url}
 else{media=document.createElement("img");media.alt=name||"Foto ampliada";media.draggable=false;media.style.cssText="display:block;max-width:96vw;max-height:82vh;width:auto;height:auto;object-fit:contain;touch-action:pan-x pan-y pinch-zoom;background:#111";media.src=url}
 layer.appendChild(media);document.body.appendChild(layer);
 const escHandler=e=>{if(e.key==="Escape"){closeServiceEvidenceViewer();document.removeEventListener("keydown",escHandler)}};
 document.addEventListener("keydown",escHandler);
}

async function shareServicePhotosWhatsApp(serviceId,clientName,clientPhone,serviceCode){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("service_media").select("file_name,media_type,storage_path,mime_type").eq("service_id",serviceId).in("media_type",["photo","image","video"]).order("created_at",{ascending:true});
 if(q.error){toast(q.error.message);return}
 if(!q.data?.length){toast("Este serviço ainda não tem fotos ou vídeos.");return}
 const message="ROMANO PROPERTY CARE · Evidências de limpeza\nServiço: "+serviceCode+"\nCliente: "+clientName+"\n\nPor favor, revise as fotos e confirme na aplicação com «OK, limpeza aprovada».";
 const files=[];
 for(const m of q.data){const signed=await sb.storage.from("service-media").createSignedUrl(m.storage_path,1800);if(signed.error||!signed.data?.signedUrl){toast("Não foi possível preparar "+m.file_name);return}try{const response=await fetch(signed.data.signedUrl);if(!response.ok)throw new Error("download");const blob=await response.blob();files.push(new File([blob],m.file_name||("evidencia-"+(files.length+1)),{type:m.mime_type||blob.type||"application/octet-stream"}))}catch(_){toast("Falha ao preparar "+m.file_name+". Tente novamente.");return}}
 try{if(navigator.share&&navigator.canShare&&navigator.canShare({files})){await navigator.share({files,title:"Fotos da limpeza · "+serviceCode,text:message});await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:serviceId,actor_id:currentUser.id,event_type:"cleaning_photos_share_opened",metadata:{media_count:files.length,channel:"native_share"}});toast("Escolha WhatsApp na partilha e envie ao cliente.");return}}catch(err){if(err?.name==="AbortError")return;console.warn(err)}
 files.forEach(file=>{const url=URL.createObjectURL(file),a=document.createElement("a");a.href=url;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)});
 const phone=String(clientPhone||"").replace(/\D/g,"");window.open("https://wa.me/"+phone+"?text="+encodeURIComponent(message+"\nAs fotos foram descarregadas; anexe-as nesta conversa."),"_blank","noopener");
 await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:serviceId,actor_id:currentUser.id,event_type:"cleaning_photos_share_opened",metadata:{media_count:files.length,channel:"download_then_whatsapp"}});
 toast("Fotos descarregadas. Anexe os ficheiros à conversa do WhatsApp.");
}
async function approveCleaningAsClient(serviceId){
 if(role()!=="client")return;
 if(!confirm("Confirma que reviu as fotos e aprova a limpeza deste serviço?"))return;
 const client=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(client.error||!client.data){toast("Não foi possível validar a conta de cliente.");return}
 const ins=await sb.from("service_client_approvals").insert({company_id:currentProfile.company_id,service_id:serviceId,client_id:client.data.id,approved_by:currentUser.id});
 if(ins.error){toast(ins.error.code==="23505"?"Esta limpeza já foi aprovada.":ins.error.message);return}
 toast("✓ Limpeza aprovada. Confirmação registada.");await viewService(serviceId);
}
function renderClientCleaningApproval(service,media,approval){
 if(!isCleaningServiceType(service.service_type))return "";
 const count=(media||[]).filter(m=>["photo","image","video"].includes(m.media_type)).length;
 if(["admin","supervisor"].includes(role())){
  if(approval)return '<div class="panel" style="margin-top:12px;border:1px solid #b7d2b4;background:#f4faf2"><b>✓ Cliente aprovou a limpeza</b><div class="muted">Confirmação registada em '+esc(new Date(approval.approved_at).toLocaleString("pt-PT"))+'.</div></div>';
  return count?'<div class="notice" style="margin-top:12px">⏳ Fotos disponíveis · aguardando o OK do cliente.</div>':"";
 }
 if(role()!=="client"||!count)return "";
 if(approval)return '<div class="panel" style="margin-top:12px;border:1px solid #b7d2b4;background:#f4faf2"><b>✓ Limpeza aprovada por si</b><div class="muted">Confirmação registada em '+esc(new Date(approval.approved_at).toLocaleString("pt-PT"))+'.</div></div>';
 return '<div class="panel" style="margin-top:12px;background:#fffaf0"><h3>Confirmação da limpeza</h3><p>Revise as fotos e vídeos anexados. Se estiver tudo correto, confirme abaixo.</p><button class="btn gold" style="width:100%;padding:13px" onclick="approveCleaningAsClient(\''+service.id+'\')">✓ OK, LIMPEZA APROVADA</button></div>';
}

function renderCleaningFlow(service,checklist,media){
 if(!isCleaningServiceType(service.service_type))return "";
 // Keep supervisor approval, but remove the redundant cleaning-proof panel.
 if(["admin","supervisor"].includes(role())&&service.status==="supervision_pending"){
  const photos=media.filter(m=>["photo","image","video"].includes(String(m.media_type||"").toLowerCase()));
  return '<div class="notice" style="margin-top:12px">Fotos anexadas: '+photos.length+'. Confirme a supervisão para finalizar a limpeza.</div><div class="actions" style="margin-top:10px"><button class="btn gold" type="button" onclick="reviewAllAndApproveCleaning(&#39;'+service.id+'&#39;)">✓ SUPERVISIONAR · FINALIZAR LIMPEZA</button></div>';
 }
 return "";
}
function renderMaintenanceEmployeeFlow(x,media=[]){
 if(role()!=="maintenance_technician"||x.assigned_employee_id!==currentUser.id||isCleaningServiceType(x.service_type)||["completed","cancelled","approved","supervised","rejected"].includes(x.status))return "";
 const evidenceCount=(media||[]).filter(m=>["photo","image","video"].includes(String(m.media_type||"").toLowerCase())).length;
 const canFinish=evidenceCount>=5;
 const finishButton=canFinish
  ? '<button class="btn gold" onclick="setServiceStatusPremium(\''+x.id+'\',\'completed\')">✓ FINALIZAR MANTENIMIENTO</button>'
  : '<button class="btn" type="button" disabled title="Adjunte pelo menos 5 fotos ou vídeos nas evidências do serviço para habilitar a finalização" style="opacity:.55;cursor:not-allowed">✓ FINALIZAR · FALTA FOTO</button>';
 let h='<div class="panel" style="margin-top:12px"><div class="panel-head"><div><h3>🔧 Trabajo de mantenimiento</h3><div class="muted">Acepte la designación, inicie el trabajo y adjunte fotos o vídeos del resultado.</div></div><span class="pill">'+esc(serviceTypeLabel(x.service_type))+'</span></div>';
 if(x.status==="scheduled")h+='<div class="actions"><button class="btn gold" onclick="acceptAssignedService(\''+x.id+'\');closeModal()">✓ ACEPTAR DESIGNACIÓN</button></div>';
 if(x.status==="on_the_way")h+='<div class="actions"><button class="btn gold" onclick="setServiceStatusPremium(\''+x.id+'\',\'in_progress\')">▶ INICIAR MANTENIMIENTO</button></div>';
 if(x.status==="in_progress")h+='<div class="actions"><button class="btn" onclick="setServiceStatusPremium(\''+x.id+'\',\'paused\')">Ⅱ PAUSAR</button>'+finishButton+'</div>';
 if(x.status==="paused")h+='<div class="actions"><button class="btn gold" onclick="setServiceStatusPremium(\''+x.id+'\',\'in_progress\')">▶ CONTINUAR</button>'+finishButton+'</div>';
 h+='<div class="notice" style="margin-top:10px">'+(canFinish?'✓ Evidencias anexadas: '+evidenceCount+'. Ya puede finalizar la mantenimiento.':'⚠️ Para finalizar, adjunte al menos 5 fotos o vídeos del mantenimiento. Actualmente: '+evidenceCount+'/5.')+' Al finalizar, el cliente recibirá una notificación y podrá abrir las evidencias.</div></div>';
 return h;
}
async function viewRelatedCleaning(id){
 if(role()!=="employee"){toast("El seguimiento de limpieza es exclusivo del funcionario de limpieza.");return}
 const q=await sb.rpc("maintenance_employee_cleaning_context");
 if(q.error){toast(q.error.message);return}
 const x=(q.data||[]).find(s=>s.id===id);
 if(!x){toast("La limpieza relacionada ya no está disponible.");return}
 const p=await sb.from("properties").select("name,code,address,city").eq("id",x.property_id).maybeSingle();
 const cl=await sb.from("clients").select("name").eq("id",x.client_id).maybeSingle();
 openModal("Seguimiento de limpieza · "+esc(x.code),
   '<div class="notice"><strong>Esta es una visualización de seguimiento.</strong><br>El funcionario de mantenimiento puede acompanhar el estado de la limpieza del mismo apartamento, sin assumir a execução da limpeza.</div>'+
   '<div class="two"><div><small class="muted">Cliente</small><p><strong>'+esc(cl.data?.name||"—")+'</strong></p></div><div><small class="muted">Apartamento</small><p>'+esc(p.data?.name||p.data?.code||"—")+'</p></div><div><small class="muted">Dirección</small><p>'+esc([p.data?.address,p.data?.city].filter(Boolean).join(" · ")||"—")+'</p></div><div><small class="muted">Estado de limpieza</small><p><span class="status '+esc(x.status||"")+'">'+esc(statusNames[x.status]||x.status||"—")+'</span></p></div><div><small class="muted">Fecha / hora</small><p>'+esc(x.scheduled_at?romanoMadridLabel(x.scheduled_at):"—")+'</p></div></div>'
 );
}
function renderServiceStatusActions(x){
 const r=role();
 const isAssignedEmployee=["employee","maintenance_technician"].includes(r)&&x.assigned_employee_id===currentUser.id;
 if(!["admin","supervisor"].includes(r)&&!isAssignedEmployee)return "";
 if(["completed","approved","supervised","cancelled","rejected","returned","supervision_pending"].includes(x.status))
   return '<div class="notice" style="margin-top:12px"><b>Estado bloqueado.</b><br>Este servicio ya fue verificado/finalizado y no se puede retroceder.</div>';
 const sid=JSON.stringify(x.id),maint=!isCleaningServiceType(x.service_type);
 const btn=(label,status,gold=false)=>'<button type="button" class="btn '+(gold?"gold":"")+'" onclick="event.stopPropagation();setServiceStatusPremium(\''+x.id+'\',\''+status+'\')">'+label+'</button>';
 if(x.status==="on_the_way" && role()==="employee" && isCleaningServiceType(x.service_type))return "";
 if(x.status==="on_the_way")return '<div class="actions" style="margin-top:12px"><span class="muted" style="align-self:center">Siguiente estado:</span>'+btn("▶ Iniciado","in_progress",true)+'</div>';
 if(x.status==="in_progress")return '<div class="actions" style="margin-top:12px"><span class="muted" style="align-self:center">Siguiente estado:</span>'+btn("Ⅱ Pausar","paused",false)+(maint?btn("✓ Finalizar","completed",true):"")+'</div>';
 if(x.status==="paused")return '<div class="actions" style="margin-top:12px"><span class="muted" style="align-self:center">Siguiente estado:</span>'+btn("▶ Continuar","in_progress",true)+(maint?btn("✓ Finalizar","completed",true):"")+'</div>';
 return "";
}
async function renderServiceArchiveEvidence(rows){
 if(!rows.length)return '<div class="empty">Ainda não há fotos ou vídeos do arquivo permanente vinculados a este serviço.</div>';
 const grouped={};
 for(const m of rows){
  const beforeAfter=m.archive_group_name==="Fotos antes/depois do serviço";
  const key=beforeAfter?"before-after":m.archive_group_id?"archive:"+m.archive_group_id:"legacy:"+String((m.title||"").replace("[ARQUIVO PERMANENTE] ","").split(" · ")[0]);
  if(!grouped[key])grouped[key]={name:beforeAfter?"Fotos antes/depois do serviço":(m.archive_group_name||String((m.title||"").replace("[ARQUIVO PERMANENTE] ","").split(" · ")[0]||"Registo geral")),items:[]};
  grouped[key].items.push(m);
 }
 return (await Promise.all(Object.entries(grouped).map(async([key,g])=>{
  const files=await Promise.all(g.items.map(async m=>{
   const signed=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600);
   const dt=new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"medium"}).format(new Date(m.created_at));
   return '<div class="line"><span><b>'+(m.media_type==="video"?"🎥 ":"📷 ")+esc(m.file_name)+'</b><br><small>'+esc(dt)+' · '+esc((m.title||"").replace("[ARQUIVO PERMANENTE] ",""))+'</small></span><span class="actions"><button class="btn" data-url="'+esc(signed.data?.signedUrl||"")+'" onclick="openEvidenceFile(this.dataset.url)">Abrir</button>'+(role()==="admin"?'<button class="btn danger" data-id="'+m.id+'" onclick="deleteEvidenceArchiveItem(this.dataset.id)">Apagar</button>':"")+'</span></div>';
  }));
  return '<details class="panel" style="margin:10px 0;padding:12px"><summary style="cursor:pointer"><strong>📁 '+esc(g.name)+'</strong> <span class="pill">'+g.items.length+' ficheiro(s)</span></summary><div style="margin-top:10px">'+files.join("")+'</div></details>';
 }))).join("");
}
function renderServicePropertyAccessHtml(p){const rows=[["Localização das chaves",p.key_location],["Morada do depósito das chaves",p.key_deposit_address],["Código do depósito",p.key_deposit_code],["Código da porta exterior",p.exterior_door_code],["Instruções para entrega/retirada das chaves",p.entry_instructions],["Morada",p.address],["Código postal",p.postal_code],["Cidade",p.city],["País",p.country],["Camas individuais",p.beds_single],["Camas duplas/King",p.beds_double]].filter(r=>r[1]!==null&&r[1]!==undefined&&String(r[1]).trim()!=="");return "<details class='panel' style='margin:12px 0;border:1px solid #d9bd8b;background:#fff9ef'><summary style='cursor:pointer;font-weight:800;padding:12px'>🔑 Instruções de acesso e dados do imóvel</summary><div style='padding:0 12px 12px'>"+(rows.length?rows.map(r=>"<div class='line-item' style='align-items:flex-start'><span>"+esc(r[0])+"</span><b style='text-align:right;white-space:pre-wrap'>"+esc(String(r[1]))+"</b></div>").join(""):"<div class='muted'>Não existem instruções de acesso preenchidas na ficha deste imóvel.</div>")+"</div></details>"}
async function openEditService(id){
 if(!["admin","supervisor","client"].includes(role())){toast("Seu perfil não pode editar este serviço.");return}
 const q=await sb.from("services").select("*").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(q.error||!q.data){toast("Não foi possível carregar o serviço para edição: "+(q.error?.message||"serviço não encontrado"));return}
 const x=q.data;
 if(["completed","cancelled","approved","supervised","rejected"].includes(x.status)){toast("Este serviço já não pode ser editado neste estado.");return}
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("id",x.client_id).eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(own.error||!own.data){toast("Só pode editar os serviços da sua conta.");return}}
 const localDate=x.scheduled_at?(()=>{const d=new Date(x.scheduled_at);return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)})():"";
 let noteText="";try{const n=typeof x.notes==="string"?JSON.parse(x.notes||"{}"):(x.notes||{});noteText=n.notes||n.maintenance_notes||n.legacy_notes||""}catch(e){noteText=x.notes||""}
 const employeeOptions=role()==="client"?"":'<div class="field"><label>Funcionário atribuído</label><select id="editServiceEmployee"><option value="">Sem atribuição</option>'+((window.__mpEmployees||[]).map(e=>'<option value="'+esc(e.id)+'" '+(e.id===x.assigned_employee_id?'selected':'')+'>'+esc(e.full_name||e.email||e.id)+'</option>').join(""))+'</select><small class="muted">A nova atribuição terá de ser aceite pelo funcionário.</small></div>';
 openModal("Editar serviço · "+esc(x.code||""),'<div class="notice">Edite os dados do serviço existente. As alterações guardadas serão refletidas na ficha do serviço.</div><div class="two"><div class="field"><label>Tipo de serviço</label><select id="editServiceType"><option value="airbnb" '+(x.service_type==="airbnb"?'selected':'')+'>Limpeza Airbnb / alojamento local</option><option value="hotel" '+(x.service_type==="hotel"?'selected':'')+'>Limpeza de hotel</option><option value="office" '+(x.service_type==="office"?'selected':'')+'>Limpeza de escritório</option><option value="clinic" '+(x.service_type==="clinic"?'selected':'')+'>Limpeza de clínica</option><option value="postobra" '+(x.service_type==="postobra"?'selected':'')+'>Limpeza pós-obra</option><option value="mantenimiento" '+(x.service_type==="mantenimiento"?'selected':'')+'>Manutenção</option></select></div><div class="field"><label>Tipologia / código</label><input id="editServiceTypology" value="'+esc(x.typology||"")+'" placeholder="Ex.: T1-1B"></div></div><div class="two"><div class="field"><label>Data e hora</label><input id="editServiceDate" type="datetime-local" value="'+localDate+'"></div><div class="field"><label>Prioridade</label><select id="editServicePriority"><option value="normal" '+(x.priority==="normal"?'selected':'')+'>Normal</option><option value="high" '+(x.priority==="high"?'selected':'')+'>Alta</option><option value="urgent" '+(x.priority==="urgent"?'selected':'')+'>Urgente</option></select></div></div>'+employeeOptions+'<div class="field"><label>Descrição / instruções do serviço</label><textarea id="editServiceInstructions" rows="3">'+esc(x.instructions||"")+'</textarea></div><div class="field"><label>Observações</label><textarea id="editServiceNotes" rows="3">'+esc(noteText)+'</textarea></div><div class="field"><label>Itens do serviço (JSON)</label><textarea id="editServiceItems" rows="5" '+(role()==="client"?'readonly':'')+'>'+esc(JSON.stringify({requested_items:x.requested_items||[],additional_items:x.additional_items||[]},null,2))+'</textarea><small class="muted">Este campo preserva quantidades, packs, extras e valores. Só o altere se conhecer o formato JSON.</small></div><div class="actions"><button type="button" class="btn" onclick="closeModal()">Cancelar</button><button type="button" class="btn gold" onclick="saveEditService(\''+id+'\')">Guardar alterações</button></div>');
}
async function saveEditService(id){
 if(!["admin","supervisor","client"].includes(role())){toast("Seu perfil não pode editar este serviço.");return}
 const current=await sb.from("services").select("id,client_id,status,assigned_employee_id,company_id").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(current.error||!current.data){toast("Não foi possível confirmar o serviço.");return}
 if(["completed","cancelled","approved","supervised","rejected"].includes(current.data.status)){toast("Este serviço já não pode ser editado neste estado.");return}
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("id",current.data.client_id).eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(own.error||!own.data){toast("Só pode editar os serviços da sua conta.");return}}
 const date=romanoMadridInputToDate($("editServiceDate")?.value||"");if(Number.isNaN(date.getTime())){toast("Indique uma data e hora válidas.");return}
 let parsed;try{parsed=JSON.parse($("editServiceItems")?.value||"{}")}catch(e){toast("O JSON dos itens não é válido. Corrija-o ou restaure o conteúdo original.");return}
 if(!parsed||!Array.isArray(parsed.requested_items)||!Array.isArray(parsed.additional_items)){toast("Os itens devem conter requested_items e additional_items em formato de lista.");return}
 const payload={service_type:$("editServiceType")?.value||"airbnb",typology:$("editServiceTypology")?.value.trim()||null,pricing_code:$("editServiceTypology")?.value.trim()||null,scheduled_at:date.toISOString(),priority:$("editServicePriority")?.value||"normal",instructions:$("editServiceInstructions")?.value.trim()||null,requested_items:parsed.requested_items,additional_items:parsed.additional_items,updated_by:currentUser.id,updated_by_at:new Date().toISOString()};
 const notesText=$("editServiceNotes")?.value.trim()||null;payload.notes=notesText===null?null:JSON.stringify({notes:notesText});
 const newEmployee=role()==="client"?current.data.assigned_employee_id:($("editServiceEmployee")?.value||null);
 if(role()!=="client"&&newEmployee!==current.data.assigned_employee_id)payload.assigned_employee_id=newEmployee;
 const upd=await sb.from("services").update(payload).eq("id",id).eq("company_id",currentProfile.company_id);
 if(upd.error){toast("Não foi possível guardar as alterações: "+upd.error.message);return}
 await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:id,actor_id:currentUser.id,event_type:"service_edited",metadata:{fields:Object.keys(payload),assigned_employee_changed:role()!=="client"&&newEmployee!==current.data.assigned_employee_id}});
 if(role()!=="client"&&newEmployee!==current.data.assigned_employee_id&&newEmployee){const asg=await sb.rpc("assign_service_employee",{p_service_id:id,p_employee_id:newEmployee,p_force:false});if(asg.error)toast("Dados guardados, mas a nova designação falhou: "+asg.error.message)}
 closeModal();toast("Serviço atualizado.");await renderServicesMaster();
}
function renderServiceFinancialHistory(x){
 if(!["admin","supervisor"].includes(role()))return "";
 const items=[...(Array.isArray(x.requested_items)?x.requested_items:[]),...(Array.isArray(x.additional_items)?x.additional_items:[])];
 const money=n=>masterMoney(Number(n||0));
 const rows=items.map(it=>{
  const q=Number(it.billable_quantity??it.quantity??1),unit=Number(it.unit_price||0),total=Math.round(q*unit*100)/100;
  return '<div class="line-item"><span>'+esc(it.name||it.code||it.category||"Item")+' × '+q+(it.detail?'<br><small>'+esc(it.detail)+'</small>':"")+'</span><b>'+money(total)+'</b></div>';
 }).join("");
 let d=x.discount_details||{};if(typeof d==="string"){try{d=JSON.parse(d)}catch(e){d={}}}
 const discounts=d.enabled?'<div class="line-item"><span>Desconto limpeza ('+Number(d.cleaning_percent||0)+'%)</span><b>− '+money(d.cleaning_discount)+'</b></div><div class="line-item"><span>Desconto roupa extra ('+Number(d.laundry_percent||0)+'%)</span><b>− '+money(d.laundry_discount)+'</b></div>':"";
 return '<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Resumo financeiro completo</h3><span class="pill">Administração</span></div>'+
 '<div class="line-item"><span>Valor acordado / subtotal registado</span><b>'+money(x.agreed_amount)+'</b></div>'+
 (rows||'<div class="empty">Não há itens adicionais registados.</div>')+discounts+
 (d.total_original!=null?'<div class="line-item"><span>Total antes dos descontos</span><b>'+money(d.total_original)+'</b></div>':"")+
 (d.total_discounted!=null?'<div class="line-item"><span>Total final registado</span><b>'+money(d.total_discounted)+'</b></div>':"")+
 '<div class="muted" style="margin-top:8px">Os valores apresentados são os guardados no registo do serviço. Itens danificados ou ocorrências não alteram este total automaticamente.</div></div>';
}
async function renderServiceOccurrenceHistory(serviceId){
 const q=await sb.from("occurrences").select("id,category,priority,description,status,created_at,created_by").eq("company_id",currentProfile.company_id).eq("service_id",serviceId).order("created_at",{ascending:false}).limit(20);
 if(q.error)return '<div class="panel"><div class="msg">Não foi possível carregar as ocorrências: '+esc(q.error.message)+'</div></div>';
 const rows=q.data||[];
 const mq=rows.length?await sb.from("property_media").select("id,occurrence_id,media_type,file_name,storage_path,created_at").eq("company_id",currentProfile.company_id).in("occurrence_id",rows.map(x=>x.id)).order("created_at",{ascending:true}).limit(40):{data:[]};
 const media=mq.data||[];
 const cards=await Promise.all(rows.map(async occ=>{
  const files=media.filter(m=>m.occurrence_id===occ.id);
  const previews=await Promise.all(files.map(async m=>{
   const signed=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600),url=signed.data?.signedUrl||"",video=m.media_type==="video";
   return '<div style="min-width:110px;max-width:180px;border:1px solid #eadcc7;border-radius:12px;padding:7px;background:#fff"><a href="'+esc(url)+'" target="_blank" rel="noopener" style="display:block;color:inherit;text-decoration:none">'+(video?'<video controls playsinline preload="metadata" src="'+esc(url)+'" style="width:100%;height:100px;object-fit:cover;border-radius:8px"></video>':'<img loading="lazy" src="'+esc(url)+'" alt="'+esc(m.file_name||"Evidência")+'" style="width:100%;height:100px;object-fit:cover;border-radius:8px">')+'<small style="display:block;overflow-wrap:anywhere;margin-top:5px">'+(video?"🎥 ":"📷 ")+esc(m.file_name||"Ficheiro")+'</small></a></div>';
  }));
  const kind=String(occ.description||"Ocorrência").split(" — ")[0];
  return '<article style="border:1px solid #eadcc7;border-radius:15px;padding:14px;margin:10px 0;background:#fffdf9"><div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap"><b>'+esc(kind)+'</b><span class="pill">'+esc(occ.status||"open")+'</span></div><div class="muted" style="font-size:12px;margin:5px 0 8px">'+esc(new Date(occ.created_at).toLocaleString("pt-PT"))+' · '+esc(occ.category||"damage")+'</div><div style="white-space:pre-wrap">'+esc(occ.description||"Sem descrição")+'</div>'+(previews.length?'<div style="display:flex;gap:9px;flex-wrap:wrap;margin-top:12px">'+previews.join("")+'</div>':'<div class="muted" style="margin-top:8px">Sem fotografias ou vídeos anexados.</div>')+'</article>';
 }));
 return '<div class="panel" style="margin-top:12px"><div class="panel-head"><div><h3>Ocorrências e roupa danificada</h3><div class="muted">Registos reais deste serviço, separados do estado da limpeza.</div></div><span class="pill">'+rows.length+' ocorrência(s)</span></div>'+(cards.join("")||'<div class="empty">Ainda não existem ocorrências neste serviço.</div>')+'</div>';
}
function renderServiceOccurrenceForm(service){
 const allowed=["admin","supervisor"].includes(role())||(["employee","maintenance_technician"].includes(role())&&service.assigned_employee_id===currentUser.id);
 if(!allowed||service.status==="cancelled")return "";
 return '<div class="panel" style="margin-top:12px;border:1px solid #dfc79e;background:#fffaf1"><div class="panel-head"><div><h3>＋ Registar ocorrência / roupa danificada</h3><div class="muted">Descreva o problema e anexe fotografias ou vídeos como prova. Este registo não altera o estado da limpeza.</div></div></div><form onsubmit="saveServiceOccurrence(event,&#39;'+service.id+'&#39;,&#39;'+service.property_id+'&#39;)"><div class="field"><label>Tipo de ocorrência</label><select name="kind" required><option value="Roupa danificada">Roupa danificada (lençóis, toalhas, capas)</option><option value="Roupa manchada">Roupa manchada</option><option value="Objeto danificado">Objeto / equipamento danificado</option><option value="Dano no imóvel">Dano no imóvel</option><option value="Falta de itens">Falta de itens / material</option><option value="Problema de limpeza">Problema encontrado na limpeza</option><option value="Outro">Outra ocorrência</option></select></div><div class="field"><label>Descrição da ocorrência</label><textarea name="description" rows="3" required maxlength="3000" placeholder="Indique o que foi encontrado, quantidade, divisão e outros detalhes..."></textarea></div><div class="field"><label>Fotografias e vídeos da ocorrência</label><input name="files" type="file" accept="image/*,video/*" multiple required><small class="muted">Pode anexar várias fotografias e vídeos. Os ficheiros ficam associados a esta ocorrência e a este serviço.</small></div><button class="btn gold" type="submit">Guardar ocorrência e anexos</button></form></div>';
}
async function saveServiceOccurrence(event,serviceId,propertyId){
 event.preventDefault();
 if(demoMode){toast("Use a sessão de produção para guardar ocorrências.");return}
 const form=event.currentTarget,kind=form.elements.kind.value,description=form.elements.description.value.trim(),files=Array.from(form.elements.files.files||[]);
 if(!description||!files.length){toast("Preencha a descrição e anexe pelo menos uma fotografia ou vídeo.");return}
 if(!["admin","supervisor"].includes(role())){
  const check=await sb.from("services").select("id,assigned_employee_id").eq("id",serviceId).eq("company_id",currentProfile.company_id).maybeSingle();
  if(!check.data||check.data.assigned_employee_id!==currentUser.id){toast("Sem permissão para registar ocorrência neste serviço.");return}
 }
 if(files.some(f=>(!f.type.startsWith("image/")&&!f.type.startsWith("video/"))||f.size>52428800)){toast("Use apenas fotografias ou vídeos até 50 MB cada.");return}
 const button=form.querySelector('button[type="submit"]');if(button){button.disabled=true;button.textContent="A guardar ocorrência…"}
 try{
  const category=kind==="Problema de limpeza"?"cleaning":"damage";
  const occurrence=await sb.from("occurrences").insert({company_id:currentProfile.company_id,property_id:propertyId,service_id:serviceId,created_by:currentUser.id,category,priority:"normal",description:kind+" — "+description,status:"open",service_type:category==="cleaning"?"limpeza":"mantenimiento"}).select("id").single();
  if(occurrence.error||!occurrence.data)throw new Error(occurrence.error?.message||"Não foi possível criar a ocorrência.");
  let saved=0;const failures=[];
  for(const file of files){
   const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,""),path=currentProfile.company_id+"/"+propertyId+"/"+currentUser.id+"/"+occurrence.data.id+"/"+crypto.randomUUID()+"."+ext;
   const up=await sb.storage.from("property-media").upload(path,file,{upsert:false,contentType:file.type});
   if(up.error){failures.push(file.name+": "+up.error.message);continue}
   const ins=await sb.from("property_media").insert({company_id:currentProfile.company_id,property_id:propertyId,media_type:file.type.startsWith("video/")?"video":"image",title:("[OCORRÊNCIA] "+kind+" · "+description).slice(0,1000),storage_path:path,file_name:file.name,mime_type:file.type,size_bytes:file.size,uploaded_by:currentUser.id,service_id:serviceId,occurrence_id:occurrence.data.id});
   if(ins.error){await sb.storage.from("property-media").remove([path]);failures.push(file.name+": "+ins.error.message)}else saved++;
  }
  if(saved){
   const recipientsQ=await sb.from("profiles").select("id").eq("company_id",currentProfile.company_id).in("role",["admin","supervisor"]);
   const recipients=[...new Set((recipientsQ.data||[]).map(p=>p.id).filter(id=>id&&id!==currentUser.id))];
   if(recipients.length)await sb.from("notifications").insert(recipients.map(recipient_id=>({company_id:currentProfile.company_id,recipient_id,title:"Nova ocorrência no serviço",body:kind+" · "+description.slice(0,180),severity:"warning",related_object_type:"occurrence",related_object_id:occurrence.data.id})));
   toast("Ocorrência guardada com "+saved+" ficheiro(s)."+(failures.length?" Falhas: "+failures.join("; "):""));
   await viewService(serviceId);
  }else toast("A ocorrência foi criada, mas os anexos falharam: "+failures.join("; "));
 }catch(err){toast("Não foi possível guardar a ocorrência: "+(err?.message||String(err)))}
 finally{if(button&&button.isConnected){button.disabled=false;button.textContent="Guardar ocorrência e anexos"}}
}
async function viewService(id){
 openModal("Ficha del servicio",'<div class="notice">Cargando ficha del servicio…</div>');
 const serviceModal=$("modal");if(serviceModal)serviceModal.dataset.romanoServiceDetail="1";
 try{
 if(demoMode){
  const x=DEMO_SERVICES.find(s=>s.id===id);if(!x){toast("Servicio demo no encontrado");return}
  const prop=DEMO_PROPERTIES.find(p=>p.id===x.property_id),client=DEMO_CLIENTS.find(cl=>cl.id===x.client_id);
  let note={};try{note=JSON.parse(x.notes||"{}")}catch(e){}
  const items=x.requested_items||[];
  const itemHtml=items.length?items.map(i=>["employee","maintenance_technician"].includes(role())?"<div class='line-item'><span>"+esc(i.name)+" × "+esc(i.quantity||1)+"</span></div>":"<div class='line-item'><span>"+esc(i.name)+" × "+esc(i.quantity||1)+"</span><b>"+masterMoney((i.unit_price||0)*(i.quantity||1))+"</b></div>").join(""):"<div class='empty'>Sin adicionales.</div>";
  const demoAdvanceButton=x.status!=="completed"&&x.status!=="cancelled"?("<div class=\"notice\" style=\"margin-top:12px\"><strong>⚡ Solicitud de adelanto</strong><br>Puede probar aquí el flujo de check-in adelantado.</div><div class=\"actions\"><button class=\"btn gold\" onclick=\"requestServiceAdvance('"+x.id+"')\">⚡ Cambiar horario de check-in</button></div>"):"";
  openModal("Ficha del servicio · DEMOSTRACIÓN",
   "<div class='demo-flag'>DATOS FICTICIOS · NO PRODUCCIÓN</div><div class='master-hero'><h1>"+esc(x.code)+"</h1><p>"+esc(client?.name||"")+" · "+esc(prop?.name||"")+"</p><div class='master-sign'>"+esc(x.service_type)+" · "+esc(x.typology)+" · "+esc(statusNames[x.status]||x.status)+"</div></div>"+
   "<div class='two'><div><small class='muted'>Cliente</small><p><strong>"+esc(client?.name||"—")+"</strong></p></div><div><small class='muted'>Apartamento</small><p>"+esc(prop?.name||"—")+"</p></div><div><small class='muted'>Limpieza</small><p>"+esc(x.service_type||"—")+"</p></div><div><small class='muted'>Tipología</small><p>"+esc(x.typology||"—")+"</p></div></div>"+
   "<div class='panel' style='margin-top:12px'><div class='panel-head'><h3>Ropa · lavandería · amenities</h3></div>"+itemHtml+"<div class='line-item'><span>Lavandería</span><b>"+(x.laundry?"Sí":"No")+"</b></div><div class='line-item'><span>Kit de bienvenida</span><b>"+(x.welcome_kit?"Sí · "+x.welcome_kit_quantity+" · "+masterMoney(x.welcome_kit_value):"No")+"</b></div></div>"+
   "<div class='panel' style='margin-top:12px'><div class='panel-head'><h3>Mantenimiento</h3></div><div class='line-item'><span>"+esc(note.maintenance==="none"?"No":note.maintenance||"No")+"</span><b>"+(note.maintenance==="other"?masterMoney(items.find(i=>i.category==="maintenance")?.unit_price||0):"—")+"</b></div><p class='muted'>"+esc(note.maintenance_note||"Sin observaciones de mantenimiento.")+"</p></div>"+
   "<div class='panel' style='margin-top:12px'><div class='panel-head'><h3>Observaciones</h3></div><p>"+esc(x.instructions||"Sin observaciones.")+"</p><div class='notice'><b>Observaciones finales:</b><br>"+esc(note.final_observations||"Sem observaciones finales.")+"</div></div>"+demoAdvanceButton
  );return;
 }
 const r=["employee","maintenance_technician"].includes(role())
  ? await sb.rpc("employee_service_detail",{p_service_id:id})
  : await sb.from("services").select("*").eq("id",id).single();
 if(r.error){toast(r.error.message);return}
 const x=["employee","maintenance_technician"].includes(role())?(Array.isArray(r.data)?r.data[0]:r.data):r.data;
 if(!x){toast("Servicio no disponible para este funcionario.");return}window.__romanoServiceVersions=window.__romanoServiceVersions||{};window.__romanoServiceVersions[id]=x.updated_at;
 let checklist=[];try{checklist=await ensureCleaningChecklist(x)}catch(err){console.warn("Checklist:",err)}
 const [media,dispatch,clientQ,propQ,auditQ,eventsQ,archiveMedia]=await Promise.all([
  sb.from("service_media").select("id,media_type,file_name,storage_path,created_at,review_opened_at,reviewed_by").eq("service_id",id).order("created_at",{ascending:false}).limit(60),
  sb.from("service_dispatch_attempts").select("id,employee_id,response,expires_at,distance_m,responded_at,reason").eq("service_id",id).order("created_at",{ascending:false}).limit(10),
  sb.from("clients").select("id,name,profile_id,phone").eq("id",x.client_id).maybeSingle(),
  sb.from("properties").select("id,name,code,address,postal_code,city,country,latitude,longitude,photo_url,key_location,key_deposit_address,key_deposit_code,exterior_door_code,entry_instructions,beds_single,beds_double").eq("id",x.property_id).maybeSingle(),
  sb.from("audit_logs").select("id,actor_id,action,metadata,created_at").eq("object_type","service").eq("object_id",id).order("created_at",{ascending:false}).limit(20),
  sb.from("service_events").select("id,event_type,metadata,created_at,actor_id").eq("service_id",id).order("created_at",{ascending:false}).limit(40),
  sb.from("property_media").select("id,media_type,file_name,storage_path,title,created_at,archive_group_id,archive_group_name").eq("service_id",id).eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(20)
 ]);
 const client=clientQ.data,prop=propQ.data;
 const auditRows=auditQ?.data||[];
 const serviceEventRows=eventsQ?.data||[];
 const lastCleaningObservation=serviceEventRows.find(e=>e.event_type==="cleaning_work_observation_saved")?.metadata?.observation||"";
 const serviceArchiveHtml=await renderServiceArchiveEvidence(archiveMedia.data||[]);
 const actorIds=[...new Set(auditRows.map(a=>a.actor_id).filter(Boolean))];
 const dispatchEmployeeIds=[...new Set((dispatch.data||[]).map(d=>d.employee_id).filter(Boolean))];
 const nameIds=[...new Set([...actorIds,...dispatchEmployeeIds,x.assigned_employee_id].filter(Boolean))];
 let actorNames={};
 if(nameIds.length){const aq=await sb.from("profiles").select("id,full_name,email,role").in("id",nameIds);(aq.data||[]).forEach(a=>actorNames[a.id]=a.full_name||a.email||"Usuario");}
 const canUpdate=["admin","supervisor","employee","maintenance_technician"].includes(role());
 const isPendingAdmin=role()==="supervisor"&&["requested","scheduled"].includes(x.status)&&!x.accepted_at;
 const isPendingAdminDirect=role()==="admin"&&["requested","scheduled"].includes(x.status)&&!x.assigned_employee_id;
 const canClientAdvance=role()==="client" && !["completed","cancelled"].includes(x.status);
 const adminDirectAssignmentButton=isPendingAdminDirect?'<div class="actions" style="margin-top:12px"><button class="btn gold" onclick="openServiceAssignment(\''+x.id+'\')">DESIGNAR FUNCIONARIO</button></div>':"";
 const canEditService=["admin","supervisor","client"].includes(role())&&["requested","scheduled"].includes(x.status);
 const editServiceButton=canEditService?'<div class="actions" style="margin-top:12px"><button class="btn gold" type="button" onclick="openEditService(\''+x.id+'\')">✎ Editar serviço</button></div>':"";
 const clientAdvanceButton=canClientAdvance?'<div class="notice" style="margin-top:12px"><strong>¿Necesita este servicio antes?</strong><br>Puede solicitar un adelanto para este apartamento. El supervisor y el administrador recibirán una alerta visul y sonora para decidir.</div><div class="actions"><button class="btn gold" onclick="requestServiceAdvance(\''+x.id+'\')">⚡ Cambiar horario de check-in</button></div>':"";
 
const timerPanelHtml=await renderCleaningTimerPanel(x,id);
const occurrenceHistoryHtml=await renderServiceOccurrenceHistory(id); const occurrenceFormHtml=renderServiceOccurrenceForm(x);
const approvalQ=await sb.from('service_client_approvals').select('approved_at,approved_by').eq('service_id',id).maybeSingle(); const clientApprovalHtml=renderClientCleaningApproval(x,media.data||[],approvalQ.data||null); const cleaningFlowHtml=renderCleaningFlow(x,checklist,media.data||[]); const maintenanceFlowHtml=renderMaintenanceEmployeeFlow(x,media.data||[]); const invoiceDocs=(media.data||[]).filter(m=>m.media_type==="invoice_document");
 const invoiceSigned=invoiceDocs.length?await sb.storage.from("service-media").createSignedUrls(invoiceDocs.map(m=>m.storage_path),600):{data:[],error:null};const invoiceUrls=Object.fromEntries((invoiceSigned.data||[]).map(u=>[u.path,u.signedUrl]));const invoiceHtml=invoiceDocs.map(m=>'<div class="line"><span>📄 <b>'+esc(m.file_name)+'</b><br><small>'+esc(new Date(m.created_at).toLocaleString("pt-PT"))+'</small></span><button class="btn" data-url="'+esc(invoiceUrls[m.storage_path]||"") + '" onclick="openEvidenceFile(this.dataset.url)">Abrir</button></div>');
 const mediaTitle=isCleaningServiceType(x.service_type)?"Fotos / evidencias de limpieza":"Fotos / vídeos del mantenimiento"; const mediaHint=isCleaningServiceType(x.service_type)?"Supervisor y Administrador deben abrirlas una a una.":"Estas evidencias quedan visibles para el cliente cuando el mantenimiento termina.";
 openModal((isPendingAdmin||isPendingAdminDirect)?"Pedido recibido · "+esc(x.code):"Ficha del servicio",
  (isPendingAdmin?'<div class="notice"><strong>Pedido recibido</strong><br>Revise los datos antes de aceptar. La aceptación quedará registrada en su perfil.</div>':isPendingAdminDirect?'<div class="notice"><strong>Administración · control operativo</strong><br>Puede enviar este servicio directamente al funcionario adecuado. El funcionario seguirá teniendo que aceptar el llamado.</div>':"")+
  '<div class="two"><div><small class="muted">Cliente</small><p><strong>'+esc(client?.name||"—")+'</strong></p></div><div><small class="muted">Propriedade / apartamento</small><p>'+esc(prop?.name||"—")+(prop?.code?" · "+esc(prop.code):"")+'</p></div><div><small class="muted">Código</small><p><strong>'+esc(x.code)+'</strong></p></div><div><small class="muted">Tipo de serviço</small><p>'+esc(x.service_type||"—")+'</p></div><div><small class="muted">Tipología</small><p>'+esc(x.typology||"—")+'</p></div><div><small class="muted">Prioridade</small><p>'+esc(x.priority||"—")+'</p></div><div><small class="muted">Data / hora</small><p>'+esc(x.scheduled_at?new Date(x.scheduled_at).toLocaleString("es-ES"):"—")+'</p></div><div><small class="muted">Estado</small><p><span class="status">'+esc(statusNames[x.status]||x.status||"—")+'</span></p></div></div>'+
  (prop?renderServicePropertyAccessHtml(prop):"")+(isCleaningServiceType(x.service_type)
   ? '<div class="field"><label>Observações do trabalho realizado</label><textarea id="serviceCleaningObservation" rows="4" '+((["employee","supervisor","admin"].includes(role())&&(role()!=="employee"||x.assigned_employee_id===currentUser.id||window.__romanoCleaningTeamMember===true)&&!["completed","supervision_pending","cancelled","approved","supervised","rejected"].includes(x.status))?"":"readonly")+' maxlength="4000" placeholder="Registe o trabalho realizado, problemas encontrados ou detalhes para o Supervisor.">'+esc(lastCleaningObservation)+'</textarea>'+((["employee","supervisor","admin"].includes(role())&&(role()!=="employee"||x.assigned_employee_id===currentUser.id||window.__romanoCleaningTeamMember===true)&&!["completed","supervision_pending","cancelled","approved","supervised","rejected"].includes(x.status))?'<button type="button" class="btn gold" style="margin-top:8px" onclick="saveCleaningWorkObservation(\''+x.id+'\')">Guardar observações</button>':"")+'</div>'
   : '<div class="field"><label>Descrição / observações</label><textarea id="serviceInstructionsEdit" '+((["maintenance_technician","supervisor","admin"].includes(role())&&(role()!=="maintenance_technician"||x.assigned_employee_id===currentUser.id)&&!["completed","cancelled","approved","supervised"].includes(x.status))?"":"readonly")+' placeholder="Escreva o trabalho realizado, observações ou problemas encontrados">'+esc(x.instructions||"")+'</textarea>'+((["maintenance_technician","supervisor","admin"].includes(role())&&(role()!=="maintenance_technician"||x.assigned_employee_id===currentUser.id)&&!["completed","cancelled","approved","supervised"].includes(x.status))?'<button type="button" class="btn gold" style="margin-top:8px" onclick="saveMaintenanceObservation(\''+x.id+'\')">Guardar observações</button>':"")+'</div>')+
  (isPendingAdmin?'<div class="actions" style="margin-top:12px"><button class="btn gold" onclick="acceptServiceRequest(\''+x.id+'\');closeModal()">✓ ACEITAR PEDIDO</button><button class="btn" onclick="rejectServiceRequest(\''+x.id+'\');closeModal()">✕ RECUSAR</button></div>':"")+editServiceButton+adminDirectAssignmentButton+clientAdvanceButton+timerPanelHtml+cleaningFlowHtml+maintenanceFlowHtml+
  '<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Pedido y adicionales</h3></div><div id="serviceItemsPremium">'+renderServiceItemsPremium([...(x.requested_items||[]),...(x.additional_items||[])],["employee","maintenance_technician"].includes(role()))+'</div></div>'+
  (["employee","maintenance_technician"].includes(role())&&x.assigned_employee_id===currentUser.id&&x.status==="scheduled"&&isCleaningServiceType(x.service_type)?'<div class="actions" style="margin-top:12px"><button class="btn gold" onclick="acceptAssignedService(\''+x.id+'\');closeModal()">✓ ACEPTAR SERVICIO</button></div>':"")+
 renderServiceStatusActions(x)+clientApprovalHtml+
  (privateMaintenanceServiceType(x.service_type)?'<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Faturas, notas e comprovativos</h3><span class="pill">'+invoiceDocs.length+' documento(s)</span></div><div class="field"><label>Anexar faturas/notas deste serviço</label><input id="serviceInvoiceFiles" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,application/pdf,image/*"><button class="btn gold" type="button" style="margin-top:8px" onclick="uploadMaintenanceInvoices(\''+x.id+'\')">Guardar documentos</button></div>'+(invoiceHtml.join("")||'<div class="empty">Ainda não há faturas ou notas anexadas.</div>')+'</div>':"")+
  renderMaintenanceBillingSummary(x)+
  renderServiceFinancialHistory(x)+
  occurrenceFormHtml+occurrenceHistoryHtml+
  '<div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Dispatch</h3><span class="pill">5 min</span></div>'+
 (x.assigned_employee_id?'<div class="notice" style="margin-bottom:10px"><strong>👤 Designado:</strong> '+esc(actorNames[x.assigned_employee_id]||"Funcionario/Técnico")+(["on_the_way","in_progress","completed","supervision_pending","supervised","approved"].includes(x.status)?"<br><small>✓ El profesional aceptó el servicio.</small>":"<br><small>⏳ Designación enviada · pendiente de aceptación.</small>")+'</div>':"")+
 (Object.values((dispatch.data||[]).reduce((acc,d)=>{const k=d.employee_id||d.id;if(!acc[k]||new Date(d.created_at||d.expires_at||0)>new Date(acc[k].created_at||acc[k].expires_at||0))acc[k]=d;return acc;},{})).map(d=>'<div class="line"><span><strong>'+esc(actorNames[d.employee_id]||"Funcionario/Técnico")+'</strong><br><small>'+esc(d.response||"pendiente")+' · '+esc(d.distance_m?Math.round(d.distance_m)+" m":"distancia no disponible")+'</small></span><span>'+esc(d.expires_at?new Date(d.expires_at).toLocaleTimeString("es-ES"):"—")+'</span></div>').join("")||'<div class="empty">Sin intentos.</div>')+'</div></div><div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Historial · quién creó y modificó</h3></div>'+renderServiceAudit(auditRows,actorNames)+'</div><div class="panel" style="margin-top:12px"><div class="panel-head"><div><h3>'+mediaTitle+'</h3><div class="muted">'+((media.data||[]).filter(m=>["photo","video"].includes(m.media_type)).length)+' evidencias · '+mediaHint+'</div></div></div>'+( ["admin","supervisor"].includes(role()) && isCleaningServiceType(x.service_type) ? '<div class="actions" style="margin:10px 0"><button class="btn" type="button" onclick="openServiceMediaGallery(\''+x.id+'\')">▦ Ver todas as evidências</button><button class="btn gold" type="button" onclick="shareServicePhotosWhatsApp(\''+x.id+'\',\''+esc(client?.name||'Cliente')+'\',\''+esc(client?.phone||'')+'\',\''+esc(x.code||'')+'\')">↗ Enviar fotos no WhatsApp</button></div>' : '')+'<input type="file" id="serviceMediaFile" multiple accept="image/*,video/*" onchange="uploadServiceMedia(&#39;'+x.id+'&#39;)" style="display:none"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0"><label for="serviceMediaFile" class="btn gold" style="cursor:pointer">📷 Seleccionar todas las fotos / vídeos</label><span class="muted">'+((media.data||[]).filter(m=>m.media_type==="photo").length)+' fotos · '+((media.data||[]).filter(m=>["photo","video"].includes(m.media_type)).length)+' evidencias</span></div>'+((role()==="maintenance_technician")?'<div class="notice" style="margin-bottom:10px">📷 Para finalizar, añada y guarde al menos 5 fotos/vídeos del trabajo en “Añadir fotos / vídeos”. Los archivos de “Faturas, notas y comprobantes” son documentos separados y no cuentan como evidencia del trabajo.</div>':"")+renderTechnicianFinishButton(x)+'</div><div class="panel" style="margin-top:12px"><div class="panel-head"><h3>Arquivo permanente deste serviço</h3><span class="pill">'+(archiveMedia.data||[]).length+' ficheiro(s)</span></div>'+serviceArchiveHtml+'</div>');
 }catch(err){
   const msg=err?.message||String(err||"No se pudo cargar la ficha del servicio.");
   const modalBody=$("modalBody");
   if(modalBody) modalBody.innerHTML='<div class="msg">No se pudo cargar la ficha del servicio.<br><small>'+esc(msg)+'</small></div>';
   toast("No se pudo abrir la ficha: "+msg);
 }
}
function openEditService(id){
 if(!["admin","supervisor","client"].includes(role())){toast("Sem permissão para editar este serviço.");return}
 (async()=>{
  const q=await sb.from("services").select("id,code,client_id,property_id,service_type,typology,pricing_code,agreed_amount,status,priority,scheduled_at,instructions,requested_items,additional_items,notes,company_id,tax_country").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
  if(q.error||!q.data){toast("Não foi possível carregar o serviço para edição.");return}
  const x=q.data;
  if(!["requested","scheduled"].includes(x.status)){toast("Só é possível editar serviços aguardando confirmação ou programados.");return}
  if(role()==="client"){const own=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(own.error||!own.data||own.data.id!==x.client_id){toast("Só pode editar os seus próprios serviços.");return}}
  const d=new Date(x.scheduled_at),local=new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16);
  let notes={};try{notes=JSON.parse(x.notes||"{}")}catch(e){}
  const isMaintenance=privateMaintenanceServiceType(x.service_type);
  const props=role()==="client"?((await sb.from("properties").select("id,name,code").eq("client_id",x.client_id).eq("company_id",currentProfile.company_id).order("name")).data||[]):((await sb.from("properties").select("id,name,code").eq("company_id",currentProfile.company_id).order("name")).data||[]);
  const propertyOptions=props.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===x.property_id?'selected':'')+'>'+esc((p.code?p.code+" · ":"")+p.name)+'</option>').join("");
  const requested=Array.isArray(x.requested_items)?x.requested_items:[];
  const additional=Array.isArray(x.additional_items)?x.additional_items:[];
  const allItems=[...requested,...additional];
  const itemRows=allItems.map((it,i)=>'<div class="two edit-service-item" data-item-index="'+i+'"><div class="field"><label>Item '+(i+1)+' · nome</label><input class="edit-item-name" value="'+esc(it.name||it.code||"")+'"></div><div class="field"><label>Quantidade × preço unitário</label><div class="two"><input class="edit-item-qty" type="number" min="0" step="1" value="'+Math.max(0,Number(it.quantity||1))+'"><input class="edit-item-price" type="number" min="0" step="0.01" value="'+Math.max(0,Number(it.unit_price||0))+'"></div></div></div>').join("");
  openModal("Editar todos os dados · "+esc(x.code),
   '<div class="notice">Edite os dados do serviço, itens e valores. O histórico será preservado. Só é permitido editar antes de o serviço começar.</div>'+
   '<div class="field"><label>Imóvel / apartamento</label><select id="editServiceProperty">'+propertyOptions+'</select></div>'+
   '<div class="two"><div class="field"><label>Tipo de serviço</label><input id="editServiceType" value="'+esc(x.service_type||"")+'" readonly></div><div class="field"><label>Tipologia / código</label><input id="editServiceTypology" value="'+esc(x.typology||"")+'"></div></div>'+
   '<div class="two"><div class="field"><label>Data e hora</label><input id="editServiceDate" type="datetime-local" value="'+esc(local)+'" required></div><div class="field"><label>Prioridade</label><select id="editServicePriority"><option value="normal" '+(x.priority==="normal"?"selected":"")+'>Normal</option><option value="high" '+(x.priority==="high"?"selected":"")+'>Alta</option><option value="urgent" '+(x.priority==="urgent"?"selected":"")+'>Urgente</option></select></div></div>'+
   '<div class="field"><label>Valor acordado (se aplicável)</label><input id="editServiceAmount" type="number" min="0" step="0.01" value="'+(x.agreed_amount==null?"":Number(x.agreed_amount))+'"><small class="muted">Para serviços calculados por itens, os totais serão recalculados a partir dos itens abaixo.</small></div>'+
   '<div class="panel"><div class="panel-head"><h3>Itens do serviço</h3></div><div id="editServiceItems">'+(itemRows||'<div class="empty">Este serviço não tem itens registados.</div>')+'</div><button type="button" class="btn" onclick="addEditServiceItem()">＋ Adicionar item</button></div>'+
   '<div class="field"><label>Observações / instruções</label><textarea id="editServiceInstructions" rows="4">'+esc(x.instructions||"")+'</textarea></div>'+
   '<div class="field"><label>Notas internas do serviço</label><textarea id="editServiceNotes" rows="3">'+esc(notes.notes||notes.description||"")+'</textarea></div>'+
   '<div class="actions"><button class="btn gold" type="button" onclick="saveEditedService(\''+x.id+'\')">Guardar todas as alterações</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div>');
 })().catch(e=>toast("Erro ao abrir edição: "+(e?.message||e)));
}
function addEditServiceItem(){
 const box=$("editServiceItems");if(!box)return;
 const i=box.querySelectorAll(".edit-service-item").length;
 const row=document.createElement("div");row.className="two edit-service-item";row.dataset.itemIndex=String(i);
 row.innerHTML='<div class="field"><label>Item '+(i+1)+' · nome</label><input class="edit-item-name" value=""></div><div class="field"><label>Quantidade × preço unitário</label><div class="two"><input class="edit-item-qty" type="number" min="0" step="1" value="1"><input class="edit-item-price" type="number" min="0" step="0.01" value="0"></div></div>';
 box.appendChild(row);
}
async function saveEditedService(id){
 if(!["admin","supervisor","client"].includes(role())){toast("Sem permissão para editar este serviço.");return}
 const date=new Date($("editServiceDate")?.value||"");
 if(Number.isNaN(date.getTime())){toast("Introduza uma data e hora válidas.");return}
 if(date.getTime()<Date.now()-60000){toast("A data do serviço não pode estar no passado.");return}
 const current=await sb.from("services").select("id,client_id,property_id,status,requested_items,additional_items,notes,service_type").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(current.error||!current.data){toast("Não foi possível validar o serviço.");return}
 if(!["requested","scheduled"].includes(current.data.status)){toast("O serviço já começou ou foi finalizado e não pode ser editado por este formulário.");return}
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(own.error||!own.data||own.data.id!==current.data.client_id){toast("Só pode editar os seus próprios serviços.");return}}
 const propertyId=$("editServiceProperty")?.value||current.data.property_id;
 const prop=await sb.from("properties").select("id,client_id").eq("id",propertyId).eq("company_id",currentProfile.company_id).maybeSingle();
 if(prop.error||!prop.data||prop.data.client_id!==current.data.client_id){toast("O imóvel selecionado não pertence ao cliente deste serviço.");return}
 const items=[];
 document.querySelectorAll("#editServiceItems .edit-service-item").forEach(row=>{const name=row.querySelector(".edit-item-name")?.value.trim();if(!name)return;items.push({category:"additional",code:"EDITED",name,quantity:Math.max(0,Number(row.querySelector(".edit-item-qty")?.value||0)),unit_price:Math.max(0,Number(row.querySelector(".edit-item-price")?.value||0)),tax:false})});
 const amountField=$("editServiceAmount")?.value;
 const amount=amountField===""||amountField==null?null:Math.max(0,Number(amountField));
 const priority=$("editServicePriority")?.value||"normal",instructions=$("editServiceInstructions")?.value.trim()||null,typology=$("editServiceTypology")?.value.trim()||null;
 let notes={};try{notes=JSON.parse(current.data.notes||"{}")}catch(e){}
 notes.notes=$("editServiceNotes")?.value.trim()||null;
 const u=await sb.from("services").update({property_id:propertyId,typology,scheduled_at:date.toISOString(),priority,instructions,agreed_amount:amount,requested_items:items,additional_items:[],notes:JSON.stringify(notes),updated_by:currentUser.id,updated_at:new Date().toISOString()}).eq("id",id).eq("company_id",currentProfile.company_id).in("status",["requested","scheduled"]);
 if(u.error){toast("Não foi possível guardar: "+u.error.message);return}
 await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:id,actor_id:currentUser.id,event_type:"service_edited",metadata:{scheduled_at:date.toISOString(),priority,property_id:propertyId,typology,edited_by_role:role(),items_count:items.length}});
 closeModal();toast("Alterações guardadas.");renderServicesMaster();
}

async function saveCleaningWorkObservation(id){
 const box=$("serviceCleaningObservation");if(!box)return;
 const observation=box.value.trim();
 if(!observation){toast("Escreva uma observação antes de guardar.");return}
 const r=await sb.rpc("save_cleaning_work_observation",{p_service_id:id,p_observation:observation});
 if(r.error){toast("Não foi possível guardar as observações: "+r.error.message);return}
 toast("Observações guardadas no histórico do serviço.");
 await viewService(id);
}
async function saveMaintenanceObservation(id){
 if(role()!=="maintenance_technician"){toast("Só o técnico atribuído pode editar estas observações.");return}
 const box=$("serviceInstructionsEdit");if(!box)return;
 const q=await sb.from("services").select("id,assigned_employee_id,status").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error){toast("Não foi possível validar o serviço: "+q.error.message);return}
 if(q.data.assigned_employee_id!==currentUser.id||["completed","cancelled","approved","supervised"].includes(q.data.status)){toast("Este serviço já não permite editar observações.");return}
 const u=await sb.from("services").update({instructions:box.value.trim()}).eq("id",id).eq("company_id",currentProfile.company_id).eq("assigned_employee_id",currentUser.id);
 if(u.error){toast("Não foi possível guardar as observações: "+u.error.message);return}
 toast("Observações guardadas.");
}
async function setServiceStatusPremium(id,status){
 const sr=await sb.from("services").select("id,service_type,assigned_employee_id,status").eq("id",id).single();
 if(sr.error){toast(sr.error.message);return}
 const currentStatus=sr.data.status;
 if(["completed","approved","supervised","cancelled","rejected","returned","supervision_pending"].includes(currentStatus)&&status!==currentStatus){
   toast("Este servicio ya está verificado/finalizado y no puede volver atrás.");return;
 }
 if(status==="completed"){
   if(isCleaningServiceType(sr.data.service_type)){
     if(["employee","maintenance_technician"].includes(role())){toast("La limpieza no puede finalizarse desde el perfil funcionario. Complete checklist + fotos y solicite la supervisión.");return}
     if(["admin","supervisor"].includes(role())){await approveCleaningService(id);return}
   }else if(["admin","supervisor","maintenance_technician"].includes(role())&&(["admin","supervisor"].includes(role())||sr.data.assigned_employee_id===currentUser.id)){
     const evidence=await sb.from("service_media").select("id").eq("service_id",id).in("media_type",["photo","image","video"]).limit(5);
     if(evidence.error){toast("No se pudieron verificar las fotos del mantenimiento: "+evidence.error.message);return}
     if((evidence.data||[]).length<5){toast("Para finalizar el mantenimiento, adjunte al menos 5 fotos o vídeos del trabajo. Actualmente: "+(evidence.data||[]).length+"/5.");return}
     const done=await sb.rpc("employee_finish_maintenance_service",{p_service_id:id});
     if(done.error){toast(String(done.error.message||"No se pudo finalizar el mantenimiento"));return}
     toast("✓ Mantenimiento finalizado. El cliente ha sido notificado y podrá ver las evidencias.");
     const page=window.__romanoCurrentPage;
     closeModal();
     if(page==="service_journey")await renderServiceJourneyBoard();
     else if(page==="journey")await renderJourneyMaster();
     else await renderServicesMaster();
     updateOfflineIndicator();
     return;
   }
 }
 if(["employee","maintenance_technician","admin","supervisor"].includes(role())&&(["admin","supervisor"].includes(role())||sr.data.assigned_employee_id===currentUser.id)&&["on_the_way","in_progress","paused"].includes(status)){
   clearServiceActionError();
   let finalState=null;
   if(role()==="employee" && isCleaningServiceType(sr.data.service_type) && currentStatus==="on_the_way" && status==="in_progress"){
     const start=await sb.rpc("start_cleaning_service_timer",{p_service_id:id});
     if(start.error){
       const detail=[start.error.message,start.error.code,start.error.details,start.error.hint].filter(Boolean).join(" · ");
       serviceActionError("No se pudo iniciar la limpieza: "+detail);
       return;
     }
     const verifyStart=await sb.from("services").select("status,started_at,started_by,updated_at").eq("id",id).single();
     if(verifyStart.error||verifyStart.data?.status!=="in_progress"){
       serviceActionError("El servidor no confirmó el inicio de la limpieza. Estado actual: "+(statusNames[verifyStart.data?.status]||verifyStart.data?.status||"desconocido")+".");
       return;
     }
     finalState=verifyStart.data;
   }else{
     const now=new Date().toISOString();
     const patch={status,updated_at:now,updated_by:currentUser.id,updated_by_at:now,...(status==="in_progress"&&currentStatus!=="in_progress"?{started_at:now,started_by:currentUser.id}:{})};
     let direct=await sb.from("services").update(patch).eq("id",id).eq("status",currentStatus).select("status,started_at,started_by").maybeSingle();
     if(direct.error||!direct.data||direct.data.status!==status){
       const fallback=await sb.rpc("employee_transition_service_status",{p_service_id:id,p_next_status:status});
       if(fallback.error){
         serviceActionError("No se pudo cambiar el estado. "+(direct.error?.message||fallback.error?.message||"Operación no confirmada."));
         return;
       }
       const verifyRpc=await sb.from("services").select("status,started_at,started_by").eq("id",id).single();
       if(verifyRpc.error||verifyRpc.data?.status!==status){
         serviceActionError("El servidor no confirmó el nuevo estado. Estado actual: "+(statusNames[verifyRpc.data?.status]||verifyRpc.data?.status||"desconocido")+".");
         return;
       }
       finalState=verifyRpc.data;
     }else finalState=direct.data;
   }
   if(finalState.status!==status){serviceActionError("El estado no cambió.");return}
   if(status==="on_the_way"||status==="in_progress"){startServiceGPS(id)}
   if(status==="paused"||status==="completed"){stopServiceGPS()}
   toast("✓ Estado actualizado: "+(statusNames[status]||status));
   closeModal();if(window.__romanoCurrentPage==="service_journey")await renderServiceJourneyBoard();else if(window.__romanoCurrentPage==="journey")await renderJourneyMaster();else await renderServicesMaster();updateOfflineIndicator();return;
 }
 const now=new Date().toISOString(),patch={status,updated_at:now,updated_by:currentUser.id,updated_by_at:now};
 const cachedBase=window.__romanoServiceVersions?.[id]||null;
 if(!navigator.onLine){
   if(!cachedBase){toast("Abra la ficha del servicio antes de trabajar sin conexión.");return}
   await queueOfflineMutation("service_status",{service_id:id,status,started_at:status==="in_progress"?now:null,finished_at:status==="completed"?now:null},cachedBase);
   toast("Sin conexión · estado guardado para sincronizar");return;
 }
 const current=await sb.from("services").select("id,updated_at,status").eq("id",id).single();
 if(current.error){toast(current.error.message);return}
 const r=await sb.from("services").update(patch).eq("id",id).eq("updated_at",current.data.updated_at);
 if(r.error){if(networkError(r.error)){await queueOfflineMutation("service_status",{service_id:id,status,started_at:status==="in_progress"?now:null,finished_at:status==="completed"?now:null},current.data.updated_at);toast("Red interrumpida · estado puesto en cola")}else toast(r.error.message);return}
 toast("✓ Estado actualizado: "+(statusNames[status]||status));closeModal();await renderServicesMaster();updateOfflineIndicator();
}
async function romanoOptimizePhoto(file){
 if(!file.type.startsWith("image/")||file.type==="image/gif"||file.size<1800*1024)return file;
 try{
  const url=URL.createObjectURL(file);
  try{
   const img=new Image();img.decoding="async";img.src=url;
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject});
   const max=1920,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   if(scale===1&&file.size<3*1024*1024)return file;
   const canvas=document.createElement("canvas");
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   const ctx=canvas.getContext("2d",{alpha:false});ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.82));
   if(!blob||blob.size>=file.size)return file;
   return new File([blob],file.name.replace(/\.[^.]+$/,"")+".jpg",{type:"image/jpeg",lastModified:file.lastModified});
  }finally{URL.revokeObjectURL(url)}
 }catch(_){return file}
}

async function renderCleaningTimerPanel(service,id){
 if(!isCleaningServiceType(service.service_type))return "";
 const results=await Promise.all([
  sb.from("cleaning_service_timers").select("*").eq("service_id",id).maybeSingle(),
  sb.from("service_team_assignments").select("employee_profile_id,company_id").eq("service_id",id).eq("company_id",currentProfile.company_id),
  sb.from("employee_profiles").select("id,company_id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).eq("active",true).maybeSingle(),
  sb.from("cleaning_timer_extension_requests").select("id,minutes,reason,status").eq("service_id",id).order("created_at",{ascending:false})
 ]);
 const timer=results[0].data, ownProfile=results[2].data;
 const teamMember=!!ownProfile&&(results[1].data||[]).some(a=>a.employee_profile_id===ownProfile.id&&a.company_id===currentProfile.company_id);
 const worker=["employee","maintenance_technician"].includes(role())&&(service.assigned_employee_id===currentUser.id||teamMember);
 window.__romanoCleaningTeamMember=worker;
 const manager=["admin","supervisor"].includes(role());
 if(!worker&&!manager)return "";
 const requests=results[3].data||[];
 let html='<div class="panel" style="margin-top:12px;border:1px solid #d8c6a5"><div class="panel-head"><div><h3>⏱ Cronómetro compartido</h3><div class="muted">Un único tiempo para todo el equipo</div></div></div>';
 if(service.status==="scheduled"&&worker&&!service.accepted_at){
  html+='<div class="actions"><button class="btn gold" onclick="acceptAssignedService(\''+id+'\')">ACEITAR PEDIDO · INICIAR SERVIÇO</button></div>';
 }
 if(timer){
  const timerElapsedSeconds=timer.finished_at?Math.max(0,Math.floor((new Date(timer.finished_at)-new Date(timer.started_at))/1000)):Math.max(0,Math.floor((Date.now()-new Date(timer.started_at))/1000));
  const timerElapsedLabel=Math.floor(timerElapsedSeconds/3600).toString().padStart(2,"0")+":"+Math.floor(timerElapsedSeconds%3600/60).toString().padStart(2,"0")+":"+String(timerElapsedSeconds%60).padStart(2,"0");
  const evidenceQ=await sb.from("service_media").select("id,media_type,created_at").eq("service_id",id).in("media_type",["photo","video"]);
  const evidenceCount=(evidenceQ.data||[]).length;
  const timerOverdue=timer.status==="running"&&Date.now()>new Date(timer.started_at).getTime()+(Number(timer.base_minutes||0)+Number(timer.extra_minutes||0))*60000;
  html+='<div id="romanoCleaningTimerDisplay" style="font-size:38px;font-weight:800;text-align:center;padding:14px;color:'+(timerOverdue?'#c62828':'#9b7436')+';font-variant-numeric:tabular-nums">'+(timer.status==="finished"?timerElapsedLabel:"--:--")+'</div><div class="muted">'+Number(timer.base_minutes)+' min base + '+Number(timer.extra_minutes||0)+' min adicionales aprobados · '+(timer.status==="finished"?"Finalizado":"En marcha")+'</div>';
  if(timerOverdue)html+='<div id="romanoCleaningTimerAlert" style="margin-top:10px;padding:13px;border-radius:12px;background:#b71c1c;color:white;font-weight:800;text-align:center;animation:romanoTimerPulse 1s infinite alternate">🔴 TIEMPO EXCEDIDO · LIMPIEZA AÚN NO FINALIZADA</div>';
  if(timer.status==="finished")html+='<div style="margin-top:10px;padding:12px;border-radius:12px;background:#edf5ed;border:1px solid #b8d5b8"><b>Tiempo real registrado: '+timerElapsedLabel+'</b><div class="muted" style="margin-top:4px">Evidencias anexadas: '+evidenceCount+' fotos/vídeos · Inicio: '+new Date(timer.started_at).toLocaleString("es-ES")+' · Fin del cronómetro: '+new Date(timer.finished_at).toLocaleString("es-ES")+'</div></div>';
  if(timer.status==="running"&&worker)html+='<div class="actions"><button class="btn gold" onclick="finishCleaningTimer(\''+id+'\')">PARAR CRONÓMETRO</button><button class="btn" onclick="requestCleaningExtension(\''+id+'\',5)">+5 min</button><button class="btn" onclick="requestCleaningExtension(\''+id+'\',10)">+10 min</button><button class="btn" onclick="requestCleaningExtension(\''+id+'\',15)">+15 min</button></div>';
  if(timer.status==="running"&&manager)html+='<div class="actions" style="margin-top:8px"><button class="btn gold" onclick="addCleaningTimerTime(\''+id+'\')">＋ ACRESCENTAR TEMPO</button></div>';
  if(timer.status==="finished"&&worker&&service.status!=="supervision_pending")html+='<div class="actions"><button class="btn gold" onclick="requestCleaningSupervision(\''+id+'\')">SOLICITAR SUPERVISÃO</button></div>';
  startCleaningTimerTicker(timer);
 }else{
  html+='<div class="notice">T1: 35 min (1 persona) / 25 min (2 o más). T2: 45 / 30 min. T3: 60 / 40 min.</div>';
  if(worker&&["on_the_way","in_progress"].includes(service.status))html+='<div class="actions"><button class="btn gold" onclick="startCleaningTimer(\''+id+'\')">INICIAR CRONÓMETRO</button></div>';
 }
 if(requests.length){
  html+='<div style="margin-top:10px"><b>Solicitudes de tiempo adicional</b>';
  requests.forEach(r=>{html+='<div class="line"><span>+'+Number(r.minutes)+' min · '+esc(r.reason||"Sin motivo")+' · '+esc(r.status)+'</span>';
   if(manager&&r.status==="pending")html+='<span><button class="btn gold" onclick="reviewCleaningExtension(\''+r.id+'\',true,\''+id+'\')">Aprobar</button> <button class="btn" onclick="reviewCleaningExtension(\''+r.id+'\',false,\''+id+'\')">Rechazar</button></span>';
   html+='</div>';});
  html+='</div>';
 }
 return html+'</div>';
}
function prepareCleaningTimerAudio(){try{const C=window.AudioContext||window.webkitAudioContext;if(C){window.__romanoTimerAudio=window.__romanoTimerAudio||new C();if(window.__romanoTimerAudio.state==="suspended")window.__romanoTimerAudio.resume();}}catch(_){}}
function cleaningTimerBeep(isEnd){
 try{
  prepareCleaningTimerAudio();const ctx=window.__romanoTimerAudio;if(!ctx)return;
  const notes=isEnd?[660,880,660,880]:[880,660];let at=ctx.currentTime;
  notes.forEach(freq=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.frequency.value=freq;gain.gain.setValueAtTime(.001,at);gain.gain.exponentialRampToValueAtTime(.14,at+.03);gain.gain.exponentialRampToValueAtTime(.001,at+.18);osc.connect(gain);gain.connect(ctx.destination);osc.start(at);osc.stop(at+.2);at+=.24;});
 }catch(_){}
}
function startCleaningTimerTicker(timer){
 if(window.__romanoTimerInterval)clearInterval(window.__romanoTimerInterval);
 if(window.__romanoTimerSync)clearInterval(window.__romanoTimerSync);
 if(!timer)return;
 let activeTimer=timer;
 const tick=()=>{
  const started=new Date(activeTimer.started_at).getTime();
  const end=started+(Number(activeTimer.base_minutes||0)+Number(activeTimer.extra_minutes||0))*60000;
  const now=Date.now(),finished=activeTimer.status==="finished",overdue=!finished&&now>end;
  const elapsed=Math.max(0,Math.floor(((finished&&activeTimer.finished_at?new Date(activeTimer.finished_at).getTime():now)-started)/1000));
  const seconds=finished?elapsed:Math.max(0,Math.floor(Math.abs(end-now)/1000));
  const el=document.getElementById("romanoCleaningTimerDisplay");
  if(el){el.textContent=Math.floor(seconds/60).toString().padStart(2,"0")+":"+Math.floor(seconds%60).toString().padStart(2,"0");el.style.color=overdue?"#c62828":(finished?"#397344":"#9b7436");}
  let alert=document.getElementById("romanoCleaningTimerAlert");
  if(overdue&&!alert&&el){alert=document.createElement("div");alert.id="romanoCleaningTimerAlert";alert.style.cssText="margin-top:10px;padding:13px;border-radius:12px;background:#b71c1c;color:white;font-weight:800;text-align:center;animation:romanoTimerPulse 1s infinite alternate";alert.textContent="🔴 TEMPO EXCEDIDO · LIMPEZA AINDA NÃO FINALIZADA";el.insertAdjacentElement("afterend",alert);}
  if(!overdue&&alert)alert.remove();
  window.__romanoTimerAlarms=window.__romanoTimerAlarms||{};
  const key=activeTimer.service_id||activeTimer.id;
  if(!finished&&seconds>0&&seconds<=300&&!window.__romanoTimerAlarms[key+"_5"]){window.__romanoTimerAlarms[key+"_5"]=true;cleaningTimerBeep(false);}
  if(!finished&&overdue&&!window.__romanoTimerAlarms[key+"_overdue"]){window.__romanoTimerAlarms[key+"_overdue"]=true;cleaningTimerBeep(true);}
 };
 tick();if(activeTimer.status==="running"){window.__romanoTimerInterval=setInterval(tick,1000);window.__romanoTimerSync=setInterval(async()=>{const q=await sb.from("cleaning_service_timers").select("*").eq("service_id",activeTimer.service_id).maybeSingle();if(q.data){activeTimer=q.data;if(activeTimer.status!=="running"){clearInterval(window.__romanoTimerInterval);clearInterval(window.__romanoTimerSync);}tick();}},12000);}
}
async function startCleaningTimer(id){prepareCleaningTimerAudio();const r=await sb.rpc("start_cleaning_service_timer",{p_service_id:id});if(r.error){toast(r.error.message);return;}toast("Cronómetro compartido iniciado para todo el equipo.");await viewService(id);}
async function requestCleaningExtension(id,minutes){const reason=prompt("Motivo (opcional):")||"";const r=await sb.rpc("request_cleaning_timer_extension",{p_service_id:id,p_minutes:minutes,p_reason:reason});if(r.error){toast(r.error.message);return;}toast("Solicitud de extensión enviada.");await viewService(id);}
async function reviewCleaningExtension(requestId,approve,serviceId){const r=await sb.rpc("review_cleaning_timer_extension",{p_request_id:requestId,p_approve:approve});if(r.error){toast(r.error.message);return;}toast(approve?"Extensión aprobada.":"Extensión rechazada.");await viewService(serviceId);}

async function addCleaningTimerTime(id){const raw=prompt("Quantos minutos deseja acrescentar? (5 a 240, em múltiplos de 5)","30");if(raw===null)return;const minutes=Number(raw);if(!Number.isInteger(minutes)||minutes<5||minutes>240||minutes%5!==0){toast("Introduza entre 5 e 240 minutos, em múltiplos de 5.");return;}const reason=prompt("Motivo do tempo adicional:","Limpeza profunda");if(reason===null)return;const r=await sb.rpc("add_cleaning_timer_extension",{p_service_id:id,p_minutes:minutes,p_reason:reason});if(r.error){toast(r.error.message);return;}toast("Foram acrescentados "+minutes+" minutos ao cronómetro da equipa.");await viewService(id);}
async function finishCleaningTimer(id){
 const locks=window.__romanoCleaningActionLocks||(window.__romanoCleaningActionLocks={});
 const lockKey="finish:"+id;if(locks[lockKey])return;locks[lockKey]=true;
 try{
  const current=await sb.from("cleaning_service_timers").select("status").eq("service_id",id).maybeSingle();if(current.error)throw current.error;
  if(!current.data)throw new Error("Não foi encontrado o cronómetro deste serviço.");
  if(current.data.status!=="finished"){const r=await sb.rpc("finish_cleaning_service_timer",{p_service_id:id});if(r.error)throw r.error;}
  const verify=await sb.from("cleaning_service_timers").select("status,finished_at").eq("service_id",id).maybeSingle();if(verify.error)throw verify.error;
  if(verify.data?.status!=="finished"||!verify.data?.finished_at)throw new Error("A base de dados ainda não confirmou a paragem do cronómetro.");
  toast("✓ Cronómetro parado e tempo registado. Já pode solicitar supervisão.");await viewService(id);
 }catch(err){toast("Não foi possível parar o cronómetro: "+(err.message||String(err)));}
 finally{delete locks[lockKey]}
}

async function romanoRunLimited(items,limit,worker){
 const results=new Array(items.length);let next=0;
 const workers=Array.from({length:Math.min(Math.max(1,limit|0),items.length)},async()=>{
  while(true){const index=next++;if(index>=items.length)return;results[index]=await worker(items[index],index)}
 });
 await Promise.all(workers);return results;
}
async function uploadServiceMedia(serviceId){
 const input=$("serviceMediaFile"),files=Array.from(input?.files||[]);
 if(!files.length)return;
 if(input.dataset.uploading==="1"){toast("O envio deste lote já está em andamento.");return}
 input.dataset.uploading="1";input.disabled=true;
 let status=document.getElementById("serviceMediaUploadStatus");
 if(!status){status=document.createElement("div");status.id="serviceMediaUploadStatus";status.style.cssText="display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:9px;margin:10px 0";input.insertAdjacentElement("afterend",status)}
 status.innerHTML="";
 const cards=files.map(file=>{
  const url=URL.createObjectURL(file),card=document.createElement("div");
  card.style.cssText="border:1px solid #e5dac8;border-radius:10px;padding:7px;min-width:0;background:#fff";
  const visual=file.type.startsWith("video/")?'<video muted playsinline preload="metadata" style="width:100%;height:76px;object-fit:cover;border-radius:7px" src="'+url+'"></video>':file.type.startsWith("image/")?'<img loading="eager" style="width:100%;height:76px;object-fit:cover;border-radius:7px" src="'+url+'">':'<div style="height:76px;display:grid;place-items:center;font-size:25px">📄</div>';
  card.innerHTML=visual+'<div style="font-size:11px;overflow-wrap:anywhere;margin-top:5px">'+esc(file.name)+'</div><div class="muted" data-upload-state style="font-size:11px;margin-top:4px">A preparar…</div>';
  status.appendChild(card);return {file,card,url};
 });
 const uploaded=[];
 let failed=0,finished=0;
 try{
  // Todas as fotografias selecionadas começam a ser processadas e enviadas no mesmo lote.
  // Os registos da base de dados são gravados juntos, numa única operação.
  const results=await romanoRunLimited(cards,3,async item=>{
   const file=item.file,state=item.card.querySelector("[data-upload-state]");
   let lastError=null;
   for(let attempt=1;attempt<=3;attempt++){
    let path=null;
    try{
     if(state)state.textContent=attempt===1?"A preparar e enviar…":"A recuperar envio ("+attempt+"/3)…";
     const prepared=await romanoOptimizePhoto(file);
     const ext=(prepared.name.split(".").pop()||"bin").toLowerCase();
     const type=prepared.type.startsWith("video")?"video":prepared.type.startsWith("audio")?"audio":(prepared.type.includes("pdf")||prepared.type.includes("word")||prepared.type.includes("excel")||/\.(pdf|docx?|xlsx?)$/i.test(file.name))?"document":"photo";
     path=currentProfile.company_id+"/"+serviceId+"/"+crypto.randomUUID()+"."+ext;
     const up=await sb.storage.from("service-media").upload(path,prepared,{upsert:false,contentType:prepared.type||"application/octet-stream",cacheControl:"31536000"});
     if(up.error)throw up.error;
     const record={company_id:currentProfile.company_id,service_id:serviceId,uploaded_by:currentUser.id,media_type:type,storage_path:path,file_name:file.name,mime_type:file.type||prepared.type,size_bytes:prepared.size};
     uploaded.push({path,record,item});
     finished++;
     if(state)state.textContent="✓ Enviada · "+finished+"/"+cards.length;
     return {ok:true};
    }catch(err){
     lastError=err;
     if(path)await sb.storage.from("service-media").remove([path]).catch(()=>{});
     if(attempt<3)await new Promise(resolve=>setTimeout(resolve,500*attempt));
    }
   }
   failed++;
   if(state)state.textContent="Falhou · "+(lastError?.message||"erro no envio");
   return {ok:false,error:lastError};
  });
  if(uploaded.length){
   const ins=await sb.from("service_media").insert(uploaded.map(x=>x.record));
   if(ins.error){
    await sb.storage.from("service-media").remove(uploaded.map(x=>x.path));
    uploaded.forEach(x=>{const state=x.item.card.querySelector("[data-upload-state]");if(state)state.textContent="Falha ao registar · tente novamente"});
    throw ins.error;
   }
  }
  const ok=uploaded.length;
  toast(ok+" de "+files.length+" ficheiro(s) guardado(s)"+(failed?" · "+failed+" falha(s); selecione novamente apenas os ficheiros que falharam.":"."));
  if(ok)await viewService(serviceId);
 }catch(err){
  toast("Não foi possível concluir o lote: "+(err?.message||String(err)));
 }finally{
  cards.forEach(x=>URL.revokeObjectURL(x.url));
  if(input){input.disabled=false;input.dataset.uploading="0";input.value=""}
 }
}
async function downloadServiceMedia(path){
 const r=await sb.storage.from("service-media").createSignedUrl(path,300);
 if(r.error)toast(r.error.message);else window.open(r.data.signedUrl,"_blank","noopener")
}
function reloadCurrentPage(){const active=document.querySelector(".nav button.active");openPage(active?.dataset.page||"dashboard")}

function demoCalendarDateTimeValue(iso){
 const d=new Date(iso);if(Number.isNaN(d.getTime()))return "";
 const pad=n=>String(n).padStart(2,"0");
 return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())+"T"+pad(d.getHours())+":"+pad(d.getMinutes());
}
function demoCalendarWeekStart(date){
 const d=new Date(date);d.setHours(0,0,0,0);const day=d.getDay();d.setDate(d.getDate()-(day===0?6:day-1));return d;
}
function rpcCalendarStatusClass(status){
 if(status==="completed")return "green";
 if(status==="on_the_way")return "warm";
 if(status==="in_progress")return "";
 if(status==="rejected"||status==="cancelled")return "red";
 return "";
}
function rpcCalendarPhoto(property){
 return demoPropertyPhotoData(property?.id)||property?.photo_url||"";
}
function rpcCalendarServiceCard(s,property,client,employee,allowEdit){
 const photo=rpcCalendarPhoto(property),initial=esc((property?.name||"R").trim().charAt(0).toUpperCase());
 return '<div class="rpc-service-card" onclick="viewService(\''+s.id+'\')">'+
   '<div class="rpc-service-photo">'+(photo?'<img src="'+esc(photo)+'" alt="'+esc(property?.name||"Apartamento")+'">':'<div class="rpc-photo-fallback">'+initial+'</div>')+'</div>'+
   '<div class="rpc-service-body">'+
   '<div class="rpc-service-time">'+esc(romanoMadridTimeLabel(s.scheduled_at))+'</div>'+
   '<span class="rpc-service-status '+rpcCalendarStatusClass(s.status)+'">'+esc(statusNames[s.status]||s.status)+'</span>'+
   '<div class="rpc-service-code">'+esc(s.code)+'</div>'+
   '<div class="rpc-service-client">Cliente: '+esc(client?.name||"—")+'</div>'+
   '<div class="rpc-service-property">⌂ '+esc(property?.name||property?.code||"—")+'</div>'+
   '<div class="rpc-service-meta"><span>▱ '+esc(s.typology||"—")+'</span><span>'+esc(s.service_type||"—")+'</span></div>'+
   '<div class="rpc-service-meta">◉ '+esc(employee?.function_title||employee?.employee_code||s.employee_name||"Sin asignar")+'</div>'+
   '<div class="rpc-service-actions"><button type="button" class="btn" onclick="event.stopPropagation();viewService(\''+s.id+'\')">Ver servicio</button>'+
   (allowEdit?'<button type="button" class="btn gold" onclick="event.stopPropagation();editDemoCalendarService(\''+s.id+'\')">Editar</button>':"")+
   '</div></div></div>';
}
function renderDemoCalendar(monthOffset=0){
 const base=new Date();base.setDate(1);base.setHours(12,0,0,0);base.setMonth(base.getMonth()+Number(monthOffset||0));
 const year=base.getFullYear(),month=base.getMonth();
 const first=new Date(year,month,1,12,0,0);
 const gridStart=new Date(first);gridStart.setDate(first.getDate()-((first.getDay()+6)%7));
 const days=Array.from({length:42},(_,i)=>{const d=new Date(gridStart);d.setDate(gridStart.getDate()+i);return d});
 const monthLabel=first.toLocaleDateString("es-ES",{month:"long",year:"numeric"});
 const todayKey=new Date().toLocaleDateString("sv-SE");
 let h='<div class="rpc-calendar"><div class="rpc-calendar-head"><div class="rpc-calendar-title"><div class="rpc-calendar-icon">▦</div><div><h2>Calendario de Servicios</h2><p>Visualiza, gestiona y haz seguimiento de todos tus servicios</p></div></div><div class="rpc-calendar-actions"><button class="btn" type="button" onclick="renderDemoCalendar('+(Number(monthOffset)-1)+')">‹</button><span class="rpc-week-label">'+esc(monthLabel.charAt(0).toUpperCase()+monthLabel.slice(1))+'</span><button class="btn" type="button" onclick="renderDemoCalendar('+(Number(monthOffset)+1)+')">›</button><button class="btn gold" type="button" onclick="renderDemoCalendar(0)">Hoy</button></div></div><div class="rpc-month-grid">';
 ["lunes","martes","miércoles","jueves","viernes","sábado","domingo"].forEach(d=>h+='<div class="rpc-month-weekday">'+d+'</div>');
 days.forEach(d=>{
   const key=d.toLocaleDateString("sv-SE"),inMonth=d.getMonth()===month,isToday=key===todayKey;
   const dayRows=DEMO_SERVICES.filter(s=>{const x=new Date(s.scheduled_at);return x.getFullYear()===d.getFullYear()&&x.getMonth()===d.getMonth()&&x.getDate()===d.getDate()}).sort((a,b)=>new Date(a.scheduled_at)-new Date(b.scheduled_at));
   h+='<div class="rpc-month-day '+(!inMonth?"outside-month ":"")+(isToday?"is-today":"")+'"><div class="rpc-month-day-head"><b>'+d.getDate()+'</b><span class="rpc-day-count '+(dayRows.length?"active":"")+'">'+(dayRows.length||"")+'</span></div>';
   if(dayRows.length){
     dayRows.slice(0,4).forEach(s=>{
       const property=DEMO_PROPERTIES.find(p=>p.id===s.property_id),client=DEMO_CLIENTS.find(c=>c.id===s.client_id),employee=DEMO_EMPLOYEES.find(e=>e.id===s.assigned_employee_id);
       h+='<div class="rpc-month-service" onclick="event.stopPropagation();viewService(\''+s.id+'\')"><b>'+esc(romanoMadridTimeLabel(s.scheduled_at))+'</b><span>'+esc(client?.name||"Cliente")+'</span><small>'+esc(property?.name||property?.code||"Apartamento")+'</small></div>';
     });
     if(dayRows.length>4)h+='<small class="muted">+'+(dayRows.length-4)+' más</small>';
   }
   h+='</div>';
 });
 h+='</div><div class="rpc-calendar-legend"><span>● Programado</span><span>● A camino</span><span>● Iniciado</span><span>● Pausado</span><span>● Finalizado</span></div></div>';
 $("content").innerHTML=h;
}
function editDemoCalendarService(id){
 const s=DEMO_SERVICES.find(x=>x.id===id);if(!s){toast("Servicio demo no encontrado.");return}
 const propertyOptions=DEMO_PROPERTIES.map(p=>'<option value="'+p.id+'" '+(p.id===s.property_id?"selected":"")+'>'+esc(p.code)+' · '+esc(p.name)+'</option>').join("");
 const employeeOptions='<option value="">Sin asignar</option>'+DEMO_EMPLOYEES.map(e=>'<option value="'+e.id+'" '+(e.id===s.assigned_employee_id?"selected":"")+'>'+esc(e.employee_code)+' · '+esc(e.function_title)+'</option>').join("");
 const typeOptions=["Check-in · Limpieza 5★","Check-out · Limpieza 5★","Limpieza Airbnb","Limpieza hotel 5★","Limpieza de oficina","Limpieza de clínica","Mantenimiento","Pintura","Fontanería","Electricidad","Lavandería","Supervisión"].map(v=>'<option value="'+esc(v)+'" '+(v===s.service_type?"selected":"")+'>'+esc(v)+'</option>').join("");
 const statusOptions=Object.entries(statusNames).map(([k,v])=>'<option value="'+k+'" '+(k===s.status?"selected":"")+'>'+esc(v)+'</option>').join("");
 openModal("Editar servicio · DEMOSTRACIÓN",'<form onsubmit="saveDemoCalendarService(event,\''+id+'\')"><div class="demo-flag">DATOS FICTICIOS · NO PRODUCCIÓN</div><div class="two"><div class="field"><label>Código</label><input value="'+esc(s.code)+'" readonly></div><div class="field"><label>Fecha y hora</label><input id="dcsDate" type="datetime-local" value="'+demoCalendarDateTimeValue(s.scheduled_at)+'" required></div></div><div class="two"><div class="field"><label>Apartamento / propiedad</label><select id="dcsProperty">'+propertyOptions+'</select></div><div class="field"><label>Tipo de servicio</label><select id="dcsType">'+typeOptions+'</select></div></div><div class="two"><div class="field"><label>Tipología</label><select id="dcsTypology">'+["T1","T2","T3","T4","T5"].map(v=>'<option '+(v===s.typology?"selected":"")+'>'+v+'</option>').join("")+'</select></div><div class="field"><label>Prioridad</label><select id="dcsPriority">'+["normal","high","urgent"].map(v=>'<option value="'+v+'" '+(v===s.priority?"selected":"")+'>'+esc(v==="normal"?"Normal":v==="high"?"Alta":"Urgente")+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Funcionario</label><select id="dcsEmployee">'+employeeOptions+'</select></div><div class="field"><label>Estado</label><select id="dcsStatus">'+statusOptions+'</select></div></div><button class="primary">Guardar cambios</button></form>');
}
function saveDemoCalendarService(e,id){
 e.preventDefault();
 const s=DEMO_SERVICES.find(x=>x.id===id);if(!s){toast("Servicio demo no encontrado.");return}
 const type=$("dcsType").value,dateValue=$("dcsDate").value;
 if(!dateValue){toast("Informe la fecha y hora.");return}
 const scheduleError=romanoValidateServiceTime(type,new Date(dateValue).toISOString());
 if(scheduleError){toast(scheduleError);return}
 s.scheduled_at=new Date(dateValue).toISOString();s.property_id=$("dcsProperty").value;s.service_type=type;s.typology=$("dcsTypology").value;s.priority=$("dcsPriority").value;s.assigned_employee_id=$("dcsEmployee").value||null;s.status=$("dcsStatus").value;
 closeModal();toast("Servicio ficticio actualizado");renderDemoCalendar(0);
}
function romanoCalendarMonthOffset(delta){
 const base=window.__employeeCalendarMonth?new Date(window.__employeeCalendarMonth+"-01T12:00:00"):new Date();
 base.setMonth(base.getMonth()+Number(delta||0));
 window.__employeeCalendarMonth=base.toISOString().slice(0,7);
 renderCalendar();
}
function romanoCalendarToday(){
 const now=new Date();
 window.__employeeCalendarMonth=now.toISOString().slice(0,7);
 window.__employeeCalendarDay=now.toLocaleDateString("sv-SE");
 renderCalendar();
}
async function renderCalendar(){/* production deploy trigger: calendar only */
 if(demoMode){renderDemoCalendar(0);return}
 const currentRole=role();
 const isEmployee=currentRole==="employee";
 const canCreateService=["admin","supervisor","client","maintenance_technician"].includes(currentRole);
 if(!currentProfile?.company_id||!currentUser?.id){
   $("content").innerHTML='<div class="panel"><div class="msg">No se pudo identificar la sesión activa. Vuelva a iniciar sesión.</div></div>';
   return;
 }
 const monthRef=window.__employeeCalendarMonth
   ? new Date(window.__employeeCalendarMonth+"-01T12:00:00")
   : new Date();
 const year=monthRef.getFullYear(),month=monthRef.getMonth();
 const first=new Date(year,month,1,12,0,0);
 const gridStart=new Date(first);
 gridStart.setDate(first.getDate()-((first.getDay()+6)%7));
 const gridDays=Array.from({length:42},(_,i)=>{const d=new Date(gridStart);d.setDate(gridStart.getDate()+i);return d});
 const rangeStart=new Date(gridDays[0]);rangeStart.setHours(0,0,0,0);
 const rangeEnd=new Date(gridDays[41]);rangeEnd.setHours(23,59,59,999);

 let q=sb.from("services")
   .select("id,code,service_type,typology,status,scheduled_at,property_id,client_id,assigned_employee_id")
   .not("scheduled_at","is",null)
   .gte("scheduled_at",rangeStart.toISOString())
   .lte("scheduled_at",rangeEnd.toISOString())
   .order("scheduled_at",{ascending:true})
   .limit(500);

 if(isEmployee) q=q.eq("assigned_employee_id",currentUser.id);
 else q=q.eq("company_id",currentProfile.company_id);

 const r=await q;
 if(r.error){
   $("content").innerHTML='<div class="panel"><div class="panel-head"><h3>Calendario</h3></div><div class="msg">'+esc(r.error.message)+'</div></div>';
   return;
 }

 const rows=r.data||[];
 const propertyIds=[...new Set(rows.map(x=>x.property_id).filter(Boolean))];
 const clientIds=[...new Set(rows.map(x=>x.client_id).filter(Boolean))];
 const employeeIds=[...new Set(rows.map(x=>x.assigned_employee_id).filter(Boolean))];

 const [pr,cr,er]=await Promise.all([
   propertyIds.length
     ? sb.from("properties").select("id,name,code,photo_url,city,property_type,address,client_id").in("id",propertyIds)
     : Promise.resolve({data:[],error:null}),
   clientIds.length
     ? sb.from("clients").select("id,name").in("id",clientIds)
     : Promise.resolve({data:[],error:null}),
   employeeIds.length
     ? sb.from("profiles").select("id,full_name,email").in("id",employeeIds)
     : Promise.resolve({data:[],error:null})
 ]);

 const lookupError=pr.error||cr.error||er.error;
 if(lookupError){
   $("content").innerHTML='<div class="panel"><div class="panel-head"><h3>Calendario</h3></div><div class="msg">'+esc(lookupError.message)+'</div></div>';
   return;
 }

 const props=Object.fromEntries((pr.data||[]).map(x=>[x.id,x]));
 const missingClientIds=[...new Set((pr.data||[]).map(x=>x.client_id).filter(Boolean))]
   .filter(id=>!(cr.data||[]).some(x=>x.id===id));
 let extraClients={data:[],error:null};
 if(missingClientIds.length){
   extraClients=await sb.from("clients")
     .select("id,name")
     .in("id",missingClientIds)
     .eq("company_id",currentProfile.company_id);
   if(extraClients.error){
     $("content").innerHTML='<div class="panel"><div class="panel-head"><h3>Calendario</h3></div><div class="msg">'+esc(extraClients.error.message)+'</div></div>';
     return;
   }
 }
 const clients=Object.fromEntries([...(cr.data||[]),...(extraClients.data||[])].map(x=>[x.id,x]));
 const employees=Object.fromEntries((er.data||[]).map(x=>[x.id,x]));

 const now=new Date();
 const todayKey=now.toLocaleDateString("sv-SE");
 let selectedKey=window.__employeeCalendarDay||todayKey;
 const selectedDate=new Date(selectedKey+"T12:00:00");
 if(Number.isNaN(selectedDate.getTime())) selectedKey=todayKey;

 const selectedRows=rows
   .filter(s=>new Date(s.scheduled_at).toLocaleDateString("sv-SE")===selectedKey)
   .sort((a,b)=>new Date(a.scheduled_at)-new Date(b.scheduled_at));

 const monthLabel=first.toLocaleDateString("es-ES",{month:"long",year:"numeric"}); const completedCount=rows.filter(s=>s.status==="completed").length; const activeCount=rows.filter(s=>["on_the_way","in_progress","paused","supervised"].includes(s.status)).length; const pendingCount=rows.filter(s=>["requested","scheduled","approved"].includes(s.status)).length;
 let h='<div class="rpc-calendar rpc-calendar-premium"><style>.rpc-calendar-premium{background:#f7f1e7;border:1px solid #e7dac7;border-radius:22px;padding:18px}.rpc-cal-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:12px 0 16px}.rpc-cal-stat{display:flex;align-items:center;gap:10px;padding:12px;border:1px solid #e7dac8;border-radius:14px;background:#fffdf9}.rpc-cal-stat i{font-style:normal;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#f4ead8;color:#a87927}.rpc-cal-stat b{display:block;font-size:20px}.rpc-cal-stat small{display:block;color:#857969;font-size:10px}.rpc-cal-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(285px,340px);gap:14px;align-items:start}.rpc-cal-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));border:1px solid #e5d7c2;border-radius:15px;overflow:hidden;background:#fffdf9}.rpc-cal-weekday{text-align:center;padding:10px 3px;background:#efe2cc;color:#66543c;font-size:11px;font-weight:800}.rpc-cal-day{min-width:0;min-height:112px;padding:7px;border-top:1px solid #e7dac8;border-right:1px solid #e7dac8;background:#fffdf9;cursor:pointer}.rpc-cal-day.outside{background:#f4eee5}.rpc-cal-day.today{box-shadow:inset 0 3px #c59643}.rpc-cal-day.selected{outline:2px solid #bd8c35;outline-offset:-2px;background:#fff8e9}.rpc-cal-day-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:5px}.rpc-cal-count{min-width:20px;height:20px;border-radius:99px;background:#bd8c35;color:#fff;font-size:10px;font-weight:800;display:grid;place-items:center}.rpc-cal-chip{display:block;width:100%;margin-top:4px;padding:5px 6px;border:0;border-radius:6px;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:9px;font-weight:800;cursor:pointer;background:#edf3fb;color:#285d9b}.rpc-cal-chip.completed{background:#e5f3e5;color:#397a3e}.rpc-cal-chip.pending{background:#fff0d9;color:#986018}.rpc-cal-day-panel{background:#fffdf9;border:1px solid #e4d5c0;border-radius:16px;overflow:hidden;position:sticky;top:12px}.rpc-cal-day-panel-head{padding:15px;border-bottom:1px solid #eee4d6;background:#f5ead8}.rpc-cal-day-panel-head h3{margin:0;font:700 17px Georgia,serif}.rpc-cal-day-list{padding:8px 12px;max-height:570px;overflow:auto}.rpc-cal-day-item{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:8px;align-items:center;padding:11px 2px;border-bottom:1px solid #eee5d9;cursor:pointer}.rpc-cal-day-icon{width:30px;height:30px;border-radius:9px;background:#f4ead8;color:#a77b32;display:grid;place-items:center}.rpc-cal-day-copy{min-width:0}.rpc-cal-day-copy b{display:block;font-size:11px}.rpc-cal-day-copy small{display:block;margin-top:3px;font-size:10px;color:#85796b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rpc-cal-day-status{font-size:9px;font-weight:800;padding:5px 7px;border-radius:99px;background:#edf3fb;white-space:nowrap}.rpc-cal-day-status.completed{background:#e5f3e5;color:#397a3e}.rpc-cal-day-status.pending{background:#fff0d9;color:#986018}.rpc-cal-all{display:block;width:calc(100% - 24px);margin:0 12px 12px;padding:11px;border:0;border-radius:10px;background:linear-gradient(120deg,#c99a42,#a87520);color:white;font-weight:800}@media(max-width:1050px){.rpc-cal-layout{grid-template-columns:1fr}.rpc-cal-day-panel{position:static}}@media(max-width:700px){.rpc-cal-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.rpc-cal-day{min-height:82px;padding:4px 3px}.rpc-cal-chip{font-size:7px;padding:4px 3px}.rpc-cal-day-panel{position:static}}.rpc-calendar-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,350px);gap:14px;align-items:start}.rpc-calendar-day-panel{background:#fffdf9;border:1px solid #e5dac8;border-radius:18px;padding:14px;max-height:calc(100vh - 190px);overflow:auto;position:sticky;top:12px}.rpc-calendar-day-panel .rpc-service-card{margin-top:10px}.rpc-calendar-day-panel .rpc-service-photo{height:105px}@media(max-width:900px){.rpc-calendar-layout{grid-template-columns:1fr}.rpc-calendar-day-panel{position:static;max-height:none}}@media(max-width:560px){.rpc-calendar-day-panel{padding:10px}.rpc-calendar-day-panel .rpc-service-card{grid-template-columns:84px minmax(0,1fr)}.rpc-calendar-day-panel .rpc-service-photo{height:90px}}</style><div class="rpc-calendar-head"><div class="rpc-calendar-title"><div class="rpc-calendar-icon">▦</div><div><h2>'+esc(isEmployee?"Mi calendario":"Calendario de Servicios")+'</h2><p>'+esc(isEmployee?"Mes completo · seleccione un día para ver sus servicios asignados.":"Mes completo de servicios y operaciones")+'</p></div></div><div class="rpc-calendar-actions"><button class="btn" type="button" onclick="romanoCalendarMonthOffset(-1)">‹</button><span class="rpc-week-label">'+esc(monthLabel.charAt(0).toUpperCase()+monthLabel.slice(1))+'</span><button class="btn" type="button" onclick="romanoCalendarMonthOffset(1)">›</button><button class="btn gold" type="button" onclick="romanoCalendarToday()">Hoy</button>'+(canCreateService?(currentRole==="maintenance_technician"?'<button class="btn dark" type="button" onclick="newMaintenanceServicePremium()">＋ Servicio mantenimiento</button>':'<button class="btn dark" type="button" onclick="newServicePremium()">＋ Nuevo servicio ▾</button>'):"")+'</div></div><div class="rpc-cal-stats"><div class="rpc-cal-stat"><i>▦</i><div><small>Servicios totales</small><b>'+rows.length+'</b></div></div><div class="rpc-cal-stat"><i>✓</i><div><small>Finalizados</small><b>'+completedCount+'</b></div></div><div class="rpc-cal-stat"><i>▶</i><div><small>En curso</small><b>'+activeCount+'</b></div></div><div class="rpc-cal-stat"><i>◷</i><div><small>Pendientes</small><b>'+pendingCount+'</b></div></div></div><div class="rpc-calendar-layout rpc-cal-layout"><div class="rpc-cal-grid">';
 const weekday=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"];
 weekday.forEach(d=>h+='<div class="rpc-cal-weekday">'+d+'</div>');
 gridDays.forEach(d=>{
   const key=d.toLocaleDateString("sv-SE");
   const inMonth=d.getMonth()===month;
   const isToday=key===todayKey;
   const selected=key===selectedKey;
   const dayRows=rows.filter(s=>new Date(s.scheduled_at).toLocaleDateString("sv-SE")===key).sort((a,b)=>new Date(a.scheduled_at)-new Date(b.scheduled_at));
   h+='<div class="rpc-cal-day '+(!inMonth?"outside ":"")+(isToday?"today ":"")+(selected?"selected":"")+'" onclick="window.__employeeCalendarDay=\''+key+'\';renderCalendar()"><div class="rpc-cal-day-head"><b>'+d.getDate()+'</b><span class="rpc-cal-count '+(dayRows.length?"active":"")+'">'+(dayRows.length||"")+'</span></div>';
   if(dayRows.length){
     dayRows.slice(0,3).forEach(s=>{
       const p=props[s.property_id]||{};
       const cl=clients[s.client_id]||clients[p.client_id]||{};
       h+='<div class="rpc-month-service" onclick="event.stopPropagation();viewService(\''+s.id+'\')"><b>'+esc(s.scheduled_at?romanoMadridTimeLabel(s.scheduled_at):"—")+'</b><span>'+esc(cl.name||"Cliente")+'</span><small>'+esc(p.name||p.code||"Apartamento")+'</small></div>';
     });
     if(dayRows.length>4)h+='<small class="muted">+'+(dayRows.length-4)+' más</small>';
   }
   h+='</div>';
 });
 h+='</div>';

 h+='</div><aside class="rpc-cal-day-panel"><div class="rpc-cal-day-panel-head"><h3>'+esc(new Date(selectedKey+"T12:00:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))+'</h3><div>'+selectedRows.length+' servicio(s) programado(s)</div></div><div class="rpc-cal-day-list">';
 if(!selectedRows.length)h+='<div class="empty">No hay servicios programados para este día.</div>';
 selectedRows.forEach(s=>{const p=props[s.property_id]||{},cl=clients[s.client_id]||clients[p.client_id]||{},statusClass=s.status==="completed"?"completed":(["requested","scheduled","approved"].includes(s.status)?"pending":"");h+='<div class="rpc-cal-day-item" onclick="viewService(\\\''+s.id+'\\\')"><div class="rpc-cal-day-icon">⌂</div><div class="rpc-cal-day-copy"><b>'+esc(p.code||p.name||"Imóvel")+' · '+esc(s.typology||"")+'</b><small>'+esc(romanoMadridTimeLabel(s.scheduled_at))+' · '+esc(cl.name||"Cliente")+' · '+esc(p.address||p.city||"")+'</small></div><span class="rpc-cal-day-status '+statusClass+'">'+esc(statusNames[s.status]||s.status||"Programado")+'</span></div>'});
 h+='</div><button class="rpc-cal-all" type="button" onclick="window.__employeeCalendarDay=\\\''+selectedKey+'\\\';renderCalendar()">◉ Ver todos los servicios del día</button></aside></div>';
h+='<div class="rpc-calendar-legend"><span>● Programado</span><span>● A camino</span><span>● Iniciado</span><span>● Pausado</span><span>● Finalizado</span></div></div>';
 $("content").innerHTML=h;
}
async function renderEmployees(){
 const r=demoMode?{data:DEMO_EMPLOYEES,error:null}:{data:null,error:null};
 if(!demoMode){const q=await sb.from("employee_profiles").select("id,employee_code,full_name,phone,email,nif_nie,address,hire_date,function_title,salary,active,photo_url,birth_date,nationality,city,postal_code,country,emergency_contact_name,emergency_contact_phone,bank_iban,social_security_number,contract_type,weekly_hours,notes").order("created_at",{ascending:false});r.data=q.data;r.error=q.error}
 const canWrite=demoMode||canManage();
 let h='<div class="panel"><div class="panel-head"><div><h3>Funcionarios · Ficha completa</h3><div class="muted">Nombre, datos personales, contacto, contrato, salario, documentación y ficha profesional.</div></div><div class="actions"><span class="pill">'+(r.data?.length||0)+' registros</span>'+(canWrite?'<button class="btn gold" onclick="newEmployee()">＋ Nuevo funcionario</button>':'')+'</div></div>';
 if(r.error)h+='<div class="msg">'+esc(r.error.message)+'</div>';
 else if(r.data?.length)h+='<table class="table"><thead><tr><th>Funcionario</th><th>Código</th><th>Función</th><th>Teléfono</th><th>NIF/NIE</th><th>Alta</th><th>Salario</th><th>Estado</th><th>Acciones</th></tr></thead><tbody>'+r.data.map(x=>{const n=x.full_name||x.function_title||x.employee_code||"Funcionario";return '<tr><td>'+photoBox(demoMode?demoPhotoData(x.id):x.photo_url,n,true)+'<div style="display:inline-block;vertical-align:middle;margin-left:8px"><b>'+esc(n)+'</b><small class="muted" style="display:block">'+esc(x.email||"—")+'</small></div></td><td><b>'+esc(x.employee_code||"—")+'</b></td><td>'+esc(x.function_title||"—")+'</td><td>'+esc(x.phone||"—")+'</td><td>'+esc(x.nif_nie||"—")+'</td><td>'+esc(x.hire_date||"—")+'</td><td>'+Number(x.salary||0).toFixed(2)+' €</td><td><span class="status '+(x.active?'approved':'urgent')+'">'+(x.active?"Activo":"Inactivo")+'</span></td><td><div class="actions"><button class="btn" onclick="viewEmployee(\''+x.id+'\')">Ficha</button>'+(canWrite?'<button class="btn gold" onclick="editEmployee(\''+x.id+'\')">Editar</button> <button class="btn" onclick="deleteEmployee(\''+x.id+'\')">Eliminar</button>':'')+'</div></td></tr>'}).join("")+'</tbody></table>';
 else h+='<div class="empty">No hay funcionarios.</div>';
 h+='</div>';$("content").innerHTML=h;
}
function employeeFormHtml(x={},edit=false){
 const p=edit?"ee":"e",n=x.full_name||x.function_title||x.employee_code||"Funcionario";
 return '<form onsubmit="'+(edit?"saveEmployeeEdit(event,\'"+esc(x.id)+"\')":"saveEmployee(event)")+'"><div style="display:flex;gap:15px;align-items:center;margin-bottom:15px"><div id="'+p+'PhotoPreview">'+photoBox(edit?(demoMode?demoPhotoData(x.id):x.photo_url):"",n,false)+'</div><div class="field" style="flex:1;margin-top:0"><label>Foto de perfil</label><input id="'+p+'Photo" type="file" accept="image/*" onchange="photoPreview(\''+p+'Photo\',\''+p+'PhotoPreview\',\''+esc(n)+'\')"></div></div><div class="two"><div class="field"><label>Nombre completo *</label><input id="'+p+'Name" value="'+esc(x.full_name||"")+'" required></div><div class="field"><label>Código interno *</label><input id="'+p+'Code" value="'+esc(x.employee_code||"")+'" required></div></div><div class="two"><div class="field"><label>Función / cargo *</label><select id="'+p+'Function" required onchange="syncEmployeeAccessRole(\''+p+'Function\',\''+p+'AccessRole\')"><option value="">Seleccionar función…</option><option value="Funcionario de Limpieza" '+((x.function_title||"")==="Funcionario de Limpieza"?"selected":"")+'>Funcionario de Limpieza</option><option value="Técnico de Mantenimiento" '+((x.function_title||"")==="Técnico de Mantenimiento"?"selected":"")+'>Técnico de Mantenimiento</option><option value="Supervisor" '+((x.function_title||"")==="Supervisor"?"selected":"")+'>Supervisor</option></select></div><div class="field"><label>Email</label><input id="'+p+'Email" type="email" value="'+esc(x.email||"")+'"></div></div><div class="two"><div class="field"><label>Teléfono</label><input id="'+p+'Phone" value="'+esc(x.phone||"")+'"></div><div class="field"><label>NIF / NIE</label><input id="'+p+'Nif" value="'+esc(x.nif_nie||"")+'"></div></div><div class="two"><div class="field"><label>Fecha de nacimiento</label><input id="'+p+'Birth" type="date" value="'+esc(x.birth_date||"")+'"></div><div class="field"><label>Nacionalidad</label><input id="'+p+'Nationality" value="'+esc(x.nationality||"")+'"></div></div><div class="field"><label>Dirección completa</label><input id="'+p+'Address" value="'+esc(x.address||"")+'"></div><div class="two"><div class="field"><label>Ciudad</label><input id="'+p+'City" value="'+esc(x.city||"")+'"></div><div class="field"><label>Código postal</label><input id="'+p+'Postal" value="'+esc(x.postal_code||"")+'"></div></div><div class="two"><div class="field"><label>País</label><input id="'+p+'Country" value="'+esc(x.country||"España")+'"></div><div class="field"><label>Fecha de alta</label><input id="'+p+'Hire" type="date" value="'+esc(x.hire_date||"")+'"></div></div><div class="two"><div class="field"><label>Salario (€)</label><input id="'+p+'Salary" type="number" min="0" step="0.01" value="'+Number(x.salary||0)+'"></div><div class="field"><label>Horas semanales</label><input id="'+p+'Hours" type="number" min="0" step="0.5" value="'+esc(x.weekly_hours??"")+'"></div></div><div class="two"><div class="field"><label>Tipo de contrato</label><input id="'+p+'Contract" value="'+esc(x.contract_type||"")+'"></div><div class="field"><label>Nº Seguridad Social</label><input id="'+p+'SS" value="'+esc(x.social_security_number||"")+'"></div></div><div class="two"><div class="field"><label>Contacto de emergencia</label><input id="'+p+'EmergencyName" value="'+esc(x.emergency_contact_name||"")+'"></div><div class="field"><label>Teléfono emergencia</label><input id="'+p+'EmergencyPhone" value="'+esc(x.emergency_contact_phone||"")+'"></div></div><div class="field"><label>IBAN / cuenta bancaria</label><input id="'+p+'Iban" value="'+esc(x.bank_iban||"")+'"></div><div class="field"><label>Observaciones</label><textarea id="'+p+'Notes">'+esc(x.notes||"")+'</textarea></div><div class="two"><div class="field"><label>Estado</label><select id="'+p+'Active"><option value="true" '+(x.active!==false?'selected':'')+'>Activo</option><option value="false" '+(x.active===false?'selected':'')+'>Inactivo</option></select></div><div class="field"><label>Contrato / documento</label><input id="'+p+'ContractFile" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"></div></div>'+(edit?'<div id="employeeDocs_'+esc(x.id)+'" class="panel" style="margin-top:12px"><div class="muted">Cargando documentos…</div></div>':'')+(edit?'<div class="panel" style="margin:14px 0"><div class="panel-head"><div><h3>Acceso a ROMANO PARTNERS</h3><div class="muted">Reenvíe la invitación de acceso al e-mail registrado en la ficha.</div></div></div><button type="button" class="btn gold" onclick="sendEmployeeAccessInvite(\''+esc(x.id)+'\')">✉ Enviar invitación de acceso</button></div>':'<div class="panel" style="margin:14px 0"><div class="panel-head"><div><h3>Acceso a ROMANO PARTNERS</h3><div class="muted">Envíe una invitación para que el funcionario cree su propia contraseña.</div></div></div><div class="two"><div class="field"><label>Perfil de acceso · automático</label><select id="eAccessRole" disabled><option value="employee">Funcionario de Limpieza</option><option value="maintenance_technician">Técnico de Mantenimiento</option><option value="supervisor">Supervisor</option></select><small class="muted">ROMANO asigna el perfil según la función seleccionada.</small></div><div class="field"><label><input id="eSendInvite" type="checkbox" checked> Enviar invitación por e-mail al crear</label></div></div></div>')+'<button class="primary">'+(edit?"Guardar cambios":"Crear funcionario")+'</button></form>';
}
function employeeRoleFromFunction(value){const v=String(value||"").trim().toLowerCase();if(v.includes("mantenimiento"))return "maintenance_technician";if(v.includes("supervisor"))return "supervisor";return "employee"}
function syncEmployeeAccessRole(functionId,roleId){const f=$(functionId),r=$(roleId);if(!f||!r)return;r.value=employeeRoleFromFunction(f.value)}
function employeeDataFromForm(p){
 return {full_name:$(""+p+"Name").value.trim(),employee_code:$(""+p+"Code").value.trim(),function_title:$(""+p+"Function").value.trim(),email:$(""+p+"Email").value.trim()||null,phone:$(""+p+"Phone").value.trim()||null,nif_nie:$(""+p+"Nif").value.trim()||null,birth_date:$(""+p+"Birth").value||null,nationality:$(""+p+"Nationality").value.trim()||null,address:$(""+p+"Address").value.trim()||null,city:$(""+p+"City").value.trim()||null,postal_code:$(""+p+"Postal").value.trim()||null,country:$(""+p+"Country").value.trim()||"España",hire_date:$(""+p+"Hire").value||null,salary:Number($(""+p+"Salary").value||0),weekly_hours:Number($(""+p+"Hours").value||0)||null,contract_type:$(""+p+"Contract").value.trim()||null,social_security_number:$(""+p+"SS").value.trim()||null,emergency_contact_name:$(""+p+"EmergencyName").value.trim()||null,emergency_contact_phone:$(""+p+"EmergencyPhone").value.trim()||null,bank_iban:$(""+p+"Iban").value.trim()||null,notes:$(""+p+"Notes").value.trim()||null,active:$(""+p+"Active").value==="true"};
}
async function newEmployee(){
 let nextCode="RPC-001";
 if(demoMode){
   nextCode="RPC-"+String((DEMO_EMPLOYEES?.length||0)+1).padStart(3,"0");
 }else{
   const q=await sb.from("employee_profiles").select("employee_code").eq("company_id",currentProfile.company_id).order("employee_code",{ascending:true});
   if(!q.error){
     const used=new Set((q.data||[]).map(x=>String(x.employee_code||"").trim().toUpperCase()));
     let n=1;while(used.has("RPC-"+String(n).padStart(3,"0")))n++;
     nextCode="RPC-"+String(n).padStart(3,"0");
   }else{
     nextCode="RPC-"+Date.now().toString().slice(-6);
   }
 }
 openModal("Nuevo funcionario",employeeFormHtml({employee_code:nextCode,hire_date:new Date().toISOString().slice(0,10),country:"España",active:true},false));setTimeout(()=>syncEmployeeAccessRole("eFunction","eAccessRole"),0);
}
async function saveEmployee(e){
 e.preventDefault();const data=employeeDataFromForm("e"),photo=await readDemoPhoto("ePhoto"),contractFile=$("eContractFile")?.files?.[0];if(!data.full_name||!data.employee_code||!data.function_title){toast("Nombre, código y función son obligatorios.");return}
 if(demoMode){const id="demo-e"+(DEMO_EMPLOYEES.length+1);if(photo)demoSavePhoto(id,photo);DEMO_EMPLOYEES.push({id,...data});closeModal();toast("Funcionario creado en modo demostración");renderEmployees();return}
 const r=await sb.from("employee_profiles").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,...data}).select("id").single();
 if(r.error){
   const msg=r.error.code==="23505"?"El código interno ya existe. Use otro código.":r.error.message;
   toast("No se pudo guardar el funcionario: "+msg);return
 }
 const id=r.data.id;
 const sendInvite=$("eSendInvite")?.checked===true;
 const accessRole=employeeRoleFromFunction(data.function_title);syncEmployeeAccessRole("eFunction","eAccessRole");
 if(photo){const f=$("ePhoto")?.files?.[0];if(f){const path=currentProfile.company_id+"/employees/"+id+"/profile-"+crypto.randomUUID()+"-"+f.name.replace(/[^a-zA-Z0-9._-]+/g,"_");const up=await sb.storage.from("company-documents").upload(path,f,{upsert:false,contentType:f.type||undefined});if(!up.error)await sb.from("employee_profiles").update({photo_url:path}).eq("id",id)}}
 if(contractFile)await uploadEmployeeDocument(id,contractFile,"contrato","Contrato de trabajo");
 if(sendInvite){
   if(!data.email) toast("Funcionario creado, pero falta el e-mail para enviar la invitación.");
   else{
     const inv=await sb.functions.invoke("romano-create-access",{body:{entity_type:"employee",entity_id:id,email:data.email,full_name:data.full_name,role:accessRole,redirect_to:ROMANO_AUTH_REDIRECT}});
     if(inv.error||inv.data?.error) toast("Funcionario criado. La invitación no fue enviada: "+(inv.data?.error||inv.error?.message||"erro desconhecido"));
     else toast("Funcionario creado e invitación de acceso enviada.");
   }
 }else toast("Funcionario creado correctamente");
 closeModal();renderEmployees();
}
async function loadEmployeeDocuments(id){
 const box=$("employeeDocs_"+id)||$("employeeSelfDocs");if(!box)return;
 const q=await sb.from("employee_documents").select("id,document_type,title,file_name,storage_path,expires_at,created_at,employee_profile_id,employee_id,review_status,reviewed_at,review_notes").eq("employee_profile_id",id).order("created_at",{ascending:false});
 if(q.error){box.innerHTML='<div class="msg">'+esc(q.error.message)+'</div>';return}
 const canManageDocs=role()==="admin"||role()==="supervisor";
 const canDelete=canManageDocs||(["employee","maintenance_technician"].includes(role())&&(q.data||[]).some(d=>d.employee_id===currentUser?.id));
 box.innerHTML='<div class="panel-head"><div><h3>Documentos del funcionario</h3><div class="muted">'+(q.data?.length||0)+' documentos · el funcionario puede enviarlos desde su perfil</div></div></div><div class="field"><label>Añadir documento</label><input id="docFile_'+id+'" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"><small class="muted">PDF, imágenes y documentos · máximo 25 MB.</small></div>'+(q.data?.length?q.data.map(d=>'<div class="line-item"><span><b>'+esc(d.title||d.file_name)+'</b><small class="muted" style="display:block">'+esc(d.document_type||"documento")+' · '+esc(d.file_name||"")+(d.expires_at?" · Vence "+esc(d.expires_at):"")+' · '+(d.review_status==="verified"?"✓ Verificado":d.review_status==="needs_correction"?"⚠ Corregir":"⏳ Pendiente")+(d.review_notes?" · "+esc(d.review_notes):"")+'</small></span><span class="actions"><button class="btn" type="button" onclick="openEmployeeDocument(\''+esc(d.storage_path)+'\')">Abrir</button>'+(canDelete?'<button class="btn" type="button" onclick="deleteEmployeeDocument(\''+esc(d.id)+'\',\''+esc(d.storage_path)+'\',\''+esc(id)+'\')">Eliminar</button>':"")+(canManageDocs&&d.review_status!=="verified"?'<button class="btn gold" type="button" onclick="reviewEmployeeDocument(\''+esc(d.id)+'\',\'verified\')">✓ Verificar</button><button class="btn" type="button" onclick="reviewEmployeeDocument(\''+esc(d.id)+'\',\'needs_correction\')">↻ Corregir</button>':"")+'</span></div>').join(""):'<div class="empty">Sin documentos todavía.</div>')+'<button class="btn gold" type="button" style="margin-top:8px" onclick="uploadEmployeeDocumentFromInput(\''+id+'\')">＋ Guardar documento</button>';
}
async function reviewEmployeeDocument(id,status){
 if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede revisar documentos.");return}
 const notes=status==="needs_correction"?prompt("Indique qué debe corregirse:",""):null;
 if(status==="needs_correction"&&notes===null)return;
 const r=await sb.rpc("review_employee_document",{p_document_id:id,p_status:status,p_notes:notes||null});
 if(r.error){toast("No se pudo actualizar la revisión: "+r.error.message);return}
 toast(status==="verified"?"✓ Documento verificado":"Documento marcado para corrección");
 const box=document.querySelector("[id^='employeeDocs_']");
 await loadEmployeeDocuments(box?.id?.replace("employeeDocs_","")||"");
}
async function deleteEmployeeDocument(docId,path,employeeProfileId){
 const q=await sb.from("employee_documents").select("employee_id").eq("id",docId).eq("employee_profile_id",employeeProfileId).eq("company_id",currentProfile.company_id).maybeSingle();
 if(q.error||!q.data){toast(q.error?.message||"Documento no encontrado.");return}
 if(!(role()==="admin"||role()==="supervisor"||(["employee","maintenance_technician"].includes(role())&&q.data.employee_id===currentUser?.id))){toast("No tiene permisos para eliminar este documento.");return}
 if(!confirm("¿Eliminar este documento?"))return;
 const d=await sb.from("employee_documents").delete().eq("id",docId).eq("employee_profile_id",employeeProfileId).eq("company_id",currentProfile.company_id);
 if(d.error){toast(d.error.message);return}
 const st=await sb.storage.from("company-documents").remove([path]);
 if(st.error){toast("Documento eliminado de la ficha, pero no se pudo eliminar el archivo del almacenamiento.");return}
 toast("Documento eliminado correctamente");await loadEmployeeDocuments(employeeProfileId);
}
async function uploadEmployeeDocument(employeeProfileId,file,type="documento",title="Documento del funcionario"){
 if(!file)return false;
 if(file.size>25*1024*1024){toast("El documento no puede superar 25 MB.");return false}
 const ep=await sb.from("employee_profiles").select("id,profile_id").eq("id",employeeProfileId).eq("company_id",currentProfile.company_id).maybeSingle();
 if(ep.error||!ep.data){toast(ep.error?.message||"Ficha del funcionario no encontrada.");return false}
 const employeeId=ep.data.profile_id||null;
 if(!employeeId){toast("La ficha no está vinculada a un usuario de acceso.");return false}
 if(["employee","maintenance_technician"].includes(role())&&employeeId!==currentUser.id){toast("Solo puede enviar documentos de su propia ficha.");return false}
 const storageOwner=["employee","maintenance_technician"].includes(role())?currentUser.id:employeeProfileId;
 const safe=(file.name||"documento").replace(/[^a-zA-Z0-9._-]+/g,"_"),path=currentProfile.company_id+"/employees/"+storageOwner+"/"+crypto.randomUUID()+"-"+safe;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||undefined});
 if(up.error){toast("No se pudo subir el documento: "+up.error.message);return false}
 const ins=await sb.from("employee_documents").insert({company_id:currentProfile.company_id,employee_id:employeeId,employee_profile_id:employeeProfileId,document_type:type,title,file_name:file.name,storage_path:path,mime_type:file.type||null,size_bytes:file.size,uploaded_by:currentUser.id,service_id:serviceId,archive_group_id:serviceId?null:archiveGroupId,archive_group_name:kind});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast("No se pudo registrar el documento: "+ins.error.message);return false}
 toast("✓ Documento guardado correctamente");await loadEmployeeDocuments(employeeProfileId);return true;
}
async function uploadEmployeeDocumentFromInput(id){
 const f=$("docFile_"+id)?.files?.[0];if(!f){toast("Seleccione un documento.");return}
 openModal("Tipo de documento","<div class='field'><label>Seleccione el tipo</label><select id='employeeDocType'><option value='Contrato'>Contrato</option><option value='Identificación'>Identificación</option><option value='Recibo'>Recibo / Nómina</option><option value='NIE/NIF'>NIE / NIF</option><option value='Formación'>Formación / Certificado</option><option value='Otro'>Otro</option></select></div><div class='notice'>El documento quedará en su ficha como <b>Pendiente de verificación</b> hasta que Administración lo revise.</div><div class='actions'><button class='btn' type='button' onclick='closeModal()'>Cancelar</button><button class='btn gold' type='button' onclick='saveSelectedEmployeeDocument(\''+esc(id)+'\')'>Guardar documento</button></div>");
}
async function saveSelectedEmployeeDocument(id){
 const f=$("docFile_"+id)?.files?.[0],type=$("employeeDocType")?.value||"Otro";
 if(!f){toast("Seleccione un documento.");return}
 const ok=await uploadEmployeeDocument(id,f,type,type);
 if(ok)closeModal();
}
async function openEmployeeDocument(path){
 const s=await sb.storage.from("company-documents").createSignedUrl(path,600);
 if(s.error||!s.data?.signedUrl){toast(s.error?.message||"No se pudo abrir el documento.");return}
 window.open(s.data.signedUrl,"_blank","noopener");
}

async function viewEmployee(id){
 const q=demoMode?{data:DEMO_EMPLOYEES.find(z=>z.id===id),error:null}:await sb.from("employee_profiles").select("*").eq("id",id).single(),x=q.data;
 if(!x){toast("Funcionario no encontrado.");return}
 const photo=demoMode?demoPhotoData(x.id):x.photo_url||"",n=x.full_name||x.function_title||x.employee_code;
 const rows=[["Nombre completo",x.full_name],["Código",x.employee_code],["Función",x.function_title],["Email",x.email],["Teléfono",x.phone],["NIF/NIE",x.nif_nie],["Nacimiento",x.birth_date],["Nacionalidad",x.nationality],["Dirección",x.address],["Ciudad",x.city],["Código postal",x.postal_code],["País",x.country],["Fecha de alta",x.hire_date],["Salario",x.salary!=null?Number(x.salary).toFixed(2)+" €":null],["Horas semanales",x.weekly_hours],["Tipo de contrato",x.contract_type],["Seguridad Social",x.social_security_number],["Contacto de emergencia",x.emergency_contact_name],["Teléfono emergencia",x.emergency_contact_phone],["IBAN",x.bank_iban],["Observaciones",x.notes],["Estado",x.active?"Activo":"Inactivo"]];
 openModal("Ficha completa · "+n,'<div style="display:flex;gap:15px;align-items:center;margin-bottom:15px">'+photoBox(photo,n,false)+'<div><h3 style="margin:0">'+esc(n)+'</h3><div class="muted">'+esc(x.function_title||"Funcionario")+' · '+esc(x.employee_code||"")+'</div></div></div><div class="panel" style="margin:0">'+rows.map(r=>'<div class="line-item"><span>'+esc(r[0])+'</span><b>'+esc(r[1]??"—")+'</b></div>').join("")+'</div>'+(demoMode?"":'<div id="employeeDocs_'+id+'" class="panel" style="margin-top:12px"><div class="muted">Cargando documentos…</div></div>')+'<div id="employeeJourneyHistory_'+id+'" class="panel" style="margin-top:12px"><div class="muted">Cargando historial de trabajo…</div></div><div class="actions" style="margin-top:12px"><button class="btn gold" type="button" onclick="editEmployee(\''+esc(id)+'\')">Editar ficha</button><button class="btn" type="button" onclick="closeModal()">Cerrar</button></div>');
 if(!demoMode){await loadEmployeeDocuments(id);await loadEmployeeJourneyHistory(id)}
}
async function loadEmployeeJourneyHistory(employeeProfileId){
 const box=$("employeeJourneyHistory_"+employeeProfileId);if(!box)return;
 if(demoMode){box.innerHTML='<div class="panel-head"><h3>Historial de trabajo</h3></div><div class="empty">Historial disponible en producción.</div>';return}
 const ep=await sb.from("employee_profiles").select("id,profile_id,company_id").eq("id",employeeProfileId).eq("company_id",currentProfile.company_id).maybeSingle();
 if(ep.error||!ep.data){box.innerHTML='<div class="msg">'+esc(ep.error?.message||"No se pudo localizar la ficha del funcionario.")+'</div>';return}
 const [jr,sr]=await Promise.all([
  ep.data.profile_id?sb.from("work_journal_entries").select("id,work_date,check_in_at,check_out_at,status,notes").eq("company_id",currentProfile.company_id).eq("profile_id",ep.data.profile_id).order("work_date",{ascending:false}).limit(100):Promise.resolve({data:[],error:null}),
  sb.from("employee_schedules").select("work_date,start_time,end_time,day_type,notes").eq("company_id",currentProfile.company_id).eq("employee_profile_id",employeeProfileId).order("work_date",{ascending:false}).limit(100)
 ]);
 if(jr.error||sr.error){box.innerHTML='<div class="msg">'+esc(jr.error?.message||sr.error?.message||"No se pudo cargar el historial de trabajo.")+'</div>';return}
 const jm=Object.fromEntries((jr.data||[]).map(x=>[x.work_date,x]));
 const sm=Object.fromEntries((sr.data||[]).map(x=>[x.work_date,x]));
 const dates=[...new Set([...(jr.data||[]).map(x=>x.work_date),...(sr.data||[]).map(x=>x.work_date)])].sort().reverse();
 let h='<div class="panel-head"><div><h3>Historial de trabajo</h3><div class="muted">Registos de entrada, salida e escala vinculados a esta ficha.</div></div><span class="pill">'+dates.length+' días</span></div><div style="overflow:auto"><table class="table"><thead><tr><th>Fecha</th><th>Horario previsto</th><th>Entrada</th><th>Salida</th><th>Horas registradas</th><th>Estado</th></tr></thead><tbody>';
 h+=dates.length?dates.slice(0,100).map(d=>{const j=jm[d],s=sm[d],st=journeyRowStatus(s,j,d,new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid"}).format(new Date()));return '<tr><td>'+esc(new Date(d+"T12:00:00").toLocaleDateString("es-ES"))+'</td><td>'+esc(s?.start_time?String(s.start_time).slice(0,5):"—")+(s?.end_time?"–"+esc(String(s.end_time).slice(0,5)):"")+'</td><td>'+esc(j?.check_in_at?romanoMadridTimeLabel(j.check_in_at):"—")+'</td><td>'+esc(j?.check_out_at?romanoMadridTimeLabel(j.check_out_at):"—")+'</td><td>'+esc(j?.check_in_at?journeyHoursLabel(j.check_in_at,j.check_out_at):"Sin marcación")+'</td><td><span class="status '+esc(st.cls)+'">'+esc(st.label)+'</span></td></tr>'}).join(""):'<tr><td colspan="6"><div class="empty">Sin historial de jornada.</div></td></tr>';
 h+='</tbody></table></div>';
 if(!ep.data.profile_id)h+='<div class="notice" style="margin-top:10px">Esta ficha ainda não está vinculada a um acesso de funcionário. A escala prevista aparece acima; para registar entradas e saídas reais, é necessário vincular o acesso individual deste funcionário.</div>';
 box.innerHTML=h;
}
async function editEmployee(id){const q=demoMode?{data:DEMO_EMPLOYEES.find(z=>z.id===id),error:null}:await sb.from("employee_profiles").select("*").eq("id",id).single(),x=q.data;if(!x){toast("Funcionario no encontrado.");return}openModal("Editar funcionario",employeeFormHtml(x,true));if(!demoMode)await loadEmployeeDocuments(id)}
async function sendEmployeeAccessInvite(id){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("employee_profiles").select("full_name,email,function_title").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error||!q.data){toast(q.error?.message||"Funcionario no encontrado.");return}
 if(!q.data.email){toast("Este funcionario no tiene e-mail registrado.");return}
 const inv=await sb.functions.invoke("romano-create-access",{body:{entity_type:"employee",entity_id:id,email:q.data.email,full_name:q.data.full_name,role:employeeRoleFromFunction(q.data.function_title),redirect_to:ROMANO_AUTH_REDIRECT}});
 if(inv.error||inv.data?.error){toast("No se pudo enviar la invitación: "+(inv.data?.error||inv.error?.message||"error desconocido"));return}
 if(inv.data?.existing){
   const recovery=await sendExistingAccessRecovery(q.data.email);
   if(recovery.error){toast("El usuario ya existe, pero no se pudo enviar el correo de acceso: "+recovery.error.message);return}
   toast("Correo de acceso enviado a "+q.data.email);return;
 }
 toast("Invitación de acceso enviada a "+q.data.email);
}
async function saveEmployeeEdit(e,id){
 e.preventDefault();const data=employeeDataFromForm("ee"),photo=await readDemoPhoto("eePhoto"),contractFile=$("eeContractFile")?.files?.[0];if(!data.full_name||!data.employee_code||!data.function_title){toast("Nombre, código y función son obligatorios.");return}
 if(demoMode){const x=DEMO_EMPLOYEES.find(z=>z.id===id);if(!x){toast("Funcionario no encontrado.");return}if(photo)demoSavePhoto(id,photo);Object.assign(x,data);closeModal();toast("Funcionario actualizado en modo demostración");renderEmployees();return}
 const r=await sb.from("employee_profiles").update({...data,updated_at:new Date().toISOString()}).eq("id",id);if(r.error){toast(r.error.message);return}if(photo){const f=$("eePhoto")?.files?.[0];if(f){const path=currentProfile.company_id+"/employees/"+id+"/profile-"+crypto.randomUUID()+"-"+f.name.replace(/[^a-zA-Z0-9._-]+/g,"_");const up=await sb.storage.from("company-documents").upload(path,f,{upsert:false,contentType:f.type||undefined});if(!up.error)await sb.from("employee_profiles").update({photo_url:path}).eq("id",id)}}if(contractFile)await uploadEmployeeDocument(id,contractFile,"contrato","Contrato de trabajo");closeModal();toast("Funcionario actualizado");renderEmployees();
}
function documentTypeLabel(t){return ({service_contract:"Contrato de prestación de servicio",signed_contract:"Contrato firmado",pdf:"PDF",scanned:"Documento digitalizado",receipt:"Recibo",photo:"Foto",other:"Otros documentos"}[t]||t||"Otros documentos")}
async function loadClientDocuments(clientId){
 const q=await sb.from("documents").select("id,title,document_type,storage_path,file_name,mime_type,size_bytes,uploaded_by,created_at").eq("client_id",clientId).order("created_at",{ascending:false});
 if(q.error)throw q.error;
 const rows=q.data||[];
 return await Promise.all(rows.map(async x=>{
   const s=await sb.storage.from("company-documents").createSignedUrl(x.storage_path,900);
   return {...x,_url:s.data?.signedUrl||null};
 }));
}
function formatFileSize(n){n=Number(n||0);if(!n)return "—";if(n<1024)return n+" B";if(n<1024*1024)return (n/1024).toFixed(1)+" KB";return (n/1024/1024).toFixed(1)+" MB"}
function clientDocumentsHtml(clientId,rows){
 const canUpload=canManage()||role()==="client";
 const uploadBtn=canUpload?'<button type="button" class="btn gold" onclick="openClientDocumentUpload(\''+esc(clientId)+'\')">＋ Subir documento</button>':"";
 const cards=rows.length?rows.map(x=>'<div class="line-item" style="align-items:center;gap:12px"><span><strong>'+esc(x.title)+'</strong><small class="muted" style="display:block">'+esc(documentTypeLabel(x.document_type))+' · '+esc(x.file_name)+' · '+formatFileSize(x.size_bytes)+' · '+esc(new Date(x.created_at).toLocaleDateString("es-ES"))+'</small></span><span class="actions">'+(x._url?'<a class="btn" href="'+esc(x._url)+'" target="_blank" rel="noopener">Ver / Descargar</a>':"")+(canManage()?'<button type="button" class="btn" onclick="deleteClientDocument(\''+x.id+'\',\''+esc(x.storage_path)+'\',\''+esc(clientId)+'\')">Eliminar</button>':"")+'</span></div>').join(""):'<div class="empty">No hay documentos asociados a este cliente.</div>';
 return '<div class="panel" style="margin-top:15px"><div class="panel-head"><div><h3>Documentación del cliente</h3><div class="muted">Contrato, contratos firmados, PDFs, documentos digitalizados, recibos, fotos y otros.</div></div>'+uploadBtn+'</div>'+cards+'</div>';
}
async function openClientDocumentUpload(clientId){
 if(!(canManage()||role()==="client")){toast("No tiene permisos para subir documentos.");return}
 openModal("Documentación del cliente",'<form onsubmit="saveClientDocument(event,\''+esc(clientId)+'\')"><div class="field"><label>Tipo de documento</label><select id="cdType"><option value="service_contract">Contrato de prestación de servicio</option><option value="signed_contract">Contrato firmado</option><option value="pdf">PDF</option><option value="scanned">Documento digitalizado</option><option value="receipt">Recibo</option><option value="photo">Foto</option><option value="other">Otros documentos</option></select></div><div class="field"><label>Título</label><input id="cdTitle" placeholder="Ej.: Contrato 2026" required></div><div class="field"><label>Archivo</label><input id="cdFile" type="file" accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx,.txt" required><small class="muted">Máximo 50 MB.</small></div><button class="primary">Subir documento</button></form>');
}
async function saveClientDocument(e,clientId){
 e.preventDefault();
 const file=$("cdFile")?.files?.[0];if(!file){toast("Seleccione un archivo.");return}
 if(file.size>50*1024*1024){toast("El archivo no puede superar 50 MB.");return}
 const title=$("cdTitle").value.trim();const documentType=$("cdType").value;
 const safeName=file.name.replace(/[^a-zA-Z0-9._-]+/g,"_");
 const path=currentProfile.company_id+"/"+clientId+"/"+crypto.randomUUID()+"_"+safeName;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(up.error){toast(up.error.message||"No se pudo subir el documento.");return}
 const ins=await sb.from("documents").insert({company_id:currentProfile.company_id,client_id:clientId,title,document_type:documentType,storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size,uploaded_by:currentUser.id});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast(ins.error.message||"No se pudo registrar el documento.");return}
 closeModal();toast("Documento guardado en la ficha del cliente.");
 if($("romanoClientDocuments_"+clientId)) await renderClientDocumentsSection(clientId);
 else if(document.querySelector("#content")) renderDocuments();
}
async function deleteClientDocument(id,path,clientId){
 if(!canManage())return;
 if(!confirm("¿Eliminar este documento?"))return;
 const d=await sb.from("documents").delete().eq("id",id).eq("client_id",clientId);
 if(d.error){toast(d.error.message);return}
 const s=await sb.storage.from("company-documents").remove([path]);
 if(s.error){toast("Registro eliminado, pero no se pudo eliminar el archivo del almacenamiento.");return}
 toast("Documento eliminado.");await renderClientDocumentsSection(clientId);await renderDocuments();
}
async function renderClientDocumentsSection(clientId){
 const host=$("romanoClientDocuments_"+clientId);if(!host)return;
 try{host.innerHTML=clientDocumentsHtml(clientId,await loadClientDocuments(clientId))}catch(e){host.innerHTML='<div class="msg">'+esc(e.message||"No se pudieron cargar los documentos.")+'</div>'}
}
async function renderDocuments(){
 const r=await sb.from("documents").select("id,title,document_type,file_name,storage_path,size_bytes,created_at,client_id,clients(name)").order("created_at",{ascending:false}).limit(100);
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[];
 const cards=await Promise.all(rows.map(async x=>{const s=await sb.storage.from("company-documents").createSignedUrl(x.storage_path,900);return {...x,_url:s.data?.signedUrl||null}}));
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Documentos seguros</h3><div class="muted">Documentación vinculada a clientes · Storage privado + RLS</div></div></div><p class="muted">Cada archivo queda asociado a un cliente concreto y el acceso se valida en el backend.</p>'+(cards.length?'<table class="table"><thead><tr><th>Cliente</th><th>Documento</th><th>Tipo</th><th>Archivo</th><th>Fecha</th><th></th></tr></thead><tbody>'+cards.map(x=>'<tr><td>'+esc(x.clients?.name||"—")+'</td><td>'+esc(x.title)+'</td><td>'+esc(documentTypeLabel(x.document_type))+'</td><td>'+esc(x.file_name)+' · '+formatFileSize(x.size_bytes)+'</td><td>'+esc(new Date(x.created_at).toLocaleDateString("es-ES"))+'</td><td>'+(x._url?'<a class="btn" href="'+esc(x._url)+'" target="_blank" rel="noopener">Ver / Descargar</a>':"—")+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay documentos cargados.</div>')+'</div>';
}

function openFinanceEntryDetails(id){
 const x=window.__financeEntriesById?.[id];if(!x){toast("Não foi possível abrir os detalhes deste serviço.");return}
 const p=x.property_id?window.__financePropertyById?.[x.property_id]:null;
 const combined=/combinad/i.test(String(x.description||""));
 const title=x.category==="Manutenção"?(combined?"Manutenção · Serviços combinados":"Detalhes da manutenção"):"Detalhes do lançamento";
 openModal(title,
  '<div class="grid"><div class="stat"><small>Imóvel</small><strong>'+esc(p?.name||p?.code||"—")+'</strong></div><div class="stat"><small>Valor total</small><strong>'+Number(x.amount||0).toLocaleString("pt-PT",{style:"currency",currency:"EUR"})+'</strong></div></div>'+
  '<p><b>Data:</b> '+esc(x.entry_date||"—")+'</p><p><b>Categoria:</b> '+esc(x.category||"—")+'</p><p><b>Tipologia:</b> '+esc(x.typology||"—")+'</p><p><b>Quantidade:</b> '+Number(x.quantity||0)+'</p>'+
  '<div class="panel" style="white-space:pre-wrap;overflow-wrap:anywhere"><b>Descrição completa do serviço</b><div style="margin-top:10px;line-height:1.6">'+esc(x.description||"Sem descrição adicional.")+'</div></div>');
}
async function renderProfitabilityDashboard(){window.__romanoProfitabilityMode=true;try{await renderFinance()}finally{window.__romanoProfitabilityMode=false}}
async function renderFinance(){
 const admin=role()==="admin";
 const monthDefault=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit"}).format(new Date());
 const month=(document.getElementById("financeMonth")?.value||monthDefault);
 const [yy,mm]=month.split("-").map(Number);
 const from=new Date(yy,mm-1,1).toISOString();
 const to=new Date(yy,mm,1).toISOString();
 const fmt=v=>Number(v||0).toLocaleString("es-ES",{style:"currency",currency:"EUR"});
 if(!admin){
  const [iv,pay]=await Promise.all([
   sb.from("invoices").select("number,status,subtotal,tax_rate,tax_amount,total,due_at,paid_at,created_at").order("created_at",{ascending:false}).limit(100),
   sb.from("payments").select("amount,method,paid_at").order("paid_at",{ascending:false}).limit(100)
  ]);
  if(iv.error||pay.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc((iv.error||pay.error).message)+'</div></div>';return}
  const invoices=iv.data||[],payments=pay.data||[];
  $("content").innerHTML='<div class="grid"><div class="stat"><small>Facturas</small><strong>'+invoices.length+'</strong></div><div class="stat"><small>Total facturado</small><strong>'+fmt(invoices.reduce((a,x)=>a+Number(x.total||0),0))+'</strong></div><div class="stat"><small>Pagos registrados</small><strong>'+payments.length+'</strong></div><div class="stat"><small>Pagado</small><strong>'+fmt(payments.reduce((a,x)=>a+Number(x.amount||0),0))+'</strong></div></div><div class="panel"><h3>Facturación</h3>'+(invoices.length?'<table class="table"><thead><tr><th>Nº</th><th>Estado</th><th>Total</th><th>Vencimiento</th></tr></thead><tbody>'+invoices.map(x=>'<tr><td>'+esc(x.number)+'</td><td>'+esc(x.status)+'</td><td>'+fmt(x.total)+'</td><td>'+esc(x.due_at?new Date(x.due_at).toLocaleDateString("es-ES"):"—")+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay facturas registradas.</div>')+'</div>';
  return;
 }
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Financeiro · ROMANO PROPERTY CARE</h3><div class="muted">Registo mensal de receitas, vendas, custos e despesas.</div></div><div class="actions"><input id="financeMonth" type="month" value="'+esc(month)+'" style="max-width:165px"><button class="btn gold" type="button" onclick="renderFinance()">Atualizar</button></div></div><div class="empty">A carregar os valores do mês...</div></div>';
 const [sv,sc,fe,iv,pay,pr,cc]=await Promise.all([
  sb.from("services").select("id,client_id,property_id,typology,service_type,status,agreed_amount,finished_at,scheduled_at,pricing,tax_country").eq("company_id",currentProfile.company_id).in("status",["completed","approved","supervised"]).gte("finished_at",from).lt("finished_at",to),
  sb.from("service_costs").select("id,service_id,category,description,amount,incurred_at").eq("company_id",currentProfile.company_id).gte("incurred_at",from).lt("incurred_at",to),
  sb.from("finance_entries").select("id,entry_type,category,description,typology,quantity,unit_amount,amount,entry_date,created_at,property_id").eq("company_id",currentProfile.company_id).gte("entry_date",month+"-01").lt("entry_date",new Date(yy,mm,1).toLocaleDateString("en-CA",{timeZone:"Europe/Madrid"})).order("entry_date",{ascending:false}),
  sb.from("invoices").select("id,total,status,created_at").eq("company_id",currentProfile.company_id).gte("created_at",from).lt("created_at",to),
  sb.from("payments").select("amount,paid_at").eq("company_id",currentProfile.company_id).gte("paid_at",from).lt("paid_at",to),
  sb.from("properties").select("id,name,code,beds_single,beds_double").eq("company_id",currentProfile.company_id),
  sb.from("company_cost_catalog").select("id,cost_key,name,unit,unit_cost,is_active").eq("company_id",currentProfile.company_id).order("name")
 ]);
 const errors=[sv.error,sc.error,fe.error,iv.error,pay.error,pr.error,cc.error].filter(Boolean);
 if(errors.length){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(errors[0].message)+'</div><div class="muted">Verifique as permissões financeiras e a migração do módulo.</div></div>';return}
 const services=sv.data||[],costs=sc.data||[],entries=fe.data||[],invoices=iv.data||[],payments=pay.data||[],properties=pr.data||[],costCatalog=cc.data||[];
 const ids=services.map(x=>x.id);
 let finBy={};
 if(ids.length){const fr=await sb.from("service_financials").select("service_id,total,subtotal,tax_amount").eq("company_id",currentProfile.company_id).in("service_id",ids);if(fr.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(fr.error.message)+'</div></div>';return}(fr.data||[]).forEach(x=>finBy[x.service_id]=x)}
 const costByKey={};costCatalog.filter(c=>c.is_active).forEach(c=>costByKey[c.cost_key]=Number(c.unit_cost||0));
 const serviceCosts={},serviceCostCategories={};
 costs.forEach(x=>{if(x.service_id){serviceCosts[x.service_id]=(serviceCosts[x.service_id]||0)+Number(x.amount||0);(serviceCostCategories[x.service_id]??=[]).push(String(x.category||"").toLowerCase()+" "+String(x.description||"").toLowerCase())}});
 const propertyBy={};properties.forEach(p=>propertyBy[p.id]=p);
 const costValue=(key,fallback)=>costByKey[key]??fallback;

 const typologies=["T1","T2","T3","T4","T5"];
 const typ={};typologies.forEach(t=>typ[t]={count:0,revenue:0,gross:0,tax:0,cost:0});
 const isCleaningService=x=>{const v=String(x.service_type||"").toLowerCase();return !!String(x.typology||"").toUpperCase().match(/T[1-5]/)&&!/manuten|maintenance|repar|electric|fontan|plumb|pintur|paint|montagem|assembly/.test(v)};
 const completedServices=services.filter(x=>["completed","approved","supervised"].includes(String(x.status||"").toLowerCase())&&x.finished_at);
 // Custos automáticos por limpeza: usar valores reais já definidos pela empresa.
 const laundryCostByTypology={T1:8.74,T2:16.96,T3:25.18};
 const amenitiesCostByTypology={T1:0.86,T2:1.72,T3:2.58};
 const autoCostsByService={};
 let autoLaundryCost=0,autoAmenitiesCost=0,autoKitchenCost=0;
 completedServices.forEach(x=>{
  if(!isCleaningService(x))return;
  const t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]||"";
  const cats=serviceCostCategories[x.id]||[];
  const hasLaundry=cats.some(v=>/lavand|laundry|roupa|linen/.test(v));
  const hasAmenities=cats.some(v=>/amenit/.test(v));
  const hasKitchen=cats.some(v=>/kit.*cozinha|cozinha.*kit|kitchen/.test(v));
  const items=Array.isArray(x.requested_items)?x.requested_items:[];
  const codes=items.map(i=>String(i.code||"").toUpperCase());
  let laundry=0,amenities=0,kitchen=0;
  if(x.laundry&&!hasLaundry){
   laundry=laundryCostByTypology[t]??(Number(propertyBy[x.property_id]?.beds_single||0)+Number(propertyBy[x.property_id]?.beds_double||0))*costValue("laundry_bed",0);
  }
  if(codes.includes("SHAMPOO")&&!hasAmenities) amenities=amenitiesCostByTypology[t]??costValue("amenities",0);
  if(codes.includes("KITCHEN")&&!hasKitchen) kitchen=costValue("kitchen_kit",0);
  autoCostsByService[x.id]={laundry,amenities,kitchen,total:laundry+amenities+kitchen};
  autoLaundryCost+=laundry;autoAmenitiesCost+=amenities;autoKitchenCost+=kitchen;
 });

 const dayKey=v=>{if(!v)return "";const d=new Date(v);return Number.isNaN(d.getTime())?"":d.toLocaleDateString("en-CA",{timeZone:"Europe/Madrid"})};
 const serviceSeen=new Set();
 const cleaningServices=completedServices.filter(x=>{if(!isCleaningService(x))return false;const t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0],key=x.property_id?dayKey(x.finished_at)+"|"+x.property_id+"|"+t:"service:"+x.id;if(serviceSeen.has(key))return false;serviceSeen.add(key);return true});
 const uniqueCleaningServiceIds=new Set(cleaningServices.map(x=>x.id));
 const financialServices=completedServices.filter(x=>!isCleaningService(x)||uniqueCleaningServiceIds.has(x.id));
 const serviceCleaningKeys=new Set(cleaningServices.filter(x=>x.property_id).map(x=>dayKey(x.finished_at)+"|"+x.property_id+"|"+String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]));
 const isManualCleaning=e=>e.entry_type==="income"&&/limpeza|conjunto de apartamentos|cleaning/i.test(String(e.category||""))&&!!String(e.typology||"").toUpperCase().match(/T[1-5]/);
 const manualCleaningSeen=new Set();
 const countedManualCleaning=entries.filter(e=>{if(!isManualCleaning(e))return false;const t=String(e.typology||"").toUpperCase().match(/T[1-5]/)?.[0],key=e.property_id?String(e.entry_date)+"|"+e.property_id+"|"+t:"";if(e.property_id&&serviceCleaningKeys.has(key))return false;if(key&&manualCleaningSeen.has(key))return false;if(key)manualCleaningSeen.add(key);return true});
 const countedManualCleaningIds=new Set(countedManualCleaning.map(e=>e.id));
 const duplicateManualCleaningIds=new Set(entries.filter(e=>isManualCleaning(e)&&!countedManualCleaningIds.has(e.id)).map(e=>e.id));
 let serviceRevenue=0,serviceGrossRevenue=0,serviceVat=0;
 completedServices.forEach(x=>{
  const m=String(x.typology||"").toUpperCase().match(/T[1-5]/),t=m?m[0]:"";
  const pricing=x.pricing&&typeof x.pricing==="object"?x.pricing:{};const fin=finBy[x.id]||{};const gross=Number(pricing.total??fin.total??x.agreed_amount??0);const net=Number(pricing.subtotal??fin.subtotal??(gross/(1+(x.tax_country==="PT"?.23:.21))));const vat=Number(pricing.tax??fin.tax_amount??Math.max(0,gross-net));serviceRevenue+=net;serviceGrossRevenue+=gross;serviceVat+=vat;if(!typ[t])return;if(isCleaningService(x))typ[t].count++;typ[t].revenue+=net;typ[t].gross+=gross;typ[t].tax+=vat;
  typ[t].cost+=(serviceCosts[x.id]||0)+(autoCostsByService[x.id]?.total||0);
 });
 countedManualCleaning.forEach(x=>{const t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0];if(!typ[t])return;const q=Math.max(0,Number(x.quantity||1));typ[t].count+=q;typ[t].revenue+=Number(x.amount||0)});
 entries.filter(x=>x.entry_type==="expense").forEach(x=>{const t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0];if(typ[t])typ[t].cost+=Number(x.amount||0)});
 const extraIncome=entries.filter(x=>x.entry_type==="income"&&!duplicateManualCleaningIds.has(x.id)).reduce((a,x)=>a+Number(x.amount||0),0);
 const countedCleaningQty=cleaningServices.length+countedManualCleaning.reduce((a,x)=>a+Math.max(0,Number(x.quantity||1)),0);
 const payrollEntries=entries.filter(x=>x.entry_type==="expense"&&/^(salários|salarios)$/i.test(String(x.category||"")));
 const recordedPayroll=payrollEntries.reduce((a,x)=>a+Number(x.amount||0),0);
 const payroll=recordedPayroll>0?recordedPayroll:costValue("monthly_payroll",0);
 const manualExpense=entries.filter(x=>x.entry_type==="expense"&&!/^(salários|salarios)$/i.test(String(x.category||""))&&!/transport|combust[ií]vel|desloca/i.test(String(x.category||"")+" "+String(x.description||""))).reduce((a,x)=>a+Number(x.amount||0),0);
 const transportEntries=entries.filter(x=>x.entry_type==="expense"&&/transport|combust[ií]vel|desloca/i.test(String(x.category||"")+" "+String(x.description||"")));
 const transportRecorded=transportEntries.reduce((a,x)=>a+Number(x.amount||0),0);
 const transport=transportRecorded>0?transportRecorded:costValue("monthly_transport",0);
 const directExpense=costs.reduce((a,x)=>a+Number(x.amount||0),0);
 const autoServiceExpense=autoLaundryCost+autoAmenitiesCost+autoKitchenCost;
 const totalRevenue=serviceRevenue+extraIncome,totalGrossBilled=serviceGrossRevenue+extraIncome,totalVatBilled=serviceVat,totalExpense=directExpense+autoServiceExpense+manualExpense+payroll+transport,operating=totalRevenue-totalExpense;
 const linkedPropertyExpense=entries.filter(e=>e.entry_type==="expense"&&e.property_id&&!/^(salários|salarios)$/i.test(String(e.category||""))).reduce((a,e)=>a+Number(e.amount||0),0);
 const sharedOther=Math.max(0,manualExpense-linkedPropertyExpense);
 const monthlyCleaningCount=countedCleaningQty;
 const fixedPerService=monthlyCleaningCount?(payroll+transport+sharedOther)/monthlyCleaningCount:0;
 const entriesByProperty={};entries.forEach(e=>{if(e.property_id)(entriesByProperty[e.property_id]??=[]).push(e)});
 const propertyDetailRows=cleaningServices.map(x=>{
  const p=propertyBy[x.property_id]||{},typ=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]||"—";
  const beds=Number(p.beds_single||0)+Number(p.beds_double||0),cats=serviceCostCategories[x.id]||[];
  const direct=Number(serviceCosts[x.id]||0)+Number(autoCostsByService[x.id]?.total||0);
  const linked=entriesByProperty[x.property_id]||[],linkedIncome=linked.filter(e=>e.entry_type==="income").reduce((a,e)=>a+Number(e.amount||0),0),linkedExpense=linked.filter(e=>e.entry_type==="expense").reduce((a,e)=>a+Number(e.amount||0),0);
  const px=x.pricing&&typeof x.pricing==="object"?x.pricing:{},fx=finBy[x.id]||{};const revenue=Number(px.subtotal??fx.subtotal??x.agreed_amount??0)+linkedIncome,allDirect=direct+linkedExpense,profit=revenue-allDirect-fixedPerService;
  return '<tr><td>'+esc(p.name||p.code||"Apartamento")+'</td><td>'+typ+'</td><td>'+beds+'</td><td>'+fmt(revenue)+'</td><td>'+fmt(allDirect)+'</td><td>'+fmt(fixedPerService)+'</td><td><b>'+fmt(profit)+'</b></td></tr>';
 }).join("");
 const costCatalogRows=costCatalog.map(c=>`<tr><td>${esc(c.name)}${c.is_active?"":' <span class="pill">Inativo</span>'}</td><td>${esc(c.unit)}</td><td><input type="number" min="0" step="0.01" id="cost_${c.id}" value="${Number(c.unit_cost||0).toFixed(2)}" style="max-width:110px"></td><td><button class="btn" type="button" onclick="saveCompanyCost('${c.id}')">Guardar</button> <button class="btn" type="button" onclick="toggleCompanyCost('${c.id}', ${!c.is_active})">${c.is_active?"Desativar":"Reativar"}</button> <button class="btn" type="button" onclick="deleteCompanyCost('${c.id}')">Excluir</button></td></tr>`).join("");
 const categoryTotals={};[...costs.map(x=>({category:x.category,amount:x.amount})),...entries.filter(x=>x.entry_type==="expense")].forEach(x=>{const k=x.category||"Outros";categoryTotals[k]=(categoryTotals[k]||0)+Number(x.amount||0)});
 if(autoLaundryCost)categoryTotals["Lavandaria automática"]=(categoryTotals["Lavandaria automática"]||0)+autoLaundryCost;
 if(autoAmenitiesCost)categoryTotals["Amenities automáticos"]=(categoryTotals["Amenities automáticos"]||0)+autoAmenitiesCost;
 if(autoKitchenCost)categoryTotals["Kit cozinha automático"]=(categoryTotals["Kit cozinha automático"]||0)+autoKitchenCost;

 const profitTypologies=typologies.map(t=>{const selected=cleaningServices.filter(x=>String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]===t),manual= countedManualCleaning.filter(x=>String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]===t),revenue=selected.reduce((a,x)=>{const px=x.pricing&&typeof x.pricing==="object"?x.pricing:{},fx=finBy[x.id]||{},gross=Number(px.total??fx.total??x.agreed_amount??0),net=Number(px.subtotal??fx.subtotal??(gross/(1+(x.tax_country==="PT"?.23:.21))));return a+net},0)+manual.reduce((a,x)=>a+Number(x.amount||0),0),serviceCost=selected.reduce((a,x)=>a+Number(serviceCosts[x.id]||0)+Number(autoCostsByService[x.id]?.total||0),0),manualTypologyCost=entries.filter(x=>x.entry_type==="expense"&&String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0]===t).reduce((a,x)=>a+Number(x.amount||0),0),cost=serviceCost+manualTypologyCost,count=Number(typ[t].count||0),direct=revenue-cost,allocated=(payroll+transport+sharedOther)*(monthlyCleaningCount?count/monthlyCleaningCount:0),net=direct-allocated;return {type:t,count,revenue,cost,direct,allocated,net,margin:revenue?net/revenue*100:0}});
 const profitTotals=profitTypologies.reduce((a,x)=>({count:a.count+x.count,revenue:a.revenue+x.revenue,cost:a.cost+x.cost,direct:a.direct+x.direct,allocated:a.allocated+x.allocated,net:a.net+x.net}),{count:0,revenue:0,cost:0,direct:0,allocated:0,net:0});
 const profitMax=Math.max(1,...profitTypologies.flatMap(x=>[Math.abs(x.direct),Math.abs(x.net)]));
 const profitMoney=v=>Number(v||0).toLocaleString("es-ES",{style:"currency",currency:"EUR"});
 const profitRows=profitTypologies.map(x=>'<tr><td><b>'+x.type+'</b></td><td>'+x.count+'</td><td>'+profitMoney(x.revenue)+'</td><td>'+profitMoney(x.cost)+'</td><td class="'+(x.direct>=0?'rpc-profit-green':'rpc-profit-red')+'">'+profitMoney(x.direct)+'</td><td>'+profitMoney(x.allocated)+'</td><td class="'+(x.net>=0?'rpc-profit-green':'rpc-profit-red')+'">'+profitMoney(x.net)+'</td><td>'+x.margin.toLocaleString("es-ES",{maximumFractionDigits:1})+'%</td></tr>').join("");
 const profitBars=profitTypologies.map(x=>'<div class="rpc-profit-bar-group"><div class="rpc-profit-bars-pair"><div class="rpc-profit-bar" title="Lucro directo: '+profitMoney(x.direct)+'" style="height:'+Math.max(3,Math.abs(x.direct)/profitMax*100)+'%"></div><div class="rpc-profit-bar net" title="Lucro líquido: '+profitMoney(x.net)+'" style="height:'+Math.max(3,Math.abs(x.net)/profitMax*100)+'%"></div></div><span class="rpc-profit-bar-label">'+x.type+'</span></div>').join("");
 const financeExpenseEntries=Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1]);
 const financePalette=["#a87932","#d1a34e","#e5c77f","#b98b58","#8c6848","#ead9b7"];
 const financeExpenseSum=financeExpenseEntries.reduce((a,x)=>a+Number(x[1]||0),0);
 let financeAngle=0;
 const financeStops=financeExpenseEntries.map((x,i)=>{const pct=financeExpenseSum?Number(x[1]||0)/financeExpenseSum*100:0;const a=financeAngle;financeAngle+=pct;return financePalette[i%financePalette.length]+" "+a.toFixed(2)+"% "+financeAngle.toFixed(2)+"%"}).join(",");
 const financeDonutStyle=financeStops?"background:conic-gradient("+financeStops+")":"background:#eee4d4";
 const financeLegend=financeExpenseEntries.length?financeExpenseEntries.slice(0,6).map((x,i)=>'<div class="rpc-fin-legend-row"><span><i class="rpc-fin-dot" style="background:'+financePalette[i%financePalette.length]+'"></i>'+esc(x[0])+'</span><b>'+fmt(x[1])+'</b></div>').join(""):'<div class="rpc-fin-note">Sem despesas registadas neste período.</div>';
 const financeScale=Math.max(1,totalRevenue,totalExpense);
 const financeOverviewHtml='<section class="rpc-finance"><div class="rpc-fin-head"><div><div class="eyebrow">ROMANO PROPERTY CARE · GESTÃO FINANCEIRA</div><h1>Finanças · Resumo Financeiro</h1><p>Visão geral de receitas, custos, despesas e resultado da empresa.</p></div><div class="rpc-fin-actions"><input id="financeMonth" type="month" value="'+esc(month)+'"><button class="btn gold" type="button" onclick="renderFinance()">Atualizar</button><button class="btn" type="button" onclick="newFinanceEntry()">＋ Lançamento</button></div></div>'+
 '<div class="rpc-fin-kpis"><div class="rpc-fin-kpi"><small>Receitas · sem IVA</small><strong>'+fmt(totalRevenue)+'</strong><em>'+countedCleaningQty+' limpezas contabilizadas</em></div><div class="rpc-fin-kpi"><small>Custos diretos</small><strong>'+fmt(directExpense+autoServiceExpense)+'</strong><em>Serviços, lavandaria e consumíveis</em></div><div class="rpc-fin-kpi"><small>Gastos gerais</small><strong>'+fmt(manualExpense+payroll+transport)+'</strong><em>Salários, transporte e outras despesas</em></div><div class="rpc-fin-kpi result"><small>Resultado do mês</small><strong>'+fmt(operating)+'</strong><em>'+(totalRevenue?((operating/totalRevenue)*100).toLocaleString("pt-PT",{maximumFractionDigits:1})+"% de margem":"Sem receita no período")+'</em></div><div class="rpc-fin-kpi"><small>Despesas totais</small><strong>'+fmt(totalExpense)+'</strong><em>Custos diretos + gastos gerais</em></div></div>'+
 '<div class="rpc-fin-layout"><div class="rpc-fin-card"><h3>Receitas e despesas do período</h3><div class="rpc-fin-bars"><div class="rpc-fin-barline"><span>Receitas</span><div class="rpc-fin-track"><div class="rpc-fin-fill" style="width:'+(totalRevenue/financeScale*100)+'%"></div></div><strong>'+fmt(totalRevenue)+'</strong></div><div class="rpc-fin-barline"><span>Despesas</span><div class="rpc-fin-track"><div class="rpc-fin-fill expense" style="width:'+(totalExpense/financeScale*100)+'%"></div></div><strong>'+fmt(totalExpense)+'</strong></div><div class="rpc-fin-barline"><span>Resultado</span><div class="rpc-fin-track"><div class="rpc-fin-fill" style="width:'+(Math.abs(operating)/financeScale*100)+'%;'+(operating<0?'background:linear-gradient(90deg,#d58c80,#a64035)':'')+'"></div></div><strong class="'+(operating>=0?'rpc-fin-positive':'rpc-fin-negative')+'">'+fmt(operating)+'</strong></div></div><p class="rpc-fin-note">Valores calculados a partir dos serviços concluídos e dos lançamentos registados no mês selecionado. Faturas e pagamentos são apresentados separadamente para evitar duplicação.</p></div>'+
 '<div class="rpc-fin-card"><h3>Distribuição dos gastos</h3><div class="rpc-fin-split"><div class="rpc-fin-donut" style="'+financeDonutStyle+'"><div class="rpc-fin-donut-center">'+fmt(financeExpenseSum)+'<small>Total por categoria</small></div></div><div class="rpc-fin-legend">'+financeLegend+'</div></div></div></div>'+
 '<div class="rpc-fin-layout"><div class="rpc-fin-card"><h3>Resumo por tipologia</h3><div style="overflow-x:auto"><table class="rpc-fin-table"><thead><tr><th>Tipo</th><th>Limpezas</th><th>Faturação</th><th>Custos diretos</th><th>Margem direta</th></tr></thead><tbody>'+typologies.map(t=>'<tr><td><b>'+t+'</b></td><td>'+typ[t].count+'</td><td>'+fmt(typ[t].revenue)+'</td><td>'+fmt(typ[t].cost)+'</td><td class="'+(typ[t].revenue-typ[t].cost>=0?'rpc-fin-positive':'rpc-fin-negative')+'">'+fmt(typ[t].revenue-typ[t].cost)+'</td></tr>').join("")+'</tbody></table></div></div><div class="rpc-fin-card"><h3>Resultado do período</h3><div class="rpc-fin-legend"><div class="rpc-fin-legend-row"><span>Receitas sem IVA</span><b>'+fmt(totalRevenue)+'</b></div><div class="rpc-fin-legend-row"><span>Custos diretos</span><b>− '+fmt(directExpense+autoServiceExpense)+'</b></div><div class="rpc-fin-legend-row"><span>Salários</span><b>− '+fmt(payroll)+'</b></div><div class="rpc-fin-legend-row"><span>Transporte</span><b>− '+fmt(transport)+'</b></div><div class="rpc-fin-legend-row"><span>Outras despesas</span><b>− '+fmt(manualExpense)+'</b></div><div class="rpc-fin-legend-row" style="border-top:1px solid #e9decd;padding-top:10px;font-size:13px"><span><b>Resultado final</b></span><b class="'+(operating>=0?'rpc-fin-positive':'rpc-fin-negative')+'">'+fmt(operating)+'</b></div></div></div></div></section>';
  const typRows=typologies.map(t=>'<tr><td><b>'+t+'</b></td><td>'+typ[t].count+'</td><td>'+fmt(typ[t].gross)+'</td><td>'+fmt(typ[t].revenue)+'</td><td>'+fmt(typ[t].tax)+'</td><td>'+fmt(typ[t].cost)+'</td><td><b>'+fmt(typ[t].revenue-typ[t].cost)+'</b></td></tr>').join("");
 const expenseRows=Object.entries(categoryTotals).sort((a,b)=>b[1]-a[1]).map(([k,v])=>'<tr><td>'+esc(k)+'</td><td>'+fmt(v)+'</td></tr>').join("");
 window.__financeEntriesById=Object.fromEntries(entries.map(x=>[x.id,x]));
 window.__financePropertyById=propertyBy;
 const entryRows=entries.map(x=>{
  const p=x.property_id?propertyBy[x.property_id]:null;
  const isMaintenance=String(x.category||"").toLowerCase()==="manutenção";
  const combined=/combinad/i.test(String(x.description||""));
  const shortService=isMaintenance?(combined?"Serviços combinados":"Serviço de manutenção"):(x.description||x.category||"—");
  const detailsButton=isMaintenance?'<button class="btn" type="button" onclick="openFinanceEntryDetails(&#39;'+String(x.id)+'&#39;)">Ver serviço</button>':"";
  return '<tr><td>'+esc(x.entry_date)+'</td><td><span class="pill">'+(x.entry_type==="income"?"Receita":"Despesa")+'</span></td><td>'+esc(x.category)+'</td><td>'+esc(shortService)+'</td><td>'+esc(p?.name||p?.code||"—")+'</td><td>'+esc(x.typology||"—")+'</td><td>'+Number(x.quantity||0)+'</td><td>'+fmt(x.amount)+'</td><td><div style="display:flex;align-items:center;gap:6px;flex-wrap:nowrap;min-width:max-content">'+detailsButton+'<button class="btn" type="button" onclick="editFinanceEntry(&#39;'+String(x.id)+'&#39;)">Editar</button> <button class="btn" type="button" onclick="deleteFinanceEntry(&#39;'+String(x.id)+'&#39;)">Apagar</button></div></td></tr>';
 }).join("");
 $("content").innerHTML=financeOverviewHtml+
 '<div class="panel"><div class="panel-head"><div><h3>Financeiro · ROMANO PROPERTY CARE</h3><div class="muted">Mês: '+esc(month)+' · Os serviços concluídos vêm da operação; os lançamentos manuais ficam guardados no PostgreSQL.</div></div><div class="actions"><button class="btn" type="button" onclick="openPage(\'company_costs\')">Custos da empresa</button><input id="financeMonth" type="month" value="'+esc(month)+'" style="max-width:165px"><button class="btn gold" type="button" onclick="renderFinance()">Atualizar</button><button class="btn" type="button" onclick="newFinanceEntry()">＋ Novo lançamento</button></div></div>'+
 '<div class="grid"><div class="stat"><small>Faturação sem IVA</small><strong>'+fmt(totalRevenue)+'</strong></div><div class="stat"><small>IVA incluído na faturação</small><strong>'+fmt(totalVatBilled)+'</strong></div><div class="stat"><small>Total faturado com IVA</small><strong>'+fmt(totalGrossBilled)+'</strong></div><div class="stat"><small>Gastos totais do mês</small><strong>'+fmt(totalExpense)+'</strong></div><div class="stat"><small>Lucro / prejuízo do mês</small><strong>'+fmt(operating)+'</strong></div><div class="stat"><small>Lucro médio por limpeza</small><strong>'+fmt(monthlyCleaningCount?operating/monthlyCleaningCount:0)+'</strong></div></div>'+
 '<div class="grid"><div class="stat"><small>Serviços concluídos</small><strong>'+completedServices.length+'</strong></div><div class="stat"><small>Receita total</small><strong>'+fmt(totalRevenue)+'</strong></div><div class="stat"><small>Faturas emitidas (informativo)</small><strong>'+fmt(invoices.reduce((a,x)=>a+Number(x.total||0),0))+'</strong></div><div class="stat"><small>Pagamentos recebidos (informativo)</small><strong>'+fmt(payments.reduce((a,x)=>a+Number(x.amount||0),0))+'</strong></div></div></div>'+
 ''+
 '<div class="panel"><div class="panel-head"><h3>Quantidade diária de limpezas por tipologia</h3><span class="muted">Operação e lançamentos manuais conciliados; sem duplicar o mesmo apartamento no mesmo dia. Manutenção excluída.</span></div>'+(()=>{const daily={};cleaningServices.forEach(x=>{const d=dayKey(x.finished_at),t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0];if(!d||!t)return;daily[d]??={T1:0,T2:0,T3:0,T4:0,T5:0};daily[d][t]++});countedManualCleaning.forEach(x=>{const d=String(x.entry_date||""),t=String(x.typology||"").toUpperCase().match(/T[1-5]/)?.[0];if(!d||!t)return;daily[d]??={T1:0,T2:0,T3:0,T4:0,T5:0};daily[d][t]+=Math.max(0,Number(x.quantity||1))});const days=Object.keys(daily).sort();return days.length?'<div style="overflow-x:auto"><table class="table"><thead><tr><th>Data</th><th>T1</th><th>T2</th><th>T3</th><th>T4</th><th>T5</th><th>Total</th></tr></thead><tbody>'+days.map(d=>{const z=daily[d],n=typologies.reduce((a,t)=>a+z[t],0);return '<tr><td>'+esc(d)+'</td>'+typologies.map(t=>'<td>'+z[t]+'</td>').join('')+'<td><b>'+n+'</b></td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">Sem limpezas registadas neste período.</div>'})()+'</div>'+
 '<div class="panel"><div class="panel-head"><h3>Lucro detalhado por apartamento</h3><span class="muted">Receita − custos diretos − parcela dos salários e transportes.</span></div><div style="overflow-x:auto"><table class="table"><thead><tr><th>Apartamento</th><th>Tipo</th><th>Camas</th><th>Venda</th><th>Gastos diretos</th><th>Fixos rateados</th><th>Lucro estimado</th></tr></thead><tbody>'+propertyDetailRows+'</tbody></table></div></div>'+
 '<div class="panel"><div class="panel-head"><h3>Faturação e margem por tipologia</h3><span class="muted">Total com IVA, base sem IVA e IVA incluído, discriminados por tipologia.</span></div><div style="overflow-x:auto"><table class="table"><thead><tr><th>Tipologia</th><th>Quantidade</th><th>Total com IVA</th><th>Sem IVA</th><th>IVA</th><th>Custos diretos</th><th>Margem</th></tr></thead><tbody>'+typRows+'</tbody></table></div>'+
 '<div class="panel"><div class="panel-head"><h3>Despesas por categoria</h3><span class="muted">Inclui apenas despesas efetivamente lançadas manualmente e custos de serviço registados.</span></div>'+(expenseRows?'<table class="table"><thead><tr><th>Categoria</th><th>Total</th></tr></thead><tbody>'+expenseRows+'</tbody></table>':'<div class="empty">Ainda não existem despesas registadas neste mês.</div>')+'</div>'+
 '<div class="panel"><div class="panel-head"><h3>Lançamentos manuais</h3><span class="muted">Vendas extras, salários, lavandaria, montagem, amenities, kits, transporte e despesas fixas.</span></div>'+(entryRows?'<div style="overflow-x:auto"><table class="table"><thead><tr><th>Data</th><th>Tipo</th><th>Categoria</th><th>Serviço</th><th>Imóvel</th><th>Tipologia</th><th>Qtd.</th><th>Valor</th><th></th></tr></thead><tbody>'+entryRows+'</tbody></table></div>':'<div class="empty">Nenhum lançamento manual. Use “Novo lançamento” para registar vendas extras ou despesas.</div>')+'</div>'+
 '<div class="panel"><div class="muted"><b>Nota:</b> as faturas e os pagamentos são apresentados separadamente para não somar duas vezes a mesma receita. Despesas sem tipologia entram no resultado mensal, mas não são distribuídas artificialmente pelas margens T1–T5.</div></div>';
}
async function renderCompanyCostsPage(){
 const fmt=v=>Number(v||0).toLocaleString("es-ES",{style:"currency",currency:"EUR"});
 if(role()!=="admin"){$("content").innerHTML='<div class="panel"><div class="msg">Apenas o Administrador pode gerir os custos da empresa.</div></div>';return}
 const r=await sb.from("company_cost_catalog").select("id,cost_key,name,unit,unit_cost,is_active").eq("company_id",currentProfile.company_id).order("name");
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const items=r.data||[],active=items.filter(x=>x.is_active),inactive=items.length-active.length;
 const total=active.reduce((a,x)=>a+Number(x.unit_cost||0),0);
 const categoryOf=x=>{const n=String(x.name||"").toLowerCase()+" "+String(x.cost_key||"").toLowerCase();if(/sal[aá]rio|equipa|funcion/.test(n))return "Equipa";if(/lavand|roupa|cama|lenç|lenc/.test(n))return "Lavandaria e roupa";if(/amenit|shampoo|sab|gel|papel|kit.*cozinha|cozinha/.test(n))return "Amenities e kits";if(/limpeza|deterg|produto|material/.test(n))return "Limpeza e materiais";if(/transp|combust|desloc/.test(n))return "Transporte e operação";return "Outros custos"};
 const groups=["Equipa","Lavandaria e roupa","Amenities e kits","Limpeza e materiais","Transporte e operação","Outros custos"];
 const categoryTotals=groups.map(g=>({name:g,items:active.filter(x=>categoryOf(x)===g),value:active.filter(x=>categoryOf(x)===g).reduce((a,x)=>a+Number(x.unit_cost||0),0)})).filter(g=>g.items.length);
 const maxCategory=Math.max(1,...categoryTotals.map(g=>g.value));
 const categoryRows=categoryTotals.map(g=>'<div class="rpc-cost-overview-row"><div class="rpc-cost-overview-label"><span>'+esc(g.name)+'</span><b>'+fmt(g.value)+'</b></div><div class="rpc-cost-overview-track"><i style="width:'+Math.max(2,g.value/maxCategory*100)+'%"></i></div><small>'+g.items.length+' custos ativos · soma de referências unitárias</small></div>').join("");
 const cards=items.map(x=>({x,group:categoryOf(x)}));
 const sectionHtml=groups.map(g=>{const group=cards.filter(v=>v.group===g);if(!group.length)return "";return '<section class="rpc-cost-section" data-cost-section="'+g+'"><h3 class="rpc-cost-section-title">'+g+' <span>'+group.length+' itens</span></h3><div class="rpc-cost-grid">'+group.map(({x})=>'<article class="rpc-cost-item '+(x.is_active?'':'inactive')+'" data-cost-search="'+esc((x.name+" "+x.unit+" "+x.cost_key).toLowerCase())+'"><div class="rpc-cost-item-top"><div><div class="rpc-cost-item-name">'+esc(x.name)+'</div><div class="rpc-cost-item-meta">Custo de referência · '+esc(x.unit||"unidade")+'</div></div><span class="rpc-cost-status '+(x.is_active?'':'off')+'">'+(x.is_active?'Ativo':'Inativo')+'</span></div><div class="rpc-cost-edit"><input type="number" min="0" step="0.01" id="cost_'+x.id+'" value="'+Number(x.unit_cost||0).toFixed(2)+'" aria-label="Valor de '+esc(x.name)+'"><span class="rpc-cost-unit">€ / '+esc(x.unit||"unidade")+'</span></div><div class="rpc-cost-item-actions"><button class="btn gold" type="button" onclick="saveCompanyCost(\''+x.id+'\')">Guardar valor</button><button class="btn" type="button" onclick="toggleCompanyCost(\''+x.id+'\','+(!x.is_active)+')">'+(x.is_active?'Desativar':'Reativar')+'</button><button class="btn" type="button" onclick="deleteCompanyCost(\''+x.id+'\')">Excluir</button></div></article>').join("")+'</div></section>'}).join("");
 $("content").innerHTML='<section class="rpc-costs rpc-costs-dashboard"><div class="rpc-cost-head"><div><div class="eyebrow">ROMANO PROPERTY CARE · GESTÃO OPERACIONAL</div><h1>Custos da Empresa</h1><p>Visão organizada do catálogo de custos e dos respetivos valores de referência.</p></div><div class="rpc-cost-actions"><button class="btn" type="button" onclick="openPage(\'finance\')">← Voltar a Finanças</button></div></div><div class="rpc-cost-dashboard-kpis"><div class="rpc-cost-dash-kpi"><span class="rpc-cost-dash-icon">▤</span><small>Custos cadastrados</small><strong>'+items.length+'</strong><em>Registos no catálogo</em></div><div class="rpc-cost-dash-kpi"><span class="rpc-cost-dash-icon">✓</span><small>Custos ativos</small><strong>'+active.length+'</strong><em>Disponíveis para utilização</em></div><div class="rpc-cost-dash-kpi"><span class="rpc-cost-dash-icon">€</span><small>Referências unitárias ativas</small><strong>'+fmt(total)+'</strong><em>Soma dos valores do catálogo</em></div><div class="rpc-cost-dash-kpi rpc-cost-dash-muted"><span class="rpc-cost-dash-icon">◷</span><small>Custos inativos</small><strong>'+inactive+'</strong><em>Não considerados como ativos</em></div></div><div class="rpc-cost-dashboard-grid"><div class="rpc-cost-overview-card"><div class="rpc-cost-card-title"><div><h3>Distribuição por categoria</h3><p>Valores de referência unitária dos custos ativos</p></div><span class="rpc-cost-gold-mark">◆</span></div>'+(categoryRows||'<div class="rpc-cost-empty">Ainda não existem custos ativos.</div>')+'</div><div class="rpc-cost-overview-card rpc-cost-shortcuts"><div class="rpc-cost-card-title"><div><h3>Acessos rápidos</h3><p>Gestão do catálogo</p></div><span class="rpc-cost-gold-mark">✦</span></div><button type="button" onclick="document.getElementById(\'rpcCostCatalog\').scrollIntoView({behavior:\'smooth\'})"><b>＋</b><span>Consultar e editar custos</span></button><button type="button" onclick="openPage(\'finance\')"><b>▥</b><span>Abrir resumo financeiro</span></button></div></div><div class="rpc-cost-catalog-panel" id="rpcCostCatalog"><div class="rpc-cost-toolbar"><div><b>Catálogo de custos</b><div class="muted" style="font-size:11px;margin-top:4px">Edite os valores e guarde individualmente. As ações existentes foram mantidas.</div></div><input class="rpc-cost-search" id="companyCostSearch" type="search" placeholder="Pesquisar custo, unidade ou código..." oninput="filterCompanyCosts(this.value)"></div>'+(items.length?sectionHtml:'<div class="rpc-cost-empty">Ainda não existem custos cadastrados.</div>')+'<p class="rpc-fin-note">Nota: estes valores são referências unitárias, não despesas mensais. A soma apresentada não representa o total gasto no mês e não entra automaticamente no resultado financeiro sem um lançamento ou custo associado ao serviço.</p></div></section>';
}
function filterCompanyCosts(value){
 const q=String(value||"").trim().toLowerCase();
 document.querySelectorAll(".rpc-cost-item").forEach(el=>{el.style.display=el.dataset.costSearch.includes(q)?"":"none"});
 document.querySelectorAll(".rpc-cost-section").forEach(el=>{el.style.display=el.querySelectorAll('.rpc-cost-item:not([style*="display: none"])').length?"":"none"});
}
async function saveCompanyCost(id){
 if(role()!=="admin"){toast("Apenas o Administrador pode alterar custos.");return}
 const input=$("cost_"+id),value=Number(String(input?.value||"").replace(",","."));
 if(!Number.isFinite(value)||value<0){toast("Introduza um custo válido.");return}
 const r=await sb.from("company_cost_catalog").update({unit_cost:value,updated_at:new Date().toISOString(),updated_by:currentUser.id}).eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível atualizar: "+r.error.message);return}
 toast("Custo atualizado. Os próximos cálculos já usarão este valor.");renderCompanyCostsPage();
}
async function toggleCompanyCost(id,active){
 if(role()!=="admin"||!id)return;
 if(!confirm(active?"Reativar este custo? Voltará a entrar nos cálculos.":"Desativar este custo? Deixará de entrar nos cálculos futuros."))return;
 const r=await sb.from("company_cost_catalog").update({is_active:active,updated_at:new Date().toISOString(),updated_by:currentUser.id}).eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível alterar o custo: "+r.error.message);return}
 toast(active?"Custo reativado.":"Custo desativado.");await renderCompanyCostsPage();
}
async function deleteCompanyCost(id){
 if(role()!=="admin"||!id)return;
 if(!confirm("Excluir definitivamente este custo do catálogo? Esta ação não pode ser desfeita."))return;
 const r=await sb.from("company_cost_catalog").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(r.error){toast("Não foi possível excluir: "+r.error.message);return}
 toast("Custo excluído do catálogo.");await renderCompanyCostsPage();
}

function newFinanceEntry(){
 if(role()!=="admin"){toast("Apenas o Administrador pode registar movimentos financeiros.");return}
 openFinanceEntryForm(null);
}
async function editFinanceEntry(id){
 if(role()!=="admin"||!id)return;
 const r=await sb.from("finance_entries").select("*").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(r.error||!r.data){toast("Não foi possível abrir o lançamento: "+(r.error?.message||"não encontrado"));return}
 openFinanceEntryForm(r.data);
}
async function openFinanceEntryForm(x){
 const [cr,pr,mc,cc]=await Promise.all([
  sb.from("clients").select("id,name").eq("company_id",currentProfile.company_id).order("name"),
  sb.from("properties").select("id,name,code,client_id,property_type").eq("company_id",currentProfile.company_id).order("name"),
  sb.from("service_catalog").select("id,name,price,unit,active").eq("company_id",currentProfile.company_id).eq("category","maintenance").eq("active",true).order("name"),
  sb.from("service_catalog").select("id,code,name,price,unit,active").eq("company_id",currentProfile.company_id).eq("category","cleaning").eq("active",true).order("name")
 ]);
 if(cr.error||pr.error){toast("Não foi possível carregar clientes e apartamentos.");return}
 window.__financeProperties=pr.data||[];
 const clients=(cr.data||[]).map(v=>'<option value="'+v.id+'" '+(x?.client_id===v.id?"selected":"")+' >'+esc(v.name)+'</option>').join("");
 const props=(pr.data||[]).map(v=>'<option value="'+v.id+'" '+(x?.property_id===v.id?"selected":"")+' >'+esc(v.name||v.code)+' · '+esc(v.code||"")+(v.property_type?" · "+esc(v.property_type):"")+'</option>').join("");
 const maint=(mc.data||[]).map(v=>'<option value="'+v.id+'" data-rate="'+Number(v.price||0)+'">'+esc(v.name)+' · '+Number(v.price||0).toFixed(2)+' € / '+esc(v.unit||"hora")+'</option>').join("");
 const clean=(cc.data||[]).map(v=>'<option value="'+v.code+'" data-price="'+(v.price==null?"":v.price)+'">'+esc(v.name)+' · '+(v.price==null?"Consultar":Number(v.price).toFixed(2)+" €")+'</option>').join("");
 const cats=["Limpeza","Manutenção","Salários","Lavandaria","Montagem de apartamentos","Amenities","Kits de cozinha","Transporte e deslocações","Materiais de limpeza","Renda e despesas fixas","Água, luz e comunicações","Venda de roupa / packs","Venda de amenities / kits","Outras receitas","Outras despesas"];
 const selectedCat=x?.category||"Limpeza";
 openModal(x?"Editar lançamento financeiro":"Novo lançamento financeiro",
 '<form onsubmit="saveFinanceEntry(event,'+(x?"\&#39;"+String(x.id)+"\&#39;":"null")+')"><div class="two"><div class="field"><label>Tipo de movimento</label><select id="feType"><option value="income" '+(x?.entry_type!=="expense"?"selected":"")+' >Receita / venda extra</option><option value="expense" '+(x?.entry_type==="expense"?"selected":"")+' >Despesa</option></select></div><div class="field"><label>Data</label><input id="feDate" type="date" value="'+esc(x?.entry_date||new Date().toLocaleDateString("en-CA",{timeZone:"Europe/Madrid"}))+'" required></div></div>'+
 '<div class="two"><div class="field"><label>Cliente</label><select id="feClient" onchange="financeFilterProperties()"><option value="">Selecionar cliente</option>'+clients+'</select></div><div class="field"><label>Apartamento</label><select id="feProperty" onchange="financePropertyChanged()"><option value="">Selecionar apartamento</option>'+props+'</select></div></div>'+
 '<div class="two"><div class="field"><label>Serviço / categoria</label><select id="feCategory" onchange="financeCategoryChanged()">'+cats.map(v=>'<option '+(selectedCat===v?"selected":"")+' >'+v+'</option>').join("")+'</select></div><div class="field"><label>Tipologia</label><select id="feTypology" onchange="financeTypologyChanged()"><option value="">Selecionar tipologia</option>'+["T1","T2","T3","T4","T5"].map(v=>'<option '+(x?.typology===v?"selected":"")+' >'+v+'</option>').join("")+'</select></div></div>'+
 '<div id="feCleaningBox" class="panel" style="display:none;margin:8px 0"><div class="field"><label>Tipo de limpeza</label><select id="feCleaningType" onchange="financeCleaningChanged()"><option value="">Selecionar limpeza / tipologia</option>'+clean+'</select></div><div class="muted">O valor é sugerido pelo catálogo de limpeza e pode ser ajustado manualmente abaixo.</div></div>'+
 '<div id="feMaintenanceBox" class="panel" style="display:none;margin:8px 0"><div class="field"><label>Trabalho de manutenção (catálogo)</label><select id="feMaintenanceType" onchange="financeMaintenanceChanged()"><option value="">Selecionar trabalho</option>'+maint+'</select></div><div class="two"><div class="field"><label>Tempo no local (horas)</label><input id="feHours" type="number" inputmode="decimal" min="0.01" step="any" value="'+Number(x?.hours||x?.quantity||1)+'" oninput="financeRecalc()"></div><div class="field"><label>Valor por hora (€)</label><input id="feHourlyRate" type="number" min="0" step="0.01" value="'+Number(x?.unit_amount||0)+'" readonly></div></div><div class="field"><label>Descrição do trabalho efetuado</label><textarea id="feWorkDescription" maxlength="500" placeholder="Ex.: reparação, pintura, troca de torneira...">'+esc(x?.description||"")+'</textarea></div></div>'+
 '<div class="field"><label>Descrição / observações</label><textarea id="feDescription" maxlength="500" placeholder="Detalhes adicionais">'+esc(x?.description||"")+'</textarea></div>'+
 '<div id="feGeneralValues" class="two"><div class="field"><label>Quantidade</label><input id="feQuantity" type="number" min="0.01" step="0.01" value="'+Number(x?.quantity||1)+'" oninput="financeRecalc()" required></div><div class="field"><label>Valor unitário (€)</label><input id="feUnitAmount" type="number" min="0" step="0.01" value="'+Number(x?.unit_amount||0)+'" oninput="financeRecalc()" required></div></div>'+
 '<div class="muted" style="margin:8px 0">Total calculado: <b id="feTotal">0,00 €</b></div><div class="actions"><button class="btn gold" type="submit">Guardar</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>');
 financeFilterProperties();financeCategoryChanged();financeRecalc();
}
function financeFilterProperties(){
 const client=$("feClient")?.value,sel=$("feProperty");if(!sel)return;const keep=sel.value;
 const rows=(window.__financeProperties||[]).filter(v=>!client||v.client_id===client);
 sel.innerHTML='<option value="">Selecionar apartamento</option>'+rows.map(v=>'<option value="'+v.id+'">'+esc(v.name||v.code)+' · '+esc(v.code||"")+(v.property_type?" · "+esc(v.property_type):"")+'</option>').join("");
 if(rows.some(v=>v.id===keep))sel.value=keep;
 financePropertyChanged();
}
function financePropertyChanged(){
 const id=$("feProperty")?.value,p=(window.__financeProperties||[]).find(v=>v.id===id);
 if(p&&$("feClient")&&p.client_id)$("feClient").value=p.client_id;
 if(p&&$("feTypology")&&!$("feTypology").value){const m=String(p.property_type||"").toUpperCase().match(/T[1-5]/);if(m)$("feTypology").value=m[0];}
 if($("feCategory")?.value==="Limpeza"&&$("feTypology")?.value){const t=$("feTypology").value,opts=Array.from($("feCleaningType")?.options||[]),match=opts.find(v=>v.value.startsWith(t+"-"))||opts.find(v=>v.value===t);if(match){$("feCleaningType").value=match.value;financeCleaningChanged();}}
 financeTypologyChanged();
}
function financeCategoryChanged(){
 const cat=$("feCategory")?.value,cleaning=cat==="Limpeza",maintenance=cat==="Manutenção";
 if($("feCleaningBox"))$("feCleaningBox").style.display=cleaning?"block":"none";
 if($("feMaintenanceBox"))$("feMaintenanceBox").style.display=maintenance?"block":"none";
 if($("feGeneralValues"))$("feGeneralValues").style.display=maintenance?"none":"grid";
 if($("feDescription"))$("feDescription").parentElement.style.display=maintenance?"none":"block";
 if($("feQuantity"))$("feQuantity").required=!maintenance;
 if($("feUnitAmount"))$("feUnitAmount").required=!maintenance;
 if($("feHours"))$("feHours").required=maintenance;
 if($("feMaintenanceType"))$("feMaintenanceType").required=maintenance;
 financeRecalc();
}
function financeTypologyChanged(){
 if($("feCategory")?.value!=="Limpeza")return;
 const t=$("feTypology")?.value;if(!t)return;
 const opts=Array.from($("feCleaningType")?.options||[]),match=opts.find(v=>v.value===t)||opts.find(v=>v.value.startsWith(t+"-"));
 if(match&&$("feUnitAmount"))$("feUnitAmount").value=match.dataset.price||0;
 financeRecalc();
}
function financeCleaningChanged(){
 const opt=$("feCleaningType")?.selectedOptions?.[0];if(!opt)return;
 if($("feTypology")){const code=opt.value;const typ=code.match(/^T[1-5]/);if(typ)$("feTypology").value=typ[0];}
 if($("feUnitAmount"))$("feUnitAmount").value=opt.dataset.price||0;
 financeRecalc();
}
function financeMaintenanceChanged(){
 const opt=$("feMaintenanceType")?.selectedOptions?.[0];if(!opt)return;
 if($("feHourlyRate"))$("feHourlyRate").value=opt.dataset.rate||0;
 if($("feMaintenanceType")?.value && Number(opt.dataset.rate||0)<=0){toast("Este serviço não tem preço/hora ativo no catálogo.");}
 financeRecalc();
}
function financeRecalc(){
 const maintenance=$("feCategory")?.value==="Manutenção";
 const parseFinanceNumber=v=>Number(String(v??"").trim().replace(",","."));
 const qty=parseFinanceNumber(maintenance?$("feHours")?.value:$("feQuantity")?.value)||0;
 const rate=parseFinanceNumber(maintenance?$("feHourlyRate")?.value:$("feUnitAmount")?.value)||0;
 const total=qty*rate,out=$("feTotal");if(out)out.textContent=total.toLocaleString("pt-PT",{style:"currency",currency:"EUR"});
}
async function saveFinanceEntry(e,id=null){
 e.preventDefault();if(role()!=="admin"){toast("Apenas o Administrador pode guardar movimentos financeiros.");return}
 const maintenance=$("feCategory").value==="Manutenção";
 const parseFinanceNumber=v=>Number(String(v??"").trim().replace(",","."));
 const quantity=parseFinanceNumber(maintenance?$("feHours").value:$("feQuantity").value),unit=parseFinanceNumber(maintenance?$("feHourlyRate").value:$("feUnitAmount").value);
 if(maintenance&&!$("feMaintenanceType")?.value){toast("Selecione o trabalho no catálogo de manutenção.");$("feMaintenanceType")?.focus();return}
 if(!Number.isFinite(quantity)||quantity<=0||!Number.isFinite(unit)||unit<=0){toast("Introduza apenas as horas e confirme a tarifa automática do catálogo.");return}
 const propertyId=$("feProperty").value||null,property=(window.__financeProperties||[]).find(v=>v.id===propertyId);
 const maintenanceName=maintenance?($("feMaintenanceType").selectedOptions?.[0]?.textContent||"").split(" · ")[0]:""; const description=maintenance?([maintenanceName,$("feWorkDescription").value.trim()].filter(Boolean).join(" — ")):$("feDescription").value.trim();
 const payload={entry_type:$("feType").value,category:$("feCategory").value,description:description||null,typology:$("feTypology").value||null,quantity,unit_amount:unit,entry_date:$("feDate").value,client_id:$("feClient").value||property?.client_id||null,property_id:propertyId,hours:maintenance?quantity:null,hourly_rate:maintenance?unit:null,unit_mode:maintenance?"hour":"unit",unit_label:maintenance?"hora":($("feCategory").value==="Limpeza"?"limpeza":null)};
 const query=id?sb.from("finance_entries").update(payload).eq("id",id).eq("company_id",currentProfile.company_id):sb.from("finance_entries").insert({...payload,company_id:currentProfile.company_id,created_by:currentUser.id});
 const r=await query.select("id").single();if(r.error){toast("Não foi possível guardar: "+r.error.message);return}
 closeModal();toast(id?"Lançamento atualizado.":"Lançamento financeiro guardado.");await renderFinance();
}
async function deleteFinanceEntry(id){
 if(role()!=="admin"||!id)return;if(!confirm("Tem a certeza de que pretende apagar este lançamento? Esta ação não pode ser desfeita."))return;
 const r=await sb.from("finance_entries").delete().eq("id",id).eq("company_id",currentProfile.company_id);if(r.error){toast("Não foi possível apagar: "+r.error.message);return}
 toast("Lançamento apagado.");await renderFinance();
}


function romanoCatalogCategoryLabel(category){
 const m={material:"Materiales",linen:"Ropa",laundry:"Lavandería",amenities:"Amenities"};
 return m[category]||category;
}
async function romanoCatalogManager(category){
 const title=romanoCatalogCategoryLabel(category);
 const r=await sb.from("service_catalog").select("id,code,name,description,unit,price,tax_included,active,updated_at").eq("category",category).order("name");
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[],canWrite=demoMode||canManage();
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Catálogo · '+esc(title)+'</h3><div class="muted">Crea, edita, activa/desactiva y elimina los artículos que utiliza ROMANO PROPERTY CARE.</div></div>'+(canWrite?'<button class="btn gold" onclick="romanoCatalogNew(\''+category+'\')">＋ Añadir</button>':'')+'</div>'+
 (rows.length?'<table class="table"><thead><tr><th>Código</th><th>Nombre</th><th>Unidad</th><th>Valor</th><th>IVA</th><th>Activo</th><th></th></tr></thead><tbody>'+
 rows.map(x=>'<tr><td>'+esc(x.code||"—")+'</td><td><b>'+esc(x.name)+'</b><div class="muted">'+esc(x.description||"")+'</div></td><td>'+esc(x.unit||"—")+'</td><td>'+masterMoney(x.price||0)+'</td><td>'+esc(x.tax_included?"Incluido":"No incluido")+'</td><td>'+esc(x.active?"Sí":"No")+'</td><td><button class="btn" onclick="romanoCatalogEdit('+JSON.stringify(x.id)+')">Editar</button> <button class="btn" onclick="romanoCatalogDelete('+JSON.stringify(x.id)+','+JSON.stringify(category)+')">Eliminar</button></td></tr>').join("")+
 '</tbody></table>':'<div class="empty">No hay artículos en este catálogo.</div>')+'</div>';
}
async function romanoCatalogNew(category){romanoCatalogModal(category,null)}
async function romanoCatalogEdit(id){
 const r=await sb.from("service_catalog").select("id,category,code,name,description,unit,price,tax_included,active").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(r.error||!r.data){toast(r.error?.message||"Artículo no encontrado.");return}
 romanoCatalogModal(r.data.category,r.data);
}
function romanoCatalogModal(category,x){
 const edit=!!x, title=romanoCatalogCategoryLabel(category);
 openModal(edit?"Editar · "+title:"Añadir · "+title,
 '<div class="two"><div class="field"><label>Código</label><input id="rcCode" value="'+esc(x?.code||"")+'" placeholder="Ej. LIN-001"></div><div class="field"><label>Unidad</label><input id="rcUnit" value="'+esc(x?.unit||"unidad")+'" placeholder="unidad, kg, kit..."></div></div>'+
 '<div class="field"><label>Nombre</label><input id="rcName" value="'+esc(x?.name||"")+'" required></div>'+
 '<div class="field"><label>Descripción</label><textarea id="rcDescription">'+esc(x?.description||"")+'</textarea></div>'+
 '<div class="two"><div class="field"><label>Valor (€)</label><input id="rcPrice" type="number" min="0" step="0.01" value="'+Number(x?.price||0)+'"></div><div class="field"><label>IVA</label><select id="rcTax"><option value="false" '+(x?.tax_included?"":"selected")+'>No incluido</option><option value="true" '+(x?.tax_included?"selected":"")+
 '>Incluido</option></select></div></div><div class="field"><label>Activo</label><select id="rcActive"><option value="true" '+(x?.active!==false?"selected":"")+'>Sí</option><option value="false" '+(x?.active===false?"selected":"")+'>No</option></select></div>'+
 '<button type="button" class="primary" onclick="romanoCatalogSave('+JSON.stringify(x?.id||null)+','+JSON.stringify(category)+')">Guardar</button>');
}
async function romanoCatalogSave(id,category){
 if(!canManage()){toast("Solo Admin/Supervisor puede guardar artículos.");return}
 const cleanCategory=String(category||"").trim(),name=$("rcName")?.value.trim();
 if(!cleanCategory){toast("No se pudo identificar el catálogo.");return}
 if(!name){toast("Indique el nombre.");return}
 const code=$("rcCode")?.value.trim()||cleanCategory.slice(0,3).toUpperCase()+"-"+crypto.randomUUID().slice(0,8).toUpperCase();
 const args={p_action:id?"update":"insert",p_id:id||null,p_category:cleanCategory,p_code:code,p_name:name,p_description:$("rcDescription")?.value.trim()||null,p_unit:$("rcUnit")?.value.trim()||"unidad",p_price:Math.max(0,Number($("rcPrice")?.value||0)),p_tax_included:$("rcTax")?.value==="true",p_active:$("rcActive")?.value==="true"};
 try{
  const q=await sb.rpc("romano_catalog_manage",args);
  if(q.error)throw q.error;
  if(!q.data?.id)throw new Error("Supabase no confirmó el registro guardado.");
  closeModal();toast(id?"Artículo actualizado correctamente":"Artículo creado correctamente");
  await romanoCatalogManager(q.data.category||cleanCategory);
 }catch(e){
  const detail=e?.message||e?.details||e?.hint||String(e);
  toast("No se pudo guardar: "+detail);
  console.error("ROMANO catalog save",e);
 }
}
async function romanoCatalogDelete(id,category){
 if(!canManage()){toast("Solo Admin/Supervisor puede eliminar artículos.");return}
 if(!id)return;
 if(!confirm("¿Eliminar este artículo del catálogo?"))return;
 category=category||($("pageTitle")?.textContent?.includes("Materiales")?"material":$("pageTitle")?.textContent?.includes("Lavandería")?"laundry":$("pageTitle")?.textContent?.includes("Ropa")?"linen":"amenities");
 try{
  const q=await sb.rpc("romano_catalog_manage",{p_action:"delete",p_id:id});
  if(q.error)throw q.error;
  if(!q.data?.id)throw new Error("Supabase no confirmó la eliminación.");
  toast("Artículo eliminado correctamente");await romanoCatalogManager(q.data.category||category);
 }catch(e){toast("No se pudo eliminar: "+(e?.message||e?.details||String(e)))}
}
async function romanoStockManager(){
 const r=await sb.from("stock_items").select("id,name,sku,unit,quantity,min_quantity,category,unit_cost,notes").eq("company_id",currentProfile.company_id).order("name");
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[],canWrite=demoMode||canManage();
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Materiales y Stock</h3><div class="muted">El catálogo de materiales alimenta este stock. Cada artículo puede editarse y eliminarse.</div></div>'+(canWrite?'<button class="btn gold" onclick="romanoStockModal(null)">＋ Nuevo material</button>':'')+'</div>'+
 (rows.length?'<table class="table"><thead><tr><th>Material</th><th>SKU</th><th>Unidad</th><th>Stock</th><th>Mínimo</th><th>Coste</th><th></th></tr></thead><tbody>'+
 rows.map(x=>'<tr><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.sku||"—")+'</td><td>'+esc(x.unit)+'</td><td>'+esc(x.quantity)+'</td><td>'+esc(x.min_quantity)+'</td><td>'+masterMoney(x.unit_cost||0)+'</td><td>'+(canWrite?'<button class="btn" onclick="romanoStockModal('+JSON.stringify(x.id)+')">Editar</button> <button class="btn" onclick="romanoStockDelete('+JSON.stringify(x.id)+')">Eliminar</button>':'—')+'</td></tr>').join("")+
 '</tbody></table>':'<div class="empty">No hay materiales registrados.</div>')+'</div>';
}
async function romanoStockModal(id){
 let x=null;
 if(id){const r=await sb.from("stock_items").select("id,name,sku,unit,quantity,min_quantity,category,unit_cost,notes").eq("id",id).eq("company_id",currentProfile.company_id).single();if(r.error){toast(r.error.message);return}x=r.data}
 openModal(x?"Editar material":"Nuevo material",
 '<div class="two"><div class="field"><label>Material</label><input id="rsName" value="'+esc(x?.name||"")+'" required></div><div class="field"><label>Código numérico automático</label><input id="rsSku" value="'+esc(x?.sku||"")+'" readonly placeholder="Será gerado ao guardar"><small class="muted">O sistema atribui um número automaticamente. Não é necessário escrever o código.</small></div></div>'+
 '<div class="two"><div class="field"><label>Unidad</label><input id="rsUnit" value="'+esc(x?.unit||"unidad")+'"></div><div class="field"><label>Categoría</label><input id="rsCategory" value="'+esc(x?.category||"material")+'"></div></div>'+
 '<div class="two"><div class="field"><label>Cantidad actual</label><input id="rsQty" type="number" min="0" step="0.01" value="'+Number(x?.quantity||0)+'"></div><div class="field"><label>Mínimo</label><input id="rsMin" type="number" min="0" step="0.01" value="'+Number(x?.min_quantity||0)+'"></div></div>'+
 '<div class="field"><label>Coste unitario (€)</label><input id="rsCost" type="number" min="0" step="0.01" value="'+Number(x?.unit_cost||0)+'"></div><div class="field"><label>Notas</label><textarea id="rsNotes">'+esc(x?.notes||"")+'</textarea></div>'+
 '<button type="button" class="primary" onclick="romanoStockSave('+JSON.stringify(id||null)+')">Guardar</button>');
}
async function romanoStockSave(id){
 if(!canManage()){toast("Solo Admin/Supervisor puede guardar materiales.");return}
 const payload={name:$("rsName")?.value.trim(),sku:$("rsSku")?.value.trim()||null,unit:$("rsUnit")?.value.trim()||"unidad",category:$("rsCategory")?.value.trim()||"material",quantity:Math.max(0,Number($("rsQty")?.value||0)),min_quantity:Math.max(0,Number($("rsMin")?.value||0)),unit_cost:Math.max(0,Number($("rsCost")?.value||0)),notes:$("rsNotes")?.value.trim()||null,updated_at:new Date().toISOString()};
 if(!payload.name){toast("Indique el material.");return}
 try{
  let q;
  if(id)q=await sb.from("stock_items").update(payload).eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
  else q=await sb.from("stock_items").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,...payload}).select("id").single();
  if(q.error)throw q.error;
  if(id&&!q.data)throw new Error("Material no encontrado o no pertenece a esta empresa.");
  closeModal();toast(id?"Material actualizado correctamente":"Material creado correctamente");await romanoStockManager();
 }catch(e){toast("No se pudo guardar: "+(e?.message||String(e)))}
}
async function romanoStockDelete(id){
 if(!canManage()){toast("Solo Admin/Supervisor puede eliminar materiales.");return}
 if(!id||!confirm("¿Eliminar este material del stock?"))return;
 try{
  const q=await sb.from("stock_items").delete().eq("id",id).eq("company_id",currentProfile.company_id);
  if(q.error)throw q.error;
  toast("Material eliminado correctamente");await romanoStockManager();
 }catch(e){toast("No se pudo eliminar: "+(e?.message||String(e)))}
}
async function romanoRecurringManager(){
 const r=await sb.from("recurring_services").select("id,client_id,property_id,frequency,typology,priority,active,next_run_at,instructions").order("next_run_at",{ascending:true});
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[];
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Servicios recurrentes</h3><div class="muted">Programa servicios automáticos y mantén cada regla editable.</div></div><button class="btn gold" onclick="romanoRecurringModal(null)">＋ Nuevo recurrente</button></div>'+
 (rows.length?'<table class="table"><thead><tr><th>Frecuencia</th><th>Tipología</th><th>Prioridad</th><th>Próxima ejecución</th><th>Activo</th><th></th></tr></thead><tbody>'+
 rows.map(x=>'<tr><td>'+esc(x.frequency)+'</td><td>'+esc(x.typology||"—")+'</td><td>'+esc(x.priority)+'</td><td>'+esc(x.next_run_at?new Date(x.next_run_at).toLocaleString("es-ES"):"—")+'</td><td>'+esc(x.active?"Sí":"No")+'</td><td><button class="btn" onclick="romanoRecurringModal('+JSON.stringify(x.id)+')">Editar</button> <button class="btn" onclick="romanoRecurringDelete('+JSON.stringify(x.id)+')">Eliminar</button></td></tr>').join("")+
 '</tbody></table>':'<div class="empty">No hay servicios recurrentes.</div>')+'</div>';
}
async function romanoRecurringModal(id){
 let x=null;if(id){const r=await sb.from("recurring_services").select("*").eq("id",id).single();if(r.error){toast(r.error.message);return}x=r.data}
 const clients=await sb.from("clients").select("id,name").order("name");const props=await sb.from("properties").select("id,name,code").order("name");
 openModal(x?"Editar recurrente":"Nuevo recurrente",
 '<div class="two"><div class="field"><label>Cliente</label><select id="rrClient"><option value="">—</option>'+(clients.data||[]).map(v=>'<option value="'+v.id+'" '+(v.id===x?.client_id?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div><div class="field"><label>Propiedad</label><select id="rrProperty"><option value="">—</option>'+(props.data||[]).map(v=>'<option value="'+v.id+'" '+(v.id===x?.property_id?"selected":"")+'>'+esc(v.name)+' · '+esc(v.code||"")+'</option>').join("")+'</select></div></div>'+
 '<div class="two"><div class="field"><label>Frecuencia</label><select id="rrFrequency"><option value="daily">Diario</option><option value="weekly">Semanal</option><option value="biweekly">Quincenal</option><option value="monthly">Mensul</option></select></div><div class="field"><label>Tipología</label><input id="rrTypology" value="'+esc(x?.typology||"")+'" placeholder="T1, T2, T3..."></div></div>'+
 '<div class="two"><div class="field"><label>Prioridad</label><select id="rrPriority"><option value="normal">Normal</option><option value="urgent">Urgente</option><option value="high">Alta</option></select></div><div class="field"><label>Próxima ejecución</label><input id="rrNext" type="datetime-local" value="'+(x?.next_run_at?new Date(x.next_run_at).toISOString().slice(0,16):"")+'"></div></div>'+
 '<div class="field"><label>Activo</label><select id="rrActive"><option value="true" '+(x?.active!==false?"selected":"")+'>Sí</option><option value="false" '+(x?.active===false?"selected":"")+'>No</option></select></div><div class="field"><label>Instrucciones</label><textarea id="rrInstructions">'+esc(x?.instructions||"")+'</textarea></div>'+
 '<button type="button" class="primary" onclick="romanoRecurringSave('+JSON.stringify(id||null)+')">Guardar</button>');
 if(x)$("rrFrequency").value=x.frequency||"weekly";
}
async function romanoRecurringSave(id){
 const next=$("rrNext").value?new Date($("rrNext").value).toISOString():null;
 const payload={client_id:$("rrClient").value||null,property_id:$("rrProperty").value||null,frequency:$("rrFrequency").value,typology:$("rrTypology").value.trim()||null,priority:$("rrPriority").value,active:$("rrActive").value==="true",next_run_at:next,instructions:$("rrInstructions").value.trim()||null,updated_at:new Date().toISOString()};
 const r=id?await sb.from("recurring_services").update(payload).eq("id",id):await sb.from("recurring_services").insert({...payload,company_id:currentProfile.company_id,created_by:currentUser.id});
 if(r.error){toast(r.error.message);return}
 closeModal();toast("Servicio recurrente guardado");romanoRecurringManager();
}
async function romanoRecurringDelete(id){if(!canManage()){toast("Solo Admin/Supervisor puede eliminar recurrentes.");return}if(!confirm("¿Eliminar este servicio recurrente?"))return;const r=await sb.from("recurring_services").delete().eq("id",id);if(r.error){toast(r.error.message);return}toast("Recurrente eliminado");romanoRecurringManager()}
async function searchPage(){
 const q=prompt("Buscar en ROMANO PARTNERS:"); if(q===null)return; const term=q.trim(); if(!term){$("content").innerHTML='<div class="panel"><div class="empty">Escribe un término para buscar.</div></div>';return}
 const like="%"+term+"%";
 const [c,p,s,e]=await Promise.all([
  sb.from("clients").select("id,name,email,phone,client_code").or("name.ilike."+like+",email.ilike."+like+",phone.ilike."+like+",client_code.ilike."+like).limit(20),
  sb.from("properties").select("id,name,code,address,city").or("name.ilike."+like+",code.ilike."+like+",address.ilike."+like+",city.ilike."+like).limit(20),
  sb.from("services").select("id,code,service_type,typology,status").or("code.ilike."+like+",service_type.ilike."+like+",typology.ilike."+like+",status.ilike."+like).limit(20),
  sb.from("employee_profiles").select("id,full_name,employee_code,function_title").or("full_name.ilike."+like+",employee_code.ilike."+like+",function_title.ilike."+like).limit(20)
 ]);
 const html=(title,rows,fn)=>'<div class="panel"><h3>'+title+'</h3>'+(rows.length?rows.map(x=>'<div class="line-item"><span><b>'+esc(x.name||x.full_name||x.code||x.employee_code||"Registro")+'</b><br><small>'+esc(Object.values(x).filter(v=>typeof v==="string"&&v!==(x.name||x.full_name||x.code||x.employee_code)).slice(0,3).join(" · "))+'</small></span></div>').join(""):'<div class="empty">Sin resultados.</div>')+'</div>';
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Pesquisa global</h3><div class="muted">Resultados para: <b>'+esc(term)+'</b></div></div><button class="btn gold" onclick="searchPage()">Nueva búsqueda</button></div></div>'+html("Clientes",c.data||[])+html("Propiedades",p.data||[])+html("Servicios",s.data||[])+html("Funcionarios",e.data||[]);
}
async function reports(){
 const [sv,cl,pr,st,inv]=await Promise.all([sb.from("services").select("id,status,agreed_amount,scheduled_at"),sb.from("clients").select("id"),sb.from("properties").select("id"),sb.from("stock_items").select("id,quantity,min_quantity"),sb.from("invoices").select("id,status,total,created_at")]);
 const completed=(sv.data||[]).filter(x=>x.status==="completed").length,total=(sv.data||[]).reduce((a,x)=>a+Number(x.agreed_amount||0),0),low=(st.data||[]).filter(x=>Number(x.quantity)<=Number(x.min_quantity)).length;
 const months={};(sv.data||[]).forEach(x=>{if(!x.scheduled_at)return;const k=new Date(x.scheduled_at).toISOString().slice(0,7);months[k]??={services:0,completed:0,total:0};months[k].services++;if(x.status==="completed")months[k].completed++;months[k].total+=Number(x.agreed_amount||0)});
 const monthRows=Object.entries(months).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,12);
 const invoiceTotal=(inv.data||[]).reduce((a,x)=>a+Number(x.total||0),0);
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Relatórios</h3><div class="muted">Indicadores operativos y resumen mensul de la empresa.</div></div></div><div class="grid"><div class="stat"><small>Servicios</small><strong>'+sv.data?.length+'</strong></div><div class="stat"><small>Finalizados</small><strong>'+completed+'</strong></div><div class="stat"><small>Clientes</small><strong>'+cl.data?.length+'</strong></div><div class="stat"><small>Propiedades</small><strong>'+pr.data?.length+'</strong></div><div class="stat"><small>Importe servicios</small><strong>'+masterMoney(total)+'</strong></div><div class="stat"><small>Stock a reponer</small><strong>'+low+'</strong></div><div class="stat"><small>Facturas</small><strong>'+inv.data?.length+'</strong></div><div class="stat"><small>Total facturas</small><strong>'+masterMoney(invoiceTotal)+'</strong></div></div></div><div class="panel"><div class="panel-head"><div><h3>Resumen mensul</h3><div class="muted">Servicios, finalizados e importe por mes.</div></div></div>'+(monthRows.length?'<table class="table"><thead><tr><th>Mes</th><th>Servicios</th><th>Finalizados</th><th>Importe</th></tr></thead><tbody>'+monthRows.map(([m,x])=>'<tr><td><b>'+esc(m)+'</b></td><td>'+x.services+'</td><td>'+x.completed+'</td><td>'+masterMoney(x.total)+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay servicios con fecha programada.</div>')+'</div>';
}
async function audit(){
 const r=await sb.from("audit_logs").select("id,actor_id,action,object_type,object_id,metadata,created_at").order("created_at",{ascending:false}).limit(100);
 const ids=[...new Set((r.data||[]).map(x=>x.actor_id).filter(Boolean))];let names={};if(ids.length){const p=await sb.from("profiles").select("id,full_name,email").in("id",ids);(p.data||[]).forEach(x=>names[x.id]=x.full_name||x.email||"Usurio")}
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Auditoría</h3><div class="muted">Registro de acciones realizadas en el sistema.</div></div></div>'+(r.data?.length?'<table class="table"><thead><tr><th>Fecha</th><th>Usurio</th><th>Acción</th><th>Objeto</th><th>Detalle</th></tr></thead><tbody>'+r.data.map(x=>'<tr><td>'+esc(new Date(x.created_at).toLocaleString("es-ES"))+'</td><td>'+esc(names[x.actor_id]||"Sistema")+'</td><td>'+esc(x.action)+'</td><td>'+esc(x.object_type||"—")+'</td><td>'+esc(JSON.stringify(x.metadata||{}))+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay registros de auditoría.</div>')+'</div>';
}
async function privacy(){
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Privacidad / RGPD</h3><div class="muted">Centro de información y control de privacidad de ROMANO PARTNERS.</div></div></div><div class="master-cols"><div class="panel"><h3>Datos y acceso</h3><p>Los datos están separados por empresa y el acceso depende del perfil y las políticas del backend.</p><p>Clientes y funcionarios deben ver únicamente la información que corresponde a sus permisos.</p></div><div class="panel"><h3>Buenas prácticas</h3><p>Evita compartir contraseñas. Los documentos y comunicaciones deben permanecer dentro de los espacios autorizados.</p></div></div></div>';
}
var romanoQuoteTab = "history";
function romanoQuoteSetTab(tab){romanoQuoteTab=tab;quotes();}
function romanoQuoteStateLabel(status){const labels={draft:"Borrador",sent:"Enviado",pending_approval:"Esperando aprobación",accepted:"Aceptado",approved:"Aceptado",rejected:"Rechazado",declined:"Rechazado",invoiced:"Factura generada",cancelled:"Cancelado"};return labels[status]||status||"Sin estado";}
async function quotes(){
 const isAdmin=role()==="admin",isSupervisor=role()==="supervisor",isClient=role()==="client",isManager=isAdmin||isSupervisor;
 if(!isAdmin&&!isSupervisor&&!isClient){$("content").innerHTML='<div class="panel"><div class="msg">Los presupuestos están disponibles para Administración, Supervisión y el cliente destinatario.</div></div>';return}
 const q=await sb.from("quotes").select("id,number,title,status,subtotal,tax_amount,total,valid_until,client_id,property_id,notes,created_at,approval_required,decision_at,decision_by,invoice_id,service_description,vat_rate,responsible_email").eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(1000);
 if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">No se pudieron cargar los presupuestos: '+esc(q.error.message)+'</div></div>';return}
 let rows=q.data||[];
 if(isClient){const c=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();rows=rows.filter(x=>x.client_id===c.data?.id)}
 const [clientsR,propsR,settingR]=await Promise.all([
  sb.from("clients").select("id,name,email").eq("company_id",currentProfile.company_id),
  sb.from("properties").select("id,name,code,client_id").eq("company_id",currentProfile.company_id),
  isAdmin?sb.from("quote_settings").select("responsible_email").eq("company_id",currentProfile.company_id).maybeSingle():Promise.resolve({data:null,error:null})
 ]);
 const clientNames=Object.fromEntries((clientsR.data||[]).map(x=>[x.id,x.name||"Cliente"]));
 const propertyNames=Object.fromEntries((propsR.data||[]).map(x=>[x.id,(x.name||"Apartamento")+(x.code?" · "+x.code:"")]));
 const tabs=(isAdmin||isSupervisor)?[
  ["new","＋ Novo orçamento"],["pending","Aguardando aprovação"],["accepted","Aceites"],["rejected","Recusados"],["invoices","Faturas geradas"],["history","Histórico de orçamentos"],["settings","Configuração do e-mail responsável"]
 ]:[["history","Os meus orçamentos"]];
 const filtered=rows.filter(x=>{
  if(romanoQuoteTab==="pending")return x.status==="pending_approval"||x.status==="pending";
  if(romanoQuoteTab==="accepted")return ["accepted","approved"].includes(x.status);
  if(romanoQuoteTab==="rejected")return ["rejected","declined"].includes(x.status);
  if(romanoQuoteTab==="invoices")return !!x.invoice_id;
  return true;
 });
 const tabBar='<div class="actions" style="display:flex;flex-wrap:wrap;gap:8px;margin:14px 0">'+tabs.map(([key,label])=>'<button class="btn '+(romanoQuoteTab===key?'gold':'')+'" onclick="romanoQuoteSetTab(\''+key+'\')">'+label+'</button>').join("")+'</div>';
 const settingsHtml=isManager&&romanoQuoteTab==="settings"?'<div class="panel" style="margin-top:12px"><h3>Configuración del e-mail responsable</h3><p class="muted">Se utilizará como dirección responsable asociada a los presupuestos. Guardar la dirección no confirma el envío automático de correos; para eso hace falta una integración de correo activa.</p><div class="two"><div class="field"><label>E-mail único responsable</label><input id="quoteResponsibleEmail" type="email" value="'+esc(settingR.data?.responsible_email||"")+'" placeholder="responsable@empresa.com"></div><div class="field" style="justify-content:end"><button class="btn gold" onclick="saveQuoteResponsibleEmail()">Guardar e-mail</button></div></div></div>':"";
 const cards=filtered.map(x=>'<div class="panel" style="margin-top:10px"><div class="panel-head"><div><h3>'+esc(x.number||"Sin referencia")+' · '+esc(x.title||"Presupuesto")+'</h3><div class="muted">Cliente: '+esc(clientNames[x.client_id]||"—")+' · Apartamento: '+esc(propertyNames[x.property_id]||"—")+'</div><div class="muted">Creado: '+esc(romanoMadridLabel(x.created_at))+' · Validez: '+esc(x.valid_until||"—")+(x.decision_at?' · Decisión: '+esc(romanoMadridLabel(x.decision_at)):"")+'</div></div><span class="pill">'+esc(romanoQuoteStateLabel(x.status))+'</span></div><div>'+esc(x.service_description||x.notes||"Sin descripción")+'</div><div style="margin-top:8px">Base: '+masterMoney(x.subtotal)+' · IVA: '+masterMoney(x.tax_amount)+' · <b>Total: '+masterMoney(x.total)+'</b></div>'+(x.approval_required&&["pending_approval","pending"].includes(x.status)&&isClient?'<div class="actions" style="margin-top:12px"><button class="btn gold" onclick="decideQuote(\''+x.id+'\',true)">Aceptar presupuesto</button><button class="btn danger" onclick="decideQuote(\''+x.id+'\',false)">Rechazar</button></div>':"")+(isManager?'<div class="actions" style="margin-top:10px"><button class="btn gold" onclick="sendQuoteByEmail(\''+x.id+'\')">✉ Enviar orçamento ao cliente</button>'+(x.invoice_id?'<button class="btn" onclick="sendQuoteInvoiceByEmail(\''+x.id+'\',\''+x.invoice_id+'\')">Enviar esta fatura ao cliente</button>':"")+'<button class="btn" onclick="romanoQuoteModal(\''+x.id+'\')">Editar</button><button class="btn danger" onclick="romanoQuoteDelete(\''+x.id+'\')">Eliminar</button></div>':"")+'</div>').join("");
 let title=isClient?"Mis presupuestos":({pending:"Presupuestos pendientes de aprobación",accepted:"Presupuestos aceptados",rejected:"Presupuestos rechazados",invoices:"Facturas generadas",settings:"Configuración de correo",history:"Histórico de presupuestos"}[romanoQuoteTab]||"Presupuestos");
 if(isManager&&romanoQuoteTab==="new"){await romanoQuoteModal(null);return}
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>'+title+'</h3><div class="muted">Historial por cliente, apartamento, fecha, estado, decisión y factura asociada.</div></div></div>'+((isAdmin||isSupervisor)?tabBar:"")+(settingsHtml||((romanoQuoteTab==="settings"&&isAdmin)?"":(filtered.length?cards:'<div class="empty">No hay presupuestos en esta sección.</div>')))+'</div>';
}
async function saveQuoteResponsibleEmail(){
 if(!["admin","supervisor"].includes(role()))return;const email=String($("quoteResponsibleEmail")?.value||"").trim();
 if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){toast("E-mail inválido.");return}
 const r=await sb.from("quote_settings").upsert({company_id:currentProfile.company_id,responsible_email:email||null,updated_by:currentUser.id,updated_at:new Date().toISOString()},{onConflict:"company_id"});
 if(r.error){toast("Não foi possível guardar: "+r.error.message);return}toast("E-mail responsável guardado.");
}
async function decideQuote(id,accept){
 if(role()!=="client")return;const r=await sb.rpc("client_decide_quote",{p_quote_id:id,p_accept:accept});
 if(r.error){toast("Não foi possível registar a decisão: "+r.error.message);return}
 toast(accept?"Orçamento aceite. Fatura criada.":"Orçamento recusado.");await quotes();
}
async function romanoQuoteModal(id){
 if(!["admin","supervisor"].includes(role())){toast("Solo Administración o Supervisión puede crear y editar presupuestos.");return}
 let x=null;if(id){const r=await sb.from("quotes").select("*").eq("id",id).eq("company_id",currentProfile.company_id).single();if(r.error){toast(r.error.message);return}x=r.data}
 const [clients,props,services]=await Promise.all([sb.from("clients").select("id,name,email").eq("company_id",currentProfile.company_id).order("name"),sb.from("properties").select("id,name,code,client_id").eq("company_id",currentProfile.company_id).order("name"),sb.from("services").select("id,code,service_type,property_id,client_id").eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(500)]);
 if(clients.error||props.error){toast(clients.error?.message||props.error?.message);return}
 openModal(x?"Editar orçamento":"Novo orçamento",'<div class="two"><div class="field"><label>Número de referência</label><input id="qNumber" value="'+esc(x?.number||("ORC-"+Date.now()))+'"></div><div class="field"><label>Validade</label><input id="qValid" type="date" value="'+esc(x?.valid_until||"")+'"></div></div><div class="field"><label>Cliente</label><select id="qClient" required><option value="">Selecione</option>'+(clients.data||[]).map(v=>'<option value="'+v.id+'" '+(v.id===x?.client_id?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div><div class="field"><label>Apartamento</label><select id="qProperty"><option value="">Selecione</option>'+""+'</select></div><div class="field"><label>Serviço relacionado (opcional)</label><select id="qService"><option value="">Sem serviço existente</option>'+""+'</select></div><div class="field"><label>Descrição do serviço / orçamento</label><input id="qTitle" value="'+esc(x?.title||"")+'" required placeholder="Ex.: Reparação extraordinaria"></div><div class="field"><label>Materiais e observações</label><textarea id="qNotes">'+esc(x?.notes||"")+'</textarea></div><div class="two"><div class="field"><label>Valor sem IVA (€)</label><input id="qSubtotal" type="number" min="0" step=".01" value="'+Number(x?.subtotal||0)+'"></div><div class="field"><label>IVA (%)</label><input id="qVat" type="number" min="0" max="100" step=".01" value="'+Number(x?.vat_rate||0)+'"></div></div><div class="notice">Até 50 €: notificação de fatura. Acima de 50 €: o cliente terá de aprovar antes da emissão da fatura.</div><button class="primary" onclick="romanoQuoteSave(\''+(x?.id||"")+'\')">Guardar orçamento</button>');
 const clientSel=$("qClient"),propertySel=$("qProperty"),serviceSel=$("qService");
 const allProps=props.data||[],allServices=services.data||[],initialProperty=x?.property_id||"",initialService=x?.service_id||"";
 const propertyById=new Map(allProps.map(p=>[p.id,p]));
 const fillServices=()=>{const cid=clientSel.value,pid=propertySel.value,eligible=allServices.filter(v=>{const p=propertyById.get(v.property_id);const owner=v.client_id||p?.client_id;if(pid)return v.property_id===pid&&(!owner||owner===cid);return !!cid&&owner===cid});serviceSel.innerHTML='<option value="">Sem serviço existente</option>'+eligible.map(v=>'<option value="'+v.id+'">'+esc(v.code||"Serviço")+' · '+esc(v.service_type||"")+'</option>').join("");if(eligible.some(v=>v.id===initialService)&&(!pid||eligible.some(v=>v.id===initialService&&v.property_id===pid)))serviceSel.value=initialService;};
 const fillProperties=(keep=true)=>{const cid=clientSel.value,prev=keep?(propertySel.value||initialProperty):"",eligible=allProps.filter(p=>cid&&p.client_id===cid);propertySel.innerHTML='<option value="">Selecione</option>'+eligible.map(v=>'<option value="'+v.id+'">'+esc(v.name)+' · '+esc(v.code||"")+'</option>').join("");propertySel.value=eligible.some(v=>v.id===prev)?prev:"";fillServices();};
 clientSel.addEventListener("change",()=>{fillProperties(false);});
 propertySel.addEventListener("change",()=>{fillServices();});
 fillProperties(true);
}
async function romanoQuoteSave(id){
 if(!["admin","supervisor"].includes(role())){toast("Solo Administración o Supervisión puede guardar presupuestos.");return}
 const subtotal=Math.max(0,Number($("qSubtotal").value||0));
 const vat=Math.max(0,Number($("qVat").value||0));
 const tax=Math.round(subtotal*vat)/100;
 const total=Math.round((subtotal+tax)*100)/100;
 const clientId=$("qClient").value,propertyId=$("qProperty").value||null,serviceId=$("qService").value||null,title=$("qTitle").value.trim();
 if(!clientId||!title){toast("Selecione o cliente e indique a descrição.");return}
 if(!Number.isFinite(subtotal)||!Number.isFinite(vat)||vat>100){toast("Verifique o valor e a taxa de IVA.");return}
 const settings=await sb.from("quote_settings").select("responsible_email").eq("company_id",currentProfile.company_id).maybeSingle();
 if(settings.error){toast("Não foi possível carregar o e-mail responsável: "+settings.error.message);return}
 const responsibleEmail=settings.data?.responsible_email||null;
 const needsApproval=total>50;
 let existingInvoiceId=null;
 if(id){
   const existing=await sb.from("quotes").select("invoice_id").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
   if(existing.error){toast("Não foi possível verificar a fatura existente: "+existing.error.message);return}
   existingInvoiceId=existing.data?.invoice_id||null;
 }
 const payload={number:$("qNumber").value.trim()||("ORC-"+Date.now()),title,status:needsApproval?"pending_approval":(existingInvoiceId?"invoiced":"sent"),client_id:clientId,property_id:propertyId,service_id:serviceId,subtotal,tax_amount:tax,total,vat_rate:vat,approval_required:needsApproval,service_description:title,valid_until:$("qValid").value||null,notes:$("qNotes").value.trim()||null,responsible_email:responsibleEmail,updated_at:new Date().toISOString()};
 const r=id?await sb.from("quotes").update(payload).eq("id",id).eq("company_id",currentProfile.company_id).select("id").single():await sb.from("quotes").insert({...payload,company_id:currentProfile.company_id,created_by:currentUser.id}).select("id").single();
 if(r.error){toast("Não foi possível guardar o orçamento: "+r.error.message);return}
 let invoiceId=existingInvoiceId;
 if(!needsApproval&&!invoiceId){
   const inv=await sb.from("invoices").insert({company_id:currentProfile.company_id,client_id:clientId,service_id:serviceId,number:"INV-"+Date.now(),status:"draft",subtotal,tax_rate:vat,tax_amount:tax,total}).select("id").single();
   if(inv.error){toast("Orçamento guardado, mas a fatura não foi criada: "+inv.error.message);closeModal();await quotes();return}
   invoiceId=inv.data.id;
   const link=await sb.from("quotes").update({invoice_id:invoiceId,status:"invoiced"}).eq("id",r.data.id).eq("company_id",currentProfile.company_id);
   if(link.error){toast("A fatura foi criada, mas não foi associada ao orçamento: "+link.error.message);closeModal();await quotes();return}
 }
 closeModal();
 toast(needsApproval?"Orçamento guardado e aguarda aprovação do cliente. A fatura será gerada após a aceitação.":"Orçamento guardado e fatura em rascunho criada. Pode prepará-la para envio por e-mail na área Faturas.");
 romanoQuoteTab=invoiceId?"invoices":(needsApproval?"pending":"history");
 await quotes();
}

async function romanoQuoteDelete(id){if(!["admin","supervisor"].includes(role()))return;if(!confirm("Eliminar este orçamento?"))return;const r=await sb.from("quotes").delete().eq("id",id).eq("company_id",currentProfile.company_id);if(r.error){toast(r.error.message);return}await quotes();toast("Orçamento eliminado.");}

async function renderStock(){
 const r=await sb.from("stock_items").select("id,name,sku,unit,quantity,min_quantity,category,unit_cost,notes").eq("company_id",currentProfile.company_id).order("name");
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[],canEdit=["admin","supervisor"].includes(role());
 const item=x=>'<article class="stock-item"><div class="stock-item-main"><div class="stock-item-title"><h4>'+esc(x.name)+'</h4><span class="status '+(Number(x.quantity)<=Number(x.min_quantity)?'urgent':'approved')+'">'+(Number(x.quantity)<=Number(x.min_quantity)?'Reabastecer':'Disponível')+'</span></div><div class="stock-item-category">'+esc(x.category||"Material")+'</div></div><div class="stock-item-grid"><div><small>SKU</small><strong>'+esc(x.sku||"—")+'</strong></div><div><small>Unidade</small><strong>'+esc(x.unit||"—")+'</strong></div><div><small>Quantidade</small><strong>'+esc(x.quantity)+'</strong></div><div><small>Stock mínimo</small><strong>'+esc(x.min_quantity)+'</strong></div></div>'+(canEdit?'<div class="stock-item-actions"><button class="btn" data-stock-id="'+x.id+'" onclick="stockEdit(this.dataset.stockId)">Editar</button><button class="btn danger" data-stock-id="'+x.id+'" onclick="stockDelete(this.dataset.stockId)">Eliminar</button></div>':'')+'</article>';
 $("content").innerHTML='<div class="panel stock-page"><div class="panel-head"><div><h3>Materiais e stock</h3><div class="muted">Gestão de produtos e materiais · quantidades, mínimos e reposição</div></div>'+(canEdit?'<button class="btn gold" onclick="stockNew()">＋ Adicionar material</button>':'<span class="pill">Consulta</span>')+'</div><div class="stock-cards">'+(rows.length?rows.map(item).join(""):'<div class="empty">Não há materiais registados.</div>')+'</div></div>';
}
async function stockNew(){if(!["admin","supervisor"].includes(role()))return;stockForm(null)}
async function stockEdit(id){if(!["admin","supervisor"].includes(role()))return;const r=await sb.from("stock_items").select("id,name,sku,unit,quantity,min_quantity,category,unit_cost,notes").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(r.error||!r.data){toast("No se pudo cargar el material: "+(r.error?.message||"no encontrado"));return}stockForm(r.data)}
function stockForm(x){
 const v=(k,d="")=>esc(x?.[k]??d);
 openModal(x?"Editar material":"Añadir material",'<form onsubmit="stockSave(event)"><input type="hidden" id="stockId" value="'+v("id")+'"><div class="two"><div class="field"><label>Nombre del material *</label><input id="stockName" required maxlength="160" value="'+v("name")+'" placeholder="Ej. Detergente"></div><div class="field"><label>Código SKU</label><input id="stockSku" maxlength="80" value="'+v("sku")+'" placeholder="Código único"></div></div><div class="two"><div class="field"><label>Unidad *</label><input id="stockUnit" required maxlength="40" value="'+v("unit","unidad")+'"></div><div class="field"><label>Categoría</label><select id="stockCategory"><option value="material" '+(v("category","material")==="material"?"selected":"")+'>Material</option><option value="producto" '+(v("category")==="producto"?"selected":"")+'>Producto de limpieza</option><option value="herramienta" '+(v("category")==="herramienta"?"selected":"")+'>Herramienta</option><option value="textil" '+(v("category")==="textil"?"selected":"")+'>Textil</option><option value="otro" '+(v("category")==="otro"?"selected":"")+'>Otro</option></select></div></div><div class="two"><div class="field"><label>Cantidad actual *</label><input id="stockQty" type="number" step="0.01" min="0" required value="'+v("quantity","0")+'"></div><div class="field"><label>Stock mínimo *</label><input id="stockMin" type="number" step="0.01" min="0" required value="'+v("min_quantity","0")+'"></div></div><div class="field"><label>Coste unitario (€)</label><input id="stockCost" type="number" step="0.01" min="0" value="'+v("unit_cost","0")+'"></div><div class="field"><label>Notas</label><textarea id="stockNotes" rows="3">'+v("notes")+'</textarea></div><button class="primary">'+(x?"Guardar cambios":"Crear material")+'</button></form>');
}
async function stockSave(e){
 e.preventDefault();if(!["admin","supervisor"].includes(role())){toast("No tiene permiso para modificar el stock.");return}
 const id=$("stockId").value,name=$("stockName").value.trim(),sku=$("stockSku").value.trim()||null,unit=$("stockUnit").value.trim(),category=$("stockCategory").value,quantity=Number($("stockQty").value),min_quantity=Number($("stockMin").value),unit_cost=Number($("stockCost").value||0),notes=$("stockNotes").value.trim()||null;
 if(!name||!unit||![quantity,min_quantity,unit_cost].every(Number.isFinite)||quantity<0||min_quantity<0||unit_cost<0){toast("Verifique os campos e os valores.");return}
 const payload={company_id:currentProfile.company_id,name,sku,unit,category,quantity,min_quantity,unit_cost,notes,updated_at:new Date().toISOString()};
 let q=id?sb.from("stock_items").update(payload).eq("id",id).eq("company_id",currentProfile.company_id):sb.from("stock_items").insert(payload);
 const r=await q;if(r.error){toast("Não foi possível guardar: "+r.error.message);return}
 closeModal();toast(id?"Material atualizado.":"Material criado.");await renderStock();
}
async function stockDelete(id){
 if(!["admin","supervisor"].includes(role()))return;
 const q=await sb.from("stock_items").select("name").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(q.error||!q.data){toast("Material não encontrado.");return}
 if(!confirm('Eliminar "'+q.data.name+'"? Esta ação não pode ser desfeita.'))return;
 const r=await sb.from("stock_items").delete().eq("id",id).eq("company_id",currentProfile.company_id);if(r.error){toast("Não foi possível eliminar: "+r.error.message);return}toast("Material eliminado.");await renderStock();
}

async function renderRecurring(){const r=await sb.from("recurring_services").select("id,frequency,typology,priority,active,next_run_at,instructions").order("next_run_at",{ascending:true});$("content").innerHTML='<div class="panel"><div class="panel-head"><h3>Servicios recurrentes</h3><span class="pill">Programación automática</span></div>'+(r.data?.length?'<table class="table"><thead><tr><th>Frecuencia</th><th>Tipología</th><th>Prioridad</th><th>Próxima ejecución</th><th>Activo</th></tr></thead><tbody>'+r.data.map(x=>'<tr><td>'+esc(x.frequency)+'</td><td>'+esc(x.typology||"—")+'</td><td>'+esc(x.priority)+'</td><td>'+esc(x.next_run_at?new Date(x.next_run_at).toLocaleString("es-ES"):"—")+'</td><td>'+esc(x.active?"Sí":"No")+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay servicios recurrentes.</div>')+'</div>'}

let __notificationAudioContext=null;
function unlockNotificationAudio(){
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  if(!__notificationAudioContext)__notificationAudioContext=new C();
  if(__notificationAudioContext.state==="suspended")__notificationAudioContext.resume().catch(()=>{});
 }catch(e){}
}
function playNotificationSound(){
 try{
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  if(!__notificationAudioContext)__notificationAudioContext=new C();
  const ac=__notificationAudioContext;
  const run=()=>{
   const o=ac.createOscillator(),g=ac.createGain();
   o.type="sine";o.frequency.setValueAtTime(880,ac.currentTime);o.frequency.exponentialRampToValueAtTime(660,ac.currentTime+.18);
   g.gain.setValueAtTime(.001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.13,ac.currentTime+.03);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.65);
   o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.68);
  };
  if(ac.state==="suspended")ac.resume().then(run).catch(()=>{});else run();
 }catch(e){}
}
function romanoIsIOS(){
 return /iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
}
function romanoIsStandalone(){
 return window.matchMedia?.("(display-mode: standalone)")?.matches||window.navigator.standalone===true;
}
function romanoBase64ToUint8Array(base64String){
 const padding="=".repeat((4-base64String.length%4)%4);
 const base64=(base64String+padding).replace(/-/g,"+").replace(/_/g,"/");
 const raw=atob(base64);const output=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)output[i]=raw.charCodeAt(i);
 return output;
}
async function romanoGetPushPublicKey(){
 const {data:{session}}=await sb.auth.getSession();
 if(!session?.access_token)throw new Error("Sesión no válida.");
 const r=await fetch(SUPABASE_URL+"/functions/v1/romano-push",{
   method:"POST",
   headers:{Authorization:"Bearer "+session.access_token,apikey:SUPABASE_KEY,"Content-Type":"application/json"},
   body:JSON.stringify({action:"public-key"})
 });
 const raw=await r.text();let data={};try{data=JSON.parse(raw)}catch(e){}
 if(!r.ok||!data.publicKey)throw new Error(data.error||"No se pudo preparar Push.");
 return data.publicKey;
}
async function saveRomanoPushSubscription(sub){
 const json=sub.toJSON();
 const keys=json.keys||{};
 if(!json.endpoint||!keys.p256dh||!keys.auth)throw new Error("Suscripción Push incompleta.");
 const r=await sb.from("push_subscriptions").upsert({
   company_id:currentProfile.company_id,
   user_id:currentUser.id,
   endpoint:json.endpoint,
   p256dh:keys.p256dh,
   auth:keys.auth,
   user_agent:navigator.userAgent,
   app_origin:window.location.origin,
   updated_at:new Date().toISOString()
 },{onConflict:"user_id,endpoint"});
 if(r.error)throw r.error;
 return true;
}
async function enableBrowserNotifications(){
 const ios=romanoIsIOS(),standalone=romanoIsStandalone();
 try{
  if(!("serviceWorker" in navigator)){toast("Este dispositivo no permite notificaciones en segundo plano.");return}
  const reg=window.__romanoSW||await registerRomanoServiceWorker();
  if(!reg){toast("No se pudo iniciar el sistema de notificaciones.");return}
  if(ios&&!standalone){toast("En iPhone/iPad: añada ROMANO a la pantalla de inicio y ábralo desde el icono.");return}
  if(!("Notification" in window)||!("PushManager" in window)||!reg.pushManager){toast("Push no está disponible en este dispositivo.");return}
  const p=await Notification.requestPermission();
  unlockNotificationAudio();
  if(p!=="granted"){toast(p==="denied"?"Notificaciones bloqueadas. Revise Ajustes > Notificaciones > ROMANO PROPERTY CARE.":"Permiso de notificaciones no concedido.");return}
  const publicKey=await romanoGetPushPublicKey();
  let sub=await reg.pushManager.getSubscription();
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:romanoBase64ToUint8Array(publicKey)});
  await saveRomanoPushSubscription(sub);
  await reg.showNotification("ROMANO PROPERTY CARE · Notificaciones activadas",{body:"Este dispositivo ya puede recibir alertas aunque el app no esté abierto.",icon:"/icon.svg",badge:"/icon.svg",tag:"romano-push-enabled",renotify:true,data:{url:"/"}});
  toast("Notificaciones visuales y en segundo plano activadas.");
 }catch(e){
  console.error("ROMANO Push:",e);
  toast("No se pudieron activar las notificaciones: "+(e?.message||"error"));
 }
}
async function markNotificationRead(id,refresh=true){
 if(!id)return false;
 const r=await sb.from("notifications").update({read_at:new Date().toISOString()}).eq("id",id).eq("recipient_id",currentUser.id);
 if(r.error){toast(r.error.message||"No se pudo marcar la alerta.");return false}
 if(refresh)await renderNotifications();
 return true;
}
async function deleteReadNotifications(){
 const ok=window.confirm("¿Eliminar todas las notificaciones ya leídas? Las no leídas no se eliminarán.");
 if(!ok)return;
 const r=await sb.from("notifications").delete().eq("recipient_id",currentUser.id).not("read_at","is",null).select("id");
 if(r.error){toast("No se pudieron eliminar las notificaciones leídas: "+(r.error.message||"permiso denegado"));return}
 if(!r.data?.length){toast("No se eliminó ninguna notificación leída. Comprueba los permisos de la cuenta.");return}
 toast("Notificaciones leídas eliminadas ("+r.data.length+").");
 await renderNotifications();
}
async function deleteSingleNotification(id){
 if(!id)return;
 if(!window.confirm("¿Eliminar esta notificación? Esta acción no se puede deshacer."))return;
 const r=await sb.from("notifications").delete().eq("id",id).eq("recipient_id",currentUser.id).select("id");
 if(r.error){toast("No se pudo eliminar la notificación: "+(r.error.message||"permiso denegado"));return}
 if(!r.data?.length){toast("La notificación sigue guardada: no se encontró para este usuario o faltan permisos para eliminarla.");return}
 toast("Notificación eliminada.");
 await renderNotifications();
}
async function openChatFromNotification(title,body){
 const text=String(body||"");
 const senderName=text.split(":")[0].trim();
 if(!senderName)return false;
 const p=await sb.from("profiles").select("id,full_name,role").eq("company_id",currentProfile.company_id).eq("full_name",senderName).eq("active",true).limit(5);
 const sender=p.data?.[0];
 if(!sender)return false;
 const m=await sb.from("chat_messages").select("id,thread_id,body,created_at").eq("sender_id",sender.id).order("created_at",{ascending:false}).limit(50);
 const targetBody=text.includes(":")?text.slice(text.indexOf(":")+1).trim():text;
 const msg=(m.data||[]).find(x=>String(x.body||"").trim()===targetBody);
 if(!msg)return false;
 const threads=await sb.from("chat_threads").select("id,title,thread_type,updated_at").eq("company_id",currentProfile.company_id).eq("thread_type","direct").order("updated_at",{ascending:false});
 const thread=(threads.data||[]).find(x=>x.id===msg.thread_id);
 if(!thread)return false;
 await openPage("chat");
 await openChatPremium(thread.id,thread.title||sender.full_name||"Conversación");
 return true;
}
async function notificationAction(id,title,body){
 const t=String(title||"").toLowerCase(),raw=String(body||"");
 await markNotificationRead(id,false);
 if(/nova incidência no arquivo/.test(t)){const match=raw.match(/ArquivoID:\s*([0-9a-f-]{36})/i);if(!match){toast("Não foi possível localizar a pasta desta incidência.");return}window.__evOpenGroupKey="archive:"+match[1];await openPage("evidence_archive");return}
 if(/servicio sin aceptar/.test(t)){
  if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede aceptar y designar.");return}
  const code=(raw.match(/(?:SRV|MNT)-[0-9A-Z-]+/i)||[])[0]||null;
  const uuid=(raw.match(/[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i)||[])[0]||null;
  let q=null;
  if(uuid)q=await sb.from("services").select("id,status,assigned_employee_id").eq("id",uuid).maybeSingle();
  if((q?.error||!q?.data)&&code)q=await sb.from("services").select("id,status,assigned_employee_id").eq("code",code).maybeSingle();
  if(q?.error||!q?.data?.id){toast("No se pudo localizar el servicio de esta notificación.");return}
  if(!["requested","scheduled"].includes(q.data.status)){toast("El servicio ya no está disponible para designación.");return}
  await openServiceAssignment(q.data.id);
  return;
 }
 if(["employee","maintenance_technician"].includes(role())&&/nuevo servicio.*aceptaci[oó]n requerida/.test(t)){
  const code=(raw.match(/(?:SRV|MNT)-[0-9A-Z-]+/i)||[])[0]||null;
  const uuid=(raw.match(/[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/i)||[])[0]||null;
  let q=null;
  if(uuid)q=await sb.from("services").select("id,assigned_employee_id").eq("id",uuid).maybeSingle();
  if((q?.error||!q?.data)&&code)q=await sb.from("services").select("id,assigned_employee_id").eq("code",code).maybeSingle();
  if(q?.data?.id&&q.data.assigned_employee_id===currentUser.id){
   const a=await sb.rpc("employee_accept_service_assignment",{p_service_id:q.data.id});
   if(a.error){toast("No se pudo aceptar: "+a.error.message);return}
   toast("✓ Servicio aceptado. Estado: A camino.");
   await renderServicesMaster();
   return;
  }
  openPage("services");
  return;
 }
 if(/limpieza aguardando supervisión|limpeza aguardando supervisão|solicita.*supervis/i.test(t)){
  if(!["admin","supervisor"].includes(role())){toast("Solo Administración o Supervisión puede revisar este servicio.");return}
  let serviceId=null;
  const noticeRow=__rpcNotifRows.find(x=>x.id===id);
  if(noticeRow?.related_object_type==="service"&&noticeRow?.related_object_id)serviceId=noticeRow.related_object_id;
  if(!serviceId)serviceId=(raw.match(/SERVICE_ID:([0-9a-f-]{36})/i)||[])[1]||null;
  if(!serviceId){toast("No foi possível identificar o serviço desta solicitação.");return}
  const q=await sb.from("services").select("id,status,service_type").eq("id",serviceId).eq("company_id",currentProfile.company_id).maybeSingle();
  if(q.error||!q.data){toast("O serviço desta notificação não está disponível.");return}
  if(q.data.status!=="supervision_pending"){toast("Este serviço já não aguarda supervisão. Estado atual: "+(statusNames[q.data.status]||q.data.status)+".");await viewService(serviceId);return}
  await viewService(serviceId);
  return;
 }
 if(/nuevo mensaje/.test(t)||/💬/.test(String(title||""))){
  const opened=await openChatFromNotification(title,body);
  if(opened)return;
 }
 openPage("notifications");
}

async function openNotification(id,title,body){
 const row=__rpcNotifRows.find(x=>x.id===id)||{id,title,body};
 const safeTitle=String(row.title||title||"Notificação");
 const safeBody=String(row.body||body||"");
 const created=row.created_at?romanoMadridLabel(row.created_at):"—";
 const wasRead=!!row.read_at;
 const category=rpcNotifCategory(row);
 const isMessage=/nuevo mensaje|💬/i.test(safeTitle);
 const isAction=/servicio sin aceptar|nuevo servicio.*aceptaci[oó]n requerida|nova incidência no arquivo|novo pedido de serviço|incid[eê]ncia|emergencia|limpieza aguardando supervisión|limpeza aguardando supervisão/i.test(safeTitle);
 if(!wasRead){
  const marked=await markNotificationRead(id,false);
  if(!marked)return;
  row.read_at=new Date().toISOString();
 }
 const actionButton=(isMessage||isAction)
  ?'<button class="btn gold" onclick="closeModal();notificationAction(\''+esc(id)+'\',\''+esc(safeTitle)+'\',\''+esc(safeBody)+'\')">'+(isMessage?"Abrir conversa":/limpieza aguardando supervisión|limpeza aguardando supervisão/i.test(safeTitle)?"SUPERVISIONAR":"Abrir e tratar notificação")+' →</button>'
  :'';
 openModal("Detalhes da notificação",'<div class="rpc-notif-detail">'+
  '<div class="rpc-notif-detail-top"><span class="rpc-notif-detail-icon">'+rpcNotifIcon(row)+'</span><div><small>'+esc(category.toUpperCase())+' · '+esc(created)+'</small><h3>'+esc(safeTitle)+'</h3><span class="rpc-notif-detail-state">LIDA</span></div></div>'+
  '<div class="rpc-notif-detail-body">'+esc(safeBody||"Sem descrição adicional.")+'</div>'+
  '<div class="rpc-notif-detail-actions">'+actionButton+'<button class="btn" onclick="closeModal()">Fechar</button></div></div>');
 await renderNotifications();
}
function enableNotificationSwipe(){
 document.querySelectorAll("[data-notification-swipe]").forEach(el=>{
  let sx=0,sy=0,moving=false;
  el.addEventListener("touchstart",e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY;moving=true},{passive:true});
  el.addEventListener("touchmove",e=>{if(!moving)return;const dx=e.touches[0].clientX-sx,dy=e.touches[0].clientY-sy;if(Math.abs(dy)>Math.abs(dx)){moving=false;return}if(dx<0){el.style.transform="translateX("+Math.max(dx,-110)+"px)";el.style.opacity=String(Math.max(.45,1+dx/220))}},{passive:true});
  el.addEventListener("touchend",async()=>{if(!moving)return;moving=false;const m=el.style.transform.match(/-?[0-9.]+/);const x=m?parseFloat(m[0]):0;if(x<=-70&&el.dataset.id){await deleteSingleNotification(el.dataset.id)}else{el.style.transform="";el.style.opacity=""}});
 });
}
async function renderNotifications(){
 const r=await sb.from("notifications").select("id,title,body,severity,read_at,created_at,related_object_type,related_object_id").eq("recipient_id",currentUser.id).order("created_at",{ascending:false}).limit(100);
 if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
 const rows=r.data||[];
 rows.forEach(x=>{
  if(x.title&&/novo serviço/i.test(x.title))x.title=String(x.title).replace(/\\s*[·•-]?\\s*5 minutos para aceitar/ig,"");
  if(x.body)x.body=String(x.body).replace(/\\s*·?\\s*resposta antes de\\s*\\d{1,2}:\\d{2}/ig,"");
 });
 __rpcNotifRows=rows;
 __rpcNotifSelected=new Set([...__rpcNotifSelected].filter(id=>rows.some(x=>x.id===id)));
 rpcNotifPaint();
}
let __rpcNotifRows=[],__rpcNotifFilter="all",__rpcNotifSearch="",__rpcNotifSelected=new Set();
function rpcNotifCategory(x){
 const t=String(x.title||"").toLowerCase(),b=String(x.body||"").toLowerCase();
 if(/nuevo mensaje|mensaje|chat|💬/.test(t+" "+b))return "messages";
 if(/incidencia|emergencia|urgencia|🚨|critical/.test(t+" "+b)||String(x.severity||"").toLowerCase()==="critical")return "incidents";
 if(/limpieza|mantenimiento|servicio|check-in|check out|adelanto/.test(t+" "+b))return "services";
 if(/sistema|actualiz|sincron|backup|seguridad/.test(t+" "+b))return "system";
 return "services";
}
function rpcNotifIcon(x){
 const c=rpcNotifCategory(x),t=String(x.title||"").toLowerCase();
 if(c==="messages")return "▤";
 if(c==="incidents")return "⚠";
 if(c==="system")return "⚙";
 if(/finaliz|complet|terminad/.test(t))return "✓";
 if(/limpieza/.test(t))return "♢";
 return "▦";
}
function rpcNotifCounts(rows){
 const c={all:rows.length,services:0,cleaning:0,incidents:0,messages:0,system:0};
 rows.forEach(x=>{const cat=rpcNotifCategory(x);c[cat]++;if(/limpieza/.test(String(x.title||"")+" "+String(x.body||"")))c.cleaning++});
 return c;
}
function rpcNotifSetFilter(k){__rpcNotifFilter=k;rpcNotifPaint()}
function rpcNotifSetSearch(v){__rpcNotifSearch=String(v||"").toLowerCase();rpcNotifPaint()}
function rpcNotifSelectAll(v){
 __rpcNotifSelected=new Set(v?__rpcNotifRows.filter(x=>rpcNotifVisible(x)).map(x=>x.id):[]);
 rpcNotifPaint();
}
function rpcNotifVisible(x){
 const cat=rpcNotifCategory(x),f=__rpcNotifFilter;
 const categoryMatch=f==="all"||(f==="cleaning"?/limpieza/.test(String(x.title||"")+" "+String(x.body||"")):cat===f);
 const q=__rpcNotifSearch;
 return categoryMatch&&(!q||(String(x.title||"")+" "+String(x.body||"")+" "+String(x.severity||"")).toLowerCase().includes(q));
}
function rpcNotifToggleOne(id,checked){
 if(checked)__rpcNotifSelected.add(id);else __rpcNotifSelected.delete(id);
 const n=document.getElementById("rpcNotifSelectedCount");if(n)n.textContent=String(__rpcNotifSelected.size);
}
async function rpcNotifMarkSelected(){
 const ids=[...__rpcNotifSelected];if(!ids.length){toast("Selecciona al menos una notificación.");return}
 const r=await sb.from("notifications").update({read_at:new Date().toISOString()}).eq("recipient_id",currentUser.id).in("id",ids).is("read_at",null);
 if(r.error){toast("No se pudieron marcar como leídas: "+r.error.message);return}
 __rpcNotifSelected.clear();toast("Notificaciones marcadas como leídas.");await renderNotifications();
}
async function rpcNotifDeleteSelected(){
 const ids=[...__rpcNotifSelected];if(!ids.length){toast("Selecciona al menos una notificación.");return}
 if(!window.confirm("¿Eliminar las "+ids.length+" notificaciones seleccionadas? Esta acción no se puede deshacer."))return;
 const r=await sb.from("notifications").delete().eq("recipient_id",currentUser.id).in("id",ids).select("id");
 if(r.error){toast("No se pudieron eliminar: "+r.error.message);return}
 __rpcNotifSelected.clear();toast("Notificaciones eliminadas ("+(r.data||[]).length+").");await renderNotifications();
}
function rpcNotifPaint(){
 const rows=__rpcNotifRows,counts=rpcNotifCounts(rows),unread=rows.filter(x=>!x.read_at).length,read=rows.length-unread;
 const visible=rows.filter(rpcNotifVisible),selected=__rpcNotifSelected.size;
 const tabs=[["all","Todas",counts.all,"◉"],["services","Servicios",counts.services,"▦"],["cleaning","Limpieza",counts.cleaning,"♢"],["incidents","Incidencias",counts.incidents,"⚠"],["messages","Mensajes",counts.messages,"▤"],["system","Sistema",counts.system,"⚙"]];
 let cards=visible.map(x=>{
  const title=String(x.title||"Nueva notificación"),body=String(x.body||""),t=title.toLowerCase(),cat=rpcNotifCategory(x);
  const isMessage=/nuevo mensaje/.test(t)||/💬/.test(title);
  const isEmployeeAssignment=["employee","maintenance_technician"].includes(role())&&/nuevo servicio.*aceptaci[oó]n requerida/.test(t);
  const isPendingService=["admin","supervisor"].includes(role())&&/servicio sin aceptar/.test(t);
  const isSupervision=["admin","supervisor"].includes(role())&&/limpieza aguardando supervisión|limpeza aguardando supervisão|solicita.*supervis/i.test(t);
  const action=(isMessage||isEmployeeAssignment||isPendingService||isSupervision||(/novo serviço|novo pedido de serviço|adelanto|check-in|incid[eê]ncia|emergencia/.test(t)&&["admin","supervisor"].includes(role())));
  const label=isMessage?"ABRIR CHAT":isSupervision?"SUPERVISIONAR":isEmployeeAssignment?"ACEPTAR SERVICIO":isPendingService?"ACEPTAR Y DESIGNAR":/nova incidência no arquivo/.test(t)?"ABRIR INCIDENCIA":/novo serviço|novo pedido de serviço/.test(t)?"ABRIR PEDIDO":/incid[eê]ncia|emergencia/.test(t)?"ACEPTAR COMO RECIBIDO":/adelanto|check-in/.test(t)?"ABRIR PEDIDO":"VER DETALLE";
  const urgent=String(x.severity||"").toLowerCase()==="critical"||/urgencia 24h|🚨/i.test(title);
  const done=/finaliz|complet|terminad/.test(t);
  const accent=urgent?"red":done?"green":cat==="system"?"slate":"gold";
  return '<article class="rpc-notif-card '+(x.read_at?'is-read ':'is-unread ')+accent+'" data-notification-swipe="1" data-id="'+esc(x.id)+'" data-read="'+(x.read_at?"1":"0")+'">'+
   '<div class="rpc-notif-select"><input type="checkbox" aria-label="Seleccionar notificación" '+(__rpcNotifSelected.has(x.id)?"checked":"")+' onchange="rpcNotifToggleOne(\''+esc(x.id)+'\',this.checked)"></div>'+
   '<div class="rpc-notif-symbol">'+rpcNotifIcon(x)+'</div><div class="rpc-notif-content">'+
   '<div class="rpc-notif-title-row"><strong>'+esc(title)+'</strong>'+(!x.read_at?'<span class="rpc-notif-new">'+(urgent?"URGENTE":"NUEVA")+'</span>':'<span class="rpc-notif-read">LEÍDA</span>')+'</div>'+
   '<p>'+esc(body)+'</p><div class="rpc-notif-meta"><span>▦ '+esc(romanoMadridLabel(x.created_at))+'</span><span>·</span><span>'+(x.read_at?"Leída":"Sin leer")+'</span></div>'+
   (action&&(!x.read_at||isSupervision)?'<button class="rpc-notif-action" onclick="event.stopPropagation();notificationAction(\''+esc(x.id)+'\',\''+esc(title)+'\',\''+esc(body)+'\')">'+label+' <b>›</b></button>':'')+
   '</div><button class="rpc-notif-open" aria-label="Abrir notificación" onclick="openNotification(\''+esc(x.id)+'\',\''+esc(title)+'\',\''+esc(body)+'\')">Ver detalle <b>›</b></button></article>';
 }).join("");
 $("content").innerHTML='<section class="rpc-notif-page">'+
 '<header class="rpc-notif-heading"><div><div class="rpc-notif-eyebrow">ROMANO PROPERTY CARE · OPERACIONES</div><h2><span>♧</span> Centro de Notificaciones</h2><p>Todas las alertas, solicitudes y actualizaciones de la operación en tiempo real.</p></div><div class="rpc-notif-search"><span>⌕</span><input type="search" placeholder="Buscar en notificaciones..." value="'+esc(__rpcNotifSearch)+'" oninput="rpcNotifSetSearch(this.value)"></div></header>'+
 '<div class="rpc-notif-stats">'+
 '<div class="rpc-notif-stat featured"><span class="rpc-notif-stat-icon">♧</span><div><strong>'+unread+'</strong><small>Nuevas</small></div></div>'+
 '<div class="rpc-notif-stat"><span class="rpc-notif-stat-icon">✓</span><div><strong>'+rows.filter(x=>!x.read_at&&/proceso|pendiente|scheduled|requested/i.test(String(x.title||"")+" "+String(x.body||""))).length+'</strong><small>En proceso</small></div></div>'+
 '<div class="rpc-notif-stat"><span class="rpc-notif-stat-icon">☑</span><div><strong>'+read+'</strong><small>Leídas</small></div></div>'+
 '<div class="rpc-notif-stat"><span class="rpc-notif-stat-icon">▣</span><div><strong>'+rows.length+'</strong><small>Histórico</small></div></div></div>'+
 '<div class="rpc-notif-toolbar"><nav class="rpc-notif-tabs">'+tabs.map(([k,label,n,ic])=>'<button class="rpc-notif-tab '+(__rpcNotifFilter===k?'active':'')+'" onclick="rpcNotifSetFilter(\''+k+'\')"><span>'+ic+'</span> '+label+' <i>'+n+'</i></button>').join("")+'</nav>'+
 '<button class="rpc-notif-enable" onclick="enableBrowserNotifications()">♧ Activar notificaciones</button></div>'+
 '<div class="rpc-notif-list-head"><div><strong>Actividad reciente</strong><small>'+visible.length+' notificaciones mostradas</small></div><button class="rpc-notif-clear" onclick="deleteReadNotifications()">Eliminar leídas ('+read+')</button></div>'+
 '<div class="rpc-notif-list">'+(cards||'<div class="rpc-notif-empty">No hay notificaciones en esta categoría.</div>')+'</div>'+
 '<footer class="rpc-notif-bulk"><label><input type="checkbox" '+(visible.length&&visible.every(x=>__rpcNotifSelected.has(x.id))?"checked":"")+' onchange="rpcNotifSelectAll(this.checked)"> Seleccionar todo</label><span id="rpcNotifSelectedCount">'+selected+'</span><div><button onclick="rpcNotifMarkSelected()">✓ Marcar como leídas</button><button class="danger" onclick="rpcNotifDeleteSelected()">▤ Eliminar seleccionadas</button></div></footer>'+
 '</section>';
 document.querySelectorAll(".rpc-notif-card").forEach(card=>{
  card.addEventListener("click",e=>{
   if(e.target.closest("button,input"))return;
   const x=__rpcNotifRows.find(n=>n.id===card.dataset.id);
   if(x)openNotification(x.id,x.title,x.body);
  });
 });
 enableNotificationSwipe();
}

async function changeRomanoPassword(){const current=$("securityCurrentPassword")?.value||"",next=$("securityNewPassword")?.value||"",confirm=$("securityConfirmPassword")?.value||"";if(!current||!next||!confirm){toast("Completa todos los campos.");return}if(next.length<8){toast("La nueva contraseña debe tener al menos 8 caracteres.");return}if(next!==confirm){toast("Las nuevas contraseñas no coinciden.");return}if(next===current){toast("La nueva contraseña debe ser diferente a la actual.");return}const reauth=await sb.auth.signInWithPassword({email:currentUser?.email||currentProfile?.email||"",password:current});if(reauth.error){toast("La contraseña actual no es correcta.");return}const r=await sb.auth.updateUser({password:next});if(r.error){toast(r.error.message);return}$("securityCurrentPassword").value="";$("securityNewPassword").value="";$("securityConfirmPassword").value="";toast("Contraseña guardada correctamente.")}
async function renderSecurity(){const f=await sb.auth.mfa.listFactors();const enabled=f.data?.totp?.some(x=>x.status==="verified");let passkeys=[];let passkeyError="";try{const p=await sb.auth.passkey.list();if(p.error)passkeyError=p.error.message;else passkeys=p.data||[]}catch(e){passkeyError=e?.message||"Não foi possível consultar as chaves."}const passkeyRows=passkeys.length?passkeys.map(p=>'<div class="notice" style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px"><span><strong>'+esc(p.friendly_name||"Passkey deste dispositivo")+'</strong><br><small>Adicionada em '+new Date(p.created_at).toLocaleDateString("pt-PT")+'</small></span><button class="btn" type="button" onclick="removeRomanoPasskey(\''+p.id+'\')">Remover</button></div>').join(""):'<p class="muted">Ainda não há Face ID, impressão digital ou passkey registada nesta conta.</p>';$("content").innerHTML='<div class="panel"><div class="panel-head"><h3>Segurança e acesso</h3><span class="pill">'+(enabled?"MFA ativo":"MFA não configurado")+'</span></div><p class="muted">Proteção da conta com Supabase Auth, sessões reais e permissões no servidor.</p><div class="panel" style="margin-top:14px"><div class="panel-head"><h3>🔐 Face ID / impressão digital</h3><span class="pill">'+passkeys.length+' passkey(s)</span></div><p class="muted">Registe este dispositivo uma vez. Depois poderá entrar usando Face ID, Touch ID, impressão digital, Windows Hello ou PIN, conforme o dispositivo.</p>'+(passkeyError?'<div class="msg">'+esc(passkeyError)+'</div>':passkeyRows)+'<button class="btn gold" type="button" style="margin-top:12px" onclick="registerRomanoPasskey()">Ativar biometria neste dispositivo</button></div><div class="panel" style="margin-top:14px"><div class="panel-head"><h3>🔑 Alterar palavra-passe</h3></div><div class="field"><label>Palavra-passe atual</label><input id="securityCurrentPassword" type="password" autocomplete="current-password"></div><div class="field"><label>Nova palavra-passe</label><input id="securityNewPassword" type="password" autocomplete="new-password"></div><div class="field"><label>Confirmar nova palavra-passe</label><input id="securityConfirmPassword" type="password" autocomplete="new-password"></div><button class="btn gold" onclick="changeRomanoPassword()">Guardar nova palavra-passe</button></div><div class="actions"><button class="btn gold" onclick="enrollMFA()">Configurar MFA adicional</button></div><div id="mfaSetup"></div></div>'}
async function enrollMFA(){const e=await sb.auth.mfa.enroll({factorType:"totp",friendlyName:"ROMANO PARTNERS"});if(e.error){toast(e.error.message);return}$("mfaSetup").innerHTML='<div class="panel"><h3>Escanea el QR</h3><img style="width:220px;margin:15px 0" src="data:image/svg+xml;utf8,'+encodeURIComponent(e.data.totp.qr_code)+'"><div class="muted">Si no puedes escanearlo, usa el secreto: <strong>'+esc(e.data.totp.secret)+'</strong></div><div class="field"><label>Código del autenticador</label><input id="enrollCode" inputmode="numeric" maxlength="6"></div><button class="primary" onclick="verifyEnrollment(\''+e.data.id+'\')">Activar MFA</button></div>'}
async function verifyEnrollment(id){const c=await sb.auth.mfa.challenge({factorId:id});if(c.error){toast(c.error.message);return}const v=await sb.auth.mfa.verify({factorId:id,challengeId:c.data.id,code:$("enrollCode").value.trim()});if(v.error){toast(v.error.message);return}toast("MFA activado");renderSecurity()}

function notifyClientServiceFinished(service){
 if(role()!=="client"||!service)return;
 const type=/manten|electric|plumb|pint|repar/i.test(String(service.service_type||""))?"Mantenimiento":"Limpieza";
 const old=document.getElementById("clientFinishedNotice");if(old)old.remove();
 const el=document.createElement("div");el.id="clientFinishedNotice";el.className="client-live-finished";
 el.innerHTML='<div class="finish-icon">✓</div><div><small>ROMANO PROPERTY CARE</small><strong>'+type+' finalizada</strong><span>El servicio '+(service.code?esc(service.code):"ha sido")+' ha sido marcado como finalizado.</span></div>';
 document.body.appendChild(el);
 try{const C=window.AudioContext||window.webkitAudioContext;if(C){const ac=new C(),o1=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain();o1.type="sine";o2.type="sine";o1.frequency.value=784;o2.frequency.value=1047;g.gain.setValueAtTime(.001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.09,ac.currentTime+.03);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.65);o1.connect(g);o2.connect(g);g.connect(ac.destination);o1.start();o2.start(ac.currentTime+.13);o1.stop(ac.currentTime+.32);o2.stop(ac.currentTime+.68);}}
 catch(e){}
 if("vibrate" in navigator)try{navigator.vibrate([80,50,120])}catch(e){}
 setTimeout(()=>el.remove(),8000);
}
async function startRealtime(){
 if(window.__romanoChannel)sb.removeChannel(window.__romanoChannel);
 window.__romanoChannel=sb.channel("romano-live-"+(currentProfile?.company_id||currentUser?.id))
 .on("postgres_changes",{event:"*",schema:"public",table:"services"},(payload)=>{
   const changed=payload.eventType==="UPDATE"&&payload.old&&payload.new;
   const statusChanged=changed&&payload.old.status!==payload.new.status;
   const assignmentChanged=changed&&payload.old.assigned_employee_id!==payload.new.assigned_employee_id;
   const scheduleChanged=changed&&payload.old.scheduled_at!==payload.new.scheduled_at;
   if(statusChanged&&["completed","approved"].includes(payload.new.status))notifyClientServiceFinished(payload.new);
   if(!(statusChanged||assignmentChanged||scheduleChanged||payload.eventType==="INSERT"||payload.eventType==="DELETE"))return;
   // Alterações remotas não recarregam a tela; use o botão Atualizar para consultar os dados.
 })
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"notifications"},(payload)=>{
   if(!payload.new||payload.new.recipient_id!==currentUser?.id)return;
   const active=document.querySelector("#masterNav button.active")?.dataset.page||document.querySelector(".nav button.active")?.dataset.page||"";
   toast("🔔 "+(payload.new.title||"Nueva alerta")+(payload.new.body?" · "+payload.new.body:""));
   playNotificationSound();
   if("Notification" in window&&Notification.permission==="granted"){try{const n=new Notification(payload.new.title||"ROMANO PROPERTY CARE",{body:payload.new.body||"Nueva alerta",tag:"romano-"+payload.new.id});n.onclick=()=>{window.focus();n.close();openNotification(payload.new.id,payload.new.title,payload.new.body)}}catch(e){}}
   // A tela só recarrega dados quando o usuário pressiona Atualizar.
 })
 .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages"},()=>{})
 .subscribe();
}
let __romanoInstallPrompt=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();__romanoInstallPrompt=e;const b=$("installAppBtn");if(b)b.style.display="inline-flex"});
window.addEventListener("appinstalled",()=>{__romanoInstallPrompt=null;const b=$("installAppBtn");if(b)b.style.display="none";toast("ROMANO PARTNERS instalado como aplicación.")});
async function installRomanoApp(){
 if(__romanoInstallPrompt){__romanoInstallPrompt.prompt();const r=await __romanoInstallPrompt.userChoice;__romanoInstallPrompt=null;const b=$("installAppBtn");if(b)b.style.display="none";return}
 toast(/iPhone|iPad|iPod/i.test(navigator.userAgent)?"En iPhone/iPad: Safari → Compartir → Añadir a pantalla de inicio.":"El navegador no ofrece la instalación en este momento. Abra ROMANO PARTNERS desde Chrome o Edge para instalarlo.");
}
async function registerRomanoServiceWorker(){
 try{
  if(!("serviceWorker" in navigator))return null;
  if(!window.__romanoSWControllerWatch){
   window.__romanoSWControllerWatch=true;
   navigator.serviceWorker.addEventListener("controllerchange",()=>{
    window.__romanoUpdatePending=true;
    // A nova versão fica disponível sem interromper o trabalho; todos os perfis recebem o aviso e atualizam ao tocar.
    showRomanoUpdateNotice();
   });
  }
  const reg=await navigator.serviceWorker.register("/sw.js",{scope:"/",updateViaCache:"none"});
  await navigator.serviceWorker.ready;
  window.__romanoSW=reg;
  const notifyWaiting=()=>{if(reg.waiting)showRomanoUpdateNotice()};
  notifyWaiting();
  reg.addEventListener("updatefound",()=>{
   const installing=reg.installing;
   if(!installing)return;
   installing.addEventListener("statechange",()=>{
    if(installing.state==="installed"&&navigator.serviceWorker.controller)showRomanoUpdateNotice();
   });
  });
  await reg.update().catch(()=>{});
  notifyWaiting();
  return reg;
 }catch(e){console.warn("ROMANO Service Worker:",e);return null}
}
let __romanoSWUpdateTimer=null;
let __romanoPageETag=String(document.querySelector('meta[name="romano-build"]')?.content||"").trim()||null;
let __romanoUpdateCheckBusy=false;
function romanoHasUnsafeWorkInProgress(){
 const modalOpen=[...document.querySelectorAll(".modal,.modal-backdrop,[role='dialog']")].some(el=>!el.classList.contains("hidden")&&el.getAttribute("aria-hidden")!=="true"&&el.getClientRects().length>0);
 const focused=document.activeElement;
 const formEditing=focused?.matches?.("input,textarea,select,[contenteditable='true']");
 const dirtyForm=[...document.querySelectorAll("form")].some(f=>f.dataset.dirty==="true");
 return !!(modalOpen||formEditing||dirtyForm||window.__romanoSaving===true||window.__authBusy===true);
}
// Recarrega a aplicação instalada quando a nova versão está ativa e não há trabalho por guardar.
function romanoApplyPendingUpdate(){
 if(!window.__romanoUpdatePending||window.__romanoReloading||romanoHasUnsafeWorkInProgress())return false;
 window.__romanoReloading=true;
 window.location.reload();
 return true;
}
// Atualizações da versão do aplicativo são verificadas separadamente; não há polling de dados.
function showRomanoUpdateNotice(){
 let box=document.getElementById("romanoUpdateNotice");
 if(!box){
  box=document.createElement("div");box.id="romanoUpdateNotice";
  box.style.cssText="position:fixed;z-index:20000;left:50%;bottom:22px;transform:translateX(-50%);width:min(560px,calc(100vw - 28px));padding:14px 16px;border:1px solid #c69a4a;border-radius:16px;background:#fffaf0;color:#29251f;box-shadow:0 12px 40px rgba(0,0,0,.24);display:flex;align-items:center;justify-content:space-between;gap:12px;font:600 14px system-ui,sans-serif";
  box.innerHTML='<span>↻ Há uma nova atualização do ROMANO PARTNERS disponível.</span><button type="button" id="romanoUpdateNow" style="border:0;border-radius:10px;padding:10px 14px;background:#a77b32;color:white;font-weight:800;white-space:nowrap;cursor:pointer">ATUALIZAR AGORA</button>';
  document.body.appendChild(box);
  box.querySelector("#romanoUpdateNow").addEventListener("click",()=>refreshRomanoApp());
 }
 box.style.display="flex";
 const b=$("refreshAppBtn");if(b){b.title="Nova versão disponível. Clique para atualizar.";b.textContent="↻ Atualização";}
}
function hideRomanoUpdateNotice(){const box=document.getElementById("romanoUpdateNotice");if(box)box.remove();}
async function checkRomanoProductionUpdate(){
 if(__romanoUpdateCheckBusy||document.visibilityState==="hidden")return;
 __romanoUpdateCheckBusy=true;
 try{
  const response=await fetch("/version.json?check="+Date.now(),{method:"GET",cache:"no-store",credentials:"same-origin",headers:{"Cache-Control":"no-cache, no-store, max-age=0","Pragma":"no-cache"}});
  if(!response.ok)return;
  const data=await response.json();
  const revision=String(data?.build||"");
  if(!revision)return;
  if(__romanoPageETag===null){__romanoPageETag=revision;return}
  if(revision!==__romanoPageETag){
   // Show a clear in-app update action; never interrupt an open form or unsaved work.
   window.__romanoUpdatePending=true;
   showRomanoUpdateNotice();
  }else{
   hideRomanoUpdateNotice();
  }
 }catch(e){console.warn("ROMANO update check:",e)}finally{__romanoUpdateCheckBusy=false}
}
// Version checks run every 2 minutes using a tiny JSON file, not the full app HTML.
document.addEventListener("visibilitychange",()=>{
 if(document.visibilityState==="visible"){
  checkRomanoProductionUpdate();
  registerRomanoServiceWorker().catch(()=>{});
 }
},{passive:true});
window.addEventListener("focus",()=>{checkRomanoProductionUpdate()},{passive:true});
window.addEventListener("pageshow",()=>{registerRomanoServiceWorker().catch(()=>{});checkRomanoProductionUpdate()},{passive:true});
function scheduleRomanoSWUpdates(){
 if(__romanoSWUpdateTimer)clearInterval(__romanoSWUpdateTimer);
 __romanoSWUpdateTimer=setInterval(()=>{registerRomanoServiceWorker().catch(()=>{});checkRomanoProductionUpdate()},120000);
}
scheduleRomanoSWUpdates();
async function testBackgroundNotification(){
 const reg=window.__romanoSW||await registerRomanoServiceWorker();
 if(!reg){toast("Service Worker no disponible.");return}
 const title="ROMANO PROPERTY CARE · Prueba";
 const body="Notificación visul de prueba. Si la ves con el app cerrado, el dispositivo está preparado para recepción en segundo plano.";
 if(reg.showNotification){
  await reg.showNotification(title,{body,icon:"/icon.svg",badge:"/icon.svg",tag:"romano-test-"+Date.now(),renotify:true,data:{url:"/"},requireInteraction:true});
  toast("Notificación de prueba enviada al dispositivo.");
 }
}
document.addEventListener("pointerdown",unlockNotificationAudio,{once:true,passive:true});document.addEventListener("keydown",unlockNotificationAudio,{once:true,passive:true});
function doLogout(){sb.auth.signOut()}
function roleAvatarSvg(roleValue,size=96){
 const r=String(roleValue||"").toLowerCase(); let head="#d9a87c",hair="#3b3029",shirt="#d4af65",accent="#8b6a2b",tool="";
 if(r==="maintenance_technician"){shirt="#d7b15f";accent="#263746";tool='<path d="M63 66l13-13 4 4-13 13z" fill="#b9bec5"/>';}
 else if(r==="employee"){shirt="#dfe5df";accent="#6d775f";tool='<path d="M68 63h4v20h-4z" fill="#9a7138"/><path d="M60 64h18v4H60z" fill="#9a7138"/>';}
 else if(r==="supervisor"){shirt="#e8dfcf";accent="#8c6a31";tool='<rect x="65" y="62" width="14" height="19" rx="2" fill="#fffdf8" stroke="#8c6a31" stroke-width="2"/>';}
 else if(r==="client"){shirt="#eee8dc";accent="#7b6240";} else {shirt="#e9dfcf";accent="#9b762f";}
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><radialGradient id="bg" cx="35%" cy="25%"><stop stop-color="#fff8e8"/><stop offset="1" stop-color="#d8bd86"/></radialGradient><linearGradient id="coat" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+shirt+'"/><stop offset="1" stop-color="'+accent+'"/></linearGradient></defs><circle cx="48" cy="48" r="47" fill="url(#bg)" stroke="#c8a76a" stroke-width="2"/><ellipse cx="48" cy="84" rx="25" ry="8" fill="#000" opacity=".08"/><path d="M27 86c1-17 8-27 21-27s20 10 21 27z" fill="url(#coat)"/><circle cx="48" cy="40" r="16" fill="'+head+'"/><path d="M33 38c1-14 28-18 31 1-6-5-13-7-20-5-4 1-7 3-11 4z" fill="'+hair+'"/><circle cx="42" cy="41" r="2" fill="#2b2925"/><circle cx="54" cy="41" r="2" fill="#2b2925"/><path d="M44 48c3 2 6 2 9 0" fill="none" stroke="#9a5f55" stroke-width="1.5"/>'+(r==="maintenance_technician"?'<path d="M31 28h34l-4-7H35z" fill="#d7b15f"/><path d="M34 28h28" stroke="#263746" stroke-width="3"/>':"")+tool+'</svg>'; return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function roleAvatarUrl(roleValue){return roleAvatarSvg(roleValue,96);}

const ROMANO_I18N={
es:{
 "Solicitações de materiais":"Solicitudes de materiales","Pedir material":"Solicitar material","Marcar resolvido":"Marcar como finalizado","Apagar":"Eliminar","Sem solicitações.":"No hay solicitudes.","Resolvido":"Finalizado","Solicitado":"Solicitado","Programado":"Programado","A caminho":"En camino","En curso":"Iniciado","Iniciado":"Iniciado","Finalizado":"Finalizado","Prioridade urgente":"Prioridad urgente","LIMPIEZA URGENTE":"LIMPIEZA URGENTE","Nuevo servicio":"Nuevo servicio","Servicios":"Servicios","Dashboard 360":"Panel 360","Centro operativo":"Centro operativo","Calendario / Agenda":"Calendario / Agenda","Solicitudes de cambio de horario":"Solicitudes de cambio de horario","Catálogo de Mantenimiento":"Catálogo de mantenimiento","Catálogo de Limpieza":"Catálogo de limpieza","Clientes":"Clientes","Propiedades / Apartamentos":"Propiedades / Apartamentos","Unidades / Áreas":"Unidades / Áreas","Representantes":"Representantes","Empleados":"Empleados","Equipos / Plan mensul":"Equipos / Plan mensual","Mi Jornada":"Mi jornada","Geolocalización / Radar":"Geolocalización / Radar","Stock de productos y materiales":"Stock de productos y materiales","Servicios recurrentes":"Servicios recurrentes","Presupuestos":"Presupuestos","Finanzas":"Finanzas","Recibos / Comprobantes":"Recibos / comprobantes","Facturas":"Facturas","Documentos / Contratos":"Documentos / contratos","Histórico de servicios":"Historial de servicios","Arquivo de fotos, vídeos e incidências":"Archivo de fotos, vídeos e incidencias","Inspeção de apartamentos":"Inspección de apartamentos","Notificaciones":"Notificaciones","Búsqueda global":"Búsqueda global","Informes":"Informes","Sincronización offline":"Sincronización sin conexión","Backup / Recuperación":"Copia de seguridad / Recuperación","Auditoría":"Auditoría","Privacidad / RGPD":"Privacidad / RGPD","Seguridad / MFA":"Seguridad / MFA","Mi perfil":"Mi perfil","Cerrar sesión":"Cerrar sesión","Cerrar":"Cerrar","Actualizar":"Actualizar","Instalar app":"Instalar aplicación","Ver detalle":"Ver detalle","Eliminar":"Eliminar","Designar funcionario":"Asignar empleado","Prioridad":"Prioridad","Urgente":"Urgente","Normal":"Normal","Cliente":"Cliente","Apartamento":"Apartamento","Dirección":"Dirección","Tipología":"Tipología","Fecha":"Fecha","Sin programar":"Sin programar","Sin IVA":"Base imponible","IVA":"IVA","Total":"Total","Pendiente":"Pendiente","Aceptado":"Aceptado","Rechazado":"Rechazado","Nuevo presupuesto":"Nuevo presupuesto","Esperando aprobación":"Pendiente de aprobación","Aceptados":"Aceptados","Rechazados":"Rechazados","Facturas generadas":"Facturas generadas","Histórico de presupuestos":"Historial de presupuestos","Configuración del correo responsable":"Configuración del correo responsable","Enviar presupuesto al cliente":"Enviar presupuesto al cliente","Enviar esta factura al cliente":"Enviar esta factura al cliente","Guardar":"Guardar","Cancelar":"Cancelar","Editar":"Editar","Buscar":"Buscar","Nombre":"Nombre","Correo electrónico":"Correo electrónico","Teléfono":"Teléfono","Guardar cambios":"Guardar cambios","Sin resultados":"Sin resultados","No hay servicios registrados.":"No hay servicios registrados.","Emergencias 24H":"Emergencias 24 h","Abrir incidencia":"Abrir incidencia","Pendiente de aceptación":"Pendiente de aceptación","En camino":"En camino","Español":"Español","Português":"Portugués"
},
pt:{
 "Solicitudes de materiales":"Solicitações de materiais","Solicitar material":"Pedir material","Marcar como finalizado":"Marcar como concluído","No hay solicitudes.":"Não há solicitações.","Finalizado":"Finalizado","Solicitado":"Solicitado","Programado":"Programado","En camino":"A caminho","Iniciado":"Iniciado","Prioridad urgente":"Prioridade urgente","Nuevo servicio":"Novo serviço","Servicios":"Serviços","Panel 360":"Painel 360","Dashboard 360":"Painel 360","Centro operativo":"Centro operacional","Calendario / Agenda":"Calendário / Agenda","Solicitudes de cambio de horario":"Solicitações de alteração de horário","Catálogo de mantenimiento":"Catálogo de manutenção","Catálogo de limpieza":"Catálogo de limpeza","Clientes":"Clientes","Propiedades / Apartamentos":"Propriedades / Apartamentos","Unidades / Áreas":"Unidades / Áreas","Representantes":"Representantes","Empleados":"Funcionários","Equipos / Plan mensual":"Equipas / Plano mensal","Mi jornada":"A minha jornada","Geolocalización / Radar":"Geolocalização / Radar","Solicitudes de materiales":"Solicitações de materiais","Stock de productos y materiales":"Stock de produtos e materiais","Servicios recurrentes":"Serviços recorrentes","Presupuestos":"Orçamentos","Finanzas":"Finanças","Recibos / comprobantes":"Recibos / comprovativos","Facturas":"Faturas","Documentos / contratos":"Documentos / contratos","Historial de servicios":"Histórico de serviços","Archivo de fotos, vídeos e incidencias":"Arquivo de fotos, vídeos e ocorrências","Inspección de apartamentos":"Inspeção de apartamentos","Notificaciones":"Notificações","Búsqueda global":"Pesquisa global","Informes":"Relatórios","Sincronización sin conexión":"Sincronização offline","Copia de seguridad / Recuperación":"Cópia de segurança / Recuperação","Auditoría":"Auditoria","Privacidad / RGPD":"Privacidade / RGPD","Seguridad / MFA":"Segurança / MFA","Mi perfil":"O meu perfil","Cerrar sesión":"Terminar sessão","Cerrar":"Fechar","Actualizar":"Atualizar","Instalar aplicación":"Instalar aplicação","Ver detalle":"Ver detalhe","Eliminar":"Eliminar","Asignar empleado":"Atribuir funcionário","Prioridad":"Prioridade","Urgente":"Urgente","Normal":"Normal","Cliente":"Cliente","Apartamento":"Apartamento","Dirección":"Morada","Tipología":"Tipologia","Fecha":"Data","Sin programar":"Sem agendamento","Base imponible":"Valor sem IVA","IVA":"IVA","Total":"Total","Pendiente":"Pendente","Aceptado":"Aceite","Rechazado":"Recusado","Nuevo presupuesto":"Novo orçamento","Pendiente de aprobación":"A aguardar aprovação","Aceptados":"Aceites","Rechazados":"Recusados","Facturas generadas":"Faturas geradas","Historial de presupuestos":"Histórico de orçamentos","Configuración del correo responsable":"Configuração do e-mail responsável","Enviar presupuesto al cliente":"Enviar orçamento ao cliente","Enviar esta factura al cliente":"Enviar esta fatura ao cliente","Guardar":"Guardar","Cancelar":"Cancelar","Editar":"Editar","Buscar":"Pesquisar","Nombre":"Nome","Correo electrónico":"E-mail","Teléfono":"Telefone","Guardar cambios":"Guardar alterações","Sin resultados":"Sem resultados","No hay servicios registrados.":"Não há serviços registados.","Emergencias 24 h":"Emergências 24H","Abrir incidencia":"Abrir ocorrência","Pendiente de aceptación":"A aguardar aceitação","Español":"Espanhol","Portugués":"Português (original)","Limpieza Airbnb":"Limpeza Airbnb","Limpieza alojamiento":"Limpeza de alojamento","Mantenimiento":"Manutenção","Pintura":"Pintura","Fontanería":"Canalização","Electricidad":"Eletricidade","Limpieza clínica":"Limpeza de clínica","Limpieza oficina":"Limpeza de escritório","Sin IVA":"Sem IVA","Base imponible":"Valor base","Dirección":"Morada","Solicitado":"Solicitado","En curso":"Em curso","A camino":"A caminho","Finalizado":"Finalizado"
}};
function romanoLang(){return localStorage.getItem("romano_language")==="pt"?"pt":"es"}
function romanoTranslateText(text,lang){
 let dict=ROMANO_I18N[lang]||ROMANO_I18N.es, out=text;
 const keys=Object.keys(dict).sort((a,b)=>b.length-a.length);
 for(const key of keys){if(out===key)return dict[key]}
 for(const key of keys){if(key.length>3&&out.includes(key))out=out.split(key).join(dict[key])}
 return out;
}
function applyRomanoLanguage(root=document.body){
 const lang=romanoLang();
 document.documentElement.lang=lang;
 document.querySelectorAll("#romanoLanguageSelect,#romanoHomeLanguageSelect").forEach(selector=>{if(selector.value!==lang)selector.value=lang});
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const n of nodes){if(!n.nodeValue||!n.nodeValue.trim()||n.parentElement?.closest("script,style,textarea,input,select,option,code"))continue;const translated=romanoTranslateText(n.nodeValue,lang);if(translated!==n.nodeValue)n.nodeValue=translated}
 root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(el=>{for(const a of ["placeholder","title","aria-label"]){const v=el.getAttribute(a);if(v)el.setAttribute(a,romanoTranslateText(v,lang))}});
}
function setRomanoLanguage(lang){
 localStorage.setItem("romano_language",lang==="pt"?"pt":"es");
 location.reload();
}
function initRomanoLanguage(){
 document.querySelectorAll("#romanoLanguageSelect,#romanoHomeLanguageSelect").forEach(selector=>{selector.value=romanoLang()});
 applyRomanoLanguage();
 if(!window.__romanoLanguageObserver){
  window.__romanoLanguageObserver=new MutationObserver(records=>{if(window.__romanoLanguageBusy)return;window.__romanoLanguageBusy=true;for(const r of records){if(r.type==="childList"){r.addedNodes.forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE)applyRomanoLanguage(n);else if(n.nodeType===Node.TEXT_NODE){const t=romanoTranslateText(n.nodeValue,romanoLang());if(t!==n.nodeValue)n.nodeValue=t}})}else if(r.type==="characterData"){const t=romanoTranslateText(r.target.nodeValue,romanoLang());if(t!==r.target.nodeValue)r.target.nodeValue=t}}window.__romanoLanguageBusy=false});
  window.__romanoLanguageObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
}

function showApp(){closeMobileMenu();
 window.__romanoAppReady=true;
 $("login").classList.add("hidden");$("mfa").classList.add("hidden");$("app").classList.remove("hidden");$("userEmail").textContent=currentUser?.email||"";
 const currentRole=role();$("roleBadge").textContent=roleNames[currentRole]||currentRole;
 try{const roleAvatar=roleAvatarUrl(currentRole);const av=$("avatar");if(av){av.innerHTML='<img src="'+roleAvatar+'" alt="Avatar de '+esc(roleNames[currentRole]||currentRole)+'">';av.classList.add("has-role-avatar")}const sf=document.querySelector(".sf-avatar");if(sf){sf.innerHTML='<img src="'+roleAvatar+'" alt="Avatar de '+esc(roleNames[currentRole]||currentRole)+'">';sf.classList.add("has-role-avatar")}}catch(e){}
 if($("sideUserName"))$("sideUserName").textContent=currentProfile?.full_name||currentUser?.email||"Usurio";
 if($("sideUserRole"))$("sideUserRole").textContent=roleNames[currentRole]||currentRole;
 try{buildMasterNav()}catch(e){} try{initRomanoLanguage()}catch(e){}
 try{startRealtime()}catch(e){}
 try{initOfflineSync()}catch(e){}
 try{startRomanoMadridClock()}catch(e){}
 try{initRomanoPullToRefresh()}catch(e){}
 openPage("dashboard")}
function showLogin(msg){closeMobileMenu();$("app").classList.add("hidden");$("mfa").classList.add("hidden");$("login").classList.remove("hidden");if(msg){$("loginMsg").textContent=msg;$("loginMsg").classList.remove("hidden")}}
async function openPage(key){if(currentProfile&&!romanoProfileCan(key)){toast("Este perfil no tiene acceso a esta área.");return}window.__romanoCurrentPage=key;closeMobileMenu();const p=pages[key];if(!p)return;document.body.classList.toggle("dashboard-page",key==="dashboard");$("pageTitle").textContent=p[0];document.querySelectorAll(".nav button[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===key));try{await p[1]()}catch(e){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(e.message||e)+'</div></div>'}}

// Profile-first login: the selected card is checked against the authenticated Supabase profile.
window.__romanoSelectedLoginRole=null;
function setRomanoLoginRole(role){
 window.__romanoSelectedLoginRole=role;
 const labels={admin:"ADMINISTRADOR",supervisor:"SUPERVISOR",employee:"FUNCIONÁRIO",client:"CLIENTE"};
 document.querySelectorAll(".romano-profile-card").forEach(card=>card.setAttribute("aria-pressed",String(card.dataset.loginRole===role)));
 const label=document.getElementById("selectedRoleLabel");
 if(label)label.textContent="ACESSO SELECIONADO · "+(labels[role]||"");
 ["email","password"].forEach(id=>{const el=document.getElementById(id);if(el)el.disabled=false;});
 ["romanoLoginSubmit","passkeyLoginBtn","passkeyLoginFingerprint"].forEach(id=>{const el=document.getElementById(id);if(el)el.disabled=false;});
 const email=document.getElementById("email");if(email)email.focus({preventScroll:true});
}
document.querySelectorAll(".romano-profile-card").forEach(card=>card.addEventListener("click",()=>setRomanoLoginRole(card.dataset.loginRole)));
["email","password","romanoLoginSubmit","passkeyLoginBtn","passkeyLoginFingerprint"].forEach(id=>{const el=document.getElementById(id);if(el)el.disabled=true;});
document.getElementById("toggleLoginPassword")?.addEventListener("click",()=>{const p=document.getElementById("password");if(!p)return;p.type=p.type==="password"?"text":"password";});
document.getElementById("passkeyLoginFingerprint")?.addEventListener("click",()=>document.getElementById("passkeyLoginBtn")?.click());

let __authBusy=false,__authReadyId=null;
async function enterAppFromSession(session){
 if(!session?.user){currentUser=null;currentProfile=null;__authReadyId=null;showLogin();return}
 if(__authBusy||__authReadyId===session.user.id)return;
 __authBusy=true;currentUser=session.user;
 try{await profileLoad();const selected=window.__romanoSelectedLoginRole;const actual=String(currentProfile?.role||"").toLowerCase();const allowed=selected==="employee"?["employee","maintenance_technician"]:[selected];if(selected&&!allowed.includes(actual)){currentProfile=null;__authReadyId=null;await sb.auth.signOut();showLogin("Este utilizador não pertence ao perfil selecionado. Escolha o perfil correto e tente novamente.");return}if(!(await ensureMFA()))return;__authReadyId=currentUser.id;showApp()}
 catch(err){currentProfile=null;__authReadyId=null;showLogin("No se pudo completar el acceso: "+(err?.message||err))}
 finally{__authBusy=false}
}
$("loginForm").addEventListener("submit",async e=>{e.preventDefault();$("loginMsg").classList.add("hidden");const r=await sb.auth.signInWithPassword({email:$("email").value.trim(),password:$("password").value});if(r.error){$("loginMsg").textContent=r.error.message;$("loginMsg").classList.remove("hidden");return}await enterAppFromSession(r.data.session)});
async function signInRomanoWithPasskey(){const box=$("loginMsg");box.classList.add("hidden");if(!window.PublicKeyCredential||!navigator.credentials){box.textContent="Este navegador/dispositivo não suporta passkeys. Entre com email e palavra-passe.";box.classList.remove("hidden");return}const btn=$("passkeyLoginBtn");btn.disabled=true;btn.textContent="A aguardar autenticação biométrica…";try{const r=await sb.auth.signInWithPasskey();if(r.error)throw r.error;await enterAppFromSession(r.data.session)}catch(e){box.textContent=(e?.message||"Não foi possível entrar com biometria.")+(String(e?.message||"").includes("passkey_disabled")?" Ative Passkeys nas definições de Authentication do Supabase.":"");box.classList.remove("hidden")}finally{btn.disabled=false;btn.textContent="🔐 Entrar com Face ID / impressão digital"}}
$("passkeyLoginBtn").addEventListener("click",signInRomanoWithPasskey);
async function registerRomanoPasskey(){if(!window.PublicKeyCredential||!navigator.credentials){toast("Este navegador/dispositivo não suporta passkeys.");return}try{const r=await sb.auth.registerPasskey();if(r.error)throw r.error;toast("Biometria registada com sucesso neste dispositivo.");await renderSecurity()}catch(e){toast("Não foi possível ativar a biometria: "+(e?.message||e))}}
async function removeRomanoPasskey(id){if(!confirm("Remover esta forma de acesso biométrico desta conta?"))return;const r=await sb.auth.passkey.delete({passkeyId:id});if(r.error){toast(r.error.message);return}toast("Passkey removida.");await renderSecurity()}

if($("logout"))$("logout").onclick=async()=>{await sb.auth.signOut();currentUser=null;currentProfile=null;showLogin()};
$("resetBtn").onclick=async()=>{
 const email=$("email").value.trim();if(!email){toast("Informe o email.");return}
 const r=await sendExistingAccessRecovery(email);
 if(r.error){console.error("Password recovery request failed:",r.error);toast("No fue possível enviar a recuperação. Verifique a configuração de URL do Supabase e tente novamente.");}else toast("Enlace de recuperação enviado. Abra-o no mesmo navegador onde utiliza o ROMANO PARTNERS.");
};

document.querySelectorAll(".nav button[data-page]").forEach(b=>b.onclick=()=>openPage(b.dataset.page));
const ROMANO_RECOVERY_REQUESTED=location.pathname.replace(/\/+$/,"")===ROMANO_RECOVERY_PATH||new URLSearchParams(location.search).get("recovery")==="1"||new URLSearchParams(location.hash.slice(1)).get("type")==="recovery"||new URLSearchParams(location.search).has("code")||new URLSearchParams(location.search).has("token_hash");
sb.auth.onAuthStateChange((event,session)=>{if(event==="PASSWORD_RECOVERY"||ROMANO_RECOVERY_REQUESTED){currentUser=session?.user||null;currentProfile=null;__authReadyId=null;showRomanoRecovery();return}if(event==="SIGNED_OUT"||!session){currentUser=null;currentProfile=null;__authReadyId=null;if(ROMANO_RECOVERY_REQUESTED){showRomanoRecovery("O link foi aberto, mas a sessão de recuperação ainda não foi validada. Aguarde alguns segundos ou solicite um novo link.");return}showLogin();return}if(event==="SIGNED_IN"||event==="INITIAL_SESSION"||event==="TOKEN_REFRESHED"){setTimeout(()=>{if(ROMANO_RECOVERY_REQUESTED){showRomanoRecovery();return}enterAppFromSession(session).catch(err=>console.error("Auth session restore failed",err))},0)}});
function showRomanoRecovery(message=""){
 document.querySelectorAll(".login").forEach(x=>x.classList.add("hidden"));
 $("recovery").classList.remove("hidden");
 const box=$("recoveryMsg");if(box){box.textContent=message;box.classList.toggle("hidden",!message)}
}
$("recoveryBtn").onclick=async()=>{
 const password=$("recoveryPassword")?.value||"",confirm=$("recoveryPasswordConfirm")?.value||"",box=$("recoveryMsg"),btn=$("recoveryBtn");
 const msg=t=>{if(box){box.textContent=t;box.classList.remove("hidden")}};
 if(password.length<8){msg("A senha deve ter pelo menos 8 caracteres.");return}
 if(password!==confirm){msg("As senhas não coincidem.");return}
 btn.disabled=true;btn.textContent="Guardando...";
 try{
  const {data:{session}}=await sb.auth.getSession();
  if(!session){msg("O link de recuperação expirou ou já foi utilizado. Solicite um novo e-mail e abra o link no mesmo navegador.");return}
  const {error}=await sb.auth.updateUser({password});
  if(error){msg("Não foi possível guardar a senha: "+error.message);return}
  $("recoveryPassword").value="";$("recoveryPasswordConfirm").value="";
  msg("Senha alterada com sucesso. Já pode entrar com o seu e-mail e a nova senha.");
  await sb.auth.signOut();
 }catch(err){msg("Erro ao alterar a senha: "+(err?.message||String(err)))}
 finally{btn.disabled=false;btn.textContent="Guardar nueva contraseña"}
};
if(ROMANO_RECOVERY_REQUESTED){
 showRomanoRecovery("Validando o link de recuperação…");
 setTimeout(async()=>{try{const {data:{session},error}=await sb.auth.getSession();if(error)showRomanoRecovery("Não foi possível validar o link: "+error.message);else if(session)showRomanoRecovery();else showRomanoRecovery("O link não foi validado ou expirou. Solicite uma nova recuperação e abra o link recebido no mesmo navegador.");}catch(err){showRomanoRecovery("Erro ao validar o link: "+(err?.message||String(err))) }},1200);
}
(async()=>{const q=await sb.auth.getSession();if(ROMANO_RECOVERY_REQUESTED){if(q.data?.session)showRomanoRecovery();return}if(q.error){showLogin(q.error.message);return}if(q.data.session)await enterAppFromSession(q.data.session);else showLogin()})();

async function renderClientsPremium(){return renderClients()}
async function renderPropertiesPremium(){return renderProperties()}
async function renderEmployeesPremium(){return renderEmployees()}
async function units(){
 const q=demoMode?{data:window.__DEMO_UNITS||[],error:null}:await sb.from("property_units").select("id,property_id,name,unit_type,floor,description,active,created_at").order("created_at",{ascending:false});
 const rows=q.data||[],props=demoMode?(DEMO_PROPERTIES||[]):((await sb.from("properties").select("id,name,code")).data||[]),pm=new Map(props.map(x=>[x.id,x]));
 let h='<div class="panel"><div class="panel-head"><div><h3>Unidades / Áreas</h3><div class="muted">Habitaciones, baños, cocina, salón, terraza y otras áreas de cada apartamento.</div></div><button class="btn gold" onclick="newUnit()">＋ Nueva unidad / área</button></div>';if(q.error)h+='<div class="msg">'+esc(q.error.message)+'</div>';else if(rows.length)h+='<table class="table"><thead><tr><th>Propiedad</th><th>Área</th><th>Tipo</th><th>Planta</th><th>Descripción</th><th>Estado</th><th></th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+esc(pm.get(x.property_id)?.name||"Propiedad")+'</b><small class="muted" style="display:block">'+esc(pm.get(x.property_id)?.code||"")+'</small></td><td>'+esc(x.name)+'</td><td>'+esc(x.unit_type||"area")+'</td><td>'+esc(x.floor||"—")+'</td><td>'+esc(x.description||"—")+'</td><td><span class="status '+(x.active?"approved":"urgent")+'">'+(x.active?"Activa":"Inactiva")+'</span></td><td><button class="btn" onclick="editUnit(\''+x.id+'\')">Editar</button></td></tr>').join("")+'</tbody></table>';else h+='<div class="empty">No hay unidades o áreas registradas.</div>';h+='</div>';$("content").innerHTML=h;
}
async function newUnit(){const props=demoMode?(DEMO_PROPERTIES||[]):((await sb.from("properties").select("id,name,code").order("name")).data||[]);openModal("Nueva unidad / área",'<form onsubmit="saveUnit(event)"><div class="field"><label>Propiedad / apartamento</label><select id="uProperty" required><option value="">Seleccione</option>'+props.map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+esc(x.code||"")+'</option>').join("")+'</select></div><div class="two"><div class="field"><label>Nombre del área</label><input id="uName" required placeholder="Habitación 1, Baño principal..."></div><div class="field"><label>Tipo</label><select id="uType"><option value="area">Área</option><option value="bedroom">Habitación</option><option value="bathroom">Baño</option><option value="kitchen">Cocina</option><option value="living_room">Salón</option><option value="terrace">Terraza</option><option value="office">Oficina</option><option value="other">Otro</option></select></div></div><div class="two"><div class="field"><label>Planta</label><input id="uFloor"></div><div class="field"><label>Estado</label><select id="uActive"><option value="true">Activa</option><option value="false">Inactiva</option></select></div></div><div class="field"><label>Descripción</label><textarea id="uDescription"></textarea></div><button class="primary">Guardar unidad / área</button></form>');}
async function saveUnit(e,id=null){e.preventDefault();const data={property_id:$("uProperty").value,name:$("uName").value.trim(),unit_type:$("uType").value,floor:$("uFloor").value.trim()||null,description:$("uDescription").value.trim()||null,active:$("uActive").value==="true"};if(!data.property_id||!data.name){toast("Seleccione la propiedad y el nombre del área.");return}if(demoMode){window.__DEMO_UNITS=window.__DEMO_UNITS||[];window.__DEMO_UNITS.unshift({id:id||"demo-u-"+Date.now(),...data});closeModal();toast("Unidad guardada en demo");units();return}const q=id?await sb.from("property_units").update({...data,updated_at:new Date().toISOString()}).eq("id",id):await sb.from("property_units").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,...data});if(q.error){toast(q.error.message);return}closeModal();toast("Unidad / área guardada");units();}
async function editUnit(id){const q=demoMode?{data:(window.__DEMO_UNITS||[]).find(x=>x.id===id),error:null}:await sb.from("property_units").select("*").eq("id",id).single();if(q.error||!q.data){toast(q.error?.message||"Unidad no encontrada.");return}const x=q.data,props=demoMode?(DEMO_PROPERTIES||[]):((await sb.from("properties").select("id,name,code").order("name")).data||[]);openModal("Editar unidad / área",'<form onsubmit="saveUnit(event,\''+id+'\')"><div class="field"><label>Propiedad / apartamento</label><select id="uProperty" required>'+props.map(v=>'<option value="'+v.id+'" '+(v.id===x.property_id?"selected":"")+'>'+esc(v.name)+' · '+esc(v.code||"")+'</option>').join("")+'</select></div><div class="two"><div class="field"><label>Nombre del área</label><input id="uName" value="'+esc(x.name)+'" required></div><div class="field"><label>Tipo</label><select id="uType">'+["area","bedroom","bathroom","kitchen","living_room","terrace","office","other"].map(v=>'<option value="'+v+'" '+(v===x.unit_type?"selected":"")+'>'+v+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Planta</label><input id="uFloor" value="'+esc(x.floor||"")+'"></div><div class="field"><label>Estado</label><select id="uActive"><option value="true" '+(x.active?'selected':'')+'>Activa</option><option value="false" '+(!x.active?'selected':'')+'>Inactiva</option></select></div></div><div class="field"><label>Descripción</label><textarea id="uDescription">'+esc(x.description||"")+'</textarea></div><button class="primary">Guardar cambios</button></form>');}
async function renderUnitsPremium(){return units()}
async function teams(){
 const base=new Date();const ym=new URLSearchParams(location.hash.split("?")[1]||"").get("month")||new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid"}).format(base).slice(0,7);
 const [yy,mm]=ym.split("-").map(Number);const days=new Date(yy,mm,0).getDate();
 const empQ=demoMode?{data:DEMO_EMPLOYEES||[],error:null}:await sb.from("employee_profiles").select("id,employee_code,full_name,function_title,active,profile_id").eq("company_id",currentProfile.company_id).eq("active",true).order("full_name",{ascending:true});
 if(empQ.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(empQ.error.message)+'</div></div>';return}
 let employees=(empQ.data||[]).filter(x=>x.active!==false);
 if(!demoMode){
   const ids=employees.map(x=>x.profile_id).filter(Boolean);
   const roles=ids.length?(await sb.from("profiles").select("id,role").in("id",ids).eq("active",true)).data||[]:[];
   const roleMap=new Map(roles.map(x=>[x.id,x.role]));
   employees=employees.filter(x=>!x.profile_id||["employee","supervisor"].includes(roleMap.get(x.profile_id))).map(x=>({...x,profile_role:roleMap.get(x.profile_id)||(/supervisor/i.test(String(x.function_title||""))?"supervisor":/mantenimiento/i.test(String(x.function_title||""))?"maintenance_technician":"employee")}));
 }
 let schedules=[];
 if(demoMode){window.__DEMO_SCHEDULES=window.__DEMO_SCHEDULES||[];schedules=window.__DEMO_SCHEDULES.filter(x=>String(x.work_date||"").slice(0,7)===ym)}
 else{
   const q=await sb.from("employee_schedules").select("id,employee_profile_id,work_date,start_time,end_time,day_type,notes").eq("company_id",currentProfile.company_id).gte("work_date",ym+"-01").lte("work_date",ym+"-"+String(days).padStart(2,"0")).order("work_date",{ascending:true});
   if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(q.error.message)+'</div></div>';return}
   schedules=q.data||[];
 }
 const byKey=new Map(schedules.map(x=>[x.employee_profile_id+"|"+x.work_date,x]));
 let journalRows=[];
 if(!demoMode){
   const profileIds=employees.map(x=>x.profile_id).filter(Boolean);
   if(profileIds.length){
     const jq=await sb.from("work_journal_entries").select("id,profile_id,work_date,check_in_at,check_out_at,status").eq("company_id",currentProfile.company_id).gte("work_date",ym+"-01").lte("work_date",ym+"-"+String(days).padStart(2,"0")).in("profile_id",profileIds).order("work_date",{ascending:false});
     if(!jq.error)journalRows=jq.data||[];
   }
 }
 const journalByKey=new Map();
 journalRows.forEach(x=>{const k=x.profile_id+"|"+x.work_date;if(!journalByKey.has(k)||(!journalByKey.get(k).check_in_at&&x.check_in_at))journalByKey.set(k,x)});
 const madridNowParts=(()=>{const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date());return Object.fromEntries(p.filter(x=>x.type!=="literal").map(x=>[x.type,Number(x.value)]));})();
 const todayKey=String(madridNowParts.year).padStart(4,"0")+"-"+String(madridNowParts.month).padStart(2,"0")+"-"+String(madridNowParts.day).padStart(2,"0");
 const nowMinutes=madridNowParts.hour*60+madridNowParts.minute;
 const statusFor=(x,employee,date)=>{const type=x?.day_type||"work",journal=journalByKey.get(employee.profile_id+"|"+date);if(type==="off")return {cls:"off",label:"Folga"};if(type==="holiday")return {cls:"holiday",label:"Férias"};if(type==="sick")return {cls:"absent",label:"Ausente"};if(journal?.check_in_at)return {cls:"work",label:journal.check_out_at?"Finalizada":"Em serviço"};if(type==="work"&&x?.start_time){const p=String(x.start_time).slice(0,5).split(":").map(Number),mins=(p[0]||0)*60+(p[1]||0);if(date<todayKey)return {cls:"absent",label:"Sin registro"};if(date===todayKey&&nowMinutes>=mins+60)return {cls:"absent",label:"Sin entrada"};if(date===todayKey&&nowMinutes>=mins+10)return {cls:"late",label:"Atrasado"};return {cls:"work",label:"Programado"}}return {cls:"off",label:type}};
 window.__teamsMonthEmployees=employees;window.__teamsMonthSchedules=schedules;
 const supervisorCount=employees.filter(e=>e.profile_role==="supervisor").length,cleaningCount=employees.filter(e=>e.profile_role==="employee").length;
 let h='<div class="panel rpc-team-planner"><div class="rpc-team-top"><div><div class="rpc-team-eyebrow">ROMANO PROPERTY CARE · ORGANIZAÇÃO OPERACIONAL</div><h2>Planeamento de equipas</h2><p>Escalas mensais, horários e disponibilidade da equipa num só lugar.</p></div><div class="rpc-team-lead"><span class="rpc-team-lead-mark">♛</span><span><b>Rita Romano</b><small>Diretora Executiva · CEO</small></span></div></div>';
 h+='<div class="rpc-team-toolbar"><div class="rpc-team-month"><button class="btn" onclick="teamsMonth(-1)">‹</button><b>'+new Date(yy,mm-1,1).toLocaleDateString("es-ES",{month:"long",year:"numeric"})+'</b><button class="btn" onclick="teamsMonth(1)">›</button></div><div class="rpc-team-actions"><button class="btn gold" onclick="newTeamSchedule()">＋ Planificar jornada</button><button class="btn" onclick="openPage(\'journey\')">◷ Histórico de jornadas</button></div></div>';
 h+='<div class="rpc-team-kpis"><div><small>Funcionários na escala</small><b>'+employees.length+'</b></div><div><small>Supervisão</small><b>'+supervisorCount+'</b><em>Gabriel · 11:00–19:00</em></div><div><small>Equipa de limpeza</small><b>'+cleaningCount+'</b><em>11:00–15:00 · ajustável até 17:00</em></div><div><small>Jornadas planeadas</small><b>'+schedules.length+'</b></div></div><div class="rpc-team-legend"><span>● Programado / em serviço</span><span>● Folga</span><span>● Atraso</span><span>● Ausência</span></div>';
 if(!employees.length)h+='<div class="empty">No hay funcionarios activos para planificar.</div>';
 else h+='<div class="rpc-team-calendar"><div class="rpc-team-weekdays">'+["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"].map(d=>'<div>'+d+'</div>').join("")+'</div><div class="rpc-team-month-grid">'+Array.from({length:(new Date(yy,mm-1,1).getDay()+6)%7},()=>'<div class="rpc-team-empty"></div>').join("")+Array.from({length:days},(_,i)=>{const date=ym+"-"+String(i+1).padStart(2,"0"),items=employees.map(e=>({e,x:byKey.get(e.id+"|"+date)})).filter(z=>z.x),chips=items.slice(0,3).map(({e,x})=>'<span class="rpc-team-chip '+(x.day_type==="work"?"work":"off")+'"><b>'+esc((e.full_name||e.employee_code||"").split(" ")[0])+'</b><small>'+(x.day_type==="work"?esc(String(x.start_time||"").slice(0,5)+"–"+String(x.end_time||"").slice(0,5)):esc(x.day_type))+'</small></span>').join("");return '<button class="rpc-team-day '+(date===todayKey?"is-today":"")+'" onclick="openTeamDay(\''+date+'\')"><span class="rpc-team-date">'+String(i+1).padStart(2,"0")+'</span><span class="rpc-team-day-count">'+items.length+' / '+employees.length+' jornadas</span><span class="rpc-team-chips">'+chips+'</span>'+(items.length>3?'<small>+'+(items.length-3)+' más</small>':"")+'</button>'}).join("")+'</div></div>';
 h+='<p class="rpc-team-footnote">A manutenção fica fora desta escala geral e só surge quando existir um serviço de manutenção agendado no Calendário de Serviços.</p></div>'; $("content").innerHTML=h;
 if(window.__teamsStatusTimer)clearInterval(window.__teamsStatusTimer);
 window.__teamsStatusTimer=null;
}
function teamsMonth(delta){const d=new Date();const cur=new Date(d.getFullYear(),d.getMonth()+delta,1);location.hash="teams?month="+cur.toISOString().slice(0,7);openPage("teams")}
async function newTeamSchedule(employeeProfileId="",date=""){
 let employees;
 if(demoMode) employees=(DEMO_EMPLOYEES||[]).map(x=>({...x,profile_role:/supervisor/i.test(String(x.function_title||""))?"supervisor":/mantenimiento/i.test(String(x.function_title||""))?"maintenance_technician":"employee"}));
 else{
   const ep=await sb.from("employee_profiles").select("id,employee_code,full_name,function_title,active,profile_id").eq("company_id",currentProfile.company_id).eq("active",true).order("full_name");
   if(ep.error){toast(ep.error.message);return}
   const ids=(ep.data||[]).map(x=>x.profile_id).filter(Boolean);
   const pr=ids.length?await sb.from("profiles").select("id,role,active").in("id",ids).eq("active",true):{data:[]};
   const roleMap=new Map((pr.data||[]).map(x=>[x.id,x.role]));
   employees=(ep.data||[]).filter(x=>!x.profile_id||["employee","supervisor"].includes(roleMap.get(x.profile_id))).map(x=>({...x,profile_role:roleMap.get(x.profile_id)||(/supervisor/i.test(String(x.function_title||""))?"supervisor":"employee")}));
 }
 const chosen=employees.find(e=>e.id===employeeProfileId),isSupervisor=chosen?.profile_role==="supervisor"||/supervisor/i.test(String(chosen?.function_title||"")),defaultEnd=isSupervisor?"19:00":"15:00";
 openModal("Planificar jornada",'<form onsubmit="saveTeamSchedule(event)"><div class="two"><div class="field"><label>Funcionário</label><select id="tsEmployee" required onchange="setTeamScheduleDefaults()">'+employees.map(e=>'<option value="'+esc(e.id)+'" '+(e.id===employeeProfileId?"selected":"")+'>'+esc(e.full_name||e.employee_code)+' · '+esc(e.function_title||"")+'</option>').join("")+'</select></div><div class="field"><label>Data</label><input id="tsDate" type="date" value="'+esc(date||new Date().toISOString().slice(0,10))+'" required></div></div><div class="rpc-team-time-note">Horário sugerido automaticamente conforme a função; pode ser ajustado.</div><div class="two"><div class="field"><label>Entrada</label><input id="tsStart" type="time" value="11:00"></div><div class="field"><label>Saída</label><input id="tsEnd" type="time" value="'+defaultEnd+'"></div></div><div class="field"><label>Tipo de dia</label><select id="tsType"><option value="work">Trabajo</option><option value="off">Folga</option><option value="holiday">Férias</option><option value="sick">Ausência</option></select></div><div class="field"><label>Observações</label><textarea id="tsNotes" rows="3"></textarea></div><button class="primary">Guardar jornada</button></form>');
}
async function editTeamSchedule(id){
 let x;
 if(demoMode)x=(window.__DEMO_SCHEDULES||[]).find(a=>a.id===id);
 else{x=(await sb.from("employee_schedules").select("*").eq("id",id).maybeSingle()).data}
 if(!x){toast("Jornada no encontrada.");return}
 await newTeamSchedule(x.employee_profile_id,x.work_date);
 $("tsStart").value=(x.start_time||"").slice(0,5);$("tsEnd").value=(x.end_time||"").slice(0,5);$("tsType").value=x.day_type||"work";$("tsNotes").value=x.notes||"";
}
async function saveTeamSchedule(e){
 e.preventDefault();
 const employee_profile_id=$("tsEmployee").value,work_date=$("tsDate").value,day_type=$("tsType").value,start_time=$("tsStart").value||null,end_time=$("tsEnd").value||null,notes=$("tsNotes").value.trim()||null;
 if(!employee_profile_id||!work_date){toast("Funcionario y fecha son obligatorios.");return}
 if(day_type==="work"&&(!start_time||!end_time)){toast("Para un día de trabajo indique entrada y salida.");return}
 if(demoMode){window.__DEMO_SCHEDULES=window.__DEMO_SCHEDULES||[];window.__DEMO_SCHEDULES=window.__DEMO_SCHEDULES.filter(x=>!(x.employee_profile_id===employee_profile_id&&x.work_date===work_date));window.__DEMO_SCHEDULES.push({id:"demo-ts-"+Date.now(),employee_profile_id,work_date,day_type,start_time,end_time,notes});closeModal();toast("Jornada guardada");return teams()}
 const existing=await sb.from("employee_schedules").select("id").eq("company_id",currentProfile.company_id).eq("employee_profile_id",employee_profile_id).eq("work_date",work_date).maybeSingle();
 const payload={company_id:currentProfile.company_id,employee_profile_id,work_date,day_type,start_time:day_type==="work"?start_time:null,end_time:day_type==="work"?end_time:null,notes,created_by:currentUser.id};
 const q=existing.data?.id?await sb.from("employee_schedules").update(payload).eq("id",existing.data.id):await sb.from("employee_schedules").insert(payload);
 if(q.error){toast("No se pudo guardar la jornada: "+q.error.message);return}
 closeModal();toast("Jornada guardada correctamente");await teams();
}
function setTeamScheduleDefaults(){const e=(window.__teamsMonthEmployees||[]).find(x=>x.id===$("tsEmployee")?.value),sup=e?.profile_role==="supervisor"||/supervisor/i.test(String(e?.function_title||""));if($("tsStart"))$("tsStart").value="11:00";if($("tsEnd"))$("tsEnd").value=sup?"19:00":"15:00"}
function openTeamDay(date){const employees=window.__teamsMonthEmployees||[],schedules=window.__teamsMonthSchedules||[],title=new Date(date+"T12:00:00").toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long",year:"numeric"});const rows=employees.map(e=>{const x=schedules.find(v=>v.employee_profile_id===e.id&&v.work_date===date);if(!x)return '<div class="rpc-team-detail-row"><span><b>'+esc(e.full_name||e.employee_code)+'</b><small>'+esc(e.function_title||"Equipa")+' · Sem escala</small></span><button class="btn" onclick="closeModal();newTeamSchedule(\''+e.id+'\',\''+date+'\')">＋ Planificar</button></div>';const hrs=x.day_type==="work"?String(x.start_time||"").slice(0,5)+"–"+String(x.end_time||"").slice(0,5):x.day_type;return '<div class="rpc-team-detail-row"><span><b>'+esc(e.full_name||e.employee_code)+'</b><small>'+esc(e.function_title||"Equipa")+' · '+esc(hrs)+'</small></span><button class="btn" onclick="closeModal();editTeamSchedule(\''+x.id+'\')">Editar</button></div>'}).join("");openModal(title,'<div class="rpc-team-day-detail">'+rows+'</div>')}

async function renderTeamsPremium(){return teams()}
async function renderTeamsPremium(){return teams()}
async function renderStockPremium(){return romanoStockManager()}
async function renderLinenPremium(){return romanoCatalogManager("linen")}
async function renderLaundryPremium(){return romanoCatalogManager("laundry")}
async function renderAmenitiesPremium(){return romanoCatalogManager("amenities")}
async function renderRecurringPremium(){return romanoRecurringManager()}
async function renderQuotesPremium(){return quotes()}
async function renderFinancePremium(){return renderFinance()}

async function financeClientsOptions(selected=""){
 if(demoMode){
  return (DEMO_CLIENTS||[]).map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?'selected':'')+'>'+esc(c.name||"Cliente")+'</option>').join("");
 }
 const r=await sb.from("clients").select("id,name,client_code").order("name");
 if(r.error)throw r.error;
 return (r.data||[]).map(c=>'<option value="'+esc(c.id)+'" '+(c.id===selected?'selected':'')+'>'+esc(c.name||"Cliente")+' · '+esc(c.client_code||"")+'</option>').join("");
}
async function financeInvoiceOptions(selected="",clientId=""){
 if(demoMode){
  return (DEMO_INVOICES||[]).filter(x=>!clientId||!x.client_id||x.client_id===clientId).map(x=>'<option value="'+esc(x.id)+'" '+(x.id===selected?'selected':'')+'>'+esc(x.number||x.id)+' · '+Number(x.total||0).toFixed(2)+' €</option>').join("");
 }
 let q=sb.from("invoices").select("id,number,total,status,client_id").order("created_at",{ascending:false}).limit(100);
 if(clientId)q=q.eq("client_id",clientId);
 const r=await q;
 if(r.error)throw r.error;
 return (r.data||[]).map(x=>'<option value="'+esc(x.id)+'" '+(x.id===selected?'selected':'')+'>'+esc(x.number||x.id)+' · '+Number(x.total||0).toFixed(2)+' € · '+esc(x.status||"")+'</option>').join("");
}
function paymentModalHtml(x={}){
 return '<form onsubmit="savePaymentForm(event,'+(x.id?JSON.stringify(x.id):'null')+')">'+
 '<div class="two"><div class="field"><label>Cliente</label><select id="payClient" onchange="loadPaymentInvoices()"><option value="">— Seleccionar —</option>'+x.clientOptions+'</select></div>'+
 '<div class="field"><label>Factura</label><select id="payInvoice"><option value="">— Sin factura vinculada —</option>'+String(x.invoiceOptions||"")+'</select></div></div>'+
 '<div class="two"><div class="field"><label>Valor (€)</label><input id="payAmount" type="number" min="0" step="0.01" value="'+esc(x.amount??"")+'" required></div>'+
 '<div class="field"><label>Método</label><select id="payMethod"><option value="Transferencia" '+(x.method==="Transferencia"?"selected":"")+'>Transferencia</option><option value="Tarjeta" '+(x.method==="Tarjeta"?"selected":"")+'>Tarjeta</option><option value="Efectivo" '+(x.method==="Efectivo"?"selected":"")+'>Efectivo</option><option value="Otro" '+(x.method==="Otro"?"selected":"")+'>Otro</option></select></div></div>'+
 '<div class="two"><div class="field"><label>Fecha</label><input id="payDate" type="datetime-local" value="'+esc(x.paid_at?new Date(x.paid_at).toISOString().slice(0,16):new Date().toISOString().slice(0,16))+'" required></div>'+
 '<div class="field"><label>Referencia</label><input id="payReference" value="'+esc(x.reference||"")+'"></div></div>'+
 '<div class="field"><label>Observaciones</label><textarea id="payNotes" rows="3">'+esc(x.notes||"")+'</textarea></div>'+
 '<div class="field"><label>Documento del recibo</label><input id="payDocument" type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"></div>'+
 '<div class="actions"><button class="btn gold" type="submit">Guardar recibo</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>';
}
async function loadPaymentInvoices(){
 const clientId=$("payClient")?.value||"";
 const select=$("payInvoice");
 if(!select)return;
 try{
  const selected=select.value||"";
  select.innerHTML='<option value="">— Sin factura vinculada —</option>'+await financeInvoiceOptions(selected,clientId);
 }catch(e){toast(e.message)}
}
async function newPayment(){
 if(!canManage()){toast("Solo Admin/Supervisor puede crear recibos.");return}
 try{
  const opts=await financeClientsOptions("");
  const invoiceOptions=await financeInvoiceOptions("");
  openModal("Nuevo recibo / comprobante",paymentModalHtml({clientOptions:opts,invoiceOptions}));
 }catch(e){toast(e.message)}
}
async function attachPaymentDocument(paymentId){
 const file=$("payDocument")?.files?.[0];
 if(!file)return null;
 if(file.size>15*1024*1024){toast("El documento no puede superar 15 MB.");return false}
 const safe=(file.name||"recibo").replace(/[^a-zA-Z0-9._-]+/g,"_");
 const path=currentProfile.company_id+"/"+paymentId+"/"+crypto.randomUUID()+"-"+safe;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(up.error){toast("No se pudo subir el documento: "+up.error.message);return false}
 const ins=await sb.from("documents").insert({company_id:currentProfile.company_id,payment_id:paymentId,title:"Comprobante de pago · "+file.name,document_type:"recibo",storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size,uploaded_by:currentUser.id});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast("No se pudo registrar el documento: "+ins.error.message);return false}
 return true;
}
async function savePaymentForm(e,id){
 e.preventDefault();
 const dateValue=$("payDate").value;
 const paidAt=dateValue?new Date(dateValue).toISOString():new Date().toISOString();
 const data={client_id:$("payClient").value||null,invoice_id:$("payInvoice").value||null,amount:Number($("payAmount").value),method:$("payMethod").value,reference:$("payReference").value.trim()||null,paid_at:paidAt,notes:$("payNotes").value.trim()||null};
 if(data.invoice_id&&!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(data.invoice_id)){toast("Seleccione una factura válida da lista.");return}
 if(!Number.isFinite(data.amount)||data.amount<0){toast("Valor inválido");return}
 if(demoMode){
  let payment;
  if(id){const x=DEMO_PAYMENTS.find(v=>v.id===id);if(x){Object.assign(x,data);payment=x}}else{payment={id:"demo-pay-"+Date.now(),...data};DEMO_PAYMENTS.unshift(payment)}
  closeModal();await renderReceiptsPremium();toast("Recibo guardado");return;
 }
 let q=id?await sb.from("payments").update(data).eq("id",id).select("id").single():await sb.from("payments").insert({...data,company_id:currentProfile.company_id,created_by:currentUser.id}).select("id").single();
 if(q.error){toast(q.error.message);return}
 const paymentId=q.data?.id||id;
 const file=$("payDocument")?.files?.[0];
 if(file){const ok=await attachPaymentDocument(paymentId);if(!ok)return}
 closeModal();await renderReceiptsPremium();toast(file?"Recibo y documento guardados":"Recibo guardado");
}
async function editPayment(id){
 if(!canManage()){await viewPayment(id);return}
 try{
  if(demoMode){const x=DEMO_PAYMENTS.find(v=>v.id===id);if(!x)return;openModal("Editar recibo / comprobante",paymentModalHtml({...x,clientOptions:await financeClientsOptions(x.client_id||""),invoiceOptions:await financeInvoiceOptions(x.invoice_id||"",x.client_id||"")}));return}
  const q=await sb.from("payments").select("*").eq("id",id).single();if(q.error)throw q.error;
  openModal("Editar recibo / comprobante",paymentModalHtml({...q.data,clientOptions:await financeClientsOptions(q.data.client_id||""),invoiceOptions:await financeInvoiceOptions(q.data.invoice_id||"",q.data.client_id||"")}));
 }catch(e){toast(e.message)}
}
async function viewPayment(id){
 try{
  const key=String(id);
  const q=demoMode?{data:(DEMO_PAYMENTS||[]).find(v=>String(v.id)===key),error:null}:await sb.from("payments").select("*").eq("id",key).maybeSingle();
  if(q.error)throw q.error;
  const x=q.data;
  if(!x){toast("Recibo no encontrado ou sem permissão para visulizá-lo.");return}
  let docHtml="";
  if(!demoMode){
   const d=await sb.from("documents").select("id,file_name,storage_path,created_at").eq("payment_id",key).order("created_at",{ascending:false});
   if(d.error)throw d.error;
   if(d.data?.length)docHtml='<div style="margin-top:12px"><b>Documentos anexos</b>'+d.data.map(x=>'<div class="line-item"><span>'+esc(x.file_name)+'</span><button class="btn" type="button" data-payment-path="'+esc(x.storage_path)+'" onclick="openPaymentDocument(this.dataset.paymentPath)">Abrir</button></div>').join("")+'</div>';
  }
  openModal("Ficha del recibo",'<div class="panel"><div class="two"><div><b>Cliente</b><div>'+esc(x.client_id||"—")+'</div></div><div><b>Factura</b><div>'+esc(x.invoice_id||"—")+'</div></div><div><b>Valor</b><div><strong>'+Number(x.amount||0).toFixed(2)+' €</strong></div></div><div><b>Método</b><div>'+esc(x.method||"—")+'</div></div><div><b>Fecha</b><div>'+esc(x.paid_at?new Date(x.paid_at).toLocaleString("es-ES"):"—")+'</div></div></div><div style="margin-top:12px"><b>Referencia</b><div>'+esc(x.reference||"—")+'</div></div><div style="margin-top:12px"><b>Observaciones</b><div>'+esc(x.notes||"—")+'</div></div>'+docHtml+'</div>'+(canManage()?'<div class="actions"><button class="btn gold" type="button" data-payment-id="'+esc(key)+'" onclick="editPayment(this.dataset.paymentId)">Editar</button><button class="btn" type="button" data-payment-id="'+esc(key)+'" onclick="sendFinancialPdfEmail(&quot;receipt&quot;,this.dataset.paymentId)">✉ Enviar PDF</button><button class="btn" type="button" onclick="closeModal()">Cerrar</button></div>':'<div class="actions"><button class="btn" type="button" data-payment-id="'+esc(key)+'" onclick="sendFinancialPdfEmail(&quot;receipt&quot;,this.dataset.paymentId)">✉ Enviar PDF</button><button class="btn" type="button" onclick="closeModal()">Cerrar</button></div>'));
 }catch(e){toast("No se pudo abrir el recibo: "+(e?.message||e))}
}
async function openPaymentDocument(path){
 const u=await sb.storage.from("company-documents").createSignedUrl(path,900);
 if(u.error){toast(u.error.message);return}
 window.open(u.data.signedUrl,"_blank","noopener");
}
async function renderReceiptsPremium(){
 let rows=[];
 if(demoMode) rows=DEMO_PAYMENTS||[];
 else {
  const r=await sb.from("payments").select("id,invoice_id,client_id,amount,method,reference,paid_at,notes,created_at").order("paid_at",{ascending:false}).limit(100);
  if(r.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error.message)+'</div></div>';return}
  rows=r.data||[];
 }
 const canWrite=canManage();
 const createBtn=canWrite?'<button class="btn gold" type="button" onclick="newPayment()">+ Nuevo recibo</button>':'';
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Recibos / Comprobantes</h3><div class="muted">Cada recibo es un registro de pago independiente de la factura. Deslize para a esquerda para apagar.</div></div><div class="actions">'+createBtn+'<span class="pill">'+rows.length+' recibo(s)</span></div></div>'+(rows.length?'<div class="receipt-swipe-list">'+rows.map(x=>{
  const id=String(x.id||"");
  const del=canWrite&&!demoMode?'<button class="receipt-swipe-delete" type="button" data-payment-id="'+esc(id)+'" onclick="deleteReceiptBySwipe(this.dataset.paymentId)">Apagar</button>':"";
  return '<div class="receipt-swipe-row" style="position:relative;overflow:hidden;border-bottom:1px solid var(--line,#e9dfd1);border-radius:10px">'+del+'<div class="receipt-swipe-card" style="position:relative;z-index:1;background:var(--panel,#fffdf9);transition:transform .2s ease;touch-action:pan-y;padding:12px 4px"><div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"><div><small class="muted">Conta / fatura</small><div>'+esc(x.invoice_id||"—")+'</div></div><div><small class="muted">Valor</small><strong>'+Number(x.amount||0).toFixed(2)+' €</strong></div><div><small class="muted">Método</small><div>'+esc(x.method||"—")+'</div></div><div><small class="muted">Data</small><div>'+esc(x.paid_at?new Date(x.paid_at).toLocaleDateString("es-ES"):"—")+'</div></div><div><small class="muted">Referência</small><div>'+esc(x.reference||"—")+'</div></div></div><div class="actions" style="margin-top:10px"><button class="btn" type="button" data-payment-id="'+esc(id)+'" onclick="viewPayment(this.dataset.paymentId)">Ver</button>'+(canWrite?'<button class="btn" type="button" data-payment-id="'+esc(id)+'" onclick="editPayment(this.dataset.paymentId)">Editar</button> <button class="btn" type="button" data-payment-id="'+esc(id)+'" onclick="sendFinancialPdfEmail(\'receipt\',this.dataset.paymentId)">✉ PDF</button>':"")+'</div></div></div>';
 }).join("")+'</div>':'<div class="empty">No hay recibos / comprobantes registrados.</div>')+'</div>';
 $("content").querySelectorAll(".receipt-swipe-row").forEach(row=>{
  const card=row.querySelector(".receipt-swipe-card");let sx=0,sy=0;
  card.addEventListener("touchstart",ev=>{const t=ev.touches&&ev.touches[0];if(t){sx=t.clientX;sy=t.clientY}},{passive:true});
  card.addEventListener("touchend",ev=>{const t=ev.changedTouches&&ev.changedTouches[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.2){if(dx<0&&row.querySelector(".receipt-swipe-delete")){card.style.transform="translateX(-92px)"}else if(dx>0){card.style.transform="translateX(0)"}}},{passive:true});
  let mx=0,down=false;card.addEventListener("mousedown",ev=>{mx=ev.clientX;down=true});card.addEventListener("mouseup",ev=>{if(!down)return;down=false;const dx=ev.clientX-mx;if(Math.abs(dx)>45){if(dx<0&&row.querySelector(".receipt-swipe-delete"))card.style.transform="translateX(-92px)";else if(dx>0)card.style.transform="translateX(0)"}});
 });
}
async function deleteReceiptBySwipe(id){
 if(!canManage()||demoMode){toast("Só Administração pode apagar recibos reais.");return}
 if(!confirm("Apagar definitivamente este recibo/comprovativo? Esta ação não pode ser desfeita."))return;
 const q=await sb.from("payments").delete().eq("id",id).eq("company_id",currentProfile.company_id).select("id");
 if(q.error){toast("Não foi possível apagar o recibo: "+q.error.message);return}
 if(!q.data?.length){toast("O recibo não foi apagado: não foi encontrado ou não tem permissão. Verifique as permissões de Administração.");return}
 toast("Recibo apagado.");await renderReceiptsPremium();
}

function invoiceModalHtml(x={}){
 const subtotal=Number(x.subtotal||0),rate=Number(x.tax_rate??21),tax=Number((subtotal*rate/100).toFixed(2)),total=Number((subtotal+tax).toFixed(2));
 return '<form onsubmit="saveInvoiceForm(event,'+(x.id?JSON.stringify(x.id):'null')+')"><div class="two"><div class="field"><label>Cliente</label><select id="invClient"><option value="">— Seleccionar —</option>'+x.clientOptions+'</select></div><div class="field"><label>Nº factura</label><input id="invNumber" value="'+esc(x.number||"")+'" placeholder="Se genera automáticamente" '+(x.id?'':'readonly')+'></div></div><div class="two"><div class="field"><label>Estado</label><select id="invStatus"><option value="draft" '+(x.status==="draft"?"selected":"")+'>Borrador</option><option value="sent" '+(x.status==="sent"?"selected":"")+'>Enviada</option><option value="paid" '+(x.status==="paid"?"selected":"")+'>Pagada</option><option value="overdue" '+(x.status==="overdue"?"selected":"")+'>Vencida</option></select></div><div class="field"><label>Vencimiento</label><input id="invDue" type="date" value="'+esc(x.due_at?new Date(x.due_at).toISOString().slice(0,10):"")+'"></div></div><div class="two"><div class="field"><label>Base (€)</label><input id="invSubtotal" type="number" min="0" step="0.01" value="'+esc(subtotal)+'" required></div><div class="field"><label>IVA (%)</label><input id="invRate" type="number" min="0" step="0.01" value="'+esc(rate)+'" required></div></div><div class="notice">IVA: <strong>'+tax.toFixed(2)+' €</strong> · Total: <strong>'+total.toFixed(2)+' €</strong></div><div class="actions"><button class="btn gold" type="submit">Guardar factura</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>';
}
function nextInvoiceNumber(){
 const y=new Date().getFullYear();
 return "RPC-"+y+"-"+String(Date.now()).slice(-6);
}
async function newInvoice(){
 if(!canManage()){toast("Solo Admin/Supervisor puede crear facturas.");return}
 try{const opts=await financeClientsOptions("");openModal("Nueva factura",invoiceModalHtml({clientOptions:opts}));}catch(e){toast(e.message)}
}
async function saveInvoiceForm(e,id){
 e.preventDefault();
 const subtotal=Number($("invSubtotal").value),tax_rate=Number($("invRate").value),tax_amount=Number((subtotal*tax_rate/100).toFixed(2)),total=Number((subtotal+tax_amount).toFixed(2));
 const data={client_id:$("invClient").value||null,number:$("invNumber").value.trim()||nextInvoiceNumber(),status:$("invStatus").value,subtotal,tax_rate,tax_amount,total,due_at:$("invDue").value?new Date($("invDue").value+"T23:59:59").toISOString():null};
 if(!Number.isFinite(subtotal)||subtotal<0||!Number.isFinite(tax_rate)||tax_rate<0){toast("Valores inválidos");return}
 if(demoMode){
  if(id){const x=DEMO_INVOICES.find(v=>v.id===id);if(x)Object.assign(x,data)}else DEMO_INVOICES.unshift({id:"demo-inv-"+Date.now(),created_at:new Date().toISOString(),paid_at:null,...data});
  closeModal();await renderInvoicesPremium();toast("Factura guardada");return;
 }
 let q;
 if(id){
  q=await sb.from("invoices").update(data).eq("id",id).eq("company_id",currentProfile.company_id).select("id");
 }else{
  q=await sb.from("invoices").insert({...data,company_id:currentProfile.company_id}).select("id");
 }
 if(q.error){toast("No se pudo guardar la factura: "+q.error.message);return}
 if(!q.data?.length){toast("La factura no fue guardada. No se encontró el registro.");return}
 const saved=await sb.from("invoices").select("id,number,client_id,service_id,status,subtotal,tax_rate,tax_amount,total,due_at,paid_at,created_at").eq("id",q.data[0].id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(saved.error||!saved.data){toast("La factura fue modificada pero no pudo confirmarse: "+(saved.error?.message||"sin datos"));return}
 __invoiceCache[String(saved.data.id)]=saved.data;
 await renderInvoicesPremium();
 closeModal();
 toast(id?"Factura actualizada correctamente":"Factura creada correctamente");
}
const __invoiceCache = window.__invoiceCache || (window.__invoiceCache={});
async function editInvoice(id){
 if(!canManage()){await viewInvoice(id);return}
 try{
  const key=String(id);
  let x=__invoiceCache[key]||null;
  if(!x&&!demoMode){
   const q=await sb.from("invoices").select("*").eq("id",id).maybeSingle();
   if(q.error)throw q.error;
   x=q.data;
  }
  if(!x){toast("Factura no encontrada.");return}
  const opts=await financeClientsOptions(x.client_id||"");
  openModal("Editar factura",invoiceModalHtml({...x,clientOptions:opts}));
 }catch(e){toast("No se pudo editar la factura: "+(e?.message||e))}
}
async function viewInvoice(id){
 try{
  const key=String(id);
  let x=__invoiceCache[key]||null;
  if(!x&&!demoMode){
   const q=await sb.from("invoices").select("id,company_id,client_id,service_id,number,status,subtotal,tax_rate,tax_amount,total,due_at,paid_at,created_at").eq("id",id).maybeSingle();
   if(q.error)throw q.error;
   x=q.data;
  }
  if(!x){toast("Factura no encontrada.");return}
  const body='<div class="panel"><div class="two">'+
   '<div><b>Nº</b><div>'+esc(x.number||"—")+'</div></div>'+
   '<div><b>Estado</b><div>'+esc(x.status||"—")+'</div></div>'+
   '<div><b>Cliente</b><div>'+esc(x.client_id||"—")+'</div></div>'+
   '<div><b>Base</b><div>'+Number(x.subtotal||0).toFixed(2)+' €</div></div>'+
   '<div><b>IVA</b><div>'+Number(x.tax_amount||0).toFixed(2)+' €</div></div>'+
   '<div><b>Total</b><div><strong>'+Number(x.total||0).toFixed(2)+' €</strong></div></div>'+
   '<div><b>Vencimiento</b><div>'+esc(x.due_at?new Date(x.due_at).toLocaleDateString("es-ES"):"—")+'</div></div>'+
   '<div><b>Pago</b><div>'+esc(x.paid_at?new Date(x.paid_at).toLocaleDateString("es-ES"):"Pendiente")+'</div></div>'+
   '</div></div>'+
   '<div class="actions">'+(canManage()?'<button class="btn gold" type="button" data-invoice-id="'+esc(key)+'" onclick="editInvoice(this.dataset.invoiceId)">Editar</button>':'')+
   '<button class="btn" type="button" onclick="closeModal()">Cerrar</button></div>';
  openModal("Ficha de factura",body);
 }catch(e){toast("No se pudo abrir la factura: "+(e?.message||e))}
}
async function deleteInvoiceRecord(id){
 if(!canManage()){toast("Só Administração pode apagar faturas.");return}
 if(demoMode){
  const idx=DEMO_INVOICES.findIndex(v=>String(v.id)===String(id));
  if(idx<0){toast("Fatura não encontrada.");return}
  if(!confirm("Apagar esta fatura de demonstração?"))return;
  DEMO_INVOICES.splice(idx,1);delete __invoiceCache[String(id)];toast("Fatura apagada.");await renderInvoicesPremium();return;
 }
 if(!confirm("Apagar definitivamente esta fatura? Esta ação não pode ser desfeita. Se tiver pagamentos associados, será necessário resolver esses pagamentos primeiro."))return;
 try{
  const payments=await sb.from("payments").select("id").eq("invoice_id",id).eq("company_id",currentProfile.company_id).limit(1);
  if(payments.error){toast("Não foi possível verificar os pagamentos associados: "+payments.error.message);return}
  if(payments.data?.length){toast("Esta fatura tem recibos/pagamentos associados. Apague ou desvincule primeiro os recibos para manter a contabilidade correta.");return}
  const linkedService=await sb.from("services").select("id").eq("invoice_id",id).eq("company_id",currentProfile.company_id).limit(1);
  if(linkedService.error && !/column .*invoice_id.* does not exist/i.test(linkedService.error.message||"")){toast("Não foi possível verificar o serviço associado: "+linkedService.error.message);return}
  if(linkedService.data?.length){toast("Esta fatura está associada a um serviço. Desvincule-a do serviço antes de apagar.");return}
  const q=await sb.from("invoices").delete().eq("id",id).eq("company_id",currentProfile.company_id).select("id");
  if(q.error){toast("Não foi possível apagar a fatura: "+q.error.message);return}
  if(!q.data?.length){toast("A fatura não foi apagada: não foi encontrada ou não tem permissão. Verifique as permissões de Administração.");return}
  delete __invoiceCache[String(id)];
  toast("Fatura apagada.");await renderInvoicesPremium();
 }catch(e){toast("Erro ao apagar a fatura: "+(e?.message||e))}
}
function pdfSafe(v){return String(v??"").normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").replace(/€/g,"EUR").replace(/[^\x20-\x7E]/g,"");}
function pdfEsc(v){return pdfSafe(v).replace(/([\\()])/g,"\\$1");}
async function buildRomanoPdf(title,number,client,rows,totalLabel,total){
 const canvas=document.createElement("canvas");
 canvas.width=1240; canvas.height=1754;
 const ctx=canvas.getContext("2d");
 ctx.fillStyle="#ffffff"; ctx.fillRect(0,0,canvas.width,canvas.height);
 const logo=new Image();
 logo.src="/assets/romano-logo.svg";
 await new Promise((resolve,reject)=>{
   logo.onload=resolve;
   logo.onerror=()=>reject(new Error("No se pudo cargar el logo de ROMANO PROPERTY CARE"));
 });
 ctx.drawImage(logo,70,55,245,245);
 ctx.fillStyle="#211f1b"; ctx.font="bold 42px Arial"; ctx.fillText("ROMANO PROPERTY CARE",350,120);
 ctx.font="16px Arial"; ctx.fillText("LIMPIEZA PREMIUM · MANTENIMIENTO · PROPERTY CARE",350,150);
 ctx.font="18px Arial"; ctx.fillText("Tel. +34 607250245",350,185); ctx.fillText("romanogestao@gmail.com",350,215);
 ctx.fillStyle="#b8860b"; ctx.fillRect(70,320,1100,3);
 ctx.fillStyle="#211f1b"; ctx.font="bold 50px Arial"; ctx.fillText(String(title||"DOCUMENTO"),70,405);
 ctx.font="bold 20px Arial"; ctx.fillText("Nº "+String(number||"—"),70,445);
 ctx.font="bold 22px Arial"; ctx.fillText("Cliente: "+String(client?.name||"—"),70,490);
 ctx.font="18px Arial"; ctx.fillText("E-mail: "+String(client?.email||"—"),70,522);
 ctx.fillStyle="#fbf8f1"; ctx.fillRect(70,570,1100,60);
 ctx.fillStyle="#211f1b"; ctx.font="bold 18px Arial"; ctx.fillText("DESCRIPCIÓN",95,607); ctx.textAlign="right"; ctx.fillText("IMPORTE",1145,607); ctx.textAlign="left";
 let y=675;
 (rows||[]).forEach(r=>{ctx.fillStyle="#211f1b";ctx.font="18px Arial";ctx.fillText(String(r.label||"—"),95,y);ctx.font="bold 18px Arial";ctx.textAlign="right";ctx.fillText(String(r.value||"—"),1145,y);ctx.textAlign="left";ctx.strokeStyle="#ddd5c7";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(70,y+24);ctx.lineTo(1170,y+24);ctx.stroke();y+=62;});
 y+=48;
 ctx.fillStyle="#211f1b";ctx.font="bold 24px Arial";ctx.textAlign="right";ctx.fillText(String(totalLabel||"TOTAL"),965,y);
 ctx.fillStyle="#b8860b";ctx.font="bold 36px Arial";ctx.textAlign="left";ctx.fillText(Number(total||0).toFixed(2)+" EUR",985,y);
 ctx.textAlign="left";
 ctx.fillStyle="#211f1b";ctx.font="bold 20px Arial";ctx.fillText("ROMANO PROPERTY CARE",70,1570);ctx.font="18px Arial";ctx.fillText("Gracias por confiar en nosotros.",70,1605);
 const data=canvas.toDataURL("image/jpeg",0.94).split(",")[1],bin=atob(data),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
 const w=1240,h=1754,NL=String.fromCharCode(10),content="q"+NL+"595 0 0 842 0 0 cm"+NL+"/Im1 Do"+NL+"Q"+NL;
 const objs=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im1 5 0 R >> >> /Contents 6 0 R >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /XObject /Subtype /Image /Width "+w+" /Height "+h+" /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length "+img.length+" >>"+NL+"stream"+NL,"<< /Length "+content.length+" >>"+NL+"stream"+NL+content+"endstream"];
 const chunks=[];let totalLen=0,offsets=[0];const enc=new TextEncoder();const push=x=>{const b=typeof x==="string"?enc.encode(x):x;chunks.push(b);totalLen+=b.length};push("%PDF-1.4"+NL);
 for(let i=0;i<objs.length;i++){offsets[i+1]=totalLen;push((i+1)+" 0 obj"+NL+objs[i]);if(i===4){push("");push(img);push(NL+"endstream"+NL+"endobj"+NL)}else if(i===5)push("endobj"+NL);else push(NL+"endobj"+NL);}
 const xref=totalLen;push("xref"+NL+"0 "+(objs.length+1)+NL+"0000000000 65535 f "+NL);for(let i=1;i<=objs.length;i++)push(String(offsets[i]).padStart(10,"0")+" 00000 n "+NL);push("trailer"+NL+"<< /Size "+(objs.length+1)+" /Root 1 0 R >>"+NL+"startxref"+NL+xref+NL+"%%EOF");
 const out=new Uint8Array(totalLen);let at=0;for(const b of chunks){out.set(b,at);at+=b.length}return new Blob([out],{type:"application/pdf"});
}
async function sendFinancialPdfEmail(kind,id){
 try{
  let x=null;
  if(kind==="invoice") x=__invoiceCache[String(id)]||null;
  if(!x){const table=kind==="invoice"?"invoices":"payments";const q=await sb.from(table).select("*").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(q.error)throw q.error;x=q.data}
  if(!x){toast("Documento no encontrado.");return}
  const cq=await sb.from("clients").select("name,email").eq("id",x.client_id).eq("company_id",currentProfile.company_id).maybeSingle();
  if(cq.error)throw cq.error;
  const client=cq.data||{};
  if(!client.email){toast("El cliente no tiene un e-mail registrado.");return}
  let file,title,subject;
  if(kind==="invoice"){
   file=await buildRomanoPdf("FACTURA",x.number,client,[{label:"Base imponible",value:Number(x.subtotal||0).toFixed(2)+" EUR"},{label:"IVA",value:Number(x.tax_amount||0).toFixed(2)+" EUR"},{label:"Vencimiento",value:x.due_at?new Date(x.due_at).toLocaleDateString("es-ES"):"—"}],"TOTAL",x.total);
   title="Factura "+(x.number||"");
   subject="Factura "+(x.number||"")+" · ROMANO PROPERTY CARE";
  }else{
   file=await buildRomanoPdf("RECIBO / COMPROBANTE",x.id,client,[{label:"Factura",value:x.invoice_id||"—"},{label:"Metodo de pago",value:x.method||"—"},{label:"Fecha",value:x.paid_at?new Date(x.paid_at).toLocaleDateString("es-ES"):"—"},{label:"Referencia",value:x.reference||"—"}],"TOTAL RECIBIDO",x.amount);
   title="Recibo "+String(x.id).slice(0,8);
   subject="Recibo de pago · ROMANO PROPERTY CARE";
  }
  const fileName=(kind==="invoice"?"Factura":"Recibo")+"-"+String(x.number||x.id).replace(/[^a-zA-Z0-9_-]/g,"_")+".pdf";
  file=new File([file],fileName,{type:"application/pdf"});
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
    await navigator.share({title, text:"Documento PDF de ROMANO PROPERTY CARE para "+(client.name||"cliente"), files:[file]});
    toast("E-mail preparado para o cliente. Confirme o envio na aplicação de e-mail.");
  }else{
    const url=URL.createObjectURL(file);const a=document.createElement("a");a.href=url;a.download=fileName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
    window.location.href="mailto:"+encodeURIComponent(client.email)+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent("Adjunto el documento PDF de ROMANO PROPERTY CARE.");
    toast("E-mail aberto para o cliente. Anexe o PDF descarregado e carregue em Enviar.");
  }
 }catch(e){if(e?.name!=="AbortError")toast("No se pudo preparar el PDF: "+(e?.message||e))}
}
async function sendQuoteByEmail(quoteId){
 if(role()!=="admin")return;
 try{
  const qr=await sb.from("quotes").select("*").eq("id",quoteId).eq("company_id",currentProfile.company_id).single();
  if(qr.error)throw qr.error;
  const quote=qr.data;
  if(!quote.client_id){toast("Antes de enviar, edite o orçamento e selecione o cliente.");return}
  const [cr,pr]=await Promise.all([
   sb.from("clients").select("name,email").eq("id",quote.client_id).eq("company_id",currentProfile.company_id).single(),
   quote.property_id?sb.from("properties").select("name,code").eq("id",quote.property_id).eq("company_id",currentProfile.company_id).maybeSingle():Promise.resolve({data:null,error:null})
  ]);
  if(cr.error)throw cr.error;if(pr.error)throw pr.error;
  const client=cr.data,property=pr.data;
  if(!client?.email){toast("O cliente não tem e-mail registado na ficha. Atualize o e-mail do cliente e tente novamente.");return}
  const description=quote.service_description||quote.title||quote.notes||"Serviço";
  const rows=[
   {label:"Servicio / presupuesto",value:description},
   {label:"Apartamento",value:(property?.name||"—")+(property?.code?" · "+property.code:"")},
   {label:"Base imponible",value:Number(quote.subtotal||0).toFixed(2)+" EUR"},
   {label:"IVA ("+Number(quote.vat_rate||0)+"%)",value:Number(quote.tax_amount||0).toFixed(2)+" EUR"},
   {label:"Validez",value:quote.valid_until?new Date(quote.valid_until).toLocaleDateString("es-ES"):"—"}
  ];
  const pdf=await buildRomanoPdf("PRESUPUESTO",quote.number,client,rows,"TOTAL",quote.total);
  const fileName="Presupuesto-"+String(quote.number||quote.id).replace(/[^a-zA-Z0-9_-]/g,"_")+".pdf";
  const file=new File([pdf],fileName,{type:"application/pdf"});
  const subject="Presupuesto "+(quote.number||"")+" · ROMANO PROPERTY CARE";
  const body=["Estimado/a "+(client.name||"cliente")+",","","Adjuntamos el presupuesto correspondiente al servicio: "+description+(property?.name?" · Apartamento: "+property.name:"")+".","","Saludos,","ROMANO PROPERTY CARE"].join("\n");
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({title:subject,text:body,files:[file]});
   toast("Orçamento preparado. Confirme o envio na aplicação escolhida.");
  }else{
   const url=URL.createObjectURL(file);const a=document.createElement("a");a.href=url;a.download=fileName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
   window.location.href="mailto:"+encodeURIComponent(client.email)+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
   toast("E-mail aberto. Anexe o PDF do orçamento descarregado e carregue em Enviar.");
  }
 }catch(e){if(e?.name!=="AbortError")toast("Não foi possível preparar o orçamento: "+(e?.message||e))}
}
async function sendQuoteInvoiceByEmail(quoteId,invoiceId){
 if(role()!=="admin")return;
 try{
  const [qr,ir]=await Promise.all([
   sb.from("quotes").select("id,number,title,service_description,property_id,client_id,company_id").eq("id",quoteId).eq("company_id",currentProfile.company_id).single(),
   sb.from("invoices").select("*").eq("id",invoiceId).eq("company_id",currentProfile.company_id).single()
  ]);
  if(qr.error)throw qr.error;if(ir.error)throw ir.error;
  const quote=qr.data,invoice=ir.data;
  if(invoice.client_id!==quote.client_id){toast("A fatura não corresponde ao cliente deste orçamento.");return}
  const [cr,pr]=await Promise.all([
   sb.from("clients").select("name,email").eq("id",quote.client_id).eq("company_id",currentProfile.company_id).single(),
   quote.property_id?sb.from("properties").select("name,code").eq("id",quote.property_id).eq("company_id",currentProfile.company_id).maybeSingle():Promise.resolve({data:null,error:null})
  ]);
  if(cr.error)throw cr.error;if(pr.error)throw pr.error;
  const client=cr.data,property=pr.data;
  if(!client?.email){toast("O cliente não tem e-mail registado na ficha.");return}
  const description=quote.service_description||quote.title||"Serviço";
  const rows=[
   {label:"Servicio / presupuesto: "+description,value:""},
   {label:"Apartamento: "+(property?.name||"—")+(property?.code?" · "+property.code:""),value:""},
   {label:"Base imponible",value:Number(invoice.subtotal||0).toFixed(2)+" EUR"},
   {label:"IVA ("+Number(invoice.tax_rate||0)+"%)",value:Number(invoice.tax_amount||0).toFixed(2)+" EUR"},
   {label:"Vencimiento",value:invoice.due_at?new Date(invoice.due_at).toLocaleDateString("es-ES"):"—"}
  ];
  const pdf=await buildRomanoPdf("FACTURA",invoice.number,client,rows,"TOTAL",invoice.total);
  const fileName="Factura-"+String(invoice.number||invoice.id).replace(/[^a-zA-Z0-9_-]/g,"_")+".pdf";
  const file=new File([pdf],fileName,{type:"application/pdf"});
  const subject="Factura "+(invoice.number||"")+" · ROMANO PROPERTY CARE";
  const body=["Estimado/a "+(client.name||"cliente")+",","","Adjuntamos la factura correspondiente al servicio: "+description+(property?.name?" · Apartamento: "+property.name:"")+".","","Saludos,","ROMANO PROPERTY CARE"].join("\n");
  if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
   await navigator.share({title:subject,text:body,files:[file]});
   toast("Fatura preparada para partilhar. Confirme o envio na aplicação escolhida.");
  }else{
   const url=URL.createObjectURL(file);const a=document.createElement("a");a.href=url;a.download=fileName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
   window.location.href="mailto:"+encodeURIComponent(client.email)+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
   toast("E-mail do cliente aberto. Anexe a fatura PDF descarregada e carregue em Enviar.");
  }
 }catch(e){if(e?.name!=="AbortError")toast("Não foi possível preparar a fatura deste orçamento: "+(e?.message||e))}
}
async function sendInvoiceByEmail(id){return sendFinancialPdfEmail("invoice",id);}
async function openMonthlyInvoiceSummary(){
 const opts=await financeClientsOptions("");
 openModal("Resumen mensul por cliente",'<div class="two"><div class="field"><label>Cliente</label><select id="sumClient">'+opts+'</select></div><div class="field"><label>Mes</label><input id="sumMonth" type="month" value="'+new Date().toISOString().slice(0,7)+'"></div></div><div id="monthlyInvoiceSummary" class="panel" style="margin-top:12px"><div class="empty">Seleccione cliente y mes.</div></div><div class="actions" style="margin-top:12px"><button class="btn gold" type="button" onclick="loadMonthlyInvoiceSummary()">Ver resumen</button><button class="btn" type="button" onclick="printMonthlyInvoiceSummary()">🖨 PDF</button><button class="btn" type="button" onclick="emailMonthlyInvoiceSummary()">✉ E-mail</button><button class="btn" type="button" onclick="closeModal()">Cerrar</button></div>');
}
async function loadMonthlyInvoiceSummary(){
 const clientId=$("sumClient")?.value,month=$("sumMonth")?.value,box=$("monthlyInvoiceSummary");
 if(!clientId||!month||!box)return;
 const start=month+"-01T00:00:00",end=new Date(month+"-01T00:00:00");end.setMonth(end.getMonth()+1);
 const q=await sb.from("invoices").select("id,number,status,total,subtotal,tax_amount,created_at").eq("client_id",clientId).eq("company_id",currentProfile.company_id).gte("created_at",start).lt("created_at",end.toISOString()).order("created_at",{ascending:true});
 if(q.error){box.innerHTML='<div class="msg">'+esc(q.error.message)+'</div>';return}
 const rows=q.data||[],sub=rows.reduce((a,x)=>a+Number(x.subtotal||0),0),tax=rows.reduce((a,x)=>a+Number(x.tax_amount||0),0),total=rows.reduce((a,x)=>a+Number(x.total||0),0);
 const client=await sb.from("clients").select("name,email").eq("id",clientId).eq("company_id",currentProfile.company_id).maybeSingle();
 window.__monthlyInvoiceSummary={client:client.data,month,rows,sub,tax,total};
 box.innerHTML='<h3>'+esc(client.data?.name||"Cliente")+'</h3><div class="muted">Resumen '+esc(month)+'</div>'+(rows.length?'<table class="table"><thead><tr><th>Factura</th><th>Fecha</th><th>Estado</th><th>Total</th></tr></thead><tbody>'+rows.map(x=>'<tr><td>'+esc(x.number||"—")+'</td><td>'+new Date(x.created_at).toLocaleDateString("es-ES")+'</td><td>'+esc(x.status||"—")+'</td><td><strong>'+Number(x.total||0).toFixed(2)+' €</strong></td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay facturas este mes.</div>')+'<div class="notice"><strong>Base:</strong> '+sub.toFixed(2)+' € · <strong>IVA:</strong> '+tax.toFixed(2)+' € · <strong>Total:</strong> '+total.toFixed(2)+' €</div>';
}
function printMonthlyInvoiceSummary(){
 const s=window.__monthlyInvoiceSummary;if(!s){toast("Primero cargue el resumen.");return}
 const w=window.open("","_blank");if(!w){toast("El navegador bloqueó la ventana.");return}
 w.document.write('<html><head><title>Resumen mensul</title></head><body style="font-family:Arial;padding:30px"><h1>ROMANO PROPERTY CARE</h1><h2>Resumen mensul · '+esc(s.month)+'</h2><p><b>Cliente:</b> '+esc(s.client?.name||"")+'</p><table style="width:100%;border-collapse:collapse"><tr><th style="text-align:left">Factura</th><th>Fecha</th><th>Estado</th><th>Total</th></tr>'+s.rows.map(x=>'<tr><td>'+esc(x.number||"—")+'</td><td>'+new Date(x.created_at).toLocaleDateString("es-ES")+'</td><td>'+esc(x.status||"—")+'</td><td>'+Number(x.total||0).toFixed(2)+' €</td></tr>').join("")+'</table><h3>Total: '+s.total.toFixed(2)+' €</h3></body></html>');w.document.close();w.print();
}
function emailMonthlyInvoiceSummary(){
 const s=window.__monthlyInvoiceSummary;if(!s?.client?.email){toast("Cargue primero un cliente con e-mail.");return}
 const body="Resumen mensul "+s.month+"\n\n"+s.rows.map(x=>x.number+" · "+Number(x.total||0).toFixed(2)+" €").join("\n")+"\n\nBase: "+s.sub.toFixed(2)+" €\nIVA: "+s.tax.toFixed(2)+" €\nTotal: "+s.total.toFixed(2)+" €\n\nROMANO PROPERTY CARE";
 window.location.href="mailto:"+encodeURIComponent(s.client.email)+"?subject="+encodeURIComponent("Resumen mensul "+s.month+" · ROMANO PROPERTY CARE")+"&body="+encodeURIComponent(body);
}
async function renderInvoicesPremium(){
 let rows=[];
 let clientRows=[];
 if(demoMode){
  rows=DEMO_INVOICES||[];
  clientRows=DEMO_CLIENTS||[];
 }else{
  const [r,c]=await Promise.all([
   sb.from("invoices").select("id,number,client_id,service_id,status,subtotal,tax_rate,tax_amount,total,due_at,paid_at,created_at").eq("company_id",currentProfile.company_id).order("created_at",{ascending:false}).limit(1000),
   sb.from("clients").select("id,name").eq("company_id",currentProfile.company_id).order("name").limit(2000)
  ]);
  if(r.error||c.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(r.error?.message||c.error?.message)+'</div></div>';return}
  rows=r.data||[];clientRows=c.data||[];
 }
 Object.keys(__invoiceCache).forEach(k=>delete __invoiceCache[k]);
 rows.forEach(x=>{__invoiceCache[String(x.id)]=x});
 const clientsById=Object.fromEntries(clientRows.map(c=>[String(c.id),c.name]));
 const grouped={};
 rows.forEach(x=>{const key=x.client_id||"no-client";if(!grouped[key])grouped[key]=[];grouped[key].push(x)});
 const createBtn=canManage()?'<button class="btn gold" type="button" onclick="newInvoice()">+ Nueva factura</button><button class="btn" type="button" onclick="openMonthlyInvoiceSummary()">Resumen mensual</button>':'';
 const invoiceRow=x=>'<div class="line" style="align-items:flex-start;gap:12px"><div style="flex:1;min-width:0"><strong>'+esc(x.number||"—")+'</strong><br><span class="pill">'+esc(x.status||"—")+'</span><div class="muted" style="margin-top:5px">Creada: '+esc(romanoMadridLabel(x.created_at))+'</div><div class="muted">Vencimiento: '+esc(romanoMadridLabel(x.due_at))+'</div>'+(x.paid_at?'<div class="muted">Pagada: '+esc(romanoMadridLabel(x.paid_at))+'</div>':'')+'<div style="margin-top:6px">Base: '+Number(x.subtotal||0).toFixed(2)+' € · IVA: '+Number(x.tax_amount||0).toFixed(2)+' € · <strong>Total: '+Number(x.total||0).toFixed(2)+' €</strong></div></div><div class="actions"><button class="btn" type="button" data-invoice-id="'+esc(String(x.id))+'" onclick="viewInvoice(this.dataset.invoiceId)">Ver</button>'+(canManage()?' <button class="btn" type="button" data-invoice-id="'+esc(String(x.id))+'" onclick="editInvoice(this.dataset.invoiceId)">Editar</button> <button class="btn" type="button" data-invoice-id="'+esc(String(x.id))+'" onclick="sendInvoiceByEmail(this.dataset.invoiceId)">✉ E-mail</button> <button class="btn" style="color:#b42318" type="button" data-invoice-id="'+esc(String(x.id))+'" onclick="deleteInvoiceRecord(this.dataset.invoiceId)">🗑 Apagar</button>':'')+'</div></div>';
 const folders=Object.entries(grouped).sort((a,b)=>{
  const an=clientsById[a[0]]||"Cliente sem associação",bn=clientsById[b[0]]||"Cliente sem associação";
  return an.localeCompare(bn,"pt");
 }).map(([clientId,items])=>{
  const name=clientsById[clientId]||"Cliente sem associação";
  return '<details class="panel" style="margin-top:12px;padding:14px" '+(Object.keys(grouped).length===1?'open':'')+'><summary style="cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center"><span><strong>📁 '+esc(name)+'</strong><br><small class="muted">Pasta do cliente · '+items.length+' fatura(s)</small></span><span class="pill">'+items.length+'</span></summary><div style="margin-top:12px">'+items.map(invoiceRow).join("")+'</div></details>';
 }).join("");
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Faturas por cliente</h3><div class="muted">Cada cliente tem uma pasta com todas as suas faturas. As datas e horas são apresentadas no fuso horário de Madrid.</div></div><div class="actions">'+createBtn+'<span class="pill">'+rows.length+' fatura(s)</span></div></div><div class="field"><label>Pesquisar cliente ou número da fatura</label><input id="invoiceFolderSearch" placeholder="Nome do cliente ou número..." oninput="filterInvoiceFolders()" onkeydown="if(event.keyCode===13){event.preventDefault();filterInvoiceFolders()}"><div class="actions" style="margin-top:8px"><button class="btn gold" type="button" onclick="filterInvoiceFolders()">🔎 Pesquisar</button><button class="btn" type="button" onclick="clearInvoiceFolderSearch()">Limpar</button></div></div><div id="invoiceFolderList">'+(folders||'<div class="empty">Não há faturas registadas.</div>')+'</div></div>';
}
function clearInvoiceFolderSearch(){const input=$("invoiceFolderSearch");if(input)input.value="";filterInvoiceFolders()}
function filterInvoiceFolders(){
 const term=String($("invoiceFolderSearch")?.value||"").trim().toLocaleLowerCase("pt");
 document.querySelectorAll("#invoiceFolderList details").forEach(folder=>{folder.style.display=folder.innerText.toLocaleLowerCase("pt").includes(term)?"":"none"});
}
async function renderDocumentsPremium(){
 const isClient=role()==="client";
 if(demoMode){
   $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Documentos del cliente</h3><span class="muted">Área privada · DEMOSTRACIÓN</span></div><span class="pill">Privado · RLS</span></div><div class="notice">Aquí el cliente puede adjuntar sus documentos y comunicarlos directamente a ROMANO PROPERTY CARE. En producción el archivo se guarda de forma privada y el equipo autorizado recibe la notificación.</div><div class="panel" style="margin-top:12px;background:#faf4ea"><div class="panel-head"><div><h3>Enviar documento a ROMANO</h3><div class="muted">DNI/NIE, contrato, seguro, documento de empresa, fiscal u otro.</div></div></div><div class="actions"><button class="btn gold" type="button" onclick="demoDocumentUploadNotice()">↑ Adjuntar documento</button><a class="btn" href="mailto:romanogestao@gmail.com?subject=Documento%20de%20cliente%20-%20ROMANO%20PROPERTY%20CARE">✉ Enviar e-mail a ROMANO</a></div><div class="muted" style="margin-top:8px;font-size:10px">En DEMOSTRACIÓN estos botones muestran el flujo. En producción el archivo se guarda y queda disponible para ROMANO.</div></div></div>';
   return;
 }
 const q=await sb.from("documents").select("id,client_id,title,document_type,file_name,storage_path,mime_type,size_bytes,created_at,uploaded_by,version,parent_document_id,edited_at,edited_by").order("created_at",{ascending:false}).limit(100);
 if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(q.error.message)+'</div></div>';return}
 const rows=q.data||[];
 let h='<div class="panel"><div class="panel-head"><div><h3>Mis documentos</h3><div class="muted">Documentos privados · cada perfil solo ve los archivos que él mismo ha anexado; Administración puede gestionarlos todos.</div></div><span class="pill">Storage + RLS</span></div>';
 if(isClient){
   h+='<div class="panel" style="margin-top:12px;background:#faf4ea"><div class="panel-head"><div><h3>Enviar documento a ROMANO</h3><div class="muted">Adjunta contrato, DNI/NIE, seguro, datos de empresa, certificado u otro documento.</div></div><span class="pill">Privado</span></div><form onsubmit="uploadClientDocument(event)"><div class="two"><div class="field"><label>Tipo de documento</label><select id="clientDocType"><option value="identidad">DNI / NIE / Identificación</option><option value="empresa">Documento de empresa</option><option value="contrato">Contrato</option><option value="seguro">Seguro</option><option value="fiscal">Documento fiscal</option><option value="otro">Otro</option></select></div><div class="field"><label>Nombre / título</label><input id="clientDocTitle" required placeholder="Ej.: Seguro de responsabilidad civil"></div></div><div class="field"><label>Archivo</label><input id="clientDocFile" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"></div><div class="actions"><button class="btn gold" type="submit">↑ Guardar y enviar a ROMANO</button><a class="btn" href="mailto:romanogestao@gmail.com?subject=Documento%20de%20cliente%20-%20ROMANO%20PROPERTY%20CARE">✉ Abrir e-mail de ROMANO</a></div><div class="muted" style="margin-top:8px;font-size:10px">El documento queda guardado dentro de la cuenta. El botón de e-mail abre el mensaje directamente dirigido a romanogestao@gmail.com.</div></form></div>';
 }else{
   h+='<div class="panel" style="margin-top:12px;background:#faf4ea"><div class="panel-head"><div><h3>Enviar documento a ROMANO</h3><div class="muted">Adjunta contrato, identificación, recibo, certificado u otro documento.</div></div><span class="pill">Privado</span></div><form onsubmit="uploadProfileDocument(event)"><div class="two"><div class="field"><label>Tipo de documento</label><select id="profileDocType"><option value="identidad">Identificación / NIE</option><option value="contrato">Contrato</option><option value="recibo">Recibo / comprobante</option><option value="empresa">Documento de empresa</option><option value="fiscal">Documento fiscal</option><option value="otro">Otro</option></select></div><div class="field"><label>Nombre / título</label><input id="profileDocTitle" required placeholder="Ej.: Contrato de trabajo"></div></div><div class="field"><label>Archivo</label><input id="profileDocFile" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx,.xls,.xlsx"></div><div class="actions"><button class="btn gold" type="submit">↑ Guardar y enviar a ROMANO</button><a class="btn" href="mailto:romanogestao@gmail.com?subject=Documento%20-%20ROMANO%20PROPERTY%20CARE">✉ Abrir e-mail de ROMANO</a></div><div class="muted" style="margin-top:8px;font-size:10px">El documento queda guardado de forma privada. El botón de e-mail abre directamente el mensaje a romanogestao@gmail.com.</div></form></div>';
 } const canDeleteDocs=["admin","supervisor","employee","maintenance_technician","client"].includes(role());
 h+='<div style="margin-top:12px">'+(rows.length?'<table class="table"><thead><tr><th>Documento</th><th>Tipo</th><th>Archivo</th><th>Versão</th><th>Ações</th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+esc(x.title)+'</b></td><td>'+esc(x.document_type)+'</td><td>'+esc(x.file_name)+'</td><td>v'+esc(x.version||1)+'</td><td><button class="btn" onclick="downloadClientDocument(\''+esc(x.storage_path)+'\',\''+esc(x.file_name)+'\')">↓ Abrir</button>'+(isWordDocument(x)?'<button class="btn gold" onclick="downloadDocumentForWord(\''+esc(x.id)+'\')">✎ Editar no Word</button><label class="btn" style="cursor:pointer">↑ Anexar versão<input type="file" hidden accept=".doc,.docx" onchange="uploadDocumentVersion(this,\''+esc(x.id)+'\')"></label>':"")+(canDeleteDocs&&canOwnDocument(x)?'<button class="btn" style="margin-left:6px" onclick="deleteOwnClientDocument(\''+esc(x.id)+'\',\''+esc(x.storage_path)+'\')">Eliminar</button>':"")+'</td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay documentos guardados.</div>')+'</div></div>';
 if(role()==="admin"||role()==="supervisor"){
   const tq=await sb.from("document_templates").select("id,name,template_type,content,updated_at").eq("company_id",currentProfile.company_id).order("template_type").order("name");
   h+='<div class="panel" style="margin-top:12px"><div class="panel-head"><div><h3>Plantillas de contratos</h3><div class="muted">Modelos editables para contratos de empleados, supervisores y otros documentos internos.</div></div><button class="btn gold" onclick="documentTemplateModal()">＋ Nueva plantilla</button></div>'+(tq.data?.length?'<table class="table"><thead><tr><th>Plantilla</th><th>Tipo</th><th>Actualizada</th><th></th></tr></thead><tbody>'+tq.data.map(x=>'<tr><td><b>'+esc(x.name)+'</b></td><td>'+esc(x.template_type)+'</td><td>'+esc(new Date(x.updated_at).toLocaleString("es-ES"))+'</td><td><button class="btn" onclick="documentTemplateModal(\''+x.id+'\')">Editar</button> <button class="btn" onclick="deleteDocumentTemplate(\''+x.id+'\')">Eliminar</button></td></tr>').join("")+'</tbody></table>':'<div class="empty">No hay plantillas. Cree el primer modelo editable.</div>')+'</div>';
 }
 $("content").innerHTML=h;
}
async function documentTemplateModal(id=null){
 if(!["admin","supervisor"].includes(role())){toast("Solo Administración/Supervisión puede gestionar plantillas.");return}
 let x=null;
 if(id){documentTemplateModalLoad(id);return}
 openDocumentTemplateEditor(null);
}
async function documentTemplateModalLoad(id){
 const q=await sb.from("document_templates").select("id,name,template_type,content").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error){toast(q.error.message);return}openDocumentTemplateEditor(q.data);
}
function openDocumentTemplateEditor(x){
 const content=x?.content||"";
 openModal(x?"Editar plantilla":"Nueva plantilla",'<form onsubmit="saveDocumentTemplate(event,'+(x?JSON.stringify(x.id):"null")+')"><div class="two"><div class="field"><label>Nombre</label><input id="dtName" required value="'+esc(x?.name||"")+'" placeholder="Contrato de trabajo"></div><div class="field"><label>Formato de trabajo</label><select id="dtType"><option value="employee_contract" '+(x?.template_type==="employee_contract"?"selected":"")+'>Word · Contrato empleado</option><option value="supervisor_contract" '+(x?.template_type==="supervisor_contract"?"selected":"")+' >Word · Contrato supervisor</option><option value="excel" '+(x?.template_type==="excel"?"selected":"")+' >Excel · Hoja de cálculo</option><option value="other" '+(x?.template_type==="other"?"selected":"")+'>Word · Otro documento</option></select></div></div><div class="actions" style="margin:8px 0"><button type="button" class="btn" onclick="document.execCommand(\'bold\')"><b>B</b></button><button type="button" class="btn" onclick="document.execCommand(\'italic\')"><i>I</i></button><button type="button" class="btn" onclick="document.execCommand(\'insertUnorderedList\')">• Lista</button><button type="button" class="btn" onclick="document.execCommand(\'insertTable\')">Tabla*</button></div><div class="field"><label>Contenido editable</label><div id="dtContent" contenteditable="true" style="min-height:280px;max-height:55vh;overflow:auto;border:1px solid var(--line,#ddd);border-radius:12px;padding:14px;background:white;color:#222" data-placeholder="Escreva e formate o documento">'+content+'</div></div><div class="muted">Edite o texto diretamente. Pode guardar o modelo, descarregar uma versão compatível com Word/Excel ou imprimir para guardar em PDF.</div><div class="actions" style="margin-top:12px"><button type="button" class="btn" onclick="exportDocumentTemplate(\'word\')">Descarregar Word</button><button type="button" class="btn" onclick="exportDocumentTemplate(\'excel\')">Descarregar Excel</button><button type="button" class="btn" onclick="exportDocumentTemplate(\'pdf\')">Imprimir / PDF</button><button class="primary" type="submit">Guardar modelo</button></div></form>');
}
function exportDocumentTemplate(format){
 const name=($("dtName")?.value||"Documento").trim(),type=$("dtType")?.value||"other",body=$("dtContent")?.innerHTML||"";
 const html='<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Arial,sans-serif;padding:28px;color:#222}table{border-collapse:collapse;width:100%}td,th{border:1px solid #aaa;padding:6px}h1,h2,h3{color:#333}</style></head><body>'+body+'</body></html>';
 if(format==="pdf"){const w=window.open("","_blank");if(!w){toast("Permita abrir a janela para imprimir em PDF.");return}w.document.open();w.document.write(html);w.document.close();w.focus();setTimeout(()=>w.print(),300);return}
 const excel=format==="excel"||type==="excel",mime=excel?"application/vnd.ms-excel;charset=utf-8":"application/msword;charset=utf-8",ext=excel?".xls":".doc",blob=new Blob(["\ufeff",html],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name.replace(/[^a-z0-9_-]+/gi,"_")+ext;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
async function saveDocumentTemplate(e,id=null){
 e.preventDefault();
 if(!["admin","supervisor"].includes(role()))return;
 const payload={name:$("dtName").value.trim(),template_type:$("dtType").value,content:$("dtContent").innerHTML,updated_by:currentUser.id,updated_at:new Date().toISOString()};
 const q=id?await sb.from("document_templates").update(payload).eq("id",id).eq("company_id",currentProfile.company_id).select("id").single():await sb.from("document_templates").insert({...payload,company_id:currentProfile.company_id}).select("id").single();
 if(q.error){toast(q.error.message);return}
 closeModal();toast("Plantilla guardada");renderDocumentsPremium();
}
function isWordDocument(x){
 const n=String(x?.file_name||"").toLowerCase(),m=String(x?.mime_type||"").toLowerCase();
 return n.endsWith(".doc")||n.endsWith(".docx")||m.includes("word");
}
async function downloadDocumentForWord(id){
 const q=await sb.from("documents").select("id,title,file_name,storage_path,uploaded_by,mime_type").eq("id",id).maybeSingle();
 if(q.error||!q.data){toast(q.error?.message||"Documento não encontrado.");return}
 if(!canOwnDocument(q.data)){toast("Solo el propietario o Administración puede editar este documento.");return}
 const u=await sb.storage.from("company-documents").createSignedUrl(q.data.storage_path,900,{download:q.data.file_name});
 if(u.error){toast(u.error.message);return}
 window.open(u.data.signedUrl,"_blank","noopener");
 toast("Edite o arquivo no Microsoft Word e depois anexe a versão editada.");
}
async function uploadDocumentVersion(input,parentId){
 const file=input?.files?.[0];if(!file)return;
 if(!/\.(doc|docx)$/i.test(file.name)){toast("Anexe um arquivo Word .doc ou .docx.");input.value="";return}
 const q=await sb.from("documents").select("id,company_id,client_id,title,document_type,storage_path,file_name,uploaded_by,version,parent_document_id").eq("id",parentId).maybeSingle();
 if(q.error||!q.data){toast(q.error?.message||"Documento original não encontrado.");input.value="";return}
 if(!canOwnDocument(q.data)){toast("Solo el propietario o Administración puede anexar una nova versão.");input.value="";return}
 const root=q.data.parent_document_id||q.data.id;
 const prefix=String(q.data.storage_path||"").split("/").slice(0,-1).join("/");
 const safe=(file.name||"contrato.docx").replace(/[^a-zA-Z0-9._-]+/g,"_");
 const path=prefix+"/"+crypto.randomUUID()+"-"+safe;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(up.error){toast("No se pudo subir la versión: "+up.error.message);input.value="";return}
 const nextVersion=Number(q.data.version||1)+1;
 const ins=await sb.from("documents").insert({company_id:q.data.company_id,client_id:q.data.client_id||null,title:q.data.title,document_type:q.data.document_type,storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size,uploaded_by:q.data.uploaded_by,version:nextVersion,parent_document_id:root,edited_at:new Date().toISOString(),edited_by:currentUser.id});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast("No se pudo registrar la versão: "+ins.error.message);input.value="";return}
 toast("✓ Versão v"+nextVersion+" anexada.");
 input.value="";await renderDocumentsPremium();
}
async function deleteDocumentTemplate(id){
 if(!["admin","supervisor"].includes(role()))return;
 if(!confirm("¿Eliminar esta plantilla?"))return;
 const q=await sb.from("document_templates").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(q.error){toast(q.error.message);return}
 toast("Plantilla eliminada");renderDocumentsPremium();
}
async function getCurrentClientRecord(){
 const q=await sb.from("clients").select("id,name,email").eq("profile_id",currentUser.id).single();
 return q;
}
function demoDocumentUploadNotice(){toast("DEMONSTRACIÓN · En producción aquí se adjunta y guarda el documento de forma privada.");}
async function uploadProfileDocument(e){
 e.preventDefault();
 if(demoMode){demoDocumentUploadNotice();return}
 const file=$("profileDocFile")?.files?.[0];
 if(!file){toast("Seleccione un archivo.");return}
 if(file.size>25*1024*1024){toast("El archivo no puede superar 25 MB.");return}
 const title=$("profileDocTitle")?.value.trim()||file.name;
 const type=$("profileDocType")?.value||"otro";
 const safe=(file.name||"documento").replace(/[^a-zA-Z0-9._-]+/g,"_");
 const path=currentProfile.company_id+"/profiles/"+currentUser.id+"/"+crypto.randomUUID()+"-"+safe;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(up.error){toast("No se pudo subir el documento: "+up.error.message);return}
 let clientId=null;
 if(role()==="client"){
   const cr=await getCurrentClientRecord();
   if(cr.error||!cr.data){await sb.storage.from("company-documents").remove([path]);toast(cr.error?.message||"No se encontró el cliente asociado.");return}
   clientId=cr.data.id;
 }
 const ins=await sb.from("documents").insert({company_id:currentProfile.company_id,client_id:clientId,title,document_type:type,storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size,uploaded_by:currentUser.id});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast("No se pudo registrar el documento: "+ins.error.message);return}
 toast("Documento guardado y enviado a ROMANO");renderDocumentsPremium();
}
async function uploadClientDocument(e){
 e.preventDefault();
 if(demoMode){demoDocumentUploadNotice();return}
 if(role()!=="client"){toast("Solo el cliente puede enviar documentos desde esta área.");return}
 const file=$("clientDocFile")?.files?.[0];
 if(!file){toast("Seleccione un archivo.");return}
 if(file.size>15*1024*1024){toast("El archivo no puede superar 15 MB.");return}
 const cr=await getCurrentClientRecord();
 if(cr.error||!cr.data){toast(cr.error?.message||"No se encontró el cliente asociado.");return}
 const safe=(file.name||"documento").replace(/[^a-zA-Z0-9._-]+/g,"_");
 const path=currentProfile.company_id+"/"+cr.data.id+"/"+crypto.randomUUID()+"-"+safe;
 const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
 if(up.error){toast(up.error.message);return}
 const ins=await sb.from("documents").insert({company_id:currentProfile.company_id,client_id:cr.data.id,title:$("clientDocTitle").value.trim()||file.name,document_type:$("clientDocType").value,storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size,uploaded_by:currentUser.id});
 if(ins.error){await sb.storage.from("company-documents").remove([path]);toast(ins.error.message);return}
 toast("Documento guardado y enviado a ROMANO");renderDocumentsPremium();
}
async function deleteOwnClientDocument(id,path){
 if(!(role()==="admin"||role()==="supervisor"||role()==="client")){toast("No tiene permisos para eliminar este documento.");return}
 if(!confirm("¿Eliminar este documento PDF?"))return;
 let query=sb.from("documents").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(role()==="client"){
  const cr=await getCurrentClientRecord();if(cr.error||!cr.data){toast(cr.error?.message||"No se encontró el cliente asociado.");return}
  query=query.eq("client_id",cr.data.id);
 }
 const d=await query;if(d.error){toast(d.error.message);return}
 const st=await sb.storage.from("company-documents").remove([path]);
 if(st.error){toast("Documento eliminado, pero no se pudo eliminar el archivo del almacenamiento.");return}
 toast("Documento eliminado correctamente");await renderDocumentsPremium();
}
async function downloadClientDocument(path,fileName){
 const r=await sb.storage.from("company-documents").createSignedUrl(path,300,{download:fileName||true});
 if(r.error){toast(r.error.message);return}
 window.open(r.data.signedUrl,"_blank","noopener");
}
function clientMonthBounds(value){
 const [y,m]=String(value||"").split("-").map(Number),start=new Date(y,m-1,1),end=new Date(y,m,1);
 return {start,end};
}
async function renderPropertyInspections(){
 const cq=await sb.from("clients").select("id,name").eq("company_id",currentProfile.company_id).order("name").limit(2000);
 const pq=await sb.from("properties").select("id,name,code,address,city,country,client_id").eq("company_id",currentProfile.company_id).order("name").limit(3000);
 if(cq.error||pq.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(cq.error?.message||pq.error?.message)+'</div></div>';return}
 let clients=cq.data||[],props=pq.data||[];
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();if(own.data){clients=clients.filter(c=>c.id===own.data.id);props=props.filter(p=>p.client_id===own.data.id)}}
 const cm=Object.fromEntries(clients.map(c=>[c.id,c.name]));
 const checklist={"Entrada e segurança":["Porta de entrada e fechadura","Chaves e cofre de chaves","Janelas e trincos","Varanda e corrimãos","Detetores de fumo/CO","Extintor e equipamento de segurança"],"Sala e zonas comuns":["Paredes e pintura","Tetos e sinais de humidade","Pavimento e rodapés","Móveis e estabilidade","Sofá e estofos","Iluminação e tomadas","Cortinas e estores","Ar condicionado/aquecimento"],"Cozinha":["Bancada e armários","Torneira e pressão de água","Lava-loiça e sifão","Frigorífico","Placa/forno","Micro-ondas","Exaustor","Máquina de lavar loiça","Utensílios e loiça","Deteção de fugas"],"Quartos":["Colchão e estrado","Roupa de cama","Armários e gavetas","Janelas e estores","Iluminação e tomadas","Sinais de humidade"],"Casa de banho":["Sanita e descarga","Lavatório e torneira","Duche/banheira","Silicone e juntas","Pressão e temperatura da água","Escoamento","Espelho e acessórios","Ventilação e humidade"],"Lavandaria e equipamentos":["Máquina de lavar roupa","Secadora","Termoacumulador/caldeira","Quadro elétrico visível","Equipamentos e comandos"],"Limpeza e estado geral":["Pó e superfícies","Vidros e espelhos","Odor/ventilação","Sinais de pragas","Lixo e consumíveis","Danos, riscos ou manchas"]};
 const checkHtml=Object.entries(checklist).map(([group,items])=>'<div class="panel" style="margin:10px 0;padding:12px"><h3>'+esc(group)+'</h3>'+items.map((item,i)=>{const key=btoa(unescape(encodeURIComponent(group+"|"+item))).replace(/=/g,"");return '<div class="panel" style="margin:8px 0;padding:10px"><div class="line" style="gap:8px;align-items:center"><label style="flex:1;font-weight:700">'+esc(item)+'</label><select name="inspect_'+key+'" style="max-width:170px"><option value="nao_verificado">Não verificado</option><option value="ok">Em bom estado</option><option value="incidencia">Incidência/defeito</option><option value="na">Não aplicável</option></select></div><div class="field" style="margin-top:8px"><label>Fotos e vídeos deste item</label><input type="file" name="inspect_media_'+key+'" accept="image/*,video/*" multiple onchange="previewInspectionFiles(this)"><small class="muted">Pode selecionar várias fotos e vídeos para este item. Os ficheiros ficam associados apenas a esta opção.</small><div class="inspection-file-list muted" aria-live="polite"></div></div></div>'}).join("")+'</div>').join("");
 $("content").innerHTML='<div class="panel"><details id="inspectionCreateDetails"><summary style="cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 0;font-weight:700"><span>＋ Criar uma inspeção</span><span class="muted" style="font-size:13px;font-weight:400">Abrir ficha completa</span></summary><div style="padding-top:14px"><div class="panel-head"><div><h3>Nova inspeção de apartamento turístico</h3><div class="muted">Ficha completa com identificação do imóvel, data/hora, checklist e evidências em foto ou vídeo.</div></div><span class="pill">22,26 € / inspeção</span></div><form id="propertyInspectionForm" onsubmit="savePropertyInspection(event)"><div class="field"><label>Cliente</label><select id="inspectionClient" required><option value="">Escolha o cliente</option>'+clients.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join("")+'</select></div><div class="field"><label>Apartamento / imóvel</label><select id="inspectionProperty" required><option value="">Escolha na lista</option></select><small class="muted">A lista é filtrada pelo cliente selecionado e mostra o endereço do imóvel.</small></div><div class="field"><label>Endereço completo</label><input id="inspectionAddress" readonly placeholder="Preenchido pela propriedade"></div><div class="two"><div class="field"><label>Data e hora</label><input id="inspectionDate" type="datetime-local" required value="'+new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,16)+'"></div><div class="field"><label>Cobrança</label><select id="inspectionPrice"><option value="0">Primeira inspeção gratuita — 0,00 €</option><option value="22.26">Inspeção paga — 22,26 €</option></select></div></div><div class="field"><label>Fotos e vídeos da inspeção</label><input id="inspectionFiles" type="file" accept="image/*,video/*" multiple><small class="muted">Pode anexar vários ficheiros de imagem e vídeo. Cada ficheiro fica associado a esta inspeção.</small></div><div class="field"><label>Observações gerais</label><textarea id="inspectionNotes" rows="3" placeholder="Danos, reparações necessárias ou observações"></textarea></div><h3>Ficha de verificação</h3>'+checkHtml+'<button class="primary" type="submit">Guardar inspeção e anexos</button></form></div></details></div><div class="panel" style="margin-top:14px"><div class="panel-head"><h3>Inspeções registadas</h3><span class="muted">Histórico por imóvel</span></div><div class="two"><div class="field"><label>Pesquisar cliente</label><input id="inspectionSearchClient" placeholder="Nome do cliente"></div><div class="field"><label>Pesquisar apartamento/endereço</label><input id="inspectionSearchProperty" placeholder="Nome, código ou endereço"></div></div><button class="btn gold" onclick="loadPropertyInspections()">Pesquisar</button><div id="inspectionResults" style="margin-top:12px">A carregar…</div></div>';
 window.__inspectionClients=clients;window.__inspectionProps=props;
 const updateProps=()=>{const c=$("inspectionClient").value,sel=$("inspectionProperty");sel.innerHTML='<option value="">Escolha na lista</option>'+props.filter(p=>p.client_id===c).map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.code||"")+' · '+esc([p.address,p.city,p.country].filter(Boolean).join(", "))+'</option>').join("")};
 $("inspectionClient").addEventListener("change",updateProps);$("inspectionProperty").addEventListener("change",()=>{const p=props.find(x=>x.id===$("inspectionProperty").value);$("inspectionAddress").value=p?[p.address,p.city,p.country].filter(Boolean).join(", "):""});updateProps();await loadPropertyInspections();
}
function previewInspectionFiles(input){
 const box=input?.parentElement?.querySelector(".inspection-file-list");if(!box)return;
 const files=Array.from(input.files||[]);
 box.innerHTML=files.length?("<strong>"+files.length+" ficheiro(s) selecionado(s)</strong><ul style='margin:6px 0 0;padding-left:20px'>"+files.map(f=>"<li style='overflow-wrap:anywhere'>"+esc(f.name)+" · "+(f.size<1048576?Math.max(1,Math.round(f.size/1024))+" KB":(f.size/1048576).toFixed(1)+" MB")+"</li>").join("")+"</ul>"):"";
}
async function savePropertyInspectionImpl(e){
 e.preventDefault();const propertyId=$("inspectionProperty").value,prop=(window.__inspectionProps||[]).find(p=>p.id===propertyId);
 if(!prop){toast("Selecione o cliente e o apartamento.");return}
 const form=$("propertyInspectionForm"),checklist={},checklistGroups={};form.querySelectorAll('select[name^="inspect_"]').forEach(el=>{try{const raw=decodeURIComponent(escape(atob(el.name.slice(8).replace(/[^A-Za-z0-9+/]/g,""))));const parts=raw.split("|"),group=parts[0],item=parts.slice(1).join("|");checklist[item]=el.value;checklistGroups[item]=group}catch(_){}});
 const paid=$("inspectionPrice").value==="22.26",files=Array.from($("inspectionFiles").files||[]);
 const record=await sb.from("property_inspections").insert({company_id:currentProfile.company_id,property_id:propertyId,client_id:prop.client_id,inspector_id:currentUser.id,inspector_name:currentProfile.full_name,inspection_at:new Date($("inspectionDate").value).toISOString(),checklist,notes:$("inspectionNotes").value.trim(),first_free:!paid,price_eur:paid?22.26:0,status:"completed"}).select("id").single();
 if(record.error){toast("Não foi possível guardar a inspeção: "+record.error.message);return}
 let saved=0,failed=[];
 const uploadInspectionFile=async(file,title)=>{if(!/^(image|video)\//.test(file.type)||file.size>52428800){failed.push(file.name+" (formato/tamanho inválido)");return}
 const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,""),path=currentProfile.company_id+"/"+propertyId+"/inspection-"+record.data.id+"-"+crypto.randomUUID()+"."+ext;
 const up=await sb.storage.from("property-media").upload(path,file,{upsert:false,contentType:file.type});if(up.error){failed.push(file.name+": "+up.error.message);return}
 const ins=await sb.from("property_media").insert({company_id:currentProfile.company_id,property_id:propertyId,inspection_id:record.data.id,media_type:file.type.startsWith("video/")?"video":"image",title:title+" · "+file.name,storage_path:path,file_name:file.name,mime_type:file.type,size_bytes:file.size,uploaded_by:currentUser.id});
 if(ins.error){await sb.storage.from("property-media").remove([path]);failed.push(file.name+": "+ins.error.message)}else saved++;
 };
 for(const file of files)await uploadInspectionFile(file,"[INSPEÇÃO GERAL]");
 for(const el of form.querySelectorAll('input[type="file"][name^="inspect_media_"]')){const key=el.name.slice("inspect_media_".length);let group="",item="";try{const raw=decodeURIComponent(escape(atob(key)));const parts=raw.split("|");group=parts[0];item=parts.slice(1).join("|")}catch(_){}const status=checklist[item]||"nao_verificado";for(const file of Array.from(el.files||[]))await uploadInspectionFile(file,"[INSPEÇÃO ITEM] "+group+" · "+item+" · Estado: "+status)}
 toast("Inspeção guardada. Anexos guardados: "+saved+(failed.length?" · Falhas: "+failed.join("; "):""));await renderPropertyInspections();
}
async function savePropertyInspection(e){
 try{return await savePropertyInspectionImpl(e)}
 catch(err){console.error("Property inspection submission failed",err);toast("Não foi possível enviar a inspeção: "+(err?.message||String(err)))}
}

async function loadPropertyInspections(){
 const box=$("inspectionResults");if(!box)return;
 const clients=window.__inspectionClients||[],props=window.__inspectionProps||[],ct=($("inspectionSearchClient")?.value||"").toLowerCase().trim(),pt=($("inspectionSearchProperty")?.value||"").toLowerCase().trim(),cm=Object.fromEntries(clients.map(c=>[c.id,c.name]));
 let allowed=props.filter(p=>(!ct||(cm[p.client_id]||"").toLowerCase().includes(ct))&&(!pt||[p.name,p.code,p.address,p.city,p.country].some(v=>String(v||"").toLowerCase().includes(pt))));
 const ids=allowed.map(p=>p.id);if(!ids.length){box.innerHTML='<div class="empty">Nenhum apartamento corresponde à pesquisa.</div>';return}
 let q=sb.from("property_inspections").select("id,property_id,client_id,inspection_at,inspector_name,checklist,notes,first_free,price_eur,status,created_at").eq("company_id",currentProfile.company_id).in("property_id",ids).order("inspection_at",{ascending:false}).limit(500);
 const r=await q;if(r.error){box.innerHTML='<div class="msg">'+esc(r.error.message)+'</div>';return}
 const rows=r.data||[];if(!rows.length){box.innerHTML='<div class="empty">Ainda não há inspeções registadas.</div>';return}
 box.innerHTML=rows.map(x=>{
  const p=props.find(y=>y.id===x.property_id),checks=Object.values(x.checklist||{}),inc=checks.filter(v=>v==="incidencia").length,canDelete=["admin","supervisor"].includes(role());
  const del=canDelete?'<button type="button" class="inspection-swipe-delete" data-id="'+x.id+'" onclick="deleteWholeInspection(this.dataset.id)">🗑️ Apagar inspeção inteira e fotos</button>':"";
  return '<div class="inspection-swipe-row" style="position:relative;overflow:hidden;border-radius:16px;margin:8px 0">'+del+'<div class="panel inspection-swipe-card" style="position:relative;z-index:1;margin:0;padding:14px;background:var(--panel,#fffdf9);transition:transform .2s ease;touch-action:pan-y"><div class="panel-head"><div><h3>📁 Inspeção · '+esc(p?.name||"Apartamento")+'</h3><div class="muted">'+esc(cm[x.client_id]||"Cliente")+' · '+esc([p?.address,p?.city,p?.country].filter(Boolean).join(", "))+'</div></div><span class="pill">'+(x.first_free?"Gratuita":"22,26 €")+'</span></div><div class="muted">'+esc(new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"short"}).format(new Date(x.inspection_at)))+' · '+esc(x.inspector_name||"")+'</div><p>'+esc(x.notes||"Sem observações")+'</p><div class="muted">'+inc+' item(ns) com incidência · '+checks.filter(v=>v==="ok").length+' itens verificados em bom estado</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-id="'+x.id+'" onclick="openInspectionEvidence(this.dataset.id)">Ver fotos/vídeos</button><button class="btn gold" data-id="'+x.id+'" onclick="shareInspectionWhatsApp(this.dataset.id)">📲 Enviar relatório pelo WhatsApp</button></div>'+ (canDelete?'<div class="inspection-admin-actions"><button type="button" class="btn" data-id="'+x.id+'" onclick="editInspection(this.dataset.id)">✏️ Editar inspeção</button></div>':"")+'</div></div>';
 }).join("");
 box.querySelectorAll(".inspection-swipe-row").forEach(row=>{const card=row.querySelector(".inspection-swipe-card");let sx=0,sy=0;card.addEventListener("touchstart",ev=>{const t=ev.touches?.[0];if(t){sx=t.clientX;sy=t.clientY}},{passive:true});card.addEventListener("touchend",ev=>{const t=ev.changedTouches?.[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){if(dx<0&&row.querySelector(".inspection-swipe-delete")){row.classList.add("is-swiped");card.style.transform="translateX(-190px)"}else if(dx>0){row.classList.remove("is-swiped");card.style.transform="translateX(0)"}}},{passive:true});});
}
async function shareInspectionWhatsApp(id){
 const [ir,mr]=await Promise.all([
  sb.from("property_inspections").select("id,property_id,client_id,inspection_at,inspector_name,checklist,notes,first_free,price_eur,status").eq("id",id).eq("company_id",currentProfile.company_id).single(),
  sb.from("property_media").select("title,file_name,media_type,storage_path").eq("inspection_id",id).eq("company_id",currentProfile.company_id).order("created_at",{ascending:true})
 ]);
 if(ir.error||!ir.data){toast("Não foi possível preparar o relatório da inspeção.");return}
 const x=ir.data,media=mr.data||[],p=(window.__inspectionProps||[]).find(v=>v.id===x.property_id),c=(window.__inspectionClients||[]).find(v=>v.id===x.client_id);
 const date=new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"short"}).format(new Date(x.inspection_at));
 const safe=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,70)||"ficheiro";
 const htmlEsc=v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
 const statusLabel={ok:"Em bom estado",incidencia:"Incidência/defeito",na:"Não aplicável",nao_verificado:"Não verificado"},checklist=x.checklist||{};
 const lines=["ROMANO PARTNERS — RELATÓRIO DE INSPEÇÃO","Imóvel: "+(p?.name||"Apartamento"),"Código: "+(p?.code||"—"),"Cliente: "+(c?.name||"Cliente"),"Endereço: "+[p?.address,p?.city,p?.country].filter(Boolean).join(", "),"Data: "+date,"Responsável: "+(x.inspector_name||"—"),"Estado: "+(x.status||"concluída"),"","RESULTADO DA VERIFICAÇÃO",...Object.entries(checklist).map(([k,v])=>k+" — "+(statusLabel[v]||v)),"","OBSERVAÇÕES",x.notes||"Sem observações"];
 const waText="Olá"+(c?.name?" "+c.name:"")+", segue o relatório visual da inspeção de "+(p?.name||"imóvel")+" realizada em "+date+". O ZIP contém um relatório HTML com as fotografias visíveis por item, a checklist e os ficheiros originais.";
 const files=[],visualItems=[];
 const toBase64=bytes=>{let binary="",step=0x8000;for(let i=0;i<bytes.length;i+=step)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+step,bytes.length)));return btoa(binary)};
 for(let i=0;i<media.length;i++){
  const m=media[i],res=await sb.storage.from("property-media").download(m.storage_path);
  if(res.error||!res.data){toast("Não foi possível obter o anexo "+(m.file_name||"ficheiro")+"; nenhum relatório incompleto foi enviado.");return}
  const data=new Uint8Array(await res.data.arrayBuffer()),title=String(m.title||"Evidência geral").replace(/^\[INSPEÇÃO ITEM\]\s*/i,"").replace(/^\[INSPEÇÃO GERAL\]\s*/i,"");
  const isItem=/\[INSPEÇÃO ITEM\]/i.test(m.title||""),parts=title.split(" · "),group=isItem?parts.slice(0,2).join(" · "):"Evidências gerais";
  const folder=isItem?safe(group):"Evidencias_gerais",filename=String(i+1).padStart(3,"0")+"_"+safe(m.file_name||"anexo");
  const relative="Fotografias_e_videos/"+folder+"/"+filename;
  files.push({name:relative,data});
  const ext=String(m.file_name||"").split(".").pop().toLowerCase();
  const mime=ext==="png"?"image/png":(ext==="webp"?"image/webp":(ext==="gif"?"image/gif":(ext==="heic"?"image/heic":(ext==="mp4"?"video/mp4":(ext==="mov"?"video/quicktime":(ext==="webm"?"video/webm":"image/jpeg"))))));
  const label=parts.length>=3?parts.slice(0,3).join(" · "):(title||m.file_name||"Evidência");
  const isVideo=m.media_type==="video"||["mp4","mov","webm","m4v"].includes(ext);
  const visual=isVideo
   ?'<div class="media-file"><p>🎥 '+htmlEsc(label)+'</p><a href="'+htmlEsc(relative)+'">Abrir vídeo: '+htmlEsc(m.file_name||"vídeo")+'</a><p class="muted">O vídeo original está incluído na pasta Fotografias_e_videos do ZIP.</p></div>'
   :'<figure><img alt="'+htmlEsc(label)+'" src="data:'+mime+';base64,'+toBase64(data)+'"><figcaption><strong>'+htmlEsc(label)+'</strong><br><span>'+htmlEsc(m.file_name||"Fotografia")+'</span></figcaption></figure>';
  visualItems.push({group,label,visual});
 }
 const grouped={};for(const item of visualItems)(grouped[item.group]||(grouped[item.group]=[])).push(item);
 const photoSections=Object.entries(grouped).map(([group,items])=>'<section class="evidence"><h2>'+htmlEsc(group)+'</h2><div class="gallery">'+items.map(i=>i.visual).join("")+'</div></section>').join("");
 const checklistHtml=Object.entries(checklist).map(([k,v])=>'<tr><td>'+htmlEsc(k)+'</td><td class="'+(v==="incidencia"?"issue":"")+'">'+htmlEsc(statusLabel[v]||v)+'</td></tr>').join("");
 const reportHtml='<!doctype html><html lang="pt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Relatório de inspeção · '+htmlEsc(p?.name||"Imóvel")+'</title><style>*{box-sizing:border-box}body{font:15px/1.5 Arial,sans-serif;color:#25231f;margin:0;background:#f6f3ed}.wrap{max-width:1000px;margin:auto;padding:28px}.head{background:#fff;padding:24px;border-top:5px solid #b49a67;border-radius:12px}.brand{font-size:24px;font-weight:800;letter-spacing:.06em}.sub{color:#78694f}.meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:20px}.meta div{background:#f7f3eb;padding:10px;border-radius:8px;overflow-wrap:anywhere}h1{font-size:24px;margin:12px 0}h2{font-size:19px;border-bottom:1px solid #d8c9ad;padding-bottom:8px;margin-top:28px}.actions{display:flex;gap:8px;margin:16px 0}.actions button{border:0;border-radius:8px;padding:12px 16px;background:#8a6b35;color:white;font-weight:700}.gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}figure,.media-file{margin:0;background:#fff;padding:10px;border-radius:10px;border:1px solid #e7dfd1;break-inside:avoid}figure img{width:100%;height:auto;max-height:520px;object-fit:contain;background:#f5f5f5}figcaption{padding:8px 2px;overflow-wrap:anywhere}.muted{color:#706d67;font-size:13px}table{width:100%;border-collapse:collapse;background:white}td,th{text-align:left;padding:9px;border-bottom:1px solid #e6e0d5;vertical-align:top}.issue{color:#a64d14;font-weight:bold}.notes{white-space:pre-wrap;background:white;padding:14px;border-radius:8px}.footer{margin-top:30px;color:#777;font-size:12px}@media print{body{background:white}.wrap{max-width:none;padding:0}.actions{display:none}.head{border:1px solid #d8c9ad}.evidence{break-before:auto}.gallery{grid-template-columns:repeat(2,minmax(0,1fr))}figure img{max-height:360px}a{color:inherit;text-decoration:none}}@media(max-width:600px){.wrap{padding:12px}.gallery{grid-template-columns:1fr}}</style></head><body><main class="wrap"><header class="head"><div class="brand">ROMANO PARTNERS</div><div class="sub">RELATÓRIO VISUAL DE INSPEÇÃO</div><h1>'+htmlEsc(p?.name||"Apartamento")+'</h1><div class="meta"><div><b>Código</b><br>'+htmlEsc(p?.code||"—")+'</div><div><b>Cliente</b><br>'+htmlEsc(c?.name||"Cliente")+'</div><div><b>Endereço</b><br>'+htmlEsc([p?.address,p?.city,p?.country].filter(Boolean).join(", ")||"—")+'</div><div><b>Data</b><br>'+htmlEsc(date)+'</div><div><b>Responsável</b><br>'+htmlEsc(x.inspector_name||"—")+'</div><div><b>Estado</b><br>'+htmlEsc(x.status||"concluída")+'</div></div></header><div class="actions"><button onclick="window.print()">Imprimir / Guardar em PDF</button></div><section><h2>Fotografias e evidências ('+visualItems.length+')</h2>'+(photoSections||'<p>Não existem fotografias ou vídeos anexados a esta inspeção.</p>')+'</section><section><h2>Resultado da verificação</h2><table><thead><tr><th>Item verificado</th><th>Resultado</th></tr></thead><tbody>'+checklistHtml+'</tbody></table></section><section><h2>Observações</h2><div class="notes">'+htmlEsc(x.notes||"Sem observações")+'</div></section><p class="footer">Relatório gerado pela ROMANO PARTNERS. As fotografias estão agrupadas pelo item correspondente. Os vídeos originais encontram-se na pasta Fotografias_e_videos do ficheiro ZIP.</p></main></body></html>';
 files.unshift({name:"00_ABRIR_RELATORIO_VISUAL.html",data:new TextEncoder().encode(reportHtml)});
 files.push({name:"Relatorio_inspecao.txt",data:new TextEncoder().encode(lines.join("\r\n"))});
 const crcTable=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let z=n;for(let k=0;k<8;k++)z=(z&1)?(0xedb88320^(z>>>1)):(z>>>1);t[n]=z>>>0}return t})();
 const crc32=a=>{let z=0xffffffff;for(const b of a)z=crcTable[(z^b)&255]^(z>>>8);return(z^0xffffffff)>>>0};
 const enc=new TextEncoder(),chunks=[],central=[];let offset=0;
 const u16=v=>[v&255,(v>>>8)&255],u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
 for(const f of files){const name=enc.encode(f.name),data=f.data,crc=crc32(data),local=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...name]);chunks.push(local,data);central.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(crc),...u32(data.length),...u32(data.length),...u16(name.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(offset),...name]));offset+=local.length+data.length}
 const centralSize=central.reduce((n,a)=>n+a.length,0),end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(centralSize),...u32(offset),...u16(0)]);
 const blob=new Blob([...chunks,...central,end],{type:"application/zip"}),zipName="Inspecao_"+safe(p?.name||"imovel")+"_"+safe(date.replace(/[\/: ]/g,"-"))+".zip",zipFile=new File([blob],zipName,{type:"application/zip"});
 if(navigator.share&&navigator.canShare&&navigator.canShare({files:[zipFile]})){
  try{await navigator.share({files:[zipFile],title:"Relatório visual de inspeção · "+(p?.name||"Imóvel"),text:waText});toast("Relatório visual preparado com fotografias incorporadas. Escolha WhatsApp e confirme o envio na conversa.");}
  catch(err){if(err?.name!=="AbortError")toast("Não foi possível abrir a partilha: "+(err?.message||"tente novamente"));}
 }else{
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=zipName;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  window.open("https://wa.me/?text="+encodeURIComponent(waText),"_blank","noopener");
  toast("ZIP descarregado com relatório visual e fotografias. Anexe o ZIP à conversa do WhatsApp e envie.");
 }
}
async function editInspection(id){
 if(!canManage()){toast("Apenas Admin ou Supervisor pode editar inspeções.");return}
 const q=await sb.from("property_inspections").select("id,inspection_at,checklist,notes,first_free,price_eur,status").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error){toast("Não foi possível abrir a inspeção: "+q.error.message);return}
 const x=q.data,checks=x.checklist||{},date=new Date(x.inspection_at);const localDate=new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);
 const options=[["nao_verificado","Não verificado"],["ok","Em bom estado"],["incidencia","Incidência/defeito"],["na","Não aplicável"]];
 const rows=Object.entries(checks).map(([item,value],i)=>'<div class="field" style="margin:8px 0"><label>'+esc(item)+'</label><select data-inspection-item="'+i+'">'+options.map(([v,l])=>'<option value="'+v+'" '+(v===value?'selected':'')+'>'+l+'</option>').join("")+'</select></div>').join("");
 window.__inspectionEditItems=Object.keys(checks);
 openModal("Editar inspeção",'<form id="editInspectionForm" onsubmit="saveInspectionEdit(\''+id+'\',event)"><div class="field"><label>Data e hora</label><input type="datetime-local" name="inspection_at" value="'+localDate+'" required></div><div class="field"><label>Observações</label><textarea name="notes" rows="4">'+esc(x.notes||"")+'</textarea></div><h3>Checklist</h3>'+rows+'<div class="line" style="gap:8px;flex-wrap:wrap"><button class="btn gold" type="submit">Guardar alterações</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>');
}
async function saveInspectionEdit(id,e){
 e.preventDefault();if(!["admin","supervisor"].includes(role())){toast("Sem permissão para editar inspeções.");return}
 const form=$("editInspectionForm");if(!form)return;
 const checklist={};form.querySelectorAll("[data-inspection-item]").forEach(el=>{const idx=Number(el.dataset.inspectionItem),key=(window.__inspectionEditItems||[])[idx];if(key!==undefined)checklist[key]=el.value});
 const date=form.elements.inspection_at.value;if(!date){toast("Indique a data e hora.");return}
 const upd=await sb.from("property_inspections").update({inspection_at:new Date(date).toISOString(),notes:form.elements.notes.value.trim(),checklist}).eq("id",id).eq("company_id",currentProfile.company_id);
 if(upd.error){toast("Não foi possível guardar as alterações: "+upd.error.message);return}
 closeModal();toast("Inspeção atualizada.");await renderPropertyInspections();
}
async function openInspectionEvidence(id){
 const r=await sb.from("property_media").select("id,title,file_name,media_type,storage_path,created_at").eq("inspection_id",id).eq("company_id",currentProfile.company_id).order("created_at",{ascending:true});
 if(r.error){toast(r.error.message);return}if(!r.data?.length){toast("Esta inspeção não tem fotos ou vídeos anexados.");return}
 const canDelete=canManage();
 const grouped={};
 for(const m of r.data){
  const raw=String(m.title||"").replace(/^\[INSPEÇÃO ITEM\]\s*/i,"").replace(/^\[INSPEÇÃO GERAL\]\s*/i,"");
  let label="Evidência geral da inspeção";
  if(/^\[INSPEÇÃO ITEM\]/i.test(String(m.title||""))){
   const parts=raw.split(" · ");
   if(parts.length>=3){label=parts[0]+" · "+parts[1]+" · "+parts[2].replace(/^Estado:\s*/i,"Estado: ")}
   else if(parts.length>=2)label=parts.slice(0,2).join(" · ");
  }else if(raw)label=raw.replace(/\s*·\s*[^·]+$/,"");
  (grouped[label]||(grouped[label]=[])).push(m);
 }
 const groups=await Promise.all(Object.entries(grouped).map(async ([label,files])=>{
  const items=await Promise.all(files.map(async m=>{
   const u=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600),url=u.data?.signedUrl||"",isVideo=m.media_type==="video"||/\.(mp4|mov|webm|m4v)$/i.test(m.file_name||"");
   const preview=url?(isVideo?'<video controls playsinline preload="metadata" style="display:block;width:100%;max-height:340px;border-radius:10px;background:#111;margin:8px 0"><source src="'+esc(url)+'"></video>':'<img loading="lazy" src="'+esc(url)+'" alt="'+esc(m.title||m.file_name||"Fotografia da inspeção")+'" style="display:block;width:100%;max-height:420px;object-fit:contain;border-radius:10px;background:#f5f1e9;margin:8px 0">'):'<p class="muted">Pré-visualização indisponível. Abra o ficheiro para tentar novamente.</p>';
   return '<div class="inspection-evidence-file" style="padding:12px 0;border-bottom:1px solid var(--line,#eadfce)">'+preview+'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap"><span style="min-width:0;overflow-wrap:anywhere">'+(isVideo?"🎥 ":"📷 ")+esc(m.file_name||"Ficheiro")+'</span><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn" data-url="'+esc(url)+'" onclick="openEvidenceFile(this.dataset.url)">Abrir original</button>'+(canDelete?'<button class="btn danger" data-media-id="'+m.id+'" onclick="deleteInspectionMedia(this.dataset.mediaId,\''+id+'\')">Eliminar foto</button>':'')+'</div></div></div>';
  }));
  return '<section class="inspection-evidence-group" style="margin:12px 0;padding:12px;border:1px solid var(--line,#eadfce);border-radius:14px"><h4 style="margin:0 0 8px">'+esc(label)+'</h4>'+items.join("")+'</section>';
 }));
 openModal("Evidências da inspeção",groups.join("")+(canDelete?'<div style="display:grid;gap:8px;margin-top:12px"><button class="btn" style="width:100%" data-id="'+id+'" onclick="deleteAllInspectionMedia(this.dataset.id)">Eliminar todas as fotos/vídeos</button><button class="btn danger" style="width:100%" data-id="'+id+'" onclick="deleteWholeInspection(this.dataset.id)">Eliminar inspeção inteira e anexos</button></div>':''));
}
async function deleteAllInspectionMedia(inspectionId){
 if(!canManage()){toast("Apenas Admin ou Supervisor pode eliminar fotos/vídeos.");return}
 if(!confirm("Eliminar TODAS as fotos e vídeos desta inspeção, mantendo a ficha da inspeção? Esta ação não pode ser desfeita."))return;
 const q=await sb.from("property_media").select("id,storage_path").eq("inspection_id",inspectionId).eq("company_id",currentProfile.company_id);
 if(q.error){toast("Não foi possível listar as fotos: "+q.error.message);return}
 const rows=q.data||[],paths=rows.map(x=>x.storage_path).filter(Boolean);
 if(rows.length){const d=await sb.from("property_media").delete().eq("inspection_id",inspectionId).eq("company_id",currentProfile.company_id);if(d.error){toast("Não foi possível eliminar as fotos: "+d.error.message);return}}
 let warning="";
 if(paths.length){const rm=await sb.storage.from("property-media").remove(paths);if(rm.error)warning=" Alguns ficheiros podem continuar no armazenamento: "+rm.error.message}
 toast("Fotos/vídeos eliminados: "+rows.length+"."+warning);
 await openInspectionEvidence(inspectionId);
}
async function deleteInspectionMedia(mediaId,inspectionId){
 if(!canManage()){toast("Apenas Admin ou Supervisor pode eliminar evidências.");return}
 if(!confirm("Eliminar esta fotografia/vídeo da inspeção? Esta ação não pode ser desfeita."))return;
 const q=await sb.from("property_media").select("id,storage_path").eq("id",mediaId).eq("company_id",currentProfile.company_id).single();
 if(q.error){toast(q.error.message);return}
 const d=await sb.from("property_media").delete().eq("id",mediaId).eq("company_id",currentProfile.company_id);
 if(d.error){toast("Não foi possível eliminar a evidência: "+d.error.message);return}
 const rm=await sb.storage.from("property-media").remove([q.data.storage_path]);
 if(rm.error)toast("Registo eliminado, mas não foi possível remover o ficheiro do armazenamento: "+rm.error.message);else toast("Foto/vídeo eliminado.");
 await openInspectionEvidence(inspectionId);
}
async function deleteWholeInspection(id){
 if(!canManage()){toast("Apenas Admin ou Supervisor pode eliminar inspeções.");return}
 if(!confirm("Eliminar a inspeção inteira e todas as fotografias/vídeos associados? Esta ação não pode ser desfeita."))return;
 const q=await sb.from("property_media").select("id,storage_path").eq("inspection_id",id).eq("company_id",currentProfile.company_id);
 if(q.error){toast(q.error.message);return}
 const paths=(q.data||[]).map(x=>x.storage_path).filter(Boolean);
 if(q.data?.length){const d=await sb.from("property_media").delete().eq("inspection_id",id).eq("company_id",currentProfile.company_id);if(d.error){toast("Não foi possível eliminar as evidências: "+d.error.message);return}}
 const del=await sb.from("property_inspections").delete().eq("id",id).eq("company_id",currentProfile.company_id);
 if(del.error){toast("Não foi possível eliminar a inspeção: "+del.error.message);return}
 if(paths.length){const rm=await sb.storage.from("property-media").remove(paths);if(rm.error){toast("Inspeção eliminada, mas alguns ficheiros ficaram no armazenamento.");}}
 closeModal();toast("Inspeção e evidências eliminadas.");await renderPropertyInspections();
}

async function renderEvidenceArchive(){
 const isFieldStaff=["employee","maintenance_technician"].includes(role());
 let clients=[],props=[];
 if(demoMode){clients=DEMO_CLIENTS||[];props=DEMO_PROPERTIES||[]}
 else{
  // Lista de clientes e imóveis exposta apenas através do seletor de incidências.
  // Funcionários não ganham permissões gerais de leitura nas tabelas de clientes/propriedades.
  const picker=await sb.rpc("incidence_property_picker");
  if(picker.error||!picker.data){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(picker.error?.message||"Não foi possível carregar clientes e apartamentos para a incidência.")+'</div></div>';return}
  clients=picker.data.clients||[];props=picker.data.properties||[];
 }
 const cm=Object.fromEntries(clients.map(c=>[c.id,c.name]));
 const servicesQ=demoMode?{data:[]}:await sb.from("services").select("id,code,service_type,scheduled_at,property_id,status").eq("company_id",currentProfile.company_id).order("scheduled_at",{ascending:false}).limit(1000);
 const evidenceServices=(servicesQ.data||[]).filter(x=>role()!=="client"||props.some(p=>p.id===x.property_id));
 $("content").innerHTML='<div class="panel"><details id="evidenceArchiveCreateDetails"><summary style="cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 0;font-weight:700"><span>＋ Criar registo no histórico</span><span class="muted" style="font-size:13px;font-weight:400">Abrir formulário</span></summary><div style="padding-top:14px"><div class="panel-head"><div><h3>Novo registo de arquivo</h3><div class="muted">Os registos só aparecem no histórico depois de premir Guardar e concluir o envio dos anexos.</div></div></div><form onsubmit="saveEvidenceArchive(event)">'+(role()==="client"?'':'<div class="field"><label>Cliente</label><select id="evClient" required><option value="">Selecione o cliente</option>'+clients.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.name)+'</option>').join("")+'</select></div>')+'<div class="field"><label>Pesquisar apartamento</label><input id="evPropertySearch" type="search" placeholder="Escreva nome, código ou endereço do apartamento para filtrar"></div><div class="field"><label>Apartamento <span class="muted">▾ selecione na lista</span></label><select id="evProperty" required><option value="">Selecione primeiro o cliente</option></select><small class="muted">A lista mostra apenas os apartamentos do cliente selecionado, com nome, código e endereço.</small></div><div class="field"><label>Endereço completo do imóvel</label><input id="evAddress" readonly placeholder="Preenchido pela propriedade selecionada"></div><div class="field"><label>Vincular a um serviço (opcional)</label><select id="evService"><option value="">Registo geral do apartamento</option></select><small class="muted">Ao vincular, as fotos também aparecem dentro da ficha desse serviço.</small></div><div class="field"><label>Tipo de registo</label><select id="evKind"><option value="Incidência de danos no imóvel">Incidência de danos no imóvel</option><option value="Incidência de limpeza">Incidência de limpeza</option><option value="Incidência de manutenção">Incidência de manutenção</option><option value="Incidência de segurança/acesso">Incidência de segurança/acesso</option><option value="Fotos antes do serviço">Fotos antes do serviço</option><option value="Fotos depois do serviço">Fotos depois do serviço</option><option value="Reparação extraordinária — Antes/depois">Reparação extraordinária — Antes/depois</option><option value="Outro registo">Outro registo</option></select></div><div class="panel" style="margin:10px 0;padding:12px"><b>Reparação extraordinária — antes e depois</b><div class="muted">Pode anexar várias fotos e vídeos em cada fase. Todos os ficheiros abaixo ficam na mesma pasta/incidência, com a fase identificada.</div><div class="field" style="margin-top:10px"><label>📷 Antes da reparação</label><input id="evBeforeFiles" type="file" accept="image/*,video/*" multiple><small class="muted">Selecione quantas fotos e vídeos precisar.</small></div><div class="field"><label>🛠️ Depois da reparação</label><input id="evAfterFiles" type="file" accept="image/*,video/*" multiple><small class="muted">Selecione quantas fotos e vídeos precisar.</small></div></div><input id="evFiles" type="file" accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.csv" multiple style="display:none"><div class="field"><label>Descrição</label><textarea id="evNotes" rows="3" placeholder="O que aconteceu ou o que pretende deixar registado"></textarea></div><button class="primary">Guardar no histórico</button></form></div></details></div><div class="panel" id="evSearchPanel" style="margin-top:14px"><div class="panel-head"><h3>Pesquisar histórico</h3></div><div class="two"><div class="field"><label>Apartamento</label><input id="evSearchProperty" placeholder="Nome ou código"></div><div class="field"><label>Cliente</label><input id="evSearchClient" placeholder="Nome do cliente"></div></div><div class="two"><div class="field"><label>Desde</label><input id="evFrom" type="date"></div><div class="field"><label>Até</label><input id="evTo" type="date"></div></div><button type="button" class="btn gold" onclick="searchEvidenceArchiveFromFilters(event)">Pesquisar</button><div id="evResults" style="margin-top:12px">A carregar...</div></div>';
 {const kind=$("evKind");kind.innerHTML='<option value="Incidência de danos no imóvel">Incidência de danos no imóvel</option><option value="Incidência de limpeza">Incidência de limpeza</option><option value="Incidência de manutenção">Incidência de manutenção</option><option value="Incidência de segurança/acesso">Incidência de segurança/acesso</option><option value="Incidência informativa">Incidência informativa</option><option value="Reparação extraordinária — Antes/depois">Reparação extraordinária — Antes/depois</option><option value="Outro registo">Outro registo</option>';const panel=$("evSearchPanel");if(panel&&isFieldStaff){const heading=panel.querySelector("h3");if(heading)heading.textContent="Minhas incidências criadas";panel.querySelectorAll(".two,button[onclick]").forEach(el=>el.style.display="none");}}window.__evProps=props;window.__evClients=cm;window.__evServices=evidenceServices;const refreshEvServices=()=>{const pid=$("evProperty").value,sel=$("evService"),p=props.find(x=>x.id===pid);$("evAddress").value=p?[p.address,p.city,p.country].filter(Boolean).join(", "):"";sel.innerHTML='<option value="">Registo geral do apartamento</option>'+evidenceServices.filter(x=>x.property_id===pid).map(x=>'<option value="'+esc(x.id)+'">'+esc(x.code)+' · '+esc(x.service_type)+' · '+esc(x.scheduled_at?new Date(x.scheduled_at).toLocaleString("pt-PT"):"Sem data")+'</option>').join("")};const refreshPropertyOptions=()=>{const clientId=role()==="client"?(clients[0]?.id||""):$("evClient").value,term=$("evPropertySearch").value.trim().toLowerCase(),selected=$("evProperty").value;const filtered=props.filter(p=>p.client_id===clientId&&[p.name,p.code,p.address,p.city,p.country].some(v=>String(v||"").toLowerCase().includes(term)));$("evProperty").innerHTML='<option value="">Selecione o apartamento</option>'+filtered.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+' · '+esc(p.code||"")+' · '+esc([p.address,p.city,p.country].filter(Boolean).join(", "))+'</option>').join("");if(filtered.some(p=>p.id===selected))$("evProperty").value=selected;refreshEvServices()};if(role()!=="client")$("evClient").addEventListener("change",refreshPropertyOptions);$("evProperty").addEventListener("change",refreshEvServices);$("evPropertySearch").addEventListener("input",refreshPropertyOptions);refreshPropertyOptions();await loadEvidenceArchive();
}
function selectEvidenceKind(kind){const el=$("evKind");if(el){if(!Array.from(el.options).some(o=>o.value===kind)){const option=document.createElement("option");option.value=kind;option.textContent=kind;el.appendChild(option)}el.value=kind} $("evFiles")?.focus();toast("Selecionado: "+kind+".");}
async function saveEvidenceArchive(e){
 e.preventDefault();if(demoMode){toast("Use a sessão de produção para guardar registos permanentes.");return}
 const propertyId=$("evProperty").value,serviceId=$("evService")?.value||null,kind=$("evKind").value,notes=$("evNotes").value.trim(),archiveGroupId=crypto.randomUUID(),beforeFiles=Array.from($("evBeforeFiles")?.files||[]).map(file=>({file,kind:"Reparação extraordinária — Antes"})),afterFiles=Array.from($("evAfterFiles")?.files||[]).map(file=>({file,kind:"Reparação extraordinária — Depois"})),otherFiles=Array.from($("evFiles")?.files||[]).map(file=>({file,kind})),files=[...beforeFiles,...afterFiles,...otherFiles],archiveGroupName=(beforeFiles.length||afterFiles.length||kind.startsWith("Reparação extraordinária"))?"Reparação extraordinária — Antes/depois":(serviceId&&["Fotos antes do serviço","Fotos depois do serviço"].includes(kind))?"Fotos antes/depois do serviço":kind;
 if(!propertyId||!files.length){toast("Selecione o apartamento e anexe pelo menos um ficheiro.");return} if((kind==="Reparação extraordinária — Antes/depois"||kind==="Reparação extraordinária — Antes"||kind==="Reparação extraordinária — Depois")&&(!beforeFiles.length||!afterFiles.length)){toast("Na reparação extraordinária, anexe pelo menos um ficheiro em Antes e um em Depois. Pode selecionar várias fotos e vídeos em cada fase.");return}
 const isIncident=kind.startsWith("Incidência")||kind.startsWith("Reparação extraordinária")||beforeFiles.length>0||afterFiles.length>0;
 const saveButton=e.submitter||e.currentTarget?.querySelector("button[type=submit],button.primary");if(saveButton){saveButton.disabled=true;saveButton.textContent="A guardar…"}
 try {
 let occurrenceId=null;
 if(isIncident){
  const category=kind.toLowerCase().includes("manutenção")||kind.toLowerCase().includes("reparação")?"maintenance":kind.toLowerCase().includes("limpeza")?"cleaning":kind.toLowerCase().includes("segurança")?"security":"damage";
  const selectedProperty=(window.__evProps||[]).find(p=>p.id===propertyId); const description=[kind,archiveGroupName,"Imóvel: "+(selectedProperty?.name||"")+" · "+[selectedProperty?.address,selectedProperty?.city,selectedProperty?.country].filter(Boolean).join(", "),notes||"Sem descrição adicional.","Grupo de anexos: "+archiveGroupId].join(" — ");
  const occ=await sb.from("occurrences").insert({company_id:currentProfile.company_id,property_id:propertyId,service_id:serviceId,created_by:currentUser.id,category,priority:"normal",description,status:"open",service_type:category==="cleaning"?"limpeza":"mantenimiento"}).select("id").single();
  if(occ.error||!occ.data){toast("Não foi possível criar a incidência: "+(occ.error?.message||"erro desconhecido"));return}
  occurrenceId=occ.data.id;
  toast("Incidência criada com sucesso. A guardar os anexos…");
  const admins=await sb.from("profiles").select("id").eq("company_id",currentProfile.company_id).eq("role","admin");
  const supervisors=await sb.from("profiles").select("id").eq("company_id",currentProfile.company_id).eq("role","supervisor");
  const recipients=[...new Set([...(admins.data||[]),...(supervisors.data||[])].map(x=>x.id).filter(Boolean))];
  if(recipients.length){const notificationResult=await sb.from("notifications").insert(recipients.map(recipient_id=>({company_id:currentProfile.company_id,recipient_id,title:"Nova incidência criada",body:kind+" · "+(window.__evProps||[]).find(p=>p.id===propertyId)?.name+" · Criada por "+(currentProfile.full_name||"funcionário"),severity:"warning",related_object_type:"occurrence",related_object_id:occurrenceId})));if(notificationResult.error)console.error("Incidência criada, mas a notificação não foi enviada:",notificationResult.error.message);}
 }
 let saved=0,errors=[];
 for(const entry of files){const file=entry.file,fileKind=entry.kind;const fileExtension=(file.name.split(".").pop()||"").toLowerCase();const allowedType=/^(image|video|audio)\//.test(file.type)||["pdf","doc","docx","xls","xlsx","txt","csv"].includes(fileExtension);if(!allowedType||file.size>52428800){errors.push(file.name+" (formato não suportado ou tamanho acima de 50 MB)");continue}
 const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,""),path=currentProfile.company_id+"/"+propertyId+"/"+currentUser.id+"/"+crypto.randomUUID()+"."+ext;
 const up=await sb.storage.from("property-media").upload(path,file,{upsert:false,contentType:file.type});if(up.error){errors.push(file.name+": "+up.error.message);continue}
 const ins=await sb.from("property_media").insert({company_id:currentProfile.company_id,property_id:propertyId,media_type:file.type.startsWith("video/")?"video":file.type.startsWith("audio/")?"audio":file.type.startsWith("image/")?"image":"document",title:("[ARQUIVO PERMANENTE] "+fileKind+(notes?" · "+notes:"")).slice(0,1000),storage_path:path,file_name:file.name,mime_type:file.type,size_bytes:file.size,uploaded_by:currentUser.id,service_id:serviceId,occurrence_id:occurrenceId,archive_group_id:archiveGroupId,archive_group_name:archiveGroupName});
 if(ins.error){await sb.storage.from("property-media").remove([path]);errors.push(file.name+": "+ins.error.message)}else saved++;
 }
 $("evFiles").value="";$("evBeforeFiles").value="";$("evAfterFiles").value="";if(saved)toast((occurrenceId?"Incidência registada · ":"")+saved+" ficheiro(s) guardado(s) na mesma pasta, com data e hora.");else if(occurrenceId)toast("A incidência ficou registada, mas nenhum anexo foi guardado. "+(errors.join("; ")||"Verifique os ficheiros selecionados."));if(errors.length)toast("Falhas nos anexos: "+errors.join("; "));await loadEvidenceArchive();
 } finally {if(saveButton){saveButton.disabled=false;saveButton.textContent="Guardar no histórico"}}
}
async function loadEvidenceArchiveInternal(){
 const box=$("evResults");if(!box)return;if(demoMode){box.innerHTML="Histórico disponível na sessão de produção.";return}
 if(role()==="client"){
  box.innerHTML='<div class="muted">A carregar as incidências das suas propriedades...</div>';
  const props=window.__evProps||[],cm=window.__evClients||{},pt=($("evSearchProperty")?.value||"").toLowerCase().trim(),from=$("evFrom")?.value||"",to=$("evTo")?.value||"";
  const ids=props.filter(p=>!pt||(p.name+" "+p.code+" "+p.address+" "+p.city).toLowerCase().includes(pt)).map(p=>p.id);
  if(!ids.length){box.innerHTML='<div class="empty">Não foram encontradas propriedades suas com esse nome ou código.</div>';return}
  let oq=sb.from("occurrences").select("id,property_id,service_id,category,priority,description,status,created_at").eq("company_id",currentProfile.company_id).in("property_id",ids).order("created_at",{ascending:false}).limit(300);
  if(from)oq=oq.gte("created_at",new Date(from+"T00:00:00").toISOString());if(to)oq=oq.lt("created_at",new Date(new Date(to+"T00:00:00").getTime()+86400000).toISOString());
  const incidents=await oq;if(incidents.error){box.innerHTML='<div class="msg">'+esc(incidents.error.message)+'</div>';return}
  if(!incidents.data?.length){box.innerHTML='<div class="empty">Ainda não existem incidências registadas nas suas propriedades.</div>';return}
  box.innerHTML=(await Promise.all(incidents.data.map(async occ=>{
   const p=props.find(x=>x.id===occ.property_id),dt=new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"medium"}).format(new Date(occ.created_at));
   const mr=await sb.from("property_media").select("id,file_name,media_type,storage_path,title,created_at").eq("company_id",currentProfile.company_id).eq("property_id",occ.property_id).eq("occurrence_id",occ.id).order("created_at",{ascending:true});
   const files=mr.data||[];
   const fileHtml=await Promise.all(files.map(async m=>{const signed=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600);return '<div class="line"><span><b>'+(m.media_type==="video"?"🎥 Vídeo · ":m.media_type==="image"?"📷 Foto · ":"📎 ")+esc(m.file_name)+'</b><br><small>'+esc(new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"medium"}).format(new Date(m.created_at)))+' · '+esc((m.title||"").replace("[ARQUIVO PERMANENTE] ",""))+'</small></span><button class="btn" data-url="'+esc(signed.data?.signedUrl||"")+'" onclick="openEvidenceFile(this.dataset.url)">Abrir</button></div>'}));
   return '<details class="panel" style="margin:10px 0;padding:14px"><summary style="cursor:pointer;list-style:none"><div class="panel-head"><div><h3>📁 '+esc(occ.description||occ.category||"Incidência")+'</h3><div class="muted">'+esc(p?.name||"Apartamento")+' · '+esc([p?.address,p?.city,p?.country].filter(Boolean).join(", "))+'</div><div class="muted">'+esc(dt)+' · '+esc(occ.status||"aberta")+'</div></div><span class="pill">'+files.length+' anexo(s)</span></div></summary><div style="margin-top:10px">'+(fileHtml.join("")||'<div class="empty">Incidência registada sem anexos associados.</div>')+'</div></details>';
  }))).join("");
  return;
 }
 if(["employee","maintenance_technician"].includes(role())){
  box.innerHTML='<div class="muted">A carregar as suas incidências...</div>';
  const mine=await sb.from("occurrences").select("id,property_id,service_id,category,priority,description,status,created_at").eq("company_id",currentProfile.company_id).eq("created_by",currentUser.id).order("created_at",{ascending:false}).limit(200);
  if(mine.error){box.innerHTML='<div class="msg">'+esc(mine.error.message)+'</div>';return}
  if(!mine.data?.length){box.innerHTML='<div class="empty">Ainda não tem incidências registadas. Depois de guardar uma incidência, ela aparecerá aqui.</div>';return}
  const props=window.__evProps||[],cm=window.__evClients||{};
  box.innerHTML=(await Promise.all(mine.data.map(async occ=>{
   const p=props.find(x=>x.id===occ.property_id);
   const date=new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"medium"}).format(new Date(occ.created_at));
   let media=await sb.from("property_media").select("id,file_name,media_type,storage_path,created_at,title").eq("company_id",currentProfile.company_id).eq("occurrence_id",occ.id).order("created_at",{ascending:true});
   let files=media.data||[];
   if(!files.length){const grouped=await sb.from("property_media").select("id,file_name,media_type,storage_path,created_at,title").eq("company_id",currentProfile.company_id).eq("property_id",occ.property_id).eq("uploaded_by",currentUser.id).eq("archive_group_name","Reparação extraordinária — Antes/depois").gte("created_at",new Date(new Date(occ.created_at).getTime()-120000).toISOString()).lte("created_at",new Date(new Date(occ.created_at).getTime()+120000).toISOString()).order("created_at",{ascending:true});files=grouped.data||[];}
   const fileHtml=await Promise.all(files.map(async m=>{const signed=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600);const title=String(m.title||"").replace("[ARQUIVO PERMANENTE] ","");const phase=title.toLowerCase().includes("antes")?"Antes":title.toLowerCase().includes("depois")?"Depois":"Anexo";return '<div class="line" style="align-items:center;gap:10px"><span style="flex:1"><b>'+(m.media_type==="video"?"🎥 Vídeo · ":m.media_type==="image"?"📷 Foto · ":"📎 ")+esc(m.file_name)+'</b><br><small>'+esc(phase)+" · "+esc(title)+'</small></span><button class="btn" data-url="'+esc(signed.data?.signedUrl||"")+'" onclick="openEvidenceFile(this.dataset.url)">Abrir</button></div>'}));
   return '<details class="panel" style="margin:10px 0;padding:14px" open><summary style="cursor:pointer;list-style:none"><div class="panel-head"><div><h3>📁 '+esc(occ.description||occ.category||"Incidência")+'</h3><div class="muted">'+esc(p?.name||"Apartamento")+' · '+esc(cm[p?.client_id]||"")+'</div><div class="muted">'+esc([p?.address,p?.city,p?.country].filter(Boolean).join(", "))+'</div><div class="muted">'+esc(date)+' · '+esc(occ.status||"aberta")+'</div></div><span class="pill">'+files.length+' anexo(s)</span></div></summary><div style="margin-top:10px">'+ (fileHtml.join("")||'<div class="empty">Incidência criada; ainda não há anexos associados.</div>')+'</div></details>';
  }))).join("");
  return;
 }
 const props=window.__evProps||[],cm=window.__evClients||{},pt=($("evSearchProperty").value||"").toLowerCase().trim(),ct=($("evSearchClient").value||"").toLowerCase().trim(),from=$("evFrom").value,to=$("evTo").value;
 const ids=props.filter(p=>(!pt||(p.name+" "+p.code).toLowerCase().includes(pt))&&(!ct||(cm[p.client_id]||"").toLowerCase().includes(ct))).map(p=>p.id);
 if(!ids.length){box.innerHTML='<div class="empty">Nenhuma propriedade encontrada.</div>';return}
 let q=sb.from("property_media").select("id,property_id,service_id,archive_group_id,archive_group_name,media_type,title,storage_path,file_name,uploaded_by,created_at").eq("company_id",currentProfile.company_id).in("property_id",ids).order("created_at",{ascending:false}).limit(1000);
 if(["employee","maintenance_technician"].includes(role()))q=q.eq("uploaded_by",currentUser.id).or('title.like."[ARQUIVO PERMANENTE] Incidência %",title.like."[ARQUIVO PERMANENTE] Reparação extraordinária %"');
 if(from)q=q.gte("created_at",new Date(from+"T00:00:00").toISOString());if(to)q=q.lt("created_at",new Date(new Date(to+"T00:00:00").getTime()+86400000).toISOString());
 const r=await q;if(r.error){box.innerHTML='<div class="msg">'+esc(r.error.message)+'</div>';return}if(!r.data?.length){box.innerHTML='<div class="empty">Não existem registos para estes filtros.</div>';return}
 const idsU=[...new Set(r.data.map(x=>x.uploaded_by).filter(Boolean))],ur=idsU.length?await sb.from("profiles").select("id,full_name").in("id",idsU):{data:[]},um=Object.fromEntries((ur.data||[]).map(x=>[x.id,x.full_name]));
 const grouped={};
 for(const m of r.data){
  const svc=(window.__evServices||[]).find(x=>x.id===m.service_id),prop=props.find(x=>x.id===m.property_id);
  const beforeAfterFolder=m.archive_group_name==="Fotos antes/depois do serviço";const key=beforeAfterFolder&&m.service_id?"service:"+m.service_id:m.archive_group_id?"archive:"+m.archive_group_id:m.service_id?"service:"+m.service_id:"legacy:"+m.property_id+":"+String((m.title||"").replace("[ARQUIVO PERMANENTE] ","").split(" · ")[0])+":"+new Date(m.created_at).toISOString().slice(0,16);
  if(!grouped[key])grouped[key]={service:svc,property:prop,groupName:m.archive_group_name||String((m.title||"").replace("[ARQUIVO PERMANENTE] ","").split(" · ")[0]||"Registo geral"),items:[]};
  grouped[key].items.push(m);
 }
 const cards=await Promise.all(Object.entries(grouped).map(async([key,g])=>{
  const rows=await Promise.all(g.items.map(async m=>{const u=await sb.storage.from("property-media").createSignedUrl(m.storage_path,600),date=new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"medium"}).format(new Date(m.created_at));return '<div class="line" style="align-items:center;gap:10px;padding:10px 0"><span style="flex:1;min-width:0"><b>'+(m.media_type==="video"?"🎥 ":"📷 ")+esc(m.file_name)+'</b><br><small>'+esc(date)+' · '+esc(um[m.uploaded_by]||"Utilizador")+'</small><br><small>'+esc((m.title||"").replace("[ARQUIVO PERMANENTE] ",""))+'</small></span><span class="actions"><button class="btn" data-url="'+esc(u.data?.signedUrl||"")+'" onclick="openEvidenceFile(this.dataset.url)">Abrir</button>'+(role()==="admin"?'<button class="btn" data-id="'+m.id+'" onclick="linkEvidenceArchiveItem(this.dataset.id)">Associar serviço</button><button class="btn" data-id="'+m.id+'" onclick="editEvidenceArchiveItem(this.dataset.id)">Editar</button><button class="btn danger" data-id="'+m.id+'" onclick="deleteEvidenceArchiveItem(this.dataset.id)">Apagar</button>':"")+'</span></div>'}));
  const isBeforeAfter=g.items.some(m=>m.archive_group_name==="Fotos antes/depois do serviço");const heading=isBeforeAfter&&g.service?('Serviço '+esc(g.service.code)+' · Fotos antes/depois'):esc(g.groupName||"Incidência / registo");
  const sub=(g.service?"Serviço "+g.service.code+" · ":"")+(g.items.length?new Intl.DateTimeFormat("pt-PT",{timeZone:"Europe/Madrid",dateStyle:"short",timeStyle:"short"}).format(new Date(g.items[g.items.length-1].created_at)):"");
  const groupIds=g.items.map(m=>m.id).filter(Boolean).join(",");const adminDelete=role()==="admin"?'<button type="button" class="evidence-swipe-delete" data-ids="'+esc(groupIds)+'" onclick="deleteEvidenceArchiveGroup(this.dataset.ids)">🗑️ Apagar pasta inteira</button>':"";return '<div class="evidence-swipe-row" data-evidence-row="'+esc(key)+'" style="position:relative;overflow:hidden;border-radius:16px;margin:12px 0">'+adminDelete+'<details data-evidence-key="'+esc(key)+'" class="panel evidence-swipe-card" style="position:relative;z-index:1;margin:0;padding:14px;background:var(--panel,#fffdf9);transition:transform .2s ease;touch-action:pan-y"><summary style="cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;list-style-position:inside"><span><strong>📁 '+heading+'</strong><br><small>'+esc(g.property?.name||"Propriedade")+' · Cliente: '+esc(cm[g.property?.client_id]||"—")+'</small><br><small class="muted">'+esc(sub)+'</small></span><span class="pill">'+g.items.length+' ficheiro(s)</span></summary><div style="margin-top:12px;border-top:1px solid var(--line,#e5d9c7)">'+rows.join("")+'</div></details></div>';
 }));
 box.innerHTML='<div class="muted" style="margin:8px 0">Deslize uma pasta para a esquerda para revelar a opção de apagar. Pode também apagar fotografias individuais dentro da pasta.</div>'+cards.join("");
 box.querySelectorAll(".evidence-swipe-row").forEach(row=>{const card=row.querySelector(".evidence-swipe-card");let sx=0,sy=0;card.addEventListener("touchstart",ev=>{const t=ev.touches?.[0];if(t){sx=t.clientX;sy=t.clientY}},{passive:true});card.addEventListener("touchend",ev=>{const t=ev.changedTouches?.[0];if(!t)return;const dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){if(dx<0&&row.querySelector(".evidence-swipe-delete")){row.classList.add("is-swiped");card.style.transform="translateX(-175px)"}else if(dx>0){row.classList.remove("is-swiped");card.style.transform="translateX(0)"}}},{passive:true});});
 if(window.__evOpenGroupKey){const target=box.querySelector('[data-evidence-key="'+window.__evOpenGroupKey+'"]');if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"start"});window.__evOpenGroupKey=null}}
}

async function searchEvidenceArchiveFromFilters(event){
 if(event){event.preventDefault();event.stopPropagation()}
 const y=window.scrollY||document.documentElement.scrollTop||0;
 await loadEvidenceArchive();
 requestAnimationFrame(()=>window.scrollTo({top:y,behavior:"auto"}));
}
async function loadEvidenceArchive(){
 const box=$("evResults");
 if(!box)return;
 try{
  await loadEvidenceArchiveInternal();
 }catch(err){
  const message=err?.message||String(err||"Erro desconhecido ao pesquisar o histórico.");
  box.innerHTML='<div class="msg">Não foi possível carregar o histórico. Os registos não foram apagados. Tente novamente.<br><small>'+esc(message)+'</small></div><button type="button" class="btn gold" onclick="loadEvidenceArchive()">Tentar novamente</button>';
  console.error("Erro ao pesquisar arquivo de incidências:",err);
 }
}

function openEvidenceFile(url){if(url)window.open(url,"_blank","noopener")}
async function linkEvidenceArchiveItem(id){
 if(role()!=="admin"){toast("Só a Administração pode vincular registos.");return}
 const item=await sb.from("property_media").select("property_id,service_id,file_name").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(item.error||!item.data){toast("Registo não encontrado.");return}
 const services=await sb.from("services").select("id,code,service_type,scheduled_at").eq("company_id",currentProfile.company_id).eq("property_id",item.data.property_id).order("scheduled_at",{ascending:false}).limit(100);
 if(services.error||!services.data?.length){toast("Não existem serviços para este apartamento.");return}
 const choices=services.data.map((x,i)=>(i+1)+". "+x.code+" · "+x.service_type+" · "+(x.scheduled_at?new Date(x.scheduled_at).toLocaleString("pt-PT"):"sem data")).join("\n");
 const answer=prompt("Vincular "+item.data.file_name+" a qual serviço?\n0. Manter no arquivo geral\n"+choices,item.data.service_id?String(services.data.findIndex(x=>x.id===item.data.service_id)+1):"0");
 if(answer===null)return;
 const n=Number(answer);if(!Number.isInteger(n)||n<0||n>services.data.length){toast("Número de serviço inválido.");return}
 const serviceId=n===0?null:services.data[n-1].id;
 const updated=await sb.from("property_media").update({service_id:serviceId}).eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
 if(updated.error||!updated.data){toast("Não foi possível vincular o registo: "+(updated.error?.message||"sem permissão"));return}
 toast(serviceId?"Registo vinculado ao serviço.":"Registo mantido no arquivo geral.");await loadEvidenceArchive();
}
async function editEvidenceArchiveItem(id){
 if(role()!=="admin"){toast("Só a Administração pode editar o arquivo.");return}
 const row=await sb.from("property_media").select("title").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(row.error||!row.data){toast("Registo não encontrado.");return}
 const current=(row.data.title||"").replace("[ARQUIVO PERMANENTE] ","");
 const next=prompt("Editar descrição do registo:",current);if(next===null)return;
 const title="[ARQUIVO PERMANENTE] "+next.trim();
 const r=await sb.from("property_media").update({title:title.slice(0,1000)}).eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
 if(r.error||!r.data){toast("Não foi possível editar: "+(r.error?.message||"sem permissão"));return}
 toast("Registo atualizado.");await loadEvidenceArchive();
}
async function deleteEvidenceArchiveGroup(idsText){
 if(role()!=="admin"){toast("Só a Administração pode apagar registos do arquivo.");return}
 const ids=String(idsText||"").split(",").filter(Boolean);
 if(!ids.length){toast("Não foram encontrados anexos para eliminar.");return}
 if(!confirm("APAGAR A PASTA INTEIRA? Serão eliminados do histórico todos os "+ids.length+" ficheiro(s) e anexos desta pasta. Esta ação não pode ser desfeita."))return;
 const q=await sb.from("property_media").select("id,storage_path,file_name,occurrence_id").eq("company_id",currentProfile.company_id).in("id",ids);
 if(q.error){toast("Não foi possível carregar os anexos: "+q.error.message);return}
 if(!q.data?.length){toast("Este registo já não existe.");await loadEvidenceArchive();return}
 const d=await sb.from("property_media").delete().eq("company_id",currentProfile.company_id).in("id",q.data.map(x=>x.id));
 if(d.error){toast("Não foi possível eliminar o registo: "+d.error.message);return}
 const paths=q.data.map(x=>x.storage_path).filter(Boolean);
 let warning="";
 if(paths.length){const rm=await sb.storage.from("property-media").remove(paths);if(rm.error)warning=" Alguns ficheiros podem continuar no armazenamento: "+rm.error.message}
 const occurrenceIds=[...new Set(q.data.map(x=>x.occurrence_id).filter(Boolean))];
 for(const occurrenceId of occurrenceIds){const od=await sb.from("occurrences").delete().eq("id",occurrenceId).eq("company_id",currentProfile.company_id);if(od.error)warning+=" A pasta foi removida, mas uma incidência associada não pôde ser apagada: "+od.error.message}
 toast("Pasta inteira apagada: "+q.data.length+" ficheiro(s) removido(s)."+warning);
 await loadEvidenceArchive();
}
async function deleteEvidenceArchiveItem(id){
 if(role()!=="admin"){toast("Só a Administração pode apagar ficheiros do arquivo.");return}
 const q=await sb.from("property_media").select("storage_path,file_name").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(q.error||!q.data){toast("Registo não encontrado.");return}
 if(!confirm("Apagar definitivamente "+q.data.file_name+"? O ficheiro deixará de aparecer no histórico para todos os utilizadores."))return;
 const row=await sb.from("property_media").delete().eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
 if(row.error||!row.data){toast("Não foi possível apagar o registo: "+(row.error?.message||"sem permissão"));return}
 const removed=await sb.storage.from("property-media").remove([q.data.storage_path]);
 if(removed.error){toast("Registo removido do histórico, mas o ficheiro físico não pôde ser eliminado: "+removed.error.message);await loadEvidenceArchive();return}
 toast("Foto/vídeo apagado definitivamente do histórico.");await loadEvidenceArchive();
}
async function renderServiceHistoryPremium(){
 if(role()==="client"){return renderClientServiceHistoryPremium()}
 if(role()!=="admin"){toast("El histórico completo está reservado a Administración.");openPage("dashboard");return}
 const p=romanoMadridParts(),defaultDay=p.year+"-"+p.month+"-"+p.day;
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Histórico de servicios</h3><div class="muted">Registro permanente. Filtra por fechas y por nombre del cliente.</div></div><span class="pill">Administración</span></div><div class="two"><div class="field"><label>Desde</label><input id="historyFrom" type="date" value="'+defaultDay+'"></div><div class="field"><label>Hasta</label><input id="historyTo" type="date" value="'+defaultDay+'"></div></div><div class="field"><label>Cliente</label><input id="historyClientSearch" placeholder="Escriba el nombre del cliente"></div><div class="actions"><button class="btn gold" onclick="loadAdminServiceHistory()">Buscar histórico</button><button class="btn" onclick="resetAdminServiceHistory()">Hoy</button></div><div id="serviceHistoryResults"><div class="empty">Cargando histórico…</div></div></div>';
 await loadAdminServiceHistory();
}
function resetAdminServiceHistory(){const p=romanoMadridParts(),d=p.year+"-"+p.month+"-"+p.day;if($("historyFrom"))$("historyFrom").value=d;if($("historyTo"))$("historyTo").value=d;if($("historyClientSearch"))$("historyClientSearch").value="";loadAdminServiceHistory()}
async function loadAdminServiceHistory(){
 const box=$("serviceHistoryResults");if(!box)return;
 const from=$("historyFrom")?.value,to=$("historyTo")?.value,term=String($("historyClientSearch")?.value||"").trim();
 if(!from||!to||from>to){box.innerHTML='<div class="msg">Indique un intervalo de fechas válido.</div>';return}
 const start=romanoMadridInputToDate(from+"T00:00"),end=romanoMadridInputToDate(to+"T23:59");
 if(!start||!end){box.innerHTML='<div class="msg">Fecha no válida.</div>';return}
 end.setMinutes(end.getMinutes()+1);
 let clientIds=null;
 if(term){
   const cq=await sb.from("clients").select("id,name").eq("company_id",currentProfile.company_id).ilike("name","%"+term+"%").order("name").limit(100);
   if(cq.error){box.innerHTML='<div class="msg">'+esc(cq.error.message)+'</div>';return}
   clientIds=(cq.data||[]).map(x=>x.id);
   if(!clientIds.length){box.innerHTML='<div class="empty">No se encontró ningún cliente con ese nombre.</div>';return}
 }
 let q=sb.from("services").select("id,code,service_type,typology,status,priority,scheduled_at,started_at,finished_at,property_id,client_id,assigned_employee_id,agreed_amount").eq("company_id",currentProfile.company_id).gte("scheduled_at",start.toISOString()).lt("scheduled_at",end.toISOString()).order("scheduled_at",{ascending:false}).limit(1000);
 if(clientIds)q=q.in("client_id",clientIds);
 const sr=await q;
 if(sr.error){box.innerHTML='<div class="msg">'+esc(sr.error.message)+'</div>';return}
 const rows=sr.data||[],propertyIds=[...new Set(rows.map(x=>x.property_id).filter(Boolean))],cids=[...new Set(rows.map(x=>x.client_id).filter(Boolean))],eids=[...new Set(rows.map(x=>x.assigned_employee_id).filter(Boolean))];
 const [pr,cr,er]=await Promise.all([
   propertyIds.length?sb.from("properties").select("id,name,code,address,city").in("id",propertyIds):Promise.resolve({data:[]}),
   cids.length?sb.from("clients").select("id,name").in("id",cids):Promise.resolve({data:[]}),
   eids.length?sb.from("profiles").select("id,full_name,role").in("id",eids):Promise.resolve({data:[]})
 ]);
 const pm=Object.fromEntries((pr.data||[]).map(x=>[x.id,x])),cm=Object.fromEntries((cr.data||[]).map(x=>[x.id,x])),em=Object.fromEntries((er.data||[]).map(x=>[x.id,x]));
 const completed=rows.filter(x=>["completed","approved"].includes(x.status)).length;
 let h='<div class="rpc-home-kpis" style="margin-top:12px"><div class="rpc-home-kpi"><small>Servicios encontrados</small><strong>'+rows.length+'</strong></div><div class="rpc-home-kpi"><small>Finalizados</small><strong>'+completed+'</strong></div><div class="rpc-home-kpi"><small>En operación</small><strong>'+rows.filter(x=>["on_the_way","in_progress","paused","supervised"].includes(x.status)).length+'</strong></div><div class="rpc-home-kpi"><small>Clientes encontrados</small><strong>'+new Set(rows.map(x=>x.client_id).filter(Boolean)).size+'</strong></div></div>';
 h+='<div class="panel" style="margin-top:12px;padding:0;overflow:auto"><table class="table"><thead><tr><th>Fecha / hora</th><th>Cliente</th><th>Apartamento</th><th>Dirección</th><th>Servicio</th><th>Funcionario</th><th>Estado</th><th></th></tr></thead><tbody>'+(rows.length?rows.map(x=>{const p=pm[x.property_id],cl=cm[x.client_id],emp=em[x.assigned_employee_id];return '<tr><td>'+esc(x.scheduled_at?romanoMadridLabel(x.scheduled_at):"—")+'</td><td><b>'+esc(cl?.name||"—")+'</b></td><td>'+esc(p?.name||p?.code||"—")+'</td><td>'+esc([p?.address,p?.city].filter(Boolean).join(" · ")||"—")+'</td><td><b>'+esc(x.code)+'</b><div class="muted">'+esc(serviceTypeLabel(x.service_type))+' · '+esc(x.typology||"—")+'</div></td><td>'+esc(emp?.full_name||"Sin asignar")+'</td><td><span class="status '+(x.status==="completed"||x.status==="approved"?"completed":x.status==="rejected"?"rejected":"")+'">'+esc(statusNames[x.status]||x.status)+'</span></td><td><button class="btn" onclick="viewService(\''+esc(x.id)+'\')">Ver</button></td></tr>'}).join(""):'<tr><td colspan="8"><div class="empty">No hay servicios en el período seleccionado.</div></td></tr>')+'</tbody></table></div>';
 box.innerHTML=h;
}
async function renderClientServiceHistoryPremium(){
 if(role()!=="client"){toast("Esta área es exclusiva del cliente.");openPage("dashboard");return}
 const p=romanoMadridParts(),defaultDate=p.year+"-"+p.month+"-"+p.day;
 $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Histórico de servicios</h3><div class="muted">Todo el historial de tu empresa queda guardado y puedes consultarlo por día.</div></div><span class="pill">Histórico permanente</span></div><div class="field"><label>Buscar por fecha · día / mes / año</label><input id="historyDate" type="date" value="'+defaultDate+'" onchange="loadClientServiceHistory()"><small class="muted">Selecciona cualquier día para consultar los servicios registrados de tu empresa.</small></div><div id="clientHistoryResults"><div class="empty">Cargando histórico…</div></div></div>';
 await loadClientServiceHistory();
}
async function loadClientServiceHistory(){
 const day=$("historyDate")?.value;
 const box=$("clientHistoryResults");if(!box||!day)return;
 const d=romanoMadridInputToDate(day+"T00:00"),next=romanoMadridInputToDate(day+"T23:59");
 if(!d||!next){box.innerHTML='<div class="msg">Fecha no válida.</div>';return}
 next.setMinutes(next.getMinutes()+1);
 const own=await sb.from("clients").select("id").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
 if(own.error||!own.data?.id){box.innerHTML='<div class="msg">'+esc(own.error?.message||"No se encontró el cliente asociado.")+'</div>';return}
 const q=sb.from("services").select("id,code,service_type,typology,status,priority,scheduled_at,started_at,finished_at,property_id,agreed_amount").eq("client_id",own.data.id).gte("scheduled_at",d.toISOString()).lt("scheduled_at",next.toISOString()).order("scheduled_at",{ascending:false}).limit(500);
 const [sr,pr]=await Promise.all([q,sb.from("properties").select("id,name,code,address,city,client_id").eq("client_id",own.data.id).order("name")]);
 if(sr.error){box.innerHTML='<div class="msg">'+esc(sr.error.message)+'</div>';return}
 const props=Object.fromEntries((pr.data||[]).map(p=>[p.id,p]));
 const rows=sr.data||[];
 const completed=rows.filter(x=>x.status==="completed").length;
 const totalAmount=rows.reduce((a,x)=>a+Number(x.agreed_amount||0),0);
 let h='<div class="rpc-home-kpis" style="margin-top:12px"><div class="rpc-home-kpi"><small>Servicios encontrados</small><strong>'+rows.length+'</strong></div><div class="rpc-home-kpi"><small>Finalizados</small><strong>'+completed+'</strong></div><div class="rpc-home-kpi"><small>En operación</small><strong>'+rows.filter(x=>["on_the_way","in_progress","paused","supervised"].includes(x.status)).length+'</strong></div><div class="rpc-home-kpi"><small>Valor registrado</small><strong>'+masterMoney(totalAmount)+'</strong></div></div>';
 h+='<div class="panel" style="margin-top:12px;padding:0;overflow:hidden"><table class="table"><thead><tr><th>Fecha</th><th>Servicio</th><th>Propiedad</th><th>Dirección</th><th>Estado</th><th>Importe</th><th></th></tr></thead><tbody>'+(rows.length?rows.map(x=>'<tr><td>'+esc(x.scheduled_at?romanoMadridLabel(x.scheduled_at):"—")+'</td><td><b>'+esc(x.code)+'</b><div class="muted">'+esc(serviceTypeLabel(x.service_type))+' · '+esc(x.typology||"—")+'</div></td><td>'+esc(props[x.property_id]?.name||props[x.property_id]?.code||"—")+'</td><td>'+esc([props[x.property_id]?.address,props[x.property_id]?.city].filter(Boolean).join(" · ")||"—")+'</td><td><span class="status '+(x.status==="completed"?"completed":x.status==="rejected"?"rejected":"")+'">'+esc(statusNames[x.status]||x.status)+'</span></td><td>'+esc(x.agreed_amount==null?"—":masterMoney(x.agreed_amount))+'</td><td><button class="btn" onclick="viewService(\''+esc(x.id)+'\')">Ver servicio</button></td></tr>').join(""):'<tr><td colspan="7"><div class="empty">No hay servicios para esta fecha.</div></td></tr>')+'</tbody></table></div>';
 box.innerHTML=h;
}

async function renderSearchPremium(){return searchPage()}
async function renderReportsPremium(){return reports()}
async function renderAuditPremium(){return audit()}
async function renderPrivacyPremium(){return privacy()}
async function renderProfilePremium(){return profile()}
async function renderNotificationsPremium(){return renderNotifications()}
async function maintenance(){
 if(!["admin","supervisor"].includes(role())){toast("El catálogo de valores está reservado a Administración y Supervisión.");openPage("dashboard");return}
 const q=demoMode?{data:window.__DEMO_SERVICE_CATALOG||[],error:null}:await sb.from("service_catalog").select("id,code,name,description,unit,price,tax_included,active,updated_at").eq("category","maintenance").order("name");
 const rows=q.data||[];
 let h='<div class="panel"><div class="panel-head"><div><h3>Catálogo de servicios de mantenimiento</h3><div class="muted">Cada servicio tiene su propia tarifa por hora. El precio se aplica al tiempo real trabajado y no usa tarifa progresiva.</div></div><button class="btn gold" onclick="newMaintenanceCatalogItem()">＋ Añadir línea</button></div>';
 if(q.error)h+='<div class="msg">'+esc(q.error.message)+'</div>';
 else if(rows.length)h+='<table class="table"><thead><tr><th>Servicio específico</th><th>Valor / hora (€)</th><th>IVA</th><th>Activo</th><th></th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+esc(x.name)+'</b></td><td>'+Number(x.price||0).toFixed(2)+' €</td><td>'+(x.tax_included?'Incluido':'No incluido')+'</td><td>'+(x.active?'Sí':'No')+'</td><td><button class="btn" onclick="editMaintenanceCatalogItem(\''+x.id+'\')">Editar</button> <button class="btn" onclick="deleteMaintenanceCatalogItem(\''+x.id+'\')">Eliminar</button></td></tr>').join("")+'</tbody></table>';
 else h+='<div class="empty">No hay servicios en el catálogo.</div>';
 h+='</div>';$("content").innerHTML=h;
}
async function newMaintenanceCatalogItem(){openMaintenanceCatalogModal(null)}
async function editMaintenanceCatalogItem(id){
 const q=demoMode?{data:(window.__DEMO_SERVICE_CATALOG||[]).find(x=>x.id===id),error:null}:await sb.from("service_catalog").select("id,code,name,description,unit,price,tax_included,active").eq("id",id).single();
 if(q.error||!q.data){toast(q.error?.message||"Servicio no encontrado.");return}
 openMaintenanceCatalogModal(q.data);
}
function openMaintenanceCatalogModal(x){
 const isEdit=!!x;
 const name=esc(x?.name||"");
 const price=Number(x?.price||0);
 const included=x?.tax_included!==false;
 const active=x?.active!==false;
 const saveId=isEdit?"'"+x.id+"'":"null";
 openModal(isEdit?"Editar servicio":"Añadir servicio",'<div class="field"><label>Servicio específico</label><input id="mcName" value="'+name+'" placeholder="Ej. Reparación de fuga · 1 hora" required></div><div class="two"><div class="field"><label>Valor por hora (€)</label><input id="mcPrice" type="number" min="0" step="0.01" value="'+price+'"></div><div class="field"><label>IVA</label><select id="mcTax"><option value="true" '+(included?'selected':'')+'>Incluido</option><option value="false" '+(!included?'selected':'')+'>No incluido</option></select></div></div><div class="notice">Este valor se utilizará como tarifa por hora. El total final se calcula automáticamente con el tiempo real entre Inicio y Finalización.</div><div class="field"><label>Activo</label><select id="mcActive"><option value="true" '+(active?'selected':'')+'>Sí</option><option value="false" '+(!active?'selected':'')+'>No</option></select></div><button type="button" class="primary" onclick="saveMaintenanceCatalogItem('+saveId+')">Guardar</button>');
}
async function saveMaintenanceCatalogItem(id=null){
 const name=$("mcName").value.trim(),price=Math.max(0,Number($("mcPrice").value||0)),taxIncluded=$("mcTax").value==="true",active=$("mcActive").value==="true";
 if(!name){toast("Indique el servicio.");return}
 if(demoMode){
  window.__DEMO_SERVICE_CATALOG=window.__DEMO_SERVICE_CATALOG||[];
  const arr=window.__DEMO_SERVICE_CATALOG,idx=id?arr.findIndex(x=>x.id===id):-1;
  const row={id:id||"demo-mc-"+Date.now(),category:"maintenance",code:id?(arr[idx]?.code||"M-"+Date.now()):"M-"+Date.now(),name,unit:"service",price,tax_included:taxIncluded,active};
  if(idx>=0)arr[idx]={...arr[idx],...row};else arr.unshift(row);
  closeModal();toast("Catálogo actualizado");maintenance();return;
 }
 const payload={category:"maintenance",code:id?undefined:"M-"+Date.now(),name,unit:"hour",price,tax_included:taxIncluded,active,updated_at:new Date().toISOString()};
 const q=id?await sb.from("service_catalog").update({name,price,tax_included:taxIncluded,active,updated_at:new Date().toISOString()}).eq("id",id).select("id").single():await sb.from("service_catalog").insert({...payload,company_id:currentProfile.company_id}).select("id").single();
 if(q.error){toast(q.error.message);return}
 const savedId=id||q.data?.id;
 if(!savedId){toast("No se pudo confirmar el guardado. Revise la sesión y los permisos.");return}
 const verify=await sb.from("service_catalog").select("id").eq("id",savedId).maybeSingle();
 if(verify.error){toast(verify.error.message);return}
 if(!verify.data){toast("No se pudo confirmar el guardado. Revise la sesión y los permisos.");return}
 closeModal();toast("Catálogo actualizado");maintenance();
}
async function newMaintenance(){
 const [clients,props,emps]=await Promise.all([sb.from("clients").select("id,name").order("name"),sb.from("properties").select("id,name,code,client_id").order("name"),sb.from("profiles").select("id,full_name,email").eq("company_id",currentProfile.company_id).eq("role","employee").eq("active",true).order("full_name")]);
 openModal("Nuevo mantenimiento",'<form onsubmit="saveMaintenance(event)"><div class="two"><div class="field"><label>Cliente</label><select id="mClient"><option value="">—</option>'+(clients.data||[]).map(x=>'<option value="'+x.id+'">'+esc(x.name)+'</option>').join("")+'</select></div><div class="field"><label>Propiedad / apartamento</label><select id="mProperty"><option value="">—</option>'+(props.data||[]).map(x=>'<option value="'+x.id+'">'+esc(x.name)+' · '+esc(x.code||"")+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Tipo</label><select id="mCategory"><option value="maintenance">Mantenimiento</option><option value="preventive">Preventivo</option><option value="corrective">Correctivo</option><option value="painting">Pintura</option><option value="electric">Electricidad</option><option value="hydraulic">Fontanería</option><option value="silicone">Silicona</option><option value="assembly">Montaje</option><option value="installation">Instalación</option><option value="other">Otros</option></select></div><div class="field"><label>Prioridad</label><select id="mPriority"><option value="normal">Normal</option><option value="low">Baja</option><option value="high">Alta</option><option value="urgent">Urgente</option></select></div></div><div class="field"><label>Título</label><input id="mTitle" required></div><div class="field"><label>Descripción</label><textarea id="mDescription"></textarea></div><div class="two"><div class="field"><label>Fecha y hora</label><input id="mScheduled" type="datetime-local"></div><div class="field"><label>Responsable</label><select id="mEmployee"><option value="">Sin asignar</option>'+(emps.data||[]).map(x=>'<option value="'+x.id+'">'+esc(x.full_name||x.email||"Funcionario")+' · '+esc(x.function_title||"")+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Coste estimado (€)</label><input id="mEstimated" type="number" min="0" step="0.01" value="0"></div><div class="field"><label>Coste real (€)</label><input id="mActual" type="number" min="0" step="0.01" value="0"></div></div><div class="field"><label>Notas</label><textarea id="mNotes"></textarea></div><button class="primary">Guardar mantenimiento</button></form>');
}
async function saveMaintenance(e,id=null){
 e.preventDefault();const data={client_id:$("mClient").value||null,property_id:$("mProperty").value||null,title:$("mTitle").value.trim(),category:$("mCategory").value,description:$("mDescription").value.trim()||null,priority:$("mPriority").value,status:$("mStatus")?.value||"open",scheduled_at:$("mScheduled").value?romanoMadridInputToDate($("mScheduled").value)?.toISOString()||null:null,assigned_employee_id:$("mEmployee").value||null,estimated_cost:Number($("mEstimated").value||0),actual_cost:Number($("mActual").value||0),notes:$("mNotes").value.trim()||null};if(!data.title){toast("Indique el título.");return}if(demoMode){window.__DEMO_MAINTENANCE=window.__DEMO_MAINTENANCE||[];window.__DEMO_MAINTENANCE.unshift({id:id||"demo-m-"+Date.now(),...data});closeModal();toast("Mantenimiento guardado en demo");maintenance();return}const q=id?await sb.from("maintenance_projects").update({...data,updated_at:new Date().toISOString()}).eq("id",id):await sb.from("maintenance_projects").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,created_by:currentUser.id,...data});if(q.error){toast(q.error.message);return}if(!id&&data.assigned_employee_id&&data.property_id&&data.client_id){const code="MNT-"+new Date().getFullYear()+"-"+String(Date.now()).slice(-6);const svc=await sb.from("services").insert({company_id:currentProfile.company_id,client_id:data.client_id,property_id:data.property_id,code,service_type:"mantenimiento",status:"scheduled",priority:data.priority||"normal",scheduled_at:data.scheduled_at,instructions:data.description||data.title,created_by:currentUser.id,supervisor_approved_at:new Date().toISOString(),accepted_at:null,tax_country:"ES",requested_items:[],additional_items:[],laundry_catalog:false,pricing:{maintenance_project:true}}).select("id").single();if(svc.error){closeModal();toast("Mantenimiento guardado, pero no se pudo crear el pedido: "+svc.error.message);maintenance();return}const asg=await sb.rpc("assign_service_employee",{p_service_id:svc.data.id,p_employee_id:data.assigned_employee_id,p_force:false});if(asg.error){closeModal();toast("Mantenimiento guardado, pero no se pudo enviar el pedido: "+asg.error.message);maintenance();return}}closeModal();toast(data.assigned_employee_id?"Mantenimiento guardado y pedido enviado. Debe aceptar el pedido.":"Mantenimiento guardado");maintenance();
}
async function editMaintenance(id){
 const q=demoMode?{data:(window.__DEMO_MAINTENANCE||[]).find(x=>x.id===id),error:null}:await sb.from("maintenance_projects").select("*").eq("id",id).single();if(q.error||!q.data){toast(q.error?.message||"Mantenimiento no encontrado.");return}const x=q.data,clients=(await sb.from("clients").select("id,name").order("name")).data||[],props=(await sb.from("properties").select("id,name,code").order("name")).data||[],emps=(await sb.from("profiles").select("id,full_name,email").eq("company_id",currentProfile.company_id).eq("role","employee").eq("active",true).order("full_name")).data||[];openModal("Editar mantenimiento",'<form onsubmit="saveMaintenance(event,\''+id+'\')"><div class="field"><label>Cliente</label><select id="mClient"><option value="">—</option>'+clients.map(v=>'<option value="'+v.id+'" '+(v.id===x.client_id?"selected":"")+'>'+esc(v.name)+'</option>').join("")+'</select></div><div class="field"><label>Propiedad / apartamento</label><select id="mProperty"><option value="">—</option>'+props.map(v=>'<option value="'+v.id+'" '+(v.id===x.property_id?"selected":"")+'>'+esc(v.name)+' · '+esc(v.code||"")+'</option>').join("")+'</select></div><div class="two"><div class="field"><label>Tipo</label><select id="mCategory">'+["maintenance","preventive","corrective","painting","electric","hydraulic","silicone","assembly","installation","other"].map(v=>'<option value="'+v+'" '+(v===x.category?"selected":"")+'>'+v+'</option>').join("")+'</select></div><div class="field"><label>Prioridad</label><select id="mPriority">'+["low","normal","high","urgent"].map(v=>'<option value="'+v+'" '+(v===x.priority?"selected":"")+'>'+v+'</option>').join("")+'</select></div></div><div class="field"><label>Título</label><input id="mTitle" value="'+esc(x.title)+'" required></div><div class="field"><label>Descripción</label><textarea id="mDescription">'+esc(x.description||"")+'</textarea></div><div class="two"><div class="field"><label>Estado</label><select id="mStatus">'+["open","scheduled","in_progress","completed","cancelled"].map(v=>'<option value="'+v+'" '+(v===x.status?"selected":"")+'>'+v+'</option>').join("")+'</select></div><div class="field"><label>Responsable</label><select id="mEmployee"><option value="">Sin asignar</option>'+emps.map(v=>'<option value="'+v.id+'" '+(v.id===x.assigned_employee_id?"selected":"")+'>'+esc(v.full_name||v.employee_code)+'</option>').join("")+'</select></div></div><div class="two"><div class="field"><label>Coste estimado</label><input id="mEstimated" type="number" value="'+Number(x.estimated_cost||0)+'"></div><div class="field"><label>Coste real</label><input id="mActual" type="number" value="'+Number(x.actual_cost||0)+'"></div></div><div class="field"><label>Notas</label><textarea id="mNotes">'+esc(x.notes||"")+'</textarea></div><button class="primary">Guardar cambios</button></form>');
}
async function renderMaintenancePremium(){return maintenance()}
async function quality(){
 const r=await sb.from("quality_checklists").select("id,service_id,checklist_type,score,passed,observations,completed_by,completed_at,created_at").order("created_at",{ascending:false}).limit(100);
 const svc=await sb.from("services").select("id,code,service_type,typology,status").order("scheduled_at",{ascending:false}).limit(100);
 const canWrite=["admin","supervisor","employee"].includes(role());
 let h='<div class="panel rpc-standard-panel"><div class="panel-head"><div><h3>Control de calidad</h3><div class="muted">Checklist por servicio · revisión · evidencia · trazabilidad</div></div>'+(canWrite?'<button class="btn gold" onclick="newQualityChecklist()">＋ Nuevo checklist</button>':'')+'</div>';
 h+=(r.error?'<div class="msg">'+esc(r.error.message)+'</div>':r.data?.length?'<div class="rpc-table-scroll"><table class="table rpc-standard-table"><thead><tr><th>Servicio</th><th>Tipo</th><th>Puntuación</th><th>Resultado</th><th>Observaciones</th><th>Fecha</th></tr></thead><tbody>'+r.data.map(x=>{
   const s=(svc.data||[]).find(z=>z.id===x.service_id);
   return '<tr><td><b>'+esc(s?.code||x.service_id.slice(0,8))+'</b></td><td>'+esc(x.checklist_type)+'</td><td>'+esc(x.score==null?'—':x.score+' / 100')+'</td><td><span class="status '+(x.passed?'approved':'urgent')+'">'+(x.passed?'Aprobado':'Revisión')+'</span></td><td>'+esc(x.observations||'—')+'</td><td>'+esc(x.completed_at?new Date(x.completed_at).toLocaleString('es-ES'):'—')+'</td></tr>'
 }).join('')+'</tbody></table></div>':'<div class="empty">No hay checklists registrados.</div>');
 h+='</div>';$("content").innerHTML=h;
}
async function newQualityChecklist(){
 const r=await sb.from("services").select("id,code,service_type,typology,status").order("scheduled_at",{ascending:false}).limit(100);
 openModal("Nuevo checklist de calidad",'<form onsubmit="saveQualityChecklist(event)"><div class="field"><label>Servicio</label><select id="qService" required>'+(r.data||[]).map(x=>'<option value="'+x.id+'">'+esc(x.code)+' · '+esc(x.service_type)+' · '+esc(x.typology||'')+'</option>').join('')+'</select></div><div class="two"><div class="field"><label>Tipo</label><select id="qType"><option value="standard">Estándar</option><option value="hotel_5_estrellas">Hotel 5 estrellas</option><option value="checkout">Check-out</option><option value="checkin">Check-in</option><option value="maintenance">Mantenimiento</option></select></div><div class="field"><label>Puntuación (0–100)</label><input id="qScore" type="number" min="0" max="100" step="1" value="100" required></div></div><div class="field"><label>Resultado</label><select id="qPassed"><option value="true">Aprobado</option><option value="false">Requiere revisión</option></select></div><div class="field"><label>Observaciones</label><textarea id="qObs" placeholder="Detalles encontrados, revisión, acciones correctivas..."></textarea></div><button class="primary">Guardar checklist</button></form>');
}
async function saveQualityChecklist(e){
 e.preventDefault();
 const score=Math.max(0,Math.min(100,Number($("qScore").value||0))),id=crypto.randomUUID(),completedAt=new Date().toISOString();
 const payload={id,service_id:$("qService").value,checklist_type:$("qType").value,score,passed:$("qPassed").value==="true",observations:$("qObs").value.trim()||null,completed_at:completedAt};
 if(!navigator.onLine){await queueOfflineMutation("quality_create",payload);closeModal();toast("Sin conexión · checklist guardado para sincronizar");return}
 const r=await sb.from("quality_checklists").insert({company_id:currentProfile.company_id,...payload,completed_by:currentUser.id});
 if(r.error){if(networkError(r.error)){await queueOfflineMutation("quality_create",payload);closeModal();toast("Red interrumpida · checklist puesto en cola")}else toast(r.error.message);return}
 closeModal();toast("Checklist guardado");quality();updateOfflineIndicator();
}
async function emergency(showHistory=false,searchTerm=""){
 const r=await sb.from("occurrences").select("id,service_id,property_id,service_type,category,priority,description,status,resolution,created_at,resolved_at").order("created_at",{ascending:false}).limit(1000);const allRows=r.data||[],todayMadrid=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()),needle=String(searchTerm||"").trim().toLocaleLowerCase("es");let rows=allRows;
 if(needle){const pids=[...new Set(allRows.map(x=>x.property_id).filter(Boolean))],sids=[...new Set(allRows.map(x=>x.service_id).filter(Boolean))];const [pr,sv]=await Promise.all([pids.length?sb.from("properties").select("id,name,code,address,client_id").in("id",pids):Promise.resolve({data:[]}),sids.length?sb.from("services").select("id,client_id,property_id").in("id",sids):Promise.resolve({data:[]})]);const pp=pr.data||[],ss=sv.data||[],cids=[...new Set([...pp.map(x=>x.client_id),...ss.map(x=>x.client_id)].filter(Boolean))],cc=cids.length?(await sb.from("clients").select("id,name").in("id",cids)).data||[]:[],pm0=new Map(pp.map(x=>[x.id,x])),sm0=new Map(ss.map(x=>[x.id,x])),cm0=new Map(cc.map(x=>[x.id,x]));rows=allRows.filter(x=>{const p=pm0.get(x.property_id),sv0=sm0.get(x.service_id),cl=cm0.get(p?.client_id||sv0?.client_id);return [cl?.name,p?.name,p?.code,p?.address,p?.city,x.description,x.service_type,x.category].some(v=>String(v||"").toLocaleLowerCase("es").includes(needle))})}else if(!showHistory){rows=allRows.filter(x=>new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(x.created_at))===todayMadrid)}
 const canWrite=["admin","supervisor","employee","maintenance_technician","client"].includes(role());let props=[],services=[],clients=[];
 if(rows.length){const pids=[...new Set(rows.map(x=>x.property_id).filter(Boolean))],sids=[...new Set(rows.map(x=>x.service_id).filter(Boolean))];const [pr,sv]=await Promise.all([pids.length?sb.from("properties").select("id,name,code,address,city,client_id").in("id",pids):Promise.resolve({data:[]}),sids.length?sb.from("services").select("id,code,client_id,property_id").in("id",sids):Promise.resolve({data:[]})]);props=pr.data||[];services=sv.data||[];const cids=[...new Set([...props.map(x=>x.client_id),...services.map(x=>x.client_id)].filter(Boolean))];if(cids.length)clients=(await sb.from("clients").select("id,name,email,phone,client_code").in("id",cids)).data||[]}
 const pm=new Map(props.map(x=>[x.id,x])),sm=new Map(services.map(x=>[x.id,x])),cm=new Map(clients.map(x=>[x.id,x]));let h=(role()==="admin"?'':'<div class="notice" style="margin-bottom:14px;border:2px solid #b00020;background:#fff0f0;color:#7a0015;padding:16px;border-radius:14px;font-weight:700"><div style="font-size:18px">🚨 EMERGENCIA 24H — PRIORIDAD ESPECIAL</div><div>Solo para trabajos urgentes fuera del horario normal: noche, madrugada, domingos y festivos. Consulte y gestione únicamente las incidencias que le hayan sido asignadas.</div></div>')+'<div class="panel"><div class="panel-head"><div><h3>Emergencia 24H · Incidencias</h3><div class="muted">Por defecto, se muestran las incidencias de hoy. Para consultar anteriores, pesquise por cliente, apartamento o dirección.</div></div>'+(canWrite?'<button class="btn gold" onclick="newEmergency()">＋ Registrar incidencia</button>':'')+'</div><form onsubmit="event.preventDefault();emergency(true,$("emergencySearch").value)" class="two" style="margin:12px 0"><div class="field"><label>Pesquisar histórico</label><input id="emergencySearch" placeholder="Cliente, apartamento o dirección" value="'+esc(searchTerm||"")+'"></div><div class="actions" style="align-self:end"><button class="btn gold" type="submit">Buscar</button><button class="btn" type="button" onclick="emergency(false,\'\')">Solo hoy</button><button class="btn" type="button" onclick="emergency(true,\'\')">Ver todo el histórico</button></div></form><div class="muted" style="margin-bottom:8px">'+(needle?'Resultados de búsqueda: '+rows.length:showHistory?'Histórico completo: '+rows.length:'Incidencias de hoy: '+rows.length)+'</div>';
 h+=(r.error?'<div class="msg">'+esc(r.error.message)+'</div>':rows.length?rows.map(x=>{const p=pm.get(x.property_id),s=sm.get(x.service_id),cl=cm.get(p?.client_id||s?.client_id);return '<div class="panel" style="margin-top:10px"><div class="panel-head"><div><strong>'+esc(cl?.name||"Cliente no identificado")+' · '+esc(p?.name||p?.code||"Apartamento no identificado")+'</strong><div class="muted">'+esc(p?.address||"Dirección no registrada")+(p?.city?" · "+esc(p.city):"")+'</div></div><span class="status '+(x.status==="open"?"urgent":"approved")+'">'+esc(x.status==="open"?"Pendiente de aceptación":x.status==="accepted"?"Recibido":"Resuelta")+'</span></div><div class="two"><div><small class="muted">Contacto cliente</small><div>'+esc(cl?.phone||"—")+' · '+esc(cl?.email||"—")+'</div></div><div><small class="muted">Referencia</small><div>'+esc(s?.code||"Sin servicio")+' · '+esc(x.service_type||x.category||"General")+' · '+esc(x.priority||"normal")+'</div></div></div><div style="margin-top:10px"><b>Problema</b><div>'+esc(x.description)+'</div></div><div class="muted" style="margin-top:8px">Creada: '+esc(new Date(x.created_at).toLocaleString("es-ES"))+(x.resolution?" · Resolución: "+esc(x.resolution):"")+'</div>'+(canManage()&&x.status==="open"?'<div class="actions" style="margin-top:8px"><button class="btn gold" onclick="acceptOccurrence(\''+x.id+'\')">✓ Aceptar como recibido</button></div>':"")+'</div>'}).join(""):'<div class="empty">No hay incidencias.</div>');h+='</div>';$("content").innerHTML=h;
}
async function newEmergency(){
 const currentRole=role();
 let props=[],clients=[],services=[],maintenanceEmployees=[];
 if(demoMode){
   props=DEMO_PROPERTIES||[]; clients=DEMO_CLIENTS||[]; services=(DEMO_SERVICES||[]).filter(x=>String(x.service_type||"").toLowerCase().includes("manten"));
 }else if(currentRole==="employee"){
   const ctx=await sb.rpc("employee_service_creation_context");
   if(ctx.error){toast("No se pudo cargar clientes y apartamentos para Emergencia 24H: "+ctx.error.message);return}
   clients=Array.isArray(ctx.data?.clients)?ctx.data.clients:[];
   props=Array.isArray(ctx.data?.properties)?ctx.data.properties:[];
   const sr=await sb.from("services").select("id,code,property_id,client_id,service_type,scheduled_at,assigned_employee_id,agreed_amount").eq("assigned_employee_id",currentUser.id).order("scheduled_at",{ascending:false}).limit(300);
   if(sr.error){toast(sr.error.message);return}
   services=(sr.data||[]).filter(x=>/manten|pint|electric|fontan|hydraulic|plumb/i.test(String(x.service_type||"").toLowerCase()));
 }else if(currentRole==="maintenance_technician"){
   const ctx=await sb.rpc("maintenance_technician_emergency_context");
   if(ctx.error){toast("No se pudo cargar clientes y apartamentos para Emergencia 24H: "+ctx.error.message);return}
   clients=Array.isArray(ctx.data?.clients)?ctx.data.clients:[];
   props=Array.isArray(ctx.data?.properties)?ctx.data.properties:[];
   const sr=await sb.from("services").select("id,code,property_id,client_id,service_type,scheduled_at,assigned_employee_id").eq("assigned_employee_id",currentUser.id).order("scheduled_at",{ascending:false}).limit(300);
   if(sr.error){toast(sr.error.message);return}
   services=(sr.data||[]).filter(x=>privateMaintenanceServiceType(x.service_type));
 }else{
   props=(await sb.from("properties").select("id,name,code,address,city,client_id").eq("company_id",currentProfile.company_id).order("name")).data||[];
   clients=(await sb.from("clients").select("id,name,email,phone,client_code").eq("company_id",currentProfile.company_id).order("name")).data||[];
   services=(await sb.from("services").select("id,code,property_id,client_id,service_type,scheduled_at,assigned_employee_id").eq("company_id",currentProfile.company_id).order("scheduled_at",{ascending:false}).limit(300)).data||[];
   const ep=(await sb.from("employee_profiles").select("profile_id,full_name,function_title").eq("company_id",currentProfile.company_id)).data||[];
   const pp=(await sb.from("profiles").select("id,full_name,email,role").eq("company_id",currentProfile.company_id).in("role",["employee","maintenance_technician"]).eq("active",true).order("full_name")).data||[];
   maintenanceEmployees=pp.map(p=>{const e=ep.find(x=>x.profile_id===p.id);return {...p,function_title:e?.function_title||""}}).filter(x=>{const t=String(x.function_title||"").toLowerCase();return /manten|maintenance|pint|electric|fontan|hidraul|hydraulic|silicone|montaje|instal/.test(t)});
   if(!maintenanceEmployees.length){const maintenanceEmployeeIds=new Set(services.filter(x=>String(x.service_type||"").toLowerCase().match(/manten|pint|electric|fontan|hydraulic/)).map(x=>x.assigned_employee_id).filter(Boolean));maintenanceEmployees=pp.filter(p=>maintenanceEmployeeIds.has(p.id)).map(p=>({...p,function_title:"Mantenimiento"}));}
 }
 const clientOptions=clients.map(x=>'<option value="'+esc(x.id)+'">'+esc(x.name)+' · '+esc(x.client_code||"")+'</option>').join("");
 window.__emergencyProps=props;
 const propertyOptions=props.map(p=>'<option value="'+p.id+'" data-client="'+esc(p.client_id||"")+'">'+esc(p.name||"Apartamento")+' · '+esc(p.code||"")+' · '+esc(p.address||"Sin dirección")+(p.city?" · "+esc(p.city):"")+'</option>').join("");
 const maintenanceServices=services.filter(x=>String(x.service_type||"").toLowerCase().includes("manten")||String(x.service_type||"").toLowerCase().includes("pint")||String(x.service_type||"").toLowerCase().includes("electric")||String(x.service_type||"").toLowerCase().includes("fontan")||String(x.service_type||"").toLowerCase().includes("hydraulic"));
 const serviceOptions=maintenanceServices.map(x=>{const p=props.find(v=>v.id===x.property_id),cl=clients.find(v=>v.id===x.client_id)||clients.find(v=>v.id===p?.client_id);return '<option value="'+x.id+'" data-property="'+esc(x.property_id||"")+'" data-client="'+esc((x.client_id||p?.client_id)||"")+'">'+esc(cl?.name||"Cliente no identificado")+' · '+esc(p?.name||p?.code||"Apartamento no identificado")+' · '+esc(p?.address||"Sin dirección")+' · '+esc(x.code||"Servicio")+" · "+esc(x.agreed_amount==null?"Tarifa por confirmar":Number(x.agreed_amount).toLocaleString("es-ES",{style:"currency",currency:"EUR"}))+'</option>'}).join("");
 const isClientEmergency=currentRole==="client";
 // No se permite asignar un técnico desde el formulario de emergencia.
 const emergencyAssignmentNotice='<div class="field"><label>Asignación del técnico</label><div class="panel" style="padding:12px;margin:0;background:#f7f0e4">La emergencia se enviará al Administrador y al Supervisor. Ellos deberán aceptar la solicitud y designar al técnico responsable.</div><input type="hidden" id="eEmployee" value=""></div>';
 const clientField=currentRole==="client"
   ? '<input id="eClient" value="'+esc(currentProfile?.full_name||currentUser?.email||"Cliente")+'" readonly>'
   : '<select id="eClient" onchange="filterEmergencyProperties()"><option value="">Seleccione el cliente</option>'+clientOptions+'</select>';
 const typeOptions='<option value="">Seleccione el tipo de servicio</option><option value="limpieza">Limpieza urgente</option><option value="mantenimiento">Mantenimiento</option><option value="reparacion">Reparación extraordinaria</option><option value="pintura">Pintura</option><option value="electricidad">Electricidad</option><option value="fontaneria">Fontanería</option><option value="hidraulica">Hidráulica</option><option value="silicona">Silicona</option><option value="montaje">Montaje / instalación</option><option value="otros">Otros trabajos / artículos</option>';
 openModal("Emergencia 24H · Mantenimiento",'<form onsubmit="return false;"><div class="two"><div class="field"><label>Cliente</label>'+clientField+'</div><div class="field"><label>Apartamento / propiedad</label><select id="eProperty" required><option value="">Seleccione el apartamento</option>'+propertyOptions+'</select></div></div><div class="two"><div class="field"><label>Tipo de servicio</label><select id="eType" required>'+typeOptions+'</select></div><div class="field"><label>Servicio de mantenimiento relacionado <small>(opcional)</small></label><select id="eService" onchange="syncEmergencyFromService(this.value)"><option value="">Sin servicio relacionado</option>'+serviceOptions+'</select></div></div><div class="two">'+emergencyAssignmentNotice+'<div class="field"><label>Tarifa de urgencia 24H</label><select id="eRate"><option value="emergency" data-rate="60">Urgencia 24H · 60 €/hora</option><option value="night" data-rate="80">Noche / madrugada · 80 €/hora</option><option value="holiday" data-rate="90">Domingos / festivos · 90 €/hora</option></select></div></div><div class="field"><label>Descripción del problema</label><textarea id="eDesc" required></textarea></div><div class="field"><label>Fotos / vídeos de la emergencia</label><input id="eEmergencyMedia" type="file" multiple accept="image/*,video/*"><small class="muted">Puede adjuntar fotos o vídeos para documentar la incidencia.</small></div><button type="button" class="primary" onclick="return saveEmergencyFromButton(this)">Enviar emergencia 24H de mantenimiento</button></form>');
 if($("eClient")?.tagName==="SELECT")filterEmergencyProperties();

 // No seleccionar un servicio automáticamente: el usuario debe elegirlo explícitamente si corresponde.
}
async function filterEmergencyProperties(){
 const clientId=$("eClient")?.value||"",sel=$("eProperty");if(!sel)return;
 let props=window.__emergencyProps||[];
 let rows=clientId?props.filter(p=>String(p.client_id||"")===String(clientId)):[];
 // Re-query the selected client's properties when the local context is incomplete.
 if(clientId&&!rows.length&&!demoMode){
  const q=await sb.from("properties").select("id,name,code,address,city,client_id").eq("company_id",currentProfile.company_id).eq("client_id",clientId).order("name");
  if(!q.error&&Array.isArray(q.data)){rows=q.data;window.__emergencyProps=[...props.filter(p=>String(p.client_id||"")!==String(clientId)),...rows];}
 }
 const previous=sel.value;
 sel.innerHTML="<option value=''>"+(clientId?(rows.length?"Selecione o apartamento":"Este cliente não tem apartamentos registados — confirme o vínculo do imóvel ao cliente"):"Selecione primeiro o cliente")+"</option>"+rows.map(p=>"<option value='"+p.id+"' data-client='"+esc(p.client_id||"")+"'>"+esc(p.name||"Apartamento")+" · "+esc(p.code||"")+" · "+esc(p.address||"Sem endereço")+(p.city?" · "+esc(p.city):"")+"</option>").join("");
 if(rows.some(p=>p.id===previous))sel.value=previous;
 const serviceSel=$("eService");
 if(serviceSel){const serviceOpts=Array.from(serviceSel.options);serviceOpts.forEach((o,i)=>{if(i===0){o.hidden=false;return}o.hidden=!!clientId&&String(o.dataset.client||"")!==String(clientId);if(o.hidden&&o.selected)serviceSel.value="";});}
}
function emergencyTypeFromService(value){
 const t=String(value||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 if(t.includes("fontan")||t.includes("plumb"))return "fontaneria";
 if(t.includes("hidraul")||t.includes("hydraulic"))return "hidraulica";
 if(t.includes("electric"))return "electricidad";
 if(t.includes("pint"))return "pintura";
 if(t.includes("silicon"))return "silicona";
 if(t.includes("montaj")||t.includes("instal"))return "montaje";
 if(t.includes("repar"))return "reparacion";
 return "mantenimiento";
}
function syncEmergencyFromService(serviceId){
 const sel=$("eService"),opt=sel?.options[sel.selectedIndex];if(!opt)return;
 const pid=opt.dataset.property||"",cid=opt.dataset.client||"";
 if(cid&&$("eClient")&&$("eClient").tagName==="SELECT"){$("eClient").value=cid;filterEmergencyProperties()}
 if(pid&&$("eProperty")){$("eProperty").value=pid}
 const serviceText=opt.textContent||"";
 if($("eType"))$("eType").value=emergencyTypeFromService(serviceText);
}
async function uploadEmergencyMedia(occurrenceId,files){
 const list=Array.from(files||[]);if(!list.length)return;
 for(const file of list){
   if(!/^(image|video)\//.test(file.type||""))continue;
   if(file.size>25*1024*1024){toast("Un archivo supera el límite de 25 MB y no fue subido.");continue}
   const safe=(file.name||"emergency").replace(/[^a-zA-Z0-9._-]+/g,"_");
   const path=currentProfile.company_id+"/"+currentUser.id+"/occurrences/"+occurrenceId+"/"+crypto.randomUUID()+"-"+safe;
   const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type||undefined});
   if(up.error){toast("No se pudo subir "+file.name+": "+up.error.message);continue}
   const type=(file.type||"").startsWith("video/")?"video":"photo";
   const ins=await sb.from("occurrence_media").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,occurrence_id:occurrenceId,uploaded_by:currentUser.id,media_type:type,file_name:file.name,storage_path:path});
   if(ins.error)toast("Archivo subido pero no se pudo registrar la evidencia: "+ins.error.message);
 }
}
function saveEmergencyFromButton(button){
 try {
  if(!button){toast("Botão de emergência não encontrado.");return}
  const form=button.closest("form");
  if(!form){toast("Formulário de emergência não encontrado.");return}
  const fakeEvent={preventDefault:function(){},stopPropagation:function(){},submitter:button,target:form};
  return saveEmergency(fakeEvent);
 } catch(err) {
  console.error("saveEmergencyFromButton failed",err);
  toast("Falha ao iniciar a emergência: "+(err?.message||String(err)));
 }
}
async function saveEmergency(e){
 if(e){e.preventDefault();e.stopPropagation()}
 const submitButton=e?.submitter||e?.target?.querySelector('button[type="submit"],button.primary');
 if(submitButton){if(submitButton.dataset.saving==="1")return;submitButton.dataset.saving="1";submitButton.disabled=true;submitButton.dataset.originalText=submitButton.textContent;submitButton.textContent="A enviar emergência…"}
 try {
 const propertyId=$("eProperty")?.value||null,serviceId=$("eService")?.value||null,employeeId=$("eEmployee")?.value||null,serviceType=$("eType")?.value||null,priority=$("ePriority")?.value||"urgent",description=$("eDesc")?.value.trim()||"";
 const selectedClientId=$("eClient")?.tagName==="SELECT"?($("eClient")?.value||null):null;
 const clientRequest=role()==="client";
 if(!propertyId||!serviceType||!description){toast("Seleccione cliente, apartamento, tipo de servicio y describa la emergencia.");return}
 if(serviceId){
   const s=await sb.from("services").select("id,property_id,client_id,assigned_employee_id,service_type").eq("id",serviceId).maybeSingle();
   if(s.error){toast(s.error.message);return}
   if(!s.data){toast("Servicio de mantenimiento no encontrado.");return}
   const type=String(s.data.service_type||"").toLowerCase();
   if(!(type.includes("manten")||type.includes("pint")||type.includes("electric")||type.includes("fontan")||type.includes("hydraulic"))){toast("La emergencia 24H solo admite servicios de mantenimiento.");return}
   if(s.data.property_id!==propertyId){toast("El servicio seleccionado no pertenece a ese apartamento.");return}
   if(["employee","maintenance_technician"].includes(role())&&s.data.assigned_employee_id!==currentUser.id){toast("Solo puede registrar la emergencia del mantenimiento que tiene asignado.");return}
   const relatedType=String(s.data.service_type||"").toLowerCase();
   if(serviceType!=="mantenimiento" && !relatedType.includes(serviceType.replace("fontaneria","fontan").replace("hidraulica","hydraulic"))){toast("El tipo de servicio no coincide con el servicio relacionado.");return}
 }
 let propertyRecord=null;
 const currentRole=role();
 if(currentRole==="maintenance_technician"){
   const ctx=await sb.rpc("maintenance_technician_emergency_context");
   if(ctx.error){toast("No se pudo validar el apartamento: "+ctx.error.message);return}
   propertyRecord=(Array.isArray(ctx.data?.properties)?ctx.data.properties:[]).find(p=>String(p.id)===String(propertyId))||null;
 }else if(currentRole==="employee"){
   const ctx=await sb.rpc("employee_emergency_context");
   if(ctx.error){toast("No se pudo validar el apartamento: "+ctx.error.message);return}
   propertyRecord=(Array.isArray(ctx.data?.properties)?ctx.data.properties:[]).find(p=>String(p.id)===String(propertyId))||null;
 }else{
   const pr=await sb.from("properties").select("id,client_id").eq("id",propertyId).eq("company_id",currentProfile.company_id).maybeSingle();
   if(pr.error){toast(pr.error.message);return}
   propertyRecord=pr.data||null;
 }
 if(!propertyRecord){toast("Apartamento no encontrado.");return}
 const clientId=propertyRecord.client_id||null;
 if(!clientId){toast("El apartamento no está vinculado a un cliente.");return}
 if(selectedClientId&&selectedClientId!==clientId){toast("El apartamento seleccionado no pertenece al cliente elegido.");return}
 
 if(clientRequest&&employeeId){toast("El cliente não pode designar funcionários; a solicitação será enviada ao Admin e ao Supervisor.");return}
 const rateKey=$("eRate")?.value||"emergency",hourlyRate=Number($("eRate")?.selectedOptions?.[0]?.dataset?.rate||60);const payload={id:crypto.randomUUID(),service_id:serviceId,property_id:propertyId,assigned_employee_id:null,service_type:serviceType,category:serviceType==="limpieza"?"cleaning":"maintenance",priority:"urgent",description:description+"\n\n🚨 EMERGENCIA 24H · TARIFA ESPECIAL: "+hourlyRate+" €/hora ("+rateKey+")"+(clientRequest?"\n\nPendiente de aceptación y asignación por Admin/Supervisor.":""),status:"open"};
 if(!navigator.onLine){await queueOfflineMutation("occurrence_create",payload);closeModal();toast("Sin conexión · emergencia guardada para sincronizar");return}
 const r=await sb.from("occurrences").insert({company_id:currentProfile.company_id,created_by:currentUser.id,...payload}).select("id").single();
 if(r.error){if(networkError(r.error)){await queueOfflineMutation("occurrence_create",payload);closeModal();toast("Red interrumpida · emergencia puesta en cola")}else toast(r.error.message);return}
 if(r.data?.id)await uploadEmergencyMedia(r.data.id,$("eEmergencyMedia")?.files||[]);
 {
  const admins=await sb.from("profiles").select("id").eq("company_id",currentProfile.company_id).in("role",["admin","supervisor"]).eq("active",true);
  if(admins.error){toast("Solicitud creada, pero no se pudo consultar Admin/Supervisor para notificar: "+admins.error.message)}else if(admins.data?.length){
   const notices=admins.data.map(p=>({company_id:currentProfile.company_id,recipient_id:p.id,title:"🚨 Emergência 24H aguardando aceitação",body:"Nova solicitação do cliente. Abra Emergências 24H para aceitar e atribuir o técnico.",severity:"urgent",related_object_type:"occurrence",related_object_id:r.data.id}));
   const nr=await sb.from("notifications").insert(notices);if(nr.error)toast("Solicitação criada; aviso ao Admin/Supervisor falhou: "+nr.error.message);
  }
 }
 closeModal();toast("Emergência 24H enviada automaticamente ao Admin e ao Supervisor para atribuição do técnico.");emergency();updateOfflineIndicator();
 } catch(err) { console.error("saveEmergency failed",err); toast("Não foi possível enviar a emergência: "+(err?.message||String(err))); } finally { if(submitButton&&submitButton.isConnected){submitButton.disabled=false;submitButton.dataset.saving="0";submitButton.textContent=submitButton.dataset.originalText||"Enviar emergência 24H de manutenção";} }
}
async function decideServiceAdvance(id,approved){
 const resolution=approved?"Adelanto aprobado por supervisión/admin":"Adelanto rechazado por supervisión/admin";
 const r=await sb.from("occurrences").update({status:approved?"approved":"rejected",resolution,resolved_at:new Date().toISOString()}).eq("id",id);
 if(r.error){toast(r.error.message);return}
 const occ=await sb.from("occurrences").select("created_by").eq("id",id).single();
 if(occ.data?.created_by){
  await sb.from("notifications").insert({company_id:currentProfile.company_id,recipient_id:occ.data.created_by,title:approved?"Adelanto aprobado":"Adelanto rechazado",body:resolution,severity:approved?"normal":"high"});
 }
 toast(approved?"Adelanto aprobado":"Adelanto rechazado");emergency();
}
async function resolveEmergency(id){
 const resolution=prompt("Resolución / acción realizada:");if(!resolution)return;
 const payload={occurrence_id:id,resolution:resolution.trim(),resolved_at:new Date().toISOString()};
 if(!navigator.onLine){await queueOfflineMutation("occurrence_resolve",payload);toast("Sin conexión · resolución guardada para sincronizar");return}
 const r=await sb.from("occurrences").update({status:"resolved",resolution:payload.resolution,resolved_at:payload.resolved_at}).eq("id",id);
 if(r.error){if(networkError(r.error)){await queueOfflineMutation("occurrence_resolve",payload);toast("Red interrumpida · resolución puesta en cola")}else toast(r.error.message);return}
 toast("Incidencia resuelta");emergency();updateOfflineIndicator()
}
async function requestServiceAdvance(serviceId){
 const isDemo=demoMode;
 let s,p,clientName=currentProfile?.full_name||currentUser?.email||"Cliente";
 if(isDemo){
   s=DEMO_SERVICES.find(x=>x.id===serviceId);if(!s){toast("Servicio demo no encontrado");return}
   p=DEMO_PROPERTIES.find(x=>x.id===s.property_id);
 }else{
   const sr=await sb.from("services").select("id,code,property_id,service_type,scheduled_at,status,client_id").eq("id",serviceId).single();
   if(sr.error){toast(sr.error.message);return}s=sr.data;
   if(["completed","cancelled"].includes(s.status)){toast("Este servicio ya no admite cambios de horario.");return}
   const pr=await sb.from("properties").select("id,name,code").eq("id",s.property_id).single();
   if(pr.error){toast(pr.error.message);return}p=pr.data;
   const cr=await sb.from("clients").select("name").eq("id",s.client_id).maybeSingle();clientName=cr.data?.name||clientName;
 }
 const now=new Date(),scheduled=s?.scheduled_at?new Date(s.scheduled_at):null;
 if(!scheduled||Number.isNaN(scheduled.getTime())){toast("Este servicio no tiene una hora válida.");return}
 if(window.__advanceClockTimer){clearInterval(window.__advanceClockTimer);window.__advanceClockTimer=null}
 window.__advanceArrivalInstant=scheduled;
 const defaultDesired=scheduled.getTime()>now.getTime()?new Date(scheduled.getTime()-60*60000):new Date(now.getTime()+60*60000);
 const updateClock=()=>{const el=$("advSpainClock");if(el)el.textContent=romanoMadridLabel(new Date())+" · España (Europe/Madrid)"};
 openModal("Solicitar cambio de horario",
  '<form onsubmit="saveServiceAdvance(event,&#39;'+esc(serviceId)+'&#39;)">'+
  '<div class="notice"><strong>Hora actual de España</strong><div id="advSpainClock" style="font-size:20px;font-weight:800;margin-top:5px">'+esc(romanoMadridLabel(now))+' · España (Europe/Madrid)</div><small>La hora se calcula siempre con Europe/Madrid, independientemente del reloj del iPad/iPhone.</small></div>'+
  '<div class="notice" style="margin-top:12px"><strong>Horario actual del servicio:</strong> '+esc(romanoMadridLabel(scheduled))+'<br><strong>Apartamento:</strong> '+esc(p?.name||p?.code||"—")+'<br><strong>Servicio:</strong> '+esc(s?.code||"—")+' · '+esc(s?.service_type||"—")+'</div>'+
  '<div class="field"><label>Hora de entrada del huésped</label><input id="advRequestedFor" type="datetime-local" value="'+romanoMadridInputValue(defaultDesired)+'" required><small class="muted">Indique únicamente la hora en que el huésped desea entrar. El horario se interpreta siempre como hora de España.</small></div>'+
  '<div class="field"><label>Urgencia</label><select id="advPriority"><option value="normal">Normal</option><option value="high">Alta</option><option value="urgent">Urgente</option></select></div>'+
  '<div class="field"><label>Motivo</label><textarea id="advReason" required placeholder="Explique por qué necesita cambiar el horario..."></textarea></div>'+
  '<div class="field"><label>Foto / vídeo / áudio (opcional)</label><input id="advFiles" type="file" accept="image/*,video/*,audio/*" multiple><small class="muted">Hasta 5 archivos. Se guardan de forma privada vinculados al servicio.</small></div>'+
  '<button class="primary">Enviar solicitud</button></form>');
 updateClock();
 window.__advanceClockTimer=setInterval(updateClock,1000);
}
function setAdvanceOffset(minutes){
 const input=$("advRequestedFor");if(!input)return;
 const base=window.__advanceArrivalInstant;
 if(base){
   const d=new Date(base.getTime()+Number(minutes||0)*60000);
   if(d.getTime()>Date.now())input.value=romanoMadridInputValue(d);
   else input.value=romanoMadridInputValue(new Date(Date.now()+60000));
   return;
 }
 const parsed=romanoMadridInputToDate(input.value);if(!parsed)return;
 const d=new Date(parsed.getTime()+Number(minutes||0)*60000);
 input.value=romanoMadridInputValue(d.getTime()>Date.now()?d:new Date(Date.now()+60000));
}
async function uploadChangeRequestMedia(serviceId,requestId,files){
 const attachments=[];
 for(const file of Array.from(files||[]).slice(0,5)){
   if(file.size>50*1024*1024)throw new Error("El archivo "+file.name+" supera el límite de 50 MB.");
   const safe=file.name.replace(/[^a-zA-Z0-9._-]+/g,"_");
   const path=currentProfile.company_id+"/"+serviceId+"/"+requestId+"/"+crypto.randomUUID()+"-"+safe;
   const up=await sb.storage.from("service-media").upload(path,file,{contentType:file.type||undefined,cacheControl:"3600",upsert:false});
   if(up.error)throw up.error;
   const mediaType=(file.type||"").startsWith("video/")?"video":(file.type||"").startsWith("audio/")?"audio":"image";
   const mr=await sb.from("service_media").insert({company_id:currentProfile.company_id,service_id:serviceId,uploaded_by:currentUser.id,media_type:mediaType,storage_path:path,file_name:file.name,mime_type:file.type||null,size_bytes:file.size}).select("id").single();
   if(mr.error)throw mr.error;
   attachments.push({media_id:mr.data.id,file_name:file.name,media_type:mediaType,storage_path:path,mime_type:file.type||null,size_bytes:file.size});
 }
 return attachments;
}
async function saveServiceAdvance(e,serviceId){
 e.preventDefault();
 const requestedForValue=$("advRequestedFor")?.value,reason=$("advReason")?.value.trim(),priority=$("advPriority")?.value||"normal",files=$("advFiles")?.files||[];
 if(!requestedForValue||!reason){toast("Informe el nuevo horario y el motivo.");return}
 const requestedFor=romanoMadridInputToDate(requestedForValue);
 if(!requestedFor||Number.isNaN(requestedFor.getTime())){toast("Informe un horario válido de España.");return}
 let service=null;
 if(demoMode){
   service=DEMO_SERVICES.find(x=>x.id===serviceId);
   if(!service){toast("Servicio demo no encontrado");return}
 }else{
   const sr=await sb.from("services").select("id,property_id,scheduled_at,status,service_type").eq("id",serviceId).single();
   if(sr.error){toast(sr.error.message);return}
   service=sr.data;
 }
 const scheduledFor=service?.scheduled_at?new Date(service.scheduled_at):null,now=new Date();
 if(!scheduledFor||Number.isNaN(scheduledFor.getTime())){toast("Este servicio no tiene una hora válida.");return}
 if(["completed","cancelled"].includes(service.status)){toast("Este servicio ya no admite cambios de horario.");return}
 if(requestedFor.getTime()<=now.getTime()){toast("El nuevo horario debe ser futuro según la hora de España.");return}
 if(requestedFor.getTime()===scheduledFor.getTime()){toast("El nuevo horario debe ser diferente al horario actual.");return}
 if(files.length>5){toast("Puede adjuntar hasta 5 archivos.");return}
 if(demoMode){
   const s=service,p=DEMO_PROPERTIES.find(x=>x.id===s.property_id);
   DEMO_CHANGE_REQUESTS.unshift({id:crypto.randomUUID(),service_id:serviceId,property_id:s.property_id,requested_by:currentUser?.id||"demo-client",request_type:"checkin_advance",requested_for:requestedFor.toISOString(),notes:reason,status:"requested",priority,attachments:Array.from(files).map(f=>({file_name:f.name,media_type:(f.type||"").split("/")[0]})),created_at:new Date().toISOString(),service_code:s.code,property_name:p?.name});
   if(window.__advanceClockTimer){clearInterval(window.__advanceClockTimer);window.__advanceClockTimer=null}
   closeModal();toast("Solicitud de cambio enviada · queda en análisis");renderServiceChangeRequests();return;
 }
 const existing=await sb.from("service_change_requests").select("id").eq("service_id",serviceId).eq("request_type","checkin_advance").eq("status","requested").limit(1);
 if(existing.data?.length){toast("Ya existe una solicitud de cambio de horario pendiente para este servicio.");return}
 const requestId=crypto.randomUUID();let attachments=[];
 try{
   if(files.length)attachments=await uploadChangeRequestMedia(serviceId,requestId,files);
   const r=await sb.from("service_change_requests").insert({id:requestId,company_id:currentProfile.company_id,service_id:serviceId,property_id:service.property_id,requested_by:currentUser.id,request_type:"checkin_advance",requested_for:requestedFor.toISOString(),notes:reason,status:"requested",priority,attachments});
   if(r.error)throw r.error;
 }catch(err){toast(err.message||"No fue posible enviar la solicitud.");return}
 if(window.__advanceClockTimer){clearInterval(window.__advanceClockTimer);window.__advanceClockTimer=null}
 closeModal();toast("Solicitud de cambio enviada · supervisor y administrador fueron notificados");openPage("change_requests");
}
function serviceChangeStatusLabel(status){return {requested:"Solicitado · En análisis",approved:"Aprobado",rejected:"Rechazado",cancelled:"Cancelado"}[status]||status}
function serviceChangePriorityLabel(priority){return {normal:"Normal",high:"Alta",urgent:"Urgente"}[priority]||priority}
async function renderServiceChangeRequests(){
 if(demoMode){
   const rows=DEMO_CHANGE_REQUESTS;
   $("content").innerHTML='<div class="panel"><div class="panel-head"><div><h3>Solicitudes de cambio de horario</h3><div class="muted">Flujo de demostración · sin escritura en producción</div></div></div>'+
   (rows.length?rows.map(x=>'<div class="panel" style="margin-top:10px"><div class="panel-head"><div><strong>'+esc(x.service_code||"Servicio")+'</strong><div class="muted">'+esc(x.property_name||"Apartamento")+'</div></div><span class="status urgent">'+esc(serviceChangeStatusLabel(x.status))+'</span></div><div class="two"><div><small class="muted">Nuevo horario</small><p>'+esc(new Date(x.requested_for).toLocaleString("es-ES"))+'</p></div><div><small class="muted">Urgencia</small><p>'+esc(serviceChangePriorityLabel(x.priority))+'</p></div></div><p>'+esc(x.notes||"—")+'</p></div>').join(""):'<div class="empty">No hay solicitudes.</div>')+'</div>';
   return;
 }
 const q=await sb.from("service_change_requests").select("id,service_id,property_id,requested_by,request_type,requested_for,notes,status,priority,attachments,reviewed_by,reviewed_at,created_at,updated_at").order("created_at",{ascending:false}).limit(100);
 if(q.error){$("content").innerHTML='<div class="panel"><div class="msg">'+esc(q.error.message)+'</div></div>';return}
 const rows=q.data||[],serviceIds=[...new Set(rows.map(x=>x.service_id).filter(Boolean))],propertyIds=[...new Set(rows.map(x=>x.property_id).filter(Boolean))],profileIds=[...new Set(rows.map(x=>x.requested_by).filter(Boolean))];
 const [sr,pr,cr]=await Promise.all([
   serviceIds.length?sb.from("services").select("id,code,service_type,scheduled_at,status").in("id",serviceIds):Promise.resolve({data:[]}),
   propertyIds.length?sb.from("properties").select("id,name,code").in("id",propertyIds):Promise.resolve({data:[]}),
   profileIds.length?sb.from("profiles").select("id,full_name,email").in("id",profileIds):Promise.resolve({data:[]})
 ]);
 const services=Object.fromEntries((sr.data||[]).map(x=>[x.id,x])),props=Object.fromEntries((pr.data||[]).map(x=>[x.id,x])),profiles=Object.fromEntries((cr.data||[]).map(x=>[x.id,x]));
 const canManageChange=["admin","supervisor"].includes(role());
 let h='<div class="panel"><div class="panel-head"><div><h3>Solicitudes de cambio de horario</h3><div class="muted">'+(role()==="client"?"Acompanhe sus solicitações de cambio de horario.":"Solicitudes recibidas para análisis y decisión de horario.")+'</div></div></div>';
 h+=rows.length?rows.map(x=>{
   const s=services[x.service_id],p=props[x.property_id],u=profiles[x.requested_by],att=Array.isArray(x.attachments)?x.attachments:[];
   const actions=canManageChange&&x.status==="requested"?'<div class="actions" style="margin-top:12px"><button class="btn gold" onclick="acceptServiceChangeRequest(\''+x.id+'\')">✓ Aceptar pedido</button><button class="btn" onclick="decideServiceChangeRequest(\''+x.id+'\',false)">✕ Rechazar</button></div>':"";
   return '<div class="panel" style="margin-top:10px"><div class="panel-head"><div><strong>'+esc(s?.code||"Servicio")+'</strong><div class="muted">'+esc(p?.name||p?.code||"Apartamento")+' · '+esc(u?.full_name||u?.email||"Cliente")+'</div></div><span class="status '+(x.status==="requested"?"urgent":x.status==="approved"?"approved":x.status==="rejected"?"rejected":"")+'">'+esc(serviceChangeStatusLabel(x.status))+'</span></div>'+
   '<div class="two"><div><small class="muted">Horario actual</small><p>'+esc(s?.scheduled_at?romanoMadridLabel(s.scheduled_at):"—")+'</p></div><div><small class="muted">Nuevo horario solicitado</small><p><strong>'+esc(new Date(x.requested_for).toLocaleString("es-ES"))+'</strong></p></div><div><small class="muted">Urgencia</small><p>'+esc(serviceChangePriorityLabel(x.priority))+'</p></div><div><small class="muted">Servicio</small><p>'+esc(s?.service_type||"—")+'</p></div></div>'+
   '<div class="field"><label>Motivo / emergencia</label><div class="notice">'+esc(x.notes||"—")+'</div></div>'+
   '<div class="muted">Adjuntos: '+att.length+(att.length?" · "+att.map(a=>esc(a.file_name)).join(", "):" · ninguno")+'</div>'+actions+'</div>';
 }).join(""):'<div class="empty">No hay solicitudes de cambio de horario.</div>';
 h+='</div>';$("content").innerHTML=h;
}
async function acceptServiceChangeRequest(id){
 if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede aceptar.");return}
 const r=await sb.rpc("admin_accept_service_change_request",{p_request_id:id});
 if(r.error){toast("No se pudo aceptar: "+r.error.message);return}
 toast("✓ Pedido recibido. Queda pendiente de programación.");
 renderServiceChangeRequests();
}
async function acceptOccurrence(id){
 if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede aceptar.");return}
 const r=await sb.rpc("admin_accept_occurrence",{p_occurrence_id:id});
 if(r.error){toast("No se pudo aceptar: "+r.error.message);return}
 toast("✓ Incidencia recibida. Queda pendiente de designación a mantenimiento.");
 renderEmergencyPremium();
}
async function decideServiceChangeRequest(id,approved){
 if(!["admin","supervisor"].includes(role())){toast("Solo Admin/Supervisor puede decidir.");return}
 const q=await sb.from("service_change_requests").select("id,service_id,requested_for,status").eq("id",id).single();
 if(q.error){toast(q.error.message);return}
 if(q.data.status!=="requested"){toast("Esta solicitud ya fue decidida.");return}
 const status=approved?"approved":"rejected",now=new Date().toISOString();
 const r=await sb.from("service_change_requests").update({status,reviewed_by:currentUser.id,reviewed_at:now,updated_at:now}).eq("id",id).eq("status","requested");
 if(r.error){toast(r.error.message);return}
 if(approved){
   const s=await sb.from("services").update({scheduled_at:q.data.requested_for,updated_at:now}).eq("id",q.data.service_id);
   if(s.error){await sb.from("service_change_requests").update({status:"requested",reviewed_by:null,reviewed_at:null,updated_at:new Date().toISOString()}).eq("id",id);toast("No fue posible cambiar el horario del servicio: "+s.error.message);return}
 }
 toast(approved?"Cambio aprobado · horario del servicio actualizado":"Solicitud rechazada");renderServiceChangeRequests();
}
async function startServiceGPS(serviceId){
 if(!navigator.geolocation){toast("El navegador no permite geolocalización.");return}
 if(window.__romanoWatchId!=null)navigator.geolocation.clearWatch(window.__romanoWatchId);
 const push=async pos=>{
   const payload={id:crypto.randomUUID(),service_id:serviceId,latitude:pos.coords.latitude,longitude:pos.coords.longitude,accuracy_m:pos.coords.accuracy,recorded_at:new Date().toISOString()};
   if(!navigator.onLine){await queueOfflineMutation("location_insert",payload);return}
   const r=await sb.from("employee_locations").insert({company_id:currentProfile.company_id,profile_id:currentUser.id,...payload});
   if(r.error){if(networkError(r.error)){await queueOfflineMutation("location_insert",payload)}else toast(r.error.message)}
 };
 navigator.geolocation.getCurrentPosition(push,()=>toast("No fue posible obtener la ubicación."),{enableHighAccuracy:true,timeout:10000,maximumAge:0});
 window.__romanoWatchId=navigator.geolocation.watchPosition(push,()=>{}, {enableHighAccuracy:true,maximumAge:15000,timeout:20000});
 toast("GPS del servicio activado");
}
function stopServiceGPS(){if(window.__romanoWatchId!=null){navigator.geolocation.clearWatch(window.__romanoWatchId);window.__romanoWatchId=null;toast("GPS del servicio detenido")}}
async function renderQualityPremium(){return quality()}
async function renderEmergencyPremium(){return emergency()}
async function openEmergencyRecord(id){
 const q=await sb.from("occurrences").select("id,service_id,property_id,service_type,category,priority,description,status,resolution,created_at,created_by,assigned_employee_id,accepted_at,started_at,finished_at").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error||!q.data){toast("No se pudo abrir la emergencia: "+(q.error?.message||"registro no encontrado"));return}
 const x=q.data;let p=null,cl=null,creator=null,worker=null;
 if(x.property_id){const pr=await sb.from("properties").select("id,name,code,address,city,client_id").eq("id",x.property_id).maybeSingle();p=pr.data;if(p?.client_id){const cr=await sb.from("clients").select("name,phone,email").eq("id",p.client_id).maybeSingle();cl=cr.data}}
 if(x.created_by){const cr=await sb.from("profiles").select("full_name").eq("id",x.created_by).maybeSingle();creator=cr.data?.full_name}
 if(x.assigned_employee_id){const wr=await sb.from("profiles").select("full_name").eq("id",x.assigned_employee_id).maybeSingle();worker=wr.data?.full_name}
 const isAssignedWorker=x.assigned_employee_id===currentUser.id&&["employee","maintenance_technician"].includes(role());
 const timeline='<div class="panel" style="margin-top:10px"><h3>Control de tiempo</h3><div>Creada: <b>'+esc(romanoMadridLabel(x.created_at))+'</b></div><div>Aceptada por el funcionario: <b>'+esc(x.accepted_at?romanoMadridLabel(x.accepted_at):"Pendiente de aceptación")+'</b></div><div>Inicio del trabajo: <b>'+esc(x.started_at?romanoMadridLabel(x.started_at):"No iniciado")+'</b></div><div>Finalización: <b>'+esc(x.finished_at?romanoMadridLabel(x.finished_at):"No finalizado")+'</b></div>'+(x.started_at&&x.finished_at?'<div style="margin-top:8px;font-size:18px"><b>Tiempo trabajado: '+esc((Math.max(0,new Date(x.finished_at)-new Date(x.started_at))/3600000).toFixed(2).replace(".",","))+' h</b><br><b>Importe estimado: '+esc((Math.max(0,new Date(x.finished_at)-new Date(x.started_at))/3600000*60).toLocaleString("es-ES",{style:"currency",currency:"EUR"}))+'</b></div>':"")+'</div>';
 const workerActions=isAssignedWorker&&x.status!=="resolved"&&x.status!=="rejected"?(x.status==="open"?'<button class="btn gold" onclick="updateEmergencyStage(\''+x.id+'\',\'accept\')">✓ Aceptar emergencia</button>':"")+(x.status==="accepted"?'<button class="btn gold" onclick="updateEmergencyStage(\''+x.id+'\',\'start\')">▶ Iniciar trabajo</button>':"")+(x.status==="in_progress"?'<div class="field"><label>Fotos/vídeos de la reparación finalizada (obligatorio, mínimo 1)</label><input id="emergencyFinalMedia" type="file" accept="image/*,video/*" multiple required><small>Debe anexar al menos una foto o vídeo antes de finalizar.</small></div><button class="btn gold" onclick="updateEmergencyStage(\''+x.id+'\',\'finish\')">✓ Finalizar emergencia</button>':""):"";
 const mediaResult=await sb.from("occurrence_media").select("id,file_name,media_type,storage_path,created_at,uploaded_by").eq("company_id",currentProfile.company_id).eq("occurrence_id",x.id).order("created_at",{ascending:true});
 let mediaHtml='<div class="panel" style="margin-top:10px"><h3>Evidencias</h3>';
 if(mediaResult.data?.length){for(const m of mediaResult.data){const u=await sb.storage.from("company-documents").createSignedUrl(m.storage_path,600);mediaHtml+='<div class="line"><span>'+(m.media_type==="video"?"🎥":"📷")+' '+esc(m.file_name)+' · '+esc(romanoMadridLabel(m.created_at))+'</span><button class="btn" onclick="window.open(\''+esc(u.data?.signedUrl||"")+'\',\'_blank\',\'noopener\')">Abrir</button></div>'}}else mediaHtml+='<div class="muted">Ainda sem fotos ou vídeos anexados.</div>';mediaHtml+='</div>';
 openModal("🚨 Emergencia 24H · "+(p?.name||p?.code||"Incidencia"),'<div class="notice" style="border:2px solid #b00020;background:#fff0f0;color:#7a0015"><b>🚨 EMERGENCIA 24H — PRIORIDAD ESPECIAL</b><br>Creada: '+esc(romanoMadridLabel(x.created_at))+'</div><div class="panel"><b>Cliente</b><div>'+esc(cl?.name||"—")+'</div><b>Apartamento</b><div>'+esc(p?.name||p?.code||"—")+'</div><b>Dirección</b><div>'+esc([p?.address,p?.city].filter(Boolean).join(" · ")||"—")+'</div><b>Tipo</b><div>'+esc(x.service_type||x.category||"—")+'</div><b>Estado</b><div>'+esc(x.status)+'</div><b>Criada por</b><div>'+esc(creator||"—")+'</div><b>Funcionário designado</b><div>'+esc(worker||"—")+'</div><b>Descrição</b><div style="white-space:pre-wrap">'+esc(x.description)+'</div>'+(x.resolution?'<b>Resolução</b><div>'+esc(x.resolution)+'</div>':"")+'</div>'+timeline+mediaHtml+'<div class="actions">'+workerActions+'<button class="btn" onclick="closeModal()">Cerrar</button>'+(role()==="admin"?'<button class="btn danger" onclick="deleteEmergencyRecord(\''+x.id+'\')">Eliminar incidencia</button>':"")+'</div>');
}
async function updateEmergencyStage(id,action){
 const allowed=["employee","maintenance_technician"].includes(role());
 const q=await sb.from("occurrences").select("id,status,assigned_employee_id,created_by,description,company_id").eq("id",id).eq("company_id",currentProfile.company_id).single();
 if(q.error||!q.data){toast("Não foi possível carregar a emergência.");return}
 const x=q.data,isAdmin=["admin","supervisor"].includes(role());
 if(!isAdmin&&(!allowed||x.assigned_employee_id!==currentUser.id)){toast("Só o funcionário designado pode atualizar esta emergência.");return}
 const now=new Date().toISOString();let update={};
 if(action==="accept"){if(x.status!=="open")return;update={status:"accepted",accepted_at:now}}
 else if(action==="start"){if(x.status!=="accepted"){toast("Aceite a emergência antes de iniciar.");return}update={status:"in_progress",started_at:now}}
 else if(action==="finish"){
  if(x.status!=="in_progress" ){toast("Inicie o trabalho antes de finalizar.");return}
  const files=Array.from($("emergencyFinalMedia")?.files||[]);if(!files.length){toast("Obrigatório anexar pelo menos uma foto ou vídeo da reparação finalizada.");return}
  let saved=0,errors=[];
  for(const file of files){if(!/^(image|video)\//.test(file.type||"")||file.size>25*1024*1024){errors.push(file.name+" (formato/tamanho inválido)");continue}
   const safe=(file.name||"final").replace(/[^a-zA-Z0-9._-]+/g,"_"),path=currentProfile.company_id+"/"+currentUser.id+"/occurrences/"+id+"/"+crypto.randomUUID()+"-"+safe;
   const up=await sb.storage.from("company-documents").upload(path,file,{upsert:false,contentType:file.type});
   if(up.error){errors.push(file.name+": "+up.error.message);continue}
   const ins=await sb.from("occurrence_media").insert({id:crypto.randomUUID(),company_id:currentProfile.company_id,occurrence_id:id,uploaded_by:currentUser.id,media_type:file.type.startsWith("video/")?"video":"photo",file_name:file.name,storage_path:path});
   if(ins.error){await sb.storage.from("company-documents").remove([path]);errors.push(file.name+": "+ins.error.message)}else saved++;
  }
  if(!saved){toast("Não foi possível guardar a evidência final. A emergência continua aberta. "+errors.join("; "));return}
  const all=await sb.from("occurrence_media").select("id").eq("company_id",currentProfile.company_id).eq("occurrence_id",id);
  if(all.error||!all.data?.length){toast("Não foi possível confirmar a foto final. A emergência continua aberta.");return}
  update={status:"resolved",finished_at:now,resolved_at:now,resolution:"Emergência 24H concluída com "+saved+" ficheiro(s) final(is)."};
 }else return;
 const r=await sb.from("occurrences").update(update).eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
 if(r.error||!r.data){toast("Não foi possível atualizar a emergência: "+(r.error?.message||"sem permissão"));return}
 const admins=await sb.from("profiles").select("id").eq("company_id",currentProfile.company_id).in("role",["admin","supervisor"]);
 const recipients=[...new Set((admins.data||[]).map(p=>p.id))];
 if(recipients.length)await sb.from("notifications").insert(recipients.map(recipient_id=>({company_id:currentProfile.company_id,recipient_id,title:action==="accept"?"Emergência 24H aceite":action==="start"?"Emergência 24H iniciada":"Emergência 24H finalizada",body:"Emergência atualizada por "+(currentProfile.full_name||"funcionário")+".",severity:"urgent",related_object_type:"occurrence",related_object_id:id})));
 toast(action==="accept"?"Emergência aceite.":action==="start"?"Trabalho iniciado.":"Emergência finalizada com evidência.");await openEmergencyRecord(id);
}
async function deleteEmergencyRecord(id){
 if(role()!=="admin"){toast("Solo el Administrador puede eliminar una emergencia.");return}
 if(!confirm("¿Eliminar esta emergencia 24H? Dejará de aparecer en el historial y en Servicios."))return;
 const q=await sb.from("occurrences").delete().eq("id",id).eq("company_id",currentProfile.company_id).select("id").maybeSingle();
 if(q.error||!q.data){toast("No se pudo eliminar la emergencia: "+(q.error?.message||"sin permiso"));return}
 closeModal();toast("Emergencia eliminada.");await renderServicesMaster(); 
}

let __mpAdditionalSeq=0;
function masterAdditionalRow(id){
 return "<div class='mpAdditionalRow two' data-additional-id='"+id+"' style='margin-top:8px'><div class='field'><label>Adicional</label><input class='mpAdditionalName' placeholder='Escreva o adicional'></div><div class='field'><label>Valor (€)</label><div style='display:flex;gap:6px'><input class='mpAdditionalValue' type='number' min='0' step='0.01' value='0' oninput='masterRecalc()'><button type='button' class='btn' onclick='this.closest(\".mpAdditionalRow\").remove();masterRecalc()'>×</button></div></div></div>";
}
function addServiceAdditionalRow(){__mpAdditionalSeq++;$("mpAdditionalList").insertAdjacentHTML("beforeend",masterAdditionalRow(__mpAdditionalSeq));masterRecalc()}
function qtyOptions(selected=0,max=10){let h="";for(let i=0;i<=max;i++)h+="<option value='"+i+"' "+(Number(selected)===i?"selected":"")+">"+i+"</option>";return h}
function masterSelectedQty(code){const el=document.querySelector("[data-qty='"+code+"']");return Math.max(0,Number(el?.value||0))}
function masterExtraLinenBase(items,typologyCode){
 // Base exclusiva dos packs de roupa de sofá-cama; camas normais e packs adicionais não entram.
 return (items||[]).filter(x=>{
  const category=String(x.category||"").toLowerCase(),code=String(x.code||"").toUpperCase(),name=String(x.name||"");
  return category==="ropa"&&(code.startsWith("SOFA")||/sofá.?cama|sofa.?cama/i.test(name));
 }).reduce((sum,x)=>sum+Math.max(0,Number(x.quantity||0))*Math.max(0,Number(x.unit_price||0)),0);
}
function masterLinenRows(){
 const rows=[],isAlehost=($("mpClient")?.value||"")==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a";
 const code=String($("mpCleaning")?.value||"");
 if(isAlehost){
  const count=code.startsWith("T3-")?3:code.startsWith("T2-")?2:code==="T1-1B"?1:0;
  if(count)rows.push({category:"ropa",code:"KING",name:"Pack de roupa · IVA incluído",quantity:count,unit_price:20.41,tax:true,detail:"Quantidade fixa por tipologia ALEHOST"});
 }else{
  const single=masterSelectedQty("LINEN_SINGLE"),king=masterSelectedQty("LINEN_KING");
  if(single)rows.push({category:"ropa",code:"SINGLE",name:"Pack cama individual 90×200",quantity:single,unit_price:15.57,tax:false});
  if(king)rows.push({category:"ropa",code:"KING",name:"Pack cama doble / King 180×200",quantity:king,unit_price:16.87,tax:false});
 }
 const sofaType=$("mpSofaType")?.value||"none",sofaQty=masterSelectedQty("SOFA_BED");
 if(sofaType!=="none"&&sofaQty)rows.push({category:"ropa",code:sofaType==="single"?"SOFA-S":"SOFA-K",name:sofaType==="single"?"Sofá-cama individual extra":"Sofá-cama doble / casal extra",quantity:sofaQty,unit_price:sofaType==="single"?15.57:16.87,tax:false,detail:"Pack extra sujeito a desconto de 3%"});
 return rows;
}
const MAINTENANCE_RATES={normal:{label:"Normal · tarifa progresiva",type:"progressive",rates:[45,40,32,30,29,28,27]},emergency:{label:"Urgencia 24H · 60 €/hora",type:"flat",rate:60},night:{label:"Noche / madrugada · 80 €/hora",type:"flat",rate:80},holiday:{label:"Domingos / festivos · 90 €/hora",type:"flat",rate:90},travel_center:{label:"Desplazamiento centro · 15 €",type:"fixed",rate:15},travel_out:{label:"Desplazamiento fuera de centro · 20 €",type:"fixed",rate:20}};
const MAINTENANCE_TYPES=[["none","No"],["preventive","Preventivo"],["corrective","Correctivo"],["silicone","Silicone"],["painting","Pintura"],["assembly","Montaje"],["installation","Instalación"],["hydraulic","Hidráulica"],["electric","Eléctrica"],["other","Otros"]];
function masterMaintenanceOptions(){const rows=[],type=$("mpMaintenance")?.value||"none";if(type==="none")return rows;const rateKey=$("mpMaintenanceRate")?.value||"normal",rate=MAINTENANCE_RATES[rateKey]||MAINTENANCE_RATES.normal,hours=Math.max(1,Number($("mpMaintenanceHours")?.value||1));let gross=0,detail="";if(type==="other"){gross=Math.max(0,Number($("mpMaintenanceOtherValue")?.value||0));detail="Valor personalizado · IVA incluido"}else if(rate.type==="progressive"){if(hours>rate.rates.length)return[{category:"maintenance",code:type,name:$("mpMaintenance").selectedOptions[0]?.textContent||type,quantity:1,unit_price:0,tax:true,invalid:true,detail:"Más de 7 horas: solicitar tarifa adicional."}];gross=rate.rates.slice(0,hours).reduce((a,b)=>a+b,0);detail=rate.rates.slice(0,hours).map((v,i)=>(i+1)+"ª hora "+masterMoney(v)).join(" + ")}else if(rate.type==="flat"){gross=rate.rate*hours;detail=hours+" h × "+masterMoney(rate.rate)+"/h"}else{gross=rate.rate;detail="1 servicio"}rows.push({category:"maintenance",code:type+"-"+rateKey,name:($("mpMaintenance").selectedOptions[0]?.textContent||type)+" · "+(type==="other"?"Valor personalizado":rate.label),quantity:1,unit_price:gross,tax:true,detail,observation:$("mpMaintenanceNote")?.value.trim()||null,rate_key:rateKey,hours});return rows}

function masterItemRows(){const rows=[...masterLinenRows()];[["KITCHEN","Kit cocina · 2,50 € IVA incluido",2.5],["SHAMPOO","Kit amenities · shampoo + jabón · 1,50 € IVA incluido",1.5]].forEach(d=>{const q=masterSelectedQty(d[0]);if(q){const specialAlehost=($("mpClient")?.value||"")==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a",included=specialAlehost?0:1,billable=Math.max(0,q-included);rows.push({category:"amenities",code:d[0],name:d[1],quantity:q,billable_quantity:billable,unit_price:d[2],tax:true,detail:specialAlehost?"Kit contabilizado separadamente · IVA incluído":"1 kit incluido por tipología; se cobran solo los adicionales"})}});rows.push(...masterMaintenanceOptions());document.querySelectorAll(".mpAdditionalRow").forEach(row=>{const name=row.querySelector(".mpAdditionalName")?.value.trim(),value=Math.max(0,Number(row.querySelector(".mpAdditionalValue")?.value||0));if(name)rows.push({category:"additional",code:"ADDITIONAL",name,quantity:1,unit_price:value,tax:false,custom_value:true})});return rows}
function masterClientCleaningOptions(){
 const clientId=$("mpClient")?.value||"";
 if(clientId!=="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a")return null;
 // ALEHOST: a seta mostra apenas a limpeza base do catálogo; extras e desconto são calculados abaixo.
 return[
  {code:"T1-1B",name:"ALEHOST · T1 · limpieza base €24,00 (sem IVA)",price:24,tax:false},
  {code:"T2-1B",name:"ALEHOST · T2 · 1 baño · limpieza base €28,00 (sem IVA)",price:28,tax:false},
  {code:"T2-2B",name:"ALEHOST · T2 · 2 baños · limpieza base €30,00 (sem IVA)",price:30,tax:false},
  {code:"T3-2B",name:"ALEHOST · T3 · 2 baños · limpieza base €34,00 (sem IVA)",price:34,tax:false},
  {code:"T3-3B",name:"ALEHOST · T3 · 3 baños · limpieza base €36,00 (sem IVA)",price:36,tax:false},
  ...MASTER_PRICES.cleaning.filter(p=>/^T4|^T5/.test(p.code))
 ];
}
function masterSelectedCleaning(){const type=$("mpCleaningType")?.value||"airbnb",cat=SERVICE_CLEANING_CATALOG[type]||SERVICE_CLEANING_CATALOG.airbnb,options=type==="airbnb"?(masterClientCleaningOptions()||cat.options):cat.options,opt=options.find(x=>x.code===($("mpCleaning")?.value))||options[0];let price=opt?.price,custom=$("mpCleaningPrice");if(custom&&!custom.readOnly)price=Math.max(0,Number(custom.value||0));return{type,cat,opt,price,qty:Math.max(1,Number($("mpCleaningQty")?.value||1))}}
function masterUpdateCleaningMode(){const type=$("mpCleaningType")?.value||"airbnb",cat=SERVICE_CLEANING_CATALOG[type]||SERVICE_CLEANING_CATALOG.airbnb,sel=$("mpCleaning");if(!sel)return;const clientOptions=type==="airbnb"?masterClientCleaningOptions():null,options=clientOptions||cat.options;sel.innerHTML=options.map(o=>"<option value='"+esc(o.code)+"'>"+esc(o.name)+"</option>").join("");const opt=options[0],q=$("mpCleaningQty"),ql=$("mpCleaningQtyLabel"),p=$("mpCleaningPrice"),pn=$("mpCleaningPriceNote");if(ql)ql.textContent=cat.basis==="hora"?"Horas":cat.basis==="m2"?"Superficie (m²)":cat.basis==="consultar"?"Cantidad":"Cantidad";if(q){q.value="1";q.min="1";q.step=cat.basis==="m2"?"0.01":"1"}if(p){p.value=opt?.price==null?"":String(opt.price);p.readOnly=!opt?.range;p.placeholder=opt?.range?"Introduzca el valor aplicado":"Tarifa de tabla"}if(pn)pn.textContent=opt?.range?"Rango de tabla: "+masterMoney(opt.price)+"–"+masterMoney(opt.maxPrice)+" por "+(opt.unit||"unidad")+" · indique el valor aplicado.":opt?.price==null?"Tarifa a confirmar antes de facturar.":opt?.tax?"Tarifa original · IVA incluido":"Valor original · SIN IVA";const isAlehost=($("mpClient")?.value||"")==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a";const qtyPriceRow=$("mpCleaningQtyPriceRow");if(qtyPriceRow)qtyPriceRow.style.display=isAlehost?"none":"";masterRecalc();if(isAlehost&&$("mpProperty")?.value)masterLoadPropertyBeds()}
function masterCleaningOptionChanged(){const cat=SERVICE_CLEANING_CATALOG[$("mpCleaningType")?.value||"airbnb"]||SERVICE_CLEANING_CATALOG.airbnb,options=($("mpCleaningType")?.value||"airbnb")==="airbnb"?(masterClientCleaningOptions()||cat.options):cat.options,opt=options.find(x=>x.code===($("mpCleaning")?.value)),p=$("mpCleaningPrice");if(p){p.value=opt?.price==null?"":String(opt.price);p.readOnly=!opt?.range;p.placeholder=opt?.range?"Introduzca el valor aplicado":"Tarifa de tabla"}const pn=$("mpCleaningPriceNote");if(pn)pn.textContent=opt?.range?"Rango de tabla: "+masterMoney(opt.price)+"–"+masterMoney(opt.maxPrice)+" por "+(opt.unit||"unidad")+" · indique el valor aplicado.":opt?.price==null?"Tarifa a confirmar antes de facturar.":opt?.tax?"Tarifa original · IVA incluido":"Valor original · SIN IVA";masterRecalc();if(($("mpClient")?.value||"")==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a"&&$("mpProperty")?.value)masterLoadPropertyBeds()}
function masterUpdateMaintenance(){const type=$("mpMaintenance")?.value||"none",rate=$("mpMaintenanceRate")?.value||"normal",wrap=$("mpMaintenanceHoursWrap"),other=$("mpMaintenanceOtherWrap");const fixed=rate==="travel_center"||rate==="travel_out";if(wrap)wrap.style.display=(type==="none"||fixed||type==="other")?"none":"block";if(other)other.style.display=type==="other"?"block":"none";masterRecalc()}

function masterLoadPropertyBeds(){
 const id=$("mpProperty")?.value,p=(demoMode?DEMO_PROPERTIES:((window.__mpProps||[]))).find(x=>x.id===id);if(!p)return;
 const single=document.querySelector("[data-qty='LINEN_SINGLE']"),double=document.querySelector("[data-qty='LINEN_KING']");
 const selected=masterSelectedCleaning(),code=String(selected.opt?.code||"").toUpperCase();
 const typologyMatch=code.match(/^T(\d+)/),bedroomCount=typologyMatch?Math.max(1,Number(typologyMatch[1])):null;
 const isAlehost=($("mpClient")?.value||"")==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a";
 const bedRow=$("mpBedQuantityRow"),bedNotice=$("mpBedQuantityNotice");if(bedRow)bedRow.style.display=isAlehost?"none":"";if(bedNotice)bedNotice.style.display=isAlehost?"none":"";
 const propertySingle=Math.max(0,Number(p.beds_single||0)),propertyDouble=Math.max(0,Number(p.beds_double||0));
 // Para ALEHOST a tipologia determina automaticamente a quantidade de packs: T1=1, T2=2, T3=3, etc.
 let singleCount=isAlehost?0:propertySingle,doubleCount=isAlehost?(bedroomCount||0):propertyDouble;
 if(bedroomCount!==null&&singleCount+doubleCount>bedroomCount){
   let remaining=bedroomCount;
   doubleCount=Math.min(propertyDouble,remaining);remaining-=doubleCount;
   singleCount=Math.min(propertySingle,remaining);
 }else if(bedroomCount!==null&&singleCount+doubleCount<bedroomCount){
   // Só completa até ao número de quartos quando a composição registada é inferior.
   const missing=bedroomCount-singleCount-doubleCount;
   doubleCount+=missing;
 }
 if(single){single.value=String(singleCount);single.disabled=isAlehost}if(double){double.value=String(doubleCount);double.disabled=isAlehost}
 if(isAlehost&&String($("mpCleaning")?.value||"")==="T1-1B"){const kitchen=document.querySelector("[data-qty='KITCHEN']"),shampoo=document.querySelector("[data-qty='SHAMPOO']");if(kitchen)kitchen.value="1";if(shampoo)shampoo.value="1";}
 masterRecalc();masterLoadPropertyInstructions()
}
async function renderPropertyInstructions(boxId,propertyId){const box=$(boxId);if(!box)return;if(!propertyId){box.innerHTML="<div class='muted'>Selecione um imóvel para ver as instruções.</div>";return}let p=(demoMode?DEMO_PROPERTIES:(window.__mpProps||[])).find(x=>x.id===propertyId)||null;if(!demoMode){const q=await sb.from("properties").select("id,name,code,address,postal_code,city,country,key_location,key_deposit_address,key_deposit_code,exterior_door_code,entry_instructions,latitude,longitude,beds_single,beds_double").eq("id",propertyId).maybeSingle();if(q.error){box.innerHTML="<div class='muted'>Não foi possível carregar as instruções do imóvel.</div>";return}p=q.data||p}if(!p){box.innerHTML="<div class='muted'>Imóvel não encontrado.</div>";return}const rows=[["Localização das chaves",p.key_location],["Morada do depósito das chaves",p.key_deposit_address],["Código do depósito",p.key_deposit_code],["Código da porta exterior",p.exterior_door_code],["Instruções para entrega/retirada das chaves",p.entry_instructions],["Morada",p.address],["Código postal",p.postal_code],["Cidade",p.city],["País",p.country],["Camas individuais",p.beds_single],["Camas duplas/King",p.beds_double]];box.innerHTML="<div class='panel-head'><h3 style='margin:0'>Instruções do imóvel · "+esc(p.name||"Imóvel")+"</h3><span class='pill'>"+esc(p.code||"")+"</span></div>"+rows.filter(r=>r[1]!==null&&r[1]!==undefined&&String(r[1]).trim()!=="").map(r=>"<div class='line-item' style='align-items:flex-start'><span>"+esc(r[0])+"</span><b style='text-align:right;white-space:pre-wrap'>"+esc(String(r[1]))+"</b></div>").join("")+"<div class='muted' style='margin-top:8px'>"+(rows.some(r=>r[1]!==null&&r[1]!==undefined&&String(r[1]).trim()!=="")?"Dados carregados da ficha do imóvel.":"Ainda não há instruções preenchidas nesta ficha.")+"</div>"}
function masterLoadPropertyInstructions(){return renderPropertyInstructions("mpPropertyInstructions",$("mpProperty")?.value)}
function maintenanceServiceShowPropertyInstructions(){return renderPropertyInstructions("msPropertyInstructions",$("msProperty")?.value)}
async function loadServiceCreationContext(){
 const currentRole=role(),clientMode=currentRole==="client",employeeMode=currentRole==="employee",internalCreation=["admin","supervisor"].includes(currentRole);
 let ownClient=null,clients=[],props=[],employees=[];
 if(demoMode){
  clients=DEMO_CLIENTS;props=DEMO_PROPERTIES;
 }else if(clientMode){
  const ownClientResult=await sb.from("clients").select("id,name").eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).maybeSingle();
  ownClient=ownClientResult.data||null;
  const propertyResult=await sb.from("properties").select("id,name,code,client_id,property_type,beds_single,beds_double,address,city").eq("client_id",ownClient?.id||"00000000-0000-0000-0000-000000000000").order("name");
  props=propertyResult.data||[];
  clients=ownClient?[ownClient]:[];
 }else if(employeeMode){
  const ctx=await sb.rpc("employee_service_creation_context");
  if(ctx.error){toast("No se pudo cargar la lista de clientes y apartamentos: "+ctx.error.message);return {clientMode,employeeMode,internalCreation,ownClient,clients:[],props:[],employees:[]}}
  clients=Array.isArray(ctx.data?.clients)?ctx.data.clients:[];
  props=Array.isArray(ctx.data?.properties)?ctx.data.properties:[];
 }else{
  const [clientsResult,propertiesResult,employeesResult]=await Promise.all([
   sb.from("clients").select("id,name").eq("company_id",currentProfile.company_id).order("name"),
   sb.from("properties").select("id,name,code,client_id,property_type,beds_single,beds_double,address,city").eq("company_id",currentProfile.company_id).order("name"),
   internalCreation&&!demoMode
    ?sb.from("profiles").select("id,full_name,email,role").eq("company_id",currentProfile.company_id).in("role",["employee","maintenance_technician"]).eq("active",true).order("full_name")
    :Promise.resolve({data:[],error:null})
  ]);
  clients=clientsResult.data||[];
  props=propertiesResult.data||[];
  employees=employeesResult.data||[];
 }
 window.__mpProps=props;window.__mpEmployees=employees;window.__mpClients=clients;window.__mpEmployeeMode=employeeMode;
 return {clientMode,employeeMode,internalCreation,ownClient,clients,props,employees};
}
function openNewServiceMenu(){
 const r=role();
 if(!["admin","supervisor","client","maintenance_technician"].includes(r)){toast("Este perfil no puede crear servicios.");return}
 const employeeOnly=r==="maintenance_technician";
 const buttons=employeeOnly
  ? "<button type='button' class='btn gold' style='min-height:110px;font-size:15px' onclick='newMaintenanceServicePremium().catch(e=>toast(\"Erro ao abrir criação de manutenção: \"+(e?.message||e)))'>🔧<br><strong>Servicio mantenimiento</strong><small style='display:block;margin-top:6px'>Crear mantenimiento para cualquier cliente y apartamento</small></button>"
  : "<div class='two' style='gap:14px'><button type='button' class='btn gold' style='min-height:100px;font-size:15px' onclick='newServicePremium().catch(e=>toast(\"Erro ao abrir criação de limpeza: \"+(e?.message||e)))'>🧹<br><strong>Servicio limpieza</strong><small style='display:block;margin-top:6px'>Limpieza, ropa, lavandería y adicionales</small></button><button type='button' class='btn' style='min-height:100px;font-size:15px' onclick='newMaintenanceServicePremium().catch(e=>toast(\"Erro ao abrir criação de manutenção: \"+(e?.message||e)))'>🔧<br><strong>Servicio mantenimiento</strong><small style='display:block;margin-top:6px'>Mantenimiento, pintura, electricidad, fontanería y tarifas</small></button></div>";
 openModal("Nuevo servicio","<div class='panel' style='margin:0 0 12px'><div class='panel-head'><div><h3>"+(employeeOnly?"Crear mantenimiento":"Seleccione el tipo de servicio")+"</h3><div class='muted'>"+(employeeOnly?"El funcionario puede crear únicamente mantenimientos y elegir cualquier cliente y apartamento de la empresa.":"Cada flujo tiene sus propios datos, valores y designación de funcionario.")+"</div></div><span class='pill'>Nuevo servicio ▾</span></div></div>"+buttons);
}
async function serviceEmployeeOptionsHtml(prefix,kind="cleaning"){
 const list=(window.__mpEmployees||[]).filter(x=>kind==="maintenance"?x.role==="maintenance_technician":x.role==="employee");
 return "<input id='"+prefix+"EmployeeSearch' class='field-search' placeholder='Buscar funcionario por nombre…' oninput=\"filterServiceEmployees('"+prefix+"')\">"+
 "<select id='"+prefix+"Employee' size='4' style='min-height:110px'><option value=''>Sin asignar — designar después</option>"+list.map(x=>"<option value='"+x.id+"'>"+esc(x.full_name||x.email||"Funcionario")+"</option>").join("")+"</select>";
}
function filterServiceEmployees(prefix){
 const q=String($(prefix+"EmployeeSearch")?.value||"").trim().toLowerCase();
 const sel=$(prefix+"Employee");if(!sel)return;
 [...sel.options].forEach((o,i)=>{if(i===0){o.hidden=false;return}o.hidden=q&&!String(o.textContent||"").toLowerCase().includes(q)});
 const current=sel.options[sel.selectedIndex];if(current?.hidden)sel.value="";
}
async function newServicePremium(){
 __romanoServiceDiscountsEnabled=true;
 openModal("Nuevo servicio · limpieza",'<div class="notice" role="status" aria-live="polite">Preparando el formulario y cargando los datos necesarios…</div>');
 const internalBefore=["admin","supervisor"].includes(role());
 const contextPromise=loadServiceCreationContext();
 const teamsPromise=internalBefore&&!demoMode?Promise.all([
  sb.from("company_teams").select("id,name").eq("company_id",currentProfile.company_id).order("name"),
  sb.from("employee_profiles").select("id,full_name,profile_id,function_title,profiles!inner(role,active)").eq("company_id",currentProfile.company_id).eq("active",true).eq("profiles.role","employee").eq("profiles.active",true).not("profile_id","is",null).order("full_name")
 ]):Promise.resolve([{data:[],error:null},{data:[],error:null}]);
 const catalogPromise=!demoMode
  ?sb.from("service_catalog").select("code,name,price,tax_included,active").eq("company_id",currentProfile.company_id).eq("category","cleaning").eq("active",true).order("name")
  :Promise.resolve(null);
 let context,teamResults,catalogResult;
 try{[context,teamResults,catalogResult]=await Promise.all([contextPromise,teamsPromise,catalogPromise])}
 catch(error){toast("No se pudo preparar la creación del servicio: "+(error?.message||error));openNewServiceMenu();return}
 const {clientMode,internalCreation,ownClient,clients,props}=context;
 let serviceTeams=[],teamRoster=[];
 if(internalCreation&&!demoMode){
  const [teamRes,rosterRes]=teamResults;
  if(teamRes.error||rosterRes.error){toast("No se pudo cargar la asignación por equipo: "+(teamRes.error||rosterRes.error).message);openNewServiceMenu();return}
  serviceTeams=teamRes.data||[];teamRoster=rosterRes.data||[];
 }
 if(catalogResult){
  if(catalogResult.error){toast("No fue posible cargar la tabla oficial de precios de limpieza: "+catalogResult.error.message);openNewServiceMenu();return}
  const officialCleaning=(catalogResult.data||[]).filter(x=>x.code&&x.price!==null&&x.price!==undefined).map(x=>({code:String(x.code).trim(),name:x.name||x.code,price:Number(x.price)}));
  if(officialCleaning.length){SERVICE_CLEANING_CATALOG.airbnb.options=officialCleaning}
 }
 const teamSelectOptions=serviceTeams.map(t=>"<option value='"+t.id+"'>"+esc(t.name)+"</option>").join("");
 const teamMemberOptions=teamRoster.map(e=>"<label class='team-person' style='display:flex;align-items:center;gap:10px;padding:9px 10px;border:1px solid var(--line,#e5dac8);border-radius:10px;margin:6px 0'><input type='checkbox' class='mpTeamMember' value='"+e.id+"' style='width:auto'><span>"+esc(e.full_name||"Funcionaria")+"</span></label>").join("");
 if(!demoMode){const catalogResult=await sb.from("service_catalog").select("code,name,price,tax_included,active").eq("company_id",currentProfile.company_id).eq("category","cleaning").eq("active",true).order("name");if(catalogResult.error){toast("Não foi possível carregar a tabela oficial de preços de limpeza: "+catalogResult.error.message);return}const officialCleaning=(catalogResult.data||[]).filter(x=>x.code&&x.price!==null&&x.price!==undefined).map(x=>({code:String(x.code).trim(),name:x.name||x.code,price:Number(x.price)}));if(officialCleaning.length){SERVICE_CLEANING_CATALOG.airbnb.options=officialCleaning}}
 const clientOptions=clients.map(x=>"<option value='"+x.id+"'>"+esc(x.name)+"</option>").join("");
 openModal("Nuevo servicio · limpieza","<div class='wizard-grid'><div><div class='step'><b>1</b><strong>Cliente → apartamento</strong></div><div class='two'><div class='field'><label>Cliente</label>"+(clientMode?"<input id='mpClientName' value='"+esc(ownClient?.name||currentProfile?.full_name||"Cliente")+"' disabled><input id='mpClient' type='hidden' value='"+(ownClient?.id||"")+"'>":"<select id='mpClient' onchange='masterFilterProperties();masterUpdateCleaningMode();masterUpdateDiscountSummary()'>"+clientOptions+"</select>")+"</div><div class='field'><label>Apartamento / propiedad</label><select id='mpProperty' onchange='masterLoadPropertyBeds();masterLoadPropertyInstructions()'></select></div></div><div class='step'><b>2</b><strong>Servicio limpieza</strong></div><div class='two'><div class='field'><label>Tipo de limpieza</label><select id='mpCleaningType' onchange='masterUpdateCleaningMode()'><option value='airbnb'>Limpieza Airbnb</option><option value='hotel'>Limpieza hotel 5★</option><option value='office'>Limpieza de oficina</option><option value='postobra'>Limpieza post-obra</option><option value='clinic'>Limpieza de clínica</option></select></div><div class='field'><label>Tipología / tarifa</label><select id='mpCleaning' onchange='masterCleaningOptionChanged()'></select></div></div><div class='two' id='mpCleaningQtyPriceRow'><div class='field'><label id='mpCleaningQtyLabel'>Cantidad</label><select id='mpCleaningQty' onchange='masterRecalc()'>"+qtyOptions(1,50)+"</select></div><div class='field'><label>Valor original</label><input id='mpCleaningPrice' type='number' min='0' step='0.01' oninput='masterRecalc()'><small id='mpCleaningPriceNote' class='muted'>Valor original · SIN IVA</small></div></div><div class='two'><div class='field'><label>Fecha y hora</label><input id='mpDate' type='datetime-local'></div><div class='field'><label>Prioridad</label><select id='mpPriority'><option value='normal'>Normal</option><option value='high'>Alta</option><option value='urgent'>Urgente</option></select><button type='button' class='btn' style='margin-top:8px;border-color:#b00020;color:#b00020;font-weight:800' onclick='toggleCleaningUrgency24()'>🚨 Marcar limpieza como urgente</button></div></div>"+(internalCreation?"<div class='step'><b>3</b><strong>Designar funcionario o equipo</strong></div><div class='field'><label>Forma de atribución</label><select id='mpAssignmentMode' onchange='togglePremiumServiceAssignment()'><option value='individual'>Funcionario individual</option><option value='team'>Equipo</option><option value='none'>Sin asignar — designar después</option></select></div><div id='mpIndividualAssignment' class='field'><label>Buscar por nombre</label>"+await serviceEmployeeOptionsHtml("mp","cleaning")+"</div><div id='mpTeamAssignment' style='display:none'><div class='field'><label>Equipo</label><select id='mpTeamChoice'><option value=''>Seleccione ÁGUIA, ALFA, BRAVO o DELTA</option>"+teamSelectOptions+"</select></div><div class='field'><label>Funcionárias de limpeza que realizarão este serviço</label><div>"+(teamMemberOptions||"<div class='notice'>No hay funcionarios con ficha operativa vinculada.</div>")+"</div><small class='muted'>Marque somente quem vai realizar este serviço. A composição pode mudar no próximo.</small></div></div><div class='notice'>Cada funcionário designado receberá a notificação do serviço. A atribuição individual atual continua disponível.</div>":"")+"<div class='step'><b>4</b><strong>Alquiler de ropa</strong></div><div class='two' id='mpBedQuantityRow'><div class='field'><label>Cama individual · cantidad</label><select data-qty='LINEN_SINGLE' onchange='masterRecalc()'>"+qtyOptions(0,20)+"</select></div><div class='field'><label>Cama doble / King · cantidad</label><select data-qty='LINEN_KING' onchange='masterRecalc()'>"+qtyOptions(0,20)+"</select></div></div><div class='two'><div class='field'><label>Sofá-cama (opcional)</label><select id='mpSofaType' onchange='masterRecalc()'><option value='none'>Sin sofá-cama</option><option value='single'>Sofá-cama individual</option><option value='double'>Sofá-cama casal</option></select></div><div class='field'><label>Cantidad de sofá-cama</label><select data-qty='SOFA_BED' onchange='masterRecalc()'>"+qtyOptions(0,10)+"</select></div></div><div class='notice' id='mpBedQuantityNotice'>Las cantidades de ropa se cargan automáticamente desde la composición de camas guardada en la propiedad.</div><div class='step'><b>6</b><strong>Amenities</strong></div><div class='two'><div class='field'><label>Kit bienvenida · cantidad</label><select data-qty='KITCHEN' onchange='masterRecalc()'>"+qtyOptions(0,20)+"</select><small class='muted'>2,50 € · IVA incluido</small></div><div class='field'><label>Kit shampoo + jabón · cantidad</label><select data-qty='SHAMPOO' onchange='masterRecalc()'>"+qtyOptions(0,20)+"</select><small class='muted'>1,50 € · IVA incluido</small></div></div><div class='step'><b>7</b><strong>Adicionales</strong></div><div id='mpAdditionalList'></div><button type='button' class='btn' onclick='addServiceAdditionalRow()'>＋ Adicionar adicional</button><div class='step'><b>8</b><strong>Observaciones</strong></div><div class='field'><label>Observaciones del servicio</label><textarea id='mpNotes' placeholder='Instrucciones, detalles del apartamento, entrada, salida, limpieza especial...'></textarea></div></div><div><div class='panel'><div class='panel-head'><h3>Resumen del servicio</h3><span class='pill'>Limpieza</span></div><div class='field'><label>País fiscal</label><select id='mpVat' onchange='masterRecalc()'><option value='21'>España · IVA 21%</option><option value='23'>Portugal · IVA 23%</option></select></div><div id='mpLines'></div><div class='line-item'><span>Subtotal SIN IVA</span><b id='mpSub'>0,00 €</b></div><div class='line-item'><span>IVA</span><b id='mpTax'>0,00 €</b></div><div class='line-item'><span>TOTAL CON IVA</span><b id='mpTotal' class='big-total'>0,00 €</b></div><div id='mpDiscountSummary' class='panel' style='margin-top:12px;background:#fff7e8;border:1px solid #ead6b7'><div class='muted'>Descontos do cliente: a calcular…</div></div><div class='notice'>El servicio de limpieza ya no contiene campos de mantenimiento. Mantenimiento se crea desde su propio botón.</div><button type='button' class='primary' onclick='savePremiumService()'>Crear servicio de limpieza</button></div></div></div>");
 const mpDefault=new Date(Date.now()+3600000);$("mpDate").value=mpDefault.toISOString().slice(0,16);masterFilterProperties();masterUpdateCleaningMode();masterRecalc();
}
function maintenanceServicePrice(rateKey,hours,customValue=0){
 const rate=MAINTENANCE_RATES[rateKey]||MAINTENANCE_RATES.normal;
 if(rateKey==="other")return Math.max(0,Number(customValue||0));
 if(rate.type==="progressive")return rate.rates.slice(0,Math.min(Math.max(1,hours),rate.rates.length)).reduce((a,b)=>a+b,0);
 if(rate.type==="flat")return rate.rate*Math.max(1,hours);
 return rate.rate;
}
async function newMaintenanceServicePremium(){
 openModal("Nuevo servicio · mantenimiento",'<div class="notice" role="status" aria-live="polite">Preparando el formulario y cargando los datos necesarios…</div>');
 const contextPromise=loadServiceCreationContext();
 const catalogPromise=!demoMode
  ?(()=>{const catalogSource=canSeeFinance()?"service_catalog":"service_catalog_operational";const catalogFields=canSeeFinance()?"id,code,name,description,unit,price,tax_included,active":"id,code,name,description,unit,active";return sb.from(catalogSource).select(catalogFields).eq("company_id",currentProfile.company_id).eq("category","maintenance").eq("active",true).order("name")})()
  :Promise.resolve({data:[],error:null});
 let context,q;
 try{[context,q]=await Promise.all([contextPromise,catalogPromise])}
 catch(error){toast("No se pudo preparar la creación del mantenimiento: "+(error?.message||error));openNewServiceMenu();return}
 const {clientMode,employeeMode,internalCreation,ownClient,clients,props}=context;
 let catalog=[];
 if(!q.error)catalog=q.data||[];

 const clientOptions=clients.map(x=>"<option value='"+x.id+"'>"+esc(x.name)+"</option>").join("");
 const catalogOptions=catalog.map(x=>"<option value='"+x.id+"' data-code='"+esc(x.code||"")+"' data-price='"+Number(x.price||0)+"' data-tax='"+(x.tax_included?'1':'0')+"'>"+esc(x.name)+(canSeeFinance()?" · "+Number(x.price||0).toFixed(2)+" €/h":"")+"</option>").join("");
 const typeOptions=MAINTENANCE_TYPES.map(x=>"<option value=\""+x[0]+"\">"+x[1]+"</option>").join("");
 openModal("Nuevo servicio · mantenimiento","<div class='wizard-grid'><div><div class='step'><b>1</b><strong>Cliente → apartamento</strong></div><div class='two'><div class='field'><label>Cliente</label>"+(clientMode?"<input id='msClientName' value='"+esc(ownClient?.name||currentProfile?.full_name||"Cliente")+"' disabled><input id='msClient' type='hidden' value='"+(ownClient?.id||"")+"'>":"<select id='msClient' onchange='maintenanceServiceFilterProperties()'>"+clientOptions+"</select>")+"</div><div class='field'><label>Apartamento / propiedad</label><select id='msProperty' onchange='maintenanceServiceShowPropertyInstructions()'></select></div></div><div class='step'><b>2</b><strong>Datos del mantenimiento</strong></div><div class='two'><div class='field'><label>Servicio específico del catálogo</label><select id='msCatalog' onchange='maintenanceServiceCatalogChanged()'><option value=''>Seleccione el servicio de mantenimiento</option>"+catalogOptions+"</select></div><div class='field'><label>Prioridad</label><select id='msPriority'><option value='normal'>Normal</option><option value='low'>Baja</option><option value='high'>Alta</option><option value='urgent'>Urgente</option></select><input id='msRate' type='hidden' value='normal'></div></div><div class='two'><div class='field'><label>Tipo</label><select id='msCategory'>"+typeOptions+"</select></div><div class='field'><label>Tarifa del servicio</label><input id='msHourlyRate' value='—' readonly></div></div><div class='field'><label>Título / trabajo</label><input id='msTitle' placeholder='Ej. Reparación de fuga en baño' required></div><div class='field'><label>Descripción</label><textarea id='msDescription' placeholder='Detalle completo del trabajo a realizar'></textarea></div><div class='panel' style='margin-top:12px'><div class='panel-head'><h3>Faturas, notas e comprovativos</h3><span class='pill'>Opcional</span></div><div class='field'><label>Anexar documentos deste serviço</label><input id='msInvoiceFiles' type='file' multiple accept='.pdf,.jpg,.jpeg,.png,.webp,.heic,.doc,.docx,.xls,.xlsx,application/pdf,image/*'><small class='muted'>Pode anexar faturas, notas fiscais, recibos e comprovativos. Pode selecionar vários ficheiros.</small></div></div><div class='two'><div class='field'><label>Fecha y hora</label><input id='msDate' type='datetime-local'></div><div class='field'><label>Forma de cobro</label><input value='Tiempo real trabajado · tarifa del servicio / hora' readonly></div></div><div class='panel' style='margin-top:10px;background:#faf4ea'><strong>⏱ Cobro automático por tiempo trabajado</strong><div class='muted' style='margin-top:6px'>El cronómetro comienza al pasar a <b>Iniciado</b> y termina al finalizar. Se contabiliza el tiempo real trabajado del servicio específico seleccionado. <b>No se aplica tarifa progresiva.</b> El total final se calcula automáticamente: <b>horas trabajadas × tarifa del servicio</b>.</div></div>"+(internalCreation?"<div class='step'><b>3</b><strong>Designar funcionario</strong></div><div class='field'><label>Buscar por nombre</label>"+await serviceEmployeeOptionsHtml("ms","maintenance")+"</div><div class='notice'>El funcionario recibirá una alerta y deberá aceptar el servicio.</div>":employeeMode?"<div class='step'><b>3</b><strong>Funcionario responsable</strong></div><div class='notice'>El mantenimiento quedará asignado automáticamente a usted: <strong>"+esc(currentProfile?.full_name||"Funcionario")+"</strong>.</div>":"")+"</div><div><div class='panel'><div class='panel-head'><h3>Resumen mantenimiento</h3><span class='pill'>Tiempo real</span></div><div id='msLines'></div><div class='line-item'><span>Tarifa por hora</span><b id='msSub'>—</b></div><div class='line-item'><span>Tiempo trabajado</span><b id='msTax'>Se calcula al finalizar</b></div><div class='line-item'><span>TOTAL FINAL</span><b id='msTotal' class='big-total'>Se calcula al finalizar</b></div><div class='notice'>El importe definitivo se calcula automáticamente al finalizar, usando la hora de inicio y la hora de finalización y la tarifa por hora del servicio seleccionado en el catálogo.</div><button type='button' class='primary' onclick='saveMaintenanceService()'>Crear servicio de mantenimiento</button></div></div></div>");
 const d=new Date(Date.now()+3600000);$("msDate").value=d.toISOString().slice(0,16);maintenanceServiceFilterProperties();if(employeeMode&&props.length===1)$('msProperty').value=props[0].id;maintenanceServiceSyncClient();maintenanceServiceShowPropertyInstructions();maintenanceServiceCatalogChanged();
}
function maintenanceServiceFilterProperties(){
 const cid=$("msClient")?.value,sel=$("msProperty");if(!sel)return;
 const rows=cid?(window.__mpProps||[]).filter(p=>p.client_id===cid):[];
 sel.innerHTML=rows.length?rows.map(p=>"<option value='"+p.id+"'>"+esc(p.name)+" · "+esc(p.code||"")+" · "+esc([p.address,p.city].filter(Boolean).join(", "))+"</option>").join(""):"<option value=''>"+(cid?"Este cliente não tem apartamentos registados":"Selecione primeiro um cliente")+"</option>";
 if(rows.length)sel.value=rows[0].id;
}

function maintenanceServiceSyncClient(){
 const prop=$("msProperty")?.value,row=(window.__mpProps||[]).find(p=>p.id===prop);if(!row)return;
 const client=(window.__mpClients||[]).find(c=>c.id===row.client_id);
 if(client&&$("msClient")){$("msClient").value=client.id;const n=$("msClientName");if(n)n.value=client.name;}
}

function maintenanceServiceCatalogChanged(){
 const sel=$("msCatalog"),opt=sel?.selectedOptions?.[0],rate=$("msHourlyRate"),lines=$("msLines"),price=Number(opt?.dataset?.price||0),visible=canSeeFinance()&&price>0;
 if(rate)rate.value=opt?.value?(visible?masterMoney(price)+" / hora":"Tarifa definida en el catálogo"):"—";
 if(lines)lines.innerHTML=opt?.value?"<div class='line-item'><span>"+esc(opt.textContent)+"</span><b>"+(visible?masterMoney(price)+" / h":"Tarifa de catálogo")+"</b></div>":"<div class='empty'>Seleccione el servicio específico de mantenimiento.</div>";
 if($("msSub"))$("msSub").textContent=opt?.value?(visible?masterMoney(price)+" / h":"Tarifa de catálogo"):"—";
 if($("msTax"))$("msTax").textContent="Se calcula al finalizar";
 if($("msTotal"))$("msTotal").textContent="Se calcula al finalizar";
}async function uploadMaintenanceInvoices(serviceId){
 const input=$("serviceInvoiceFiles"),files=Array.from(input?.files||[]);if(!files.length){toast("Selecione pelo menos um documento.");return}
 let saved=0,errors=[];
 for(const file of files){if(file.size>50*1024*1024){errors.push(file.name+" excede 50 MB");continue}
 const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,""),path=currentProfile.company_id+"/"+serviceId+"/"+crypto.randomUUID()+"."+ext;
 const up=await sb.storage.from("service-media").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});if(up.error){errors.push(file.name+": "+up.error.message);continue}
 const ins=await sb.from("service_media").insert({company_id:currentProfile.company_id,service_id:serviceId,uploaded_by:currentUser.id,media_type:"invoice_document",storage_path:path,file_name:file.name,mime_type:file.type||"application/octet-stream",size_bytes:file.size});
 if(ins.error){await sb.storage.from("service-media").remove([path]);errors.push(file.name+": "+ins.error.message)}else saved++;
 }
 if(input)input.value="";if(saved)toast(saved+" documento(s) anexado(s).");if(errors.length)toast("Alguns documentos falharam: "+errors.join("; "));await viewService(serviceId);
}
async function saveMaintenanceService(){
 const prop=$("msProperty")?.value;if(!prop){toast("Seleccione un apartamento.");return}
 const title=$("msTitle")?.value.trim();if(!title){toast("Indique el título del trabajo.");return}
 const date=romanoMadridInputToDate($("msDate")?.value||"");if(Number.isNaN(date.getTime())){toast("Seleccione una fecha y hora válidas.");return}
 const category=$("msCategory")?.value||"maintenance",catalogSel=$("msCatalog"),catalogOpt=catalogSel?.selectedOptions?.[0],catalogPrice=Number(catalogOpt?.dataset?.price||0),catalogIsGross=catalogOpt?.dataset?.tax==="1",employeeId=null,code="MNT-"+new Date().getFullYear()+"-"+String(Date.now()).slice(-6),internal=["admin","supervisor"].includes(role());
 const propRow=(window.__mpProps||[]).find(x=>x.id===prop);const clientId=$("msClient")?.value||propRow?.client_id||null;
 if(!clientId){toast("El apartamento no está vinculado a un cliente.");return}
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("id",clientId).eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).single();if(own.error||!own.data){toast("Este apartamento no pertenece a su cuenta de cliente.");return}}
 const payload={company_id:currentProfile.company_id,client_id:clientId,property_id:prop,assigned_employee_id:employeeId,code,service_type:"mantenimiento",typology:category,pricing_code:catalogOpt?.dataset?.code||null,agreed_amount:null,discount_details:{enabled:false,cleaning_discount:0,laundry_discount:0,total_discount:0,reason:"maintenance_service_not_discounted"},priority:$("msPriority").value,scheduled_at:date.toISOString(),status:internal?"scheduled":"requested",supervisor_approved_at:internal?new Date().toISOString():null,instructions:$("msDescription")?.value.trim()||title,notes:JSON.stringify({maintenance_category:category,title,description:$("msDescription")?.value.trim()||null,billing_mode:"worked_time_catalog_hourly",catalog_service_id:catalogSel.value,catalog_service_code:catalogOpt?.dataset?.code||null,catalog_service_name:catalogOpt?.textContent||null,catalog_tax_included:catalogIsGross,estimated_cost:Number($("msEstimated")?.value||0),actual_cost:Number($("msActual")?.value||0),notes:$("msNotes")?.value.trim()||null}),tax_country:"ES",requested_items:[{category:"maintenance",code:catalogOpt?.dataset?.code||"maintenance",name:catalogOpt?.textContent||title,quantity:1,unit_price:catalogPrice,tax:catalogIsGross,detail:"Tarifa por hora · cálculo final automático por tiempo trabajado"}],additional_items:[],pricing:{maintenance:true,rate_key:$("msRate")?.value==="emergency"?"emergency":"normal",emergency_24h:$("msRate")?.value==="emergency",category,billing_mode:"worked_time_catalog_hourly",catalog_service_id:catalogSel.value,catalog_service_code:catalogOpt?.dataset?.code||null,catalog_service_name:catalogOpt?.textContent||null,hourly_rate:catalogPrice||null,catalog_tax_included:catalogIsGross,worked_minutes:null,worked_hours:null,subtotal:null,tax:null,total:null,estimated_cost:Number($("msEstimated")?.value||0),actual_cost:Number($("msActual")?.value||0)},laundry:false,created_by:currentUser.id,updated_by:currentUser.id,created_at:new Date().toISOString(),updated_at:new Date().toISOString(),created_by_at:new Date().toISOString(),updated_by_at:new Date().toISOString()};
 if(demoMode){DEMO_SERVICES.unshift({id:"demo-"+code.toLowerCase(),...payload,subtotal,tax_amount:tax,total:gross,employee_name:null});closeModal();toast("Servicio de mantenimiento ficticio creado · "+code);renderServicesMaster();return}
 const useMaintenanceCreationRpc=internal&&["admin","supervisor"].includes(role())||role()==="maintenance_technician";
 const created=useMaintenanceCreationRpc
  ? await sb.rpc("create_maintenance_service",{p_payload:payload}).then(r=>({data:r.data?{id:r.data}:null,error:r.error}))
  : await sb.from("services").insert(payload).select("id").single();
 if(created.error){toast("No se pudo crear el servicio de mantenimiento: "+created.error.message);return}
 const invoiceFiles=Array.from($("msInvoiceFiles")?.files||[]);let invoiceSaved=0,invoiceErrors=[];
 for(const file of invoiceFiles){
  if(file.size>50*1024*1024){invoiceErrors.push(file.name+" (máximo 50 MB)");continue}
  const ext=(file.name.split(".").pop()||"bin").toLowerCase().replace(/[^a-z0-9]/g,"");
  const path=currentProfile.company_id+"/"+created.data.id+"/"+crypto.randomUUID()+"."+ext;
  const up=await sb.storage.from("service-media").upload(path,file,{upsert:false,contentType:file.type||"application/octet-stream"});
  if(up.error){invoiceErrors.push(file.name+": "+up.error.message);continue}
  const ins=await sb.from("service_media").insert({company_id:currentProfile.company_id,service_id:created.data.id,uploaded_by:currentUser.id,media_type:"invoice_document",storage_path:path,file_name:file.name,mime_type:file.type||"application/octet-stream",size_bytes:file.size});
  if(ins.error){await sb.storage.from("service-media").remove([path]);invoiceErrors.push(file.name+": "+ins.error.message);continue}
  invoiceSaved++;
 }
 await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:created.data.id,actor_id:currentUser.id,event_type:"requested",metadata:{service_kind:"maintenance",pricing_source:"maintenance_catalog_hourly",catalog_service_id:catalogSel.value}});
 if(employeeId&&internal&&!["employee","maintenance_technician"].includes(role())){
   const asg=await sb.rpc("assign_service_employee",{p_service_id:created.data.id,p_employee_id:employeeId,p_force:false});
   if(asg.error){closeModal();toast("Servicio creado, pero no se pudo designar: "+asg.error.message);renderServicesMaster();return}
 }
 closeModal();toast("✓ Serviço de manutenção criado."+(invoiceSaved?" "+invoiceSaved+" documento(s) anexado(s).":"")+(invoiceErrors.length?" Alguns anexos falharam: "+invoiceErrors.join("; "):""));renderServicesMaster();
}
function toggleCleaningUrgency24(){
 const p=$("mpPriority");if(!p)return;
 p.value=p.value==="urgent"?"normal":"urgent";
 toast(p.value==="urgent"?"🚨 Limpieza marcada como urgente":"Urgencia de limpieza retirada");
}
function masterFilterProperties(){
 const cid=$("mpClient")?.value,sel=$("mpProperty");if(!sel)return;
 const props=demoMode?DEMO_PROPERTIES:(window.__mpProps||[]);
 const own=cid?props.filter(x=>x.client_id===cid):[];
 sel.setAttribute("translate","no");sel.innerHTML=own.length?own.map(x=>"<option translate='no' value='"+x.id+"'>"+esc(x.code)+" · "+esc(x.name)+" · "+esc(x.property_type||"")+"</option>").join(""):"<option translate='no' value=''>"+(cid?"Este cliente não tem apartamentos registados":"Selecione primeiro um cliente")+"</option>";
 if(own.length)sel.value=own[0].id;
 masterLoadPropertyBeds();
}

let __romanoServiceDiscountsEnabled=true;
let __mpDiscountPreviewRequest=0;
function toggleServiceDiscounts(){
 __romanoServiceDiscountsEnabled=!__romanoServiceDiscountsEnabled;
 masterRecalc();
 toast(__romanoServiceDiscountsEnabled?"Descontos ativados para este serviço.":"Descontos desativados para este serviço.");
}
async function masterUpdateDiscountSummary(){
 const box=$("mpDiscountSummary");if(!box)return;
 const request=++__mpDiscountPreviewRequest;
 const clientId=$("mpClient")?.value||null;
 let cleaningPct=0,laundryPct=0,clientDiscountsEnabled=true;
 if(clientId){
  if(demoMode){const c=demoFindClient(clientId)||{};clientDiscountsEnabled=c.discounts_enabled!==false;cleaningPct=Number(c.cleaning_discount_percent||0);laundryPct=Number(c.laundry_discount_percent||0)}
  else{
   const q=await sb.from("clients").select("cleaning_discount_percent,laundry_discount_percent,discounts_enabled").eq("id",clientId).eq("company_id",currentProfile.company_id).maybeSingle();
   if(q.error){if(request===__mpDiscountPreviewRequest)box.innerHTML="<div class='muted'>Não foi possível carregar os descontos deste cliente.</div>";return}
   clientDiscountsEnabled=q.data?.discounts_enabled!==false;cleaningPct=Number(q.data?.cleaning_discount_percent||0);laundryPct=Number(q.data?.laundry_discount_percent||0);
  }
 }
 if(request!==__mpDiscountPreviewRequest)return;
 const isAlehost=clientId==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a";
 const clientCleaningPct=cleaningPct,clientLaundryPct=isAlehost?3:laundryPct;
 if(!__romanoServiceDiscountsEnabled||!clientDiscountsEnabled){cleaningPct=0;laundryPct=0}
 if(isAlehost&&__romanoServiceDiscountsEnabled&&clientDiscountsEnabled){cleaningPct=0;laundryPct=3}
 const clean=masterSelectedCleaning(),items=masterItemRows();
 const originalSub=Number($("mpSub")?.dataset?.v||0),originalTax=Number($("mpTax")?.dataset?.v||0),originalTotal=Number($("mpTotal")?.dataset?.v||0);
 const vatRate=Number($("mpVat")?.value||21)/100;
 const specialAlehost=isAlehost&&/^T[1-3]-/.test(clean.opt?.code||"");
 if(specialAlehost){
  const active=__romanoServiceDiscountsEnabled&&clientDiscountsEnabled,discountGross=active?Math.floor(originalTotal*0.07*100)/100:0,finalTotal=Math.max(0,Math.round((originalTotal-discountGross)*100)/100),vatAfter=Math.max(0,Math.round((originalTax-(discountGross-Math.floor(discountGross/(1+vatRate)*100)/100))*100)/100),subAfter=Math.max(0,Math.round((finalTotal-vatAfter)*100)/100);
  const code=clean.opt.code,base=Number(clean.price||0),linen=code.startsWith("T3-")?3:code.startsWith("T2-")?2:1;
  const rows=[["Limpeza base · sem IVA",base],["IVA da limpeza ("+Math.round(vatRate*100)+"%)",base*vatRate],["Packs de roupa · "+linen+" × 20,41 € · IVA incluído",linen*20.41],["Amenities · 1 kit · IVA incluído",1.5],["Kit cozinha · 1 kit · IVA incluído",2.5],["Total antes do desconto · IVA incluído",originalTotal],["Desconto de 7% sobre o total com IVA",-discountGross],["Subtotal após desconto",subAfter],["IVA após desconto",vatAfter],["TOTAL FINAL COM IVA",finalTotal]];
  box.innerHTML="<div class='panel-head'><h3>Valores separados · ALEHOST "+esc(code.slice(0,2))+"</h3><span class='pill'>"+(active?"Desconto de 7%":"Descontos desativados")+"</span></div>"+rows.map((x,i)=>"<div class='line-item'><span>"+(i===7?"<strong>"+x[0]+"</strong>":x[0])+"</span><b>"+(i===6?"− ":"")+masterMoney(Math.abs(x[1]))+"</b></div>").join("");
  return;
 }
 const laundryBase=masterExtraLinenBase(items,clean.opt?.code);
 const extraGross=Math.round(laundryBase*100)/100;
 const cleaningBase=Math.round(Number(clean.price||0)*Number(clean.qty||1)*100)/100;
 const cleaningDiscount=Math.round(cleaningBase*cleaningPct)/100,laundryDiscount=Math.round(extraGross*laundryPct)/100;
 const discountTotal=Math.round((cleaningDiscount+laundryDiscount)*100)/100;
 const discountWithVat=Math.round(discountTotal*(1+vatRate)*100)/100;
 const total=Math.max(0,Math.round((originalTotal-discountWithVat)*100)/100);
 const subtotal=Math.max(0,Math.round((originalSub-discountTotal)*100)/100);
 const tax=Math.max(0,Math.round((originalTax-Math.round(discountTotal*vatRate*100)/100)*100)/100);
 const money=v=>masterMoney(Math.round(Number(v||0)*100)/100);
 box.innerHTML="<div class='panel-head' style='display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap'><div><h3 style='margin:0'>Descontos</h3><span class='pill'>"+(__romanoServiceDiscountsEnabled&&clientDiscountsEnabled?"Ativados":"Desativados")+"</span></div><button type='button' class='btn "+(__romanoServiceDiscountsEnabled?"gold":"")+" ' onclick='toggleServiceDiscounts()'>"+(__romanoServiceDiscountsEnabled?"Desativar descontos":"Ativar descontos")+"</button></div>"+
 "<div class='line-item'><span>Valor da limpeza · sem roupa e amenities</span><b>"+money(cleaningBase)+"</b></div>"+
 "<div class='line-item'><span>Desconto na limpeza ("+cleaningPct.toLocaleString('es-ES')+"%)</span><b>− "+money(cleaningDiscount)+"</b></div>"+
 "<div class='line-item'><span>Packs de roupa extra · preço sem IVA</span><b>"+money(extraGross)+"</b></div>"+
 "<div class='line-item'><span>Desconto nos packs extra ("+laundryPct.toLocaleString('es-ES')+"%)</span><b>− "+money(laundryDiscount)+"</b></div>"+
 "<div class='line-item'><span>Total de descontos</span><b>− "+money(discountTotal)+"</b></div>"+
 "<div class='line-item'><span>Subtotal após descontos</span><b>"+money(subtotal)+"</b></div>"+
 "<div class='line-item'><span>IVA recalculado</span><b>"+money(tax)+"</b></div>"+
 "<div class='line-item'><span><strong>TOTAL FINAL COM IVA</strong></span><b class='big-total'>"+money(total)+"</b></div>";
}
function masterRecalc(){const vat=Number($("mpVat")?.value||21)/100,clean=masterSelectedCleaning(),lines=[];if(clean.price!=null)lines.push({name:(clean.opt?.name||"Limpieza")+" · "+masterMoney(clean.price)+(clean.opt?.tax?" IVA incluido":" SIN IVA"),price:clean.price*clean.qty,qty:clean.qty,tax:clean.opt?.tax??clean.cat.tax});masterItemRows().forEach(x=>{const billable=Number(x.billable_quantity??x.quantity);if(x.invalid)lines.push({name:x.name+" · "+x.detail,price:0,qty:x.quantity,tax:true,invalid:true});else if(x.unit_price>0&&billable>0)lines.push({name:x.name,price:x.unit_price*billable,qty:billable,tax:x.tax,detail:x.detail||""})});let sub=0,tax=0,total=0;lines.forEach(x=>{if(x.invalid)return;const gross=x.price;if(x.tax){const net=gross/(1+vat);sub+=net;tax+=gross-net;total+=gross}else{sub+=gross;tax+=gross*vat;total+=gross*(1+vat)}});$("mpLines").innerHTML=lines.length?lines.map(x=>"<div class='line-item'><span>"+esc(x.name)+(x.qty>1?" × "+x.qty:"")+(x.detail?"<small class='muted' style='display:block'>"+esc(x.detail)+"</small>":"")+"</span><b>"+masterMoney(x.price)+"</b></div>").join(""):"<div class='empty'>Seleccione una tarifa o añada elementos.</div>";if(clean.price==null)$("mpLines").innerHTML="<div class='notice'>"+esc(clean.opt?.name||"Tarifa a confirmar")+" · no se suma hasta confirmar el precio.</div>"+$("mpLines").innerHTML;$("mpSub").textContent=masterMoney(sub);$("mpTax").textContent=masterMoney(tax);$("mpTotal").textContent=masterMoney(total);$("mpSub").dataset.v=sub;$("mpTax").dataset.v=tax;$("mpTotal").dataset.v=total;masterUpdateDiscountSummary().catch(()=>{})}
function togglePremiumServiceAssignment(){
 const mode=$("mpAssignmentMode")?.value||"individual";
 const individual=$("mpIndividualAssignment"),team=$("mpTeamAssignment");
 if(individual)individual.style.display=mode==="individual"?"block":"none";
 if(team)team.style.display=mode==="team"?"block":"none";
 if(mode!=="team")document.querySelectorAll(".mpTeamMember").forEach(x=>x.checked=false);
}
async function savePremiumService(){
 const prop=$("mpProperty")?.value;if(!prop){toast("Seleccione un apartamento.");return}
 const clean=masterSelectedCleaning(),items=masterItemRows(),additional=items.filter(x=>x.category==="additional"),code="SRV-"+new Date().getFullYear()+"-"+String(Date.now()).slice(-6),requestedSchedule=romanoMadridInputToDate($("mpDate").value);
 if(Number.isNaN(requestedSchedule.getTime())){toast("Seleccione una fecha y hora válidas.");return}
 const scheduleRuleError=romanoValidateServiceTime(clean.type,requestedSchedule.toISOString());if(scheduleRuleError){toast(scheduleRuleError);return}
 const propRow=(window.__mpProps||[]).find(x=>x.id===prop),clientId=propRow?.client_id||$("mpClient")?.value||null;if(!clientId){toast("El apartamento no está vinculado a un cliente.");return}
 if(role()==="client"){const own=await sb.from("clients").select("id").eq("id",clientId).eq("profile_id",currentUser.id).eq("company_id",currentProfile.company_id).single();if(own.error||!own.data){toast("Este apartamento no pertenece a su cuenta de cliente.");return}}
 const assignmentMode=$("mpAssignmentMode")?.value||"individual";
 const employeeId=assignmentMode==="individual"?($("mpEmployee")?.value||null):null;
 const selectedTeamId=assignmentMode==="team"?($("mpTeamChoice")?.value||null):null;
 const selectedTeamMemberIds=assignmentMode==="team"?[...document.querySelectorAll(".mpTeamMember:checked")].map(x=>x.value):[];
 const internal=["admin","supervisor"].includes(role());
 if(internal&&assignmentMode==="individual"&&!employeeId){toast("Seleccione un funcionario o elija otra forma de atribución.");return}
 if(internal&&assignmentMode==="team"&&(!selectedTeamId||!selectedTeamMemberIds.length)){toast("Seleccione el equipo y marque al menos un funcionario.");return}
 const discountQuery=demoMode?{data:demoFindClient(clientId)||{},error:null}:await sb.from("clients").select("cleaning_discount_percent,laundry_discount_percent,discounts_enabled").eq("id",clientId).eq("company_id",currentProfile.company_id).single();
 if(discountQuery.error){toast("No se pudieron cargar los descuentos del cliente: "+discountQuery.error.message);return}
 const clientDiscountsEnabled=discountQuery.data?.discounts_enabled!==false,discountsActive=__romanoServiceDiscountsEnabled&&clientDiscountsEnabled;
 const originalSub=Number($("mpSub")?.dataset?.v||0),originalTax=Number($("mpTax")?.dataset?.v||0),originalTotal=Number($("mpTotal")?.dataset?.v||0);
 const vatRate=Number($("mpVat")?.value||21)/100;
 const sofaBedBase=Math.round(masterExtraLinenBase(items,clean.opt?.code)*100)/100;
 const cleaningBase=Math.round(Number(clean.price||0)*Number(clean.qty||1)*100)/100;
 const isAlehost=clientId==="9ea22348-9d61-47dc-89b0-c0dfbd5fc56a",specialAlehost=isAlehost&&/^T[1-3]-/.test(clean.opt?.code||"");
 let discountAmount=0,discountWithVat=0,discountedTotal=originalTotal,discountedSub=originalSub,discountedTax=originalTax,cleaningDiscountAmount=0,sofaBedDiscountAmount=0;
 if(specialAlehost){
  discountWithVat=discountsActive?Math.floor(originalTotal*0.07*100)/100:0;
  const discountNet=Math.floor((discountWithVat/(1+vatRate))*100)/100;
  discountAmount=discountNet;
  discountedTotal=Math.max(0,Math.round((originalTotal-discountWithVat)*100)/100);
  discountedTax=Math.max(0,Math.round((discountedTotal-(originalSub-discountNet))*100)/100);
  discountedSub=Math.max(0,Math.round((discountedTotal-discountedTax)*100)/100);
 }else{
  const clientCleaningPct=Math.max(0,Math.min(100,Number(discountQuery.data?.cleaning_discount_percent||0))),cleaningPct=discountsActive?clientCleaningPct:0;
  cleaningDiscountAmount=Math.round(cleaningBase*cleaningPct)/100;
  sofaBedDiscountAmount=Math.round(sofaBedBase*(discountsActive?3:0))/100;
  discountAmount=Math.round((cleaningDiscountAmount+sofaBedDiscountAmount)*100)/100;
  discountWithVat=Math.round((cleaningDiscountAmount*(1+vatRate)+sofaBedDiscountAmount)*100)/100;
  discountedTotal=Math.max(0,Math.round((originalTotal-discountWithVat)*100)/100);
  discountedSub=Math.max(0,Math.round((originalSub-discountAmount)*100)/100);
  discountedTax=Math.max(0,Math.round((originalTax-Math.round(cleaningDiscountAmount*vatRate*100)/100)*100)/100);
 }
 const discountDetails={enabled:discountsActive,cleaning_percent:specialAlehost?(discountsActive?7:0):Number(discountQuery.data?.cleaning_discount_percent||0),cleaning_original:Math.round(cleaningBase*100)/100,cleaning_discount:Math.round(cleaningDiscountAmount*100)/100,laundry_percent:specialAlehost?0:3,laundry_original:sofaBedBase,laundry_discount:Math.round(sofaBedDiscountAmount*100)/100,discount_total:discountAmount,discount_including_vat:discountWithVat,subtotal_original:originalSub,subtotal_discounted:discountedSub,tax_original:originalTax,tax_discounted:discountedTax,total_original:originalTotal,total_discounted:discountedTotal,sofa_bed_discount_percent:discountsActive&&!specialAlehost?3:0,sofa_bed_discount_amount:Math.round(sofaBedDiscountAmount*100)/100};
 const payload={company_id:currentProfile.company_id,client_id:clientId,property_id:prop,code,service_type:clean.type,typology:clean.opt?.code||null,pricing_code:clean.opt?.code||null,agreed_amount:discountedSub,discount_details:discountDetails,priority:$("mpPriority").value,scheduled_at:requestedSchedule.toISOString(),status:internal?"scheduled":"requested",supervisor_approved_at:internal?new Date().toISOString():null,requested_items:items.filter(x=>x.category!=="additional"),instructions:$("mpNotes").value.trim()||null,notes:null,tax_country:$("mpVat").value==="23"?"PT":"ES",laundry:true,additional_items:additional,created_by:currentUser.id,updated_by:currentUser.id,created_by_at:new Date().toISOString(),updated_by_at:new Date().toISOString(),pricing:{cleaning_original:clean.price,cleaning_tax_included:!!clean.opt?.tax,cleaning_quantity:clean.qty,urgent_cleaning:$("mpPriority").value==="urgent",cleaning_basis:clean.cat.basis,subtotal:discountedSub,tax:discountedTax,total:discountedTotal,discount_details:discountDetails,sofa_type:$("mpSofaType").value,sofa_quantity:masterSelectedQty("SOFA_BED")}};
 if(demoMode){const sub=discountedSub,tax=discountedTax,total=discountedTotal;DEMO_SERVICES.unshift({id:"demo-"+code.toLowerCase(),...payload,subtotal:sub,tax_amount:tax,total,employee_name:null});closeModal();toast("Servicio limpieza ficticio creado · "+code);renderServicesMaster();return}
 const created=await sb.from("services").insert(payload).select("id").single();if(created.error){toast("No se pudo crear el servicio: "+created.error.message);return}
 const ev=await sb.from("service_events").insert({company_id:currentProfile.company_id,service_id:created.data.id,actor_id:currentUser.id,event_type:"requested",metadata:{service_kind:"cleaning",dispatch_window_minutes:5,pricing_source:"service_catalog"}});
 if(employeeId&&internal){
   const asg=await sb.rpc("assign_service_employee",{p_service_id:created.data.id,p_employee_id:employeeId,p_force:false});
   if(asg.error){closeModal();toast("Servicio creado, pero no se pudo designar: "+asg.error.message);renderServicesMaster();return}
 }
 if(selectedTeamId&&internal){
   const asg=await sb.rpc("assign_company_team_to_service",{p_service_id:created.data.id,p_team_id:selectedTeamId,p_employee_profile_ids:selectedTeamMemberIds});
   if(asg.error){closeModal();toast("Servicio creado, pero no se pudo asignar a la equipa: "+asg.error.message);renderServicesMaster();return}
 }
 closeModal();
 if(ev.error)toast("Servicio "+code+" creado, pero el evento no pudo guardarse: "+ev.error.message);
 else toast(employeeId&&internal?"✓ Servicio limpieza creado y enviado al funcionario para aceptación.":"✓ Servicio limpieza creado.");
 renderServicesMaster();
}
let __activeChatId=null,__activeChatTitle="",__chatRoleThreads={};
function romanoBytesToBase64Url(bytes){
 let s="";for(const b of bytes)s+=String.fromCharCode(b);
 return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function romanoBase64UrlToUint8Array(base64String){
 const padding="=".repeat((4-base64String.length%4)%4);
 const base64=(base64String+padding).replace(/-/g,"+").replace(/_/g,"/");
 const raw=atob(base64);const out=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);
 return out;
}
async function enableRomanoPush(){
 const btn=$("romanoPushBtn");
 if(!("serviceWorker" in navigator)||!("PushManager" in window)||!("Notification" in window)){
   toast("Las notificaciones push no están disponibles en este dispositivo.");
   return false;
 }
 try{
   if(Notification.permission==="denied"){
     toast("Las notificaciones están bloqueadas en el dispositivo. Actívelas en Ajustes del navegador/app.");
     return false;
   }
   if(Notification.permission!=="granted"){
     const permission=await Notification.requestPermission();
     if(permission!=="granted"){toast("Debe permitir las notificaciones para recibir mensajes fuera del app.");return false}
   }
   if(btn){btn.disabled=true;btn.textContent="⏳ Activando…";}
   const reg=await navigator.serviceWorker.ready;
   const {data:{session}}=await sb.auth.getSession();
   if(!session?.access_token)throw new Error("Sesión no válida.");
   const keyRes=await fetch(SUPABASE_URL+"/functions/v1/romano-push",{
     method:"POST",
     headers:{Authorization:"Bearer "+session.access_token,apikey:SUPABASE_KEY,"Content-Type":"application/json"},
     body:JSON.stringify({action:"public-key"})
   });
   const keyRaw=await keyRes.text();let keyData={};try{keyData=JSON.parse(keyRaw)}catch{}
   if(!keyRes.ok||!keyData.publicKey)throw new Error(keyData.error||"No se pudo configurar el servicio de notificaciones.");
   let sub=await reg.pushManager.getSubscription();
   if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:romanoBase64UrlToUint8Array(keyData.publicKey)});
   const json=sub.toJSON();
   const p256dh=romanoBytesToBase64Url(new Uint8Array(await sub.getKey("p256dh")));
   const auth=romanoBytesToBase64Url(new Uint8Array(await sub.getKey("auth")));
   const up=await sb.from("push_subscriptions").upsert({
     company_id:currentProfile.company_id,user_id:currentUser.id,endpoint:json.endpoint,p256dh,auth,
     user_agent:navigator.userAgent,app_origin:location.origin,updated_at:new Date().toISOString()
   },{onConflict:"user_id,endpoint"});
   if(up.error)throw up.error;
   if(btn){btn.disabled=false;btn.textContent="🔔 Notificaciones activadas";btn.classList.add("gold");}
   toast("Notificaciones activadas. Recibirá mensajes aunque el app esté cerrado.");
   return true;
 }catch(err){
   if(btn){btn.disabled=false;btn.textContent="🔔 Activar notificaciones";}
   toast(err?.message||String(err));return false;
 }
}
async function syncRomanoPushState(){
 const btn=$("romanoPushBtn");if(!btn)return;
 if("Notification" in window&&Notification.permission==="granted"){
   try{
     const reg=await navigator.serviceWorker.ready;
     const sub=await reg.pushManager.getSubscription();
     if(sub){btn.textContent="🔔 Notificaciones activadas";btn.classList.add("gold");return}
   }catch(e){}
 }
}
function chatTitleFor(roleName){return "Cliente ↔ "+(roleName==="supervisor"?"Supervisor":"Administrador")}
async function findOrCreateRoleThread(targetRole){
 const title=chatTitleFor(targetRole);
 const p=await sb.from("profiles").select("id,full_name,email,role").eq("company_id",currentProfile.company_id).eq("role",targetRole).eq("active",true).order("full_name").limit(1);
 if(p.error){toast(p.error.message);return null}
 const target=p.data?.[0];if(!target){toast("No hay "+(targetRole==="supervisor"?"supervisor":"administrador")+" disponible.");return null}
 const q=await sb.from("chat_threads").select("id,title,thread_type,created_at,updated_at").eq("company_id",currentProfile.company_id).eq("created_by",currentUser.id).eq("title",title).eq("thread_type","direct").order("created_at",{ascending:true}).limit(1);
 if(q.error){toast(q.error.message);return null}
 let thread=q.data?.[0];
 if(!thread){
   const c=await sb.rpc("create_client_staff_chat",{target_profile_id:target.id,chat_title:title});
   if(c.error){toast(c.error.message);return null}
   thread={id:c.data,title,thread_type:"direct",created_at:new Date().toISOString(),updated_at:new Date().toISOString()};
 }
 return thread;
}
function stopChatPolling(){if(window.__chatPoll){clearInterval(window.__chatPoll);window.__chatPoll=null}}
function stopChatRealtime(){if(window.__chatRealtime){try{sb.removeChannel(window.__chatRealtime)}catch(e){}window.__chatRealtime=null}}
function stopChatDirectoryRealtime(){if(window.__chatDirectoryRealtime){try{sb.removeChannel(window.__chatDirectoryRealtime)}catch(e){}window.__chatDirectoryRealtime=null}}
function startChatRealtime(){
 stopChatRealtime();
 if(!__activeChatId||!sb?.channel)return;
 window.__chatRealtime=sb.channel("romano-chat-"+__activeChatId)
   .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages",filter:"thread_id=eq."+__activeChatId},()=>{})
   .subscribe();
}
function startChatDirectoryRealtime(){
 stopChatDirectoryRealtime();
 if(!sb?.channel)return;
 window.__chatDirectoryRealtime=sb.channel("romano-chat-directory-"+currentUser.id)
   .on("postgres_changes",{event:"INSERT",schema:"public",table:"chat_messages"},async payload=>{
     if(payload.new?.sender_id===currentUser.id)return;
     if(payload.new?.thread_id!==__activeChatId){
       const p=await sb.from("profiles").select("full_name,role").eq("id",payload.new.sender_id).maybeSingle();
       const who=p.data?.full_name||((p.data?.role==="supervisor")?"Supervisor":"Novo contato");
       toast("💬 Nova mensagem de "+who);
     }
   })
   .subscribe();
}
function startChatPolling(){stopChatPolling();window.__chatPoll=null;}
async function renderChatPremium(){
 stopChatPolling();stopChatRealtime();startChatDirectoryRealtime();__activeChatId=null;__activeChatTitle="";
 const chatRole=role();
 const contact='<div class="panel" style="margin-bottom:12px"><div class="panel-head"><div><h3>Contacto ROMANO PROPERTY CARE</h3><div class="muted">WhatsApp · E-mail · Chat interno · disponible para todos los perfiles</div></div><div class="pill">🔔 Mensajes en tiempo real</div></div><div class="actions"><a class="btn gold" href="https://wa.me/34607250245" target="_blank" rel="noopener">WhatsApp directo</a><a class="btn" href="mailto:romanogestao@gmail.com">E-mail de la empresa</a><button type="button" class="btn" id="romanoPushBtn" onclick="enableRomanoPush()">🔔 Activar notificaciones</button></div></div>';
 $("content").innerHTML=contact+'<div class="romano-chat-page" id="romanoChatPage"><aside class="romano-chat-sidebar"><div class="romano-chat-sidebar-head"><h3>Chat ROMANO</h3><div class="muted">Conversaciones privadas</div></div><div id="romanoChatContacts"></div></aside><section class="romano-chat-main"><div id="romanoChatHead" class="romano-chat-head"><div class="romano-chat-empty">Seleccione una conversación</div></div><div id="romanoChatMessages" class="romano-chat-messages"><div class="romano-chat-empty"><div><strong>💬 Chat ROMANO</strong><br>Seleccione Supervisor o Administrador.</div></div></div><form id="romanoChatCompose" class="romano-chat-compose" onsubmit="sendChatPremium(event)" style="display:none"><button type="button" class="romano-chat-mobile-back" onclick="closeMobileChat()">‹</button><input id="romanoChatBody" placeholder="Escriba un mensaje..." autocomplete="off"><label class="romano-chat-attach" title="Enviar foto, vídeo o documento">📎<input id="romanoChatMedia" type="file" accept="image/*,video/*,.pdf,.doc,.docx,.xls,.xlsx,.txt" multiple hidden onchange="chatMediaSelected()"></label><button type="button" id="romanoChatVoiceBtn" class="romano-chat-attach" title="Gravar mensagem de voz" onclick="toggleChatVoice()">🎙️</button><button type="submit">Enviar</button></form></section></div>';
 await renderChatContacts();
 syncRomanoPushState();
 startChatPolling();
}
async function renderChatContacts(){
 const el=$("romanoChatContacts");if(!el)return;
 if(role()==="client"){
   const sup=await findOrCreateRoleThread("supervisor");
   const adm=await findOrCreateRoleThread("admin");
   __chatRoleThreads={supervisor:sup,admin:adm};
   const contacts=[["supervisor",sup,"Supervisor"],["admin",adm,"Administrador"]];
   el.innerHTML=contacts.map(([key,t,label])=>'<button class="romano-chat-contact '+(t?.id===__activeChatId?"active":"")+'" onclick="selectRoleChat(\''+key+'\')"><span class="rc-avatar">'+(key==="supervisor"?"S":"A")+'</span><span class="rc-info"><b>'+label+'</b><small>Conversación privada</small></span></button>').join("");
 }else{
   const targetRoles=role()==="admin"?["supervisor","employee","maintenance_technician","client"]:role()==="supervisor"?["admin","employee","maintenance_technician"]:["supervisor","admin"];
   const contacts=[];
   for(const targetRole of targetRoles){
     const q=await sb.from("profiles").select("id,full_name,role").eq("company_id",currentProfile.company_id).eq("role",targetRole).eq("active",true).neq("id",currentUser.id).order("full_name");
     (q.data||[]).forEach(target=>contacts.push([target.id,targetRole,target.full_name|| (targetRole==="supervisor"?"Supervisor":targetRole==="employee"?"Funcionario de Limpieza":targetRole==="maintenance_technician"?"Técnico de Mantenimiento":"Cliente")]));
   }
   el.innerHTML=contacts.map(([id,key,label])=>'<button class="romano-chat-contact" onclick="selectDirectChat(\''+id+'\',\''+key+'\')"><span class="rc-avatar">'+(key==="supervisor"?"S":key==="employee"?"F":key==="maintenance_technician"?"T":"C")+'</span><span class="rc-info"><b>'+esc(label)+'</b><small>Chat privado</small></span></button>').join("")||'<div class="romano-chat-empty">No hay contactos disponibles.</div>';
 }
}
async function selectDirectChat(targetId,targetRole){
 if(!["admin","supervisor","employee","maintenance_technician"].includes(role()))return;
 const target=await sb.from("profiles").select("id,full_name,role").eq("id",targetId).eq("company_id",currentProfile.company_id).eq("active",true).maybeSingle();
 if(target.error||!target.data){toast("Destinatario no disponible.");return}
 const q=await sb.rpc("create_staff_chat",{target_profile_id:target.data.id});
 if(q.error){toast(q.error.message||"No se pudo abrir la conversación.");return}
 await openChatPremium(q.data,target.data.full_name||targetRole);
}
async function selectRoleChat(targetRole){
 let thread=null;
 if(role()==="client"){
   thread=__chatRoleThreads[targetRole]||await findOrCreateRoleThread(targetRole);
   if(!thread)return;
   __chatRoleThreads[targetRole]=thread;
 }else if(role()==="admin"||role()==="supervisor"||["employee","maintenance_technician"].includes(role())){
   const target=await sb.from("profiles").select("id,full_name,role").eq("company_id",currentProfile.company_id).eq("role",targetRole).eq("active",true).neq("id",currentUser.id).order("full_name").limit(1).maybeSingle();
   if(target.error||!target.data){toast("Destinatario no disponible.");return}
   const c=await sb.rpc("create_staff_chat",{target_profile_id:target.data.id});
   if(c.error){toast(c.error.message||"No se pudo abrir la conversación.");return}
   thread={id:c.data,title:(currentProfile.full_name||"")+" ↔ "+(target.data.full_name|| (targetRole==="supervisor"?"Supervisor":"Administrador"))};
 }else return;
 await openChatPremium(thread.id,targetRole==="supervisor"?"Supervisor":"Administrador");
}
async function startRoleChat(targetRole){return selectRoleChat(targetRole)}
async function newChatPremium(){return selectRoleChat("admin")}
async function refreshChatMessages(){
 if(!__activeChatId)return;
 const r=await sb.from("chat_messages").select("id,sender_id,body,media_type,media_path,media_name,media_mime,created_at,deleted_for_everyone_at").eq("thread_id",__activeChatId).order("created_at",{ascending:true});
 const box=$("romanoChatMessages");if(!box)return;
 if(r.error){toast(r.error.message||"No se pudieron cargar los mensajes.");return;}
 const rows=r.data||[];
 const dels=await sb.from("chat_message_deletions").select("message_id").eq("profile_id",currentUser.id);
 const deletedForMe=new Set((dels.data||[]).map(x=>x.message_id));
 const visibleRows=rows.filter(x=>!deletedForMe.has(x.id));
 const signature=visibleRows.map(x=>[x.id,x.sender_id,x.body||"",x.media_path||"",x.deleted_for_everyone_at||"",x.created_at].join("|")).join("||");
 if(window.__chatLastSignature===signature && box.dataset.chatReady==="1")return;
 window.__chatLastSignature=signature;
 const rendered=await Promise.all(visibleRows.map(async x=>{
   const mine=x.sender_id===currentUser.id;
   let media="";
   if(!x.deleted_for_everyone_at && x.media_path){
     const s=await sb.storage.from("chat-media").createSignedUrl(x.media_path,600);
     if(s.data?.signedUrl){
       if(x.media_type==="video") media='<div class="romano-chat-media"><video controls playsinline preload="metadata" src="'+esc(s.data.signedUrl)+'"></video></div>';
       else if(x.media_type==="image") media='<div class="romano-chat-media"><img src="'+esc(s.data.signedUrl)+'" alt="'+esc(x.media_name||"Foto")+'"></div>';
       else if(x.media_type==="audio") media='<div class="romano-chat-audio"><audio controls preload="metadata" src="'+esc(s.data.signedUrl)+'"></audio></div>';
       else media='<a class="romano-chat-file" href="'+esc(s.data.signedUrl)+'" target="_blank" rel="noopener" download="'+esc(x.media_name||"Documento")+'">📄 '+esc(x.media_name||"Documento")+' <span>· Abrir</span></a>';
     } else media='<div class="romano-chat-file romano-chat-file-error">📄 '+esc(x.media_name||"Documento")+'<small>Archivo no disponible</small></div>';
   }
   const content=x.deleted_for_everyone_at
     ? '<div class="romano-deleted">🚫 Mensaje eliminado</div>'
     : ((x.body?'<div class="romano-bubble-text">'+esc(x.body)+'</div>':"")+media);
   const actions=x.deleted_for_everyone_at ? "" : '<button type="button" class="romano-bubble-more" aria-label="Más opciones" onclick="event.stopPropagation();this.parentElement.classList.toggle(\'show-actions\')">⋯</button>'+(mine ? '<div class="romano-bubble-actions"><button type="button" onclick="deleteChatMessage(\''+x.id+'\',\'me\')">Eliminar para mí</button><button type="button" onclick="deleteChatMessage(\''+x.id+'\',\'everyone\')">Eliminar para todos</button></div>' : '<div class="romano-bubble-actions"><button type="button" onclick="deleteChatMessage(\''+x.id+'\',\'me\')">Eliminar para mí</button></div>');
   return '<div class="romano-bubble-row '+(mine?"mine":"")+'"><div class="romano-bubble-wrap"><div class="romano-bubble '+(mine?"mine":"theirs")+'">'+content+'<div class="romano-bubble-time">'+esc(new Date(x.created_at).toLocaleTimeString("es-ES",{hour:"2-digit",minute:"2-digit"}))+'</div></div>'+actions+'</div></div>';
 }));
 box.innerHTML=rendered.join("")||'<div class="romano-chat-empty"><div>Aún no hay mensajes.<br>Escriba el primero.</div></div>';
 box.dataset.chatReady="1";
 box.scrollTop=box.scrollHeight;
}
async function deleteChatMessage(id,mode){
 const label=mode==="everyone"?"para todos":"solo para ti";
 if(!confirm("¿Eliminar este mensaje "+label+"?"))return;
 const r=await sb.rpc("delete_chat_message",{p_message_id:id,p_mode:mode});
 if(r.error){toast(r.error.message||"No se pudo eliminar el mensaje.");return}
 window.__chatLastSignature=null;
 await refreshChatMessages();
}
function chatMediaSelected(){
 const files=Array.from($("romanoChatMedia")?.files||[]);
 if(files.length)toast(files.length===1?"Foto/vídeo adjunto listo para enviar.":files.length+" archivos listos para enviar.");
}
async function toggleChatVoice(){
 const btn=$("romanoChatVoiceBtn");
 if(window.__romanoRecorder){
   try{window.__romanoRecorder.stop()}catch(e){}
   return;
 }
 if(!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder==="undefined"){toast("Este dispositivo no permite grabar mensajes de voz.");return}
 try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:true});
   const mime=["audio/webm;codecs=opus","audio/webm","audio/mp4","audio/ogg"].find(x=>MediaRecorder.isTypeSupported(x))||"";
   const rec=mime?new MediaRecorder(stream,{mimeType:mime}):new MediaRecorder(stream);
   const chunks=[];window.__romanoRecorder=rec;
   if(btn){btn.textContent="⏹️";btn.classList.add("recording");}
   rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
   rec.onstop=async()=>{
     stream.getTracks().forEach(t=>t.stop());window.__romanoRecorder=null;
     if(btn){btn.textContent="🎙️";btn.classList.remove("recording");}
     const blob=new Blob(chunks,{type:rec.mimeType||"audio/webm"});
     if(!blob.size)return;
     try{
       const ext=(rec.mimeType||"").includes("mp4")?"m4a":(rec.mimeType||"").includes("ogg")?"ogg":"webm";
       const file=new File([blob],"voz-"+Date.now()+"."+ext,{type:blob.type||"audio/webm"});
       await uploadChatMediaFile(file);window.__chatLastSignature=null;await refreshChatMessages();
     }catch(err){toast(err.message||String(err))}
   };
   rec.start();
   toast("Grabando mensaje de voz… pulse de nuevo para terminar.");
 }catch(err){toast("No se pudo acceder al micrófono: "+(err.message||String(err)))}
}
async function uploadChatMediaFile(file){
 if(!__activeChatId)throw new Error("Seleccione una conversación.");
 const type=file.type||"";
 const allowed=type.startsWith("image/")||type.startsWith("video/")||type.startsWith("audio/")||["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/vnd.ms-excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet","text/plain"].includes(type);
 if(!allowed)throw new Error("Formato no permitido. Puedes enviar foto, vídeo o documento PDF/Word/Excel.");
 if(file.size>50*1024*1024)throw new Error("Cada archivo no puede superar 50 MB.");
 const {data:{session}}=await sb.auth.getSession();
 if(!session?.access_token)throw new Error("Sesión no válida. Vuelva a iniciar sesión.");
 const form=new FormData();form.append("thread_id",__activeChatId);form.append("file",file,file.name);
 const res=await fetch(SUPABASE_URL+"/functions/v1/send-chat-media",{method:"POST",headers:{Authorization:"Bearer "+session.access_token,apikey:SUPABASE_KEY},body:form});
 const raw=await res.text();let data={};try{data=JSON.parse(raw)}catch{}
 if(!res.ok||data.error)throw new Error(data.error||"No se pudo enviar el archivo.");
 const mediaType=(type.startsWith("video/")?"video":type.startsWith("image/")?"image":type.startsWith("audio/")?"audio":"document");
 return {media_type:mediaType,media_path:data.media_path,media_name:file.name,media_mime:type||null,media_size:file.size};
}
async function openChatPremium(id,title){
 window.__chatLastSignature=null;
 const oldChatBox=$("romanoChatMessages");if(oldChatBox)oldChatBox.dataset.chatReady="0";
 __activeChatId=id;__activeChatTitle=title||"Conversación";
 const page=$("romanoChatPage"),head=$("romanoChatHead"),compose=$("romanoChatCompose");
 if(!head||!compose)return;
 if(page&&window.innerWidth<=760)page.classList.add("mobile-open");
 const letter=(title||"R").replace(/[^A-Za-zÁÉÍÓÚáéíóú]/g,"").charAt(0)||"R";
 head.innerHTML='<button class="romano-chat-mobile-back" onclick="closeMobileChat()">‹</button><div class="rc-avatar">'+esc(letter)+'</div><div><b>'+esc(title)+'</b><small>● Chat privado · ROMANO PROPERTY CARE</small></div>';
 compose.style.display="flex";
 await refreshChatMessages();
 await renderChatContacts();
 startChatRealtime();
 startChatPolling();
}
function closeMobileChat(){const p=$("romanoChatPage");if(p)p.classList.remove("mobile-open");stopChatRealtime();stopChatPolling();__activeChatId=null;__activeChatTitle=""}
async function sendChatPremium(e){
 e.preventDefault();if(!__activeChatId)return;
 const input=$("romanoChatBody"),body=input?.value.trim()||"",mediaInput=$("romanoChatMedia"),files=Array.from(mediaInput?.files||[]).slice(0,5);
 if(!body&&!files.length)return;
 try{
   if(body){
     const r=await sb.rpc("send_chat_message",{p_thread_id:__activeChatId,p_body:body});
     if(r.error)throw r.error;
   }
   for(const file of files) await uploadChatMediaFile(file);
   input.value="";if(mediaInput)mediaInput.value="";await refreshChatMessages();
 }catch(err){toast(err.message||String(err))}
}

// PWA: register/update the production service worker on every app launch.
if("serviceWorker" in navigator){
  registerRomanoServiceWorker().then(reg=>{if(reg)reg.update().catch(()=>{});});
}
/* ROMANO invoice editor v2: editable line items and service import */
function invoiceLineRow(x={},idx=0){
 const q=Number(x.quantity??1),price=Number(x.unit_price??x.price??0),disc=Number(x.discount_percent||0),rate=Number(x.tax_rate??0);
 return '<tr class="inv-line-row" data-service-id="'+esc(x.service_id||"")+'"><td><input class="inv-desc" oninput="recalcInvoiceLines()" value="'+esc(x.description||"")+'" placeholder="Descrição do serviço ou produto"></td><td><input class="inv-qty" oninput="recalcInvoiceLines()" type="number" min="0" step="0.001" value="'+q+'"></td><td><input class="inv-unit" value="'+esc(x.unit_label||"unidade")+'" placeholder="unidade, hora, limpeza..."></td><td><input class="inv-price" oninput="recalcInvoiceLines()" type="number" min="0" step="0.0001" value="'+price+'"></td><td><input class="inv-disc" oninput="recalcInvoiceLines()" type="number" min="0" max="100" step="0.01" value="'+disc+'"></td><td><select class="inv-tax" onchange="recalcInvoiceLines()"><option value="0" '+(rate===0?"selected":"")+'>0% · isento/autoliquidação</option><option value="6" '+(rate===6?"selected":"")+'>6%</option><option value="10" '+(rate===10?"selected":"")+'>10%</option><option value="21" '+(rate===21?"selected":"")+'>21%</option></select></td><td class="inv-line-total">0,00 €</td><td><button class="btn" type="button" onclick="this.closest(\'tr\').remove();recalcInvoiceLines()">×</button></td></tr>';
}
function invoiceModalHtml(x={}){
 const rows=x.items?.length?x.items:[{description:"",quantity:1,unit_label:"unidad",unit_price:0,discount_percent:0,tax_rate:0}];
 const locked=x.id&&x.status!=="draft";
 return '<form id="invoiceEditorForm" onsubmit="saveInvoiceForm(event,'+(x.id?JSON.stringify(x.id):'null')+')">'+
 '<div class="two"><div class="field"><label>Cliente</label><select id="invClient"><option value="">— Seleccionar —</option>'+x.clientOptions+'</select></div><div class="field"><label>Nº factura</label><input id="invNumber" value="'+esc(x.number||"")+'" placeholder="Se genera automáticamente" '+(x.id?'':'readonly')+'></div></div>'+
 '<div class="two"><div class="field"><label>Estado</label><select id="invStatus"><option value="draft" '+(x.status==="draft"?"selected":"")+'>Borrador</option><option value="sent" '+(x.status==="sent"?"selected":"")+'>Enviada</option><option value="paid" '+(x.status==="paid"?"selected":"")+'>Pagada</option><option value="overdue" '+(x.status==="overdue"?"selected":"")+'>Vencida</option></select></div><div class="field"><label>Vencimiento</label><input id="invDue" type="date" value="'+esc(x.due_at?new Date(x.due_at).toISOString().slice(0,10):"")+'"></div></div>'+
 '<div class="panel" style="margin-top:12px"><div class="panel-head"><div><h3>Linhas da fatura</h3><div class="muted">Descrição, quantidade, unidade, preço, desconto e IVA por linha.</div></div><div class="actions">'+(!locked?'<button class="btn" type="button" onclick="addInvoiceLine()">＋ Adicionar linha</button><button class="btn" type="button" onclick="importInvoiceService()">Importar serviço concluído</button>':'<span class="pill">Fatura emitida · linhas bloqueadas</span>')+'</div></div>'+
 '<div style="overflow:auto"><table class="table" style="min-width:900px"><thead><tr><th>Descrição</th><th>Qtd.</th><th>Unidade</th><th>Preço unit.</th><th>Desc. %</th><th>IVA</th><th>Total linha</th><th></th></tr></thead><tbody id="invoiceLinesBody">'+rows.map(invoiceLineRow).join("")+'</tbody></table></div>'+
 '<div class="two" style="margin-top:12px"><div class="field"><label>Observações / referência</label><textarea id="invNotes" rows="2">'+esc(x.notes||"")+'</textarea></div><div class="panel"><div class="line-item"><span>Base tributável</span><b id="invSubtotalLive">0,00 €</b></div><div class="line-item"><span>IVA total</span><b id="invTaxLive">0,00 €</b></div><div class="line-item"><strong>Total a pagar</strong><strong id="invTotalLive">0,00 €</strong></div></div></div></div>'+
 '<div class="actions" style="margin-top:12px"><button class="btn gold" type="submit">Guardar fatura</button><button class="btn" type="button" onclick="closeModal()">Cancelar</button></div></form>';
}
function addInvoiceLine(x={}){const b=$("invoiceLinesBody");if(!b)return;b.insertAdjacentHTML("beforeend",invoiceLineRow(x,b.children.length));recalcInvoiceLines()}
function recalcInvoiceLines(){
 const body=$("invoiceLinesBody");if(!body)return;
 let base=0,tax=0,total=0;
 [...body.querySelectorAll("tr")].forEach(tr=>{
  const q=Math.max(0,Number(tr.querySelector(".inv-qty")?.value||0)),p=Math.max(0,Number(tr.querySelector(".inv-price")?.value||0)),d=Math.min(100,Math.max(0,Number(tr.querySelector(".inv-disc")?.value||0))),r=Math.max(0,Number(tr.querySelector(".inv-tax")?.value||0));
  const net=Math.round(q*p*(1-d/100)*100)/100,vat=Math.round(net*r)/100,line=net+vat;base+=net;tax+=vat;total+=line;
  const cell=tr.querySelector(".inv-line-total");if(cell)cell.textContent=line.toFixed(2)+" €";
 });
 const set=(id,v)=>{const el=$(id);if(el)el.textContent=v.toFixed(2)+" €"};
 set("invSubtotalLive",base);set("invTaxLive",tax);set("invTotalLive",total);
}
async function importInvoiceService(){
 if(demoMode){toast("A importação de serviços exige ligação de produção.");return}
 try{
  const q=await sb.from("services").select("id,code,service_type,typology,agreed_amount,finished_at,status").eq("company_id",currentProfile.company_id).in("status",["finished","supervised","completed"]).order("finished_at",{ascending:false}).limit(200);
  if(q.error)throw q.error;
  const list=q.data||[];if(!list.length){toast("Não há serviços concluídos disponíveis para importar.");return}
  const choices=list.map((x,i)=>(i+1)+". "+(x.code||x.id)+" · "+(x.service_type||"Serviço")+" · "+(x.typology||"")+" · "+Number(x.agreed_amount||0).toFixed(2)+" €").join("\n");
  const answer=window.prompt("Escolha o número do serviço a importar:\n\n"+choices,"1");
  if(answer===null)return;
  const selected=list[Number(answer)-1];if(!selected){toast("Número de serviço inválido.");return}
  addInvoiceLine({service_id:selected.id,description:[selected.code,selected.service_type,selected.typology].filter(Boolean).join(" · "),quantity:1,unit_label:"serviço",unit_price:Number(selected.agreed_amount||0),discount_percent:0,tax_rate:0});
 }catch(e){toast("Não foi possível carregar serviços: "+(e.message||e))}
}
async function saveInvoiceForm(e,id){
 e.preventDefault();
 const lines=[...($("invoiceLinesBody")?.querySelectorAll("tr")||[])].map((tr,i)=>{
  const quantity=Number(tr.querySelector(".inv-qty").value),unit_price=Number(tr.querySelector(".inv-price").value),discount_percent=Number(tr.querySelector(".inv-disc").value||0),tax_rate=Number(tr.querySelector(".inv-tax").value||0),description=tr.querySelector(".inv-desc").value.trim(),unit_label=tr.querySelector(".inv-unit").value.trim()||"unidad";
  const taxable_base=Math.round(quantity*unit_price*(1-discount_percent/100)*100)/100,tax_amount=Math.round(taxable_base*tax_rate)/100;
  return {description,quantity,unit_label,unit_price,discount_percent,tax_rate,taxable_base,tax_amount,line_total:Math.round((taxable_base+tax_amount)*100)/100,sort_order:i,service_id:tr.dataset.serviceId||null};
 });
 if(!lines.length||lines.some(x=>!x.description||![x.quantity,x.unit_price,x.discount_percent,x.tax_rate].every(Number.isFinite)||x.quantity<0||x.unit_price<0||x.discount_percent<0||x.discount_percent>100)){toast("Verifique as linhas: descrição, quantidade e preço são obrigatórios.");return}
 const subtotal=Math.round(lines.reduce((a,x)=>a+x.taxable_base,0)*100)/100,tax_amount=Math.round(lines.reduce((a,x)=>a+x.tax_amount,0)*100)/100,total=Math.round((subtotal+tax_amount)*100)/100;
 const data={client_id:$("invClient").value||null,number:$("invNumber").value.trim()||nextInvoiceNumber(),status:$("invStatus").value,subtotal,tax_rate:subtotal?Math.round(tax_amount/subtotal*10000)/100:0,tax_amount,total,due_at:$("invDue").value?new Date($("invDue").value+"T23:59:59").toISOString():null};
 if(demoMode){if(id){const x=DEMO_INVOICES.find(v=>v.id===id);if(x)Object.assign(x,data,{items:lines})}else DEMO_INVOICES.unshift({id:"demo-inv-"+Date.now(),created_at:new Date().toISOString(),paid_at:null,...data,items:lines});closeModal();await renderInvoicesPremium();toast("Fatura guardada");return}
 let q=id?await sb.from("invoices").update(data).eq("id",id).eq("company_id",currentProfile.company_id).eq("status","draft").select("id").single():await sb.from("invoices").insert({...data,company_id:currentProfile.company_id}).select("id").single();
 if(q.error){toast("Não foi possível guardar a fatura: "+q.error.message);return}
 const invoiceId=q.data?.id||id;if(!invoiceId){toast("A fatura não foi confirmada.");return}
 const old=await sb.from("invoice_items").delete().eq("invoice_id",invoiceId).eq("company_id",currentProfile.company_id);
 if(old.error){toast("Cabeçalho guardado, mas não foi possível atualizar as linhas: "+old.error.message);return}
 const rows=lines.map(x=>({...x,company_id:currentProfile.company_id,invoice_id:invoiceId}));
 const ins=await sb.from("invoice_items").insert(rows);
 if(ins.error){toast("Fatura guardada, mas falhou a gravação das linhas: "+ins.error.message);return}
 closeModal();await renderInvoicesPremium();toast(id?"Fatura atualizada com linhas detalhadas.":"Fatura criada com linhas detalhadas.");
}
async function newInvoice(){
 if(!canManage()){toast("Só Admin/Supervisor pode criar faturas.");return}
 try{const opts=await financeClientsOptions("");openModal("Nova fatura manual",invoiceModalHtml({clientOptions:opts,status:"draft"}));recalcInvoiceLines()}catch(e){toast(e.message)}
}
async function editInvoice(id){
 if(!canManage()){await viewInvoice(id);return}
 try{
  const key=String(id);let x=__invoiceCache[key]||null;
  if(!x&&!demoMode){const q=await sb.from("invoices").select("*").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(q.error)throw q.error;x=q.data}
  if(!x){toast("Fatura não encontrada.");return}
  if(x.status!=="draft"){toast("A fatura já foi emitida. Para corrigir valores fiscais, utilize uma fatura retificativa/nota de crédito; não altere diretamente o documento emitido.");return}
  let items=x.items||[];
  if(!demoMode){const q=await sb.from("invoice_items").select("*").eq("invoice_id",id).eq("company_id",currentProfile.company_id).order("sort_order");if(q.error)throw q.error;items=q.data||[]}
  const opts=await financeClientsOptions(x.client_id||"");openModal("Editar fatura · linhas detalhadas",invoiceModalHtml({...x,items,clientOptions:opts}));recalcInvoiceLines();
 }catch(e){toast("Não foi possível editar a fatura: "+(e.message||e))}
}
async function viewInvoice(id){
 try{
  const key=String(id);let x=__invoiceCache[key]||null;
  if(!x&&!demoMode){const q=await sb.from("invoices").select("*").eq("id",id).eq("company_id",currentProfile.company_id).maybeSingle();if(q.error)throw q.error;x=q.data}
  if(!x){toast("Fatura não encontrada.");return}
  let items=x.items||[];
  if(!demoMode){const q=await sb.from("invoice_items").select("*").eq("invoice_id",id).eq("company_id",currentProfile.company_id).order("sort_order");if(q.error)throw q.error;items=q.data||[]}
  const lines=items.map(v=>'<tr><td>'+esc(v.description)+'</td><td>'+Number(v.quantity).toLocaleString("es-ES")+' '+esc(v.unit_label||"")+'</td><td>'+Number(v.unit_price).toFixed(2)+' €</td><td>'+Number(v.discount_percent||0).toFixed(2)+'%</td><td>'+Number(v.tax_rate||0).toFixed(2)+'%</td><td><b>'+Number(v.line_total||0).toFixed(2)+' €</b></td></tr>').join("");
  const body='<div class="panel"><div class="two"><div><b>Nº fatura</b><div>'+esc(x.number||"—")+'</div></div><div><b>Estado</b><div>'+esc(x.status||"—")+'</div></div><div><b>Cliente</b><div>'+esc(x.client_id||"—")+'</div></div><div><b>Base</b><div>'+Number(x.subtotal||0).toFixed(2)+' €</div></div><div><b>IVA</b><div>'+Number(x.tax_amount||0).toFixed(2)+' €</div></div><div><b>Total</b><div><strong>'+Number(x.total||0).toFixed(2)+' €</strong></div></div><div><b>Vencimento</b><div>'+esc(x.due_at?new Date(x.due_at).toLocaleDateString("es-ES"):"—")+'</div></div><div><b>Pagamento</b><div>'+esc(x.paid_at?new Date(x.paid_at).toLocaleDateString("es-ES"):"Pendente")+'</div></div></div><h3>Linhas detalhadas</h3><div style="overflow:auto"><table class="table"><thead><tr><th>Descrição</th><th>Quantidade</th><th>Preço unit.</th><th>Desc.</th><th>IVA</th><th>Total</th></tr></thead><tbody>'+lines+'</tbody></table></div></div><div class="actions">'+(canManage()&&x.status==="draft"?'<button class="btn gold" type="button" onclick="editInvoice('+JSON.stringify(key)+')">Editar</button>':'')+'<button class="btn" type="button" onclick="closeModal()">Fechar</button></div>';
  openModal("Ficha da fatura",body);
 }catch(e){toast("Não foi possível abrir a fatura: "+(e.message||e))}
}

