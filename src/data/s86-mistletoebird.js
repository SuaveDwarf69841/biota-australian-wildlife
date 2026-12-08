SPECIES.push({
id:'mistletoebird',name:'Mistletoebird',sci:'Dicaeum hirundinaceum',group:'Birds',family:'Dicaeidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tiny bird that eats mistletoe berries and plants the seeds on branches within minutes.',
summary:'The mistletoebird is a small, fast-moving bird found across mainland Australia wherever mistletoes grow. Males are glossy blue-black with a red throat and undertail. It feeds mainly on mistletoe berries, which it swallows whole. Its simple, short gut passes the sticky seeds quickly, and the bird wipes them onto branches, where they can germinate. Reid (1989) studied how effectively different birds disperse mistletoe seeds.',
stats:[['Length','~10–11 cm'],['Mass','~9 g'],['Seed passage time','often under ~12 minutes'],['Main food','mistletoe berries']],
range:[[[114,-22],[118,-20],[123,-17],[129,-15],[135,-14.5],[141,-16.5],[145,-15],[147.5,-19],[150.5,-24],[152.5,-28.5],[151.5,-33],[149.5,-37],[146,-38.8],[141,-38.3],[138,-35],[134,-32.8],[128,-31.8],[124,-33.8],[117.5,-35.2],[115,-33.8],[114.5,-28]]],
sections:[
{h:'A gut built for speed',figs:['gut'],html:`
<p>Most fruit-eating birds grind or hold food in a muscular gizzard. The mistletoebird\'s gizzard is reduced and is bypassed by berries, which pass along a short, simple gut. Seeds are typically passed within about 4–12 minutes, still intact and coated in sticky material. The bird digests sugars from the sticky layer, so it gains energy without wasting time on the seed itself.</p>
<p>This rapid processing lets a 9 g bird eat many berries in a short time, supporting a diet heavily based on a single type of fruit.</p>`},
{h:'Planting the next meal',figs:['cycle'],html:`
<p>When defecating, the mistletoebird turns sideways along the perch and wipes the sticky seed onto the branch rather than letting it fall. The sticky coating, called <span class="key">viscin</span>, dries and glues the seed to the bark, where it germinates and its root-like haustorium penetrates the host branch. Reid (1989) compared mistletoebirds with honeyeaters as dispersers and examined how gut passage and perching behaviour affect where seeds end up.</p>
<p>The bird and the plant form a <span class="key">mutualism</span>: the mistletoe gains targeted <span class="key">seed dispersal</span> and the bird gains a reliable food supply.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Reduced gizzard',text:'Berries bypass grinding.'},
{type:'Physiological',title:'Rapid seed passage',text:'Seeds pass in minutes, still viable.'},
{type:'Physiological',title:'Sugar extraction',text:'Digests the sticky berry coat.'},
{type:'Behavioural',title:'Seed wiping',text:'Deposits seeds directly onto branches.'},
{type:'Behavioural',title:'Tracking mistletoe fruiting',text:'Moves to where berries are ripe.'},
{type:'Structural',title:'Small, agile body',text:'Feeds among fine outer branches.'}
],
diagrams:[
{id:'gut',title:'A short, fast gut',cap:'Berries bypass the reduced gizzard and pass quickly through a short intestine; intact sticky seeds are passed within minutes. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Mistletoebird gut">
<defs><marker id="mbg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="80" width="120" height="50" rx="10" class="ocf"/><text x="80" y="110" class="o" text-anchor="middle">Berry eaten</text>
<ellipse cx="270" cy="60" rx="40" ry="22" class="lnf"/><text x="270" y="65" class="s" text-anchor="middle">Gizzard</text>
<path class="ac" d="M142,105 L400,105" marker-end="url(#mbg)" stroke-width="3"/>
<text x="270" y="130" class="a" text-anchor="middle">Bypass, short intestine</text>
<rect x="405" y="80" width="175" height="50" rx="10" class="acf"/><text x="492" y="110" class="a" text-anchor="middle">Seed out, ~4–12 min</text>
</svg>`},
{id:'cycle',title:'From berry to new mistletoe',cap:'The bird eats a berry, passes the sticky seed within minutes and wipes it onto a branch, where it germinates and attaches to the host. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Mistletoe dispersal cycle">
<defs><marker id="mbc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="10" y="70" width="135" height="56" rx="10" class="ocf"/><text x="77" y="103" class="o" text-anchor="middle">Eat berry</text>
<rect x="160" y="70" width="135" height="56" rx="10" class="lnf"/><text x="227" y="103" class="s" text-anchor="middle">Fast gut passage</text>
<rect x="310" y="70" width="135" height="56" rx="10" class="blf"/><text x="377" y="103" class="b" text-anchor="middle">Wipe on branch</text>
<rect x="460" y="70" width="130" height="56" rx="10" class="acf"/><text x="525" y="103" class="a" text-anchor="middle">Germinate</text>
<path class="ac" d="M147,98 L156,98" marker-end="url(#mbc)"/><path class="ac" d="M297,98 L306,98" marker-end="url(#mbc)"/><path class="ac" d="M447,98 L456,98" marker-end="url(#mbc)"/>
</svg>`}
],
terms:[
['Viscin','A sticky substance surrounding mistletoe seeds that glues them to host branches.']
],
quiz:[
{q:'How quickly do mistletoe seeds pass through the bird?',o:['Hours','Minutes','Days','Weeks'],a:1,e:'Often within about 4–12 minutes.'},
{q:'What does the bird do with the sticky seed?',o:['Drops it on the ground','Wipes it onto a branch','Stores it','Feeds it to chicks'],a:1,e:'Places it where it can grow.'},
{q:'What glues the seed to the branch?',o:['Resin','Viscin','Saliva','Wax'],a:1,e:'A sticky coating.'}
],
refs:[
'Reid, N. (1989). Dispersal of mistletoes by honeyeaters and flowerpeckers: components of seed dispersal quality. <i>Ecology</i> 70: 137–145.',
'Barlow, B. (2007). Mistletoe dispersal by birds. Australian National Botanic Gardens, Canberra.'
]
});
