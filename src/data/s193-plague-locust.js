SPECIES.push({
id:'plague-locust',name:'Australian plague locust',sci:'Chortoicetes terminifera',group:'Insects',family:'Acrididae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A grasshopper that changes its behaviour when crowded and can form swarms of billions.',
summary:'The Australian plague locust is a small grasshopper of the inland grasslands of eastern and western Australia. Most of the time it lives at low numbers and behaves like an ordinary grasshopper. But after good rains, when numbers build up, the insects begin to crowd together, march in bands and later fly in huge swarms that can damage crops and pasture. Gray and colleagues (2009) showed that crowding alone switches young locusts from avoiding each other to being attracted to each other.',
stats:[['Length','about 2–4 cm'],['Swarms','Can contain billions'],['Diet','Grasses and crops'],['Trigger','Rain, then crowding']],
range:[],
points:[[118.5,-31.5,'WA wheatbelt'],[139.5,-30.5,'NE South Australia'],[146.0,-28.5,'SW Queensland'],[146.0,-33.0,'Central-west NSW']],
sections:[
{h:'Changing with the crowd',figs:['phase'],html:`
<p>Locusts show <span class="key">phase polyphenism</span>: the same species can exist in a solitary form and a gregarious, swarming form. Gray and colleagues (2009) kept young Australian plague locusts either alone or in crowds. Isolated locusts tended to avoid others, while crowded ones became more active and were drawn towards other locusts. This <span class="key">phenotypic plasticity</span> in behaviour is the first step towards forming marching bands and swarms.</p>`},
{h:'From rain to swarm',figs:['cycle'],html:`
<p>Heavy rain in the inland produces a flush of green grass. Locusts breed fast on this food, laying eggs in bare soil, and numbers can rise very quickly over a few generations. As the grass dries off, the crowded hoppers band together and the winged adults take off in swarms, flying on warm winds to new areas, sometimes hundreds of kilometres away.</p>`},
{h:'Surviving the dry',html:`
<p>In dry times, eggs laid in the soil can pause their development in a state of <span class="key">seasonal diapause</span> and wait for rain. This lets the population survive long droughts at low numbers, ready to respond quickly when conditions improve.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Crowding response',text:'Becomes attracted to others.'},
{type:'Behavioural',title:'Marching bands',text:'Young move together.'},
{type:'Behavioural',title:'Swarm flight',text:'Adults travel far on winds.'},
{type:'Physiological',title:'Fast breeding',text:'Numbers rise after rain.'},
{type:'Physiological',title:'Egg diapause',text:'Eggs wait for rain.'},
{type:'Structural',title:'Strong jumping legs',text:'Escape and movement.'}
],
diagrams:[
{id:'phase',title:'Solitary versus gregarious',cap:'Isolated young locusts avoid others; crowded ones are attracted to them. Conceptual, after Gray et al. (2009).',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Locust phase change">
<defs><marker id="apl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="50" width="200" height="80" rx="14" class="blf"/><text x="130" y="85" class="b" text-anchor="middle">Solitary</text><text x="130" y="107" class="s" text-anchor="middle">avoids others</text>
<rect x="370" y="50" width="200" height="80" rx="14" class="ocf"/><text x="470" y="85" class="o" text-anchor="middle">Gregarious</text><text x="470" y="107" class="s" text-anchor="middle">joins others</text>
<path class="ac" d="M232,90 L366,90" marker-end="url(#apl)"/>
<text x="300" y="80" class="a" text-anchor="middle">crowding</text>
</svg>`},
{id:'cycle',title:'How a plague builds',cap:'Rain brings green grass, fast breeding raises numbers, and crowding leads to bands and swarms. Conceptual.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Locust plague build-up">
<defs><marker id="apm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Rain,</text><text x="100" y="97" class="b" text-anchor="middle">green grass</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="acf"/><text x="300" y="75" class="a" text-anchor="middle">Fast breeding,</text><text x="300" y="97" class="a" text-anchor="middle">crowding</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="ocf"/><text x="500" y="75" class="o" text-anchor="middle">Bands</text><text x="500" y="97" class="o" text-anchor="middle">and swarms</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#apm)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#apm)"/>
</svg>`}
],
terms:[
['Phase polyphenism','The ability of one species to switch between distinct forms, such as solitary and swarming locusts, depending on conditions like crowding.']
],
quiz:[
{q:'What triggers the switch to gregarious behaviour?',o:['Cold weather','Crowding','Moonlight','Salt'],a:1,e:'Gray et al. (2009).'},
{q:'What usually comes before a locust plague?',o:['Drought only','Heavy rain and green grass','Snow','Bushfire'],a:1,e:'Food lets numbers build up.'},
{q:'How do eggs survive long dry periods?',o:['They float','They pause in diapause until rain','They hatch early','They are eaten'],a:1,e:'Seasonal diapause.'}
],
refs:[
'Gray, L.J., Sword, G.A., Anstey, M.L., Clissold, F.J. &amp; Simpson, S.J. (2009). Behavioural phase polyphenism in the Australian plague locust (<i>Chortoicetes terminifera</i>). <i>Biology Letters</i> 5: 306–309.'
]
});
