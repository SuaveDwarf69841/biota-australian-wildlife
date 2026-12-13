SPECIES.push({
id:'giant-burrowing-cockroach',name:'Giant burrowing cockroach',sci:'Macropanesthia rhinoceros',group:'Insects',family:'Blaberidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'The world\'s heaviest cockroach, a wingless digger that raises its young in a family burrow.',
summary:'The giant burrowing cockroach of tropical Queensland can reach about 8 cm long and 30 g or more, making it the heaviest cockroach known. It is wingless and never invades houses. Instead it digs permanent burrows up to about a metre deep in sandy soil and drags dead leaves down to eat. Rugg and Rose (1991) described its biology: females give birth to live young, which stay in the burrow with their mother for months, fed on leaf litter she collects.',
stats:[['Length','up to ~8 cm'],['Mass','up to ~35 g'],['Burrow depth','up to ~1 m'],['Diet','Dead eucalypt leaves']],
range:[],
points:[[145.5,-17.5,'Atherton Tablelands'],[146.8,-19.5,'Townsville region']],
sections:[
{h:'Built to dig',figs:['burrow'],html:`
<p>The cockroach has a shovel-like, armoured front end and stout, spiny legs for digging. It excavates a deep, permanent burrow in sandy soil. The burrow stays cool and moist even in the tropical dry season, so the insect avoids drying out. As a <span class="key">detritivore</span>, it eats dead leaves, recycling nutrients back into the soil.</p>`},
{h:'Raising a family',figs:['family'],html:`
<p>Rugg and Rose (1991) found that females carry eggs inside their bodies and give birth to live nymphs. The young stay with their mother in the burrow for many months, feeding on leaves she gathers from the surface. This extended parental care is rare among insects and protects the slow-growing young from predators and drought.</p>`},
{h:'Slow and long-lived',html:`
<p>Giant burrowing cockroaches grow slowly and can live for many years, much longer than pest cockroaches. They collect leaves mostly after rain, when the ground is soft and humid. Because they need undisturbed, sandy woodland soils, land clearing reduces suitable habitat.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Digging armour',text:'Shovel-like head shield.'},
{type:'Structural',title:'Spiny legs',text:'Dig through sandy soil.'},
{type:'Behavioural',title:'Deep burrows',text:'Cool, moist shelter.'},
{type:'Behavioural',title:'Leaf collecting',text:'Drags dead leaves underground.'},
{type:'Physiological',title:'Live birth',text:'Eggs develop inside the mother.'},
{type:'Behavioural',title:'Family care',text:'Young stay with mother for months.'}
],
diagrams:[
{id:'burrow',title:'A family burrow',cap:'A permanent burrow up to about a metre deep, stocked with dead leaves. After Rugg &amp; Rose (1991). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Cockroach burrow">
<path class="ln" d="M20,40 L580,40"/><text x="30" y="30" class="s">Ground surface</text>
<path class="ac" d="M300,40 Q280,100 310,150 Q330,180 300,200" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<ellipse cx="300" cy="195" rx="50" ry="16" class="ocf"/>
<text x="370" y="200" class="o">Chamber: mother + nymphs</text>
<text x="350" y="110" class="b">Leaves dragged down</text>
<text x="200" y="120" class="s" text-anchor="end">up to ~1 m</text>
</svg>`},
{id:'family',title:'From birth to independence',cap:'Live-born nymphs stay with their mother and eat the leaves she collects. After Rugg &amp; Rose (1991). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Cockroach family life">
<defs><marker id="gbc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Live birth</text><text x="100" y="102" class="s" text-anchor="middle">in the burrow</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Mother feeds</text><text x="300" y="102" class="s" text-anchor="middle">collects leaves</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Young leave</text><text x="500" y="102" class="s" text-anchor="middle">dig their own</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#gbc)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#gbc)"/>
</svg>`}
],
terms:[
['Detritivore','An animal that feeds on dead plant or animal material, such as fallen leaves.']
],
quiz:[
{q:'What does the giant burrowing cockroach eat?',o:['Food scraps in houses','Dead leaves','Live insects','Fungi only'],a:1,e:'It drags leaves into its burrow.'},
{q:'How are its young born?',o:['From egg cases left in cracks','As live nymphs','From eggs in water','By splitting'],a:1,e:'Rugg &amp; Rose (1991).'},
{q:'How deep can its burrow go?',o:['1 cm','About 1 m','10 m','It does not burrow'],a:1,e:'Deep, permanent burrows.'}
],
refs:[
'Rugg, D. &amp; Rose, H.A. (1991). Biology of <i>Macropanesthia rhinoceros</i> Saussure (Dictyoptera: Blaberidae). <i>Annals of the Entomological Society of America</i> 84: 575–582.'
]
});
