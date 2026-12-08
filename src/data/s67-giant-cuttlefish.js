SPECIES.push({
id:'giant-cuttlefish',name:'Giant Australian cuttlefish',sci:'Sepia apama',group:'Marine invertebrates',family:'Sepiidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The world\'s largest cuttlefish, whose small males win mates by disguising themselves as females.',
summary:'Giant Australian cuttlefish live on rocky reefs and seagrass beds along Australia\'s southern coast. They can change colour, pattern and skin texture in a fraction of a second. Each winter, tens of thousands gather to spawn on rocky reef in northern Spencer Gulf, South Australia, the only known mass breeding aggregation of any cuttlefish. Large males compete with dazzling displays, while small males use disguise.',
stats:[['Mantle length','up to ~50 cm'],['Lifespan','~1–2 years'],['Breeding','once, then die'],['Males per female at aggregation','~4 on average']],
range:[],
points:[[137.75,-33.0,'Northern Spencer Gulf aggregation']],
sections:[
{h:'Living colour',figs:['skin'],html:`
<p>Cuttlefish skin contains thousands of <span class="key">chromatophores</span>, small sacs of pigment surrounded by muscles controlled directly by nerves. Expanding or shrinking them changes colour in under a second. Beneath them, <span class="key">iridophores</span> reflect light to produce shimmering structural colours, and white leucophores scatter light. Muscles can also raise small skin bumps called <span class="key">papillae</span>, changing texture to match rocks or weed.</p>
<p>Cuttlefish use this system both to hide from predators such as dolphins and to communicate with each other.</p>`},
{h:'Sneaky males',figs:['tactics'],html:`
<p>At the Spencer Gulf aggregation there are on average about four males for every female, and sometimes as many as eleven. Large males guard females and fight rivals with striking displays. Hanlon et al. (2005) watched small males that hid their male arm patterns and posed as egg-laying females to slip past the guarding male. In 30 of 62 attempts these mimics got close to the female, and DNA testing showed that some fathered eggs. Such female mimicry is an example of an <span class="key">alternative mating tactic</span>.</p>`},
{h:'Live fast, breed once',html:`
<p>Giant cuttlefish live only one to two years and are <span class="key">semelparous</span>: they breed in a single season and then die. Females attach eggs one by one to the undersides of rocks, where they develop for several months. Because each generation is short and spawns in one place, the population is vulnerable to local disturbance, as happened when numbers at the aggregation fell sharply around 2011–2013.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Chromatophores',text:'Nerve-controlled pigment sacs change colour in under a second.'},
{type:'Structural',title:'Skin papillae',text:'Raised bumps change texture for camouflage.'},
{type:'Behavioural',title:'Female mimicry',text:'Small males pose as females to reach guarded mates.'},
{type:'Behavioural',title:'Mass spawning aggregation',text:'Tens of thousands gather in Spencer Gulf each winter.'},
{type:'Behavioural',title:'Competitive displays',text:'Large males flash patterns to deter rivals.'},
{type:'Physiological',title:'Semelparity',text:'A single breeding season at the end of a short life.'}
],
diagrams:[
{id:'skin',title:'Layers of cuttlefish skin',cap:'Chromatophores in the top layer change colour; iridophores below reflect structural colours; leucophores scatter white light. Muscles raise papillae for texture. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Cuttlefish skin layers">
<rect x="40" y="40" width="360" height="50" class="ocf"/>
${[0,1,2,3,4,5].map(i=>`<circle cx="${70+i*60}" cy="65" r="${i%2?8:16}" fill="#a3642a"/>`).join('')}
<rect x="40" y="90" width="360" height="45" class="blf"/>
<rect x="40" y="135" width="360" height="45" class="lnf"/>
<text x="410" y="70" class="o">Chromatophores</text>
<text x="410" y="118" class="b">Iridophores</text>
<text x="410" y="163" class="s">Leucophores</text>
<text x="220" y="210" class="s" text-anchor="middle">Expanded and contracted pigment sacs</text>
</svg>`},
{id:'tactics',title:'Two ways to mate',cap:'Large males guard females and fight rivals; small males mimic females to sneak past the guard. After Hanlon et al. (2005). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Alternative mating tactics">
<defs><marker id="gca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="230" y="80" width="140" height="56" rx="10" class="acf"/><text x="300" y="113" class="a" text-anchor="middle">Female</text>
<rect x="20" y="20" width="160" height="56" rx="10" class="ocf"/><text x="100" y="53" class="o" text-anchor="middle">Large guard male</text>
<rect x="420" y="140" width="160" height="56" rx="10" class="blf"/><text x="500" y="173" class="b" text-anchor="middle">Small male mimic</text>
<path class="ac" d="M182,50 L226,90" marker-end="url(#gca)"/><text x="160" y="110" class="s" text-anchor="middle">Guards, displays</text>
<path class="ac" d="M418,160 L374,126" marker-end="url(#gca)"/><text x="470" y="115" class="s" text-anchor="middle">Disguised approach</text>
</svg>`}
],
terms:[
['Papillae','Small raised projections of skin; in cephalopods they can be erected to change skin texture.'],
['Alternative mating tactic','A different way of obtaining mates used by some individuals of one sex, such as sneaking instead of fighting.']
],
quiz:[
{q:'What changes cuttlefish skin colour so quickly?',o:['Hormones','Nerve-controlled chromatophores','Diet','Temperature'],a:1,e:'Muscles expand or shrink pigment sacs.'},
{q:'How do small males reach females?',o:['They fight harder','They mimic females','They wait until guards die','They mate in summer'],a:1,e:'Hanlon et al. (2005).'},
{q:'What does semelparous mean?',o:['Breeds every year','Breeds once, then dies','Lays no eggs','Breeds asexually'],a:1,e:'Giant cuttlefish breed in one season.'}
],
refs:[
'Hanlon, R.T., Naud, M.-J., Shaw, P.W. &amp; Havenhand, J.N. (2005). Transient sexual mimicry leads to fertilization. <i>Nature</i> 433: 212.',
'Hall, K.C. &amp; Hanlon, R.T. (2002). Principal features of the mating system of a large spawning aggregation of the giant Australian cuttlefish <i>Sepia apama</i>. <i>Marine Biology</i> 140: 533–545.',
'Hanlon, R.T. &amp; Messenger, J.B. (2018). <i>Cephalopod Behaviour</i>, 2nd edn. Cambridge University Press.'
]
});
