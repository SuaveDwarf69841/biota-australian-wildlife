SPECIES.push({
id:'cleaner-wrasse',name:'Bluestreak cleaner wrasse',sci:'Labroides dimidiatus',group:'Fish',family:'Labridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A small striped fish that runs a reef "cleaning station", eating parasites off much bigger fish.',
summary:'The bluestreak cleaner wrasse is a small, blue-and-black striped fish of coral reefs, including the Great Barrier Reef and Ningaloo. It sets up a cleaning station on the reef, where larger fish come to be cleaned. The wrasse picks off parasites, especially tiny crustaceans called gnathiid isopods. Grutter (1999) removed cleaners from small reefs at Lizard Island and found that client fish soon carried many more parasites, showing the cleaning is real. Cleaners sometimes cheat by biting off protective mucus, which they prefer to parasites (Grutter and Bshary 2003).',
stats:[['Length','up to ~11 cm'],['Diet','Parasites, mucus, dead skin'],['Clients','Many fish species daily'],['Home','Fixed cleaning stations']],
range:[],
points:[[145.5,-14.7,'Lizard Island, GBR'],[113.8,-22.5,'Ningaloo Reef']],
sections:[
{h:'Open for business',figs:['station'],html:`
<p>Cleaner wrasse occupy small territories, called cleaning stations, on the reef. A wrasse advertises with a bobbing "dance" and its bold stripes. Client fish visit, hold still, open their mouths and gill covers, and let the cleaner pick over their bodies. This relationship, where both partners benefit, is a classic example of <span class="key">mutualism</span>.</p>`},
{h:'Proof that cleaning works',figs:['test'],html:`
<p>Grutter (1999) tested whether cleaners really reduce parasites by removing them from some patch reefs at Lizard Island while leaving others alone. Client fish on reefs without cleaners soon carried many more gnathiid isopods than fish on reefs with cleaners. This showed that cleaner wrasse have a real effect on the health of reef fish.</p>`},
{h:'Cheats and honest cleaners',html:`
<p>Grutter and Bshary (2003) offered cleaners a choice of foods and found they prefer client mucus to parasites. Mucus protects the client's skin, so eating it is cheating. Clients respond by jolting or swimming away when bitten, and cleaners that cheat lose customers. Watching clients often see how a cleaner behaves and choose cleaners that treat others well, which helps keep cleaners honest.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Cleaning stations',text:'Fixed spots clients visit.'},
{type:'Structural',title:'Bold stripes',text:'Advertise cleaning service.'},
{type:'Behavioural',title:'Cleaning dance',text:'Bobbing signal to clients.'},
{type:'Structural',title:'Fine pointed mouth',text:'Picks small parasites.'},
{type:'Behavioural',title:'Partner control',text:'Cheating is punished by clients.'},
{type:'Behavioural',title:'Many clients',text:'Cleans many species daily.'}
],
diagrams:[
{id:'station',title:'A cleaning visit',cap:'The client poses, the cleaner removes parasites, and both benefit. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Cleaning interaction">
<defs><marker id="clw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Client arrives</text><text x="100" y="102" class="s" text-anchor="middle">poses, mouth open</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Wrasse cleans</text><text x="300" y="102" class="s" text-anchor="middle">eats parasites</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Both benefit</text><text x="500" y="102" class="s" text-anchor="middle">food and health</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#clw)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#clw)"/>
</svg>`},
{id:'test',title:'The removal experiment',cap:'Fish on reefs without cleaners carried more parasites than fish on reefs with cleaners. After Grutter (1999). Simplified.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Parasite loads with and without cleaners">
<path class="ln" d="M150,150 L560,150"/>
<rect x="200" y="110" width="100" height="40" rx="4" class="acf"/><text x="250" y="170" class="s" text-anchor="middle">With cleaners</text>
<rect x="380" y="40" width="100" height="110" rx="4" class="ocf"/><text x="430" y="170" class="s" text-anchor="middle">Cleaners removed</text>
<text x="140" y="100" class="s" text-anchor="end">Parasites</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What do cleaner wrasse eat from client fish?',o:['Scales only','Parasites, and sometimes mucus','Eggs','Fins'],a:1,e:'Mostly gnathiid isopods.'},
{q:'What did Grutter (1999) find when cleaners were removed?',o:['Fewer parasites','More parasites on client fish','No change','Fish left the reef'],a:1,e:'Cleaning really works.'},
{q:'What counts as cheating by a cleaner?',o:['Eating parasites','Biting off protective mucus','Dancing','Swimming away'],a:1,e:'Grutter &amp; Bshary (2003).'}
],
refs:[
'Grutter, A.S. (1999). Cleaner fish really do clean. <i>Nature</i> 398: 672–673.',
'Grutter, A.S. &amp; Bshary, R. (2003). Cleaner wrasse prefer client mucus: support for partner control mechanisms in cleaning interactions. <i>Proceedings of the Royal Society B</i> 270 (Suppl.): S242–S244.'
]
});
