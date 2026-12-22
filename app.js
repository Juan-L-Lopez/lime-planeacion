"use strict";
const M = LimeModel, C = CURRICULUM;
const $ = id => document.getElementById(id);
const html = (target, text) => { $(target).innerHTML = text; };
const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const fmt = value => new Intl.NumberFormat("es-MX",{maximumFractionDigits:2}).format(value);
const gpa = value => value===null?"—":value.toFixed(2);
const percent = (value,total) => total?Math.min(100,value/total*100):0;
const statusLabels={approved:"Acreditada",current:"En curso",failed:"Reprobada",pending:"Pendiente",planned:"Planeada",ready:"Sin bloqueo conocido",blocked:"Requisito pendiente",unknown:"Verificar seriación",conditional:"Condicional",slot:"Plaza optativa"};
const CHECKS=[["english","Acreditación de lengua extranjera"],["service-one","Servicio social · primer componente"],["service-two","Servicio social · segundo componente"],["activities","Actividades universitarias"],["internship","Inmersión en el ambiente laboral"],["seminar","Seminario y proyecto de titulación"],["degree","Titulación y cierre de expediente"]];
const KEY = "lime-planeacion-v1";
let state = M.clean(), storageAvailable=true;
try {
  const saved=localStorage.getItem(KEY);
  if(saved) state=M.normalize(JSON.parse(saved),C);
} catch (error) { storageAvailable=false; }
let page="inicio", activeTerm=state.terms[0].id, selectedNode=null, editingCode=null, editingEvaluations=[], toastTimer;
let historyDraft={}, historySemester=null, editingSlot=null;
function toast(text) {
  $("toast").textContent=text;$("toast").style.display="block";
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").style.display="none",3300);
}
function save(message) {
  try {
    localStorage.setItem(KEY,JSON.stringify(state));
    storageAvailable=true;
    $("save-status").textContent="● Guardado en este dispositivo";
    $("save-status").style.color="";
  } catch (error) {
    storageAvailable=false;$("save-status").textContent="⚠ Guardado local no disponible";
    $("save-status").style.color="#a23f46";
    toast("El navegador no pudo guardar. Exporta un respaldo de tus datos.");
  }
  if(message && storageAvailable) toast(message);
}
function courses(){return M.allCourses(state,C);}
function sortedCourses(includeSlots=false){return [...courses(),...(includeSlots?C.slots:[])].sort((a,b)=>(a.level??99)-(b.level??99)||a.name.localeCompare(b.name,"es"));}
function course(code){return M.courseMap(state,C).get(code)||C.slots.find(slot=>slot.code===code);}
function nameOf(code){return course(code)?.name||code;}
function rec(code){return M.record(state,state.slotLinks[code]||code);}
function planned(code){return state.terms.some(t=>t.courses.some(p=>p.code===(state.slotLinks[code]||code)));}
function classOf(code){if(course(code)?.slot&&!state.slotLinks[code])return "slot";const s=rec(code).status;return s==="pending"&&planned(code)?"planned":s;}
function termName(index){return state.semester===null?"Semestre futuro "+(index+1):"Semestre "+(state.semester+index+1);}
function courseType(c){return c.slot?"Plaza optativa":c.elective?"Optativa":"Obligatoria";}
function badge(type){return '<span class="status '+type+'">'+statusLabels[type]+'</span>';}
function action(label,actionName,code,classes="small"){return '<button type="button" class="button '+classes+'" data-action="'+actionName+'" data-code="'+esc(code)+'">'+esc(label)+'</button>';}
function metric(label,value,detail){return '<div class="panel metric"><span class="metric-label">'+label+'</span><div class="metric-number">'+value+'</div><span class="subtle">'+detail+'</span></div>';}
function areaBars(metrics,projected=null){
  return '<div class="area-list">'+metrics.areas.map((a,i)=>{
    const p=projected?.areas[i];
    return '<div class="area-row"><span class="area-label">'+esc(a.name)+'</span><span class="area-value">'+fmt(a.earned)+' / '+a.total+'</span><div class="track">'+(p?'<div class="fill projected" style="width:'+percent(p.earned,a.total)+'%"></div>':"")+'<div class="fill actual" style="width:'+percent(a.earned,a.total)+'%"></div></div><span class="area-meta">'+fmt(Math.min(a.required,a.earnedRequired))+'/'+a.required+' oblig.'+(a.elective?' · '+fmt(Math.min(a.elective,a.earnedElective))+'/'+a.elective+' opt.':"")+(a.activities?' · '+fmt(a.earnedActivities)+'/'+a.activities+' act.':"")+(p&&p.earned>a.earned?' · Proyección '+fmt(p.earned):"")+'</span></div>';
  }).join("")+"</div>";
}
function table(headers,rows,empty="No hay resultados para estos filtros."){
  return rows.length?'<div class="table-wrap"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join("")+'</tr></thead><tbody>'+rows.join("")+'</tbody></table></div>':'<div class="empty">'+empty+'</div>';
}
function statusCount(){const counts={approved:0,current:0,failed:0,pending:0};for(const c of courses()) counts[rec(c.code).status]++;return counts;}
function actualSemesters(){
  const groups=new Map();
  for(const c of courses()){
    const r=rec(c.code);if(r.status==="pending")continue;
    const term=r.term||0;
    if(!groups.has(term))groups.set(term,{credits:0,approved:0,weight:0,sum:0,courses:0});
    const g=groups.get(term);g.courses++;
    if(r.status==="approved"){
      g.credits+=c.credits;g.approved++;
      if(r.grade!==null){g.sum+=r.grade*c.credits;g.weight+=c.credits;}
    }
  }
  return [...groups].sort((a,b)=>(a[0]||99)-(b[0]||99));
}
function drawOverview(){
  const m=M.metrics(state,C), s=M.simulate(state,C), counts=statusCount();
  const requiredPending=courses().filter(c=>!c.elective&&rec(c.code).status!=="approved").length;
  const totalCourses=courses().length;
  const sectors=[["approved", "#347b65"],["current","#235f87"],["failed","#b54f53"],["pending","#e5e9ee"]];
  let angle=0;
  const gradient=sectors.map(([key,color])=>{const start=angle;angle+=counts[key]/totalCourses*360;return color+" "+start+"deg "+angle+"deg";}).join(",");
  const semesters=actualSemesters(), maximum=Math.max(1,...semesters.map(([,v])=>v.credits));
  const semesterBars=semesters.length?'<div class="semester-chart" aria-label="Créditos acreditados por semestre">'+semesters.map(([term,v])=>'<div class="semester-col" title="'+v.courses+' registradas, '+v.approved+' acreditadas"><b>'+fmt(v.credits)+' cr.</b><div class="chart-stack"><div class="chart-bar" style="height:'+percent(v.credits,maximum)+'%"></div></div><b>'+ (term?"Sem. "+term:"Sin sem.")+'</b><small>Prom. '+gpa(v.weight?v.sum/v.weight:null)+'</small></div>').join("")+'</div>':'<div class="empty">Aún no tienes materias registradas. Captura tu historial para ver los créditos y el promedio de cada semestre.</div>';
  html("overview",'<div class="profile-strip"><div><strong>'+(state.semester===null?"Configura tu semestre actual":"Semestre actual "+state.semester)+'</strong><span>'+(state.semester===null?"Empieza con las materias que ya cursaste o estás cursando.":"Próxima inscripción: semestre "+(state.semester+1))+'</span></div><div class="profile-actions"><button class="button small" data-action="setup-history">Editar historial</button><button class="text-link" data-go="egreso">Respaldo de datos</button></div></div><div class="metric-grid">' +metric("Avance de la carrera",fmt(percent(m.credits,C.total))+'<small> %</small>',fmt(m.credits)+' de '+C.total+' créditos acreditados')+metric("Créditos por completar",fmt(C.total-m.credits),fmt(m.credits)+' acreditados al momento')+metric("Promedio ponderado",gpa(m.gpa),m.gradedCredits?m.gradedCredits+' créditos con calificación':'Sin calificaciones cuantitativas')+metric("Obligatorias pendientes",requiredPending,"De 51 materias obligatorias")+'</div><div class="two-col"><div class="panel"><div class="section-title"><h2>Avance por área</h2><button class="text-link" data-go="egreso">Registrar actividades</button></div>'+areaBars(m,s.projected.size?s.metrics:null)+(s.projected.size?'<div class="legend" style="margin-top:14px"><span><i class="dot approved"></i>Real</span><span><i class="dot planned"></i>Proyección condicional</span></div>':"")+'</div><div class="panel"><div class="section-title"><h2>Estado de las materias</h2><button class="text-link" data-go="materias">Ver materias</button></div><div class="ring-box"><div class="ring" role="img" aria-label="'+counts.approved+' de '+totalCourses+' materias acreditadas" style="background:conic-gradient('+gradient+')"><div class="ring-center"><strong>'+counts.approved+'</strong><small>acreditadas</small></div></div><div class="status-breakdown">'+sectors.map(([key])=>'<div><span><i class="dot '+key+'"></i>'+statusLabels[key]+'</span><b>'+counts[key]+'</b></div>').join("")+'</div></div><hr style="border:0;border-top:1px solid var(--line);margin:12px 0 16px"><div class="section-title"><h2>Trayectoria real</h2></div>'+semesterBars+'</div></div><div class="panel overview-bottom"><div class="section-title"><h2>Próximas inscripciones</h2><button class="text-link" data-go="planeacion">Abrir planeador →</button></div>'+(state.terms.some(t=>t.courses.length)?'<div class="term-metrics">'+s.results.map((r,i)=>'<div><span>'+termName(i)+'</span><b>'+r.credits+' cr.</b><span>'+r.rows.length+' materias · '+r.rows.filter(row=>row.status.type==="blocked").length+' con bloqueo</span></div>').join("")+'</div>':'<p class="subtle">Empieza a seleccionar las materias que quieres cursar. El planeador comprobará los requisitos documentados.</p>')+'</div><div class="note">Plan de referencia de 270 créditos · Herramienta estudiantil independiente. Consulta <a href="#egreso">las fuentes y el alcance</a> del cálculo.</div>');
}
function setupFilters(){
  $("catalog-area").innerHTML='<option value="">Todas</option>'+C.areas.map(a=>'<option value="'+esc(a.name)+'">'+esc(a.name)+'</option>').join("");
  $("catalog-level").innerHTML='<option value="">Todos</option>'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join("")+'<option value="none">Sin nivel</option>';
  $("catalog-actual-term").innerHTML='<option value="">Todos</option><option value="none">Sin registrar</option>'+Array.from({length:30},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join("");
  $("elective-area").innerHTML=C.areas.filter(a=>a.elective).map(a=>'<option value="'+esc(a.name)+'">'+esc(a.name)+'</option>').join("");
}
function searchMatch(c,query){return (c.code+" "+c.name).normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().includes(query.normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().trim());}
function drawCatalog(){
  const counts=statusCount(), q=$("catalog-search").value, area=$("catalog-area").value, level=$("catalog-level").value, status=$("catalog-status").value, actualTerm=$("catalog-actual-term").value;
  const list=sortedCourses(true).filter(c=>searchMatch(c,q)&&(!area||c.area===area)&&(!level||(level==="none"?c.level===null:c.level===Number(level)))&&(!status||rec(c.code).status===status)&&(!actualTerm||(actualTerm==="none"?rec(c.code).term===null:rec(c.code).term===Number(actualTerm))));
  html("catalog-summary",Object.keys(counts).map(key=>'<span class="summary-chip"><i class="dot '+key+'"></i><b>'+counts[key]+'</b>'+statusLabels[key]+'</span>').join("")+'<span class="summary-chip" style="margin-left:auto">'+list.length+' de '+(courses().length+C.slots.length)+' claves · '+C.slots.length+' plazas</span>');
  html("catalog-table",table(["Materia","Área / tipo","Sem. sugerido","Cr.","Estado","Calif.","Sem. real",""],list.map(c=>{
    const r=rec(c.code);
    const linked=c.slot?state.slotLinks[c.code]:null;
    return '<tr><td><strong>'+esc(c.name)+'</strong><small>'+esc(c.code)+(c.verified?"":" · Seriación por verificar")+(linked?' · '+esc(nameOf(linked)):"")+'</small></td><td>'+esc(c.area)+'<small>'+courseType(c)+'</small></td><td>'+ (c.level??"—")+'</td><td>'+c.credits+'</td><td>'+badge(c.slot&&!linked?"slot":r.status)+'</td><td>'+ (r.grade===null?"—":fmt(r.grade))+'</td><td>'+(r.term??"—")+'</td><td class="nowrap">'+(c.slot?action(linked?"Vínculo":"Vincular","link-slot",c.code):action("Editar","edit",c.code))+'</td></tr>';
  })));
}
function drawNetwork(){
  const graph=$("network"), top=graph.scrollTop, left=graph.scrollLeft, mode=$("network-mode").value;
  const list=sortedCourses(true).filter(c=>mode==="all"||(mode==="required"?!c.elective:mode==="slots"?c.slot:c.elective&&!c.slot));
  if(selectedNode&&!list.some(c=>c.code===selectedNode))selectedNode=null;
  const related=new Set(selectedNode?[selectedNode,...course(selectedNode).prerequisites,...courses().filter(c=>c.prerequisites.includes(selectedNode)).map(c=>c.code)]:[]);
  const maxLevel=Math.max(9,...list.map(c=>c.level||0)), levels=[...Array.from({length:maxLevel},(_,i)=>i+1),null].filter(level=>list.some(c=>c.level===level)||mode==="all");
  const positions={};let height=0;
  const columns=levels.map((level,i)=>{
    const column=list.filter(c=>c.level===level);
    height=Math.max(height,43+column.length*100);
    return '<div class="graph-level" style="left:'+(16+i*196)+'px">'+(level?'Inscripción '+level:'Sin nivel asignado')+'</div>'+column.map((c,row)=>{
      const x=16+i*196,y=40+row*100;positions[c.code]={x,y};
      return '<button class="graph-node '+classOf(c.code)+(c.slot?" slot-node":"")+(selectedNode===c.code?" selected":(selectedNode&&!related.has(c.code)?" dimmed":""))+'" data-action="node" data-code="'+esc(c.code)+'" aria-label="'+esc(c.name)+', '+statusLabels[classOf(c.code)]+'" style="left:'+x+'px;top:'+y+'px"><small>'+esc(c.code)+' · '+c.credits+' cr.'+(c.verified?'':' · ?')+'</small><strong>'+esc(c.name)+'</strong><small>'+courseType(c)+'</small></button>';
    }).join("");
  }).join("");
  const width=levels.length*196+6; height=Math.max(height,320);
  const edges=list.flatMap(c=>c.prerequisites.filter(pre=>positions[pre]).map(pre=>{
    const a=positions[pre],b=positions[c.code],x=a.x+168,y=a.y+41,tx=b.x,ty=b.y+41;
    const middle=x+(tx-x)*.5, highlight=selectedNode===pre||selectedNode===c.code;
    const color=highlight?"#946a23":"#84909d";
    return '<path d="M '+x+' '+y+' C '+middle+' '+y+', '+middle+' '+ty+', '+tx+' '+ty+'" fill="none" stroke="'+color+'" stroke-width="'+(highlight?2.6:1.4)+'" opacity="'+(selectedNode&&!highlight?.13:.8)+'" marker-end="url(#arrow-'+(highlight?"gold":"gray")+')"/>';
  })).join("");
  graph.innerHTML='<div class="graph-canvas" style="width:'+width+'px;height:'+height+'px"><svg width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" aria-hidden="true"><defs><marker id="arrow-gray" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#84909d"/></marker><marker id="arrow-gold" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6" fill="#946a23"/></marker></defs>'+edges+'</svg>'+columns+'</div>';
  graph.scrollTop=top;graph.scrollLeft=left;
  if(!selectedNode){html("network-detail",'<p class="subtle" style="padding:13px 4px 2px">Selecciona una materia para ver qué requiere y cuáles dependen de ella. Desplázate horizontalmente para consultar todos los semestres.</p>');return;}
  const c=course(selectedNode);
  if(c.slot){
    const linked=state.slotLinks[c.code];
    html("network-detail",'<div class="graph-info"><div><h3>'+esc(c.name)+'</h3><p class="subtle">'+esc(c.code)+' · '+c.credits+' cr. nominales · '+esc(c.area)+'</p><p style="margin:7px 0">'+badge(classOf(c.code))+'</p>'+action("Vincular UDA real","link-slot",c.code)+'</div><div><h3>Materia vinculada</h3><p class="subtle">'+(linked?esc(nameOf(linked)):"Pendiente de asignación")+'</p></div><div><h3>Créditos optativos</h3><p class="subtle">El avance usa las UDA acreditadas y la meta del área. La plaza no agrega créditos propios.</p></div></div>');
    return;
  }
  const successors=courses().filter(x=>x.prerequisites.includes(c.code));
  const listLinks=codes=>codes.length?'<ul>'+codes.map(code=>'<li><button class="text-link" data-action="node" data-code="'+esc(code)+'">'+esc(nameOf(code))+'</button></li>').join("")+'</ul>':'<p class="subtle">Sin relaciones documentadas</p>';
  html("network-detail",'<div class="graph-info"><div><h3>'+esc(c.name)+'</h3><p class="subtle">'+esc(c.code)+' · '+c.credits+' créditos · '+esc(c.area)+'</p><p style="margin:7px 0">'+badge(rec(c.code).status)+' '+(!c.verified?badge("unknown"):"")+'</p>'+action("Editar registro","edit",c.code)+'</div><div><h3>Materia(s) que requiere</h3>'+listLinks(c.prerequisites)+'</div><div><h3>Materias que dependen de ella</h3>'+listLinks(successors.map(x=>x.code))+'</div></div>');
}
function resultForActive(sim){return sim.results.find(r=>r.term.id===activeTerm)||sim.results[0];}
function conditionText(rule){
  if(rule.type==="blocked")return "Faltan: "+rule.missing.map(nameOf).join(", ");
  if(rule.type==="unknown")return "No se han confirmado todos sus requisitos.";
  if(rule.type==="conditional")return "Depende de la aprobación de: "+rule.conditional.map(nameOf).join(", ");
  if(rule.type==="approved")return "Ya acreditada.";
  return "Requisitos documentados cubiertos en la simulación.";
}
function drawPlanner(){
  const sim=M.simulate(state,C), actual=M.metrics(state,C), p=sim.metrics;
  const selectedCount=state.terms.reduce((sum,t)=>sum+t.courses.length,0);
  const blocked=sim.results.flatMap(r=>r.rows).filter(r=>r.status.type==="blocked").length;
  const conditional=sim.results.flatMap(r=>r.rows).filter(r=>["unknown","conditional"].includes(r.status.type)).length;
  html("plan-summary",'<div class="metric-grid">'+metric("Avance real",fmt(percent(actual.credits,C.total))+'<small> %</small>',fmt(actual.credits)+' créditos acreditados')+metric("Avance proyectado",fmt(percent(p.credits,C.total))+'<small> %</small>',fmt(p.credits)+' créditos si se cumplen supuestos')+metric("Promedio proyectado",gpa(p.gpa),p.gradedCredits+' créditos con notas reales o estimadas')+metric("Materias planeadas",selectedCount,blocked+' con bloqueo · '+conditional+' por verificar')+'</div><div class="note"><label style="display:flex;align-items:center;gap:9px"><input type="checkbox" id="assume-current" '+(state.assumeCurrent?'checked':'')+'> Suponer que aprobaré las materias que actualmente estoy cursando.</label></div>');
  html("plan-terms",state.terms.map((t,i)=>'<button type="button" class="term-tab '+(activeTerm===t.id?"active":"")+'" data-action="term" data-id="'+t.id+'">'+termName(i)+' · '+t.courses.length+'</button>').join(""));
  const r=resultForActive(sim);activeTerm=r.term.id;
  const validCount=r.rows.filter(row=>row.projectedPass).length;
  const rows=r.rows.map(row=>'<tr><td><strong>'+esc(row.course.name)+'</strong><small>'+esc(conditionText(row.status))+'</small></td><td>'+row.course.credits+'</td><td>'+badge(row.status.type)+(row.grade!==null&&row.grade<7?'<small>No proyecta acreditación</small>':"")+'</td><td><input class="grade-input" type="number" min="0" max="10" step=".01" aria-label="Nota estimada de '+esc(row.course.name)+'" placeholder="—" data-grade="'+esc(row.code)+'" value="'+(row.grade??"")+'"></td><td><button class="icon-button" aria-label="Quitar '+esc(row.course.name)+'" data-action="remove-plan" data-code="'+esc(row.code)+'">×</button></td></tr>');
  html("plan-selection",'<div class="term-body"><div class="term-info"><div><h2>'+termName(state.terms.indexOf(r.term))+'</h2><p class="subtle">Añade materias y, si quieres, una calificación estimada.</p></div>'+(state.terms.length>1?'<button class="button small danger" data-action="delete-term">Quitar semestre</button>':"")+'</div><div class="term-metrics"><div><span>Carga seleccionada</span><b>'+r.credits+' cr.</b></div><div><span>Materias proyectadas</span><b>'+validCount+' / '+r.rows.length+'</b></div><div><span>Avance acumulado</span><b>'+fmt(r.metrics.credits)+' cr.</b></div></div>'+table(["Materia","Cr.","Seriación","Nota est.",""],rows,"Selecciona materias desde el catálogo de la derecha o debajo de esta sección.")+'</div>');
  drawPlanOptions(sim);
}
function drawPlanOptions(sim=M.simulate(state,C)){
  const r=resultForActive(sim), q=$("plan-search").value, filter=$("plan-filter").value;
  let candidates=sortedCourses().filter(c=>rec(c.code).status!=="approved"&&!planned(c.code)&&!(state.assumeCurrent&&rec(c.code).status==="current")&&searchMatch(c,q)).map(c=>({c,rule:M.eligibility(c,r.before.confirmed,r.before.conditional)}));
  if(filter==="ready")candidates=candidates.filter(o=>o.rule.type==="ready"||o.rule.type==="conditional");
  if(filter==="required")candidates=candidates.filter(o=>!o.c.elective);
  if(filter==="elective")candidates=candidates.filter(o=>o.c.elective);
  const rank={ready:0,conditional:1,unknown:2,blocked:3,approved:4};
  candidates.sort((a,b)=>rank[a.rule.type]-rank[b.rule.type]||(a.c.level??99)-(b.c.level??99));
  html("plan-options",candidates.length?'<div class="option-list">'+candidates.map(({c,rule})=>'<div class="option-row"><div><strong>'+esc(c.name)+'</strong><small>'+esc(c.code)+' · '+c.credits+' cr. · '+(c.elective?"Optativa":"Obligatoria")+'</small>'+badge(rule.type)+'<small>'+esc(conditionText(rule))+'</small></div><button class="icon-button" data-action="add-plan" data-code="'+esc(c.code)+'" aria-label="Agregar '+esc(c.name)+'">+</button></div>').join("")+'</div>':'<div class="empty">No hay materias que coincidan con los filtros.</div>');
}
function drawGraduation(){
  html("activities",C.areas.filter(a=>a.activities).map(a=>'<label class="activity-row"><span>'+esc(a.name)+'<br><small class="subtle">Meta: '+a.activities+' créditos</small></span><input type="number" min="0" max="100" step=".01" value="'+(state.activities[a.name]||0)+'" data-activity="'+esc(a.name)+'" aria-label="Créditos de '+esc(a.name)+'"></label>').join(""));
  html("checks",CHECKS.map(([key,label])=>'<label class="check-row"><input type="checkbox" data-check="'+key+'" '+(state.checks[key]?'checked':'')+'><span>'+esc(label)+'</span></label>').join(""));
}
function openHistory(){
  historyDraft=structuredClone(state.records);
  historySemester=state.semester;
  $("history-semester").innerHTML='<option value="">Sin indicar</option>'+Array.from({length:30},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+'</option>').join("");
  $("history-semester").value=historySemester??"";
  $("history-filter").value="through";
  $("history-search").value="";
  $("history-error").textContent="";
  drawHistory();
  $("history-dialog").showModal();
}
function drawHistory(){
  const filter=$("history-filter").value, query=$("history-search").value;
  const list=sortedCourses().filter(c=>searchMatch(c,query)&&(
    filter==="all"||(filter==="elective"&&c.elective)||(filter==="required"&&!c.elective)||
    (filter==="through"&&!c.elective&&(historySemester===null||c.level===null||c.level<=historySemester))));
  const statuses=["pending","approved","current","failed"];
  html("history-table",table(["Materia","Sem. sugerido","Cr.","Estado real","Calif. oficial","Sem. real"],list.map(c=>{
    const r=historyDraft[c.code]||{status:"pending",grade:null,term:null};
    const gradeAllowed=["approved","failed"].includes(r.status);
    const termAllowed=r.status!=="pending";
    return '<tr data-history-code="'+esc(c.code)+'"><td><strong>'+esc(c.name)+'</strong><small>'+esc(c.code)+' · '+courseType(c)+'</small></td><td>'+(c.level??"—")+'</td><td>'+c.credits+'</td><td><select aria-label="Estado de '+esc(c.name)+'" data-history-field="status">'+statuses.map(s=>'<option value="'+s+'" '+(s===r.status?"selected":"")+'>'+statusLabels[s]+'</option>').join("")+'</select></td><td><input aria-label="Calificación de '+esc(c.name)+'" data-history-field="grade" type="number" min="0" max="10" step=".01" value="'+(r.grade??"")+'" placeholder="—" '+(gradeAllowed?"":"disabled")+'></td><td><input aria-label="Semestre real de '+esc(c.name)+'" data-history-field="term" type="number" min="1" max="30" step="1" value="'+(r.term??"")+'" placeholder="—" '+(termAllowed?"":"disabled")+'></td></tr>';
  }),"Ninguna materia coincide con el filtro."));
  updateHistorySummary();
}
function updateHistorySummary(){
  const stats=M.metrics({...state,records:historyDraft},C);
  $("history-summary").textContent=stats.approved+" acreditadas · "+fmt(stats.credits)+" créditos · Promedio "+gpa(stats.gpa)+(stats.gradedCredits?" ("+stats.gradedCredits+" cr. con nota)":"");
}
function editHistoryField(input){
  const row=input.closest("[data-history-code]");
  const code=row.dataset.historyCode, field=input.dataset.historyField;
  const draft=historyDraft[code]||{status:"pending",grade:null,term:null};
  if(field==="status"){
    draft.status=input.value;
    if(["pending","current"].includes(draft.status))draft.grade=null;
    if(draft.status==="pending")draft.term=null;
    else if(draft.status==="current"&&draft.term===null)draft.term=historySemester;
    if(draft.grade!==null&&((draft.status==="approved"&&draft.grade<7)||(draft.status==="failed"&&draft.grade>=7)))draft.grade=null;
    const grade=row.querySelector('[data-history-field="grade"]'), term=row.querySelector('[data-history-field="term"]');
    grade.disabled=["pending","current"].includes(draft.status);grade.value=draft.grade??"";
    term.disabled=draft.status==="pending";term.value=draft.term??"";
  }else draft[field]=input.value===""?null:Number(input.value);
  if(draft.status==="pending")delete historyDraft[code];else historyDraft[code]=draft;
  updateHistorySummary();
}
function suggestHistory(){
  if(historySemester===null){$("history-error").textContent="Selecciona primero tu semestre actual.";return;}
  for(const c of sortedCourses()){
    if(!c.elective&&c.level!==null&&c.level<historySemester&&(!historyDraft[c.code]||historyDraft[c.code].status==="pending")){
      historyDraft[c.code]={status:"approved",grade:null,term:c.level};
    }
  }
  $("history-error").textContent="";
  drawHistory();
}
function openSlot(code){
  const slot=course(code);
  if(!slot?.slot)return;
  editingSlot=code;
  const linked=state.slotLinks[code];
  $("slot-title").textContent=slot.name;
  $("slot-description").textContent=slot.code+" · "+slot.area+" · "+slot.credits+" créditos nominales";
  const used=new Set(Object.entries(state.slotLinks).filter(([key])=>key!==code).map(([,value])=>value));
  $("slot-course").innerHTML='<option value="">Sin vincular</option>'+sortedCourses().filter(c=>c.elective&&c.area===slot.area&&!used.has(c.code)).map(c=>'<option value="'+esc(c.code)+'">'+esc(c.name)+' · '+c.credits+' cr.</option>').join("");
  $("slot-course").value=linked||"";
  $("slot-dialog").showModal();
}
function openCourse(code){
  const c=course(code);if(!c)return;
  if(c.slot){openSlot(code);return;}
  editingCode=code;const r=rec(code);
  $("course-code").textContent=c.code;$("course-title").textContent=c.name;
  html("course-info",'<div class="course-meta"><span>'+esc(c.area)+'</span> · <b>'+c.credits+' créditos</b> · '+(c.elective?"Optativa":"Obligatoria")+'</div><p class="course-prereq"><strong>Requisitos documentados: </strong>'+ (c.prerequisites.length?esc(c.prerequisites.map(nameOf).join(", ")):(c.verified?"Ninguno visible en la red":"Por verificar"))+'</p>'+(c.verified?'<p class="subtle"><a href="'+esc(C.officialNetwork)+'" target="_blank" rel="noopener noreferrer">Red de materias UG ↗</a> · Revisada el 22/12/2026</p>':""));
  $("course-status").value=r.status;$("course-grade").value=r.grade??"";$("course-term").value=r.term??"";$("course-error").textContent="";
  editingEvaluations=structuredClone(state.evaluations[code]||[]);drawEvaluations();document.querySelector(".evaluations").open=false;
  updateGradeField();$("course-dialog").showModal();
}
function pullEvaluations(){
  document.querySelectorAll("[data-evaluation-index]").forEach(row=>{
    const target=editingEvaluations[Number(row.dataset.evaluationIndex)];
    target.name=row.querySelector("[data-field=name]").value;
    target.weight=row.querySelector("[data-field=weight]").value===""?0:Number(row.querySelector("[data-field=weight]").value);
    const grade=row.querySelector("[data-field=grade]").value;
    target.grade=grade===""?null:Number(grade);
  });
}
function drawEvaluationSummary(){
  const m=M.evaluationMetrics(editingEvaluations);
  $("evaluation-summary").textContent="Ponderación: "+fmt(m.assigned)+"% · Evaluado: "+fmt(m.evaluated)+"% · Promedio parcial: "+gpa(m.average)+" · Puntos acumulados: "+gpa(m.points);
  if(m.assigned>100.00001) $("evaluation-summary").textContent+=" · La ponderación total supera 100%.";
  else if(m.target!==null&&m.evaluated>0) $("evaluation-summary").textContent+=" · Nota media requerida en el resto para llegar a 7: "+gpa(m.target);
}
function drawEvaluations(){
  html("evaluation-rows",editingEvaluations.map((row,i)=>'<div class="evaluation-row" data-evaluation-index="'+i+'"><label>Actividad<input data-field="name" required maxlength="100" value="'+esc(row.name)+'"></label><label>Peso %<input data-field="weight" type="number" min="0" max="100" step=".01" required value="'+row.weight+'"></label><label>Nota<input data-field="grade" type="number" min="0" max="10" step=".01" value="'+(row.grade??"")+'"></label><button type="button" class="icon-button" data-action="remove-evaluation" data-id="'+i+'" aria-label="Quitar evaluación">×</button></div>').join(""));
  drawEvaluationSummary();
}
function updateGradeField(){
  const status=$("course-status").value, disabled=["pending","current"].includes(status);
  $("course-grade").disabled=disabled;if(disabled)$("course-grade").value="";
  $("course-term").disabled=status==="pending";if(status==="pending")$("course-term").value="";
}
function redraw(){
  if(page==="inicio")drawOverview();
  if(page==="materias")drawCatalog();
  if(page==="red")drawNetwork();
  if(page==="planeacion")drawPlanner();
  if(page==="egreso")drawGraduation();
}
function openPage(){
  const requested=location.hash.slice(1);
  page=["inicio","materias","red","planeacion","egreso"].includes(requested)?requested:"inicio";
  document.querySelectorAll(".page").forEach(el=>{el.hidden=el.id!==page;});
  document.querySelectorAll("[data-nav]").forEach(el=>{if(el.dataset.nav===page)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");});
  redraw();window.scrollTo(0,0);
}
function go(id){if(page===id)redraw();else location.hash=id;}
function commit(message){save(message);redraw();}
function removeAssigned(code){state.terms.forEach(t=>{t.courses=t.courses.filter(p=>p.code!==code);});}
function exportBackup(){
  const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download="lime-respaldo-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("Respaldo descargado.");
}
document.addEventListener("click",event=>{
  const goTarget=event.target.closest("[data-go]");if(goTarget){go(goTarget.dataset.go);return;}
  const button=event.target.closest("[data-action]");if(!button)return;
  const {action:act,code,id}=button.dataset;
  if(act==="edit")openCourse(code);
  else if(act==="setup-history")openHistory();
  else if(act==="close-history")$("history-dialog").close();
  else if(act==="suggest-history")suggestHistory();
  else if(act==="link-slot")openSlot(code);
  else if(act==="close-slot")$("slot-dialog").close();
  else if(act==="close-course")$("course-dialog").close();
  else if(act==="add-evaluation"){if(editingEvaluations.length>=50)return;pullEvaluations();editingEvaluations.push({name:"",weight:0,grade:null});drawEvaluations();}
  else if(act==="remove-evaluation"){pullEvaluations();editingEvaluations.splice(Number(id),1);drawEvaluations();}
  else if(act==="node"){selectedNode=code;drawNetwork();}
  else if(act==="clear-network"){selectedNode=null;drawNetwork();}
  else if(act==="add-elective"){$("elective-form").reset();$("elective-error").textContent="";$("elective-dialog").showModal();}
  else if(act==="close-elective")$("elective-dialog").close();
  else if(act==="term"){activeTerm=Number(id);drawPlanner();}
  else if(act==="new-term"){
    if(state.terms.length>=16){toast("Puedes planear hasta 16 semestres futuros.");return;}
    const newId=Math.max(...state.terms.map(t=>t.id))+1;state.terms.push({id:newId,courses:[]});activeTerm=newId;commit("Semestre añadido.");
  } else if(act==="delete-term"){
    const term=state.terms.find(t=>t.id===activeTerm);
    if(term.courses.length&&!confirm("¿Quitar este semestre y las materias seleccionadas en él?"))return;
    state.terms=state.terms.filter(t=>t.id!==activeTerm);activeTerm=state.terms[0].id;commit("Semestre retirado.");
  } else if(act==="add-plan"){
    if(planned(code)||rec(code).status==="approved")return;
    state.terms.find(t=>t.id===activeTerm).courses.push({code,grade:null});commit("Materia añadida a la planeación.");
  } else if(act==="remove-plan"){
    removeAssigned(code);commit("Materia retirada de la planeación.");
  } else if(act==="export")exportBackup();
  else if(act==="reset"){
    if(confirm("¿Borrar todos los registros, las optativas y la planeación de este dispositivo?")){state=M.clean();activeTerm=state.terms[0].id;selectedNode=null;commit("Datos locales borrados.");}
  }
});
$("history-semester").addEventListener("change",event=>{
  historySemester=event.target.value===""?null:Number(event.target.value);
  $("history-error").textContent="";
  drawHistory();
});
$("history-filter").addEventListener("change",drawHistory);
$("history-search").addEventListener("input",drawHistory);
$("history-table").addEventListener("change",event=>{
  if(event.target.dataset.historyField)editHistoryField(event.target);
});
$("history-form").addEventListener("submit",event=>{
  event.preventDefault();
  for(const [code,r] of Object.entries(historyDraft)){
    if(!M.validRecord(r)){
      $("history-error").textContent="Revisa el registro de "+nameOf(code)+". La nota aprobatoria mínima es 7 y el semestre debe ser entero.";
      $("history-filter").value="all";$("history-search").value=code;drawHistory();return;
    }
  }
  const previous=structuredClone(state);
  const next={...state,semester:historySemester,records:historyDraft};
  try{state=M.normalize(next,C);}catch(error){state=previous;$("history-error").textContent=error.message;return;}
  $("history-dialog").close();commit("Historial y semestre guardados.");
});
$("slot-form").addEventListener("submit",event=>{
  event.preventDefault();
  const value=$("slot-course").value;
  if(value)state.slotLinks[editingSlot]=value;else delete state.slotLinks[editingSlot];
  $("slot-dialog").close();commit("Plaza optativa actualizada.");
});
$("course-form").addEventListener("submit",event=>{
  event.preventDefault();
  const status=$("course-status").value;
  const grade=$("course-grade").value===""?null:Number($("course-grade").value);
  const term=$("course-term").value===""?null:Number($("course-term").value);
  const entry={status,grade,term};
  if(!M.validRecord(entry)){$("course-error").textContent="Revisa la calificación: acreditada requiere al menos 7; reprobada, menos de 7. El semestre debe ser entero.";return;}
  pullEvaluations();
  if(editingEvaluations.some(row=>!row.name.trim()||!Number.isFinite(row.weight)||row.weight<0||row.weight>100||(row.grade!==null&&(!Number.isFinite(row.grade)||row.grade<0||row.grade>10)))||M.evaluationMetrics(editingEvaluations).assigned>100.00001){
    $("course-error").textContent="Revisa las evaluaciones. Cada actividad requiere un nombre y la suma de las ponderaciones no debe superar 100%.";
    document.querySelector(".evaluations").open=true;return;
  }
  if(editingEvaluations.length)state.evaluations[editingCode]=editingEvaluations.map(row=>({...row,name:row.name.trim()}));
  else delete state.evaluations[editingCode];
  if(status==="pending")delete state.records[editingCode];else state.records[editingCode]=entry;
  if(status==="approved")removeAssigned(editingCode);
  $("course-dialog").close();commit("Registro guardado.");
});
$("course-status").addEventListener("change",updateGradeField);
$("evaluation-rows").addEventListener("input",()=>{pullEvaluations();drawEvaluationSummary();});
$("elective-form").addEventListener("submit",event=>{
  event.preventDefault();
  const code=$("elective-code").value.trim().toUpperCase(), name=$("elective-name").value.trim(), area=$("elective-area").value, credits=Number($("elective-credits").value);
  if(course(code)){$("elective-error").textContent="Esa clave ya está en el catálogo.";return;}
  const draft=structuredClone(state);draft.custom.push({code,name,area,credits});
  try{state=M.normalize(draft,C);}catch(error){$("elective-error").textContent=error.message;return;}
  $("elective-dialog").close();commit("Optativa agregada.");openCourse(code);
});
document.addEventListener("change",event=>{
  const el=event.target;
  if(el.id==="assume-current"){state.assumeCurrent=el.checked;commit();}
  if(el.dataset.grade){
    if(!el.checkValidity()){el.reportValidity();return;}
    const item=state.terms.find(t=>t.id===activeTerm).courses.find(p=>p.code===el.dataset.grade);
    item.grade=el.value===""?null:Number(el.value);commit();
  }
  if(el.dataset.activity){
    if(!el.checkValidity()){el.reportValidity();return;}
    state.activities[el.dataset.activity]=el.value===""?0:Number(el.value);save();
  }
  if(el.dataset.check){state.checks[el.dataset.check]=el.checked;save();}
});
$("backup-input").addEventListener("change",async event=>{
  const input=event.target,file=input.files[0];if(!file)return;
  try{
    if(file.size>2_000_000)throw new Error("El archivo es demasiado grande para un respaldo.");
    const data=M.normalize(JSON.parse(await file.text()),C);
    if(confirm("¿Restaurar este respaldo y reemplazar tus datos locales actuales?")){state=data;activeTerm=state.terms[0].id;selectedNode=null;commit("Respaldo restaurado.");}
  }catch(error){toast("No se pudo importar: "+error.message);}
  input.value="";
});
["catalog-search","catalog-area","catalog-level","catalog-actual-term","catalog-status"].forEach(id=>$(id).addEventListener(id==="catalog-search"?"input":"change",drawCatalog));
["plan-search","plan-filter"].forEach(id=>$(id).addEventListener(id==="plan-search"?"input":"change",()=>drawPlanOptions()));
$("network-mode").addEventListener("change",drawNetwork);
window.addEventListener("hashchange",openPage);
setupFilters();
openPage();
if(!storageAvailable)toast("No se pudo leer el respaldo local. Puedes recuperar tu información desde Egreso y datos.");

