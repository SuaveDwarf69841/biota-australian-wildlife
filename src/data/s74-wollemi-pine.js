SPECIES.push({
id:'wollemi-pine',name:'Wollemi pine',sci:'Wollemia nobilis',group:'Plants',family:'Araucariaceae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A tall conifer unknown to science until 1994, surviving as fewer than 100 adult trees in one hidden canyon.',
summary:'The Wollemi pine was discovered in 1994 by bushwalker David Noble in a deep, sheltered sandstone gorge in Wollemi National Park, north-west of Sydney. Fewer than 100 mature trees grow in the wild, at a site kept secret. Trees have dark, bubbly bark and unusual branches that each end in a cone. They resprout repeatedly from the base, and genetic studies found almost no variation among individuals. In 2019–2020 firefighters protected the grove from the Gospers Mountain fire.',
stats:[['Height','up to ~40 m'],['Wild adults','fewer than 100'],['Discovered','1994'],['Genetic variation','extremely low']],
range:[],
points:[[150.5,-33.0,'Wollemi National Park (site secret)']],
sections:[
{h:'Life in a sheltered canyon',html:`
<p>The trees grow on ledges and the floor of a narrow, steep-sided gorge. Moist, shaded, cool conditions and protection from frequent fire allow a <span class="key">rainforest refugium</span> to persist within otherwise dry, fire-prone eucalypt country. The surrounding sandstone soils are poor in nutrients.</p>`},
{h:'Many stems from one base',figs:['coppice'],html:`
<p>Wollemi pines regularly produce new trunks from buds at the base of the tree, a process called <span class="key">coppicing</span>. A single plant may carry dozens of stems of different ages. When one trunk dies, others replace it, so an individual can persist far longer than any single stem. This also gives the tree a way to recover after fire, rockfall or storm damage.</p>
<p>Branches are unusual: each primary branch stops growing once it produces a cone at its tip, and then the whole branch is shed. This <span class="key">self-pruning</span> keeps the crown narrow in the confined gorge.</p>`},
{h:'Almost no genetic variation',figs:['genetic'],html:`
<p>Peakall et al. (2003) screened hundreds of DNA markers across the wild population and found virtually no variation between trees. Such low <span class="key">genetic diversity</span> means one disease could affect every tree in the same way. The introduced root-rot pathogen <i>Phytophthora cinnamomi</i> has been detected at the site, which is why access is strictly controlled. Thousands of cultivated trees now grow in botanic gardens and homes worldwide as an insurance population.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Multiple stems',text:'Coppicing produces many trunks from one base.'},
{type:'Physiological',title:'Basal resprouting',text:'Recovers after damage from fire or rockfall.'},
{type:'Structural',title:'Self-pruning branches',text:'Branches end in cones and are then shed.'},
{type:'Structural',title:'Bubbly bark',text:'Distinctive spongy, nodular bark.'},
{type:'Structural',title:'Two foliage forms',text:'Juvenile and adult leaves differ in arrangement on the shoot.'},
{type:'Physiological',title:'Shade tolerance as seedlings',text:'Young plants grow slowly under the canopy.'}
],
diagrams:[
{id:'coppice',title:'A multi-stemmed Wollemi pine',cap:'Several trunks of different ages arise from one base; new stems replace old ones, so the individual persists long after any one trunk dies. Schematic.',
svg:`<svg viewBox="0 0 600 266" role="img" aria-label="Coppicing Wollemi pine">
<path class="ln" d="M60,220 L540,220"/>
<ellipse cx="300" cy="220" rx="60" ry="12" class="ocf"/>
<path class="oc" d="M280,220 L270,30" stroke-width="10"/>
<path class="oc" d="M305,220 L315,70" stroke-width="7"/>
<path class="oc" d="M325,220 L345,140" stroke-width="4"/>
<path class="oc" d="M260,220 L240,175" stroke-width="3"/>
${[40,60,80,100,120].map(y=>`<path class="ac" d="M270,${y} l-40,15 M270,${y} l40,15"/>`).join('')}
<text x="160" y="60" class="s" text-anchor="middle">Oldest trunk</text>
<text x="420" y="140" class="s">Younger stems</text>
<path class="ln" d="M350,145 L415,140"/>
<text x="300" y="252" class="o" text-anchor="middle">Shared base</text>
</svg>`},
{id:'genetic',title:'Genetic variation compared',cap:'Most conifer populations show substantial genetic variation; the wild Wollemi pine population shows almost none. After Peakall et al. (2003). Schematic, not real data.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Genetic variation comparison">
<path class="ln" d="M110,30 L110,180 L540,180"/>
<rect x="170" y="50" width="100" height="130" class="acf"/><rect x="380" y="174" width="100" height="6" class="ocf"/>
<text x="220" y="200" class="s" text-anchor="middle">Typical conifer</text><text x="430" y="200" class="o" text-anchor="middle">Wollemi pine</text>
<text x="60" y="105" class="s" text-anchor="middle" transform="rotate(-90 60 105)">Variation</text>
</svg>`}
],
terms:[
['Rainforest refugium','A small sheltered area where rainforest plants persist within a drier, more fire-prone landscape.'],
['Coppicing','Producing multiple new stems from the base of a tree.'],
['Self-pruning','The natural shedding of branches by a plant.'],
['Genetic diversity','The amount of variation in DNA among individuals of a species or population.']
],
quiz:[
{q:'When was the Wollemi pine discovered?',o:['1788','1924','1994','2019'],a:2,e:'By David Noble.'},
{q:'What is coppicing?',o:['Shedding cones','Growing many stems from the base','Climbing other trees','Seed dormancy'],a:1,e:'Allows the plant to persist and recover.'},
{q:'Why is low genetic diversity a risk?',o:['Trees grow slowly','One disease could affect all trees alike','Trees cannot reproduce','Seeds cannot disperse'],a:1,e:'Peakall et al. (2003).'}
],
refs:[
'Jones, W.G., Hill, K.D. &amp; Allen, J.M. (1995). <i>Wollemia nobilis</i>, a new living Australian genus and species in the Araucariaceae. <i>Telopea</i> 6: 173–176.',
'Peakall, R., Ebert, D., Scott, L.J., Meagher, P.F. &amp; Offord, C.A. (2003). Comparative genetic study confirms exceptionally low genetic variation in the ancient and endangered relictual conifer, <i>Wollemia nobilis</i> (Araucariaceae). <i>Molecular Ecology</i> 12: 2331–2343.'
]
});
