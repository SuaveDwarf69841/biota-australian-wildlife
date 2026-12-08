SPECIES.push({
id:'kookaburra',name:'Laughing kookaburra',sci:'Dacelo novaeguineae',group:'Birds',family:'Alcedinidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A giant land-dwelling kingfisher with family choruses, helpers at the nest and siblicidal chicks.',
summary:'The world\'s largest kingfisher, native to eastern Australia and introduced to the south-west and Tasmania. Its laughing chorus is a territorial signal from cooperative family groups, and its breeding system is a textbook case of cooperative breeding and sibling conflict.',
stats:[['Length','~40–47 cm'],['Mass','~300–450 g'],['Clutch','usually 3 eggs'],['Group size','2 to ~8 birds']],
range:[[[142,-10.5],[146,-15],[150,-22],[153.6,-26],[153.4,-29],[150,-37.5],[146,-39],[140.8,-38],[138,-35],[137.5,-33],[141,-30],[143,-25],[141.5,-18]],[[114.8,-30],[117,-30.5],[118.5,-34],[115,-34.5]],[[143.5,-39.5],[149,-39.5],[149,-44],[143.5,-44]]],
sections:[
{h:'A kingfisher that rarely fishes',html:`
<p>Kookaburras are kingfishers (Alcedinidae), but they live in open forest and woodland, far from water, and hunt on land. They are <span class="key">sit-and-wait predators</span>: they perch quietly, scan the ground with binocular vision, then drop onto prey such as insects, worms, crustaceans, frogs, lizards, snakes, small mammals and nestling birds. The large, heavy bill seizes prey; larger animals are beaten against a branch or dropped to kill and soften them before being swallowed whole. Indigestible parts are coughed up as pellets.</p>`},
{h:'The laughing chorus',html:`
<p>The famous "laugh" is a <span class="key">territorial chorus</span>. Members of a group call together, often at dawn and dusk, and neighbouring groups answer. Choruses advertise that a territory is occupied and how many birds defend it. Larger groups produce louder, longer choruses. Territories are defended year-round, and groups that hold good territories can keep them for many years.</p>`},
{h:'Cooperative breeding',figs:['coop'],html:`
<p>Kookaburras are <span class="key">cooperative breeders</span>. A dominant breeding pair is assisted by <span class="key">helpers</span>, usually their own offspring from previous seasons, which stay in the natal territory for one to several years. Helpers incubate eggs, brood and feed nestlings, and defend the territory.</p>
<p>Why stay and help rather than breed? Suitable territories with nest hollows are limited, so young birds may have little chance of breeding independently (<b>ecological constraints</b>). By helping raise siblings, helpers gain <span class="key">indirect fitness</span> (they share genes with the chicks), and they gain experience and a chance to inherit the territory. Legge (2000) found that helpers increased the provisioning of chicks and reduced the work of breeders.</p>`},
{h:'Siblicide',html:`
<p>Eggs are laid a day or two apart and incubation starts with the first egg, so chicks hatch <span class="key">asynchronously</span>. The first-hatched chicks are larger. Newly hatched kookaburras have a sharp hook on the tip of the bill, and older chicks often attack younger siblings in the first days after hatching, sometimes killing them (<span class="key">siblicide</span>). Legge (2000) found that siblicide was most common when the brood contained chicks of the same sex, and it occurred even when food was plentiful, so it is not simply a response to starvation. The bill hook is lost as chicks grow.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Nesting and conservation',html:`
<p>Kookaburras nest in tree hollows, which can take a century or more to form in eucalypts, or in arboreal termite mounds that they excavate. The species is common and listed as Least Concern. Outside its native range (south-west Western Australia, Tasmania), it is an introduced predator that may affect small native reptiles, frogs and nestlings.</p>`}
],
adaptations:[
{type:'Structural',title:'Heavy bill',text:'Seizes and holds prey, which is beaten against branches before swallowing.'},
{type:'Behavioural',title:'Sit-and-wait hunting',text:'Perching and pouncing uses little energy.'},
{type:'Behavioural',title:'Group territorial chorus',text:'Advertises territory occupancy and group size.'},
{type:'Behavioural',title:'Helpers at the nest',text:'Older offspring help raise siblings.'},
{type:'Structural',title:'Hatchling bill hook',text:'A temporary hook used in early sibling attacks.'},
{type:'Behavioural',title:'Hollow and termite-mound nesting',text:'Secure nest sites protect eggs and young.'}
],
diagrams:[
{id:'coop',title:'A kookaburra family group',cap:'The dominant pair breeds; helpers (usually offspring from previous years) share incubation, feeding and defence. Helpers gain indirect fitness through related chicks and may later inherit the territory. After Legge (2000).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Kookaburra cooperative group diagram"><defs><marker id="kka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="190" y="16" width="220" height="50" rx="14" class="ocf"/><text x="214" y="46" class="h">Breeding pair</text>
${[30,160,450].map((x,i)=>`<rect x="${x}" y="110" width="120" height="44" rx="12" class="lnf"/><text x="${x+60}" y="137" class="s" text-anchor="middle">Helper ${i+1}</text>`).join('')}
<ellipse cx="300" cy="235" rx="120" ry="30" class="acf"/><text x="248" y="240" class="a">Chicks in hollow</text>
${[[90,240],[220,265],[510,360]].map(([x,t])=>`<path class="ac" d="M${x},156 L${t},208" marker-end="url(#kka)"/>`).join('')}
<path class="ac" d="M300,68 L300,200" marker-end="url(#kka)" stroke-dasharray="5 4"/>
<text x="20" y="92" class="s">Helpers = offspring of earlier years</text>
</svg>`}
],
terms:[
['Sit-and-wait predator','A predator that waits at a vantage point and ambushes prey that comes close.'],
['Territorial chorus','Coordinated calling by group members that advertises territory ownership.'],
['Cooperative breeding','A system in which individuals other than the parents help raise young.'],
['Helper','A non-breeding group member that assists in raising another pair\'s young.'],
['Indirect fitness','Genetic success gained by helping relatives reproduce.'],
['Hatching asynchrony','Eggs in a clutch hatching on different days, producing chicks of different sizes.',],
['Siblicide','The killing of one sibling by another.']
],
quiz:[
{q:'What is the main function of the kookaburra\'s laughing chorus?',o:['Hunting','Advertising territory ownership','Attracting prey','Navigation'],a:1,e:'Group choruses advertise occupancy and group size.'},
{q:'Who are kookaburra helpers usually?',o:['Unrelated adults','Offspring from previous seasons','Other species','Juvenile males from other groups only'],a:1,e:'Helpers are usually the breeders\' own earlier offspring.'},
{q:'What makes siblicide possible in kookaburra broods?',o:['Synchronous hatching','Asynchronous hatching and a sharp bill hook in hatchlings','Parents feeding only one chick','Cold nests'],a:1,e:'Older, larger chicks attack younger ones using a temporary bill hook.'},
{q:'How do kookaburras deal with large prey such as snakes?',o:['Drown them','Beat them against a branch or drop them','Store them in caches','Share with other species'],a:1,e:'Bashing kills and softens prey before swallowing.'}
],
refs:[
'Legge, S. (2000). Siblicide in the cooperatively breeding laughing kookaburra (<i>Dacelo novaeguineae</i>). <i>Behavioral Ecology and Sociobiology</i> 48: 293–302.',
'Legge, S. (2000). The effect of helpers on reproductive success in the laughing kookaburra. <i>Journal of Animal Ecology</i> 69: 714–724.',
'Legge, S. &amp; Cockburn, A. (2000). Social and mating system of cooperatively breeding laughing kookaburras (<i>Dacelo novaeguineae</i>). <i>Behavioral Ecology and Sociobiology</i> 47: 220–229.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4. Oxford University Press.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Dacelo%20novaeguineae">Atlas of Living Australia</a>.'
]
});
