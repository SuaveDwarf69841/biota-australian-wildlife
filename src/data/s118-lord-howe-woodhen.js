SPECIES.push({
id:'lord-howe-woodhen',name:'Lord Howe woodhen',sci:'Hypotaenidia sylvestris',group:'Birds',family:'Rallidae',
iucn:'Endangered',epbc:'Vulnerable',
tagline:'A flightless island rail brought back from about ten breeding pairs.',
summary:'The Lord Howe woodhen is a flightless rail found only on Lord Howe Island, about 600 km east of the New South Wales coast. Like many island birds, it evolved without mammal predators and became bold, ground-living and flightless. By the late 1970s only about ten breeding pairs survived on a remote mountaintop. Miller and Mullette (1985) describe how removing feral pigs and a captive-breeding program restored the population.',
stats:[['Length','~32–42 cm'],['Flight','Flightless'],['Low point','~10 breeding pairs'],['Diet','Worms, insects, grubs in litter']],
range:[],
points:[[153.6,-31.55,'Lord Howe Is. (600 km E)']],
sections:[
{h:'Life without predators',figs:['island'],html:`
<p>Lord Howe Island had no native land mammals. Woodhens therefore faced little threat on the ground, and their wings became short and weak while legs and bill suited probing leaf litter. This <span class="key">island release from predators</span> also made them tame and curious. When people arrived with pigs, cats, dogs and rats, a flightless, fearless bird with ground nests was highly vulnerable.</p>`},
{h:'Brought back from the brink',figs:['recovery'],html:`
<p>Miller &amp; Mullette (1985) report that by 1980 there were at most ten breeding pairs, and that adult deaths outnumbered young surviving to adulthood. Feral pigs, which dug up nests and competed for food, were removed from 1979 to 1981. In 1980 the three healthy pairs were taken into <span class="key">captive breeding</span>, producing 66 chicks, and dozens of captive-bred birds were released. Woodhens then spread back into areas where pigs had been removed.</p>`},
{h:'Feeding in the litter',html:`
<p>Woodhens search the forest floor by turning over leaves and probing soil with a long, slightly curved bill for earthworms, grubs and crustaceans. Pairs defend territories year round and both parents care for the chicks. Rodent eradication on the island in 2019 removed another threat to eggs and chicks.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Reduced wings',text:'Flightless on a predator-free island.'},
{type:'Structural',title:'Probing bill',text:'Finds worms and grubs in litter.'},
{type:'Structural',title:'Strong legs',text:'Walks and runs on the forest floor.'},
{type:'Behavioural',title:'Litter foraging',text:'Turns leaves to find prey.'},
{type:'Behavioural',title:'Year-round territories',text:'Pairs defend feeding areas.'},
{type:'Behavioural',title:'Biparental care',text:'Both parents raise chicks.'}
],
diagrams:[
{id:'island',title:'Island traits and new threats',cap:'Traits suited to a predator-free island became liabilities when introduced mammals arrived. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Island traits and threats">
<defs><marker id="lhw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="220" height="70" rx="10" class="acf"/><text x="130" y="80" class="a" text-anchor="middle">No mammal predators</text><text x="130" y="102" class="s" text-anchor="middle">flightless, tame, ground nests</text>
<rect x="360" y="50" width="220" height="70" rx="10" class="ocf"/><text x="470" y="80" class="o" text-anchor="middle">Pigs, cats, rats arrive</text><text x="470" y="102" class="s" text-anchor="middle">nests and birds lost</text>
<path class="ac" d="M244,85 L356,85" marker-end="url(#lhw)"/>
</svg>`},
{id:'recovery',title:'Steps in the recovery',cap:'Pig removal, captive breeding and release turned the decline around. After Miller &amp; Mullette (1985). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Recovery steps">
<path class="ln" d="M60,150 L570,150"/>
<rect x="80" y="125" width="80" height="25" class="ocf"/><rect x="230" y="115" width="80" height="35" class="blf"/><rect x="380" y="80" width="80" height="70" class="acf"/>
<text x="120" y="115" class="o" text-anchor="middle">~10 pairs</text><text x="270" y="105" class="b" text-anchor="middle">Pigs removed</text><text x="420" y="70" class="a" text-anchor="middle">Captive-bred release</text>
<text x="120" y="172" class="s" text-anchor="middle">late 1970s</text><text x="270" y="172" class="s" text-anchor="middle">1979–81</text><text x="420" y="172" class="s" text-anchor="middle">early 1980s</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Why did woodhens become flightless?',o:['Strong winds','No mammal predators on the island','Too heavy to fly','Captivity'],a:1,e:'Island release from predators.'},
{q:'How many breeding pairs were left around 1980?',o:['About 10','About 100','About 1000','None'],a:0,e:'Miller & Mullette (1985).'},
{q:'Which introduced animal was removed first?',o:['Cane toads','Feral pigs','Foxes','Rabbits'],a:1,e:'Pigs dug up nests.'}
],
refs:[
'Miller, B. &amp; Mullette, K.J. (1985). Rehabilitation of an endangered Australian bird: the Lord Howe Island woodhen <i>Tricholimnas sylvestris</i> (Sclater). <i>Biological Conservation</i> 34: 55–95.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1993). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, vol. 2. Oxford University Press, Melbourne.'
]
});
