SPECIES.push({
id:'long-nosed-potoroo',name:'Long-nosed potoroo',sci:'Potorous tridactylus',group:'Marsupials',family:'Potoroidae',
iucn:'Least Concern',epbc:'Vulnerable (mainland subspecies)',
tagline:'A tiny hopping truffle hunter that plants fungi for the forest.',
summary:'The long-nosed potoroo is a small, rabbit-sized relative of kangaroos found in dense, damp forest and heath of south-eastern Australia and Tasmania. It digs for underground fungi, or truffles, which make up much of its diet. Claridge and May (1994) reviewed how Australian mammals eat fungi and found potoroos to be among the most fungus-dependent. By spreading fungal spores in their droppings, potoroos help maintain the fungi that partner with eucalypt roots.',
stats:[['Mass','about 0.7–1.6 kg'],['Diet','Truffles, roots, insects'],['Gait','Hops, or bounds on all fours'],['Shelter','Dense ground cover']],
range:[],
points:[[152.8,-28.3,'SE Queensland'],[150.3,-35.2,'NSW coast'],[143.7,-38.6,'Otways, Vic'],[146.5,-41.6,'Tasmania']],
sections:[
{h:'Digging for truffles',figs:['cycle'],html:`
<p>Many forest fungi fruit underground as truffles, which release a strong smell when ripe. Potoroos sniff them out and dig with their front claws, leaving small conical diggings. This habit of eating fungi is called <span class="key">mycophagy</span>. Claridge and May (1994) found fungi made up a large share of the diet in potoroos and their relatives, especially in some seasons.</p>`},
{h:'Gardeners of the forest',html:`
<p>Truffle spores survive passage through the potoroo's gut and are deposited in droppings elsewhere in the forest. Many of these fungi are <span class="key">mycorrhizal</span>: they partner with tree roots, trading soil nutrients and water for the tree's sugars. Because truffles cannot release spores into the air, they depend on animals like potoroos to spread them.</p>`},
{h:'Hiding in thick cover',html:`
<p>Potoroos forage at night and shelter by day in dense undergrowth, where they are safer from foxes and cats. Frequent hot fires and clearing that remove ground cover expose them to predators, which is why the mainland subspecies is listed as Vulnerable.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Truffle digging',text:'Sniffs out and digs up fungi.'},
{type:'Structural',title:'Digging claws',text:'Curved front claws.'},
{type:'Structural',title:'Long snout',text:'Probes into the soil.'},
{type:'Behavioural',title:'Spore spreading',text:'Disperses fungi in droppings.'},
{type:'Behavioural',title:'Nocturnal',text:'Forages at night.'},
{type:'Behavioural',title:'Dense cover',text:'Shelters in thick undergrowth.'}
],
diagrams:[
{id:'cycle',title:'The truffle cycle',cap:'Potoroos eat truffles, spread spores in droppings, and the fungi partner with tree roots, which then fruit as new truffles. After Claridge &amp; May (1994). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Truffle dispersal cycle">
<defs><marker id="lnp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="220" y="10" width="160" height="50" rx="10" class="ocf"/><text x="300" y="40" class="o" text-anchor="middle">Potoroo eats truffle</text>
<rect x="420" y="95" width="160" height="50" rx="10" class="blf"/><text x="500" y="125" class="b" text-anchor="middle">Spores in droppings</text>
<rect x="220" y="180" width="160" height="50" rx="10" class="acf"/><text x="300" y="210" class="a" text-anchor="middle">Fungus joins roots</text>
<rect x="20" y="95" width="160" height="50" rx="10" class="ocf"/><text x="100" y="125" class="o" text-anchor="middle">New truffles</text>
<path class="ac" d="M382,40 L480,92" marker-end="url(#lnp)"/>
<path class="ac" d="M480,148 L382,200" marker-end="url(#lnp)"/>
<path class="ac" d="M218,205 L110,148" marker-end="url(#lnp)"/>
<path class="ac" d="M110,92 L218,40" marker-end="url(#lnp)"/>
</svg>`}
],
terms:[
['Mycophagy','Eating fungi; in Australia, especially digging up and eating underground truffles.']
],
quiz:[
{q:'What makes up much of the potoroo\'s diet?',o:['Grass','Underground fungi (truffles)','Fish','Nectar'],a:1,e:'Claridge &amp; May (1994).'},
{q:'How do potoroos help forest trees?',o:['By pruning branches','By spreading mycorrhizal fungus spores','By eating pests only','By pollinating flowers'],a:1,e:'Spores pass through the gut.'},
{q:'Why is dense ground cover important for potoroos?',o:['It holds water','It hides them from foxes and cats','It is their main food','It keeps truffles cool'],a:1,e:'Cover reduces predation.'}
],
refs:[
'Claridge, A.W. &amp; May, T.W. (1994). Mycophagy among Australian mammals. <i>Australian Journal of Ecology</i> 19: 251–275.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
