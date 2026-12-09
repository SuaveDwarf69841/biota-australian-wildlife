// Fetch one openly licensed photo per species from Wikimedia Commons.
// Runs on GitHub Actions (needs internet). Writes photos/<id>.jpg and photos/credits.json.
// Optional photos/overrides.json: {"species-id":"File:Exact name.jpg"} or {"species-id":"Wikipedia article title"}.
// API lookups are batched (50 titles per request) to stay well under Wikimedia rate limits.
const fs=require('fs'),path=require('path'),vm=require('vm'),{execSync}=require('child_process');
const UA='BiotaStudyApp/1.1 (educational offline field guide)';
const root=path.join(__dirname,'..'),out=path.join(root,'photos');
fs.mkdirSync(out,{recursive:true});
const ctx={SPECIES:[],CONCEPTS:[],window:{}};vm.createContext(ctx);
for(const f of fs.readdirSync(path.join(root,'src/data')).filter(f=>f.endsWith('.js')).sort())vm.runInContext(fs.readFileSync(path.join(root,'src/data',f),'utf8'),ctx);
const cfile=path.join(out,'credits.json');
const credits=fs.existsSync(cfile)?JSON.parse(fs.readFileSync(cfile)):{};
const over=fs.existsSync(path.join(out,'overrides.json'))?JSON.parse(fs.readFileSync(path.join(out,'overrides.json'))):{};
const force=process.argv.includes('--force');
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function get(url,asJson=true){
  for(let i=0;i<6;i++){
    try{const r=await fetch(url,{headers:{'User-Agent':UA},signal:AbortSignal.timeout(30000)});
      if(r.ok)return asJson?await r.json():Buffer.from(await r.arrayBuffer());
      const ra=+r.headers.get('retry-after')||0;console.log('http',r.status,'wait',Math.max(ra,5*(i+1)),'s');await sleep(1000*Math.max(ra,5*(i+1)));continue}
    catch(e){console.log('err',e.name)}
    await sleep(3000*(i+1))}
  return null}
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
const FREE=/^(cc[ -]?(by|zero|0)|public domain|pd|cc0)/i;
const chunk=(a,n)=>{const r=[];for(let i=0;i<a.length;i+=n)r.push(a.slice(i,i+n));return r};
// titles -> {title: File:...}
async function pageImages(titles){
  const res={};
  for(const c of chunk([...new Set(titles)],40)){
    const d=await get(`https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages&piprop=name&titles=${encodeURIComponent(c.join('|'))}`);
    if(!d||!d.query)continue;const map={};c.forEach(t=>map[t]=t);
    (d.query.normalized||[]).forEach(n=>{for(const k in map)if(map[k]===n.from)map[k]=n.to});
    (d.query.redirects||[]).forEach(n=>{for(const k in map)if(map[k]===n.from)map[k]=n.to});
    const byTitle={};Object.values(d.query.pages||{}).forEach(p=>{if(p.pageimage)byTitle[p.title]='File:'+p.pageimage});
    for(const t of c)if(byTitle[map[t]])res[t]=byTitle[map[t]];
    await sleep(2000)}
  return res}
// files -> {File:...: info}
async function infos(files){
  const res={};
  for(const c of chunk([...new Set(files)],40)){
    const d=await get(`https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime&iiurlwidth=500&titles=${encodeURIComponent(c.join('|'))}`);
    if(!d||!d.query)continue;const map={};c.forEach(t=>map[t]=t);
    (d.query.normalized||[]).forEach(n=>{for(const k in map)if(map[k]===n.from)map[k]=n.to});
    const byTitle={};Object.values(d.query.pages||{}).forEach(p=>{byTitle[p.title]=p});
    for(const f of c){const p=byTitle[map[f]];const ii=p&&p.imageinfo&&p.imageinfo[0];if(!ii)continue;
      const m=ii.extmetadata||{};const lic=strip(m.LicenseShortName?.value);
      if(/true/i.test(m.NonFree?.value||'')||!/jpeg|png/.test(ii.mime))continue; // Commons hosts only freely licensed files
      res[f]={file:f.replace(/^File:/,''),thumb:ii.thumburl,source:ii.descriptionurl,artist:strip(m.Artist?.value).slice(0,120)||'Unknown',license:lic,licenseUrl:m.LicenseUrl?.value||''}}
    await sleep(2000)}
  return res}
(async()=>{
  const todo=ctx.SPECIES.filter(s=>force||(over[s.id]&&credits[s.id]?.override!==over[s.id])||!credits[s.id]||!fs.existsSync(path.join(out,s.id+'.jpg')));
  console.log('species needing photos:',todo.length);
  const cands={};todo.forEach(s=>cands[s.id]=[]);
  const ovT=await pageImages(Object.values(over).filter(v=>!/^File:/.test(v)));
  todo.forEach(s=>{const v=over[s.id];if(!v)return;const f=/^File:/.test(v)?v:ovT[v];if(f)cands[s.id].push(f)});
  const bySci=await pageImages(todo.map(s=>s.sci).filter(Boolean));
  const byName=await pageImages(todo.map(s=>s.name.replace(/\s*\(.*\)/,'')));
  todo.forEach(s=>{for(const f of [bySci[s.sci],byName[s.name.replace(/\s*\(.*\)/,'')]])if(f&&!cands[s.id].includes(f))cands[s.id].push(f)});
  const inf=await infos(Object.values(cands).flat());
  let n=0;const miss=[];
  for(const s of todo){
    const c=cands[s.id].map(f=>inf[f]).find(Boolean);
    if(!c){miss.push(s.id);continue}
    const buf=await get(c.thumb,false);if(!buf){console.log('img fail',s.id);miss.push(s.id);continue}
    const dest=path.join(out,s.id+'.jpg'),tmp=dest+'.src';fs.writeFileSync(tmp,buf);
    try{execSync(`convert "${tmp}" -auto-orient -strip -resize 480x360^ -gravity center -extent 480x360 -quality 62 "${dest}"`)}catch(e){fs.copyFileSync(tmp,dest)}
    fs.unlinkSync(tmp);delete c.thumb;credits[s.id]={...c};if(over[s.id])credits[s.id].override=over[s.id];n++;console.log('ok',s.id,c.file,c.license);
    fs.writeFileSync(cfile,JSON.stringify(credits,null,1));await sleep(1200)}
  fs.writeFileSync(cfile,JSON.stringify(credits,null,1));
  console.log('fetched',n,'missing',miss.length,miss.join(' '));
})();
