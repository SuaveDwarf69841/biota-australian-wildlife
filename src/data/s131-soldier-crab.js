SPECIES.push({
id:'soldier-crab',name:'Light-blue soldier crab',sci:'Mictyris longicarpus',group:'Crustaceans',family:'Mictyridae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A blue crab that walks forwards in huge armies at low tide and corkscrews into the sand.',
summary:'Soldier crabs live on sheltered sandy and muddy beaches of eastern and northern Australia. At low tide thousands emerge and march across the flats in dense "armies". Unlike most crabs they walk forwards. When threatened or as the tide returns, they disappear by screwing themselves into the sand. Cameron (1966) described their emergence, feeding and burrowing behaviour in detail.',
stats:[['Body width','up to ~2.5 cm'],['Movement','Walks forwards'],['Active','Low tide'],['Diet','Detritus and microbes in sand']],
range:[],
points:[[153.1,-27.3,'Moreton Bay'],[151.2,-33.0,'NSW coast'],[146.8,-19.2,'Townsville']],
sections:[
{h:'Corkscrewing into the sand',figs:['dig'],html:`
<p>Soldier crabs burrow with a rotating motion: the legs on one side dig while the legs on the other side push backwards, so the crab spins down into the sand like a corkscrew. Cameron (1966) described how they can vanish in seconds. Underground they seal themselves in a pocket of air and wait out the high tide, emerging again a few hours before the next low tide.</p>`},
{h:'Eating the beach',figs:['feed'],html:`
<p>Soldier crabs are <span class="key">deposit feeders</span>. They scoop sand into their mouthparts, sort out diatoms, bacteria, nematodes and organic detritus, and drop the cleaned sand as small round pellets. Large populations rework huge amounts of sand each tide, so their pellets cover the flats after an army passes.</p>`},
{h:'Armies and walking forwards',html:`
<p>Most crabs walk sideways, but soldier crabs have legs arranged to walk forwards, helping them march quickly across open sand. Large groups of mostly males move together at low tide; grouping may reduce the risk to any one crab from birds. On emerging they also perform an unusual grooming routine, falling onto their backs to shake off sand.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Corkscrew burrowing',text:'Spins down into sand.'},
{type:'Structural',title:'Forward walking',text:'Legs suited to walking forwards.'},
{type:'Behavioural',title:'Tidal timing',text:'Emerges only around low tide.'},
{type:'Behavioural',title:'Deposit feeding',text:'Sorts food from sand.'},
{type:'Behavioural',title:'Armies',text:'Moves in large groups.'},
{type:'Behavioural',title:'Air pocket',text:'Waits out high tide underground.'}
],
diagrams:[
{id:'dig',title:'Spinning into the sand',cap:'Legs on one side dig while the other side pushes back, rotating the crab downwards. After Cameron (1966). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Corkscrew burrowing">
<path class="ln" d="M20,60 L580,60"/><text x="30" y="50" class="s">Sand surface</text>
<path class="ac" d="M300,60 Q340,80 300,100 Q260,120 300,140 Q340,160 300,180" stroke-width="3" fill="none"/>
<ellipse cx="300" cy="74" rx="22" ry="12" class="blf"/>
<text x="360" y="130" class="a">Rotating descent</text>
</svg>`},
{id:'feed',title:'Sorting food from sand',cap:'Sand is scooped to the mouthparts, food is sorted out, and cleaned sand is dropped as pellets. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Deposit feeding">
<defs><marker id="sdc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="60" rx="10" class="ocf"/><text x="100" y="85" class="o" text-anchor="middle">Sand scooped</text>
<rect x="220" y="50" width="160" height="60" rx="10" class="acf"/><text x="300" y="78" class="a" text-anchor="middle">Mouthparts sort</text><text x="300" y="98" class="s" text-anchor="middle">diatoms, detritus</text>
<rect x="420" y="50" width="160" height="60" rx="10" class="blf"/><text x="500" y="85" class="b" text-anchor="middle">Sand pellets</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#sdc)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#sdc)"/>
</svg>`}
],
terms:[
['Deposit feeders','Animals that feed on organic particles and microbes mixed in sediment.']
],
quiz:[
{q:'How do soldier crabs burrow?',o:['Straight down with claws','Corkscrewing by rotating','They do not burrow','By jumping'],a:1,e:'Cameron (1966).'},
{q:'Which direction do soldier crabs walk?',o:['Sideways','Forwards','Backwards only','They cannot walk'],a:1,e:'Unusual among crabs.'},
{q:'What are the small sand balls on the beach?',o:['Eggs','Feeding pellets of cleaned sand','Droppings of birds','Shells'],a:1,e:'They are deposit feeders.'}
],
refs:[
'Cameron, A.M. (1966). Some aspects of the behaviour of the soldier crab, <i>Mictyris longicarpus</i>. <i>Pacific Science</i> 20: 224–234.',
'Poore, G.C.B. (2004). <i>Marine Decapod Crustacea of Southern Australia: A Guide to Identification</i>. CSIRO Publishing, Melbourne.'
]
});
