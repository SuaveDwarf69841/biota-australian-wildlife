SPECIES.push({
id:'bogong-moth',name:'Bogong moth',sci:'Agrotis infusa',group:'Insects',family:'Noctuidae',
iucn:'Endangered',epbc:'Not listed',
tagline:'A night-flying moth that migrates up to 1000 km to alpine caves it has never seen, steering by the stars.',
summary:'Each spring, billions of bogong moths fly from the plains of southern Queensland, New South Wales and western Victoria to the Australian Alps, where they shelter in cool caves and rock crevices over summer in a dormant state. In autumn they return to breed. The moths are an important food for mountain pygmy-possums and were traditionally harvested by Aboriginal people. Numbers crashed during the 2017–2019 drought.',
stats:[['Wingspan','~4–5 cm'],['Migration','up to ~1000 km'],['Summer refuge','alpine caves'],['Active','night']],
range:[[[141,-26],[146,-25.5],[150.5,-26.5],[151.5,-30],[150.3,-33.5],[149,-36.5],[147.5,-37.2],[145.5,-37.8],[143,-37.8],[141,-37]]],
points:[[148.3,-36.4,'Australian Alps (summer caves)']],
sections:[
{h:'A stellar compass',figs:['compass'],html:`
<p>Young moths have never been to the Alps, yet they fly in the right direction on their first migration. Dreyer and colleagues (2025) tethered moths in a flight simulator under a projected starry sky with the Earth\'s magnetic field cancelled. Moths flew south in spring and roughly north-north-west in autumn. When the sky was rotated 180°, they reversed direction; when the stars were scrambled, they lost their bearing. Neurons in the brain\'s visual and navigation centres responded to the orientation of the starry sky. This is the first evidence of an invertebrate using the stars for long-distance navigation.</p>
<p>When stars are hidden by cloud, moths can still orient using the <span class="key">geomagnetic field</span>. Earlier work by Dreyer et al. (2018) showed that moths combine magnetic cues with visual landmarks, an example of <span class="key">multimodal navigation</span>.</p>`},
{h:'Summer in a cave',figs:['cycle'],html:`
<p>Hot lowland summers would be lethal and food-poor for adult moths. Instead they spend summer packed densely on the walls of cool alpine caves in a state of <span class="key">aestivation</span>: reduced activity and metabolism, living on stored fat. Packing together may help keep a stable microclimate. In autumn they fly back to the lowlands, mate and lay eggs. Larvae (cutworms) feed on low plants over winter.</p>`},
{h:'Eyes for the dark',html:`
<p>Bogong moths have <span class="key">superposition compound eyes</span>, in which light from many facets is focused onto each photoreceptor. This makes the eye far more sensitive in dim light than the apposition eyes of day-active insects, which is essential for seeing faint stars and landmarks at night.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'A keystone food',html:`
<p>Arriving in the Alps in their billions, bogong moths carry large amounts of fat and nutrients from the lowlands to the mountains. They are a crucial spring food for the critically endangered mountain pygmy-possum, and for birds and other animals. Their recent collapse is linked to drought, which reduced food for larvae, and possibly to light pollution and pesticides.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Long-distance migration',text:'Up to 1000 km to alpine refuges never visited before.'},
{type:'Physiological',title:'Stellar compass',text:'Brain neurons respond to the orientation of the starry sky.'},
{type:'Physiological',title:'Magnetic sense',text:'Backup compass when stars are hidden.'},
{type:'Behavioural',title:'Aestivation in caves',text:'Dormant through hot summers on fat stores.'},
{type:'Structural',title:'Superposition eyes',text:'Highly sensitive vision for night flight.'},
{type:'Physiological',title:'Fat storage',text:'Fuel for migration and summer dormancy.'}
],
diagrams:[
{id:'compass',title:'Testing the stellar compass',cap:'Under a natural starry sky moths fly in their seasonal direction. Rotating the sky by 180° reverses their heading; scrambling the stars disorients them. After Dreyer et al. (2025). Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Stellar compass experiment">
<defs><marker id="bma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
${[0,1,2].map(i=>`<circle cx="${100+i*200}" cy="110" r="70" class="lnf"/>${Array.from({length:9},(_,k)=>`<circle cx="${100+i*200+Math.cos(k*0.7+i*(i==2?k:1))*50}" cy="${110+Math.sin(k*1.3+i*(i==2?k*2:1))*50}" r="2" fill="#fff"/>`).join('')}`).join('')}
<path class="ac" d="M100,110 L100,168" marker-end="url(#bma)" stroke-width="3"/>
<path class="ac" d="M300,110 L300,52" marker-end="url(#bma)" stroke-width="3"/>
<path class="ac" d="M500,110 L530,90 M500,110 L470,140 M500,110 L520,150" stroke-dasharray="3 3"/>
<text x="100" y="212" class="a" text-anchor="middle">Natural sky: south</text><text x="300" y="212" class="o" text-anchor="middle">Rotated 180°: reversed</text><text x="500" y="212" class="s" text-anchor="middle">Scrambled: disoriented</text>
<text x="300" y="242" class="s" text-anchor="middle">Spring migration, magnetic field cancelled</text>
</svg>`},
{id:'cycle',title:'The annual cycle',cap:'Spring migration to the Alps, summer aestivation in caves, autumn return to the lowlands to breed, and larval growth over winter. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Bogong moth annual cycle">
<defs><marker id="bmc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="210" y="20" width="180" height="44" rx="10" class="blf"/><text x="300" y="47" class="b" text-anchor="middle">Summer: alpine caves</text>
<rect x="410" y="100" width="170" height="44" rx="10" class="ocf"/><text x="495" y="127" class="o" text-anchor="middle">Autumn: fly back</text>
<rect x="210" y="176" width="180" height="44" rx="10" class="acf"/><text x="300" y="203" class="a" text-anchor="middle">Winter: larvae grow</text>
<rect x="20" y="100" width="170" height="44" rx="10" class="lnf"/><text x="105" y="127" class="s" text-anchor="middle">Spring: fly to Alps</text>
<path class="ac" d="M392,46 L470,96" marker-end="url(#bmc)"/><path class="ac" d="M470,148 L392,190" marker-end="url(#bmc)"/>
<path class="ac" d="M208,196 L120,148" marker-end="url(#bmc)"/><path class="ac" d="M120,96 L208,50" marker-end="url(#bmc)"/>
</svg>`}
],
terms:[
['Geomagnetic field','The Earth\'s magnetic field, which some animals sense and use for orientation.'],
['Multimodal navigation','Combining information from more than one sense to navigate.'],
['Aestivation','A dormant state of reduced activity and metabolism during hot or dry periods.'],
['Superposition compound eyes','Compound eyes in which light from many facets is focused onto each photoreceptor, increasing sensitivity in dim light.']
],
quiz:[
{q:'What happened when the projected sky was rotated 180°?',o:['Moths stopped flying','Moths reversed their heading','Nothing changed','Moths flew in circles'],a:1,e:'Dreyer et al. (2025).'},
{q:'What do bogong moths do in alpine caves over summer?',o:['Breed','Aestivate','Feed on nectar','Moult'],a:1,e:'Dormant on fat stores.'},
{q:'Why are superposition eyes useful at night?',o:['Sharper vision','Much higher light sensitivity','Colour vision','UV detection only'],a:1,e:'Light from many facets reaches each receptor.'},
{q:'Which endangered mammal relies on bogong moths?',o:['Koala','Mountain pygmy-possum','Wombat','Bilby'],a:1,e:'A key spring food in the Alps.'}
],
refs:[
'Dreyer, D. et al. (2025). Bogong moths use a stellar compass for long-distance navigation at night. <i>Nature</i>. doi:10.1038/s41586-025-09135-3.',
'Dreyer, D., Frost, B., Mouritsen, H., Günther, A., Green, K., Whitehouse, M., Johnsen, S., Heinze, S. &amp; Warrant, E. (2018). The Earth\'s magnetic field and visual landmarks steer migratory flight behavior in the nocturnal Australian bogong moth. <i>Current Biology</i> 28: 2160–2166.',
'Warrant, E. et al. (2016). The Australian bogong moth <i>Agrotis infusa</i>: a long-distance nocturnal navigator. <i>Frontiers in Behavioral Neuroscience</i> 10: 77.'
]
});
