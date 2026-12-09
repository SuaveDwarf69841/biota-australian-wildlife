SPECIES.push({
id:'peacock-mantis-shrimp',name:'Peacock mantis shrimp',sci:'Odontodactylus scyllarus',group:'Crustaceans',family:'Odontodactylidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A rainbow reef crustacean that punches so fast the water boils, and sees colours we can only imagine.',
summary:'The peacock mantis shrimp lives in burrows on tropical reefs, including the Great Barrier Reef and north-western Australia. It smashes snails and crabs with club-like limbs. Patek et al. (2004) filmed the strike at high speed and found it is driven by a spring-and-latch system, reaching speeds of over 20 m/s. The strike is so fast that it creates collapsing vapour bubbles, a second shock that hits the prey. Its eyes are among the most complex known, with many types of colour receptors and the ability to detect polarised light (Marshall 1988).',
stats:[['Length','up to ~18 cm'],['Strike speed','up to ~23 m/s'],['Colour receptors','12 or more types'],['Home','Reef burrows']],
range:[],
points:[[147.0,-18.0,'Great Barrier Reef'],[121.5,-16.5,'Kimberley coast']],
sections:[
{h:'A spring-loaded punch',figs:['strike'],html:`
<p>Muscles alone cannot move a limb this fast. Patek et al. (2004) showed that the mantis shrimp first contracts its muscles slowly to compress a saddle-shaped spring in the limb, while a latch holds it in place. When the latch releases, stored energy whips the club forward in a few thousandths of a second. This kind of <span class="key">power amplification</span> lets a small animal deliver a blow strong enough to crack shells.</p>`},
{h:'Water that boils',figs:['strike'],html:`
<p>The club moves so fast that pressure in the water behind it drops, forming vapour bubbles. When these bubbles collapse they release a burst of energy, a process called <span class="key">cavitation</span>. Patek et al. (2004) found the prey is hit twice: once by the club and again by the collapsing bubbles. The club itself is built from layered, mineralised material that resists cracking.</p>`},
{h:'Super-powered eyes',figs:['eyes'],html:`
<p>Each eye sits on a mobile stalk and is split into three regions, so a single eye can judge depth. Marshall (1988) described a middle band of specialised rows of <span class="key">ommatidia</span> carrying many classes of colour receptors, plus receptors for ultraviolet and polarised light. Humans have three colour receptor types; the mantis shrimp has twelve or more. These eyes help it spot prey, rivals and signals on colourful patches of other mantis shrimps.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Saddle spring and latch',text:'Stores energy for the strike.'},
{type:'Physiological',title:'Cavitation strike',text:'Bubbles hit the prey a second time.'},
{type:'Structural',title:'Hardened club',text:'Layered, crack-resistant.'},
{type:'Structural',title:'Complex eyes',text:'Many colour receptor types.'},
{type:'Physiological',title:'Polarisation vision',text:'Detects polarised light.'},
{type:'Behavioural',title:'Burrow living',text:'Ambushes and retreats.'}
],
diagrams:[
{id:'strike',title:'Spring, latch, release',cap:'Slow muscle contraction loads a spring held by a latch. Release fires the club, and collapsing cavitation bubbles add a second impact. After Patek et al. (2004). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Mantis shrimp strike mechanism">
<defs><marker id="msp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Load spring</text><text x="100" y="102" class="s" text-anchor="middle">latch holds</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Latch releases</text><text x="300" y="102" class="s" text-anchor="middle">club at ~23 m/s</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Double hit</text><text x="500" y="102" class="s" text-anchor="middle">club + bubbles</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#msp)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#msp)"/>
</svg>`},
{id:'eyes',title:'Colour receptors compared',cap:'Humans have three types of colour receptor; mantis shrimps have twelve or more, plus polarisation detectors. After Marshall (1988). Simplified.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Colour receptor comparison">
<path class="ln" d="M150,150 L560,150"/>
<rect x="160" y="50" width="70" height="30" rx="6" class="blf"/><text x="130" y="70" class="s" text-anchor="end">Human: 3</text>
<rect x="160" y="100" width="380" height="30" rx="6" class="acf"/><text x="130" y="120" class="s" text-anchor="end">Mantis: 12+</text>
<text x="350" y="40" class="a" text-anchor="middle">Colour receptor types</text>
</svg>`}
],
terms:[
['Power amplification','Storing energy slowly in a spring and releasing it quickly to produce a faster movement than muscles alone allow.'],
['Cavitation','The formation and violent collapse of vapour bubbles in a liquid where pressure drops very low.']
],
quiz:[
{q:'What powers the mantis shrimp\'s strike?',o:['Fast muscles only','A spring held by a latch','Water pressure','Gravity'],a:1,e:'Patek et al. (2004).'},
{q:'What is the second impact of a strike?',o:['The other claw','Collapsing cavitation bubbles','A tail flick','A bite'],a:1,e:'The water effectively boils.'},
{q:'How many colour receptor types do peacock mantis shrimps have?',o:['3','12 or more','1','None'],a:1,e:'Marshall (1988).'}
],
refs:[
'Patek, S.N., Korff, W.L. &amp; Caldwell, R.L. (2004). Deadly strike mechanism of a mantis shrimp. <i>Nature</i> 428: 819–820.',
'Marshall, N.J. (1988). A unique colour and polarization vision system in mantis shrimps. <i>Nature</i> 333: 557–560.'
]
});
