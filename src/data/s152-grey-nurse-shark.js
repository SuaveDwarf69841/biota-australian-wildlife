SPECIES.push({
id:'grey-nurse-shark',name:'Grey nurse shark',sci:'Carcharias taurus',group:'Sharks',family:'Odontaspididae',
iucn:'Critically Endangered',epbc:'Critically Endangered (east coast)',
tagline:'A toothy but gentle shark whose biggest unborn pup eats its brothers and sisters.',
summary:'The grey nurse shark looks fierce, with rows of ragged, pointed teeth, but it is placid towards divers. It lives around rocky reefs and gutters along the east and west coasts of Australia. It is famous for its unusual pregnancy. Gilmore et al. (1983) found that in each of the mother\'s two uteri, the first embryo to develop eats its smaller siblings and then feeds on a stream of unfertilised eggs. Only two large pups are born, one from each side. The east coast population is Critically Endangered.',
stats:[['Length','up to ~3.2 m'],['Pups','2 per litter'],['Pup size','about 1 m at birth'],['Habitat','Rocky reefs and gutters']],
range:[],
points:[[153.4,-27.5,'SE Queensland'],[152.5,-31.5,'NSW coast'],[115.0,-32.0,'SW Western Australia']],
sections:[
{h:'Cannibals in the womb',figs:['womb'],html:`
<p>Gilmore et al. (1983) described the development of embryos in this species. Many eggs are fertilised, but in each uterus the largest embryo attacks and eats the others, a behaviour called <span class="key">embryophagy</span>. It then keeps growing by eating unfertilised eggs the mother continues to produce, which is <span class="key">oophagy</span>. By birth, each surviving pup is about a metre long, large enough to escape many predators.</p>`},
{h:'Hovering with a gulp of air',html:`
<p>Sharks have no swim bladder. Grey nurse sharks are known to gulp air at the surface and hold it in the stomach, helping them hover almost motionless near the bottom. This lets them rest in gutters and caves during the day while spending little energy, then hunt fish, squid and rays at night.</p>`},
{h:'Why so vulnerable',figs:['pups'],html:`
<p>With only two pups every two years or so, populations recover very slowly. On the east coast, past spearfishing, line fishing and shark nets reduced numbers sharply. Key aggregation sites are now protected, but hooks and fishing line still injure sharks. Their slow reproduction means even small extra losses matter.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Embryophagy',text:'The largest embryo eats siblings.'},
{type:'Physiological',title:'Oophagy',text:'Embryos feed on unfertilised eggs.'},
{type:'Structural',title:'Large pups',text:'About 1 m at birth.'},
{type:'Behavioural',title:'Air gulping',text:'Holds air for buoyancy.'},
{type:'Structural',title:'Ragged teeth',text:'Grip slippery fish and squid.'},
{type:'Behavioural',title:'Night hunting',text:'Rests by day in gutters.'}
],
diagrams:[
{id:'womb',title:'Inside one uterus',cap:'Many embryos start; the largest eats the rest and then feeds on unfertilised eggs. After Gilmore et al. (1983). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Embryophagy and oophagy">
<defs><marker id="gns" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Many embryos</text><text x="100" y="102" class="s" text-anchor="middle">early pregnancy</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Embryophagy</text><text x="300" y="102" class="s" text-anchor="middle">largest eats siblings</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Oophagy</text><text x="500" y="102" class="s" text-anchor="middle">eats unfertilised eggs</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#gns)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#gns)"/>
</svg>`},
{id:'pups',title:'Two pups, slow recovery',cap:'One pup from each uterus, about every two years. Conceptual.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Litter size">
<rect x="60" y="40" width="200" height="90" rx="14" class="acf"/><text x="160" y="80" class="a" text-anchor="middle">Left uterus</text><text x="160" y="105" class="s" text-anchor="middle">1 pup</text>
<rect x="340" y="40" width="200" height="90" rx="14" class="acf"/><text x="440" y="80" class="a" text-anchor="middle">Right uterus</text><text x="440" y="105" class="s" text-anchor="middle">1 pup</text>
<text x="300" y="160" class="o" text-anchor="middle">2 pups per litter</text>
</svg>`}
],
terms:[
['Embryophagy','When an embryo eats other embryos in the uterus.']
],
quiz:[
{q:'How many pups does a grey nurse shark usually give birth to?',o:['About 50','Two','One hundred','Ten'],a:1,e:'One from each uterus.'},
{q:'What does the largest embryo eat?',o:['Plankton','Its siblings and unfertilised eggs','Nothing','Its mother\'s tissue'],a:1,e:'Gilmore et al. (1983).'},
{q:'Why do grey nurse sharks gulp air?',o:['To breathe','To help them hover near the bottom','To make sounds','To scare divers'],a:1,e:'Air in the stomach aids buoyancy.'}
],
refs:[
'Gilmore, R.G., Dodrill, J.W. &amp; Linley, P.A. (1983). Reproduction and embryonic development of the sand tiger shark, <i>Odontaspis taurus</i> (Rafinesque). <i>Fishery Bulletin</i> 81: 201–225.'
]
});
