SPECIES.push({
id:'western-swamp-tortoise',name:'Western swamp tortoise',sci:'Pseudemydura umbrina',group:'Reptiles',family:'Chelidae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'Australia\'s rarest tortoise, which lives in winter swamps and sleeps underground all summer.',
summary:'The western swamp tortoise is a small freshwater tortoise found only in a few seasonal swamps near Perth. It was once thought extinct, then rediscovered in 1953. Its swamps fill with winter rain and dry out in summer. Burbidge (1981) showed that tortoises feed and grow only while the swamps hold water, then spend the hot, dry months buried in soil or leaf litter. With so short a growing season, they grow slowly and breed late, making the species very vulnerable.',
stats:[['Shell length','up to ~15 cm'],['Active season','Winter–spring'],['Summer','Aestivates underground'],['Range','A few swamps near Perth']],
range:[],
points:[[116.0,-31.7,'Swan Coastal Plain, near Perth']],
sections:[
{h:'Life by the water calendar',figs:['year'],html:`
<p>Burbidge (1981) followed tortoises through the seasons. When winter rains fill the clay swamps, tortoises emerge, feed on small aquatic animals like insect larvae and tadpoles, and grow. As the swamps dry in late spring, they leave the water and shelter in holes, under leaf litter or in soil, entering <span class="key">aestivation</span> until the next rains. They may spend more than half of each year inactive.</p>`},
{h:'Slow growth, slow breeding',figs:['slow'],html:`
<p>Because feeding is limited to a few months, tortoises grow slowly and take many years to reach breeding size. Females lay only a few large eggs once a year in early summer. Long-lived adults are therefore very important to the population, and losing even a few can have a big effect.</p>`},
{h:'Back from the brink',html:`
<p>By the late 1980s fewer than about 50 tortoises remained in the wild. Captive breeding, fox control and fencing of the remaining swamps have helped numbers recover, and young tortoises have been released into protected sites. Drying winters with less rainfall now shorten the wet season, which is a growing concern for a species that depends on full swamps.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Summer aestivation',text:'Dormant while swamps are dry.'},
{type:'Behavioural',title:'Seasonal feeding',text:'Feeds only when swamps fill.'},
{type:'Behavioural',title:'Shelter seeking',text:'Burrows into soil and litter.'},
{type:'Physiological',title:'Slow growth',text:'Grows only in the wet season.'},
{type:'Physiological',title:'Long life',text:'Adults live for decades.'},
{type:'Behavioural',title:'Few large eggs',text:'A small yearly clutch.'}
],
diagrams:[
{id:'year',title:'A tortoise year',cap:'Active while winter swamps hold water; aestivating while they are dry. After Burbidge (1981). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Seasonal cycle">
<rect x="30" y="60" width="250" height="60" rx="12" class="acf"/>
<text x="155" y="88" class="a" text-anchor="middle">Winter–spring: active</text>
<text x="155" y="108" class="s" text-anchor="middle">swamps full, feeding</text>
<rect x="320" y="60" width="250" height="60" rx="12" class="ocf"/>
<text x="445" y="88" class="o" text-anchor="middle">Summer–autumn: aestivation</text>
<text x="445" y="108" class="s" text-anchor="middle">swamps dry, buried</text>
<text x="300" y="40" class="s" text-anchor="middle">Driven by winter rain</text>
</svg>`},
{id:'slow',title:'Why recovery is slow',cap:'A short feeding season leads to slow growth, late maturity and few eggs. Conceptual.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Slow life history">
<defs><marker id="wst" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Short season</text><text x="100" y="102" class="s" text-anchor="middle">months of feeding</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Slow growth</text><text x="300" y="102" class="s" text-anchor="middle">late maturity</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Few young</text><text x="500" y="102" class="s" text-anchor="middle">slow recovery</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#wst)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#wst)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'When are western swamp tortoises active?',o:['Summer','Winter–spring, when swamps hold water','Only at night all year','Never'],a:1,e:'Burbidge (1981).'},
{q:'What do they do when the swamps dry?',o:['Migrate to the sea','Aestivate underground or in litter','Climb trees','Lay eggs in water'],a:1,e:'They wait for the next rains.'},
{q:'Why do populations recover slowly?',o:['They lay hundreds of eggs','Slow growth and few eggs','They live only one year','They have no predators'],a:1,e:'A short growing season.'}
],
refs:[
'Burbidge, A.A. (1981). The ecology of the western swamp tortoise <i>Pseudemydura umbrina</i> (Testudines: Chelidae). <i>Australian Wildlife Research</i> 8: 203–223.'
]
});
