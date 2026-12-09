SPECIES.push({
id:'giant-freshwater-crayfish',name:'Tasmanian giant freshwater crayfish',sci:'Astacopsis gouldi',group:'Crustaceans',family:'Parastacidae',
iucn:'Endangered',epbc:'Vulnerable',
tagline:'The world\'s largest freshwater invertebrate, a slow-growing giant of cool Tasmanian streams.',
summary:'The Tasmanian giant freshwater crayfish lives in cool, clean rivers of northern Tasmania that drain to Bass Strait. Large individuals once reached several kilograms, making it the largest freshwater invertebrate in the world. It grows slowly and matures late. Like other Australian freshwater crayfish, it has direct development: Hamr (1992) described how eggs carried under the female\'s tail hatch into miniature juveniles that stay attached to the mother.',
stats:[['Mass','up to several kg'],['Growth','Very slow'],['Maturity','Many years'],['Habitat','Cool, shaded streams']],
range:[[[144.7,-40.8],[148.2,-40.9],[147.5,-41.6],[145,-41.6]]],
sections:[
{h:'Babies carried under the tail',figs:['brood'],html:`
<p>Females carry their eggs attached to swimmerets under the tail for months. Hamr (1992) described embryonic and post-embryonic development in <i>Astacopsis</i> and found no free-swimming larval stage: hatchlings stay attached to the mother through their first moults before becoming independent. This <span class="key">direct development</span> keeps vulnerable young protected in fast-flowing streams, where drifting larvae could be swept away.</p>`},
{h:'Growing slowly',figs:['growth'],html:`
<p>Crayfish grow by <span class="key">moulting</span>, shedding the hard exoskeleton and expanding before the new one hardens. In cold Tasmanian streams growth is slow, so it takes many years to reach maturity and decades to reach large size. Slow growth and late maturity mean that removing large individuals by fishing has long-lasting effects, which is why taking them is banned.</p>`},
{h:'Needing cool, shaded water',html:`
<p>The crayfish shelters under logs and banks in streams shaded by forest. Clearing riverbank vegetation raises water temperature and adds sediment that clogs shelters. Juveniles depend on small headwater streams, so protecting whole catchments matters for the species.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Direct development',text:'No free-swimming larval stage.'},
{type:'Behavioural',title:'Brood care',text:'Female carries eggs and young.'},
{type:'Physiological',title:'Slow growth',text:'Long life in cold water.'},
{type:'Structural',title:'Large claws',text:'Defence and feeding.'},
{type:'Behavioural',title:'Shelter use',text:'Hides under logs and banks.'},
{type:'Physiological',title:'Moulting',text:'Sheds exoskeleton to grow.'}
],
diagrams:[
{id:'brood',title:'From egg to independent juvenile',cap:'Eggs and hatchlings stay attached under the female\'s tail; there is no drifting larva. After Hamr (1992). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Crayfish brood care">
<defs><marker id="gfc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="60" rx="10" class="ocf"/><text x="100" y="85" class="o" text-anchor="middle">Eggs on swimmerets</text>
<rect x="220" y="50" width="160" height="60" rx="10" class="acf"/><text x="300" y="85" class="a" text-anchor="middle">Attached hatchlings</text>
<rect x="420" y="50" width="160" height="60" rx="10" class="blf"/><text x="500" y="85" class="b" text-anchor="middle">Independent young</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#gfc)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#gfc)"/>
</svg>`},
{id:'growth',title:'Growing in steps',cap:'Size increases only at each moult, then stays the same until the next. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Stepwise growth">
<path class="ln" d="M60,20 L60,170 L570,170"/><text x="64" y="16" class="s">Body size</text><text x="560" y="192" class="s" text-anchor="end">Time (years)</text>
<path class="ac" d="M60,160 L140,160 L140,140 L240,140 L240,118 L360,118 L360,98 L500,98 L500,80 L570,80" stroke-width="3" fill="none"/>
<text x="300" y="70" class="a" text-anchor="middle">Each step is a moult</text>
</svg>`}
],
terms:[
['Direct development','Development in which young hatch as miniature adults without a free-living larval stage.']
],
quiz:[
{q:'Does the giant crayfish have a free-swimming larva?',o:['Yes','No, young stay attached to the mother','Only in summer','Only in the sea'],a:1,e:'Hamr (1992).'},
{q:'How do crayfish grow?',o:['Continuously','By moulting','By splitting','They do not grow'],a:1,e:'They shed the exoskeleton.'},
{q:'Why is fishing for them banned?',o:['They are toxic','Slow growth and late maturity','They are too small','They live in the sea'],a:1,e:'Populations recover slowly.'}
],
refs:[
'Hamr, P. (1992). Embryonic and postembryonic development in the Tasmanian freshwater crayfishes <i>Astacopsis gouldi</i>, <i>Astacopsis franklinii</i> and <i>Parastacoides tasmanicus tasmanicus</i> (Decapoda: Parastacidae). <i>Australian Journal of Marine and Freshwater Research</i> 43: 861–878.'
]
});
