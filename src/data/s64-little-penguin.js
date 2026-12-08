SPECIES.push({
id:'little-penguin',name:'Little penguin',sci:'Eudyptula minor',group:'Birds',family:'Spheniscidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The world\'s smallest penguin, which fishes by day and waddles home across the beach after dark.',
summary:'Little penguins breed along the southern coast of Australia and around Tasmania, from Western Australia to New South Wales. Standing about 33 cm tall, they are the smallest penguin species. They spend the day at sea hunting small schooling fish and return to burrows in the dunes after sunset. The colony at Phillip Island, Victoria, has been studied for more than 40 years and is one of the best-known seabird populations in the world.',
stats:[['Height','~33 cm'],['Mass','~1 kg'],['Nest','burrow or rock crevice'],['Diet','small schooling fish, squid']],
range:[],
points:[[145.2,-38.5,'Phillip Island'],[115.7,-32.3,'Penguin Island'],[150.2,-36.25,'Montague Island'],[137.5,-35.8,'Kangaroo Island'],[147.3,-43.3,'Bruny Island']],
sections:[
{h:'A flying swimmer',figs:['body'],html:`
<p>Penguin wings are stiff, flattened flippers that "fly" underwater. The body is <span class="key">fusiform</span>, a smooth spindle shape that reduces drag. Little penguins dive mostly in the top 10–20 m and pursue anchovies, pilchards and other small fish.</p>
<p>The dark blue back and white belly are <span class="key">countershading</span>: from above, the bird blends with the deep water; from below, it blends with the bright surface. This helps both in approaching prey and in avoiding seals and sharks.</p>`},
{h:'Keeping warm and drinking seawater',html:`
<p>Dense, overlapping feathers trap a layer of air, and a layer of fat under the skin adds insulation in cold southern waters. Because little penguins drink seawater and eat salty prey, they excrete excess salt through <span class="key">salt glands</span> above the eyes, which drain through the nostrils.</p>`},
{h:'Home after dark',figs:['day'],html:`
<p>Little penguins leave their burrows before dawn and return after sunset, gathering offshore into groups called rafts before crossing the beach together. Coming ashore in darkness and in groups reduces the risk from gulls and other predators. Burrows keep eggs and chicks away from the sun and from predators; both parents incubate and take turns feeding chicks.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Climate and the colony',html:`
<p>Dann &amp; Chambers (2013) used a 40-year demographic record from Phillip Island to assess climate change. Warmer seas are likely to improve recruitment, while extreme heat events and storms may slightly reduce survival, and rising seas threaten some infrastructure. Their analysis did not project an overall decline from existing data, but warned that ocean acidification could matter. Elsewhere, fox and dog attacks and disturbance at breeding sites are the main local threats.</p>`}
],
adaptations:[
{type:'Structural',title:'Flipper wings',text:'Stiff wings propel the bird underwater.'},
{type:'Structural',title:'Fusiform body',text:'A streamlined shape reduces drag.'},
{type:'Structural',title:'Countershading',text:'Dark back and white belly for camouflage.'},
{type:'Physiological',title:'Salt glands',text:'Remove excess salt from seawater and prey.'},
{type:'Behavioural',title:'Night return in rafts',text:'Crossing the beach in groups after dark reduces predation.'},
{type:'Behavioural',title:'Burrow nesting',text:'Shelters eggs and chicks from heat and predators.'}
],
diagrams:[
{id:'body',title:'Countershading in the water',cap:'Seen from above, the dark back matches deep water; seen from below, the white belly matches the bright surface. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Penguin countershading">
<defs><marker id="lpa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="20" width="560" height="200" rx="12" class="blf"/>
<path d="M200,120 Q300,70 410,115 Q300,125 200,120 Z" fill="#2d4a7a"/>
<path d="M200,120 Q300,160 410,115 Q300,125 200,120 Z" fill="#eef2f7"/>
<path class="ac" d="M300,40 L300,80" marker-end="url(#lpa)"/><text x="310" y="45" class="a">Predator above sees dark back</text>
<path class="ac" d="M300,200 L300,155" marker-end="url(#lpa)"/><text x="310" y="205" class="a">Predator below sees pale belly</text>
<text x="420" y="122" class="s">Fusiform body</text>
</svg>`},
{id:'day',title:'A breeding-season day',cap:'Adults leave before dawn, forage at sea all day, gather in rafts offshore at dusk and cross the beach together after dark. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Little penguin daily cycle">
<defs><marker id="lpb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="80" width="120" height="50" rx="10" class="ocf"/><text x="80" y="110" class="o" text-anchor="middle">Burrow</text>
<rect x="240" y="20" width="120" height="50" rx="10" class="blf"/><text x="300" y="50" class="b" text-anchor="middle">Forage at sea</text>
<rect x="460" y="80" width="120" height="50" rx="10" class="lnf"/><text x="520" y="110" class="s" text-anchor="middle">Raft offshore</text>
<rect x="240" y="150" width="120" height="50" rx="10" class="acf"/><text x="300" y="180" class="a" text-anchor="middle">Beach crossing</text>
<path class="ac" d="M142,95 L236,55" marker-end="url(#lpb)"/><text x="160" y="62" class="s">pre-dawn</text>
<path class="ac" d="M362,55 L456,95" marker-end="url(#lpb)"/>
<path class="ac" d="M490,132 L364,170" marker-end="url(#lpb)"/><text x="465" y="165" class="s">after dark</text>
<path class="ac" d="M238,175 L120,132" marker-end="url(#lpb)"/>
</svg>`}
],
terms:[
['Fusiform','Spindle-shaped and tapered at both ends, reducing drag in water or air.'],
['Countershading','Colouring that is darker on top and paler underneath, which helps an animal blend into its background.']
],
quiz:[
{q:'Why do little penguins come ashore after dark?',o:['To feed on insects','To reduce predation','Because tides are low','To find mates only'],a:1,e:'Darkness and group crossing reduce risk from gulls and others.'},
{q:'What does countershading do?',o:['Keeps them warm','Camouflages them from above and below','Attracts mates','Reflects UV'],a:1,e:'Dark back, pale belly.'},
{q:'How do little penguins remove excess salt?',o:['Kidneys only','Salt glands above the eyes','Through feathers','They avoid salt'],a:1,e:'Glands drain through the nostrils.'},
{q:'Where is a 40-year study colony?',o:['Penguin Island','Phillip Island','Bruny Island','Lord Howe'],a:1,e:'Dann & Chambers (2013).'}
],
refs:[
'Dann, P. &amp; Chambers, L. (2013). Ecological effects of climate change on little penguins <i>Eudyptula minor</i> and the potential economic impact on tourism. <i>Climate Research</i> 58: 67–79.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1990). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 1. Oxford University Press, Melbourne.'
]
});
