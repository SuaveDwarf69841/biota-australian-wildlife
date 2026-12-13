SPECIES.push({
id:'stonefish',name:'Estuarine stonefish',sci:'Synanceia horrida',group:'Fish',family:'Synanceiidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A fish that looks exactly like a rock, until you step on its venomous spines.',
summary:'The estuarine stonefish lives on mud, rubble and reef flats along the tropical coasts of northern Australia. Its lumpy, warty skin, dull colours and habit of lying perfectly still make it almost impossible to tell from a rock. It ambushes small fish and shrimp that swim too close. Along its back it carries 13 sharp spines, each with venom glands, used purely for defence. Poh and colleagues (1991) purified stonustoxin, the main lethal protein in its venom, and Saggiomo and colleagues (2021) reviewed how the venom works and how stings are treated.',
stats:[['Length','up to about 40 cm'],['Dorsal spines','13, each venomous'],['Hunting','Ambush and suction'],['Habitat','Estuaries, reef flats']],
range:[],
points:[[114.2,-21.9,'Exmouth Gulf'],[131.5,-14.2,'Top End coast'],[145.8,-16.9,'Cairns'],[153.1,-27.2,'Moreton Bay']],
sections:[
{h:'Hiding in plain sight',figs:['ambush'],html:`
<p>The stonefish is a master of <span class="key">crypsis</span>. Its skin is covered in warts and flaps, it often gathers a coat of algae and silt, and its mottled brown, grey and orange colours match the rocks around it. It can lie half-buried for hours. When a small fish or shrimp drifts within reach, it uses <span class="key">ambush predation</span>: the huge mouth snaps open in a fraction of a second, and <span class="key">suction feeding</span> pulls the prey in before it can react.</p>`},
{h:'Spines for defence',figs:['spine'],html:`
<p>The venom is not used to catch food. It is a defence against predators such as sharks and rays. Each of the 13 dorsal spines has a pair of venom glands lying in grooves along its sides, wrapped in a thin sheath. When something presses down on a spine, the sheath is pushed back, the glands are squeezed, and venom runs up the grooves into the wound (Saggiomo et al. 2021).</p>`},
{h:'A powerful toxin',html:`
<p>Poh and colleagues (1991) isolated <span class="key">stonustoxin</span>, a large protein that is the main lethal factor in the venom. It is a <span class="key">pore-forming toxin</span>: it punches holes in cell membranes, causing intense pain, swelling and effects on the heart and blood pressure. Many venom proteins are damaged by heat, which is why hot-water immersion is widely used to ease the pain of a sting, along with medical care and antivenom for serious cases (Saggiomo et al. 2021).</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Warty, rock-like skin',text:'Blends into reef and mud.'},
{type:'Behavioural',title:'Motionless waiting',text:'Lies still for hours.'},
{type:'Structural',title:'Upturned huge mouth',text:'Suction strike on prey.'},
{type:'Structural',title:'Venomous spines',text:'13 dorsal spines with glands.'},
{type:'Physiological',title:'Stonustoxin',text:'Pore-forming venom protein.'},
{type:'Structural',title:'Grooved spine sheath',text:'Pressure pushes venom in.'}
],
diagrams:[
{id:'spine',title:'How a spine injects venom',cap:'Pressure on the spine pushes back the sheath, squeezes the paired venom glands and drives venom along grooves into the wound. Schematic, after Saggiomo et al. (2021).',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Stonefish venom spine">
<defs><marker id="stf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path d="M300,20 L285,190 L315,190 Z" class="blf"/>
<ellipse cx="282" cy="140" rx="12" ry="34" class="ocf"/><ellipse cx="318" cy="140" rx="12" ry="34" class="ocf"/>
<path class="ac" d="M300,215 L300,198" marker-end="url(#stf)"/>
<path class="ac" d="M270,100 L292,40" marker-end="url(#stf)"/>
<text x="150" y="60" class="b" text-anchor="middle">Sharp spine tip</text>
<text x="150" y="140" class="o" text-anchor="middle">Venom gland</text>
<text x="450" y="80" class="a" text-anchor="middle">Venom flows</text>
<text x="450" y="102" class="a" text-anchor="middle">up grooves</text>
<text x="450" y="185" class="s" text-anchor="middle">Pressure from a foot</text>
</svg>`},
{id:'ambush',title:'Ambush from the seabed',cap:'Camouflaged and still, the stonefish waits until prey is close, then opens its mouth so fast that water and prey are sucked in. Conceptual sequence.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Stonefish ambush sequence">
<defs><marker id="stg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Lies still,</text><text x="100" y="97" class="b" text-anchor="middle">camouflaged</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Prey swims</text><text x="300" y="97" class="o" text-anchor="middle">within reach</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Mouth opens,</text><text x="500" y="97" class="a" text-anchor="middle">suction strike</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#stg)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#stg)"/>
</svg>`}
],
terms:[
['Crypsis','Avoiding detection by blending into the background through colour, texture, shape or stillness.'],
['Stonustoxin','The main lethal protein in stonefish venom; a pore-forming toxin that damages cell membranes.']
],
quiz:[
{q:'What does the stonefish mainly use its venom for?',o:['Catching prey','Defence against predators','Digesting food','Attracting mates'],a:1,e:'Prey is caught by suction, not venom.'},
{q:'How many venomous dorsal spines does it have?',o:['3','7','13','30'],a:2,e:'Each spine has paired glands.'},
{q:'How does stonustoxin harm cells?',o:['It blocks sodium channels','It forms pores in cell membranes','It clots blood','It dissolves bone'],a:1,e:'Poh et al. (1991); Saggiomo et al. (2021).'}
],
refs:[
'Poh, C.H., Yuen, R., Khoo, H.E., Chung, M., Gwee, M. &amp; Gopalakrishnakone, P. (1991). Purification and partial characterization of stonustoxin (lethal factor) from <i>Synanceja horrida</i> venom. <i>Comparative Biochemistry and Physiology B</i> 99: 793–798.',
'Saggiomo, S.L.A., Firth, C., Wilson, D.T., Seymour, J., Miles, J.J. &amp; Wong, Y. (2021). The geographic distribution, venom components, pathology and treatments of stonefish (<i>Synanceia</i> spp.) venom. <i>Marine Drugs</i> 19: 302.'
]
});
