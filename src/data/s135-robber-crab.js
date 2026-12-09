SPECIES.push({
id:'robber-crab',name:'Robber crab',sci:'Birgus latro',group:'Crustaceans',family:'Coenobitidae',
iucn:'Vulnerable',epbc:'Not listed',
tagline:'The largest land-living arthropod, a giant crab that smells the air like an insect.',
summary:'The robber crab, or coconut crab, is a huge land hermit crab found on Christmas Island and other tropical islands. Adults can weigh about 4 kg and span close to a metre leg to leg. Its young start life in the sea, but adults live entirely on land and will drown if kept underwater. Stensmyr et al. (2005) found that its sense of smell works much like an insect\'s, letting it pick up airborne scents such as the odour of rotting food.',
stats:[['Mass','up to ~4 kg'],['Leg span','up to ~1 m'],['Breathing','Lung-like gill chamber'],['Lifespan','Several decades']],
range:[],
points:[[112.6,-13.2,'◄ Christmas Island, ~1,550 km NW of Exmouth']],
sections:[
{h:'Breathing air',figs:['lung'],html:`
<p>Robber crabs breathe air with a <span class="key">branchiostegal lung</span>: the lining of the gill chamber is folded and packed with blood vessels, so oxygen can be taken straight from the air. Their gills are small and reduced. Greenaway (2003) described this as one of the most complete shifts to land breathing among crabs. The downside is that adults cannot survive long underwater.</p>`},
{h:'An insect-like nose',figs:['smell'],html:`
<p>Crabs that live in water detect dissolved chemicals. Smelling in air is harder. Stensmyr et al. (2005) recorded from robber crab <span class="key">antennules</span> and found they respond to airborne odours, including carbon dioxide and smells given off by rotting food. The antennules carry rows of fine sensory hairs (aesthetascs) and the crab flicks them, much as insects move their antennae. This helps it find fruit, carrion and coconuts from a distance.</p>`},
{h:'From sea to shell to land',html:`
<p>Females release eggs into the sea, where larvae drift for several weeks. Young crabs then come ashore and, like other hermit crabs, protect their soft abdomen inside an empty snail shell. As they grow, they harden their abdomen and give up the shell, living exposed on land. Growth is slow, and large adults may be decades old, so populations recover slowly from harvesting.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Branchiostegal lung',text:'Gill chamber lined for air breathing.'},
{type:'Physiological',title:'Airborne smell',text:'Antennules detect odours in air.'},
{type:'Behavioural',title:'Antennule flicking',text:'Samples the air like an insect.'},
{type:'Structural',title:'Huge claws',text:'Strong enough to crack coconuts.'},
{type:'Behavioural',title:'Shell use when young',text:'Juveniles shelter in snail shells.'},
{type:'Behavioural',title:'Sea-going larvae',text:'Eggs are released into the ocean.'}
],
diagrams:[
{id:'lung',title:'Gills versus a branchiostegal lung',cap:'In water crabs, gills do most of the breathing. In the robber crab, a folded, blood-rich lining of the gill chamber takes oxygen from air. After Greenaway (2003). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Gill chamber comparison">
<rect x="30" y="30" width="250" height="130" rx="14" class="blf"/>
<text x="155" y="60" class="b" text-anchor="middle">Water crab</text>
<text x="155" y="95" class="s" text-anchor="middle">large gills</text>
<text x="155" y="120" class="s" text-anchor="middle">oxygen from water</text>
<rect x="320" y="30" width="250" height="130" rx="14" class="acf"/>
<text x="445" y="60" class="a" text-anchor="middle">Robber crab</text>
<text x="445" y="95" class="s" text-anchor="middle">small gills + folded lining</text>
<text x="445" y="120" class="s" text-anchor="middle">oxygen from air</text>
</svg>`},
{id:'smell',title:'Smelling in air',cap:'Odours in the air reach sensory hairs on the flicking antennules, guiding the crab to food. After Stensmyr et al. (2005). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Airborne odour detection">
<defs><marker id="rbc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Rotting fruit</text><text x="100" y="102" class="s" text-anchor="middle">odour in air</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Antennules</text><text x="300" y="102" class="s" text-anchor="middle">flicking, sensory hairs</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Crab finds food</text><text x="500" y="102" class="s" text-anchor="middle">from a distance</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#rbc)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#rbc)"/>
</svg>`}
],
terms:[
['Branchiostegal lung','A gill chamber whose folded, blood-rich lining takes oxygen from air, used by land crabs.'],
['Antennules','The first, smaller pair of antennae in crustaceans, used mainly for smell.']
],
quiz:[
{q:'How do adult robber crabs breathe?',o:['Through large gills in water','With a branchiostegal lung in air','Through their skin','They hold their breath'],a:1,e:'Greenaway (2003).'},
{q:'What did Stensmyr et al. (2005) find about the robber crab\'s smell?',o:['It cannot smell','It detects airborne odours, like an insect','It only smells underwater','It smells with its legs'],a:1,e:'Antennules respond to odours in air.'},
{q:'Where do robber crab larvae develop?',o:['In the sea','In burrows','In coconuts','In freshwater pools'],a:0,e:'Adults release eggs into the ocean.'}
],
refs:[
'Stensmyr, M.C., Erland, S., Hallberg, E., Wallén, R., Greenaway, P. &amp; Hansson, B.S. (2005). Insect-like olfactory adaptations in the terrestrial giant robber crab. <i>Current Biology</i> 15: 116–121.',
'Greenaway, P. (2003). Terrestrial adaptations in the Anomura (Crustacea: Decapoda). <i>Memoirs of Museum Victoria</i> 60: 13–26.'
]
});
