/* Modelo de datos y cálculo, independiente de la interfaz. */
(function (root) {
  "use strict";
  const VERSION = 1;
  const STATUSES = ["pending", "current", "failed", "approved"];
  const clean = () => ({version: VERSION, semester:null, records:{}, custom:[], slotLinks:{}, activities:{}, checks:{}, evaluations:{},
    terms:[{id:1,courses:[]}], assumeCurrent:false});
  const allCourses = (state, curriculum) => [...curriculum.courses, ...state.custom];
  const courseMap = (state, curriculum) => new Map(allCourses(state,curriculum).map(c=>[c.code,c]));
  const record = (state, code) => state.records[code] || {status:"pending",grade:null,term:null};
  const hasGrade = value => typeof value === "number" && Number.isFinite(value) && value >= 0 && value <= 10;
  const num = (value, min, max) => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
  const integer = (value,min,max) => Number.isInteger(value) && value >= min && value <= max;
  function validRecord(r) {
    if (!r || !STATUSES.includes(r.status)) return false;
    if (r.grade !== null && !hasGrade(r.grade)) return false;
    if (r.term !== null && !integer(r.term,1,30)) return false;
    if (["pending","current"].includes(r.status) && r.grade !== null) return false;
    if (r.grade !== null && ((r.status === "approved" && r.grade < 7) || (r.status === "failed" && r.grade >= 7))) return false;
    return true;
  }
  function normalize(input, curriculum) {
    if (!input || input.version !== VERSION || typeof input !== "object" || Array.isArray(input)) throw new Error("El archivo no corresponde a un respaldo compatible de Planeador LIME.");
    const state = clean();
    if (input.semester !== undefined && input.semester !== null && !integer(input.semester,1,30)) throw new Error("El semestre actual no es válido.");
    state.semester=input.semester??null;
    const areaMap = new Map(curriculum.areas.map(a=>[a.name,a]));
    const known = new Set(curriculum.courses.map(c=>c.code));
    const slots = new Map((curriculum.slots||[]).map(slot=>[slot.code,slot]));
    if (!Array.isArray(input.custom) || input.custom.length > 100) throw new Error("El catálogo adicional no es válido.");
    const migratedCodes=new Map();
    const originalCodes=new Set(input.custom.map(c=>c?.code));
    for (const c of input.custom) {
      if (!c || typeof c.code !== "string" || !/^[A-Z0-9][A-Z0-9_-]{0,19}$/.test(c.code) || known.has(c.code) || typeof c.name !== "string" || !c.name.trim() || c.name.length>100 || !areaMap.get(c.area)?.elective || !integer(c.credits,1,20)) throw new Error("Hay una optativa adicional con datos inválidos.");
      let code=c.code, name=c.name.trim();
      if (slots.has(code)) {
        if (input.slotLinks!==undefined || migratedCodes.has(code)) throw new Error("La clave corresponde a una plaza optativa del Kárdex.");
        let prefix=1;
        let replacement="PREV-"+code;
        while(known.has(replacement)||originalCodes.has(replacement)) replacement="PREV"+prefix+++"-"+code;
        migratedCodes.set(code,replacement);
        name=(name.slice(0,82)+" (registro previo)");
        if(slots.get(code).area===c.area) state.slotLinks[code]=replacement;
        code=replacement;
      }
      state.custom.push({code,name,area:c.area,credits:c.credits,elective:true,level:null,verified:false,prerequisites:[]});
      known.add(code);
    }
    const linked = new Set();
    const catalog = courseMap(state,curriculum);
    for (const [slotCode,courseCode] of Object.entries(input.slotLinks||{})) {
      const slot=slots.get(slotCode), course=catalog.get(courseCode);
      if (!slot || !course?.elective || course.area!==slot.area || linked.has(courseCode)) throw new Error("Hay una asignación de plaza optativa inválida o duplicada.");
      state.slotLinks[slotCode]=courseCode;
      linked.add(courseCode);
    }
    if (!input.records || Array.isArray(input.records) || typeof input.records !== "object") throw new Error("El historial no es válido.");
    for (const [oldCode,r] of Object.entries(input.records)) {
      const code=migratedCodes.get(oldCode)||oldCode;
      if (!known.has(code) || !validRecord(r)) throw new Error("Hay un registro inválido en "+code+".");
      if (r.status !== "pending" || r.term !== null) state.records[code] = {status:r.status,grade:r.grade,term:r.term};
    }
    for (const [oldCode, rows] of Object.entries(input.evaluations || {})) {
      const code=migratedCodes.get(oldCode)||oldCode;
      if (!known.has(code) || !Array.isArray(rows) || rows.length > 50 || !rows.every(row=>row && typeof row.name==="string" && row.name.trim() && row.name.length<=100 && num(row.weight,0,100) && (row.grade===null || hasGrade(row.grade)))) throw new Error("Hay evaluaciones de materia inválidas.");
      if (rows.length) state.evaluations[code]=rows.map(row=>({name:row.name.trim(),weight:row.weight,grade:row.grade}));
    }
    for (const a of curriculum.areas) {
      const value = input.activities?.[a.name];
      if (value === undefined) continue;
      if (!num(value,0,100)) throw new Error("Los créditos de actividades no son válidos.");
      state.activities[a.name]=value;
    }
    for (const [key,value] of Object.entries(input.checks || {})) {
      if (/^[a-z-]{1,40}$/.test(key) && value === true) state.checks[key]=true;
    }
    if (!Array.isArray(input.terms) || input.terms.length<1 || input.terms.length>16) throw new Error("La lista de semestres no es válida.");
    const assigned = new Set();
    const ids = new Set();
    state.terms = input.terms.map(t=>{
      if (!integer(t.id,1,10000) || ids.has(t.id) || !Array.isArray(t.courses)) throw new Error("Hay un semestre inválido.");
      ids.add(t.id);
      const courses = t.courses.map(p=>{
        const code=migratedCodes.get(p.code)||p.code;
        if (!known.has(code) || assigned.has(code) || (p.grade !== null && !hasGrade(p.grade))) throw new Error("La planeación contiene una materia inválida o repetida.");
        assigned.add(code);
        return {code,grade:p.grade};
      }).filter(p=>record(state,p.code).status!=="approved");
      return {id:t.id,courses};
    });
    state.assumeCurrent = input.assumeCurrent===true;
    return state;
  }
  function evaluationMetrics(rows) {
    const assigned=rows.reduce((sum,row)=>sum+row.weight,0);
    const graded=rows.filter(row=>row.grade!==null);
    const evaluated=graded.reduce((sum,row)=>sum+row.weight,0);
    const points=graded.reduce((sum,row)=>sum+row.weight*row.grade/100,0);
    return {assigned,evaluated,points,average:evaluated?points*100/evaluated:null,target:evaluated<100?Math.max(0,(7-points)*100/(100-evaluated)):null};
  }
  function metrics(state,curriculum,assumed=new Map()) {
    const areas=curriculum.areas.map(a=>({...a,earnedRequired:0,earnedElective:0,earnedActivities:Math.min(a.activities,state.activities[a.name]||0)}));
    const map=new Map(areas.map(a=>[a.name,a]));
    let numerator=0,denominator=0,approved=0;
    for (const c of allCourses(state,curriculum)) {
      const r=record(state,c.code);
      if (r.status!=="approved" && !assumed.has(c.code)) continue;
      const a=map.get(c.area);
      a[c.elective?"earnedElective":"earnedRequired"]+=c.credits;
      approved++;
      const grade=r.status==="approved"?r.grade:assumed.get(c.code);
      if (hasGrade(grade)) { numerator+=grade*c.credits; denominator+=c.credits; }
    }
    for (const a of areas) {
      a.total=a.required+a.elective+a.activities;
      a.earned=Math.min(a.required,a.earnedRequired)+Math.min(a.elective,a.earnedElective)+a.earnedActivities;
    }
    const credits=areas.reduce((sum,a)=>sum+a.earned,0);
    return {areas,credits,approved,gpa:denominator?numerator/denominator:null,gradedCredits:denominator};
  }
  function eligibility(course, confirmed, conditional) {
    if (confirmed.has(course.code)) return {type:"approved",missing:[],conditional:[]};
    const missing=course.prerequisites.filter(code=>!confirmed.has(code)&&!conditional.has(code));
    const uncertain=course.prerequisites.filter(code=>conditional.has(code));
    if (missing.length) return {type:"blocked",missing,conditional:uncertain};
    if (!course.verified) return {type:"unknown",missing,conditional:uncertain};
    return {type:uncertain.length?"conditional":"ready",missing,conditional:uncertain};
  }
  function simulate(state,curriculum) {
    const courses=courseMap(state,curriculum);
    const confirmed=new Set([...courses.keys()].filter(code=>record(state,code).status==="approved"));
    const conditional=new Set();
    const projected=new Map();
    const results=[];
    if (state.assumeCurrent) {
      const explicitlyPlanned = new Set(state.terms.flatMap(term=>term.courses.map(p=>p.code)));
      for (const code of courses.keys()) {
        if (record(state,code).status==="current" && !explicitlyPlanned.has(code)) {conditional.add(code);projected.set(code,null);}
      }
    }
    for (const term of state.terms) {
      const before={confirmed:new Set(confirmed),conditional:new Set(conditional)};
      const rows=term.courses.map(p=>{
        const course=courses.get(p.code);
        const status=eligibility(course,before.confirmed,before.conditional);
        const projectedPass=status.type!=="blocked" && status.type!=="approved" && (p.grade===null||p.grade>=7);
        return {...p,course,status,projectedPass};
      });
      // Los requisitos se comprueban con las acreditaciones de semestres anteriores.
      for (const row of rows) {
        if (!row.projectedPass) continue;
        projected.set(row.code,row.grade);
        if (row.status.type==="ready") confirmed.add(row.code);
        else conditional.add(row.code);
      }
      results.push({term,before,rows,credits:rows.reduce((n,p)=>n+p.course.credits,0),metrics:metrics(state,curriculum,projected)});
    }
    return {results,projected,metrics:metrics(state,curriculum,projected)};
  }
  const model={clean,allCourses,courseMap,record,validRecord,normalize,metrics,evaluationMetrics,eligibility,simulate};
  root.LimeModel=model;
  if (typeof module !== "undefined") module.exports=model;
})(typeof globalThis!=="undefined"?globalThis:this);


