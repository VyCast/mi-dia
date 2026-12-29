'use strict';
const KEY='mi-dia-v1',DN=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],
 $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
 iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,
 dt=s=>new Date(s+'T12:00'),add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},
 diff=(a,b)=>Math.round((dt(a)-dt(b))/864e5),mi=t=>{const[h,m]=t.split(':');return h*60+ +m},
 hm=m=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`,
 byId=id=>M.find(m=>m.id===id),today=()=>iso(new Date()),nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const base=()=>({app:'mi-dia',v:1,onboarded:false,days:{},shop:{},weights:[],lastExport:null,profile:{age:null,height:null,weight:null,people:1,sleepHours:8,star:'dormir',goal:'Estudiar 30 min',cycle:28,period:5,periods:[],week:DN.map((_,i)=>({wake:'07:30',name:'',from:'',to:'',walk:'',walkMin:45,train:['movilidad','fuerzaA','bici','fuerzaB','movilidad','movilidad','movilidad'][i],ver:'corta',batch:false}))}});
const VER={completa:'Completa',corta:'Corta',minima:'Mínima'};
let S=load(),tab='hoy',cal=today().slice(0,7),shown=today(),timer=null;
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(valid(x))return clean(x)}catch(e){}return base()}
// quita platos que ya no existen en la biblioteca, sin perder el resto de datos
function clean(x){for(const d of Object.values(x.days))for(const t in d.meals)if(!byId(d.meals[t]))delete d.meals[t];return x}
function valid(x){const T=/^\d\d:\d\d$/,D=/^\d{4}-\d\d-\d\d$/,p=x&&x.profile;
 return !!(x&&x.app==='mi-dia'&&p&&Array.isArray(p.week)&&p.week.length===7&&p.week.every(w=>w&&T.test(w.wake)&&W[w.train]&&VER[w.ver]&&[w.from,w.to,w.walk].every(t=>t===''||T.test(t)))&&Array.isArray(p.periods)&&p.periods.every(d=>D.test(d))&&x.days&&typeof x.days==='object'&&Object.entries(x.days).every(([k,d])=>D.test(k)&&d&&d.done&&d.meals&&Array.isArray(d.symptoms)&&Array.isArray(d.tasks)&&d.tasks.every(t=>t&&T.test(t.at))&&(!d.work||W[d.work])&&(!d.ver||VER[d.ver]))&&Array.isArray(x.weights)&&x.shop&&typeof x.shop==='object')}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('No se ha podido guardar. Exporta una copia desde Mis datos.')}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3500)}
const newDay=()=>({energy:null,symptoms:[],phase:'',weather:null,tasks:[],goal:'',ver:'',work:'',meals:{},seen:[],done:{},sleep:null,designed:false,from:null});
const D=k=>S.days[k]||(S.days[k]=newDay()),peek=k=>S.days[k]||newDay(),wk=k=>S.profile.week[dt(k).getDay()];

/* ---- ciclo ---- */
function cycleLen(){const p=[...S.profile.periods].sort(),g=[];for(let i=1;i<p.length;i++){const n=diff(p[i],p[i-1]);if(n>=18&&n<=45)g.push(n)}const l=g.slice(-6);return l.length>1?Math.round(l.reduce((a,b)=>a+b)/l.length):+S.profile.cycle||28}
function phase(k){const man=S.days[k]?.phase;const last=[...S.profile.periods].sort().filter(p=>p<=k).pop(),L=cycleLen();let n=null,late=false;
 if(last){n=diff(k,last)+1;if(n>L){if(k<=today())late=n>L+1;else n=(n-1)%L+1}}
 let f=man||'';if(!f&&n){const o=L-14;f=n<=(+S.profile.period||5)?'m':n<o-1?'f':n<=o+1?'o':'l'}
 return{f,n,late,left:n?L-n+1:null}}
const PH={m:'Menstrual',f:'Folicular',o:'Ovulatoria',l:'Lútea'},
PT={m:'Platos calientes con hierro y movimiento amable. Si estás bien, entrena normal.',f:'Suele ser buen momento para la fuerza, si tu energía acompaña.',o:'Si te notas con energía, aprovéchala. Calienta bien.',l:'Más fibra y magnesio, y a la cama sin prisas. Si apetece dulce, ya está previsto.'};

/* ---- menús ---- */
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h%100/100}
function pick(k,type,ex=[]){const d=peek(k),f=phase(k).f,w=wk(k),rec=[];for(let i=-3;i<=3;i++)if(i)rec.push(...Object.values(peek(add(k,i)).meals));
 if(type==='com'&&w.batch&&!ex.length){const p2=peek(add(k,-2)).meals.com;if(p2&&wk(add(k,-1)).batch&&wk(add(k,-2)).batch&&byId(p2).g.includes('b'))return p2}
 const same=Object.entries(d.meals).filter(([t])=>t!==type).flatMap(([,i])=>byId(i).ing.slice(0,3).map(x=>x.n)),sy=d.symptoms;
 return M.filter(m=>m.type===type&&!ex.includes(m.id)&&(type!=='com'||!w.batch||m.g.includes('b')||m.g.includes('t'))).map(m=>{const g=x=>m.g.includes(x);let s=hash(k+m.id)*2;
 if(f&&m.f.includes(f))s+=3;if(g('p'))s+=2;if(type==='des'&&g(w.batch?'z':'e'))s+=9;if(d.energy&&d.energy<=2&&g('q')&&!w.batch)s+=3;if(d.energy>=4&&g('c'))s+=2;
 if(sy.includes('hinchazon')&&g('x'))s+=3;if((sy.includes('insomnio')||f==='l')&&g('n'))s+=2;if(sy.includes('sofocos')&&g('h'))s-=3;
 if(type==='des'&&w.wake<'06:45'&&m.min>5)s-=5;if(type==='cen'&&w.batch&&!g('q'))s-=3;
 s-=type==='des'?(w.batch?0:[-1,1].some(i=>peek(add(k,i)).meals.des===m.id)?6:0):4*rec.filter(r=>r===m.id).length;s-=m.ing.slice(0,3).filter(x=>same.includes(x.n)).length;return[s,m.id]}).sort((a,b)=>b[0]-a[0])[0]?.[1]}
function fill(k){const d=D(k);for(const t of['com','cen','des','sna'])if(!byId(d.meals[t]))d.meals[t]=pick(k,t)}
function swap(k,t){const d=D(k);d.seen=d.seen||[];if(!d.seen.includes(d.meals[t]))d.seen.push(d.meals[t]);let n=pick(k,t,d.seen);if(!n){d.seen=d.seen.filter(i=>byId(i)?.type!==t).concat(d.meals[t]);n=pick(k,t,d.seen)}if(n)d.meals[t]=n}

/* ---- entrenamiento ---- */
function autoWork(d,k){let w=wk(k).train;if(w==='bici'&&d.weather!==true)w='movilidad';if(w==='bici'&&d.symptoms.includes('articular'))w='movilidad';return w}
function autoVer(d,k){if((d.work||autoWork(d,k))==='piscina')return'completa';let v=wk(k).ver;if(d.energy===1)v='minima';else if(d.energy===2&&v==='completa')v='corta';if(d.symptoms.includes('pesadez')&&v==='completa')v='corta';return v}
const mins=(w,v)=>v==='minima'?5:W[w].t[v==='completa'?0:1];
function routine(k){const d=peek(k),w=d.work||autoWork(d,k),v=d.ver||autoVer(d,k),r=W[w],full=v==='completa',bad=(d.symptoms.includes('cervical')?'c':'')+(d.symptoms.includes('articular')?'r':''),ok=i=>![...bad].some(z=>X[i][3].includes(z));
 let g;if(v==='minima')g=[['Cinco minutos y listo',['resp','gato','nino','torsion']]];
 else if(r.mob)g=[['Despacio y en este orden',(full?r.mob:r.corta).filter(ok)]];
 else if(r.main)g=[['Calienta',r.w],[r.s,[r.main],`${r.d[full?0:1]} minutos`],['Estira',r.e]].filter(q=>q[1].length);
 else{let m=r.m.filter(ok);for(const a of r.alt)if(m.length<5&&ok(a)&&!m.includes(a))m.push(a);if(!full)m=m.slice(0,3);
  const n=Object.values(S.days).filter(x=>x.done.train&&/^fuerza/.test(x.lastWork||'')).length,plus=Math.min(4,Math.floor(n/6)*2);
  g=[['Calienta',full?r.w:r.w.slice(0,2)],['Fuerza',m,`${full?3:2} series, con 45 segundos de descanso`,plus],['Estira',full?r.e:r.e.slice(0,2)]]}
 return{w,v,g,min:mins(w,v),name:v==='minima'?'Yoga suave de 5 minutos':r.n}}
/* ---- horario ---- */
function bed(k){const a=mi(S.profile.week[dt(add(k,1)).getDay()].wake)+1440-(+S.profile.sleepHours||8)*60;return Math.min(a,mi('23:00'))}
function plan(k){const d=peek(k),w=wk(k),B=bed(k),busy=[],out=[],miss=[],wake=mi(w.wake),r=routine(k),from=d.from||0;
 const put=(id,s,len,t,sub,o={})=>{out.push({id,s,len,t,sub,...o});if(!o.soft)busy.push([s,s+len])};
 for(const t of d.tasks)put('t'+t.id,mi(t.at),+t.min||30,t.name,`${+t.min||30} min`,{task:1});
 if(w.from&&w.to)put('work',mi(w.from),Math.max(0,mi(w.to)-mi(w.from)),w.name||'Trabajo','Hasta las '+w.to,{plain:1});
 const pool=w.train==='piscina',poolOn=r.w==='piscina'&&r.v!=='minima',PA=w.trainAt||'18:30',PM=+w.trainMin||20;
 if(pool)put(poolOn?'train':'pool',mi(PA),PM,'Piscina',`Hasta las ${hm(mi(PA)+PM)}. Nadas unos 20 minutos`,poolOn?{work:1}:{plain:1});
 const slot=(p,len,end)=>{let s=p;for(let g=0;g<40;g++){const h=busy.find(b=>s<b[1]&&s+len>b[0]);if(!h)return s+len<=end?s:null;s=h[1]}return null};
 const go=(id,p,len,t,sub,o={})=>{if(from&&!d.done[o.done||id])p=Math.max(p,from);const s=slot(p,len,o.end||B-15);if(s==null){miss.push(t);return null}put(id,s,len,t,sub,o);return s+len};
 const ml=t=>byId(d.meals[t])?.name||'';
 if(from<720||d.done.des)go('des',w.from?Math.min(wake+30,mi(w.from)-20):wake+30,20,'Desayuno',ml('des'),{meal:'des'});
 if(w.from&&w.to&&mi(w.to)-mi(w.from)>=240){const s=Math.round((mi(w.from)+mi(w.to))/2/15)*15;if(s>=from)out.push({id:'pausa',s,len:10,t:'Pausa y tentempié',sub:'Suelta hombros y bebe agua. Lleva: '+(byId(d.meals.sna)?.name||'fruta'),meal:'sna',plain:1})}
 let e=mi('14:00');if(w.walk)e=go('walk',mi(w.walk),+w.walkMin||45,'Paseo con el perro',`${+w.walkMin||45} min que ya cuentan como movimiento`)||e;
 if(w.lunchAt)out.push({id:'com',s:mi(w.lunchAt),len:30,t:'Comida en la oficina',sub:ml('com'),meal:'com'});else if(from<1080||d.done.com)e=go('com',e+10,40,'Comida',ml('com'),{meal:'com'})||e;
 if(wake<=mi('06:30'))e=go('siesta',e,20,'Descanso','20 minutos tumbada, sin móvil',{plain:1})||e;
 if(w.cook)go('cook',Math.max(e+20,mi('17:00')),60,'Cocinar para el fin de semana','Lo tienes en Semana',{});
 if(!(pool&&poolOn))go('train',pool?mi('18:30'):mi(w.trainAt||'18:30'),r.min,r.name,`${r.min} minutos`,{work:1});
 const dinner=Math.min(mi('20:30'),B-120);
 go('goal',Math.max(e+30,mi('17:30')),30,d.goal||S.profile.goal||'Mi objetivo','Tu objetivo de hoy');
 go('cen',dinner,20,'Cena',ml('cen'),{meal:'cen'});
 out.push({id:'cierre',s:B-40,len:40,t:'Empieza a cerrar el día',sub:'Móvil fuera, infusión y luz baja',plain:1},{id:'cama',s:B,len:0,t:'A la cama',sub:`Para dormir ${S.profile.sleepHours} horas`,plain:1});
 const fx=out.filter(o=>o.task||o.id==='work');return{list:out.sort((a,b)=>a.s-b.s),miss,clash:fx.some((a,i)=>fx.some((b,j)=>j>i&&a.s<b.s+b.len&&b.s<a.s+a.len))}}

/* ---- progreso ---- */
const PET=[['comer','Comer bien','--comer'],['mover','Moverme','--mover'],['meta','Mi objetivo','--meta'],['dormir','Cama a tiempo','--dormir']],
TINY={comer:'Haz una sola comida del plan. Con eso arrancas.',mover:'Cinco minutos de yoga cuentan igual.',meta:'Empieza con 5 minutos y para cuando quieras.',dormir:'Deja el móvil cargando fuera del dormitorio.'};
function pet(k){const d=peek(k),n=['des','com','cen'].filter(x=>d.done[x]).length;return{comer:d.done.comer??n>=2,mover:d.done.mover??!!d.done.train,meta:!!d.done.goal,dormir:d.sleep===true}}
const score=k=>Object.values(pet(k)).filter(Boolean).length;
function flower(k,dark,num){const p=pet(k),n=score(k),any=k<=today(),c=dark?['#F0705A','#2BB3A6','#F0B63A','#7D8AE8']:PET.map(x=>`var(${x[2]})`);
 return `<svg viewBox="0 0 100 100" role="img" aria-label="${n} de 4">${PET.map((x,i)=>`<ellipse class="pt" cx="50" cy="26" rx="14" ry="22" transform="rotate(${i*90+45} 50 50)" fill="${p[x[0]]?c[i]:dark?'#ffffff22':any?'#DAD8E5':'#ECEBF2'}"/>`).join('')}<circle cx="50" cy="50" r="${num?17:10}" fill="${n>=3?(dark?'#fff':'#35203B'):(dark?'#35203B':'#F5F6FB')}"/>${num?`<text x="50" y="57" text-anchor="middle" font-size="20" font-weight="700" fill="${n>=3?'#fff':'#35203B'}">${+k.slice(8)}</text>`:''}</svg>`}
const last=(n,o=0)=>Array.from({length:n},(_,i)=>add(today(),-i-o));

/* ---- pantallas ---- */
const pr=x=>`aria-pressed="${!!x}"`,btn=(a,t,c='',x='')=>`<button data-a="${a}" class="${c}" ${x}>${t}</button>`;
function hoy(){const k=today(),d=peek(k),h=phase(k),p=pet(k),n=score(k),good=last(7).filter(x=>score(x)>=3).length,y=add(k,-1),yb=hm(bed(y)),mon=+k.slice(5,7),win=mon>10||mon<4;
 let o=`<header class="top"><div class="in"><div><h1>${DN[dt(k).getDay()][0].toUpperCase()+DN[dt(k).getDay()].slice(1)}, ${+k.slice(8)}</h1><p>${n>=4?'Día redondo':n===3?'Día logrado':n?`Llevas ${n} de 4`:'Una cosa y empiezas'}</p><p class="s">${good} de los últimos 7 días, logrados</p></div>${flower(k,1)}</div></header><main>`;
 o+=`<div class="leg">${PET.map(([i,t,c])=>`<button data-a="pet" data-v="${i}" style="--k:var(${c})" ${pr(p[i])}><i></i><span>${t}</span></button>`).join('')}</div>`;
 if(S.days[y]&&d.sleep==null&&peek(y).sleep==null)o+=`<div class="note"><b>¿Anoche te acostaste hacia las ${yb}?</b><div class="row" style="margin-top:10px">${btn('sleep','Sí','','data-v="1"')}${btn('sleep','No','','data-v="0"')}</div></div>`;
 const s=S.profile.star,sp=PET.find(x=>x[0]===s);if(!p[s])o+=`<div class="note" style="--k:var(${sp[2]})"><b>Tu hábito prioritario: ${sp[1].toLowerCase()}</b><p class="s">${s==='dormir'?`Hoy, a las ${hm(bed(k))}. `:''}${TINY[s]}</p></div>`;
 const sk=PET.find(([i])=>i!==s&&S.days[y]&&!pet(y)[i]&&!p[i]&&S.days[add(y,-1)]&&!pet(add(y,-1))[i]);if(sk)o+=`<p class="s" style="margin-top:14px"><b>${sk[1]}</b> lleva dos días en pausa. ${TINY[sk[0]]}</p>`;
 if(h.late)o+=`<p class="s" style="margin-top:14px">El periodo va más tarde de lo previsto. Cuando llegue, márcalo aquí abajo.</p>`;else if(h.left&&h.left<=5&&h.f==='l')o+=`<div class="note" style="--k:var(--comer)"><b>La regla puede llegar en unos ${h.left} días</b><p class="s">Es normal que hoy cueste más o apetezca dulce. Baja el listón y sigue.</p></div>`;
 const form=`<h3>¿Qué energía tienes?</h3><div class="en">${['Muy baja','Baja','Normal','Alta','A tope'].map((t,i)=>`<button data-a="energy" data-v="${i+1}" ${pr(d.energy===i+1)}><b style="height:${8+i*9}px"></b>${t}</button>`).join('')}</div>
 <h3>¿Cómo te notas?</h3><div class="chips">${ST.map(([i,t])=>`<button data-a="sym" data-v="${i}" ${pr(d.symptoms.includes(i))}>${t}</button>`).join('')}</div>
 <h3>Fase del ciclo</h3><select data-c="phase" aria-label="Fase del ciclo"><option value="">${h.n&&!d.phase?`Automática: ${PH[h.f]}, día ${h.n}`:'Automática'}</option>${Object.entries(PH).map(([i,t])=>`<option value="${i}" ${d.phase===i?'selected':''}>${t}</option>`).join('')}</select>${btn('period','Hoy me ha venido la regla','link')}
 <h3>${win?'¿Hace buen tiempo para la bici de fuera?':'¿Se puede usar la bici de fuera?'}</h3><div class="row">${btn('wx','Sí','',`data-v="1" ${pr(d.weather===true)}`)}${btn('wx','No','',`data-v="0" ${pr(d.weather===false)}`)}</div>
 <h3>Compromisos de hoy</h3>${wk(k).from?`<p class="s">Ya cuento con ${esc(wk(k).name||'trabajo')}, de ${wk(k).from} a ${wk(k).to}.</p>`:''}${d.tasks.map(t=>`<p>${t.at} ${esc(t.name)} <button class="link" data-a="deltask" data-v="${t.id}" aria-label="Quitar ${esc(t.name)}">Quitar</button></p>`).join('')}${btn('addtask','Añadir compromiso')}
 <label>Mi objetivo de hoy<input data-c="goal" maxlength="80" value="${esc(d.goal||S.profile.goal)}"></label>`;
 if(!d.designed)o+=`<h2>Antes de empezar</h2>${form}<div style="margin-top:22px">${btn('design','Diseñar mi día','p')}</div>`;
 else{const P=plan(k),r=routine(k);o+=`<h2>Tu día</h2>${h.f?`<p class="s">Fase ${PH[h.f].toLowerCase()}. ${PT[h.f]}</p>`:''}
 <div class="row" style="margin:14px 0">${Object.entries(VER).map(([i,t])=>btn('ver',t,'',`data-v="${i}" ${pr(r.v===i)}`)).join('')}</div>
 ${P.clash?'<p class="note">Tienes dos compromisos a la misma hora. Revisa el horario.</p>':''}<ul class="tl">${P.list.map(i=>{const dn=!!d.done[i.id];return `<li class="${dn?'ok':''}"><time>${hm(i.s)}</time><div><p class="t">${esc(i.t)}</p><p class="s">${esc(i.sub)}</p>${i.meal&&byId(d.meals[i.meal])?btn('meal','Ver receta o cambiar','link',`data-v="${i.meal}"`):''}${i.work?btn('work','Ver o cambiar entrenamiento','link'):''}</div>${i.plain?'<span></span>':`<button class="ck" data-a="done" data-v="${i.id}" ${pr(dn)} aria-label="Hecho: ${esc(i.t)}">${dn?'✓':''}</button>`}</li>`}).join('')}</ul>
 ${P.miss.length?`<p class="note">Hoy no cabe: ${P.miss.map(esc).join(', ')}. No pasa nada, queda para otro día.</p>`:''}
 ${h.f==='l'||d.symptoms.includes('dulce')?`<h3>Si te apetece dulce</h3><p>${['s1','s2','s3','s4'].map(i=>`<button class="link" data-a="rec" data-v="${i}">${byId(i).name}</button>`).join('<br>')}</p>`:''}
 <p class="s" style="margin-top:14px">Café con cafeína, mejor antes de las 14:00 para dormir bien. Por la tarde, infusión.</p>
 <div class="row" style="margin-top:20px">${btn('sos','Ha surgido un problema')}${btn('rescue','Rescatar el día')}</div><div class="row" style="margin-top:8px">${btn('addtask','Añadir compromiso')}</div><details style="margin-top:20px"><summary>Cambiar mi check-in</summary><div>${form}<div style="margin-top:18px">${btn('design','Rediseñar mi día','p')}</div></div></details>`}
 return o+'</main>'}
function semana(){const t=today(),ks=Array.from({length:7},(_,i)=>add(t,i)),ready=ks.every(k=>byId(peek(k).meals.com)),ppl=+S.profile.people||1;
 let o=`<header class="top"><div class="in"><div><h1>Semana</h1><p class="s">Decide una vez y olvídate</p></div></div></header><main><div style="margin-top:20px">${btn('week',ready?'Proponer otros menús':'Planificar los próximos 7 días',ready?'':'p')}</div>`;
 if(!ready)return o+'<p style="margin-top:14px">Te propongo las comidas de cada día para que no tengas que pensarlo. Podrás cambiar cualquier plato.</p></main>';
 const ck=ks.find(k=>wk(k).cook);if(ck){const bs=[1,2,3].map(i=>add(ck,i)).filter(k=>wk(k).batch&&ks.includes(k)),c={};bs.filter(k=>byId(peek(k).meals.com).g.includes('b')).forEach(k=>c[peek(k).meals.com]=(c[peek(k).meals.com]||0)+ppl);
 if(bs.length)o+=`<div class="note" style="--k:var(--comer)"><b>El ${DN[dt(ck).getDay()]} cocinas para ${bs.map(k=>DN[dt(k).getDay()]).join(', ')}</b>${Object.entries(c).map(([i,n])=>`<p>${byId(i).name}: ${n} raciones</p>`).join('')}${bs.filter(k=>!byId(peek(k).meals.com).g.includes('b')).map(k=>`<p>La noche antes del ${DN[dt(k).getDay()]}: ${byId(peek(k).meals.com).name.toLowerCase()}</p>`).join('')}<p class="s">Guárdalo en la nevera antes de 2 horas. Lo del domingo, al congelador. El arroz, siempre recién hecho.</p></div>`}
 o+='<h2>Menús</h2>'+ks.map((k,i)=>`<details ${i?'':'open'}><summary>${i?DN[dt(k).getDay()][0].toUpperCase()+DN[dt(k).getDay()].slice(1)+' '+ +k.slice(8):'Hoy'}</summary><div>${['des','com','cen','sna'].map(m=>`<p><span class="s">${MN[m]}</span><br>${btn('wmeal',byId(peek(k).meals[m])?.name,'link',`data-k="${k}" data-v="${m}"`)}</p>`).join('')}</div></details>`).join('');
 return o+'</main>'}
const MN={des:'Desayuno',com:'Comida',cen:'Cena',sna:'Tentempié o dulce'},qty=x=>x.u==='ud'?`${Math.ceil(x.q*2)/2} ud`.replace('.',','):x.u==='ml'?`${Math.ceil(x.q)} ml`:x.q>=1000?`${(Math.ceil(x.q/50)/20).toLocaleString('es')} kg`:`${x.q<50?Math.ceil(x.q):Math.ceil(x.q/10)*10} g`;
function prog(){const t=today(),[Y,Mo]=cal.split('-').map(Number),n=new Date(Y,Mo,0).getDate(),off=(new Date(Y,Mo-1,1).getDay()+6)%7,w7=last(7).filter(k=>score(k)>=3).length,p7=last(7,7).filter(k=>score(k)>=3).length,used=last(28).filter(k=>S.days[k]);
 let o=`<header class="top"><div class="in"><div><h1>${w7} de 7 días logrados</h1><p class="s">${w7>p7?`La semana anterior fueron ${p7}. Vas a más.`:'Un día está logrado con 3 de los 4 pétalos. Aquí no se pierde ninguna racha.'}</p></div></div></header><main><div class="row" style="align-items:center;margin:20px 0 10px">${btn('cal','Anterior','','data-v="-1"')}<b style="text-align:center">${new Date(Y,Mo-1,1).toLocaleDateString('es',{month:'long',year:'numeric'})}</b>${btn('cal','Siguiente','',`data-v="1" ${cal>=t.slice(0,7)?'disabled':''}`)}</div><div class="cal">${['L','M','X','J','V','S','D'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:n},(_,i)=>flower(`${cal}-${String(i+1).padStart(2,'0')}`,0,1)).join('')}</div>`;
 o+=`<h2>Tus cuatro hábitos</h2><p class="s">Últimos 28 días usados</p>${PET.map(([i,x,c])=>{const m=used.filter(k=>pet(k)[i]).length;return `<div style="margin-top:14px"><p><b>${x}</b>, ${m} de ${used.length}</p><div class="bar" style="--k:var(${c})"><i style="width:${used.length?m/used.length*100:0}%"></i></div></div>`}).join('')}`;
 const pat=[],all=Object.keys(S.days),avg=a=>a.reduce((x,y)=>x+y,0)/a.length,en=ks=>ks.map(k=>S.days[k]?.energy).filter(Boolean),a=en(all.filter(k=>peek(add(k,-1)).sleep===true)),b=en(all.filter(k=>peek(add(k,-1)).sleep===false));
 if(a.length>4&&b.length>4&&Math.abs(avg(a)-avg(b))>=.3)pat.push(`Tu energía media es ${avg(a).toFixed(1).replace('.',',')} sobre 5 cuando te acuestas a tiempo y ${avg(b).toFixed(1).replace('.',',')} cuando no.`);
 const fs=Object.keys(PH).map(f=>[f,en(all.filter(k=>phase(k).f===f))]).filter(x=>x[1].length>4);if(fs.length>1){fs.sort((x,y)=>avg(y[1])-avg(x[1]));if(avg(fs[0][1])-avg(fs.at(-1)[1])>=.3)pat.push(`Tu mejor energía suele llegar en fase ${PH[fs[0][0]].toLowerCase()} y la más baja en fase ${PH[fs.at(-1)[0]].toLowerCase()}.`)}
 o+=`<h2>Lo que voy viendo de ti</h2>${pat.length?pat.map(x=>`<p>${x}</p>`).join(''):'<p>Tras unas semanas de check-ins te contaré qué te da energía y qué te la quita.</p>'}`;
 const W2=S.weights.slice(-12);o+=`<h2>Peso</h2><p class="s">Opcional, una vez por semana. Importa la tendencia, no el dato de un día.</p>`;
 if(W2.length>1){const v=W2.map(x=>x.kg),lo=Math.min(...v)-1,hi=Math.max(...v)+1;o+=`<svg viewBox="0 0 320 90" role="img" aria-label="Tendencia de peso, de ${v[0]} a ${v.at(-1)} kg" style="width:100%"><polyline fill="none" stroke="#16837A" stroke-width="3" points="${v.map((x,i)=>`${10+i*300/(v.length-1)},${80-(x-lo)/(hi-lo)*70}`).join(' ')}"/></svg>`}
 if(W2.length)o+=`<p>Último: ${String(W2.at(-1).kg).replace('.',',')} kg, el ${dt(W2.at(-1).d).toLocaleDateString('es')}</p>`;
 return o+`<p style="margin-top:12px">${btn('weight','Anotar peso')}</p></main>`}
function datos(first){const p=S.profile,ok=p.age&&p.weight&&p.height,bmr=ok?Math.round((10*p.weight+6.25*p.height-5*p.age-161)/10)*10:0,num=(k,l,a,b,s=1)=>`<label>${l}<input type="number" inputmode="decimal" data-c="prof" data-v="${k}" min="${a}" max="${b}" step="${s}" value="${esc(p[k])}"></label>`;
 return `<header class="top"><div class="in"><div><h1>${first?'Vamos a preparar tu app':'Mis datos'}</h1><p class="s">Se guardan solo en este móvil</p></div></div></header><main>
 ${first?`<div class="note"><b>¿Tienes un archivo con tus datos?</b><p class="s">Impórtalo y te ahorras rellenar casi todo.</p><p style="margin-top:10px">${btn('import','Importar mis datos')}</p></div>`:''}
 <h2>Sobre mí</h2>${num('age','Edad',18,100)}${num('height','Altura en cm',120,220)}${num('weight','Peso en kg',35,250,.1)}${num('people','Personas para las que cocino',1,8)}
 ${ok?`<div class="note"><p>Metabolismo basal: unas <b>${bmr} kcal</b> al día</p><p>Proteína orientativa: <b>${Math.round(p.weight*1.2)} a ${Math.round(p.weight*1.6)} g</b> al día</p><p class="s">Son estimaciones (Mifflin-St Jeor y 1,2 a 1,6 g por kilo). Confírmalas con tu médico.</p></div>`:''}
 <h2>Mi ciclo</h2><label>Primer día de mi última regla<input type="date" data-c="lastp" max="${today()}" value="${[...p.periods].sort().pop()||''}"></label>${num('cycle','Duración habitual del ciclo, en días',18,45)}${num('period','Días que dura la regla',1,10)}${p.periods.length>2?`<p class="s">Con tus fechas reales calculo ${cycleLen()} días.</p>`:''}
 <h2>Mis hábitos</h2><label>Hábito prioritario<select data-c="prof" data-v="star">${PET.map(([i,t])=>`<option value="${i}" ${p.star===i?'selected':''}>${t}</option>`).join('')}</select></label><label>Mi objetivo habitual<input data-c="prof" data-v="goal" maxlength="80" value="${esc(p.goal)}"></label>${num('sleepHours','Horas que quiero dormir',6,10,.5)}
 <h2>Siempre tengo en cuenta</h2><p>Sin gluten, sin lactosa y sin cacahuetes.</p><p>Cuello y espalda alta protegidos: sin abdominales con flexión de cuello, sin pesos por encima de la cabeza y sin gestos bruscos.</p><p>Material: mancuernas de hasta 5 kg, esterilla y bici exterior.</p>
 <h2>Mi semana</h2>${[1,2,3,4,5,6,0].map(i=>{const w=p.week[i],f=(k,l,t='time')=>`<label>${l}<input type="${t}" data-c="week" data-k="${i}" data-v="${k}" value="${esc(w[k])}"></label>`;return `<details><summary>${DN[i][0].toUpperCase()+DN[i].slice(1)}${w.name?', '+esc(w.name):''}</summary><div>${f('wake','Me levanto')}${f('name','Actividad fija','text')}${f('from','Empieza')}${f('to','Termina')}${f('walk','Paseo del perro')}${f('lunchAt','Comida en el trabajo (vacío si comes en casa)')}<label>Hora de entrenar<input type="time" data-c="week" data-k="${i}" data-v="trainAt" value="${esc(w.trainAt||'18:30')}"></label><label>Entrenamiento<select data-c="week" data-k="${i}" data-v="train">${Object.entries(W).map(([a,b])=>`<option value="${a}" ${w.train===a?'selected':''}>${b.n}</option>`).join('')}</select></label><label>Versión habitual<select data-c="week" data-k="${i}" data-v="ver">${Object.entries(VER).map(([a,b])=>`<option value="${a}" ${w.ver===a?'selected':''}>${b}</option>`).join('')}</select></label></div></details>`}).join('')}
 ${first?`<div style="margin-top:26px">${btn('start','Empezar','p')}</div>`:`<h2>Copia de seguridad</h2><p>${S.lastExport?`Última copia: ${dt(S.lastExport).toLocaleDateString('es')}.`:'Aún no has hecho ninguna copia.'} Guárdala fuera del móvil, por ejemplo en Drive.</p><div class="row" style="margin-top:12px">${btn('export','Exportar datos')}${btn('import','Importar datos')}</div><p class="s" style="margin-top:20px">Esta app orienta, no sustituye a tu médico.</p>`}<input type="file" id="file" accept=".json,application/json" hidden></main>`}
function render(){$('#nav').hidden=!S.onboarded;$('#nav').style.display=S.onboarded?'':'none';const old=$('#app details[open] .en')!==null;
 $('#app').innerHTML=!S.onboarded?datos(true):{hoy,semana,prog,datos:()=>datos(false)}[tab]();
 if(old&&tab==='hoy'){const x=[...document.querySelectorAll('#app details')].pop();if(x)x.open=true}
 if(S.onboarded&&tab==='hoy'&&Object.keys(S.days).length>6&&(!S.lastExport||diff(today(),S.lastExport)>13))$('main').insertAdjacentHTML('beforeend',`<div class="note"><b>Toca hacer copia de tus datos</b><p style="margin-top:8px">${btn('export','Exportar datos')}</p></div>`);
 $('#nav').innerHTML=[['hoy','Hoy'],['semana','Semana'],['prog','Progreso'],['datos','Mis datos']].map(([i,t])=>`<button data-a="tab" data-v="${i}" ${tab===i?'aria-current="page"':''}>${t}</button>`).join('')}
function sheet(h){const g=$('#dlg');g.innerHTML=h+`<p style="margin-top:20px">${btn('close','Cerrar')}</p>`;if(!g.open)g.showModal();g.scrollTop=0}
function recipe(id,k,t){const m=byId(id),n=+S.profile.people||1;sheet(`<h1>${m.name}</h1><p class="s">${m.min} minutos</p><h3>Por persona</h3><p>${m.ing.map(x=>`${x.n}, ${qty(x)}${MIRA_ETIQUETA.test(x.n)?' (etiqueta)':''}`).join('<br>')}</p>${n>1?`<p class="s">Cocinas para ${n}: multiplica por ${n}.</p>`:''}<h3>Cómo se hace</h3><p>${m.how}</p><p class="s" style="margin-top:10px">Pesos en crudo. Si usas productos envasados, comprueba gluten, leche y trazas de cacahuete.</p>${t?`<p style="margin-top:16px">${btn('swap','Cambiar menú','p',`data-k="${k}" data-v="${t}"`)}</p>`:''}`)}
function workout(){const k=today(),r=routine(k);sheet(`<h1>${r.name}</h1><p class="s">${r.min} minutos</p>${peek(k).symptoms.includes('cervical')?'<p class="note">Hoy he quitado lo que carga cuello y hombros.</p>':''}${r.g.map(([t,l,s,plus])=>`<h2>${t}</h2>${s?`<p class="s">${s}</p>`:''}${l.map(i=>{const x=X[i];return `<label class="c" style="align-items:start;padding:12px 0"><input type="checkbox"><span><b>${x[0]}</b>${x[1]?`, ${typeof x[1]==='number'?x[1]+(plus||0)+' repeticiones':x[1]}`:''}<br><span class="s">${x[2]}</span></span></label>`}).join('')}${s&&/descanso/.test(s)?`<p style="margin-top:12px">${btn('rest','Descansar 45 segundos')}</p>`:''}`).join('')}
 <p class="note">Para si notas dolor, mareo, hormigueo o pérdida de fuerza en los brazos, y consúltalo con tu médico.</p><div style="margin-top:18px">${btn('trained','Entrenamiento hecho','p')}</div><h2>¿Te apetece otra cosa hoy?</h2><div class="chips">${Object.entries(W).filter(([i])=>i!=='bici'||peek(k).weather!==false).map(([i,x])=>`<button data-a="swapwork" data-v="${i}" ${pr(r.w===i&&r.v!=='minima')}>${x.s}</button>`).join('')}</div>`)}
function imp(f){const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);if(!valid(x))throw 0;if(S.onboarded&&!confirm('Se sustituirán los datos de este móvil por los del archivo. ¿Continuar?'))return;S=clean(x);save();tab='hoy';render();scrollTo(0,0);toast('Datos importados')}catch(e){toast('Ese archivo no es una copia de esta app. Elige el .json que exportaste.')}};r.readAsText(f)}
const A={
 tab:v=>{tab=v;render();scrollTo(0,0)},close:()=>$('#dlg').close(),
 pet:v=>{const k=today(),d=D(k),p=pet(k);if(v==='dormir')return toast(`Mañana te preguntaré si te acostaste hacia las ${hm(bed(k))}`);if(v==='meta')d.done.goal=!p.meta;else d.done[v]=!p[v];cheer(k,p)},
 sleep:v=>{D(add(today(),-1)).sleep=v==='1';save();render();toast(v==='1'?'Anotado en el día de ayer':'Anotado. Esta noche, otra oportunidad.')},
 energy:v=>{D(today()).energy=+v},sym:v=>{const s=D(today()).symptoms,i=s.indexOf(v);i<0?s.push(v):s.splice(i,1)},wx:v=>{D(today()).weather=v==='1'},
 period:()=>{const p=S.profile.periods,t=today();if(!p.includes(t))p.push(t);D(t).phase='';toast('Anotado. Puedes corregir la fecha en Mis datos.')},
 addtask:()=>sheet(`<h1>Añadir compromiso</h1><label>Qué es<input id="tn" maxlength="60"></label><label>Hora aproximada<input id="ta" type="time" value="17:00"></label><label>Minutos<input id="tm" type="number" inputmode="numeric" min="5" max="720" value="60"></label><div style="margin-top:18px">${btn('savetask','Añadir compromiso','p')}</div>`),
 savetask:()=>{const n=$('#tn').value.trim(),a=$('#ta').value;if(!n||!a)return toast('Escribe qué es y a qué hora');D(today()).tasks.push({id:Date.now(),name:n,at:a,min:Math.min(720,Math.max(5,+$('#tm').value||30))});$('#dlg').close()},
 deltask:v=>{const d=D(today());d.tasks=d.tasks.filter(t=>t.id!=v)},
 design:()=>{const k=today(),d=D(k);if(!d.energy)return toast('Dime primero qué energía tienes');d.work='';d.ver='';d.from=null;const b=wk(k).batch;for(const t of['com','cen'])if(d.energy<=2&&!(t==='com'&&b)&&byId(d.meals[t])&&!byId(d.meals[t]).g.includes('q'))delete d.meals[t];fill(k);if(wk(k).cook)for(let i=1;i<7;i++)fill(add(k,i));d.designed=true;save();render();scrollTo(0,0);toast('Tu día está listo')},
 ver:v=>{D(today()).ver=v},done:v=>{const k=today(),d=D(k),p=pet(k);d.done[v]=!d.done[v];if(v==='train'){d.lastWork=routine(k).v==='minima'?'':routine(k).w;delete d.done.mover}if(['des','com','cen'].includes(v))delete d.done.comer;cheer(k,p)},
 meal:v=>recipe(peek(today()).meals[v],today(),v),wmeal:(v,e)=>recipe(peek(e.dataset.k).meals[v],e.dataset.k,v),rec:v=>recipe(v),
 swap:(v,e)=>{const k=e.dataset.k;swap(k,v);save();render();recipe(peek(k).meals[v],k,v)},
 work:()=>workout(),swapwork:v=>{const d=D(today());d.work=v;d.ver='';if(autoVer(d,today())==='minima')d.ver='corta';save();render();workout()},
 trained:()=>{const k=today(),d=D(k),p=pet(k);d.done.train=true;delete d.done.mover;const r=routine(k);d.lastWork=r.v==='minima'?'':r.w;$('#dlg').close();cheer(k,p)},
 rest:(v,e)=>{clearInterval(timer);let n=45;e.textContent=`Descansa: ${n}`;timer=setInterval(()=>{n--;if(!e.isConnected)return clearInterval(timer);e.textContent=n?`Descansa: ${n}`:'Siguiente serie';if(!n){clearInterval(timer);navigator.vibrate?.(300)}},1000)},
 rescue:()=>{const d=D(today());d.from=Math.ceil(nowMin()/15)*15;d.ver='minima';toast('He recolocado lo que queda, en versión mínima')},
 sos:()=>sheet(`<h1>Primero, respira</h1><p>Inspira mientras crece y suelta el aire mientras encoge. Seis veces, un minuto.</p><div class="air" aria-hidden="true">Respira</div><label>¿Cuál es el siguiente paso, solo uno?<input id="step" maxlength="60" placeholder="Llamar, escribir, esperar a mañana…"></label><p class="s" style="margin-top:10px">Lo demás puede esperar. Si tienes hambre, siéntate y come algo que te guste.</p><div style="margin-top:18px">${btn('sosok','Guardar y rescatar el día','p')}</div>`),
 sosok:()=>{const d=D(today()),s=$('#step').value.trim(),n=Math.ceil(nowMin()/15)*15;if(s&&n<1425)d.tasks.push({id:Date.now(),name:s,at:hm(n),min:15});$('#dlg').close();A.rescue()},
 week:()=>{const t=today(),re=byId(peek(add(t,6)).meals.com),ks=Array.from({length:7},(_,i)=>add(t,i)),old={};if(re)ks.forEach((k,i)=>{if(i||!peek(k).designed){old[k]=D(k).meals;D(k).meals={}}});ks.forEach(k=>{const d=D(k);if(old[k]){d.seen=Object.values(old[k])}for(const y of['com','cen','des','sna'])if(!byId(d.meals[y])){const ex=old[k]?d.seen:[];d.meals[y]=(y==='com'&&wk(k).batch&&wk(add(k,-1)).batch?pick(k,y):pick(k,y,ex))||pick(k,y)}});toast('Semana planificada')},
 cal:v=>{const[y,m]=cal.split('-').map(Number);cal=iso(new Date(y,m-1+ +v,1,12)).slice(0,7)},
 weight:()=>sheet(`<h1>Anotar peso</h1><label>Peso en kg<input id="kg" type="number" inputmode="decimal" step="0.1" min="35" max="250"></label><div style="margin-top:18px">${btn('savekg','Guardar peso','p')}</div>`),
 savekg:()=>{const v=+$('#kg').value;if(!(v>=35&&v<=250))return toast('Escribe un peso entre 35 y 250 kg');S.weights=S.weights.filter(x=>x.d!==today()).concat({d:today(),kg:v});S.profile.weight=v;$('#dlg').close()},
 export:()=>{S.lastExport=today();const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=`mi-dia-copia-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);toast('Copia guardada en Descargas. Súbela a Drive.')},
 import:()=>$('#file').click(),
 start:()=>{const p=S.profile;if(!p.age||!p.height||!p.weight)return toast('Falta tu edad, tu altura o tu peso');S.onboarded=true;tab='hoy';navigator.storage?.persist?.();save();render();scrollTo(0,0)}
};
const SELF=['tab','close','sleep','addtask','meal','wmeal','rec','swap','work','swapwork','rest','import','start','sos','design','weight'];
function cheer(k,b){const n=score(k),m=Object.values(b).filter(Boolean).length;if(n>m)toast(n===4?'Día redondo, los cuatro':n===3?'Día logrado':'Hecho, un pétalo más')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;A[a](b.dataset.v,b);if(!SELF.includes(a)){save();render()}});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c,v=t.value;if(t.id==='file'){if(t.files[0])imp(t.files[0]);t.value='';return}if(!c)return;const p=S.profile;
 if(c==='phase')D(today()).phase=v;if(c==='goal')D(today()).goal=v.trim();
 if(c==='prof'){if(t.type==='number'){if(!t.checkValidity()||v===''){toast(`Escribe un valor entre ${t.min} y ${t.max}`);t.value=p[t.dataset.v]??'';return}p[t.dataset.v]=+v}else p[t.dataset.v]=v}
 if(c==='lastp'&&v){if(v>today())return toast('Esa fecha aún no ha llegado');const l=[...p.periods].sort().pop();if(l&&Math.abs(diff(v,l))<15)p.periods.splice(p.periods.indexOf(l),1);if(!p.periods.includes(v))p.periods.push(v)}
 if(c==='week'){const w=p.week[t.dataset.k],f=t.dataset.v;if(f==='wake'&&!v)return render();w[f]=v;if(w.from&&w.to&&w.to<=w.from)toast('La hora de fin debe ser posterior a la de inicio')}
 save();if(c==='goal'||c==='phase')render();else if(c==='prof'&&t.type==='number'||c==='lastp'){const y=scrollY;const o=[...document.querySelectorAll('details')].map(x=>x.open);setTimeout(()=>{render();document.querySelectorAll('details').forEach((x,i)=>x.open=o[i]);scrollTo(0,y)},0)}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&shown!==today()){shown=today();cal=shown.slice(0,7);render()}});
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
render();
