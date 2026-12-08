SPECIES.push({
id:'ulysses-butterfly',name:'Ulysses butterfly',sci:'Papilio ulysses',group:'Insects',family:'Papilionidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A rainforest swallowtail whose electric-blue wings come from nanostructures, not pigment.',
summary:'The Ulysses butterfly flies in rainforests of north-east Queensland and New Guinea. The brilliant blue on the upper wings is a structural colour made by tiny layered structures in the wing scales that reflect blue light. The undersides are dull brown and black, so the butterfly almost vanishes when it lands with wings closed. Caterpillars feed on plants in the citrus family, such as Melicope (Braby 2000).',
stats:[['Wingspan','~10–14 cm'],['Habitat','Tropical rainforest'],['Larval food','Melicope and relatives'],['Colour type','Structural blue']],
range:[[[142.5,-10.8],[143.5,-12.5],[145.3,-15],[146.3,-17.5],[148.5,-20.5],[149,-21.5],[147.5,-21],[145.5,-18.5],[144.8,-16],[143,-13.5],[142,-11.5]]],
sections:[
{h:'Blue without blue pigment',figs:['scale'],html:`
<p>The blue of the Ulysses butterfly is a <span class="key">structural colour</span>. Each wing scale contains stacked, nanometre-scale layers of cuticle separated by air. Light reflecting from successive layers interferes, so blue wavelengths are strengthened and other colours cancel. Vukusic &amp; Sambles (2003) review how such photonic structures produce intense, angle-dependent colours in butterflies.</p>`},
{h:'Flash and vanish',figs:['flash'],html:`
<p>In flight, the blue flashes on and off with each wingbeat and is visible from a long way through the forest. When the butterfly lands and closes its wings, only the dark underside shows and it becomes hard to see. Males are attracted to blue objects, which suggests the colour also helps males find females (Braby 2000).</p>`},
{h:'A specialised caterpillar',html:`
<p>Caterpillars feed on a small range of host plants in the family Rutaceae, especially Melicope. Like other swallowtails, they have an <span class="key">osmeterium</span>, a forked, bad-smelling organ that pops out from behind the head when the caterpillar is disturbed and helps deter predators.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Photonic scales',text:'Layered nanostructures reflect blue.'},
{type:'Structural',title:'Dark underside',text:'Camouflage when wings are closed.'},
{type:'Behavioural',title:'Flash signalling',text:'Blue visible at long range in flight.'},
{type:'Structural',title:'Osmeterium',text:'Caterpillar\'s smelly defensive organ.'},
{type:'Behavioural',title:'Host specialisation',text:'Larvae feed on Rutaceae.'},
{type:'Behavioural',title:'Mate finding',text:'Males approach blue objects.'}
],
diagrams:[
{id:'scale',title:'How layers make blue',cap:'Light reflects from stacked cuticle layers; reflections line up for blue wavelengths and reinforce each other. After Vukusic &amp; Sambles (2003). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Thin-film interference in scales">
<defs><marker id="uly" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac2)"/></marker></defs>
<rect x="180" y="110" width="300" height="10" class="acf"/><rect x="180" y="135" width="300" height="10" class="acf"/><rect x="180" y="160" width="300" height="10" class="acf"/><rect x="180" y="185" width="300" height="10" class="acf"/>
<path class="ln" d="M120,30 L250,110"/><text x="40" y="30" class="s">Incoming light</text>
<path d="M250,110 L370,30 M270,135 L390,50 M290,160 L410,70" stroke="var(--ac2)" stroke-width="2" fill="none" marker-end="url(#uly)"/>
<text x="440" y="40" class="b">Blue reinforced</text>
<text x="160" y="160" class="s" text-anchor="end">Cuticle layers</text>
</svg>`},
{id:'flash',title:'Upper side versus underside',cap:'The bright upper side signals in flight; the dull underside hides the resting butterfly. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Wing sides">
<path class="blf" d="M150,90 L60,30 L70,150 Z M150,90 L240,30 L230,150 Z"/><text x="150" y="172" class="b" text-anchor="middle">Upper side: blue</text>
<path class="ocf" d="M450,90 L380,30 L390,150 Z M450,90 L520,30 L510,150 Z"/><text x="450" y="172" class="o" text-anchor="middle">Underside: dark</text>
</svg>`}
],
terms:[
['Osmeterium','An eversible, forked gland behind the head of swallowtail caterpillars that releases a foul-smelling defensive chemical.']
],
quiz:[
{q:'What makes the Ulysses butterfly blue?',o:['Blue pigment','Layered nanostructures in scales','Diet','Bacteria'],a:1,e:'Structural colour.'},
{q:'Why is the underside dark?',o:['To absorb heat only','Camouflage at rest','To attract mates','No reason'],a:1,e:'It hides the resting butterfly.'},
{q:'What does the caterpillar\'s osmeterium do?',o:['Spins silk','Releases a defensive smell','Breathes','Digests leaves'],a:1,e:'Deters predators.'}
],
refs:[
'Braby, M.F. (2000). <i>Butterflies of Australia: Their Identification, Biology and Distribution</i>. CSIRO Publishing, Melbourne.',
'Vukusic, P. &amp; Sambles, J.R. (2003). Photonic structures in biology. <i>Nature</i> 424: 852–855.'
]
});
