SPECIES.push({
id:'yellow-spotted-monitor',name:'Yellow-spotted monitor',sci:'Varanus panoptes',group:'Reptiles',family:'Varanidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A big northern goanna that digs the deepest nest of any vertebrate, spiralling down into the earth.',
summary:'The yellow-spotted monitor, or floodplain goanna, is one of Australia\'s largest lizards, reaching about 1.4 m long. It ranges across the tropical north, hunting on floodplains and in woodland. Doody et al. (2015) found that females dig helical (corkscrew-shaped) nest burrows averaging 2.3 m deep, the deepest nests known for any vertebrate. The species has also suffered heavy local declines where invasive cane toads arrived, because goannas die after eating them (Doody et al. 2009).',
stats:[['Length','up to ~1.4 m'],['Nest depth','1.0–3.6 m (mean 2.3 m)'],['Incubation','about 8 months'],['Diet','Generalist predator and scavenger']],
range:[],
points:[[118.6,-21.5,'Pilbara'],[126.5,-17.5,'Kimberley'],[132.0,-14.5,'Top End'],[144.5,-18.5,'North Queensland']],
sections:[
{h:'The deepest nest',figs:['nest'],html:`
<p>Doody et al. (2015) excavated 52 nest burrows and found they averaged 2.3 m deep, ranging from 1.0 to 3.6 m. No other vertebrate is known to lay its eggs so deep. Most burrows were not straight shafts: they spiralled downwards as a helix, the first helical burrow recorded for a reptile. Females dug the burrows during the dry season, and many nests were packed together in shared nesting areas, forming warrens.</p>`},
{h:'Why dig so deep?',figs:['temp'],html:`
<p>Eggs stay underground for about 8 months of incubation, through the hottest and driest part of the year. Near the surface, soil temperature swings widely each day and the soil dries out. Deep down, temperatures are buffered and the soil stays moist. Doody et al. (2015) argued that deep nesting gives eggs the moist, thermally stable conditions they need to survive such a long incubation. The helical shape may help keep the burrow stable or help the female move soil as she digs.</p>`},
{h:'Cane toads and a large predator',html:`
<p>Yellow-spotted monitors eat almost anything they can overpower, including frogs. When cane toads spread into the Top End, goannas that ate them were poisoned by the toads\' toxins. Doody et al. (2009) recorded large population declines of floodplain goannas after toads arrived. Because the goanna is a top predator and scavenger, its decline can have knock-on effects for the prey and nests it would otherwise eat.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Deep nesting',text:'Eggs laid 1–3.6 m underground.'},
{type:'Behavioural',title:'Helical burrows',text:'Spiralling nest tunnels.'},
{type:'Physiological',title:'Long incubation',text:'About 8 months in the ground.'},
{type:'Behavioural',title:'Communal nesting',text:'Nests clustered into warrens.'},
{type:'Structural',title:'Strong claws',text:'Digs into hard soil.'},
{type:'Behavioural',title:'Generalist diet',text:'Eats prey and carrion.'}
],
diagrams:[
{id:'nest',title:'A helical nest burrow',cap:'Nest burrows spiral downwards to the egg chamber, averaging 2.3 m deep. After Doody et al. (2015). Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Helical nest burrow">
<defs><marker id="ysm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,40 L580,40"/><text x="30" y="30" class="s">Ground surface</text>
<path class="ac" d="M260,40 Q330,60 260,85 Q190,110 260,135 Q330,160 260,185" stroke-width="4" fill="none"/>
<ellipse cx="260" cy="205" rx="34" ry="16" class="ocf"/><text x="260" y="210" class="o" text-anchor="middle">Eggs</text>
<path class="ln" d="M120,40 L120,205" marker-end="url(#ysm)"/>
<text x="110" y="125" class="a" text-anchor="end">mean 2.3 m</text>
<text x="360" y="110" class="b">Helical tunnel</text>
<text x="330" y="215" class="s">Egg chamber, up to 3.6 m deep</text>
</svg>`},
{id:'temp',title:'Shallow versus deep soil',cap:'Daily temperature swings and drying shrink with depth, so deep eggs sit in stable, moist soil. Conceptual, after the argument in Doody et al. (2015).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Soil conditions by depth">
<rect x="30" y="30" width="250" height="140" rx="12" class="ocf"/>
<text x="155" y="60" class="o" text-anchor="middle">Near the surface</text>
<text x="155" y="95" class="s" text-anchor="middle">large daily swings</text>
<text x="155" y="120" class="s" text-anchor="middle">dries out in dry season</text>
<rect x="320" y="30" width="250" height="140" rx="12" class="blf"/>
<text x="445" y="60" class="b" text-anchor="middle">Deep nest (~2 m)</text>
<text x="445" y="95" class="s" text-anchor="middle">temperature buffered</text>
<text x="445" y="120" class="s" text-anchor="middle">soil stays moist</text>
</svg>`}
],
terms:[
['Helical burrow','A burrow that spirals downwards like a corkscrew rather than running straight.']
],
quiz:[
{q:'About how deep is the average yellow-spotted monitor nest?',o:['20 cm','2.3 m','10 m','50 cm'],a:1,e:'Doody et al. (2015): mean 2.3 m.'},
{q:'What shape were most nest burrows?',o:['Straight vertical shafts','Helical, spiralling down','Horizontal tunnels','Open mounds'],a:1,e:'The first helical burrow known in a reptile.'},
{q:'What has caused local declines of this goanna?',o:['Foxes eating eggs','Poisoning from eating cane toads','Cold winters','Overfishing'],a:1,e:'Doody et al. (2009).'}
],
refs:[
'Doody, J.S., James, H., Colyvas, K., McHenry, C.R. &amp; Clulow, S. (2015). Deep nesting in a lizard, déjà vu devil\'s corkscrews: first helical reptile burrow and deepest vertebrate nest. <i>Biological Journal of the Linnean Society</i> 116: 13–26.',
'Doody, J.S., Green, B., Rhind, D., Castellano, C.M., Sims, R. &amp; Robinson, T. (2009). Population-level declines in Australian predators caused by an invasive species. <i>Animal Conservation</i> 12: 46–53.'
]
});
