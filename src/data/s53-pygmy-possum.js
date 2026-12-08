SPECIES.push({
id:'pygmy-possum',name:'Mountain pygmy-possum',sci:'Burramys parvus',group:'Marsupials',family:'Burramyidae',
iucn:'Critically Endangered',epbc:'Endangered',
tagline:'The only Australian mammal restricted to alpine country, which hibernates under the snow for up to seven months.',
summary:'The mountain pygmy-possum is a mouse-sized marsupial that lives only in boulder fields above about 1400 m in the Australian Alps of Victoria and New South Wales. It hibernates through the long alpine winter in insulated spaces among rocks beneath the snow, and in spring depends heavily on migrating bogong moths for food. It is one of the most threatened mammals in Australia.',
stats:[['Mass','~30–80 g'],['Habitat','alpine boulder fields'],['Hibernation','up to ~7 months'],['Lifespan','females up to ~12 years']],
range:[[[147.1,-36.75],[147.5,-36.7],[148.2,-36.3],[148.6,-36.2],[148.5,-36.6],[147.8,-37.0],[147.2,-37.0]]],
points:[[148.3,-36.4,'Australian Alps']],
sections:[
{h:'Hibernation under snow',figs:['torpor'],html:`
<p>In autumn, pygmy-possums feed heavily and almost double their body mass by laying down fat. Then, in the cold months, they enter <span class="key">hibernation</span>: a series of long torpor bouts in which body temperature falls to just above the temperature of the surroundings (as low as a few degrees Celsius) and metabolic rate drops to a small fraction of normal. Broome and Geiser (1995) tracked free-living possums with temperature-sensitive radio-collars. Torpor bouts averaged about eight days (up to 17) and lengthened as winter progressed. Between bouts, animals spontaneously rewarmed for about a day before re-entering torpor.</p>
<p>Snow is essential. A deep snowpack over the boulder field acts as an insulating blanket, keeping the spaces underneath at a stable temperature near 2 °C. Without enough snow, the possums are exposed to colder, fluctuating temperatures and use up their fat too quickly.</p>`},
{h:'Fuelled by moths',html:`
<p>When pygmy-possums emerge in spring, millions of <span class="key">bogong moths</span> arrive from the lowlands to shelter in the same boulder fields. The fat-rich moths are the possums\' main spring food and fuel breeding. The collapse of bogong moth numbers during drought caused food shortages for possums and led to captive breeding and supplementary feeding with "bogong bikkies".</p>`},
{h:'Teeth for a mixed diet',html:`
<p>Pygmy-possums have a large, serrated, blade-like premolar used to crack seeds and the hard bodies of insects. They also eat fruits of alpine shrubs and cache seeds for later. Food storing is rare in marsupials and helps them through periods of scarcity.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Threats',html:`
<p>Climate change is reducing snow cover in the Alps. Ski resorts and roads have fragmented boulder habitat, and feral cats and foxes prey on possums. Conservation actions include predator control, protecting and restoring boulder fields, building tunnels under roads ("tunnels of love") so males can reach females, and captive breeding.</p>`}
],
adaptations:[
{type:'Physiological',title:'Hibernation',text:'Multi-day torpor bouts through winter save energy.'},
{type:'Physiological',title:'Autumn fattening',text:'Body mass almost doubles before hibernation.'},
{type:'Behavioural',title:'Snow-insulated refuges',text:'Hibernates in boulder spaces kept near 2 °C by snow.'},
{type:'Behavioural',title:'Bogong moth feeding',text:'Exploits a seasonal glut of fat-rich prey in spring.'},
{type:'Structural',title:'Serrated premolar',text:'Cracks seeds and hard insects.'},
{type:'Behavioural',title:'Seed caching',text:'Stores food for later use.'}
],
diagrams:[
{id:'torpor',title:'A winter of torpor bouts',cap:'Body temperature during hibernation (schematic). Long torpor bouts close to the temperature under the snow are separated by brief spontaneous arousals. Bouts lengthen through winter. Based on Broome and Geiser (1995).',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Hibernation torpor bouts">
<line class="ln" x1="50" y1="200" x2="570" y2="200"/><line class="ln" x1="50" y1="30" x2="50" y2="200"/>
<path d="M50,50 L80,50 L88,180 L140,182 L146,50 L152,50 L158,180 L240,182 L246,50 L252,50 L258,180 L360,182 L366,50 L372,50 L378,180 L500,182 L506,50 L570,50" class="ac" fill="none" stroke-width="2"/>
<text x="60" y="40" class="a">~35 °C active</text><text x="300" y="196" class="o" text-anchor="middle">torpor: a few °C</text>
<text x="50" y="224" class="s">Autumn</text><text x="570" y="224" class="s" text-anchor="end">Spring</text>
</svg>`}
],
terms:[
['Hibernation','A seasonal sequence of multi-day torpor bouts during which body temperature and metabolism fall greatly.'],
['Bogong moths','Migratory moths that shelter in alpine caves and boulder fields over summer; an important food for alpine animals.']
],
quiz:[
{q:'How long were typical torpor bouts in free-living pygmy-possums?',o:['A few hours','About 8 days','About 2 months','A whole year'],a:1,e:'Broome & Geiser (1995).'},
{q:'Why is snow important to pygmy-possums?',o:['They eat it','It insulates their hibernation sites','It hides them from moths','It provides water only'],a:1,e:'Spaces under snow stay near 2 °C.'},
{q:'What is the main spring food of pygmy-possums?',o:['Grass','Bogong moths','Eucalypt leaves','Fish'],a:1,e:'Fat-rich migrating moths.'},
{q:'What is the "tunnel of love"?',o:['A burrow','A tunnel under a road connecting habitat','A cave','A nest box'],a:1,e:'Lets males reach females across roads.'}
],
refs:[
'Broome, L.S. &amp; Geiser, F. (1995). Hibernation in free-living mountain pygmy-possums, <i>Burramys parvus</i> (Marsupialia: Burramyidae). <i>Australian Journal of Zoology</i> 43: 373–379.',
'Department of Climate Change, Energy, the Environment and Water. <i>Burramys parvus</i> in the Species Profile and Threats Database (SPRAT).',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland.'
]
});
