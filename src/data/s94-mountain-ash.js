SPECIES.push({
id:'mountain-ash',name:'Mountain ash',sci:'Eucalyptus regnans',group:'Plants',family:'Myrtaceae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The world\'s tallest flowering plant, which must be killed by fire to regenerate.',
summary:'Mountain ash grows in cool, wet forests of Victoria\'s Central Highlands and Tasmania and can exceed 100 m tall, making it the tallest flowering plant on Earth. Unlike most eucalypts, mature trees are usually killed by intense fire and regrow only from seed. Old trees develop hollows used by the endangered Leadbeater\'s possum and many other animals. Lindenmayer and colleagues (2011) showed how repeated fire and logging can push these forests into a "landscape trap".',
stats:[['Height','commonly 70–90 m, record ~100 m'],['Fire response','killed; regrows from seed'],['Seed maturity','~15–20 years after germination'],['Habitat','cool, wet mountain forests']],
range:[[[145.2,-37.3],[146.4,-37.2],[146.8,-37.9],[146.2,-38.3],[145.3,-38.0]],[[146.0,-41.1],[148.1,-41.0],[148.2,-42.5],[147.1,-43.3],[146.2,-42.5]]],
sections:[
{h:'Killed by fire, reborn from seed',figs:['cycle'],html:`
<p>Mountain ash is an <span class="key">obligate seeder</span>. Intense fire kills mature trees, but heat opens the woody capsules stored in the canopy, releasing huge numbers of seeds onto the ash bed. This stored canopy seed is a form of <span class="key">serotiny</span>. Seedlings grow very fast in the open, nutrient-rich ash, producing an even-aged forest.</p>
<p>The strategy fails if fires come too often: young trees need roughly 15–20 years before they produce enough seed. Two fires in quick succession can wipe out a stand entirely.</p>`},
{h:'The landscape trap',figs:['trap'],html:`
<p>Lindenmayer et al. (2011) described a <span class="key">landscape trap</span> in mountain ash forests. Logging and repeated fires produce extensive young forest, and young, dense regrowth is more flammable than old forest. More fire then keeps the landscape young, so it cannot return to mature forest with large hollow-bearing trees. The authors argued that such feedbacks can lock ecosystems into degraded states.</p>`},
{h:'Racing for the light',html:`
<p>Mountain ash invests in rapid height growth, shedding lower branches as the canopy rises. Smooth upper bark sheds in long ribbons. Very tall trees face the challenge of lifting water to their crowns, and their leaves near the top are smaller and thicker to cope with lower water pressure.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Obligate seeding',text:'Regenerates from seed after fire kills adults.'},
{type:'Structural',title:'Canopy seed store',text:'Woody capsules release seed after fire.'},
{type:'Physiological',title:'Rapid juvenile growth',text:'Seedlings race upward in the ash bed.'},
{type:'Structural',title:'Self-pruning trunk',text:'Sheds lower branches as it grows.'},
{type:'Structural',title:'Small, thick top leaves',text:'Cope with low water pressure high in the crown.'},
{type:'Structural',title:'Hollows in old trees',text:'Provide habitat for many animals.'}
],
diagrams:[
{id:'cycle',title:'Fire and regeneration',cap:'Fire kills mature trees and releases canopy seed; seedlings form a new even-aged stand, which needs about 15–20 years to produce seed. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Mountain ash fire cycle">
<defs><marker id="mta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="10" y="70" width="135" height="56" rx="10" class="acf"/><text x="77" y="103" class="a" text-anchor="middle">Mature forest</text>
<rect x="160" y="70" width="135" height="56" rx="10" class="ocf"/><text x="227" y="103" class="o" text-anchor="middle">Fire, seed fall</text>
<rect x="310" y="70" width="135" height="56" rx="10" class="lnf"/><text x="377" y="103" class="s" text-anchor="middle">Seedlings</text>
<rect x="460" y="70" width="130" height="56" rx="10" class="blf"/><text x="525" y="103" class="b" text-anchor="middle">Seed at 15–20 y</text>
<path class="ac" d="M147,98 L156,98" marker-end="url(#mta)"/><path class="ac" d="M297,98 L306,98" marker-end="url(#mta)"/><path class="ac" d="M447,98 L456,98" marker-end="url(#mta)"/>
<text x="300" y="170" class="o" text-anchor="middle">A second fire before seeding can eliminate the stand</text>
</svg>`},
{id:'trap',title:'A self-reinforcing loop',cap:'Fire and logging create young forest; young forest is more flammable; more fire keeps the forest young. After Lindenmayer et al. (2011). Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Landscape trap feedback loop">
<defs><marker id="mtb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="210" y="20" width="180" height="50" rx="10" class="ocf"/><text x="300" y="50" class="o" text-anchor="middle">Fire and logging</text>
<rect x="400" y="150" width="180" height="50" rx="10" class="lnf"/><text x="490" y="180" class="s" text-anchor="middle">Young forest</text>
<rect x="20" y="150" width="180" height="50" rx="10" class="acf"/><text x="110" y="180" class="a" text-anchor="middle">Higher flammability</text>
<path class="ac" d="M392,60 L470,146" marker-end="url(#mtb)"/><path class="ac" d="M398,175 L204,175" marker-end="url(#mtb)"/><path class="ac" d="M130,146 L208,60" marker-end="url(#mtb)"/>
</svg>`}
],
terms:[
['Landscape trap','A state in which repeated feedbacks between disturbances lock a landscape into a degraded condition.']
],
quiz:[
{q:'How does mountain ash regenerate after fire?',o:['Resprouting from trunks','From seed released from the canopy','From root suckers','It does not'],a:1,e:'It is an obligate seeder.'},
{q:'Why are two fires close together dangerous?',o:['Seeds are not yet produced by young trees','Soil becomes too hot','Animals eat the seeds','Rain stops'],a:0,e:'Trees need about 15–20 years to seed.'},
{q:'What is a landscape trap?',o:['A pitfall for animals','A self-reinforcing degraded state','A firebreak','A seed bank'],a:1,e:'Lindenmayer et al. (2011).'}
],
refs:[
'Lindenmayer, D.B., Hobbs, R.J., Likens, G.E., Krebs, C.J. &amp; Banks, S.C. (2011). Newly discovered landscape traps produce regime shifts in wet forests. <i>Proceedings of the National Academy of Sciences</i> 108: 15887–15891.',
'Ashton, D.H. (1976). The development of even-aged stands of <i>Eucalyptus regnans</i> F. Muell. in central Victoria. <i>Australian Journal of Botany</i> 24: 397–414.'
]
});
