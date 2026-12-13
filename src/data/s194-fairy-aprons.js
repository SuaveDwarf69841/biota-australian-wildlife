SPECIES.push({
id:'fairy-aprons',name:'Fairy aprons bladderwort',sci:'Utricularia dichotoma',group:'Plants',family:'Lentibulariaceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A pretty purple flower with underground traps that suck in prey faster than you can blink.',
summary:'Fairy aprons is a small bladderwort of wet, boggy ground in south-eastern Australia, best known for its purple, apron-shaped flowers. Hidden in the waterlogged soil are its real secret: hundreds of tiny bladders, each a vacuum-powered trap. When a small animal brushes trigger hairs on a bladder\'s door, the trap opens and water rushes in, carrying the prey with it. Vincent and colleagues (2011) filmed bladderwort traps with high-speed cameras and found they fire in less than a millisecond, among the fastest movements known in plants.',
stats:[['Height','about 5–30 cm'],['Flowers','Purple, apron-shaped'],['Traps','Tiny underground bladders'],['Speed','Fires in under 1 ms']],
range:[],
points:[[153.0,-27.5,'Brisbane'],[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne'],[138.6,-34.9,'Adelaide'],[147.3,-42.9,'Hobart']],
sections:[
{h:'Setting the trap',figs:['bladder'],html:`
<p>Each bladder is a <span class="key">bladder trap</span> a few millimetres long. Glands in its wall pump water out, so the walls bend inward and the pressure inside drops below that outside. A watertight door, held shut by its curved shape, keeps the trap set. This <span class="key">carnivorous plant</span> can then wait, loaded like a spring.</p>`},
{h:'Faster than a blink',figs:['fire'],html:`
<p>When a tiny animal such as a water flea touches the trigger hairs on the door, the door suddenly buckles inward. Vincent and colleagues (2011) found this happens in less than a millisecond. The bent walls spring back, water rushes in, and the prey is sucked inside before the door closes again. The bladder then digests the prey and resets by pumping out water over the next hour or so.</p>`},
{h:'Why catch animals',html:`
<p>Bladderworts grow in wet soils and water that are poor in nitrogen and phosphorus. Trapping tiny animals supplies these nutrients. Fairy aprons has no true roots; its trap-bearing stems spread through the soil while the flowers rise above the ground to attract pollinating insects.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Bladder traps',text:'Vacuum-powered suction traps.'},
{type:'Physiological',title:'Water pumping',text:'Glands set the trap.'},
{type:'Structural',title:'Trigger hairs',text:'Detect passing prey.'},
{type:'Physiological',title:'Ultra-fast firing',text:'Under a millisecond.'},
{type:'Physiological',title:'Digestive glands',text:'Absorb nutrients from prey.'},
{type:'Structural',title:'Showy flowers',text:'Attract pollinators.'}
],
diagrams:[
{id:'bladder',title:'A loaded trap',cap:'Pumping water out lowers the pressure inside the bladder, bending its walls inward; the door holds the trap set. Schematic, after Vincent et al. (2011).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Bladderwort trap set">
<defs><marker id="utr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path d="M150,60 Q300,95 450,60 Q480,100 450,140 Q300,105 150,140 Q120,100 150,60 Z" class="blf"/>
<rect x="440" y="80" width="14" height="40" rx="4" class="ocf"/>
<path class="ac" d="M300,110 L300,175" marker-end="url(#utr)"/>
<text x="300" y="40" class="b" text-anchor="middle">Walls bent inward</text>
<text x="520" y="105" class="o" text-anchor="middle">Door</text>
<text x="380" y="190" class="a" text-anchor="middle">Water pumped out</text>
</svg>`},
{id:'fire',title:'Firing the trap',cap:'Touch on the trigger hairs makes the door buckle; water and prey rush in; the trap resets. Conceptual sequence, after Vincent et al. (2011).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Bladderwort firing sequence">
<defs><marker id="uts" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="ocf"/><text x="100" y="75" class="o" text-anchor="middle">Prey touches</text><text x="100" y="97" class="o" text-anchor="middle">trigger hairs</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="acf"/><text x="300" y="75" class="a" text-anchor="middle">Door buckles,</text><text x="300" y="97" class="a" text-anchor="middle">water rushes in</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="blf"/><text x="500" y="75" class="b" text-anchor="middle">Digest prey,</text><text x="500" y="97" class="b" text-anchor="middle">reset trap</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#uts)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#uts)"/>
</svg>`}
],
terms:[
['Bladder trap','A small, hollow trap in bladderworts that is set by pumping out water and fires by sucking in prey.']
],
quiz:[
{q:'How is a bladderwort trap set?',o:['By filling with air','By pumping water out to lower the pressure','By growing spikes','By making glue'],a:1,e:'The walls bend inward.'},
{q:'How fast does the trap fire?',o:['About a second','About a minute','Less than a millisecond','About a day'],a:2,e:'Vincent et al. (2011).'},
{q:'Why does fairy aprons catch tiny animals?',o:['For water','For nitrogen and phosphorus','For warmth','For colour'],a:1,e:'Its wet soils are nutrient-poor.'}
],
refs:[
'Vincent, O., Weißkopf, C., Poppinga, S., Masselter, T., Speck, T., Joyeux, M., Quilliet, C. &amp; Marmottant, P. (2011). Ultra-fast underwater suction traps. <i>Proceedings of the Royal Society B</i> 278: 2909–2914.'
]
});
