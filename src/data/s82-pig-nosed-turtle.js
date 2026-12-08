SPECIES.push({
id:'pig-nosed-turtle',name:'Pig-nosed turtle',sci:'Carettochelys insculpta',group:'Reptiles',family:'Carettochelyidae',
iucn:'Endangered',epbc:'Not listed',
tagline:'A flippered river turtle whose fully developed babies wait inside their eggs until the wet season floods arrive.',
summary:'The pig-nosed turtle lives in rivers of the Northern Territory\'s Top End and southern New Guinea. Unlike most freshwater turtles it has paddle-like front flippers similar to a sea turtle\'s, a leathery shell surface and a fleshy, snorkel-like snout. Females nest on sandbanks in the dry season. Doody and colleagues showed that hatchlings can stay inside their eggs for weeks after development is complete, emerging only when river levels begin to rise.',
stats:[['Shell length','up to ~50–70 cm'],['Limbs','paddle-like flippers'],['Nesting','dry-season sandbanks'],['Diet','mostly plants, also invertebrates']],
range:[[[130.2,-12.3],[133.8,-12.2],[134.5,-13.5],[132.5,-15],[130.3,-14.2]]],
points:[[131.2,-13.8,'Daly River']],
sections:[
{h:'Waiting for the flood',figs:['aestivate'],html:`
<p>Doody et al. (2001) found that hatchlings in the Daly River emerged on average about 17 days later than a developmental model predicted, and observed fully formed turtles waiting inside their eggs. Emergence coincided with the first river rises of the wet season. This <span class="key">embryonic aestivation</span> lets young turtles survive the end of the dry season inside the egg, then leave the nest when flooding makes travel to the river easy and food more plentiful.</p>
<p>Hatchlings tended to emerge at night, apparently cued by a drop in daily temperature, which reduces exposure to heat and daytime predators.</p>`},
{h:'Flippers and a snorkel',figs:['body'],html:`
<p>The front limbs are long, paddle-shaped flippers with only two claws, used in a flying stroke like that of sea turtles. The nostrils sit at the tip of a fleshy snout, so the turtle can breathe while almost fully submerged, a form of <span class="key">snorkel breathing</span>. The shell has no hard scutes but is covered with leathery skin.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'An omnivore of clear rivers',html:`
<p>Pig-nosed turtles eat fruit and leaves falling into the water, aquatic plants, snails and insects. In Australia they depend on clear, flowing rivers with sandbanks for nesting, which makes them vulnerable to changes in river flow and to trampling of nests by feral animals.</p>`}
],
adaptations:[
{type:'Physiological',title:'Embryonic aestivation',text:'Hatchlings wait inside eggs until wet-season floods.'},
{type:'Behavioural',title:'Night emergence',text:'Cued by a fall in temperature.'},
{type:'Structural',title:'Paddle flippers',text:'Flying stroke for efficient swimming.'},
{type:'Structural',title:'Snorkel snout',text:'Breathes with only the nose tip exposed.'},
{type:'Structural',title:'Leathery shell',text:'Skin-covered shell without hard scutes.'},
{type:'Behavioural',title:'Sandbank nesting',text:'Nests in open dry-season sandbanks.'}
],
diagrams:[
{id:'aestivate',title:'Hatching delayed until the river rises',cap:'Development finishes in the dry season, but hatchlings stay in the egg until the first wet-season river rise, then emerge at night. After Doody et al. (2001). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Delayed emergence and river level">
<path class="ln" d="M60,190 L560,190"/>
<path class="bl" d="M60,170 L330,172 Q400,170 450,110 L560,60" stroke-width="3"/>
<text x="555" y="52" class="b" text-anchor="end">River level</text>
<rect x="200" y="60" width="130" height="40" rx="8" class="ocf"/><text x="265" y="85" class="o" text-anchor="middle">Waiting in egg</text>
<path class="ln" d="M200,190 L200,105 M330,190 L330,105" stroke-dasharray="3 3"/>
<text x="200" y="210" class="s" text-anchor="middle">Development done</text>
<text x="350" y="225" class="a" text-anchor="middle">Emerge as river rises</text>
</svg>`},
{id:'body',title:'Body plan of the pig-nosed turtle',cap:'Paddle-like front flippers, a fleshy snorkel snout and a leathery, scute-less shell. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Pig-nosed turtle body plan">
<ellipse cx="300" cy="110" rx="140" ry="70" class="lnf"/>
<path class="ocf" d="M180,80 Q110,20 70,40 Q120,70 170,100 Z"/><path class="ocf" d="M420,80 Q490,20 530,40 Q480,70 430,100 Z"/>
<ellipse cx="300" cy="35" rx="25" ry="20" class="acf"/><ellipse cx="300" cy="14" rx="10" ry="6" class="ocf"/>
<text x="345" y="18" class="o">Snorkel snout</text>
<text x="95" y="80" class="o" text-anchor="middle">Flipper</text>
<text x="300" y="115" class="s" text-anchor="middle">Leathery shell</text>
</svg>`}
],
terms:[
['Embryonic aestivation','A delay in hatching by fully developed embryos, which remain dormant in the egg until conditions improve.'],
['Snorkel breathing','Breathing through nostrils raised above the water while the rest of the body stays submerged.']
],
quiz:[
{q:'When do pig-nosed turtle hatchlings emerge?',o:['As soon as development ends','When wet-season river levels rise','In mid-dry season','After a year'],a:1,e:'Doody et al. (2001).'},
{q:'What cue triggered night emergence?',o:['Moonlight','A drop in daily temperature','Rain sounds','Parent calls'],a:1,e:'Reliably times emergence to night.'},
{q:'How do pig-nosed turtles swim?',o:['Webbed feet kicking','Paddle-like flippers','Tail undulation','Jet propulsion'],a:1,e:'Similar to sea turtles.'}
],
refs:[
'Doody, J.S., Georges, A., Young, J.E., Pauza, M.D., Pepper, A.L., Alderman, R.L. &amp; Welsh, M.A. (2001). Embryonic aestivation and emergence behaviour in the pig-nosed turtle, <i>Carettochelys insculpta</i>. <i>Canadian Journal of Zoology</i> 79: 1062–1072.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing, Melbourne.'
]
});
