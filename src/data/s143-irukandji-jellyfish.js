SPECIES.push({
id:'irukandji-jellyfish',name:'Irukandji jellyfish',sci:'Carukia barnesi',group:'Marine invertebrates',family:'Carukiidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A box jellyfish smaller than a fingernail whose sting can trigger a life-threatening syndrome.',
summary:'Carukia barnesi is a tiny, almost transparent box jellyfish of tropical Queensland waters. Its bell is only about 1–2.5 cm across, with four long, thin tentacles. In 1964 Dr Jack Barnes caught one and deliberately let it sting himself, his son and a lifeguard, proving it caused Irukandji syndrome: delayed, severe pain, sweating, vomiting and dangerous rises in blood pressure (Barnes 1964). The species name honours him. Fenner and Hadok (2002) reported deaths linked to the syndrome.',
stats:[['Bell width','about 1–2.5 cm'],['Tentacles','4, up to about 1 m'],['Sting effect','Delayed by about 20–30 min'],['Season','Mostly the wet season']],
range:[],
points:[[145.8,-16.9,'Far North Queensland'],[146.8,-19.3,'Townsville']],
sections:[
{h:'Small but dangerous',figs:['body'],html:`
<p>Like all cnidarians, Irukandji jellyfish sting with <span class="key">nematocyst</span> capsules, each holding a coiled, venom-filled thread that fires on contact. Unlike many jellyfish, Carukia carries clusters of stinging cells on its bell as well as its tentacles. Because the jellyfish is so small and clear, swimmers rarely see it, and the sting itself may feel mild at first.</p>`},
{h:'A delayed syndrome',figs:['timeline'],html:`
<p>Barnes (1964) described how, about 20–30 minutes after a sting, victims develop Irukandji syndrome: severe back and muscle pain, sweating, anxiety, vomiting and a racing heart with high blood pressure. In rare cases this leads to heart failure or bleeding in the brain. Fenner and Hadok (2002) described two fatal cases. Prompt medical care, and stinger suits and nets in the wet season, reduce the risk.</p>`},
{h:'Hunting fish',html:`
<p>Carukia feeds on small fish. Its tentacles bear bands of stinging cells that may look like tiny prey to fish, drawing them in. A strong venom lets such a small, fragile animal quickly stop prey that could otherwise tear free.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Nematocysts on bell',text:'Stinging cells on bell and tentacles.'},
{type:'Physiological',title:'Potent venom',text:'Quickly stops fish prey.'},
{type:'Structural',title:'Transparent body',text:'Nearly invisible in water.'},
{type:'Structural',title:'Long tentacles',text:'Fish-catching threads.'},
{type:'Behavioural',title:'Seasonal swarms',text:'Most common in the wet season.'},
{type:'Structural',title:'Box-shaped bell',text:'A strong swimmer for its size.'}
],
diagrams:[
{id:'body',title:'A tiny box jellyfish',cap:'A bell about 1–2.5 cm wide with four long tentacles, stinging cells on both. Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Irukandji jellyfish body plan">
<path class="blf" d="M260,30 L340,30 L350,90 L250,90 Z"/>
<text x="370" y="60" class="b">Bell ~1–2.5 cm, stinging cells</text>
<path class="ac" d="M255,90 Q245,150 260,210" fill="none"/>
<path class="ac" d="M285,90 Q275,150 290,210" fill="none"/>
<path class="ac" d="M315,90 Q305,150 320,210" fill="none"/>
<path class="ac" d="M345,90 Q335,150 350,210" fill="none"/>
<text x="370" y="160" class="a">4 tentacles, up to ~1 m</text>
</svg>`},
{id:'timeline',title:'How Irukandji syndrome unfolds',cap:'A mild sting is followed about 20–30 minutes later by severe whole-body symptoms. After Barnes (1964). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Irukandji syndrome timeline">
<defs><marker id="irk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Sting</text><text x="100" y="102" class="s" text-anchor="middle">often mild</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">20–30 min</text><text x="300" y="102" class="s" text-anchor="middle">delay</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Syndrome</text><text x="500" y="102" class="s" text-anchor="middle">pain, high BP</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#irk)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#irk)"/>
</svg>`}
],
terms:[
['Irukandji syndrome','A delayed reaction to some box jellyfish stings, with severe pain, sweating, vomiting and high blood pressure.']
],
quiz:[
{q:'About how wide is the bell of Carukia barnesi?',o:['1–2.5 cm','30 cm','1 m','5 mm'],a:0,e:'Smaller than a fingernail.'},
{q:'How did Barnes (1964) prove the cause of Irukandji syndrome?',o:['By computer modelling','By letting the jellyfish sting himself and others','By studying fossils','By surveying fishers'],a:1,e:'A famous self-experiment.'},
{q:'When do Irukandji symptoms usually start?',o:['Instantly','About 20–30 minutes after the sting','A week later','Only at night'],a:1,e:'The delay is typical.'}
],
refs:[
'Barnes, J.H. (1964). Cause and effect of Irukandji stingings. <i>Medical Journal of Australia</i> 1: 897–904.',
'Fenner, P.J. &amp; Hadok, J.C. (2002). Fatal envenomation by jellyfish causing Irukandji syndrome. <i>Medical Journal of Australia</i> 177: 362–363.'
]
});
