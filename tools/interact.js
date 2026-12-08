const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
const f='file:///home/user/app/dist/index.html';
await p.goto(f+'#sp-platypus');await p.waitForTimeout(300);
const qs=await p.$$('#qz .q');for(const q of qs){await (await q.$('.opt')).click()}
console.log('score:',await p.textContent('#sc'));
await p.click('figure svg');await p.waitForTimeout(200);await p.screenshot({path:'/tmp/i-zoom.png'});
await p.click('#zx');
await p.goto(f+'#review');await p.click('#mq');await p.waitForTimeout(200);console.log('mixed qs:',(await p.$$('#mz .q')).length);
await p.click('#fc');await p.click('#fl');console.log('flash:',(await p.textContent('#fl')).slice(0,60));
await p.goto(f+'#home');await p.waitForTimeout(200);await p.evaluate(()=>window.scrollTo(0,1150));await p.waitForTimeout(200);await p.screenshot({path:'/tmp/i-home2.png'});
await p.fill('#q','salt');await p.waitForTimeout(100);console.log('search salt:',await p.textContent('#cnt'));
console.log('errors',errs);await b.close()})();
