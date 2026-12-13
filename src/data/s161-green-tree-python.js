SPECIES.push({
id:'green-tree-python',name:'Green tree python',sci:'Morelia viridis',group:'Reptiles',family:'Pythonidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A rainforest python that hatches bright yellow or red, then turns emerald green as it grows.',
summary:'Green tree pythons live in rainforest on Cape York Peninsula and in New Guinea. Adults are bright green and rest coiled over branches. Hatchlings, however, are yellow or red. Wilson, Heinsohn and Endler (2007) radio-tracked young pythons at Iron Range and found that juveniles hunt in open forest edges and gaps, while adults live in the closed canopy. Each colour matches the background where that age group lives, and young snakes turn green as they move into the canopy.',
stats:[['Length','up to ~1.8 m'],['Hatchling colour','Yellow or red'],['Adult colour','Green'],['Habitat','Rainforest, Cape York']],
range:[],
points:[[143.3,-13.6,'Iron Range, Cape York']],
sections:[
{h:'A colour change with age',figs:['change'],html:`
<p>Colour that changes as an animal grows is called <span class="key">ontogenetic colour change</span>. In green tree pythons, the switch from yellow or red to green happens over days to weeks, usually when the snake reaches about half a metre long. Wilson et al. (2007) found the change matched a shift in where the snakes live and what they eat.</p>`},
{h:'Matching the background',figs:['habitat'],html:`
<p>Juveniles stayed in forest edges and gaps, close to the ground, where they hunted small lizards and insects among sunlit, yellow-brown and reddish vegetation. Adults moved into the green canopy and ate mainly small mammals and birds. Wilson et al. (2007) concluded that each colour helps camouflage the snake in its age group's habitat, reducing the risk of being seen by predators such as birds of prey.</p>`},
{h:'Ambush from a branch',html:`
<p>Green tree pythons are sit-and-wait hunters. They coil over a branch with the head resting in the centre, then strike quickly at passing prey. Heat-sensing pits along the lips help them find warm-blooded prey at night. Juveniles may also wiggle the tail tip to lure small lizards closer.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Colour change',text:'Yellow or red to green with age.'},
{type:'Structural',title:'Camouflage',text:'Colour matches each life stage\'s habitat.'},
{type:'Behavioural',title:'Habitat shift',text:'Edges as juveniles, canopy as adults.'},
{type:'Structural',title:'Heat pits',text:'Detect warm prey.'},
{type:'Behavioural',title:'Branch coiling',text:'Rests in a saddle coil.'},
{type:'Behavioural',title:'Ambush strike',text:'Waits for prey to pass.'}
],
diagrams:[
{id:'change',title:'Changing colour',cap:'Hatchlings are yellow or red and turn green at about half a metre long. After Wilson et al. (2007). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Ontogenetic colour change">
<defs><marker id="gtp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Hatchling</text><text x="100" y="102" class="s" text-anchor="middle">yellow or red</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">~0.5 m long</text><text x="300" y="102" class="s" text-anchor="middle">colour changes</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Adult</text><text x="500" y="102" class="s" text-anchor="middle">green</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#gtp)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#gtp)"/>
</svg>`},
{id:'habitat',title:'Two habitats, two colours',cap:'Juveniles use sunny edges and gaps; adults live in the green canopy. After Wilson et al. (2007). Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Habitat by age">
<rect x="30" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="155" y="65" class="o" text-anchor="middle">Juveniles</text>
<text x="155" y="95" class="s" text-anchor="middle">forest edges and gaps</text>
<text x="155" y="118" class="s" text-anchor="middle">lizards and insects</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="445" y="65" class="a" text-anchor="middle">Adults</text>
<text x="445" y="95" class="s" text-anchor="middle">closed green canopy</text>
<text x="445" y="118" class="s" text-anchor="middle">mammals and birds</text>
</svg>`}
],
terms:[
['Ontogenetic colour change','A change in an animal\'s colour as it grows from young to adult.']
],
quiz:[
{q:'What colour are green tree python hatchlings?',o:['Green','Yellow or red','Black','Blue'],a:1,e:'They turn green later.'},
{q:'Where do juvenile green tree pythons hunt?',o:['Closed canopy','Forest edges and gaps','Underwater','Underground'],a:1,e:'Wilson et al. (2007).'},
{q:'What helps the python find warm prey at night?',o:['Big ears','Heat-sensing lip pits','Whiskers','Echolocation'],a:1,e:'Pits detect warmth.'}
],
refs:[
'Wilson, D., Heinsohn, R. &amp; Endler, J.A. (2007). The adaptive significance of ontogenetic colour change in a tropical python. <i>Biology Letters</i> 3: 40–43.'
]
});
