// Fetch one openly licensed photo per species from Wikimedia Commons.
// Runs on GitHub Actions (needs internet). Writes photos/<id>.jpg and photos/credits.json.
// Optional photos/overrides.json: {"species-id":"File:Exact name.jpg"} to pick a specific file.
const fs=require('fs'),path=require('path'),vm=require('vm'),{execSync}=require('child_process');
const UA='BiotaStudyApp/1.0 (educational offline field guide)';
const root=path.join(__dirname,'..'),out=path.join(root,'photos');
fs.mkdirSync(out,{recursive:true});
const ctx={SPECIES:[],CONCEPTS:[],window:{}};vm.createContext(ctx);
for(const f of fs.readdirSync(path.join(root,'src/data')).filter(f=>f.endsWith('.js')).sort())vm.runInContext(fs.readFileSync(path.join(root,'src/data',f),'utf8'),ctx);
const credits=fs.existsSync(path.join(out,'credits.json'))?JSON.parse(fs.readFileSync(path.join(out,'credits.json'))):{};
const over=fs.existsSync(path.join(out,'overrides.json'))?JSON.parse(fs.readFileSync(path.join(out,'overrides.json'))):{};
const force=process.argv.includes('--force');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function j(url){for(let i=0;i<4;i++){try{const r=await fetch(url,{headers:{'User-Agent':UA},signal:AbortSignal.timeout(20000)});if(r.ok)return await r.json();console.log('http',r.status,url.slice(0,90))}catch(e){}await sleep(1500*(i+1))}return null}
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const FREE=/^(cc[ -]?(by|zero|0)|public domain|pd|cc0)/i;
async function pageImage(title){
  const d=await j(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(title)}`);
  const p=d&&Object.values(d.query?.pages||{})[0];return p&&p.pageimage?'File:'+p.pageimage:null}
async function info(file){
  const d=await j(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=500&titles=${encodeURIComponent(file)}`);
  const p=d&&Object.values(d.query?.pages||{})[0];const ii=p&&p.imageinfo&&p.imageinfo[0];if(!ii)return null;
  const m=ii.extmetadata||{};const lic=strip(m.LicenseShortName?.value);
  if(!FREE.test(lic)||!/jpeg|png/.test(ii.mime))return null;
  return {file:file.replace(/^File:/,''),thumb:ii.thumburl,source:ii.descriptionurl,artist:strip(m.Artist?.value).slice(0,120)||'Unknown',license:lic,licenseUrl:m.LicenseUrl?.value||''}}
(async()=>{
  let n=0,miss=[];const t0=Date.now();
  for(const s of ctx.SPECIES){
    if(Date.now()-t0>25*60e3){console.log('time cap reached');break}
    console.log('..',s.id);
    const dest=path.join(out,s.id+'.jpg');
    if(!force&&credits[s.id]&&fs.existsSync(dest)&&!over[s.id])continue;
    let c=null;
    const cands=over[s.id]?[over[s.id]]:[];
    for(const t of [s.sci,s.name,s.name.replace(/\s*\(.*\)/,'')]){if(cands.length>=3)break;if(!t)continue;const f=await pageImage(t);if(f&&!cands.includes(f))cands.push(f);await sleep(300)}
    for(const f of cands){c=await info(f);await sleep(300);if(c)break}
    if(!c){miss.push(s.id);continue}
    let r=null;try{r=await fetch(c.thumb,{headers:{'User-Agent':UA},signal:AbortSignal.timeout(30000)})}catch(e){}
    if(!r||!r.ok){console.log('img fail',s.id,r&&r.status);miss.push(s.id);continue}
    const tmp=dest+'.src';fs.writeFileSync(tmp,Buffer.from(await r.arrayBuffer()));
    try{execSync(`convert "${tmp}" -auto-orient -strip -resize 560x420^ -gravity center -extent 560x420 -quality 70 "${dest}"`)}catch(e){fs.copyFileSync(tmp,dest)}
    fs.unlinkSync(tmp);delete c.thumb;credits[s.id]=c;n++;console.log('ok',s.id,c.file,c.license);fs.writeFileSync(path.join(out,'credits.json'),JSON.stringify(credits,null,1));await sleep(500)}
  fs.writeFileSync(path.join(out,'credits.json'),JSON.stringify(credits,null,1));
  console.log('fetched',n,'missing',miss.length,miss.join(' '));
})();
