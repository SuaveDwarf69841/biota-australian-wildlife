SPECIES.push({
id:'tree-kangaroo',name:'Lumholtz\'s tree-kangaroo',sci:'Dendrolagus lumholtzi',group:'Marsupials',family:'Macropodidae',
iucn:'Near Threatened',epbc:'Not listed (Near Threatened in Queensland)',
tagline:'A kangaroo that went back up into the trees, trading long hopping legs for grip and balance.',
summary:'Lumholtz\'s tree-kangaroo lives in the rainforests of the Atherton Tableland and nearby uplands of north Queensland. It is the smallest of the tree-kangaroos and one of two species found in Australia. Unlike ground kangaroos, its fore and hind limbs are more equal in length, its feet are broad with rough pads and curved claws, and a long tail acts as a counterweight. It feeds mainly on leaves and is active mostly at night.',
stats:[['Mass','~5–10 kg'],['Tail','longer than head and body'],['Diet','mostly leaves'],['Habitat','upland rainforest']],
range:[[[145.15,-16.5],[145.7,-16.6],[145.95,-17.5],[145.85,-18.1],[145.4,-18.1],[145.1,-17.4]]],
points:[[145.55,-17.3,'Atherton Tableland']],
sections:[
{h:'Rebuilt for climbing',figs:['limbs'],html:`
<p>Tree-kangaroos are macropods that returned to life in trees. Compared with a ground-dwelling wallaby, the hind feet are shorter and broader, with soft, rough soles that grip bark, and the forelimbs are long and strong with curved claws for hugging trunks. The long, non-prehensile tail is a <span class="key">counterbalance</span> that steadies the animal on branches. Tree-kangaroos climb by gripping with the forelimbs and walking or hopping the hind feet up the trunk, and come down tail first.</p>
<p>Unusually for macropods, tree-kangaroos can move their hind legs independently, walking along branches rather than always hopping with both feet together.</p>`},
{h:'A leaf diet',html:`
<p>Lumholtz's tree-kangaroo is mainly a <span class="key">folivore</span>, eating the leaves of many rainforest trees and vines. Leaves are low in energy and often contain defensive chemicals. Like other kangaroos, it has a large, chambered forestomach where microbes ferment plant material before digestion, a form of <span class="key">foregut fermentation</span>. A low metabolic rate and long rest periods in the canopy save energy.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Threats on the Tableland',html:`
<p>Much of the Atherton Tableland's rainforest was cleared for farming. Tree-kangaroos living in fragments must come to the ground to cross between patches, where they are hit by cars and attacked by dogs. Replanting corridors between fragments is a key conservation action.</p>`}
],
adaptations:[
{type:'Structural',title:'Broad, padded hind feet',text:'Rough soles grip bark.'},
{type:'Structural',title:'Strong forelimbs and claws',text:'Used to hug and climb trunks.'},
{type:'Structural',title:'Counterbalancing tail',text:'Steadies the animal on branches.'},
{type:'Behavioural',title:'Independent leg movement',text:'Can walk along branches, unlike most macropods.'},
{type:'Physiological',title:'Foregut fermentation',text:'Microbes break down leaf material.'},
{type:'Physiological',title:'Low energy use',text:'Long rests suit a low-energy leaf diet.'}
],
diagrams:[
{id:'limbs',title:'Ground kangaroo versus tree-kangaroo',cap:'Ground kangaroos have long, narrow hind feet and small forelimbs for hopping; tree-kangaroos have shorter, broader hind feet, strong clawed forelimbs and a counterbalancing tail. Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 262" role="img" aria-label="Limb comparison">
<ellipse cx="150" cy="110" rx="45" ry="60" class="lnf"/><circle cx="150" cy="40" r="18" class="lnf"/>
<path class="ln" d="M130,95 L110,120" stroke-width="3"/><path class="ln" d="M150,170 L150,200 L230,205" stroke-width="5"/>
<path class="ln" d="M190,150 Q250,165 265,200" stroke-width="5"/>
<text x="150" y="248" class="s" text-anchor="middle">Ground kangaroo</text>
<ellipse cx="430" cy="110" rx="45" ry="60" class="ocf"/><circle cx="430" cy="40" r="18" class="ocf"/>
<path class="oc" d="M400,85 L360,40 M460,85 L500,40" stroke-width="5"/>
<path class="oc" d="M410,170 L405,200 L440,205" stroke-width="7"/>
<path class="oc" d="M450,165 Q470,220 520,230" stroke-width="4"/>
<text x="430" y="248" class="o" text-anchor="middle">Tree-kangaroo</text>
<text x="200" y="226" class="s" text-anchor="middle">Long narrow foot</text>
<text x="352" y="32" class="o" text-anchor="end">Long, clawed forelimbs</text>
<text x="520" y="215" class="s" text-anchor="middle">Tail</text>
<text x="350" y="215" class="s" text-anchor="middle">Broad foot</text>
</svg>`}
],
terms:[
['Counterbalance','A weight, such as a long tail, that offsets the body\'s mass to aid balance.'],
['Folivore','An animal that feeds mainly on leaves.'],
['Foregut fermentation','Digestion of plant material by microbes in an enlarged stomach before it reaches the intestine.']
],
quiz:[
{q:'What does the long tail of a tree-kangaroo do?',o:['Grips branches','Acts as a counterbalance','Stores fat','Signals mates'],a:1,e:'It is not prehensile.'},
{q:'How do tree-kangaroos differ from ground kangaroos in movement?',o:['They cannot hop','They can move hind legs independently','They swim','They glide'],a:1,e:'They can walk along branches.'},
{q:'What threatens tree-kangaroos in fragmented forest?',o:['Floods','Cars and dogs on the ground','Cold','Cane toads only'],a:1,e:'They must cross open ground between fragments.'}
],
refs:[
'Martin, R. (2005). <i>Tree-Kangaroos of Australia and New Guinea</i>. CSIRO Publishing, Melbourne.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
