SPECIES.push({
id:'magpie',name:'Australian magpie',sci:'Gymnorhina tibicen',group:'Birds',family:'Artamidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A clever, group-living songbird with a carolling song, a fierce nest defence and a brain shaped by its social life.',
summary:'The Australian magpie is a black-and-white songbird found across most of Australia, from farmland to city parks. It lives in territorial groups that defend their area year-round with loud, complex carolling songs. Magpies forage on the ground for invertebrates, remember individual people, and in spring some males swoop intruders near the nest. Research on wild magpies links group size to cognitive performance.',
stats:[['Length','~37–43 cm'],['Mass','~220–350 g'],['Group size','2 to ~12+'],['Lifespan','~20+ years recorded']],
range:[[[113.5,-22],[114.5,-26],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.3,-17],[139,-17.4],[136,-15],[136.8,-12],[132,-11.3],[129.5,-14.7],[126.5,-14],[122.5,-17],[120,-19.8],[117,-20.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Clever birds in bigger groups',figs:['cognition'],html:`
<p>Ashton, Ridley, Edwards and Thornton (2018) gave wild magpies in Western Australia four puzzle tasks testing <span class="key">inhibitory control</span> (resisting an obvious but wrong response), associative learning, reversal learning and spatial memory. Individual scores were correlated across tasks, suggesting a shared factor of general cognitive performance.</p>
<p>Birds living in larger groups performed better. In young birds this difference appeared during development, between about 100 and 200 days after fledging, consistent with the idea that the demands of social life shape cognitive development (the <span class="key">social intelligence hypothesis</span>). Females that performed better also raised more young, linking cognition to reproductive success.</p>`},
{h:'Song and territory',html:`
<p>Magpies are songbirds with a complex <span class="key">syrinx</span>. Group members sing together in a loud chorus called <span class="key">carolling</span>, often at dawn, to advertise and defend their territory against neighbouring groups. They can also mimic other species and sounds. Territories are held for years, and groups patrol their boundaries.</p>`},
{h:'Swooping',figs:['swoop'],html:`
<p>During the breeding season (about August to November in the south), a minority of magpies, mostly males, swoop people, cyclists and animals that come near the nest. Swooping is a form of <span class="key">nest defence</span>. Magpies recognise individual human faces and may target the same people repeatedly while ignoring others they have learned are harmless. Swooping usually stops once chicks leave the nest.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Ground foraging',html:`
<p>Magpies walk across open ground and probe the soil with their strong, straight bills for beetle larvae, worms and other invertebrates. They often tilt their head as if listening, and can detect larvae moving under the surface before digging them out.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Group living',text:'Larger groups are linked to better cognitive performance.'},
{type:'Behavioural',title:'Carolling',text:'Group chorus song advertises and defends territory.'},
{type:'Behavioural',title:'Nest defence by swooping',text:'Deters potential predators near the nest.'},
{type:'Behavioural',title:'Individual face recognition',text:'Distinguishes threatening from harmless people.'},
{type:'Structural',title:'Strong probing bill',text:'Extracts invertebrates from soil.'},
{type:'Structural',title:'Complex syrinx',text:'Produces rich, varied song and mimicry.'}
],
diagrams:[
{id:'cognition',title:'Group size and cognitive performance',cap:'Magpies from larger groups scored higher on a set of cognitive tasks, and the difference developed as juveniles grew. Schematic trend after Ashton et al. (2018), not real data points.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Group size vs cognition">
<line class="ln" x1="70" y1="210" x2="560" y2="210"/><line class="ln" x1="70" y1="30" x2="70" y2="210"/>
<path d="M90,190 L540,60" class="ac" fill="none" stroke-width="3"/>
${[[110,180],[170,170],[220,150],[270,155],[330,120],[380,118],[430,95],[490,80],[520,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" class="blf"/>`).join('')}
<text x="315" y="244" class="s" text-anchor="middle">Group size (number of magpies)</text>
<text x="80" y="24" class="s">Cognitive score</text>
<text x="540" y="46" class="a" text-anchor="end">larger groups score higher</text>
</svg>`},
{id:'swoop',title:'Swooping season',cap:'Swooping peaks when there are eggs and chicks in the nest and stops after the young fledge. Timing varies with location; shown for southern Australia. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Magpie swooping season">
<line class="ln" x1="40" y1="160" x2="570" y2="160"/>
${['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=>`<text x="${62+i*44}" y="184" class="s" text-anchor="middle">${m}</text>`).join('')}
<rect x="370" y="100" width="150" height="40" rx="10" class="ocf"/><text x="445" y="125" class="o" text-anchor="middle">Swooping</text>
<rect x="330" y="50" width="220" height="34" rx="10" class="acf"/><text x="440" y="72" class="a" text-anchor="middle">Nesting season</text>
</svg>`}
],
terms:[
['Inhibitory control','The ability to suppress an automatic or tempting response in favour of a more appropriate one.'],
['Social intelligence hypothesis','The idea that the challenges of living in social groups drive the development of cognitive abilities.'],
['Syrinx','The vocal organ of birds, located where the trachea divides into the two bronchi.'],
['Carolling','The loud, melodious group song of Australian magpies.'],
['Nest defence','Behaviour that protects eggs or young from predators.']
],
quiz:[
{q:'Which magpies performed best on cognitive tasks?',o:['Those in smaller groups','Those in larger groups','Only males','Only juveniles'],a:1,e:'Ashton et al. (2018).'},
{q:'What was cognitive performance linked to in females?',o:['Plumage','Reproductive success','Body size','Song length'],a:1,e:'Better-performing females raised more young.'},
{q:'Why do magpies swoop?',o:['To catch prey','To defend nests during breeding','For fun','To migrate'],a:1,e:'It stops once chicks fledge.'},
{q:'What is carolling?',o:['A swooping display','A group territorial song','A begging call','A courtship dance'],a:1,e:'It advertises the group\'s territory.'}
],
refs:[
'Ashton, B.J., Ridley, A.R., Edwards, E.K. &amp; Thornton, A. (2018). Cognitive performance is linked to group size and affects fitness in Australian magpies. <i>Nature</i> 554: 364–367.',
'Kaplan, G. (2019). <i>Australian Magpie: Biology and Behaviour of an Unusual Songbird</i>, 2nd edn. CSIRO Publishing.'
]
});
