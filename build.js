// Bundle src/ into one self-contained dist/index.html
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'src');
let html=fs.readFileSync(path.join(src,'shell.html'),'utf8');
const aus=fs.readFileSync(path.join(__dirname,'tools/ausmap.json'),'utf8').trim();
const dir=path.join(src,'data');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort();
const data=files.map(f=>`<script>/* ${f} */\n${fs.readFileSync(path.join(dir,f),'utf8')}\n</script>`).join('\n');
const app=fs.readFileSync(path.join(src,'app.js'),'utf8');
// Embed photos (fetched by tools/fetch-photos.js on GitHub Actions) so the app works offline
const pdir=path.join(__dirname,'photos'),photos={};
if(fs.existsSync(path.join(pdir,'credits.json'))){const cr=JSON.parse(fs.readFileSync(path.join(pdir,'credits.json'),'utf8'));
 for(const [id,c] of Object.entries(cr)){const f=path.join(pdir,id+'.jpg');if(!fs.existsSync(f))continue;
  photos[id]={src:'data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64'),a:c.artist,l:c.license,u:c.licenseUrl,s:c.source,f:c.file}}}
const photoJs=`<script>window.PHOTOS=${JSON.stringify(photos).replace(/</g,'\\u003c')};</script>`;
html=html.replace('{{AUS}}',()=>aus).replace('<!--DATA-->',()=>photoJs+'\n'+data).replace('/*APP*/',()=>app);
fs.mkdirSync(path.join(__dirname,'dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'dist/index.html'),html);
console.log('built',files.length,'data files,',Object.keys(photos).length,'photos,',(html.length/1024).toFixed(0),'KB');
