SPECIES.push({
id:'bluebottle',name:'Bluebottle',sci:'Physalia sp.',group:'Marine invertebrates',family:'Physaliidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Not one animal but a floating colony, sailing on the wind and trailing stinging tentacles.',
summary:'Bluebottles drift at the ocean surface and often wash up on Australian beaches in summer, stinging many swimmers. A bluebottle is a siphonophore: a colony of specialised individuals, called zooids, that act together as one organism. A gas-filled float with a crest acts as a sail. Lee, Schaeffer and Groeskamp (2021) modelled how the wind drives bluebottles and how mirror-image sails make some drift left and others right of the wind.',
stats:[['Float length','~2–10 cm'],['Tentacles','Up to several metres'],['Movement','Wind-driven drift'],['Body plan','Colony of zooids']],
range:[],
points:[[115.6,-32.0,'Perth coast'],[153.5,-28.0,'Gold Coast'],[151.3,-33.9,'Sydney']],
sections:[
{h:'A colony that acts as one',figs:['colony'],html:`
<p>A bluebottle is a <span class="key">siphonophore</span>, built from many <span class="key">zooids</span> that each do one job. One forms the gas-filled float, others are long tentacles armed with stinging cells that catch fish and shrimp, others digest the food, and others reproduce. Because the zooids cannot survive alone, the colony behaves as a single animal.</p>`},
{h:'Left- and right-handed sails',figs:['sail'],html:`
<p>The float's crest works as a sail, and the long tentacles act like a sea anchor, so the bluebottle sails at an angle to the wind rather than straight downwind. Floats come in mirror-image forms. Lee et al. (2021) note that left-handed bluebottles sail to the right of the wind and right-handed ones to the left, so a given wind pushes at most half of a population toward the shore. This may spread risk so that whole populations are not stranded together.</p>`},
{h:'Stinging tentacles',html:`
<p>The fishing tentacles are packed with cells containing a <span class="key">nematocyst</span>, which fires a tiny harpoon and injects venom on contact, paralysing small fish. The tentacles contract to lift prey to the feeding zooids. Detached tentacles on the beach can still sting.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Gas-filled float',text:'Keeps the colony at the surface.'},
{type:'Structural',title:'Crested sail',text:'Catches the wind.'},
{type:'Structural',title:'Mirror-image forms',text:'Left- and right-handed sails split drift.'},
{type:'Structural',title:'Stinging tentacles',text:'Nematocysts paralyse prey.'},
{type:'Physiological',title:'Division of labour',text:'Zooids specialise for feeding, catching, breeding.'},
{type:'Behavioural',title:'Tentacle contraction',text:'Lifts prey to feeding zooids.'}
],
diagrams:[
{id:'colony',title:'Jobs within the colony',cap:'Different zooids form the float, catch prey, digest and reproduce. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Bluebottle colony parts">
<ellipse cx="300" cy="50" rx="110" ry="28" class="blf"/><text x="300" y="56" class="b" text-anchor="middle">Float and sail</text>
<path class="ac" d="M230,78 L220,200 M260,78 L262,190 M300,78 L305,205 M340,78 L350,195" stroke-width="2"/>
<rect x="390" y="90" width="150" height="36" rx="8" class="ocf"/><text x="465" y="113" class="o" text-anchor="middle">Feeding zooids</text>
<rect x="390" y="140" width="150" height="36" rx="8" class="ocf"/><text x="465" y="163" class="o" text-anchor="middle">Reproductive zooids</text>
<text x="200" y="215" class="a" text-anchor="end">Stinging tentacles</text>
</svg>`},
{id:'sail',title:'Mirror-image sailors',cap:'Left-handed floats drift to the right of the wind and right-handed floats to the left, so only part of a population is blown ashore. After Lee et al. (2021). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sail handedness and drift">
<defs><marker id="blw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac2)"/></marker><marker id="blx" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path d="M300,190 L300,60" stroke="var(--ac2)" stroke-width="3" fill="none" marker-end="url(#blw)"/><text x="300" y="208" class="b" text-anchor="middle">Wind</text>
<path class="ac" d="M300,170 L180,60" marker-end="url(#blx)"/><path class="ac" d="M300,170 L420,60" marker-end="url(#blx)"/>
<text x="170" y="45" class="a" text-anchor="middle">Right-handed</text><text x="430" y="45" class="a" text-anchor="middle">Left-handed</text>
</svg>`}
],
terms:[
['Siphonophore','A colonial cnidarian made of many specialised zooids that function together as one organism.'],
['Zooids','The individual units of a colonial animal, each usually specialised for one task.']
],
quiz:[
{q:'What is a bluebottle?',o:['A single jellyfish','A colony of specialised zooids','A fish','A plant'],a:1,e:'It is a siphonophore.'},
{q:'Why do bluebottles not all wash ashore together?',o:['They swim against the wind','Mirror-image sails drift left or right of the wind','They sink at night','They migrate'],a:1,e:'Lee et al. (2021).'},
{q:'What do nematocysts do?',o:['Store gas','Inject venom','Digest food','Make eggs'],a:1,e:'They fire a tiny harpoon.'}
],
refs:[
'Lee, D., Schaeffer, A. &amp; Groeskamp, S. (2021). Drifting dynamics of the bluebottle (<i>Physalia physalis</i>). <i>Ocean Science</i> 17: 1341–1351.'
]
});
