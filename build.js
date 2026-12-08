// Bundle src/ into one self-contained dist/index.html
const fs=require('fs'),path=require('path');
const src=path.join(__dirname,'src');
let html=fs.readFileSync(path.join(src,'shell.html'),'utf8');
const aus=fs.readFileSync(path.join(__dirname,'tools/ausmap.json'),'utf8').trim();
const dir=path.join(src,'data');
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort();
const data=files.map(f=>`<script>/* ${f} */\n${fs.readFileSync(path.join(dir,f),'utf8')}\n</script>`).join('\n');
const app=fs.readFileSync(path.join(src,'app.js'),'utf8');
html=html.replace('{{AUS}}',()=>aus).replace('<!--DATA-->',()=>data).replace('/*APP*/',()=>app);
fs.mkdirSync(path.join(__dirname,'dist'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'dist/index.html'),html);
console.log('built',files.length,'data files,',(html.length/1024).toFixed(0),'KB');
