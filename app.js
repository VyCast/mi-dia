'use strict';
const KEY='mi-dia-v1',DN=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'],CAP=s=>s[0].toUpperCase()+s.slice(1),
 $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
 iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,
 dt=s=>new Date(s+'T12:00'),add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)},
 diff=(a,b)=>Math.round((dt(a)-dt(b))/864e5),
 hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return `${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`},hi=m=>hm(m).padStart(5,'0'),
 byId=id=>M.find(m=>m.id===id),
 // el día cambia a las 4 de la mañana, para que acostarse tarde cuente en el día correcto
 today=()=>{const d=new Date();d.setHours(d.getHours()-4);return iso(d)},
 nowMin=()=>{const d=new Date(),m=d.getHours()*60+d.getMinutes();return m<240?m+1440:m},
 // hora escrita a mano; de madrugada pertenece al día anterior
 late=t=>{const[h,m]=t.split(':');const x=h*60+ +m;return x<240?x+1440:x};
const base=()=>({app:'mi-dia',v:2,onboarded:false,days:{},shop:{},weights:[],quotes:[],lastExport:null,profile:{age:null,height:null,weight:null,people:1,bedGoal:null,cycle:28,period:5,periods:[],week:DN.map(()=>({train:'',batch:false,cook:false}))}});
let S=load(),tab='inicio',cal=today().slice(0,7),shown=today(),timer=null,qn=0;
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(valid(x))return clean(x)}catch(e){}return base()}
// adapta los datos de la versión anterior y quita platos o ejercicios que ya no existen
function clean(x){x.quotes=Array.isArray(x.quotes)?x.quotes.filter(q=>typeof q==='string'):[];x.profile.bedGoal??=null;for(const d of Object.values(x.days)){for(const t in d.meals)if(!byId(d.meals[t]))delete d.meals[t];if(!W[d.work])d.work='';delete d.ver;if(d.note!=null)d.note=String(d.note);delete d.from}return x}
function valid(x){const D=/^\d{4}-\d\d-\d\d$/,p=x&&x.profile,n=v=>v==null||Number.isFinite(v);
 return !!(x&&x.app==='mi-dia'&&p&&Array.isArray(p.week)&&p.week.length===7&&p.week.every(w=>w&&typeof w==='object')&&Array.isArray(p.periods)&&p.periods.every(d=>D.test(d))&&n(p.bedGoal)&&x.days&&typeof x.days==='object'&&Object.entries(x.days).every(([k,d])=>D.test(k)&&d&&d.done&&d.meals&&Array.isArray(d.symptoms)&&[d.cenaFin,d.primera,d.bed,d.bedGoal,d.energy].every(n))&&Array.isArray(x.weights)&&x.weights.every(w=>w&&D.test(w.d)&&Number.isFinite(w.kg)))}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('No se ha podido guardar. Exporta una copia desde Mis datos.')}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),3500)}
const newDay=()=>({energy:null,symptoms:[],phase:'',tasks:[],work:'',meals:{},seen:[],done:{},sleep:null,cenaFin:null,primera:null,bed:null});
const D=k=>S.days[k]||(S.days[k]=newDay()),peek=k=>S.days[k]||newDay(),wk=k=>S.profile.week[dt(k).getDay()],pool=k=>wk(k).train==='piscina';

/* ---- ciclo ---- */
function cycleLen(){const p=[...S.profile.periods].sort(),g=[];for(let i=1;i<p.length;i++){const n=diff(p[i],p[i-1]);if(n>=18&&n<=45)g.push(n)}const l=g.slice(-6);return l.length>1?Math.round(l.reduce((a,b)=>a+b)/l.length):+S.profile.cycle||28}
function phase(k){const last=[...S.profile.periods].sort().filter(p=>p<=k).pop(),L=cycleLen();let n=null;
 if(last){n=diff(k,last)+1;if(n>L&&k>today())n=(n-1)%L+1}
 let f=S.days[k]?.phase||'';if(!f&&n){const o=L-14;f=n<=(+S.profile.period||5)?'m':n<o-1?'f':n<=o+1?'o':'l'}
 return{f,n,left:n?L-n+1:null}}
const PH={m:'menstrual',f:'folicular',o:'ovulatoria',l:'lútea'};

/* ---- menús ---- */
function hash(s){let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h%100/100}
function pick(k,type,ex=[]){const d=peek(k),f=phase(k).f,w=wk(k),rec=[];for(let i=-3;i<=3;i++)if(i)rec.push(...Object.values(peek(add(k,i)).meals));
 if(type==='com'&&w.batch&&!ex.length){const p2=peek(add(k,-2)).meals.com;if(byId(p2)&&wk(add(k,-1)).batch&&wk(add(k,-2)).batch&&byId(p2).g.includes('b'))return p2}
 const same=Object.entries(d.meals).filter(([t,i])=>t!==type&&byId(i)).flatMap(([,i])=>byId(i).ing.slice(0,3).map(x=>x.n));
 return M.filter(m=>m.type===type&&!ex.includes(m.id)&&(type!=='com'||!w.batch||m.g.includes('b')||m.g.includes('t'))).map(m=>{const g=x=>m.g.includes(x);let s=hash(k+m.id)*2;
 if(f&&m.f.includes(f))s+=3;if(g('p'))s+=2;if(type==='des'&&g(w.batch?'z':'e'))s+=9;
 if(f==='l'&&g('n'))s+=2;
 s-=type==='des'?(w.batch?0:[-1,1].some(i=>peek(add(k,i)).meals.des===m.id)?6:0):4*rec.filter(r=>r===m.id).length;s-=m.ing.slice(0,3).filter(x=>same.includes(x.n)).length;return[s,m.id]}).sort((a,b)=>b[0]-a[0])[0]?.[1]}
function fill(k){const d=D(k);for(const t of['com','cen','des','sna'])if(!byId(d.meals[t]))d.meals[t]=pick(k,t)}
function swap(k,t){const d=D(k);d.seen=d.seen||[];if(!d.seen.includes(d.meals[t]))d.seen.push(d.meals[t]);let n=pick(k,t,d.seen);if(!n){d.seen=d.seen.filter(i=>byId(i)?.type!==t).concat(d.meals[t]);n=pick(k,t,d.seen)}if(n)d.meals[t]=n}
const MN={des:'Desayuno',com:'Comida',cen:'Cena',sna:'Algo dulce o tentempié'},qty=x=>x.u==='ud'?`${String(x.q).replace('.',',')} ud`:`${x.q} ${x.u}`;

/* ---- ejercicio ---- */
const EN=[[1,'Poca'],[3,'Normal'],[5,'Mucha']],lvl=d=>d.energy==null?null:d.energy<=2?1:d.energy>=4?5:3;
// número de rutinas de cuerpo entero hechas antes de ese día: decide cuál toca y cuándo subir repeticiones
const doneBefore=k=>Object.entries(S.days).filter(([i,x])=>i<k&&x.done.train&&x.done.rut).length;
function routine(k){const d=peek(k),w=d.work||(pool(k)?'piscina':'rutina'),e=lvl(d)||3,li=l=>l.map(i=>({id:i}));
 if(w!=='rutina')return{w,name:W[w].n,min:W[w].t,g:[['',li(W[w].l)]]};
 if(e===1)return{w,name:'Cuerpo entero, muy suave',min:10,soft:1,g:[['',SUAVE.map(i=>Array.isArray(i)?{id:i[0],r:i[1],sets:1}:{id:i})]]};
 const n=doneBefore(k),R0=R[d.rutina||ORDEN[n%ORDEN.length]],plus=Math.min(4,Math.floor(n/8)*2),sets=e===5?3:2;
 const m=e===3?R0.m.slice(0,6):R0.m;
 return{w,name:R0.n,min:e===5?40:25,rut:1,g:[['Calienta',li(e===5?R0.w:R0.w.slice(0,3))],['Ahora, cuerpo entero',m.map(i=>({id:i,sets,r:X[i].r&&X[i].r+plus}))],['Estira',li(e===5?R0.e:R0.e.slice(0,3))]]}}
const count=i=>{const x=X[i.id],r=i.r||x.r;if(!i.sets)return x.t||`${r} repeticiones`;const u=r?`${r} repeticiones${x.l?' con cada lado':''}`:x.t;return i.sets===1?`1 tanda de ${u}`:`${i.sets} tandas de ${u}`};

/* ---- ayuno y sueño ---- */
const FAST=720,fastLen=k=>{const a=peek(add(k,-1)).cenaFin,b=peek(k).primera;return a==null||b==null?null:b+1440-a},
 bedOk=(d)=>d.bed!=null?d.bed<=(d.bedGoal??S.profile.bedGoal??1380)+10:d.sleep===true,
 dur=m=>m<60?`${m} min`:`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`;

/* ---- progreso ---- */
const H=[['ejercicio','Ejercicio','#567A4C'],['comer','Comer bien','#D9A52E'],['ayuno','Ayuno de 12 horas','#7B6294'],['cama','A la cama a tiempo','#C98F98']];
function pet(k){const d=peek(k),n=['des','com','cen'].filter(x=>d.done[x]).length,f=fastLen(k);return{ejercicio:!!(d.done.train??d.done.mover),comer:d.done.comer??n>=2,ayuno:f!=null&&f>=FAST-5,cama:bedOk(d)}}
const score=k=>Object.values(pet(k)).filter(Boolean).length;
// margarita: 8 pétalos, 2 por hábito
function daisy(n,o={}){const on=n*2,P=8;return `<svg viewBox="0 0 100 100" ${o.label?`role="img" aria-label="${o.label}"`:'aria-hidden="true"'}>${Array.from({length:P},(_,i)=>`<ellipse cx="50" cy="${o.big?23:24}" rx="11" ry="${o.big?21:19}" transform="rotate(${i*45} 50 50)" fill="${i<on?'#fff':(o.off||'#ffffff55')}" stroke="${i<on?(o.st||'#D9A9B1'):(o.offst||'#D9A9B1')}" stroke-width="1.4" ${i<on?'':'stroke-dasharray="3 3"'}/>`).join('')}<circle cx="50" cy="50" r="${o.r||13}" fill="${n||o.sun?'#EDBF45':'#F3E3B5'}"/>${o.txt?`<text x="50" y="57" text-anchor="middle" font-size="19" font-weight="700" fill="#4B3541">${o.txt}</text>`:''}</svg>`}
const last=(n,o=0)=>Array.from({length:n},(_,i)=>add(today(),-i-o));

/* ---- frases ---- */
function quote(){const all=[...S.quotes.map(q=>[q,'Tu frase','']),...Q],k=today(),i=(diff(k,'2026-01-01')*7+qn)%all.length;return all[(i+all.length)%all.length]}
const by=q=>q[1]+(q[2]?', '+q[2]:'');

/* ---- pantallas ---- */
const pr=x=>`aria-pressed="${!!x}"`,btn=(a,t,c='',x='')=>`<button data-a="${a}" class="${c}" ${x}>${t}</button>`,
 head=(h,s)=>`<header class="top"><h1 style="color:#7F4550">${h}</h1>${s?`<p class="s">${s}</p>`:''}</header>`;
function fastRow(k){const y=add(k,-1),d=peek(k),a=peek(y).cenaFin,now=nowMin(),f=fastLen(k),undo=(m,a)=>now-m>=0&&now-m<15?btn(a,'Deshacer','link'):'',run=m=>m>=0?`<p>Llevas <b>${dur(m)}</b> de ayuno.</p>`:'',
 form=(q,k,v,b,def=now)=>`<label>${q}<input type="time" id="fin" value="${hi(v??def)}"></label><div class="row" style="margin-top:12px">${btn('fin',b,v==null?'p':'',`data-v="${k}"`)}${v!=null&&k===today()?btn('undod','Borrar hora','link'):''}</div>`;
 if(d.cenaFin!=null)return['Ayuno en marcha',`${run(now-d.cenaFin)}<p>Mañana puedes desayunar desde las <b>${hm(d.cenaFin+FAST)}</b>.${wk(add(k,1)).batch?' Llévate el desayuno a la oficina.':''}</p>${form('Terminé de comer a las',k,d.cenaFin,'Cambiar hora')}`,''];
 const hoyF=form('Terminé de comer a las',k,null,'Empezar a contar');
 if(now>=1020)return['¿Ya has cenado?',`<p>Pon la hora a la que terminaste y tu ayuno cuenta desde ahí.</p>${hoyF}`,''];
 if(d.primera!=null)return[f==null?'Hoy ya has empezado a comer':f>=FAST-5?'Ayuno conseguido':'Ayuno terminado',`<p>${f==null?`Empezaste a las ${hm(d.primera)}.`:f>=FAST-5?`Han sido ${dur(f)} de descanso.`:`Han sido ${dur(f)}.`}</p>${undo(d.primera,'undof')}${hoyF}`,''];
 const ayF=form('Ayer terminé de comer a las',y,a??null,a==null?'Guardar hora':'Cambiar hora',1200);
 if(a==null)return['Tu ayuno de 12 horas',`<p>¿A qué hora terminaste de comer ayer?</p>${ayF}`,btn('first','Empiezo a comer')];
 const from=a+FAST-1440;return[now<from?'Ayuno en marcha':'Ya puedes desayunar',`${run(now+1440-a)}${now<from?`<p>Puedes desayunar desde las <b>${hm(from)}</b>. Agua e infusiones, las que quieras.</p>`:''}<p style="margin-top:12px">${btn('first','Empiezo a comer',now<from?'':'p')}</p>${ayF}`,'']}
function bedRow(k){const d=peek(k),y=peek(add(k,-1)),g=S.profile.bedGoal,now=nowMin();
 if(g==null)return['¿A qué hora te sueles acostar? Empezaremos solo 15 minutos antes.',btn('bedset','Poner mi hora','p')];
 if(d.bed!=null)return[`Te fuiste a la cama a las ${hm(d.bed)}. ${bedOk(d)?'Descansa.':'Mañana, un poquito antes.'}`,now-d.bed>=0&&now-d.bed<15?btn('undob','Deshacer','link'):''];
 const askY=S.days[add(k,-1)]&&y.bed==null&&y.sleep==null&&now<1020;
 return[askY?'¿A qué hora te acostaste anoche?':`Tu meta de hoy: <b>${hm(g)}</b>. Pulsa el botón y deja el móvil.`,askY?btn('bedy','Poner la hora'):btn('bed','Me voy a la cama',now>=1200?'p':'')]}
const enBtns=e=>`<div class="en">${EN.map(([v,t],i)=>`<button data-a="energy" data-v="${v}" ${pr(e===v)}>${daisy([1,2,4][i],{off:'#ffffff70',offst:'#00000000',sun:1})}${t}</button>`).join('')}</div>`,
 rowTick=(i,on,t,sub,ex='')=>`<li><button class="tick" data-a="tick" data-v="${i}" ${pr(on)} aria-label="${t}">${daisy(on?4:0,{off:'#fff',offst:'#C98F98',sun:on})}</button><div><h3>${t}</h3><p class="s">${sub}</p>${ex}</div></li>`;
// una tarjeta por día, desde hace 30 días (o la primera nota) hasta mañana; se pasa con el dedo
let noteDay=today();
function noteDays(){const t=today(),first=Object.keys(S.days).filter(k=>S.days[k].note).sort()[0],n=Math.min(365,Math.max(30,first?diff(t,first):0));return Array.from({length:n+2},(_,i)=>add(t,i-n))}
function notes(){const t=today(),ks=noteDays(),name=k=>({'-1':'Ayer, ','0':'Hoy, ','1':'Mañana, '})[diff(k,t)]||'';
 return `<div class="notas" id="notas">${ks.map((k,i)=>{const f=dt(k).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'}),x=name(k);return `<section data-k="${k}"><div class="nh">${btn('note','‹','',`data-v="-1" aria-label="Día anterior" ${i?'':'disabled'}`)}<b>${x?x+dt(k).toLocaleDateString('es',{day:'numeric',month:'long'}):CAP(f)}</b>${btn('note','›','',`data-v="1" aria-label="Día siguiente" ${i<ks.length-1?'':'disabled'}`)}</div><textarea data-n="${k}" rows="5" maxlength="2000" tabindex="-1" aria-label="Nota del ${f}" placeholder="${k>t?'Algo para recordar mañana':k===t?'¿Cómo te sientes hoy?':'Sin nota'}">\n${esc(peek(k).note)}</textarea></section>`}).join('')}</div>`}
function placeNotes(){const b=$('#notas');if(!b)return;const at=()=>[...b.children],mark=()=>at().forEach(x=>{const on=x.dataset.k===noteDay;x.querySelector('textarea').tabIndex=on?0:-1});
 let i=at().findIndex(x=>x.dataset.k===noteDay);if(i<0){noteDay=today();i=at().findIndex(x=>x.dataset.k===noteDay)}b.scrollLeft=i*b.clientWidth;mark();
 b.addEventListener('scroll',()=>{clearTimeout(b.t);b.t=setTimeout(()=>{const x=at()[Math.round(b.scrollLeft/b.clientWidth)];if(x){noteDay=x.dataset.k;mark()}},120)})}
function inicio(){const k=today(),d=D(k);fill(k);const h=phase(k),q=quote(),e=lvl(d),[bt,bb]=bedRow(k),r=routine(k),P=pool(k)&&!d.work;
 let o=`<header class="top"><p class="fecha">${CAP(dt(k).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'}))}</p><p class="q ${q[0].length>75?'lg':''}">${esc(q[0])}</p><p class="s">${esc(by(q))}</p>${btn('quote','Otra frase','link')}</header><main>`;
 o+=`<h2>¿Cuánta energía tienes hoy?</h2>${enBtns(e)}`;
 if(e!=null||P)o+=`<p style="margin-top:14px">${P?'Hoy toca piscina.':`${r.name}, ${r.min} minutos.`} ${btn('tab','Ver mi ejercicio','link','data-v="ejercicio"')}</p>`;
 if(h.left!=null&&h.left<=5&&h.left>0&&h.f==='l')o+=`<div class="note"><p><b>La regla puede llegar en unos ${h.left} días.</b> Si hoy cuesta más o apetece dulce, es normal. Hazlo todo más suave.</p>${btn('sweet','Ver algo dulce','link')}</div>`;
 o+=`<h2>A la cama a tiempo</h2><p>${bt}</p><div class="row" style="margin-top:12px">${bb}</div><div style="margin-top:34px">${btn('calm','Necesito calma','w')}</div>`;
 o+=`<h2>Mis notas</h2>${notes()}<div style="margin-top:14px">${h.f?`<p class="s">Día ${h.n??''} del ciclo, fase ${PH[h.f]}.</p>`:''}${btn('period','Hoy me ha venido la regla','link')}</div>`;
 return o+'</main>'}
function ejercicio(){const k=today(),d=D(k),p=pet(k),e=lvl(d),P=pool(k)&&!d.work,r=routine(k),show=P||e!=null||!!d.work;
 let o=head('Ejercicio',show?`${r.name}, ${r.min} minutos`:'Cuerpo entero, a tu medida')+`<main>${show?`<ul class="hab">`+rowTick('ejercicio',p.ejercicio,p.ejercicio?'Entrenamiento hecho':'Entrenamiento de hoy',p.ejercicio?'Muy bien. Si te has equivocado, tócala otra vez.':'Toca la margarita cuando lo termines.')+'</ul>':''}`;
 if(!show)return o+`<h2>¿Cuánta energía tienes?</h2>${enBtns(e)}<p class="s" style="margin-top:14px">Elige y te preparo el entrenamiento.</p></main>`;
 return o+workout(k,r,d,p)+'</main>'}
function comida(){const k=today(),d=D(k);fill(k);const p=pet(k),[ft,fx,fb]=fastRow(k);
 return head('Comida','Sin gluten, sin lactosa y sin cacahuetes')+`<main><div class="note"><h2 style="margin:0;color:var(--malva)">${ft}</h2>${fx}<div class="row" style="margin-top:12px">${fb}</div></div>
 <h2>Hoy comes</h2>${['des','com','cen','sna'].map(m=>`<div class="ex"><p class="s">${MN[m]}</p><p><b>${byId(d.meals[m]).name}</b></p><div class="row" style="margin-top:8px">${m==='sna'?'':btn('ate',d.done[m]?'Comido':'Marcar',d.done[m]?'ok':'',`data-v="${m}" ${pr(d.done[m])}`)}${btn('meal','Receta o cambiar','link',`data-v="${m}"`)}</div></div>`).join('')}<p class="s" style="margin-top:12px">${p.comer?'Comer bien: conseguido.':'Con dos comidas marcadas ya cuenta como comer bien.'}</p>${semana()}</main>`}
function semana(){const t=today(),ks=Array.from({length:7},(_,i)=>add(t,i));ks.forEach(fill);const ppl=+S.profile.people||1;
 let o='<h2>Los próximos días</h2>';
 const ck=ks.find(k=>wk(k).cook);if(ck){const bs=[1,2,3].map(i=>add(ck,i)).filter(k=>wk(k).batch&&ks.includes(k)),c={},g=k=>byId(peek(k).meals.com);bs.filter(k=>g(k).g.includes('b')).forEach(k=>c[g(k).id]=(c[g(k).id]||0)+ppl);
 if(bs.length)o+=`<div class="note" style="--k:var(--verde)"><b>El ${DN[dt(ck).getDay()]}, cocina para la oficina</b>${Object.entries(c).map(([i,n])=>`<p>${byId(i).name}: ${n} raciones</p>`).join('')}${bs.filter(k=>!g(k).g.includes('b')).map(k=>`<p>La noche antes del ${DN[dt(k).getDay()]}: ${g(k).name.toLowerCase()}</p>`).join('')}<p class="s">A la nevera antes de 2 horas. Lo del domingo, al congelador. El arroz, siempre recién hecho.</p></div>`}
 o+=`<div style="margin-top:14px">${ks.slice(1).map(k=>`<details><summary>${CAP(DN[dt(k).getDay()])+' '+ +k.slice(8)}</summary><div>${['des','com','cen','sna'].map(m=>`<p><span class="s">${MN[m]}</span><br>${btn('wmeal',byId(peek(k).meals[m]).name,'link',`data-k="${k}" data-v="${m}"`)}</p>`).join('')}</div></details>`).join('')}</div><p style="margin-top:20px">${btn('week','Proponer otros menús')}</p>`;return o}
function prog(){const t=today(),[Y,Mo]=cal.split('-').map(Number),n=new Date(Y,Mo,0).getDate(),off=(new Date(Y,Mo-1,1).getDay()+6)%7,used=last(28).filter(k=>S.days[k]&&score(k)>0);
 let o=head('Mis logros','Todo lo que vas haciendo')+`<main><div class="mes">${btn('cal','Anterior','','data-v="-1"')}<b>${new Date(Y,Mo-1,1).toLocaleDateString('es',{month:'long'})}</b>${btn('cal','Siguiente','',`data-v="1" ${cal>=t.slice(0,7)?'disabled':''}`)}</div><div class="prado"><div class="cal">${['L','M','X','J','V','S','D'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:n},(_,i)=>{const k=`${cal}-${String(i+1).padStart(2,'0')}`,s=score(k);return daisy(s,{off:'#ffffff00',offst:k<=t?'#9DBD88':'#00000000',st:'#B9CFA8',r:17,txt:i+1,label:`Día ${i+1}: ${s} de 4`})}).join('')}</div></div><p class="s" style="margin-top:10px">Cada hábito pone dos pétalos.</p>`;
 const hp=pet(t);o+=`<h2>Hoy</h2><ul class="hoy">${H.map(([i,x])=>`<li>${daisy(hp[i]?4:0,{off:'#fff',offst:'#C98F98',sun:hp[i]})}<span>${x}${hp[i]?'<b>, hecho</b>':''}</span></li>`).join('')}</ul>`;
 const W2=S.weights.slice(-12),lw=W2.at(-1),due=!lw||diff(t,lw.d)>=7;o+=`<h2>Peso semanal</h2>`;
 if(W2.length>1){const v=W2.map(x=>x.kg),lo=Math.min(...v)-1,hi2=Math.max(...v)+1;o+=`<svg viewBox="0 0 320 90" role="img" aria-label="Tendencia de peso, de ${v[0]} a ${v.at(-1)} kg" style="width:100%"><polyline fill="none" stroke="#7B6294" stroke-width="3" stroke-linejoin="round" points="${v.map((x,i)=>`${10+i*300/(v.length-1)},${80-(x-lo)/(hi2-lo)*70}`).join(' ')}"/></svg>`}
 o+=`<p>${lw?`Último: <b>${String(lw.kg).replace('.',',')} kg</b>, el ${dt(lw.d).toLocaleDateString('es',{day:'numeric',month:'long'})}. ${due?'Esta semana toca anotarlo.':`El próximo, a partir del ${dt(add(lw.d,7)).toLocaleDateString('es',{day:'numeric',month:'long'})}.`}`:'Anota tu primer peso y verás la tendencia semana a semana.'}</p><p style="margin-top:12px">${btn('weight','Anotar peso',due?'p':'')}</p>`;
 o+=`<h2>Tus hábitos</h2>${used.length?`<p class="s">En los últimos ${used.length} días que has apuntado</p>${H.map(([i,x,c])=>{const m=used.filter(k=>pet(k)[i]).length;return `<div style="margin-top:14px"><p><b>${x}</b>, ${m} ${m===1?'día':'días'}</p><div class="bar" style="--k:${c}"><i style="width:${m/used.length*100}%"></i></div></div>`}).join('')}`:'<p>Marca tu primer hábito y aquí empezará a crecer.</p>'}`;
 const B=last(14).reverse().map(k=>[k,peek(k).bed]).filter(x=>x[1]!=null);if(B.length)o+=`<h2>Cuándo te acuestas</h2><p class="s">Tu meta es a las ${hm(S.profile.bedGoal??1380)}</p>${B.slice(-7).map(([k,b])=>`<p>${CAP(DN[dt(k).getDay()])}: <b>${hm(b)}</b></p>`).join('')}`;
 const pat=[],all=Object.keys(S.days),avg=a=>a.reduce((x,y)=>x+y,0)/a.length,en=ks=>ks.map(k=>S.days[k]?.energy).filter(Boolean),had=k=>S.days[k]&&(S.days[k].bed!=null||S.days[k].sleep!=null),a=en(all.filter(k=>had(add(k,-1))&&pet(add(k,-1)).cama)),b=en(all.filter(k=>had(add(k,-1))&&!pet(add(k,-1)).cama));
 if(a.length>4&&b.length>4&&avg(a)-avg(b)>=.4)pat.push('Cuando te acuestas a tiempo, al día siguiente tienes más energía.');
 const fs=Object.keys(PH).map(f=>[f,en(all.filter(k=>phase(k).f===f))]).filter(x=>x[1].length>4);if(fs.length>1){fs.sort((x,y)=>avg(y[1])-avg(x[1]));if(avg(fs[0][1])-avg(fs.at(-1)[1])>=.4)pat.push(`Sueles tener más energía en la fase ${PH[fs[0][0]]} y menos en la ${PH[fs.at(-1)[0]]}.`)}
 if(pat.length)o+=`<h2>Lo que voy viendo de ti</h2>${pat.map(x=>`<p>${x}</p>`).join('')}`;
 return o+'</main>'}
function datos(first){const p=S.profile,ok=p.age&&p.weight&&p.height,bmr=ok?Math.round((10*p.weight+6.25*p.height-5*p.age-161)/10)*10:0,num=(k,l,a,b,s=1)=>`<label>${l}<input type="number" inputmode="decimal" data-c="prof" data-v="${k}" min="${a}" max="${b}" step="${s}" value="${esc(p[k])}"></label>`,
 days=(f,on)=>`<div class="chips">${[1,2,3,4,5,6,0].map(i=>`<button data-a="wd" data-v="${f}" data-k="${i}" ${pr(on(p.week[i]))}>${CAP(DN[i])}</button>`).join('')}</div>`;
 return head(first?'Vamos a empezar':'Mis datos','Se guardan solo en este móvil')+`<main>${first?'':`<p style="margin-top:14px">${btn('tab','Volver a Inicio','','data-v="inicio"')}</p>`}
 ${first?`<div class="note"><b>¿Tienes un archivo con tus datos?</b><p class="s">Impórtalo y te ahorras rellenar casi todo.</p><p style="margin-top:10px">${btn('import','Importar mis datos','p')}</p></div>`:''}
 <h2>Sobre mí</h2>${num('age','Edad',18,100)}${num('height','Altura en cm',120,220)}${num('weight','Peso en kg',35,250,.1)}${num('people','Personas para las que cocino',1,8)}
 ${ok?`<details style="margin-top:12px"><summary>Mi metabolismo y proteína</summary><div><p>Metabolismo basal: unas <b>${bmr} kcal</b> al día</p><p>Proteína orientativa: <b>${Math.round(p.weight*1.2)} a ${Math.round(p.weight*1.6)} g</b> al día</p><p class="s">Son estimaciones (Mifflin-St Jeor y 1,2 a 1,6 g por kilo). Confírmalas con tu médico.</p></div></details>`:''}
 <h2>Mi ciclo</h2><label>Primer día de mi última regla<input type="date" data-c="lastp" max="${today()}" value="${[...p.periods].sort().pop()||''}"></label>${num('cycle','Duración habitual del ciclo, en días',18,45)}${num('period','Días que dura la regla',1,10)}
 <h2>Mi hora de dormir</h2><p>${p.bedGoal==null?'Aún no la has puesto.':`Tu meta es a las <b>${hm(p.bedGoal)}</b>.`}</p><p style="margin-top:8px">${btn('bedgoal','Cambiar mi meta')}</p>
 <h2>Mis días</h2><h3>Voy a la oficina</h3>${days('batch',w=>w.batch)}<h3>Tengo piscina</h3>${days('pool',w=>w.train==='piscina')}<h3>Cocino para la oficina</h3>${days('cook',w=>w.cook)}
 ${first?'':`<h2>Mis frases</h2><p class="s">Añade las que te lleguen al corazón. Solo las ves tú.</p>${S.quotes.map((q,i)=>`<p>${esc(q)} ${btn('delq','Quitar','link',`data-v="${i}" aria-label="Quitar frase"`)}</p>`).join('')}<label>Nueva frase<textarea id="nq" maxlength="240" rows="2"></textarea></label><p style="margin-top:10px">${btn('addq','Añadir frase')}</p>`}
 <h2>Siempre tengo en cuenta</h2><p>Sin gluten, sin lactosa y sin cacahuetes.</p><p>Cuello y espalda alta protegidos: nada de abdominales levantando la cabeza, ni pesos por encima de ella.</p>
 ${first?`<div style="margin-top:26px">${btn('start','Empezar','p w')}</div>`:`<p class="s" style="margin-top:28px">Esta app orienta, no sustituye a tu médico.</p>`}</main>`}
function render(){const op=[...document.querySelectorAll('#app details')].map(x=>x.open),was=render.t,y=scrollY;$('#nav').style.display=S.onboarded?'':'none';
 $('#app').innerHTML=!S.onboarded?datos(true):{inicio,ejercicio,comida,logros:prog,datos:()=>datos(false)}[tab]();render.t=S.onboarded+tab;
 if(was===render.t){document.querySelectorAll('#app details').forEach((x,i)=>{if(op[i]!=null)x.open=op[i]});scrollTo(0,y)}
 placeNotes();
 $('#nav').innerHTML=[['inicio','Inicio'],['ejercicio','Ejercicio'],['comida','Comida'],['logros','Mis logros']].map(([i,t])=>`<button data-a="tab" data-v="${i}" ${tab===i?'aria-current="page"':''}>${t}</button>`).join('')+`<button data-a="more" class="dots" aria-label="Más opciones${due()?', toca guardar una copia':''}" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="19" r="2.2"/></svg>${due()?'<i></i>':''}</button>`}
const due=()=>Object.keys(S.days).length>6&&(!S.lastExport||diff(today(),S.lastExport)>13);
function closeMore(){$('#more').hidden=true;$('.dots')?.setAttribute('aria-expanded','false')}
function sheet(h,c='Cerrar'){const g=$('#dlg');g.innerHTML=h+`<p style="margin-top:20px">${btn('close',c)}</p>`;if(!g.open)g.showModal();g.scrollTop=0}
function recipe(id,k,t){const m=byId(id),n=+S.profile.people||1;sheet(`<h1>${m.name}</h1><p class="s">${m.min} minutos</p><h3>Por persona</h3><p>${m.ing.map(x=>`${x.n}, ${qty(x)}${MIRA_ETIQUETA.test(x.n)?' (etiqueta)':''}`).join('<br>')}</p>${n>1?`<p class="s">Cocinas para ${n}: multiplica por ${n}.</p>`:''}<h3>Cómo se hace</h3><p>${m.how}</p><p class="s" style="margin-top:10px">Pesos en crudo. En los productos marcados, comprueba gluten, leche y trazas de cacahuete.</p>${t?`<p style="margin-top:16px">${btn('swap','Cambiar por otro plato','p',`data-k="${k}" data-v="${t}"`)}</p>`:''}`)}
function workout(k,r,d,p){const st=d.sets?.r===r.name?d.sets:{};return `${r.rut?`<p class="note" style="--k:var(--verde)"><b>Cómo se hace:</b> termina todas las tandas de un ejercicio antes de pasar al siguiente. Entre tandas, descansa 45 segundos.</p>`:''}${r.w==='bici'&&[11,12,1,2,3].includes(+k.slice(5,7))?'<p class="note">Solo si hoy hace buen tiempo. Si no, mejor bailar o yoga.</p>':''}
 ${r.g.map(([t,l])=>`${t?`<h2>${t}</h2>`:''}${l.map(i=>{const x=X[i.id];return `<div class="ex"><p><b>${x.n}</b></p><p class="c">${count(i)}</p><p class="s">${x.a&&i.sets?`Trabaja: ${x.a.toLowerCase()}. `:''}${x.h}</p>${i.sets>1?`<div class="sets">${Array.from({length:i.sets},(_,j)=>`<button data-a="set" data-v="${i.id}${j}" ${pr(st[i.id+j])} aria-label="Tanda ${j+1} de ${x.n}">${j+1}</button>`).join('')}${btn('rest','Descansar 45 s','','style="width:auto;padding:0 16px;border-radius:26px;font-size:16px"')}</div>`:''}</div>`}).join('')}`).join('')}
 ${p.ejercicio?'':`<div style="margin-top:18px">${btn('trained','Entrenamiento hecho','p w')}</div>`}
 <h2>¿Prefieres otra cosa?</h2><div class="chips">${Object.entries(W).filter(([i])=>i!=='piscina'||pool(k)).map(([i,x])=>`<button data-a="setwork" data-v="${i}" ${pr(r.w===i)}>${x.s}</button>`).join('')}</div>${r.rut?`<p style="margin-top:10px">${btn('nextr','Cambiar por otra rutina de cuerpo entero','link')}</p>`:''}`}
const timeSheet=(t,s,id,v,a,b)=>sheet(`<h1>${t}</h1><p class="s">${s}</p><label>Hora<input type="time" id="${id}" value="${v}"></label><div style="margin-top:18px">${btn(a,b,'p w')}</div>`);
function night(){const q=QN[(+today().slice(8))%QN.length];sheet(`<h1>Buenas noches</h1><p class="q">${q[0]}</p><p class="s">${by(q)}</p>${daisy(4,{big:1}).replace('<svg','<svg style="width:170px;display:block;margin:10px auto"')}<p>Deja el móvil lejos de la cama. Lo demás puede esperar a mañana.</p>`,'Hasta mañana')}
function setBed(k,m){const d=D(k);d.bed=m;d.bedGoal=S.profile.bedGoal}
// cuando 4 de las últimas 7 noches apuntadas cumplen, propone adelantar 15 minutos (nunca antes de las 22:00)
function maybeEarlier(){const p=S.profile,x=Object.entries(S.days).filter(([,d])=>d.bed!=null&&d.bedGoal===p.bedGoal).sort().slice(-7);return p.bedGoal>1320&&x.length>=5&&x.filter(([,d])=>bedOk(d)).length>=4}
function imp(f){const r=new FileReader();r.onload=()=>{try{const x=JSON.parse(r.result);if(!valid(x))throw 0;if(S.onboarded&&!confirm('Se sustituirán los datos de este móvil por los del archivo. ¿Continuar?'))return;S=clean(x);save();tab='inicio';render();scrollTo(0,0);toast('Datos importados')}catch(e){toast('Ese archivo no es una copia de esta app. Elige el .json que exportaste.')}};r.readAsText(f)}
const up=()=>{save();render()};
const A={
 more:()=>{const m=$('#more');if(!m.hidden)return closeMore();m.innerHTML=btn('tab','Mis datos','','data-v="datos"')+btn('export','Exportar datos')+btn('import','Importar datos')+`<p class="s">${S.lastExport?`Última copia: ${dt(S.lastExport).toLocaleDateString('es',{day:'numeric',month:'long'})}`:'Aún no has guardado ninguna copia'}</p>`;m.hidden=false;$('.dots').setAttribute('aria-expanded','true')},
 note:v=>{const b=$('#notas');b.scrollTo({left:(Math.round(b.scrollLeft/b.clientWidth)+ +v)*b.clientWidth,behavior:'smooth'})},
 tab:v=>{tab=v;noteDay=today();save();render();scrollTo(0,0)},close:()=>$('#dlg').close(),quote:()=>{qn++;render()},
 energy:v=>{const d=D(today()),k=today();d.energy=+v;if(!pool(k)&&d.work==='piscina')d.work='';d.rutina='';up();toast(pool(k)&&!d.work?'Apuntado. Hoy ya tienes piscina.':`${routine(k).name}, ${routine(k).min} minutos`)},
 period:()=>{const p=S.profile.periods,t=today();if(!p.includes(t))p.push(t);D(t).phase='';up();toast('Anotado. Puedes corregir la fecha en Mis datos.')},
 tick:v=>{const k=today(),d=D(k),p=pet(k),n=score(k);if(v==='ejercicio'){d.done.train=!p.ejercicio;d.done.rut=d.done.train&&!!routine(k).rut}else if(v==='comer')d.done.comer=!p.comer;cheer(k,n);up()},
 ate:v=>{const k=today(),d=D(k),n=score(k);d.done[v]=!d.done[v];delete d.done.comer;cheer(k,n);up()},
 meal:v=>recipe(peek(today()).meals[v],today(),v),wmeal:(v,e)=>recipe(peek(e.dataset.k).meals[v],e.dataset.k,v),rec:v=>recipe(v),
 swap:(v,e)=>{const k=e.dataset.k;swap(k,v);up();recipe(peek(k).meals[v],k,v)},
 sweet:()=>sheet(`<h1>Algo dulce</h1><p>Siéntate y disfrútalo, sin culpa.</p>${['s1','s2','s3','s4'].map(i=>`<p>${btn('rec',byId(i).name,'link',`data-v="${i}"`)}</p>`).join('')}`),
 setwork:v=>{const k=today(),d=D(k);d.work=v;if(v==='rutina'&&d.energy==null)d.energy=3;up();scrollTo(0,0)},
 nextr:()=>{const k=today(),d=D(k),l=['c1','c2','c3'],c=l.find(i=>R[i].n===routine(k).name);d.rutina=l[(l.indexOf(c)+1)%3];up();scrollTo(0,0)},
 set:(v,e)=>{const k=today(),d=D(k),n=routine(k).name;if(d.sets?.r!==n)d.sets={r:n};d.sets[v]=!d.sets[v];e.setAttribute('aria-pressed',d.sets[v]);save()},
 rest:(v,e)=>{clearInterval(timer);document.querySelectorAll('[data-a=rest]').forEach(b=>b.textContent='Descansar 45 s');const end=Date.now()+45e3;e.textContent='Descansa: 45';timer=setInterval(()=>{const n=Math.ceil((end-Date.now())/1000);if(!e.isConnected)return clearInterval(timer);e.textContent=n>0?`Descansa: ${n}`:'Siguiente tanda';if(n<=0){clearInterval(timer);navigator.vibrate?.(300)}},500)},
 trained:()=>{const k=today(),d=D(k),n=score(k);d.done.train=true;d.done.rut=!!routine(k).rut;cheer(k,n);up();scrollTo(0,0)},
 calm:()=>sheet(`<h1>Respira conmigo</h1><p>Toma aire mientras la margarita crece y suéltalo mientras encoge. Seis veces, un minuto.</p><div class="air" aria-hidden="true">${daisy(4,{big:1})}</div><p class="q">Muy poco hace falta para vivir feliz.</p><p class="s">Marco Aurelio, Meditaciones</p><p style="margin-top:14px">Después, haz solo una cosa. La siguiente, no todas.</p>`),
 fin:k=>{const v=$('#fin').value;if(!v)return toast('Pon una hora');const m=late(v),d=peek(k),t=today(),n=score(t);if(k===t){if(m>nowMin())return toast('Esa hora aún no ha llegado');if(d.primera!=null&&m<=d.primera)return toast(`Hoy empezaste a comer a las ${hm(d.primera)}. Pon una hora posterior.`)}D(k).cenaFin=m;cheer(t,n);up();toast(`Puedes desayunar desde las ${hm(m+FAST)}`)},
 first:()=>{const k=today(),n=score(k),y=peek(add(k,-1)).cenaFin;D(k).primera=nowMin();up();toast('Apuntado')},
 undod:()=>{D(today()).cenaFin=null;up()},undof:()=>{D(today()).primera=null;up()},
 bedset:()=>timeSheet('Tu hora de dormir','¿A qué hora te acuestas ahora, de verdad? Sin juzgarte.','bh','23:30','bedsets','Guardar'),
 bedsets:()=>{const v=$('#bh').value;if(!v)return toast('Pon una hora');let m=late(v);if(m<1080)return toast('Pon una hora entre las 18:00 y las 4:00');S.profile.bedGoal=Math.max(1290,m-15);$('#dlg').close();up();toast(`Tu primera meta: las ${hm(S.profile.bedGoal)}`)},
 bedgoal:()=>timeSheet('Tu meta para dormir','Adelántala poco a poco, de 15 en 15 minutos.','bg',hi(S.profile.bedGoal??1380),'bedgoals','Guardar meta'),
 bedgoals:()=>{const v=$('#bg').value,m=v?late(v):0;if(m<1200)return toast('Pon una hora entre las 20:00 y las 4:00');S.profile.bedGoal=m;$('#dlg').close();up()},
 bed:()=>{const k=today(),m=nowMin();if(m<1200)return timeSheet('¿Ya te vas a dormir?','Es pronto. Confirma la hora si es así.','bx',hi(m),'bedx','Guardar hora');setBed(k,m);up();night();if(maybeEarlier())$('#dlg').insertAdjacentHTML('beforeend',`<div class="note" style="--k:var(--verde)"><p><b>Lo estás consiguiendo.</b> ¿Adelantamos tu meta 15 minutos?</p><p style="margin-top:10px">${btn('earlier','Sí, adelantar')}</p></div>`)},
 bedx:()=>{const v=$('#bx').value;if(!v)return;setBed(today(),late(v));$('#dlg').close();up()},
 earlier:()=>{S.profile.bedGoal=Math.max(1320,S.profile.bedGoal-15);$('#dlg').close();up();toast(`Nueva meta: las ${hm(S.profile.bedGoal)}`)},
 undob:()=>{D(today()).bed=null;up()},
 bedy:()=>timeSheet('¿A qué hora te acostaste anoche?','Más o menos, no hace falta que sea exacta.','by',hi(S.profile.bedGoal??1380),'bedys','Guardar hora'),
 bedys:()=>{const v=$('#by').value;if(!v)return;const m=late(v);if(m<1080)return toast('Pon una hora entre las 18:00 y las 4:00');const y=add(today(),-1);setBed(y,m);$('#dlg').close();up();toast(bedOk(D(y))?'Conseguido. Un pétalo más para ayer.':'Apuntado. Esta noche, un poquito antes.')},
 week:()=>{const t=today();for(let i=0;i<7;i++){const k=add(t,i),d=D(k);for(const m of['com','cen','des','sna']){if(!i&&d.done[m])continue;if(m==='com'&&wk(k).batch&&wk(add(k,-1)).batch){d.meals.com=null;continue}if(m==='des'&&wk(k).batch)continue;swap(k,m)}for(const m in d.meals)if(!d.meals[m])delete d.meals[m];fill(k)}up();scrollTo(0,0);toast('Menús nuevos')},
 cal:v=>{const[y,m]=cal.split('-').map(Number);cal=iso(new Date(y,m-1+ +v,1,12)).slice(0,7);render()},
 weight:()=>sheet(`<h1>Anotar peso</h1><label>Peso en kg<input id="kg" type="number" inputmode="decimal" step="0.1" min="35" max="250"></label><div style="margin-top:18px">${btn('savekg','Guardar peso','p w')}</div>`),
 savekg:()=>{const v=+$('#kg').value;if(!(v>=35&&v<=250))return toast('Escribe un peso entre 35 y 250 kg');S.weights=S.weights.filter(x=>x.d!==today()).concat({d:today(),kg:v});S.profile.weight=v;$('#dlg').close();up()},
 wd:(v,e)=>{const w=S.profile.week[e.dataset.k];if(v==='pool')w.train=w.train==='piscina'?'':'piscina';else w[v]=!w[v];if(v==='batch')for(const[k,d]of Object.entries(S.days))if(k>today()){delete d.meals.com;delete d.meals.des}up()},
 addq:()=>{const v=$('#nq').value.trim();if(!v)return toast('Escribe la frase');S.quotes.push(v);up();toast('Frase añadida')},delq:v=>{S.quotes.splice(+v,1);up()},
 export:()=>{S.lastExport=today();save();const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=`mi-dia-copia-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(u),9e3);render();toast('Copia guardada en Descargas. Súbela a Drive.')},
 import:()=>$('#file').click(),
 start:()=>{const p=S.profile;if(!p.age||!p.height||!p.weight)return toast('Falta tu edad, tu altura o tu peso');S.onboarded=true;tab='inicio';navigator.storage?.persist?.();up();scrollTo(0,0)}
};
function cheer(k,b){if(score(k)>b)toast('Apuntado. Dos pétalos más.')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b?.dataset.a!=='more')closeMore();if(b)A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('input',e=>{const k=e.target.dataset.n;if(k){if(e.target.value||S.days[k])D(k).note=e.target.value;save()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMore()});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c,v=t.value;if(t.id==='file'){if(t.files[0])imp(t.files[0]);t.value='';return}if(!c)return;const p=S.profile;
 if(c==='prof'){if(!t.checkValidity()||v===''){toast(`Escribe un valor entre ${t.min} y ${t.max}`);t.value=p[t.dataset.v]??'';return}p[t.dataset.v]=+v}
 if(c==='lastp'&&v){if(v>today())return toast('Esa fecha aún no ha llegado');const l=[...p.periods].sort().pop();if(l&&Math.abs(diff(v,l))<15)p.periods.splice(p.periods.indexOf(l),1);if(!p.periods.includes(v))p.periods.push(v)}
 save()});
document.addEventListener('visibilitychange',()=>{if(document.hidden||!S.onboarded)return;const nuevo=shown!==today();if(nuevo){shown=noteDay=today();cal=shown.slice(0,7);qn=0}if(!$('#dlg').open&&tab!=='datos'&&(nuevo||!busy()))render()});
// el contador del ayuno avanza solo
const busy=()=>{const f=$('#fin');return /INPUT|TEXTAREA/.test(document.activeElement?.tagName)||!!f&&f.value!==f.defaultValue};
setInterval(()=>{if(S.onboarded&&tab==='comida'&&!document.hidden&&!$('#dlg').open&&!busy())render()},60000);
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
render();
