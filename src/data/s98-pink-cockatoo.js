SPECIES.push({
id:'pink-cockatoo',name:'Pink cockatoo (Major Mitchell\'s)',sci:'Lophochroa leadbeateri',group:'Birds',family:'Cacatuidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A salmon-pink cockatoo of the arid inland that needs large territories and old tree hollows to breed.',
summary:'The pink cockatoo, long known as Major Mitchell\'s cockatoo, is a soft pink and white cockatoo with a red-and-yellow banded crest. It lives in semi-arid woodlands and mallee across inland Australia. Pairs stay together all year and spread far apart to nest in tree hollows, then join small nomadic flocks outside the breeding season. Rowley and Chapman (1991) studied a population for many years on the edge of the Western Australian wheatbelt.',
stats:[['Length','~35–40 cm'],['Clutch','usually 3–4 eggs'],['Nest spacing','never closer than ~1 km'],['Adult survival','~88% per year']],
range:[[[114.5,-27],[118,-25],[123,-24.5],[128,-24],[133,-23.5],[138,-24],[143,-25],[147,-27],[148,-31],[146,-34.5],[142.5,-35.8],[139.5,-34.5],[137,-33],[134,-31.5],[128,-30.5],[122,-31.5],[117.5,-31.5]]],
sections:[
{h:'Spacing out to breed',figs:['spacing'],html:`
<p>Rowley &amp; Chapman (1991) found that breeding pairs nested in the same area each year and never closer than about 1 km to another pair; the average distance to the nearest neighbouring nest was about 2.7 km. Such wide spacing probably ensures enough food within reach of each nest in a sparse, dry landscape. Pairs used tree hollows that were typically shallow (under 1 m deep) and high off the ground.</p>`},
{h:'Breeding success',figs:['success'],html:`
<p>Of eggs laid, 84% hatched and 64% of nestlings fledged, adding about 1.27 independent young per pair each autumn. Adult survival was high, about 88% a year. Long lives and steady but modest breeding are typical of large parrots, a <span class="key">slow life history</span> that makes populations sensitive to the loss of adults or of nesting trees.</p>`},
{h:'Pairs and flocks',html:`
<p>Pairs stay together all year. Outside the breeding season they join local nomadic flocks of 30–50 birds, which roam to find seeds, fruits and roots. Their strong, curved bill cracks hard seeds such as those of native melons and cypress pines, and the bold crest is raised in display and alarm.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Widely spaced nests',text:'At least ~1 km between breeding pairs.'},
{type:'Behavioural',title:'Year-round pair bond',text:'Partners stay together.'},
{type:'Behavioural',title:'Seasonal flocking',text:'Joins nomadic flocks of 30–50 outside breeding.'},
{type:'Structural',title:'Powerful bill',text:'Cracks hard seeds.'},
{type:'Structural',title:'Display crest',text:'Raised in courtship and alarm.'},
{type:'Physiological',title:'Slow life history',text:'High adult survival, modest yearly breeding.'}
],
diagrams:[
{id:'spacing',title:'Nest spacing in the wheatbelt',cap:'Breeding pairs nested at least about 1 km apart, with an average nearest-neighbour distance of about 2.7 km. After Rowley &amp; Chapman (1991). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Nest spacing">
${[[100,70],[290,150],[470,60],[520,170],[180,170]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="45" class="lnf" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="8" class="ocf"/>`).join('')}
<path class="ac" d="M100,70 L180,170" stroke-width="2"/><text x="125" y="135" class="a" text-anchor="end">~2.7 km</text>
<text x="300" y="30" class="s" text-anchor="middle">Each pair keeps its own area</text>
</svg>`},
{id:'success',title:'From egg to independent young',cap:'84% of eggs hatched and 64% of nestlings fledged, giving about 1.27 independent young per pair each year. Data from Rowley &amp; Chapman (1991).',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Breeding success funnel">
<path class="ln" d="M110,30 L110,180 L560,180"/>
<rect x="150" y="30" width="100" height="150" class="lnf"/><rect x="300" y="54" width="100" height="126" class="acf"/><rect x="450" y="99" width="100" height="81" class="ocf"/>
<text x="200" y="22" class="s" text-anchor="middle">Eggs 100%</text><text x="350" y="47" class="a" text-anchor="middle">Hatched 84%</text><text x="500" y="92" class="o" text-anchor="middle">Fledged ~54%</text>
<text x="330" y="205" class="s" text-anchor="middle">64% of hatchlings fledged</text>
</svg>`}
],
terms:[
['Slow life history','A pattern of long life, late maturity and few offspring per year.']
],
quiz:[
{q:'How far apart did pink cockatoo pairs nest?',o:['Side by side','Never closer than ~1 km','Exactly 100 m','In colonies'],a:1,e:'Rowley & Chapman (1991).'},
{q:'What was annual adult survival?',o:['~20%','~50%','~88%','100%'],a:2,e:'A slow life history.'},
{q:'What do pairs do outside the breeding season?',o:['Separate','Join nomadic flocks of 30–50','Migrate overseas','Hibernate'],a:1,e:'Pairs stay together within flocks.'}
],
refs:[
'Rowley, I. &amp; Chapman, G. (1991). The breeding biology, food, social organisation, demography and conservation of the Major Mitchell or pink cockatoo, <i>Cacatua leadbeateri</i>, on the margin of the Western Australian wheatbelt. <i>Australian Journal of Zoology</i> 39: 211–261.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4. Oxford University Press, Melbourne.'
]
});
