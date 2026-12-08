const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const f='file:///home/user/app/dist/index.html';
for(const h of process.argv.slice(2)){await p.goto(f+'#'+h);await p.waitForTimeout(600);await p.screenshot({path:`/tmp/shot-${h}.png`,fullPage:process.env.FULL==='1'});}
console.log('errors:',errs.filter(e=>!/fonts/.test(e)));await b.close()})();
