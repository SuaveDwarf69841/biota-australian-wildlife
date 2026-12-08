SPECIES.push({
id:'australian-fur-seal',name:'Australian fur seal',sci:'Arctocephalus pusillus doriferus',group:'Placental mammals',family:'Otariidae',
iucn:'Least Concern',epbc:'Listed marine species',
tagline:'A large eared seal that dives to the floor of Bass Strait to hunt and returns to feed its pup on land.',
summary:'Australian fur seals breed on rocky islands in Bass Strait and nearby coasts of Victoria and Tasmania. Males can weigh over 300 kg, several times more than females. They have external ear flaps and can turn their hind flippers forward to walk on land. Arnould and Hindell (2001) tracked mothers from Kanowna Island and found they make repeated foraging trips of several days, diving to the sea floor of Bass Strait, then return to suckle their pups.',
stats:[['Male mass','~220–360 kg'],['Female mass','~40–110 kg'],['Typical dive depth','~65–85 m'],['Foraging trip','~4–7 days']],
range:[],
points:[[145.1,-38.5,'Seal Rocks'],[148.3,-40.4,'Bass Strait islands']],
sections:[
{h:'Hunting on the sea floor',figs:['dive'],html:`
<p>Arnould &amp; Hindell (2001) attached dive recorders to females from Kanowna Island. 78% of dives were U-shaped, reaching 65–85 m, about the depth of the Bass Strait sea floor, showing that these seals practise <span class="key">benthic foraging</span>, unusual among fur seals. Dives averaged 2–3.7 minutes, with a maximum of 8.9 minutes, and about 17% exceeded the estimated <span class="key">aerobic dive limit</span>. Females foraged almost entirely within Bass Strait.</p>`},
{h:'Commuting mothers',figs:['trips'],html:`
<p>Mothers alternate between feeding at sea and nursing ashore. Foraging trips lasted about 6.8 days in winter and 3.7 days in summer, while visits ashore lasted about 1.7 days. Pups fast while their mothers are away, relying on rich, fatty milk. This pattern of <span class="key">maternal attendance</span> lets mothers travel far to feed while still raising a pup for about a year.</p>`},
{h:'Fur and flippers',html:`
<p>Fur seals have two layers of hair: long guard hairs and dense underfur that traps air, keeping water away from the skin. A layer of blubber adds insulation. Large fore-flippers provide thrust in water, and rotating hind flippers let them walk and even gallop on rocks. Strong <span class="key">sexual dimorphism</span> in size reflects competition among males for breeding territories.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Benthic foraging',text:'Dives to the sea floor of Bass Strait.'},
{type:'Physiological',title:'Extended dives',text:'Some dives exceed the aerobic dive limit.'},
{type:'Behavioural',title:'Foraging trips',text:'Mothers alternate days at sea with nursing ashore.'},
{type:'Physiological',title:'Rich milk',text:'Supports pups during long fasts.'},
{type:'Structural',title:'Dense underfur',text:'Traps air for insulation.'},
{type:'Structural',title:'Rotating hind flippers',text:'Allow walking on land.'}
],
diagrams:[
{id:'dive',title:'A U-shaped dive to the sea floor',cap:'Most dives descended to 65–85 m, stayed near the bottom, then ascended, consistent with feeding on the sea floor. After Arnould &amp; Hindell (2001). Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="U-shaped dive profile">
<path class="ln" d="M40,30 L560,30"/><text x="45" y="22" class="s">Surface</text>
<rect x="40" y="170" width="520" height="40" class="ocf"/><text x="300" y="196" class="o" text-anchor="middle">Sea floor (~65–85 m)</text>
<path class="ac" d="M100,30 L180,160 L420,160 L500,30" stroke-width="3"/>
<text x="300" y="150" class="a" text-anchor="middle">Bottom phase: feeding</text>
</svg>`},
{id:'trips',title:'Trips at sea and time ashore',cap:'Foraging trips were longer in winter (~6.8 days) than summer (~3.7 days); time ashore with the pup was ~1.7 days. Data from Arnould &amp; Hindell (2001).',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Foraging trip durations">
<path class="ln" d="M110,30 L110,180 L560,180"/>
<rect x="150" y="45" width="90" height="135" class="blf"/><rect x="280" y="106" width="90" height="74" class="acf"/><rect x="410" y="146" width="90" height="34" class="ocf"/>
<text x="195" y="38" class="b" text-anchor="middle">6.8 d</text><text x="325" y="99" class="a" text-anchor="middle">3.7 d</text><text x="455" y="139" class="o" text-anchor="middle">1.7 d</text>
<text x="195" y="200" class="s" text-anchor="middle">Winter trip</text><text x="325" y="200" class="s" text-anchor="middle">Summer trip</text><text x="455" y="200" class="s" text-anchor="middle">Ashore</text>
</svg>`}
],
terms:[
['Maternal attendance','The pattern of time a mother spends with her young between foraging trips.']
],
quiz:[
{q:'Where do Australian fur seals mostly feed?',o:['Open ocean surface','The sea floor of Bass Strait','Rivers','Under Antarctic ice'],a:1,e:'Arnould & Hindell (2001).'},
{q:'How long were winter foraging trips?',o:['~1 day','~6.8 days','~30 days','~2 hours'],a:1,e:'Longer than in summer.'},
{q:'What keeps fur seals warm?',o:['Feathers','Dense underfur and blubber','Scales','Shivering only'],a:1,e:'Underfur traps air.'}
],
refs:[
'Arnould, J.P.Y. &amp; Hindell, M.A. (2001). Dive behaviour, foraging locations, and maternal-attendance patterns of Australian fur seals (<i>Arctocephalus pusillus doriferus</i>). <i>Canadian Journal of Zoology</i> 79: 35–48.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
