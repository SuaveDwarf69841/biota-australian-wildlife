{
const $=s=>document.querySelector(s);
const app=$('#app');
const KEY='biota.v1';
let st={read:{},best:{},seen:{}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)st=Object.assign(st,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SP=window.SPECIES,CO=window.CONCEPTS;
const byId=id=>SP.find(s=>s.id===id)||CO.find(s=>s.id===id);
const A=window.AUS;
const proj=([x,y])=>[((x-A.lon0)*A.k*A.sx).toFixed(1),((A.lat0-y)*A.sx).toFixed(1)];
let mapN=0;
function rangeMap(sp,mini){
  const id='m'+(++mapN);
  const polys=(sp.range||[]).map(p=>'M'+p.map(c=>proj(c).join(',')).join('L')+'Z').join('');
  const pts=(sp.points||[]).map(([x,y,l])=>{const [a,b]=proj([x,y]);return `<circle cx="${a}" cy="${b}" r="4" fill="var(--oc)"/>`+(mini?'':(+a>A.W*0.6?`<text x="${+a-7}" y="${+b+4}" class="s" text-anchor="end">${esc(l||'')}</text>`:`<text x="${+a+7}" y="${+b+4}" class="s">${esc(l||'')}</text>`))}).join('');
  return `<svg viewBox="0 0 ${A.W} ${A.H}" role="img" aria-label="Approximate range of ${esc(sp.name)}"><defs><clipPath id="${id}"><path d="${A.d}"/></clipPath>
  <filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${mini?4:6}"/></filter><radialGradient id="${id}g"><stop offset="0" stop-color="var(--ac)" stop-opacity=".9"/><stop offset="1" stop-color="var(--ac)" stop-opacity=".35"/></radialGradient></defs>
  <path class="land" d="${A.d}"/><g clip-path="url(#${id})"><path d="${polys}" fill="url(#${id}g)" opacity=".8" filter="url(#${id}f)"/></g><path d="${A.d}" fill="none" stroke="var(--ac)" stroke-width=".7" opacity=".5"/>${pts}
  ${mini?'':`<text x="8" y="16" class="s">Approximate distribution (simplified)</text>`}</svg>`;
}
const statusPill=s=>{if(!s)return'';const c=/Endangered|Vulnerable|Critically/.test(s)?'bad':/Near/.test(s)?'oc':'ac';return `<span class="pill ${c}">${esc(s)}</span>`};
function setNav(n){document.querySelectorAll('.dock a').forEach(a=>a.classList.toggle('on',a.dataset.n===n))}
const groups=()=>['All',...new Set(SP.map(s=>s.group))];
let filt='All',q='';

function home(){
  setNav('home');
  const total=SP.length,read=SP.filter(s=>st.read[s.id]).length;
  const quizzes=Object.keys(st.best).length;
  app.innerHTML=`<div class="view">
  <header class="top"><a class="logo" href="#home">${logo()}Biota</a><span class="sp"></span><span class="pill ac">${total} species</span></header>
  <section class="hero"><div><h1>Meet Australia's wildest survivors</h1>
  <p>Spiders that throw nets, birds that incubate eggs in compost mounds, goannas that dig 3 m nests. Discover the clever tricks Australian animals and plants use to survive, with diagrams, photos, quick quizzes and the real science behind every fact.</p>
  <div class="stats"><div class="stat"><b>${read}/${total}</b><span>lessons studied</span></div><div class="stat"><b>${quizzes}</b><span>quizzes attempted</span></div><div class="stat"><b>${CO.length}</b><span>foundation concepts</span></div></div>
  <div class="row2"><a class="btn solid" href="#concepts">Start with the foundations</a><a class="btn" href="#review">Mixed review</a></div></div>
  <div class="fig card" style="padding:10px">${heroMap()}</div></section>
  <div class="search"><input id="q" type="search" placeholder="Search species, adaptations, terms" value="${esc(q)}" aria-label="Search"></div>
  <div class="chips" role="group" aria-label="Filter by group">${groups().map(g=>`<button class="chip" aria-pressed="${g===filt}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
  <div class="sec-title"><h2>Species library</h2><span class="pill" id="cnt"></span></div>
  <div class="grid" id="grid"></div></div>`;
  const draw=()=>{const t=q.toLowerCase();const list=SP.filter(s=>(filt==='All'||s.group===filt)&&(!t||JSON.stringify([s.name,s.sci,s.group,s.summary,s.adaptations,s.terms]).toLowerCase().includes(t)));
    $('#cnt').textContent=list.length+' shown';
    $('#grid').innerHTML=list.map(s=>`<a class="card sp-card" href="#sp-${s.id}">${st.read[s.id]?'<span class="done-dot" title="Studied"></span>':''}<div class="mini">${photoThumb(s)||rangeMap(s,1)}</div><h3>${esc(s.name)}</h3><i>${esc(s.sci)}</i><p style="font-size:14px;color:#b9cfcc;margin:0">${esc(s.tagline)}</p><div class="row"><span class="pill">${esc(s.group)}</span>${statusPill(s.iucn)}${st.best[s.id]!=null?`<span class="pill ac">Quiz ${st.best[s.id]}%</span>`:''}</div></a>`).join('')||'<p style="color:var(--mute)">No matches. Try another word.</p>'};
  draw();
  $('#q').addEventListener('input',e=>{q=e.target.value;draw()});
  document.querySelectorAll('.chip').forEach(b=>b.addEventListener('click',()=>{filt=b.dataset.g;document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));draw()}));
}
function photoOf(s){return (window.PHOTOS||{})[s.id]}
function photoThumb(s){const p=photoOf(s);return p?`<img src="${p.src}" alt="${esc(s.name)}" loading="lazy">`:''}
function photoFig(s){const p=photoOf(s);if(!p)return '';return `<figure class="photo card"><img src="${p.src}" alt="Photo of ${esc(s.name)}"><figcaption>Photo: ${esc(p.a)} · <a href="${esc(p.u||p.s)}" target="_blank" rel="noopener">${esc(p.l)}</a> · <a href="${esc(p.s)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`}
function heroMap(){
  const id='hm';const pts=SP.map(s=>{const c=s.range&&s.range[0];if(!c)return'';const xs=c.map(p=>p[0]),ys=c.map(p=>p[1]);const [a,b]=proj([(Math.min(...xs)+Math.max(...xs))/2,(Math.min(...ys)+Math.max(...ys))/2]);return `<a href="#sp-${s.id}"><circle cx="${a}" cy="${b}" r="5" fill="var(--oc)"><title>${esc(s.name)}</title></circle><circle cx="${a}" cy="${b}" r="11" fill="none" stroke="var(--oc)" opacity=".4"/></a>`}).join('');
  return `<svg viewBox="0 0 ${A.W} ${A.H}" role="img" aria-label="Map of Australia with species in this app"><defs><clipPath id="${id}"><path d="${A.d}"/></clipPath><pattern id="hp" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".9" fill="var(--ac)" opacity=".55"/></pattern></defs>
  <path class="land" d="${A.d}"/><rect width="100%" height="100%" fill="url(#hp)" clip-path="url(#${id})"/><path d="${A.d}" fill="none" stroke="var(--ac)" stroke-width="1.2" opacity=".8"/>${pts}</svg>`;
}
function logo(){return `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="14" stroke="#3ef0c8" stroke-width="1.6"/><path d="M9 21c3-8 11-12 15-11-2 4-6 11-15 11z" fill="rgba(62,240,200,.25)" stroke="#3ef0c8" stroke-width="1.4"/><path d="M9 21l9-8" stroke="#ffa24a" stroke-width="1.4"/></svg>`}

function figHTML(f){return `<figure data-t="${esc(f.title)}">${f.svg}<figcaption><b>${esc(f.title)}.</b> ${f.cap} <span class="hint">Tap the diagram to enlarge.</span></figcaption></figure>`}
function zoom(fig){const z=document.createElement('div');z.className='zoom';z.setAttribute('role','dialog');z.innerHTML=`<div class="zb"><b>${esc(fig.dataset.t)}<br><span class="hint" style="font-family:Inter;font-weight:400">Swipe sideways to pan, or turn your phone</span></b><button class="btn" id="zx">Close</button></div><div class="zs">${fig.querySelector('svg').outerHTML}</div>`;document.body.appendChild(z);const close=()=>{z.remove();document.removeEventListener('keydown',k)};const k=e=>{if(e.key==='Escape')close()};document.addEventListener('keydown',k);z.querySelector('#zx').onclick=close;z.querySelector('#zx').focus()}
app.addEventListener('click',e=>{const sv=e.target.closest('figure svg');if(sv)zoom(sv.closest('figure'))});
function lesson(sp,isConcept){
  setNav(isConcept?'concepts':'home');
  const figs={};(sp.diagrams||[]).forEach(f=>figs[f.id]=f);
  const toc=[];
  const secs=sp.sections.map((s,i)=>{const sid='s'+i;toc.push([sid,s.h]);
    let h=`<section id="${sid}"><h2>${esc(s.h)}</h2>${s.html}`;
    (s.figs||[]).forEach(fid=>{if(figs[fid])h+=figHTML(figs[fid])});
    if(s.adapt&&sp.adaptations)h+=`<div class="adapt">${sp.adaptations.map(a=>`<div class="card"><span class="tag t-${a.type}">${a.type}</span><h4>${esc(a.title)}</h4><p>${a.text}</p></div>`).join('')}</div>`;
    return h+'</section>'}).join('');
  if(sp.terms){toc.push(['terms','Key terms'])}
  if(sp.quiz){toc.push(['quiz','Self-test'])}
  if(sp.refs){toc.push(['refs','Sources'])}
  app.innerHTML=`<div class="view">
  <a class="back" href="#${isConcept?'concepts':'home'}">← ${isConcept?'Concepts':'Species library'}</a>
  ${isConcept?'':photoFig(sp)}
  <section class="hero" style="margin-top:6px"><div>
   <div class="row2" style="margin:0 0 10px">${isConcept?'<span class="pill ac">Foundation concept</span>':`<span class="pill">${esc(sp.group)}</span><span class="pill">${esc(sp.family)}</span>`}</div>
   <h1>${esc(sp.name)}</h1>${sp.sci?`<p style="margin-top:-6px"><i>${esc(sp.sci)}</i></p>`:''}
   <p>${sp.summary}</p>
   ${sp.stats?`<div class="stats">${sp.stats.map(([k,v])=>`<div class="stat"><b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('')}</div>`:''}
   ${isConcept?'':`<div class="row2" style="margin:0"><span style="color:var(--mute);font-size:14px">IUCN</span>${statusPill(sp.iucn)}<span style="color:var(--mute);font-size:14px">EPBC Act</span>${statusPill(sp.epbc||'Not listed')}</div>`}
  </div><div class="fig card" style="padding:10px">${isConcept?(sp.heroSvg||''):rangeMap(sp)}</div></section>
  <div class="lesson"><div class="body">${secs}
   ${sp.terms?`<section id="terms"><h2>Key terms</h2><dl class="terms">${sp.terms.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></section>`:''}
   ${sp.quiz?`<section id="quiz"><h2>Self-test</h2><p style="color:var(--mute)">Answer each question, then read the explanation. Your best score is saved on this device.</p><div class="quiz" id="qz"></div></section>`:''}
   ${sp.refs?`<section id="refs"><h2>Sources</h2><ol class="refs">${sp.refs.map(r=>`<li>${r}</li>`).join('')}</ol></section>`:''}
  </div><aside class="card toc"><b style="font-family:Sora">In this lesson</b><div class="bar"><i id="pbar" style="width:0"></i></div><nav>${toc.map(([i,h])=>`<a href="javascript:void 0" data-go="${i}">${esc(h)}</a>`).join('')}</nav></aside></div></div>`;
  document.querySelectorAll('[data-go]').forEach(a=>a.addEventListener('click',()=>document.getElementById(a.dataset.go).scrollIntoView({behavior:'smooth'})));
  document.querySelectorAll('.body .key').forEach(k=>{k.setAttribute('role','button');k.tabIndex=0;k.title='Tap for definition'});
  if(sp.quiz)runQuiz($('#qz'),sp.quiz,sp.id);
  st.read[sp.id]=1;save();
}
function runQuiz(el,qs,id,onDone){
  let right=0,ans=0;
  qs=qs.map(q=>{const ord=shuffle(q.o.map((_,j)=>j));return Object.assign({},q,{o:ord.map(j=>q.o[j]),a:ord.indexOf(q.a)})});
  el.innerHTML=qs.map((q,i)=>`<div class="card q" data-i="${i}"><p>${i+1}. ${q.q}</p>${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${o}</button>`).join('')}<div class="ex"></div></div>`).join('')+`<div class="card score" id="sc" hidden></div>`;
  el.querySelectorAll('.q').forEach(box=>{const q=qs[+box.dataset.i];box.querySelectorAll('.opt').forEach(b=>b.addEventListener('click',()=>{
    if(box.dataset.done)return;box.dataset.done=1;ans++;const j=+b.dataset.j;
    if(j===q.a){right++;b.classList.add('ok')}else{b.classList.add('no');box.querySelectorAll('.opt')[q.a].classList.add('ok')}
    box.querySelector('.ex').innerHTML=`<div class="expl">${q.e}</div>`;
    if(ans===qs.length){const pct=Math.round(100*right/qs.length);const sc=el.querySelector('#sc');sc.hidden=false;
      sc.innerHTML=`<b style="font-family:Sora;font-size:22px;color:var(--ac)">${right}/${qs.length}</b><span>${pct>=80?'Strong result.':pct>=50?'Good start. Re-read the sections behind the misses.':'Worth another read-through before retrying.'}</span>`;
      if(id){st.best[id]=Math.max(st.best[id]||0,pct);save()}if(onDone)onDone(pct)}
  }))});
}
function concepts(){
  setNav('concepts');
  app.innerHTML=`<div class="view"><header class="top"><a class="logo" href="#home">${logo()}Biota</a></header>
  <h1>Foundation concepts</h1><p style="color:var(--mute);max-width:60ch">Cross-cutting principles that the species lessons build on. Study these first, then watch for them in each animal.</p>
  <div class="grid" style="margin-top:18px">${CO.map(c=>`<a class="card sp-card" href="#c-${c.id}">${st.read[c.id]?'<span class="done-dot"></span>':''}<div class="mini">${c.heroSvg||''}</div><h3>${esc(c.name)}</h3><p style="font-size:14px;color:#b9cfcc;margin:0">${esc(c.tagline)}</p></a>`).join('')}</div></div>`;
}
function allTerms(){const m=new Map();const seen=new Set();[...CO,...SP].forEach(s=>(s.terms||[]).forEach(([t,d])=>{if(!m.has(t)){m.set(t,{d,src:s});seen.add(norm(t))}}));(window.EXTRA_TERMS||[]).forEach(([t,d])=>{if(!m.has(t)&&!seen.has(norm(t)))m.set(t,{d,src:null})});return [...m.entries()].sort((a,b)=>norm(a[0]).localeCompare(norm(b[0])))}
function glossary(){
  setNav('glossary');const T=allTerms();
  app.innerHTML=`<div class="view"><header class="top"><a class="logo" href="#home">${logo()}Biota</a><span class="sp"></span><span class="pill ac">${T.length} terms</span></header>
  <h1>Glossary</h1><div class="search"><input id="gq" type="search" placeholder="Filter terms" aria-label="Filter terms"></div><dl class="terms gl" id="gl"></dl></div>`;
  const draw=t=>{t=(t||'').toLowerCase();$('#gl').innerHTML=T.filter(([k,v])=>!t||(k+v.d).toLowerCase().includes(t)).map(([k,v])=>`<div><dt>${k}</dt><dd>${v.d} ${v.src?`<a href="#${SP.includes(v.src)?'sp-':'c-'}${v.src.id}" style="font-size:13px">${esc(v.src.name)}</a>`:''}</dd></div>`).join('')};
  draw();$('#gq').addEventListener('input',e=>draw(e.target.value));
}
const norm=t=>String(t).replace(/<[^>]+>/g,'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const stem=t=>t.replace(/(ies)$/,'y').replace(/(ses|xes)$/,s=>s.slice(0,-2)).replace(/([^s])s$/,'$1');
let TIDX=null;
function termIndex(){if(TIDX)return TIDX;TIDX=new Map();const put=(k,v)=>{k=norm(k);if(!k)return;if(!TIDX.has(k))TIDX.set(k,v);const st=stem(k);if(!TIDX.has(st))TIDX.set(st,v)};
  const src=[...CO,...SP].flatMap(x=>(x.terms||[]).map(([t,d])=>({t,d,src:x})));(window.EXTRA_TERMS||[]).forEach(([t,d,al])=>{src.push({t,d,src:null});(al||[]).forEach(a=>src.push({t,d,src:null,alias:a}))});
  for(const e of src){const k=e.alias||e.t;put(k,e);const m=norm(k).match(/^(.*?)\s*\((.*?)\)\s*$/);if(m){put(m[1],e);put(m[2],e)}}return TIDX}
function lookup(text){const I=termIndex();const k=norm(text);return I.get(k)||I.get(stem(k))||I.get(k.replace(/^(the|a|an) /,''))||null}
function sheet(e,label){document.querySelector('.sheet')?.remove();const d=document.createElement('div');d.className='sheet';d.setAttribute('role','dialog');d.setAttribute('aria-label','Definition');
  d.innerHTML=`<div class="sheet-bg"></div><div class="sheet-card card"><div class="sheet-h"><b>${e?e.t:esc(label)}</b><button class="btn" id="shx">Close</button></div><p>${e?e.d:'No definition yet.'}</p>${e&&e.src?`<a href="#${SP.includes(e.src)?'sp-':'c-'}${e.src.id}" class="hint">From the lesson: ${esc(e.src.name)}</a>`:''}</div>`;
  document.body.appendChild(d);const close=()=>d.remove();d.querySelector('#shx').onclick=close;d.querySelector('.sheet-bg').onclick=close;d.querySelector('a')?.addEventListener('click',close);d.querySelector('#shx').focus()}
app.addEventListener('click',e=>{const k=e.target.closest('.key');if(k){e.preventDefault();sheet(lookup(k.textContent),k.textContent)}});
app.addEventListener('keydown',e=>{const k=e.target.closest&&e.target.closest('.key');if(k&&(e.key==='Enter'||e.key===' ')){e.preventDefault();sheet(lookup(k.textContent),k.textContent)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.sheet')?.remove()});
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function review(){
  setNav('review');
  app.innerHTML=`<div class="view"><header class="top"><a class="logo" href="#home">${logo()}Biota</a></header>
  <h1>Review</h1><p style="color:var(--mute);max-width:60ch">Mixed practice across every lesson. Retrieval practice and spacing are the two most reliable ways to make this stick.</p>
  <div class="row2"><button class="btn solid" id="mq">10-question mixed quiz</button><button class="btn" id="fc">Flashcards</button></div><div id="rv"></div></div>`;
  $('#mq').onclick=()=>{const pool=shuffle([...SP,...CO].flatMap(s=>(s.quiz||[]).map(q=>Object.assign({},q,{q:`<span class="pill" style="margin-right:6px;white-space:normal;max-width:100%">${esc(s.name)}</span>`+q.q})))).slice(0,10);
    $('#rv').innerHTML='<div class="quiz" id="mz" style="margin-top:14px"></div>';runQuiz($('#mz'),pool,null,()=>{$('#sc').insertAdjacentHTML('beforeend','<button class="btn" style="margin-left:auto" id="again">New set</button>');$('#again').onclick=()=>$('#mq').click()})};
  $('#fc').onclick=()=>{const T=shuffle(allTerms());let i=0,flip=false;
    const draw=()=>{const [t,v]=T[i];$('#rv').innerHTML=`<div class="card flash" id="fl" role="button" tabindex="0" aria-label="Flip card">${flip?`<div class="d">${v.d}</div><small>${v.src?esc(v.src.name):'Glossary'}</small>`:`<div class="t">${t}</div><small>Tap to reveal the definition</small>`}</div>
      <div class="row2"><button class="btn" id="pv">Previous</button><span class="pill" style="align-self:center">${i+1} / ${T.length}</span><button class="btn solid" id="nx">Next</button></div>`;
      $('#fl').onclick=()=>{flip=!flip;draw()};$('#fl').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip=!flip;draw()}};
      $('#pv').onclick=()=>{i=(i-1+T.length)%T.length;flip=false;draw()};$('#nx').onclick=()=>{i=(i+1)%T.length;flip=false;draw()}};draw()};
}
function route(){
  const h=location.hash.slice(1)||'home';
  if(h.startsWith('sp-')&&byId(h.slice(3)))lesson(byId(h.slice(3)),false);
  else if(h.startsWith('c-')&&byId(h.slice(2)))lesson(byId(h.slice(2)),true);
  else if(h==='concepts')concepts();else if(h==='review')review();else if(h==='glossary')glossary();else home();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
window.addEventListener('scroll',()=>{const b=$('#pbar');if(!b)return;const d=document.documentElement;b.style.width=Math.min(100,100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%'},{passive:true});
route();
}
