SPECIES.push({
id:'box-jellyfish',name:'Australian box jellyfish',sci:'Chironex fleckeri',group:'Marine invertebrates',family:'Chirodropidae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'An actively swimming jellyfish with 24 eyes and millions of harpoon cells.',
summary:'The largest box jellyfish and one of the most venomous animals known. It lives in the coastal waters of tropical northern Australia, mainly from about October to May. Unlike most jellyfish, it swims purposefully and sees with complex eyes, and its tentacles carry millions of stinging cells that can kill a person within minutes.',
stats:[['Bell width','up to ~30 cm'],['Tentacles','up to ~15 per corner, ~3 m long'],['Eyes','24 (in 4 rhopalia)'],['Stinger season','~Oct–May']],
range:[[[121.5,-18.6],[123,-16.5],[125,-14.2],[129,-14.6],[130.4,-11.2],[137,-11.6],[136,-15.6],[140,-17.2],[141.5,-12.5],[142.5,-10.4],[145.5,-15],[146.6,-19],[149.5,-21.5],[152,-24.6],[151,-25.3],[148,-21.5],[145.3,-17.8],[143.6,-14.2],[141.3,-17.9],[136.5,-16.6],[132.5,-12.6],[129,-15.4],[124.5,-17.4],[122.5,-19.4]]],
sections:[
{h:'Cubozoan body plan',html:`
<p>Box jellyfish belong to the class <span class="key">Cubozoa</span>. The bell is cube-shaped, transparent and almost invisible in water. From each of the four lower corners hangs a muscular, fleshy arm, the <span class="key">pedalium</span>, which bears a bunch of up to about 15 tentacles, each able to extend to about 3 m. A shelf of tissue around the bell opening, the <span class="key">velarium</span>, narrows the opening so that bell contractions produce a stronger jet. This allows active swimming, fast enough to manoeuvre and to pursue prey, rather than drifting like most jellyfish.</p>
<p><i>Chironex</i> feeds mainly on prawns and small fish, which are stung, pulled up to the bell and passed into the stomach.</p>`},
{h:'Nematocysts: stinging cells',figs:['nemato'],html:`
<p>Each tentacle is covered with millions of <span class="key">nematocysts</span> (cnidae) held in cells called cnidocytes, arranged in rings. A nematocyst is a capsule containing a coiled, barbed thread under very high internal pressure. When the cnidocyte\'s trigger (cnidocil) is stimulated by touch and chemicals from prey, the capsule lid opens and the thread everts in microseconds, one of the fastest movements in biology, piercing skin and injecting venom. Each nematocyst fires only once.</p>
<p>The venom contains <span class="key">pore-forming proteins</span> (CfTX-1 and CfTX-2 and related toxins) that punch holes in cell membranes, causing potassium leakage, red cell lysis, intense pain and, in large stings, rapid cardiovascular collapse. Death can occur within minutes of a severe sting, especially in children.</p>
<p><b>First aid.</b> Pouring vinegar (4–6% acetic acid) on the stung area inactivates nematocysts that have not yet fired, preventing further envenoming; it does not relieve pain from venom already injected. Rubbing or washing with fresh water can trigger more nematocysts. Cardiopulmonary resuscitation may be needed. A CSL box jellyfish antivenom exists, but its benefit is debated. Stinger-resistant suits and stinger nets at patrolled beaches reduce risk.</p>`},
{h:'Rhopalia and 24 eyes',figs:['eye'],html:`
<p>On each of the four sides of the bell is a sensory club, a <span class="key">rhopalium</span>, hanging on a stalk. Each rhopalium carries a <b>statolith</b> (a heavy crystal of calcium sulfate) that keeps it hanging the same way up, and six eyes:</p>
<ul><li>an <b>upper lens eye</b> and a <b>lower lens eye</b>, each with a cornea, lens and retina, forming images (camera-type eyes);</li>
<li>two pairs of simpler <b>pit eyes</b> and <b>slit eyes</b> that detect light intensity.</li></ul>
<p>That gives 24 eyes in total, with no centralised brain: visual information is processed in a nerve ring and in neurons of each rhopalium. Box jellyfish use vision to avoid obstacles and to stay in suitable habitat. In the Caribbean box jellyfish <i>Tripedalia</i>, the upper lens eye always looks upward through the water surface, letting the animal see the mangrove canopy and stay near its prey-rich edge (Garm et al. 2011). <i>Chironex</i> is also known to avoid obstacles and to move toward or away from light.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Life cycle and season',html:`
<p>Like other cubozoans, <i>Chironex</i> has a <b>polyp</b> stage and a <b>medusa</b> stage. Polyps live attached to hard surfaces in estuaries and rivers. Each polyp transforms completely into a single young medusa (rather than budding off many, as in true jellyfish). In northern Australia, young medusae appear in coastal waters around the start of the wet season and grow rapidly, which is why the "stinger season" runs roughly from October to May. Adults die off by the end of the season.</p>`}
],
adaptations:[
{type:'Structural',title:'Nematocysts',text:'Explosive, single-use stinging capsules inject venom into prey within microseconds.'},
{type:'Physiological',title:'Pore-forming venom',text:'Rapidly immobilises prey (prawns and fish) that might otherwise damage the fragile tentacles.'},
{type:'Structural',title:'Velarium',text:'Narrows the bell opening to produce a strong jet for active swimming.'},
{type:'Structural',title:'Lens eyes',text:'Camera-type eyes on the rhopalia form images for navigation.'},
{type:'Structural',title:'Statolith',text:'A heavy crystal keeps each rhopalium oriented the same way.'},
{type:'Behavioural',title:'Obstacle avoidance',text:'Vision guides swimming around objects and toward suitable habitat.'}
],
diagrams:[
{id:'nemato',title:'How a nematocyst fires',cap:'Left: an undischarged nematocyst in its cnidocyte, with the coiled thread inside a pressurised capsule. Right: after triggering, the lid opens and the thread everts, piercing the target and delivering venom. Vinegar prevents undischarged nematocysts from firing.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Nematocyst firing diagram"><defs><marker id="bja" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<rect x="60" y="80" width="150" height="160" rx="30" class="lnf"/><ellipse class="acf" cx="135" cy="170" rx="45" ry="55"/>
<path class="ac" d="M135,130 c20,10 -20,20 0,30 c20,10 -20,20 0,30 c20,10 -20,20 0,30" stroke-width="1.8"/>
<line x1="150" y1="80" x2="160" y2="50" stroke="var(--oc)" stroke-width="2"/><text x="170" y="50" class="o">Cnidocil (trigger)</text>
<text x="60" y="262" class="s">Undischarged capsule</text>
<path class="oc" d="M240,160 L320,160" marker-end="url(#bja)" stroke-width="2.4"/><text x="235" y="148" class="o">microseconds</text>
<rect x="360" y="80" width="150" height="160" rx="30" class="lnf"/><ellipse class="acf" cx="435" cy="170" rx="45" ry="55" opacity=".5"/>
<path class="ac" d="M435,115 L435,30" stroke-width="2.4"/>${[40,55,70,85].map(y=>`<path d="M435,${y} l-8,8 M435,${y} l8,8" class="ac"/>`).join('')}
<rect x="340" y="10" width="200" height="22" fill="rgba(255,162,74,.18)" stroke="var(--oc)"/><text x="345" y="26" class="o" style="font-size:11px">Skin / prey</text>
<text x="425" y="66" class="a" text-anchor="end">Everted barbed</text><text x="425" y="84" class="a" text-anchor="end">thread</text><text x="360" y="262" class="s">Discharged: venom injected</text>
</svg>`},
{id:'eye',title:'A rhopalium: six eyes and a statolith',cap:'Each of the four rhopalia carries an upper and a lower lens eye (camera-type), two pit eyes and two slit eyes, plus a statolith that keeps the structure oriented. Schematic.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Rhopalium diagram">
<path class="ln" d="M300,20 L300,70" stroke-width="4"/><text x="315" y="45" class="s">Stalk from bell</text>
<ellipse class="lnf" cx="300" cy="160" rx="70" ry="95"/>
<circle class="acf" cx="300" cy="120" r="20"/><circle cx="300" cy="120" r="8" fill="var(--ac)"/><text x="400" y="110" class="a">Upper lens eye</text><line class="dim" x1="322" y1="118" x2="395" y2="106"/>
<circle class="acf" cx="300" cy="190" r="28"/><circle cx="300" cy="190" r="11" fill="var(--ac)"/><text x="400" y="200" class="a">Lower lens eye</text><line class="dim" x1="330" y1="192" x2="395" y2="196"/>
${[[262,90],[338,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" class="ocf"/>`).join('')}<text x="120" y="80" class="o">Pit eyes (pair)</text><line class="dim" x1="190" y1="78" x2="255" y2="88"/>
${[[255,150],[345,150]].map(([x,y])=>`<rect x="${x-3}" y="${y-10}" width="6" height="20" class="ocf"/>`).join('')}<text x="120" y="150" class="o">Slit eyes (pair)</text><line class="dim" x1="210" y1="146" x2="250" y2="150"/>
<polygon points="300,240 315,252 300,264 285,252" fill="#cfe9e4"/><text x="120" y="262" class="s">Statolith (orientation)</text><line class="dim" x1="250" y1="258" x2="284" y2="254"/>
</svg>`}
],
terms:[
['Cubozoa','The class of box jellyfish, with cube-shaped bells and complex eyes.'],
['Nematocyst','A stinging capsule with an eversible, often barbed thread, produced by a cnidocyte.'],
['Cnidocil','The trigger hair of a cnidocyte that initiates nematocyst discharge.'],
['Pedalium','A muscular arm at each corner of a box jellyfish bell from which tentacles arise.'],
['Velarium','A shelf around the bell opening of cubozoans that strengthens the swimming jet.'],
['Rhopalium','A sensory club bearing eyes and a statolith.'],
['Statolith','A dense crystal in a sensory organ that responds to gravity.'],
['Pore-forming toxin','A protein that inserts into cell membranes to create holes, causing leakage and cell death.']
],
quiz:[
{q:'What does vinegar do in box jellyfish first aid?',o:['Neutralises venom already injected','Inactivates nematocysts that have not yet fired','Relieves all pain','Dissolves tentacles'],a:1,e:'It stops further discharge; it does not reverse injected venom.'},
{q:'How many eyes does Chironex fleckeri have?',o:['2','8','24','None'],a:2,e:'Six eyes on each of four rhopalia.'},
{q:'What structure lets box jellyfish swim actively with a strong jet?',o:['Statolith','Velarium','Pedalium','Cnidocil'],a:1,e:'The velarium narrows the bell opening.'},
{q:'Why is there a stinger season in northern Australia?',o:['Jellyfish migrate from Asia','Medusae develop from estuarine polyps at the start of the wet season and die off later','Water is too salty in winter','Turtles eat them in winter'],a:1,e:'The medusa stage is seasonal.'}
],
refs:[
'Brinkman, D.L. et al. (2014). <i>Chironex fleckeri</i> (box jellyfish) venom proteins: expansion of a cnidarian toxin family that elicits variable cytolytic and cardiovascular effects. <i>Journal of Biological Chemistry</i> 289: 4798–4812.',
'Garm, A., Oskarsson, M. &amp; Nilsson, D.-E. (2011). Box jellyfish use terrestrial visual cues for navigation. <i>Current Biology</i> 21: 798–803.',
'Nilsson, D.-E., Gislén, L., Coates, M.M., Skogh, C. &amp; Garm, A. (2005). Advanced optics in a jellyfish eye. <i>Nature</i> 435: 201–205.',
'Sutherland, S.K. &amp; Tibballs, J. (2001). <i>Australian Animal Toxins</i>, 2nd edn. Oxford University Press.',
'Brusca, R.C., Moore, W. &amp; Shuster, S.M. (2016). <i>Invertebrates</i>, 3rd edn. Sinauer.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Chironex%20fleckeri">Atlas of Living Australia</a>.'
]
});
