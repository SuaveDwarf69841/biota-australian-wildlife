const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const f='file:///home/user/app/dist/index.html';await p.goto(f);
const routes=await p.evaluate(()=>[...SPECIES.map(s=>'sp-'+s.id),...CONCEPTS.map(c=>'c-'+c.id)]);const miss=new Map();
for(const r of routes){await p.goto(f+'#'+r);await p.waitForTimeout(80);
 const m=await p.$$eval('.body .key',ks=>ks.map(k=>k.textContent));
 for(const t of m){k=t.trim();const ok=await p.evaluate(t=>{document.querySelectorAll('.sheet').forEach(x=>x.remove());const k=[...document.querySelectorAll('.body .key')].find(x=>x.textContent===t);k.click();const s=document.querySelector('.sheet p');const r=s&&s.textContent!=='No definition yet.';document.querySelector('.sheet')?.remove();return r},t);if(!ok)miss.set(k,r)}}
console.log(JSON.stringify([...miss.entries()]));await b.close()})();
