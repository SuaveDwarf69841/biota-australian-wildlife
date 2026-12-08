// Phone-size QA: layout overflow, scrollable menus, every button/flow, diagram label clipping/overlap.
// Usage: node tools/qa.js [path-to-index.html]
const {chromium}=require('/opt/node-tools/node_modules/playwright');
const file='file://'+(process.argv[2]||require('path').join(__dirname,'../dist/index.html'));
const issues=[];const add=(w,v,m)=>issues.push(`[${w}px] ${v}: ${m}`);

const layoutCheck=()=>{const out=[];const W=document.documentElement.clientWidth;
 if(document.documentElement.scrollWidth>W+1)out.push(`page scrolls sideways (${document.documentElement.scrollWidth} > ${W})`);
 const scrollers=el=>{for(let p=el.parentElement;p;p=p.parentElement){const o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll')return true}return false};
 for(const el of document.querySelectorAll('#app *:not(svg *):not(svg)')){
   const r=el.getBoundingClientRect();if(!r.width||scrollers(el))continue;
   if(r.right>W+1||r.left<-1)out.push(`off-screen: <${el.tagName.toLowerCase()} class="${el.className}"> "${(el.textContent||'').trim().slice(0,40)}" (${Math.round(r.left)}–${Math.round(r.right)})`);
   const cs=getComputedStyle(el);
   if(el.scrollWidth>el.clientWidth+1&&el.clientWidth>0&&cs.overflowX!=='auto'&&cs.overflowX!=='scroll'&&!['svg','figure'].includes(el.tagName.toLowerCase()))out.push(`text overflows box: <${el.tagName.toLowerCase()} class="${el.className}"> "${(el.textContent||'').trim().slice(0,40)}"`);
 }
 for(const m of document.querySelectorAll('.chips,.toc nav')){const cs=getComputedStyle(m);
   if(m.scrollWidth>m.clientWidth+1){if(!/auto|scroll/.test(cs.overflowX))out.push(`menu ${m.className||m.tagName} is wider than screen but cannot scroll`);
     else{const b=m.scrollLeft;m.scrollLeft=b+60;if(m.scrollLeft===b)out.push(`menu ${m.className||m.tagName} does not scroll`);m.scrollLeft=b}}}
 // svg labels: outside viewBox or overlapping each other
 document.querySelectorAll('figure svg, .hero svg').forEach((s,si)=>{const vb=s.viewBox.baseVal;if(!vb||!vb.width)return;
   const ts=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim());const bb=ts.map(t=>{const b=t.getBBox();const m=t.getCTM&&t.getCTM();
     // transform to svg user space via getCTM relative to svg
     const p=s.createSVGPoint();const sm=s.getScreenCTM().inverse();const tm=t.getScreenCTM();const pts=[[b.x,b.y],[b.x+b.width,b.y+b.height]].map(([x,y])=>{p.x=x;p.y=y;return p.matrixTransform(tm).matrixTransform(sm)});
     return {t:t.textContent.trim().slice(0,30),x1:Math.min(pts[0].x,pts[1].x),y1:Math.min(pts[0].y,pts[1].y),x2:Math.max(pts[0].x,pts[1].x),y2:Math.max(pts[0].y,pts[1].y),rot:/rotate/.test(t.getAttribute('transform')||'')}});
   const title=s.closest('figure')?.dataset.t||'hero map';
   bb.forEach(a=>{if(a.x1<vb.x-1||a.x2>vb.x+vb.width+1||a.y1<vb.y-1||a.y2>vb.y+vb.height+1)out.push(`diagram "${title}": label "${a.t}" is cut off at the edge`)});
   for(let i=0;i<bb.length;i++)for(let j=i+1;j<bb.length;j++){const a=bb[i],b=bb[j];const ox=Math.min(a.x2,b.x2)-Math.max(a.x1,b.x1),oy=Math.min(a.y2,b.y2)-Math.max(a.y1,b.y1);if(ox>2&&oy>3)out.push(`diagram "${title}": labels overlap "${a.t}" / "${b.t}"`)}
 });
 // dock must not hide the end of the page
 const d=document.querySelector('.dock');window.scrollTo(0,document.documentElement.scrollHeight);const last=[...document.querySelectorAll('#app .view > *')].pop();
 if(d&&last){const lr=last.getBoundingClientRect(),dr=d.getBoundingClientRect();if(lr.bottom>dr.top+2)out.push(`bottom nav covers the end of the page`)}
 window.scrollTo(0,0);return out};

(async()=>{const b=await chromium.launch();
for(const W of [360,390]){
 const p=await b.newPage({viewport:{width:W,height:760},deviceScaleFactor:1});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/fonts|ERR_/.test(m.text()))errs.push(m.text())});
 await p.goto(file);await p.waitForTimeout(300);
 const routes=await p.evaluate(()=>['home','concepts','review','glossary',...SPECIES.map(s=>'sp-'+s.id),...CONCEPTS.map(c=>'c-'+c.id)]);
 for(const r of routes){await p.goto(file+'#'+r);await p.waitForTimeout(150);
   for(const m of await p.evaluate(layoutCheck))add(W,r,m);
   if(r.startsWith('sp-')||r.startsWith('c-')){
     // toc links scroll to their section
     const n=await p.$$eval('[data-go]',a=>a.length);
     for(let i=0;i<n;i++){const id=await p.$$eval('[data-go]',(a,i)=>{a[i].click();return a[i].dataset.go},i);await p.waitForTimeout(1000);
       const top=await p.evaluate(id=>document.getElementById(id).getBoundingClientRect().top,id);
       const atEnd=await p.evaluate(()=>innerHeight+scrollY>=document.documentElement.scrollHeight-4);
       if(top>200&&!atEnd)add(W,r,`contents link "${id}" did not scroll to its section`)}
     // quiz: answer every question, expect a score
     const qs=await p.$$('#qz .q');for(const q of qs){const o=await q.$$('.opt');await o[0].click()}
     if(qs.length){const sc=await p.$eval('#sc',e=>!e.hidden&&e.textContent);if(!sc)add(W,r,'quiz score did not appear');
       const expl=await p.$$eval('#qz .expl',e=>e.length);if(expl!==qs.length)add(W,r,'some quiz explanations missing')}
     // every diagram opens and closes
     const figs=await p.$$('figure svg');for(let i=0;i<figs.length;i++){await p.$$eval('figure svg',(s,i)=>s[i].scrollIntoView(),i);await (await p.$$('figure svg'))[i].click();
       const z=await p.$('.zoom');if(!z){add(W,r,`diagram ${i+1} did not enlarge`);continue}
       const ok=await p.evaluate(()=>{const s=document.querySelector('.zs');return s.scrollWidth>=s.clientWidth});if(!ok)add(W,r,'zoom view not pannable');
       await p.click('#zx');if(await p.$('.zoom'))add(W,r,'zoom did not close')}
     // back link
     await p.click('.back');await p.waitForTimeout(100);const h=await p.evaluate(()=>location.hash);if(!/home|concepts/.test(h))add(W,r,'back link failed');
   }
 }
 // home: chips + search
 await p.goto(file+'#home');await p.waitForTimeout(150);
 const chips=await p.$$eval('.chip',c=>c.map(x=>x.dataset.g));
 for(const g of chips){await p.$$eval('.chip',(c,g)=>c.find(x=>x.dataset.g===g).click(),g);const n=await p.$$eval('#grid .sp-card',c=>c.length);if(!n)add(W,'home',`filter "${g}" shows nothing`);
   const pressed=await p.$$eval('.chip[aria-pressed=true]',c=>c.map(x=>x.dataset.g));if(pressed.length!==1||pressed[0]!==g)add(W,'home',`filter "${g}" highlight wrong`)}
 await p.$$eval('.chip',c=>c[0].click());await p.fill('#q','venom');if(!(await p.$$('#grid .sp-card')).length)add(W,'home','search "venom" found nothing');
 await p.fill('#q','zzzz');if(!(await p.$eval('#grid',g=>/No matches/.test(g.textContent))))add(W,'home','empty search message missing');await p.fill('#q','');
 const card=await p.$('#grid .sp-card');await card.click();await p.waitForTimeout(100);if(!/#sp-/.test(await p.evaluate(()=>location.hash)))add(W,'home','species card did not open');
 // dock
 for(const n of ['home','concepts','review','glossary']){await p.click(`.dock a[data-n=${n}]`);await p.waitForTimeout(100);if(await p.evaluate(()=>location.hash)!=='#'+n)add(W,'dock',`${n} link failed`);
   if(!(await p.$(`.dock a[data-n=${n}].on`)))add(W,'dock',`${n} not highlighted`)}
 // concepts cards
 await p.goto(file+'#concepts');await (await p.$('.sp-card')).click();await p.waitForTimeout(100);if(!/#c-/.test(await p.evaluate(()=>location.hash)))add(W,'concepts','card did not open');
 // review
 await p.goto(file+'#review');await p.click('#mq');let qs=await p.$$('#mz .q');if(qs.length!==10)add(W,'review',`mixed quiz has ${qs.length} questions`);
 for(const q of qs)await (await q.$$('.opt'))[1].click();if(!(await p.$('#again')))add(W,'review','"New set" button missing');else{await p.click('#again');if((await p.$$('#mz .q')).length!==10)add(W,'review','"New set" failed')}
 for(const m of await p.evaluate(layoutCheck))add(W,'review (quiz open)',m);
 await p.click('#fc');const t1=await p.textContent('#fl');await p.click('#fl');const t2=await p.textContent('#fl');if(t1===t2)add(W,'review','flashcard did not flip');
 await p.click('#nx');const t3=await p.textContent('#fl');if(t3===t2)add(W,'review','flashcard Next failed');await p.click('#pv');
 for(const m of await p.evaluate(layoutCheck))add(W,'review (flashcards)',m);
 // glossary
 await p.goto(file+'#glossary');const all=await p.$$eval('#gl > div',d=>d.length);await p.fill('#gq','venom');const f=await p.$$eval('#gl > div',d=>d.length);if(!(f>0&&f<all))add(W,'glossary','filter failed');
 // quiz score persists
 const saved=await p.evaluate(()=>JSON.parse(localStorage.getItem('biota.v1')||'{}'));if(!saved.best||!Object.keys(saved.best).length)add(W,'storage','quiz scores not saved');
 errs.forEach(e=>add(W,'console',e));await p.close();
}
await b.close();
const uniq=[...new Set(issues)];console.log(uniq.length?uniq.join('\n'):'ALL CHECKS PASSED');console.log(`\n${uniq.length} issue(s)`);
})();
