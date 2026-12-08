SPECIES.push({
id:'blue-ringed-octopus',name:'Southern blue-ringed octopus',sci:'Hapalochlaena maculosa',group:'Marine invertebrates',family:'Octopodidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A golf-ball-sized octopus carrying enough tetrodotoxin to kill an adult human, advertised by rings that flash electric blue.',
summary:'Blue-ringed octopuses (genus Hapalochlaena) live in rock pools, reefs and seagrass around Australia. The southern blue-ringed octopus is found in temperate southern waters. They are small, shy, mostly nocturnal predators of crabs and shrimps whose saliva contains tetrodotoxin (TTX), a potent sodium channel blocker. When disturbed, they flash their iridescent blue rings as a warning.',
stats:[['Mantle length','~4–5 cm'],['Arm span','up to ~20 cm'],['Venom','tetrodotoxin (TTX)'],['Antivenom','none exists']],
range:[[[114.5,-28.5],[115.2,-33.5],[118,-35.3],[123,-34],[129,-31.7],[134,-32.6],[136,-35],[138.5,-35.8],[140.5,-38],[144,-38.6],[146.5,-39],[148.5,-37.8],[147.8,-37.5],[144,-37.6],[140,-37.3],[138,-34.5],[135,-33.8],[130,-31.5],[124,-33.5],[118.5,-34.6],[115.4,-32.8],[114.8,-29.5]],[[144.6,-40.7],[148.3,-40.8],[148.3,-43.3],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Tetrodotoxin',figs:['ttx'],html:`
<p>The venom of blue-ringed octopuses contains <span class="key">tetrodotoxin</span> (TTX), the same toxin found in pufferfish. It was identified in the salivary gland of <i>H. maculosa</i> by Sheumack and colleagues (1978). TTX binds to the outer pore of <span class="key">voltage-gated sodium channels</span> in nerve and muscle cell membranes and blocks the inflow of sodium ions. Without that inflow, an <span class="key">action potential</span> cannot fire, so nerve signals stop.</p>
<p>In a human, a bite is often painless. Within minutes, numbness around the mouth is followed by progressive weakness and then paralysis of the breathing muscles. The victim may remain conscious. There is no <span class="key">antivenom</span>. Australian first aid guidelines recommend a pressure immobilisation bandage, then continuous rescue breathing or mechanical ventilation until the toxin is cleared from the body, usually within a day. People who receive ventilation in time generally recover fully.</p>
<p>TTX is concentrated in the <span class="key">posterior salivary glands</span> but also occurs in the arms, mantle and eggs (Williams &amp; Caldwell 2009). The octopus delivers it by biting with its beak and releasing saliva into the wound. In nature the venom is used mainly to subdue crabs. Whether the octopus makes TTX itself or acquires it from symbiotic bacteria is still debated.</p>`},
{h:'Why the octopus is not poisoned',html:`
<p>An animal that carries a nerve toxin must avoid poisoning itself. In TTX-bearing animals, including blue-ringed octopuses, small amino-acid changes in the pore of the sodium channel stop TTX from binding, a form of <span class="key">target-site resistance</span>. The octopus\'s own nerves keep working while its prey\'s nerves are blocked.</p>`},
{h:'Flashing blue rings',figs:['rings'],html:`
<p>The blue rings are a textbook example of <span class="key">aposematism</span>: a conspicuous warning signal that advertises a defence. At rest the rings are dull and partly hidden. When threatened, the octopus darkens the skin around each ring with <span class="key">chromatophores</span> and the rings flash bright blue within a fraction of a second.</p>
<p>Mäthger and colleagues (2012) showed how. Each ring contains stacked <span class="key">iridophores</span>, cells holding thin reflecting plates that work as a <span class="key">multilayer reflector</span> and return blue-green light by constructive interference. These reflectors are always "on". Muscles under the ring control what is visible: relaxed, the surrounding skin covers the ring; contracted, the skin is pulled back and the reflectors are exposed. A dark pigmented ring around each blue ring increases contrast.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Life history',html:`
<p>Blue-ringed octopuses are short-lived, maturing and dying in about a year. The female lays a single batch of eggs and broods them, in <i>H. maculosa</i> holding them in her arms under the web rather than attaching them to rock. She does not feed during brooding and dies soon after the young hatch. The eggs already contain TTX, so the young are protected from the start. In the southern species, hatchlings are large and crawl away as miniature adults without a drifting planktonic stage, so populations stay local.</p>`}
],
adaptations:[
{type:'Physiological',title:'Tetrodotoxin venom',text:'Blocks sodium channels in prey nerves, causing rapid paralysis of crabs.'},
{type:'Physiological',title:'Toxin-resistant sodium channels',text:'Changes in the channel pore stop TTX binding in the octopus\'s own nerves.'},
{type:'Structural',title:'Iridophore multilayer reflectors',text:'Stacked reflecting plates produce the brilliant blue of the rings.'},
{type:'Behavioural',title:'Warning flash',text:'Muscles expose the rings and chromatophores darken the surround when threatened.'},
{type:'Behavioural',title:'Egg brooding',text:'The female carries her eggs in her arms and guards them until they hatch.'},
{type:'Structural',title:'Beak and salivary papilla',text:'A parrot-like beak pierces prey shells and saliva is released into the wound.'}
],
diagrams:[
{id:'ttx',title:'How tetrodotoxin blocks a nerve signal',cap:'Left: a voltage-gated sodium channel opens and sodium ions flow in, firing an action potential. Right: a TTX molecule plugs the outer pore, so sodium cannot enter and the nerve falls silent. Schematic.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Tetrodotoxin blocking a sodium channel">
<defs><marker id="bra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="130" width="540" height="40" class="dim"/>
<text x="40" y="120" class="s">Outside cell</text><text x="40" y="196" class="s">Inside cell</text>
<rect x="130" y="122" width="26" height="56" rx="8" class="blf"/><rect x="186" y="122" width="26" height="56" rx="8" class="blf"/>
<circle cx="171" cy="80" r="7" class="acf"/><circle cx="148" cy="96" r="7" class="acf"/>
<path class="ac" d="M171,96 L171,215" marker-end="url(#bra)"/>
<text x="210" y="86" class="a">Na+ flows in</text><text x="120" y="244" class="h">Channel open</text><text x="120" y="262" class="s">nerve fires</text>
<rect x="390" y="122" width="26" height="56" rx="8" class="blf"/><rect x="446" y="122" width="26" height="56" rx="8" class="blf"/>
<path d="M418,112 L444,112 L444,138 L431,148 L418,138 Z" fill="rgba(255,107,122,.55)" stroke="#ff6b7a"/>
<circle cx="408" cy="80" r="7" class="acf"/><circle cx="455" cy="70" r="7" class="acf"/>
<text x="476" y="104" class="o">TTX plugs</text><text x="476" y="120" class="o">the pore</text>
<text x="380" y="244" class="h">Channel blocked</text><text x="380" y="262" class="s">no action potential</text>
</svg>`},
{id:'rings',title:'How the rings flash',cap:'Each ring holds stacked iridophores whose thin reflecting plates return blue light by interference. At rest, skin folds partly cover the ring. When the octopus is alarmed, muscles pull the covering skin aside and chromatophores darken the surround, so the ring flashes. Based on Mäthger et al. (2012).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Blue ring display mechanism">
<text x="140" y="32" class="h" text-anchor="middle">At rest</text><text x="440" y="32" class="h" text-anchor="middle">Alarmed</text>
<ellipse cx="140" cy="120" rx="70" ry="50" fill="rgba(255,162,74,.25)" stroke="var(--oc)"/>
<ellipse cx="140" cy="120" rx="32" ry="22" fill="none" stroke="#7fb8ff" stroke-width="5" opacity=".35"/>
<path d="M95,110 Q140,92 185,110 L185,130 Q140,148 95,130 Z" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/>
<ellipse cx="440" cy="120" rx="70" ry="50" fill="rgba(40,24,10,.9)" stroke="var(--oc)"/>
<ellipse cx="440" cy="120" rx="32" ry="22" fill="none" stroke="#7fb8ff" stroke-width="9"/>
<text x="40" y="200" class="s">Skin folds cover the ring;</text><text x="40" y="218" class="s">pale background</text>
<text x="330" y="200" class="b">Muscles expose iridophores</text><text x="330" y="218" class="s">dark chromatophore surround</text>
<text x="300" y="258" class="s" text-anchor="middle">Iridophore plates: stacked layers reflect blue by interference</text>
</svg>`}
],
terms:[
['Tetrodotoxin (TTX)','A small, heat-stable neurotoxin that blocks voltage-gated sodium channels; found in blue-ringed octopuses, pufferfish and some newts.'],
['Voltage-gated sodium channel','A membrane protein that opens when a cell is depolarised, letting sodium ions in to generate an action potential.'],
['Action potential','The brief, self-propagating electrical impulse that carries signals along nerve and muscle cells.'],
['Posterior salivary glands','Paired glands in cephalopods that produce the venomous saliva.'],
['Target-site resistance','Resistance to a toxin caused by a change in the molecule the toxin normally binds to.'],
['Aposematism','Conspicuous colouring or signals that warn predators an animal is dangerous or distasteful.'],
['Chromatophores','Pigment-containing organs in cephalopod skin, expanded and contracted by muscles to change colour quickly.'],
['Iridophores','Cells containing stacks of thin reflecting platelets that produce structural (iridescent) colour.'],
['Multilayer reflector','A stack of thin layers of alternating refractive index that strongly reflects particular wavelengths through constructive interference.']
],
quiz:[
{q:'What does tetrodotoxin block?',o:['Potassium channels','Voltage-gated sodium channels','Acetylcholine receptors','Calcium pumps'],a:1,e:'TTX plugs the outer pore of voltage-gated sodium channels, so action potentials cannot fire.'},
{q:'What is the correct first aid for a blue-ringed octopus bite?',o:['Antivenom','Pressure immobilisation and rescue breathing until help arrives','Hot water','Vinegar'],a:1,e:'There is no antivenom; breathing support keeps the victim alive until the toxin clears.'},
{q:'How do the rings produce their blue colour?',o:['Blue pigment','Bioluminescence','Multilayer reflectors in iridophores','Bacteria'],a:2,e:'Structural colour from stacked reflecting plates (Mäthger et al. 2012).'},
{q:'How are the rings "switched on"?',o:['Nerves light them up','Muscles uncover the reflectors and chromatophores darken the surround','Blood flow','The rings grow'],a:1,e:'The reflectors are always reflective; muscle action controls exposure.'},
{q:'The blue rings are an example of:',o:['Camouflage','Aposematism','Mimicry of a plant','Thermoregulation'],a:1,e:'A warning signal advertising a dangerous defence.'}
],
refs:[
'Sheumack, D.D., Howden, M.E.H., Spence, I. &amp; Quinn, R.J. (1978). Maculotoxin: a neurotoxin from the venom glands of the octopus <i>Hapalochlaena maculosa</i> identified as tetrodotoxin. <i>Science</i> 199: 188–189.',
'Williams, B.L. &amp; Caldwell, R.L. (2009). Intra-organismal distribution of tetrodotoxin in two species of blue-ringed octopuses (<i>Hapalochlaena fasciata</i> and <i>H. lunulata</i>). <i>Toxicon</i> 54: 345–353.',
'Mäthger, L.M., Bell, G.R.R., Kuzirian, A.M., Allen, J.J. &amp; Hanlon, R.T. (2012). How does the blue-ringed octopus (<i>Hapalochlaena lunulata</i>) flash its blue rings? <i>Journal of Experimental Biology</i> 215: 3752–3757.',
'Hanlon, R.T. &amp; Messenger, J.B. (2018). <i>Cephalopod Behaviour</i>, 2nd edn. Cambridge University Press.'
]
});
