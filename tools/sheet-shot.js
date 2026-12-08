const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});
await p.goto('file:///home/user/app/dist/index.html#c-monotremes');await p.waitForTimeout(300);await p.screenshot({path:'/tmp/mono.png'});
await p.goto('file:///home/user/app/dist/index.html#sp-funnel-web');await p.waitForTimeout(300);
const k=await p.$('.body .key');await k.scrollIntoViewIfNeeded();await k.click();await p.waitForTimeout(400);await p.screenshot({path:'/tmp/sheet.png'});await b.close()})();
