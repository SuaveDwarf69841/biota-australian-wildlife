SPECIES.push({
id:'regent-honeyeater',name:'Regent honeyeater',sci:'Anthochaera phrygia',group:'Birds',family:'Meliphagidae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A black-and-gold honeyeater so rare that young males are forgetting their own song.',
summary:'The regent honeyeater is a striking black-and-yellow honeyeater of the box-ironbark woodlands of south-eastern Australia. It follows the irregular flowering of a few key eucalypts across large areas. Clearing of fertile woodlands has reduced the wild population to perhaps a few hundred birds. Crates et al. (2021) found that with so few adults to learn from, many young males now sing the songs of other species instead, and this harms their breeding success.',
stats:[['Length','~20–24 cm'],['Wild population','~200–400 birds'],['Diet','nectar, insects, lerps'],['Key trees','mugga ironbark, yellow box, white box']],
range:[[[146.0,-36.6],[148.2,-35.4],[150.2,-32.8],[151.2,-30.0],[152.0,-28.3],[151.0,-28.0],[149.4,-30.8],[147.6,-33.8],[146.5,-35.6],[145.2,-36.8]]],
sections:[
{h:'Song is learned',figs:['song'],html:`
<p>Like many songbirds, young male honeyeaters learn their song by listening to older males, a process called <span class="key">vocal learning</span>. Songs passed between generations form a <span class="key">vocal culture</span>. Crates et al. (2021) recorded wild males and found that 12% sang no regent honeyeater song at all, copying other species such as friarbirds instead, and 27% sang songs that differed from the regional norm.</p>`},
{h:'Wrong song, fewer chicks',figs:['fitness'],html:`
<p>Males with unusual songs were less likely to have a mate, and paired males with non-standard songs were less likely to get as far as laying eggs. When populations become very small and scattered, young birds may not hear enough adults to learn properly. Loss of culture can therefore become an extra threat on top of habitat loss. Captive-bred birds are now tutored with recordings of wild song before release.</p>`},
{h:'Tracking the flowers',html:`
<p>Regent honeyeaters rely on eucalypts that flower heavily but irregularly. Birds move long distances to find blooming trees, behaviour described as <span class="key">nomadic</span>. Their brush-tipped tongues collect nectar, and they also eat insects and sugary lerps. Large, old trees produce the most nectar, so clearing of fertile valleys removed their richest feeding sites.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Vocal learning',text:'Young males learn songs from adults.'},
{type:'Behavioural',title:'Nomadic movement',text:'Follows irregular eucalypt flowering.'},
{type:'Structural',title:'Brush-tipped tongue',text:'Collects nectar from flowers.'},
{type:'Behavioural',title:'Mixed diet',text:'Nectar, insects and lerps.'},
{type:'Structural',title:'Bold plumage',text:'Black-and-gold patterning used in signalling.'},
{type:'Behavioural',title:'Aggressive defence of blossoms',text:'Defends rich flowering trees.'}
],
diagrams:[
{id:'song',title:'How song culture breaks down',cap:'With many adults, young males learn the species\' song; with few adults, they may copy other species instead. After Crates et al. (2021). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Song learning">
<defs><marker id="rgh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="20" width="200" height="60" rx="10" class="acf"/><text x="120" y="55" class="a" text-anchor="middle">Many adult tutors</text>
<rect x="380" y="20" width="200" height="60" rx="10" class="acf"/><text x="480" y="55" class="a" text-anchor="middle">Normal song</text>
<rect x="20" y="130" width="200" height="60" rx="10" class="ocf"/><text x="120" y="165" class="o" text-anchor="middle">Few adult tutors</text>
<rect x="380" y="130" width="200" height="60" rx="10" class="ocf"/><text x="480" y="165" class="o" text-anchor="middle">Other species\' songs</text>
<path class="ac" d="M222,50 L376,50" marker-end="url(#rgh)"/><path class="ac" d="M222,160 L376,160" marker-end="url(#rgh)"/>
</svg>`},
{id:'fitness',title:'Song type in wild males',cap:'Of wild males recorded, 12% sang only other species\' songs and 27% in total sang non-standard songs. Data from Crates et al. (2021).',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Song types bar chart">
<path class="ln" d="M110,30 L110,180 L560,180"/>
<rect x="150" y="70" width="100" height="110" class="acf"/><rect x="300" y="155" width="100" height="25" class="ocf"/><rect x="450" y="124" width="100" height="56" class="lnf"/>
<text x="200" y="62" class="a" text-anchor="middle">73%</text><text x="350" y="147" class="o" text-anchor="middle">12%</text><text x="500" y="116" class="s" text-anchor="middle">27%</text>
<text x="200" y="200" class="s" text-anchor="middle">Regional norm</text><text x="350" y="200" class="s" text-anchor="middle">Other species</text><text x="500" y="200" class="s" text-anchor="middle">All non-norm</text>
</svg>`}
],
terms:[
['Vocal learning','Acquiring songs or calls by listening to and copying others.'],
['Vocal culture','Songs or calls passed between generations by learning, forming local traditions.']
],
quiz:[
{q:'What share of wild males sang only other species\' songs?',o:['1%','12%','50%','90%'],a:1,e:'Crates et al. (2021).'},
{q:'Why are young males losing their song?',o:['Noise from cities','Too few adults to learn from','Disease','Changes in diet'],a:1,e:'The population is tiny and scattered.'},
{q:'How do regent honeyeaters find food?',o:['They stay in one tree','They move nomadically to flowering eucalypts','They eat seeds only','They hunt fish'],a:1,e:'Flowering is irregular.'}
],
refs:[
'Crates, R., Langmore, N., Ranjard, L., Stojanovic, D., Rayner, L., Ingwersen, D. &amp; Heinsohn, R. (2021). Loss of vocal culture and fitness costs in a critically endangered songbird. <i>Proceedings of the Royal Society B</i> 288: 20210225.',
'Higgins, P.J., Peter, J.M. &amp; Steele, W.K. (eds) (2001). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 5. Oxford University Press, Melbourne.'
]
});
