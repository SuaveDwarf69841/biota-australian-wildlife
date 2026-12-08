const {chromium}=require('/opt/node-tools/node_modules/playwright');
const out=process.argv[2]||'/tmp/figs1';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1.5});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const f='file:///home/user/app/dist/index.html';
await p.goto(f);
const ids=await p.evaluate(()=>[...SPECIES.map(s=>'sp-'+s.id),...CONCEPTS.map(c=>'c-'+c.id)]);
let n=0;for(const h of ids){await p.goto(f+'#'+h);await p.waitForTimeout(300);
 const figs=await p.$$('figure');for(const [i,el] of figs.entries()){await el.screenshot({path:`${out}/${h}-${i}.png`});n++}
 const hero=await p.$('.hero');await hero.screenshot({path:`${out}/${h}-hero.png`});}
console.log(n,'figures; errors:',errs);await b.close()})();
