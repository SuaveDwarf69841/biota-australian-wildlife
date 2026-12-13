SPECIES.push({
id:'epaulette-shark',name:'Epaulette shark',sci:'Hemiscyllium ocellatum',group:'Sharks',family:'Hemiscylliidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A small reef shark that walks on its fins and survives hours with almost no oxygen.',
summary:'The epaulette shark is a slender, spotted shark about a metre long that lives on the shallow reef flats of the Great Barrier Reef. It has a large black spot ringed in white behind each pectoral fin, like a soldier\'s epaulette. At night, when low tides trap water in isolated pools, oxygen levels can fall to very low levels. Wise, Mulvey and Renshaw (1998) showed that this shark can survive such low oxygen for hours, and it can even crawl between pools on its paddle-like fins.',
stats:[['Length','up to about 1 m'],['Habitat','Shallow reef flats'],['Movement','Walks on its fins'],['Special skill','Hypoxia tolerance']],
range:[],
points:[[145.5,-15.0,'Northern GBR'],[146.8,-19.0,'Townsville reefs'],[151.9,-23.4,'Heron Island']],
sections:[
{h:'Surviving with little oxygen',figs:['tide'],html:`
<p>On a reef flat at night, coral, algae and animals keep using oxygen while photosynthesis stops, so oxygen in trapped tide pools can fall sharply. Wise and colleagues (1998) exposed epaulette sharks to very low oxygen and found they survived for hours. This <span class="key">hypoxia tolerance</span> lets the shark stay and feed in pools that would kill most other sharks.</p>`},
{h:'Shutting down to save energy',figs:['response'],html:`
<p>Routley, Nilsson and Renshaw (2002) found that when oxygen falls, the epaulette shark slows its heart and breathing and lowers its energy use, a form of <span class="key">metabolic depression</span>. Using less energy means its oxygen supply lasts much longer. Earlier exposure to low oxygen even made later responses stronger.</p>`},
{h:'Walking on fins',html:`
<p>Epaulette sharks often move along the bottom by "walking" on their muscular pectoral and pelvic fins, bending the body from side to side. This lets them clamber over coral and, at very low tide, cross between pools in shallow water. They hunt worms, crabs and small fish in crevices, using their sense of smell and <span class="key">electroreception</span> to find hidden prey.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Hypoxia tolerance',text:'Survives low oxygen for hours.'},
{type:'Physiological',title:'Metabolic depression',text:'Uses less energy when oxygen is low.'},
{type:'Behavioural',title:'Fin walking',text:'Crawls over reef and between pools.'},
{type:'Structural',title:'Paddle-like fins',text:'Muscular for walking.'},
{type:'Structural',title:'Eyespot markings',text:'Large spots behind fins.'},
{type:'Physiological',title:'Electroreception',text:'Finds hidden prey.'}
],
diagrams:[
{id:'tide',title:'Night on the reef flat',cap:'At low tide at night, oxygen in trapped pools falls as respiration continues without photosynthesis. Conceptual.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Night low tide oxygen drop">
<defs><marker id="eps" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Low tide</text><text x="100" y="97" class="b" text-anchor="middle">traps pools</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">No sunlight,</text><text x="300" y="97" class="o" text-anchor="middle">no photosynthesis</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Oxygen</text><text x="500" y="97" class="a" text-anchor="middle">falls sharply</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#eps)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#eps)"/>
</svg>`},
{id:'response',title:'Saving oxygen',cap:'When oxygen falls, heart rate, breathing and energy use all drop, stretching the oxygen supply. Illustrative, after Routley et al. (2002).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Metabolic response to hypoxia">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="40" width="100" height="130" rx="6" class="ocf"/>
<rect x="350" y="105" width="100" height="65" rx="6" class="acf"/>
<text x="220" y="30" class="o" text-anchor="middle">Normal oxygen</text>
<text x="400" y="95" class="a" text-anchor="middle">Low oxygen</text>
<text x="310" y="192" class="s" text-anchor="middle">Energy use</text>
</svg>`}
],
terms:[
['Hypoxia tolerance','The ability to survive conditions with very little oxygen.']
],
quiz:[
{q:'Why does oxygen fall in reef pools at night?',o:['The water boils','Respiration continues but photosynthesis stops','Sharks breathe it all','Rain dilutes it'],a:1,e:'No sunlight for photosynthesis.'},
{q:'How does the epaulette shark make its oxygen last?',o:['By swimming faster','By lowering its energy use','By breathing air','By growing gills'],a:1,e:'Metabolic depression.'},
{q:'How does it move between pools?',o:['It glides','It walks on its fins','It jumps','It is carried by birds'],a:1,e:'Muscular paddle-like fins.'}
],
refs:[
'Wise, G., Mulvey, J.M. &amp; Renshaw, G.M.C. (1998). Hypoxia tolerance in the epaulette shark (<i>Hemiscyllium ocellatum</i>). <i>Journal of Experimental Zoology</i> 281.',
'Routley, M.H., Nilsson, G.E. &amp; Renshaw, G.M.C. (2002). Exposure to hypoxia primes the respiratory and metabolic responses of the epaulette shark to progressive hypoxia. <i>Comparative Biochemistry and Physiology A</i> 131.'
]
});
