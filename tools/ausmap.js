// Build a simplified SVG path for mainland Australia + Tasmania from Natural Earth 50m (world-atlas, public domain)
const tj=require(process.argv[2]);const topo=require(process.argv[3]);
const fc=tj.feature(topo,topo.objects.countries);
const au=fc.features.find(f=>f.properties.name==='Australia');
// equirectangular with cos(lat0) scaling, bbox 112..154E, -44..-10
const lon0=112,lon1=154,lat0=-9.5,lat1=-44,k=Math.cos(27*Math.PI/180);
const W=400;const sx=W/((lon1-lon0)*k);const H=Math.round((lat0-lat1)*sx);
const P=([x,y])=>[((x-lon0)*k*sx).toFixed(1),((lat0-y)*sx).toFixed(1)];
let d='';
for(const poly of au.geometry.coordinates){const ring=poly[0];
  // keep only big rings (mainland, Tasmania, a few large islands)
  let minx=1e9,maxx=-1e9,miny=1e9,maxy=-1e9;for(const [x,y] of ring){minx=Math.min(minx,x);maxx=Math.max(maxx,x);miny=Math.min(miny,y);maxy=Math.max(maxy,y)}
  if((maxx-minx)*(maxy-miny)<0.25||minx<lon0||maxy<lat1)continue;
  let last=null;const pts=[];for(const c of ring){const p=P(c);if(last&&Math.hypot(p[0]-last[0],p[1]-last[1])<1.6)continue;pts.push(p);last=p}
  d+='M'+pts.map(p=>p.join(',')).join('L')+'Z';}
console.log(JSON.stringify({W,H,k,sx,lon0,lat0,d}));
