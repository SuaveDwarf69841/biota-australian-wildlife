SPECIES.push({
id:'cane-toad',name:'Cane toad (invasive)',sci:'Rhinella marina',group:'Amphibians',family:'Bufonidae',
iucn:'Least Concern (native range)',epbc:'Key threatening process',
tagline:'A poisonous South American toad released in 1935 that has spread across northern Australia, killing native predators.',
summary:'Cane toads were brought from Hawaii to Queensland in 1935 to control cane beetles, which they failed to do. Since then they have spread across more than a million square kilometres of northern and eastern Australia. Their skin glands contain potent toxins, and native predators that have never met toads, such as northern quolls, goannas and some snakes, die after eating them. Their spread is listed as a key threatening process under the EPBC Act.',
stats:[['Length','usually 10–15 cm'],['Eggs per clutch','up to ~30 000'],['Introduced','1935, Queensland'],['Toxin','bufadienolides']],
range:[[[113.8,-22],[116.5,-20.6],[121,-19.2],[122.4,-16.8],[124.5,-15],[127.8,-14],[129.6,-14.8],[130.3,-12.4],[132.5,-11.3],[136.6,-11.8],[136,-13.6],[135.6,-15],[137.7,-16.3],[140.6,-17.4],[141.6,-15],[141.5,-12.6],[142.5,-10.7],[143.5,-12.5],[145.3,-15],[146.2,-18.8],[149,-21.5],[151,-23.7],[153.2,-25.3],[153.6,-28.5],[153,-30.5],[152,-30.5],[150,-28],[148,-26],[146,-24],[143,-23],[140,-21],[136,-19.5],[132,-19],[128,-19],[124,-20],[120,-21.5],[116,-22.5]]],
sections:[
{h:'A chemical defence',figs:['toxin'],html:`
<p>Behind each eye the toad has a large <span class="key">parotoid gland</span>, and smaller glands are scattered over the skin. They secrete a milky mix of toxins dominated by <span class="key">bufadienolides</span>, which are <span class="key">cardiac glycosides</span>. These inhibit the <span class="key">sodium–potassium pump</span> (Na<sup>+</sup>/K<sup>+</sup>-ATPase) in cell membranes. In the heart this disrupts the ion gradients that control contraction, causing irregular heartbeat and often death in a predator that bites or swallows a toad.</p>
<p>Toads themselves are protected because their own sodium pumps carry amino-acid changes that stop the toxin binding, another example of <span class="key">target-site resistance</span>. Eggs and tadpoles are also toxic.</p>`},
{h:'Why toads thrive in Australia',html:`
<p>Cane toads are generalists: they eat almost any small animal, mainly insects, and live in many habitats, including disturbed land around towns and farms. Females can lay tens of thousands of eggs in one clutch, so populations grow quickly. In the hot, seasonal tropics they shelter by day in burrows and moist sites, and absorb water through a highly vascularised <span class="key">seat patch</span> of skin on the belly when sitting on damp ground. Few Australian predators or parasites can exploit them, an example of <span class="key">enemy release</span>.</p>`},
{h:'Impacts on native predators',figs:['impact'],html:`
<p>Shine (2010) reviewed decades of research. The largest impacts are on predators that try to eat toads and have no resistance: northern quolls, large goannas (monitor lizards), blue-tongued lizards, some elapid snakes and freshwater crocodiles. When toads arrive, these predators can decline sharply, by up to around 90% for some goanna and quoll populations. Many other native species are affected little, and some, such as small lizards preyed on by goannas, can increase when their predators decline.</p>`},
{h:'Teaching quolls not to eat toads',html:`
<p>One promising management tool uses <span class="key">conditioned taste aversion</span>. O\'Donnell, Webb and Shine (2010) fed young northern quolls small dead toads laced with a nausea-inducing chemical before release. Trained quolls learned to avoid toads and survived longer in the wild than untrained quolls. The method uses the quoll\'s own learning to protect it.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Parotoid glands',text:'Large skin glands behind the eyes store toxic secretions.'},
{type:'Physiological',title:'Bufadienolide toxins',text:'Inhibit the sodium–potassium pump in predators.'},
{type:'Physiological',title:'Resistant sodium pumps',text:'Toads are not poisoned by their own toxin.'},
{type:'Structural',title:'Seat patch',text:'Vascularised belly skin absorbs water from damp ground.'},
{type:'Physiological',title:'High fecundity',text:'Tens of thousands of eggs per clutch.'},
{type:'Behavioural',title:'Generalist diet and habitat use',text:'Eats almost any small animal and uses disturbed land.'}
],
diagrams:[
{id:'toxin',title:'How bufadienolides poison a predator\'s heart',cap:'The sodium–potassium pump moves 3 Na+ out and 2 K+ into cells, maintaining gradients needed for normal heart rhythm. Bufadienolides block the pump, disrupting the gradients. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Sodium potassium pump inhibition">
<defs><marker id="cta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="110" width="540" height="40" class="dim"/><text x="40" y="100" class="s">Outside cell</text><text x="40" y="176" class="s">Inside cell</text>
<rect x="140" y="100" width="60" height="60" rx="12" class="blf"/><text x="170" y="200" class="h" text-anchor="middle">Pump working</text>
<path class="ac" d="M160,150 L160,74" marker-end="url(#cta)"/><path class="ac" d="M182,70 L182,148" marker-end="url(#cta)"/>
<text x="120" y="60" class="a">3 Na+ out</text><text x="190" y="60" class="a">2 K+ in</text>
<rect x="390" y="100" width="60" height="60" rx="12" class="blf"/><path d="M405,86 L435,86 L435,112 L420,122 L405,112 Z" fill="rgba(255,107,122,.55)" stroke="#ff6b7a"/>
<text x="470" y="80" class="o">Bufadienolide</text><text x="470" y="96" class="o">binds and blocks</text>
<text x="420" y="200" class="h" text-anchor="middle">Pump blocked</text><text x="420" y="220" class="s" text-anchor="middle">irregular heartbeat</text>
</svg>`},
{id:'impact',title:'Native animals most affected',cap:'Predators that attack toads and lack resistance suffer most. Some prey of those predators may increase. Simplified from Shine (2010).',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Cane toad impacts">
<rect x="20" y="40" width="270" height="170" rx="14" fill="rgba(255,107,122,.12)" stroke="#ff6b7a"/>
<text x="155" y="70" class="h" text-anchor="middle">Strong declines</text>
<text x="40" y="104" class="s">Northern quoll</text><text x="40" y="128" class="s">Large goannas</text><text x="40" y="152" class="s">Blue-tongued lizards</text><text x="40" y="176" class="s">Some snakes, freshwater crocodile</text>
<rect x="310" y="40" width="270" height="170" rx="14" class="acf"/>
<text x="445" y="70" class="h" text-anchor="middle">Little effect or increase</text>
<text x="330" y="104" class="s">Most small frogs</text><text x="330" y="128" class="s">Toad-tolerant predators</text><text x="330" y="152" class="s">Prey of affected goannas</text><text x="330" y="176" class="s">(e.g. some small lizards)</text>
</svg>`}
],
terms:[
['Parotoid gland','A large skin gland behind the eye of toads that secretes toxins.'],
['Bufadienolides','Steroid toxins in toad skin that inhibit the sodium–potassium pump.'],
['Cardiac glycosides','Compounds that act on the heart by inhibiting the sodium–potassium pump.'],
['Sodium–potassium pump','A membrane enzyme (Na+/K+-ATPase) that pumps three sodium ions out and two potassium ions into a cell.'],
['Seat patch','A specialised area of skin on a frog\'s or toad\'s belly that absorbs water.'],
['Enemy release','The success of an introduced species because it has escaped its natural predators, parasites and diseases.'],
['Conditioned taste aversion','Learned avoidance of a food after it has been associated with illness.']
],
quiz:[
{q:'What do bufadienolides inhibit?',o:['Sodium channels','The sodium–potassium pump','Acetylcholinesterase','Calcium channels'],a:1,e:'Na+/K+-ATPase, disrupting heart rhythm.'},
{q:'Which native animals suffer most from cane toads?',o:['Small insects','Predators that eat toads and lack resistance','Plants','Birds of prey only'],a:1,e:'Quolls, goannas and some snakes (Shine 2010).'},
{q:'What is conditioned taste aversion?',o:['A toxin','Learned avoidance of a food linked to illness','A toad behaviour','A type of camouflage'],a:1,e:'Used to train northern quolls (O\'Donnell et al. 2010).'},
{q:'What does the seat patch do?',o:['Produces toxin','Absorbs water from damp ground','Senses vibration','Attracts mates'],a:1,e:'A vascularised belly skin area.'}
],
refs:[
'Shine, R. (2010). The ecological impact of invasive cane toads (<i>Bufo marinus</i>) in Australia. <i>Quarterly Review of Biology</i> 85: 253–291.',
'O\'Donnell, S., Webb, J.K. &amp; Shine, R. (2010). Conditioned taste aversion enhances the survival of an endangered predator imperilled by a toxic invader. <i>Journal of Applied Ecology</i> 47: 558–565.',
'Department of the Environment (2011). <i>Threat abatement plan for the biological effects, including lethal toxic ingestion, caused by cane toads</i>. Commonwealth of Australia.'
]
});
