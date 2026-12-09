SPECIES.push({
id:'carnabys-cockatoo',name:'Carnaby\'s black cockatoo',sci:'Zanda latirostris',group:'Birds',family:'Cacatuidae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A big white-tailed black cockatoo with a short, powerful bill for cracking banksia and hakea seeds.',
summary:'Carnaby\'s black cockatoo lives only in south-western Australia. It nests in large hollows of old eucalypts in the wheatbelt and moves to the coast after breeding. Its short, heavy bill cracks the woody fruits of banksias, hakeas and other Proteaceae. Saunders (1980) followed flocks from two breeding areas and found that birds depended on native vegetation for food, and that where the land had been heavily cleared the food supply was inadequate.',
stats:[['Length','~53–58 cm'],['Bill','Short and broad'],['Diet','Proteaceae seeds, marri, pine'],['Nest','Hollows in old eucalypts']],
range:[[[114.8,-27.5],[117,-29],[119.5,-31.5],[120,-33.5],[118,-34.8],[115.5,-34.5],[115,-31.5]]],
sections:[
{h:'A bill for woody fruits',figs:['bill'],html:`
<p>Banksias and hakeas lock their seeds inside hard, woody fruits. The short, broad bill of Carnaby's cockatoo, with a sharp hooked tip and a powerful jaw, lets it bite through these fruits and extract the seeds. This makes it a specialised <span class="key">granivore</span>. A closely related cockatoo with a longer bill feeds more on marri fruits, showing how bill shape matches diet.</p>`},
{h:'Following the food',figs:['move'],html:`
<p>Saunders (1980) studied birds from two breeding areas. At Coomallo Creek, with plenty of native bush, birds stayed within about 50 km after breeding. At Manmanning, where most bush had been cleared, the birds migrated to the coast, where they fed on Proteaceae, marri and seeds in pine plantations. Feeding on pines shows behavioural flexibility, but loss of pine plantations and coastal bush now reduces food near Perth.</p>`},
{h:'Hollows and slow breeding',html:`
<p>Females lay one or two eggs but usually raise only one chick per year, a <span class="key">slow life history</span>. Breeding depends on large hollows in old wheatbelt eucalypts, which take well over a century to form. Clearing of feeding habitat and nest trees has caused major declines.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Short, powerful bill',text:'Cracks woody seed pods.'},
{type:'Behavioural',title:'Seasonal movement',text:'Moves to the coast after breeding.'},
{type:'Behavioural',title:'Flexible diet',text:'Uses pine seeds when native food is short.'},
{type:'Behavioural',title:'Flocking',text:'Large flocks find food together.'},
{type:'Behavioural',title:'Hollow nesting',text:'Needs large old tree hollows.'},
{type:'Physiological',title:'Slow breeding',text:'Usually one chick per year.'}
],
diagrams:[
{id:'bill',title:'Bill shape and food',cap:'A short, broad bill bites through woody Proteaceae fruits; a longer bill suits marri fruits. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Bill shape comparison">
<path class="acf" d="M120,50 Q200,50 200,100 Q190,140 150,120 Q140,100 120,100 Z"/><text x="160" y="165" class="a" text-anchor="middle">Short broad bill: banksia, hakea</text>
<path class="ocf" d="M380,50 Q500,50 510,110 Q495,140 455,115 Q430,100 380,100 Z"/><text x="445" y="165" class="o" text-anchor="middle">Longer bill: marri</text>
</svg>`},
{id:'move',title:'Movements depend on remaining bush',cap:'Birds from a well-vegetated area stayed nearby; birds from a cleared area migrated to the coast. After Saunders (1980). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Movement patterns">
<defs><marker id="cbc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="200" height="54" rx="10" class="acf"/><text x="120" y="54" class="a" text-anchor="middle">Coomallo Creek</text><text x="120" y="74" class="s" text-anchor="middle">bush intact</text>
<text x="330" y="62" class="s" text-anchor="middle">stayed within ~50 km</text>
<rect x="20" y="110" width="200" height="54" rx="10" class="ocf"/><text x="120" y="134" class="o" text-anchor="middle">Manmanning</text><text x="120" y="154" class="s" text-anchor="middle">heavily cleared</text>
<rect x="400" y="110" width="180" height="54" rx="10" class="blf"/><text x="490" y="142" class="b" text-anchor="middle">Coast</text>
<path class="ac" d="M224,137 L396,137" marker-end="url(#cbc)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'What foods do Carnaby\'s cockatoos rely on?',o:['Insects','Seeds of Proteaceae such as banksias','Fish','Nectar only'],a:1,e:'Saunders (1980).'},
{q:'Where did birds from cleared Manmanning go after breeding?',o:['Nowhere','The coast','The desert','Overseas'],a:1,e:'They migrated in search of food.'},
{q:'How many chicks are usually raised per year?',o:['One','Five','Ten','None'],a:0,e:'A slow life history.'}
],
refs:[
'Saunders, D.A. (1980). Food and movements of the short-billed form of the white-tailed black cockatoo. <i>Australian Wildlife Research</i> 7: 257–269.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, vol. 4. Oxford University Press, Melbourne.'
]
});
