SPECIES.push({
id:'murray-cod',name:'Murray cod',sci:'Maccullochella peelii',group:'Fish',family:'Percichthyidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'Australia\'s largest freshwater fish, an ambush predator whose fathers guard the eggs.',
summary:'Murray cod live in the rivers of the Murray–Darling Basin and can grow to over a metre long and live for decades. They are ambush predators that lurk near snags, logs and undercut banks and can swallow prey up to a large fraction of their own size. In spring, as water warms, pairs spawn in hollow logs or against hard surfaces, and the male guards the eggs until they hatch. River regulation, snag removal and overfishing reduced populations last century.',
stats:[['Length','commonly ~0.5–1 m (record ~1.8 m)'],['Lifespan','up to ~48 years'],['Spawning','spring, water ~16–21 °C'],['Parental care','male guards eggs']],
range:[[[146.5,-25.5],[150,-26.5],[151.5,-28.5],[150.5,-31.5],[149.5,-34],[148.5,-36],[146,-36.8],[143.5,-36.5],[140.5,-35],[139.3,-34],[141,-33.5],[143,-31.5],[144.5,-29],[145.5,-27]]],
sections:[
{h:'An ambush predator in the snags',figs:['ambush'],html:`
<p>Murray cod have a huge mouth, a broad head and a stout body. They rest in cover such as fallen timber, known as <span class="key">snags</span>, and lunge at passing prey, sucking it in by rapidly expanding the mouth cavity. This <span class="key">suction feeding</span> works on fish, crayfish, frogs and even ducklings. Mottled green and cream colouring breaks up the outline in dappled, tannin-stained water.</p>
<p>The <span class="key">lateral line</span> lets cod sense the movement of prey in murky water, and they defend favoured snags as home sites for years.</p>`},
{h:'Spawning cued by warmth',figs:['spawn'],html:`
<p>Koehn &amp; Harrington (2006) tracked spawning in south-eastern Australian rivers. Murray cod spawned each spring at a consistent time when water temperatures rose through the high teens, regardless of whether the river was in flood. Adhesive eggs are laid on a hard surface inside a hollow log or under a rock ledge.</p>
<p>The male then guards and fans the eggs, keeping them oxygenated and free of sediment until they hatch, a form of <span class="key">paternal care</span>. Larvae drift downstream for some days before settling.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Recovering a river giant',html:`
<p>Returning snags to rivers, providing fish passage past weirs, size and bag limits, and environmental flows timed to the spring spawning period all help Murray cod. Cold-water releases from the bottom of large dams can delay or prevent spawning downstream.</p>`}
],
adaptations:[
{type:'Structural',title:'Large mouth',text:'Swallows big prey whole.'},
{type:'Physiological',title:'Suction feeding',text:'Rapid mouth expansion draws prey in.'},
{type:'Structural',title:'Mottled camouflage',text:'Hides the fish among snags.'},
{type:'Structural',title:'Lateral line',text:'Detects prey movement in murky water.'},
{type:'Behavioural',title:'Temperature-cued spawning',text:'Breeds as spring water warms.'},
{type:'Behavioural',title:'Paternal egg guarding',text:'Males fan and protect eggs in hollows.'}
],
diagrams:[
{id:'ambush',title:'Ambush from the snag',cap:'A cod waits in cover under a fallen log and lunges at passing prey, expanding its mouth to suck it in. Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Murray cod ambush">
<defs><marker id="mca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="oc" d="M40,60 L380,150" stroke-width="14"/>
<path class="oc" d="M150,90 L120,40 M260,120 L290,60" stroke-width="5"/>
<path class="acf" d="M160,170 Q230,130 320,160 L345,145 L345,185 L320,172 Q230,200 160,170 Z"/>
<circle cx="180" cy="165" r="4" fill="#000"/>
<path class="blf" d="M60,170 Q80,160 100,170 Q80,180 60,170 Z"/>
<path class="ac" d="M150,170 L108,170" marker-end="url(#mca)"/>
<text x="80" y="200" class="b" text-anchor="middle">Prey</text>
<text x="250" y="212" class="a" text-anchor="middle">Murray cod in cover</text>
<text x="430" y="150" class="o">Fallen log (snag)</text>
</svg>`},
{id:'spawn',title:'From spring warming to larvae',cap:'Rising spring water temperature cues spawning in hollow logs; the male guards the eggs; larvae then drift downstream. After Koehn &amp; Harrington (2006). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Murray cod spawning sequence">
<defs><marker id="mcb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="10" y="70" width="135" height="56" rx="10" class="ocf"/><text x="77" y="103" class="o" text-anchor="middle">Water warms</text>
<rect x="160" y="70" width="135" height="56" rx="10" class="acf"/><text x="227" y="103" class="a" text-anchor="middle">Spawn in log</text>
<rect x="310" y="70" width="135" height="56" rx="10" class="blf"/><text x="377" y="103" class="b" text-anchor="middle">Male guards</text>
<rect x="460" y="70" width="130" height="56" rx="10" class="lnf"/><text x="525" y="103" class="s" text-anchor="middle">Larvae drift</text>
<path class="ac" d="M147,98 L156,98" marker-end="url(#mcb)"/><path class="ac" d="M297,98 L306,98" marker-end="url(#mcb)"/><path class="ac" d="M447,98 L456,98" marker-end="url(#mcb)"/>
<text x="300" y="180" class="s" text-anchor="middle">Spring, roughly October to December</text>
</svg>`}
],
terms:[
['Snags','Fallen trees, branches and logs in a river, which provide habitat for fish.'],
['Suction feeding','Capturing prey by rapidly expanding the mouth cavity so water and prey are drawn in.'],
['Paternal care','Care of eggs or young provided by the father.']
],
quiz:[
{q:'What cued Murray cod spawning in Koehn & Harrington (2006)?',o:['Floods only','Rising spring water temperature','Full moon','Autumn rains'],a:1,e:'Spawning occurred at a consistent time each spring.'},
{q:'Who guards Murray cod eggs?',o:['The female','The male','Both','Neither'],a:1,e:'Paternal care.'},
{q:'Why are snags important?',o:['Food for cod','Cover for ambush and spawning sites','They warm the water','They filter salt'],a:1,e:'Cod live and breed in them.'}
],
refs:[
'Koehn, J.D. &amp; Harrington, D.J. (2006). Environmental conditions and timing for the spawning of Murray cod (<i>Maccullochella peelii peelii</i>) and the endangered trout cod (<i>M. macquariensis</i>) in southeastern Australian rivers. <i>River Research and Applications</i> 22: 327–342.',
'Lintermans, M. (2007). <i>Fishes of the Murray–Darling Basin: An Introductory Guide</i>. Murray–Darling Basin Commission, Canberra.'
]
});
