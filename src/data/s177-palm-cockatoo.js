SPECIES.push({
id:'palm-cockatoo',name:'Palm cockatoo',sci:'Probosciger aterrimus',group:'Birds',family:'Cacatuidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A rock-star cockatoo that makes its own drumsticks and plays a beat on hollow trees.',
summary:'The palm cockatoo is a huge black cockatoo of the rainforests and woodlands of Cape York Peninsula, with a tall crest, a massive bill and bare red cheeks that flush when it is excited. Males do something almost no other animal does: they snap off a stick or seed pod, trim it into a drumstick and beat it against a hollow tree as part of their display. Heinsohn and colleagues (2017) recorded these performances and found that each male drums with a regular beat and his own personal style.',
stats:[['Length','about 55–60 cm'],['Bill','One of the largest of any parrot'],['Display','Drumming with a stick'],['Range','Cape York, Qld']],
range:[],
points:[[143.3,-12.8,'Iron Range'],[142.6,-14.6,'McIlwraith Range']],
sections:[
{h:'Drumming with tools',figs:['drum'],html:`
<p>A displaying male breaks off a stick or a hard seed pod, holds it in his foot and trims it with his bill. He then strikes it against a dead branch or the rim of a tree hollow, producing a loud, regular beat. Heinsohn and colleagues (2017) analysed many drumming sequences and found that the beats were evenly spaced, like a rhythm in music, and that each male had a recognisable style. This is <span class="key">tool use</span> for display rather than for food.</p>`},
{h:'Why drum',figs:['parts'],html:`
<p>Drumming happens near nest hollows and often in front of a female, along with crest raising, bowing and calls. Like a bowerbird\'s bower, it is a <span class="key">display structure</span> of sound: a signal that may show a male\'s quality and his claim to a hollow. Palm cockatoos need large, deep hollows to nest, and these are scarce, so advertising ownership may be especially valuable (Heinsohn et al. 2017).</p>`},
{h:'A bill like a nutcracker',html:`
<p>The enormous bill can crack some of the hardest nuts and seeds in the rainforest. The upper bill overhangs a short lower bill, so the bird can grip a nut and apply huge force while its tongue turns the food. This <span class="key">seed husking</span> ability gives the cockatoo access to foods few other animals can open.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Stick drumming',text:'Makes and uses a drumstick.'},
{type:'Behavioural',title:'Regular rhythm',text:'Evenly spaced beats.'},
{type:'Structural',title:'Massive bill',text:'Cracks very hard nuts.'},
{type:'Physiological',title:'Flushing cheeks',text:'Bare red skin changes colour.'},
{type:'Structural',title:'Erectile crest',text:'Raised during display.'},
{type:'Behavioural',title:'Hollow defence',text:'Advertises scarce nest sites.'}
],
diagrams:[
{id:'drum',title:'Making and using a drumstick',cap:'A male selects a stick or seed pod, trims it, then beats it against a hollow branch in a regular rhythm. Conceptual sequence, after Heinsohn et al. (2017).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Palm cockatoo drumming sequence">
<defs><marker id="pck" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Snap off</text><text x="100" y="97" class="b" text-anchor="middle">a stick</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Trim it</text><text x="300" y="97" class="o" text-anchor="middle">with the bill</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Beat on a</text><text x="500" y="97" class="a" text-anchor="middle">hollow tree</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#pck)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#pck)"/>
</svg>`},
{id:'parts',title:'A regular beat',cap:'Drum strikes are evenly spaced in time, like a musical rhythm. Spacing is illustrative, after Heinsohn et al. (2017).',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Evenly spaced drum beats">
<line x1="40" y1="110" x2="560" y2="110" class="ln"/>
<rect x="80" y="50" width="14" height="60" class="acf"/><rect x="160" y="50" width="14" height="60" class="acf"/><rect x="240" y="50" width="14" height="60" class="acf"/><rect x="320" y="50" width="14" height="60" class="acf"/><rect x="400" y="50" width="14" height="60" class="acf"/><rect x="480" y="50" width="14" height="60" class="acf"/>
<text x="300" y="35" class="a" text-anchor="middle">Drum strikes</text>
<text x="300" y="140" class="s" text-anchor="middle">Time</text>
</svg>`}
],
terms:[
['Tool use','Using an outside object, such as a stick, to achieve a goal; palm cockatoos use shaped sticks to drum.']
],
quiz:[
{q:'What does a male palm cockatoo use as a drumstick?',o:['Its own feather','A trimmed stick or seed pod','A stone','Its tail'],a:1,e:'Heinsohn et al. (2017).'},
{q:'What was special about the drumming rhythm?',o:['It was random','The beats were evenly spaced','It copied other species','It was silent'],a:1,e:'Like a musical rhythm.'},
{q:'Why might drumming happen near nest hollows?',o:['To scare away fish','To advertise ownership of a scarce hollow','To find water','To attract insects'],a:1,e:'Large hollows are scarce.'}
],
refs:[
'Heinsohn, R., Zdenek, C.N., Cunningham, R.B., Endler, J.A. &amp; Langmore, N.E. (2017). Tool-assisted rhythmic drumming in palm cockatoos shares key elements of human instrumental music. <i>Science Advances</i> 3: e1602399.'
]
});
