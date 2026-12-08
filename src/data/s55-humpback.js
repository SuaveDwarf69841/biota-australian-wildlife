SPECIES.push({
id:'humpback',name:'Humpback whale',sci:'Megaptera novaeangliae',group:'Placental mammals',family:'Balaenopteridae',
iucn:'Least Concern',epbc:'Not listed (delisted 2022)',
tagline:'A singing baleen whale that migrates between Antarctic feeding grounds and Australia\'s warm coasts, fasting for months on the way.',
summary:'Two large humpback whale populations migrate along Australia\'s coasts each year: one along the east coast to the Great Barrier Reef, and one along the west coast to the Kimberley. They feed on krill in Antarctic waters in summer, then travel thousands of kilometres north to give birth and mate in warm, shallow waters in winter. After whaling ended, both populations recovered strongly.',
stats:[['Length','~14–16 m'],['Mass','~30–40 t'],['Migration','~5000 km each way'],['Calving','winter, tropics']],
range:[[[153.6,-28],[153.4,-25],[151.5,-23],[149.5,-20.5],[146.5,-18],[147.5,-18.5],[150,-21],[152.4,-24],[153.6,-26.5],[153.3,-30],[152,-33],[150.5,-35.5],[150,-37.5],[149.2,-37.6],[150.1,-35.5],[151.3,-33],[152.6,-30]],[[113.3,-22],[113.2,-25],[114.5,-29],[115,-32],[114.9,-34.5],[114.3,-34.3],[114.3,-32],[113.8,-29],[112.8,-25],[112.9,-22],[116,-20.2],[121,-18.8],[123.5,-16],[124.4,-15],[123.8,-16.4],[121.3,-19.3],[116,-20.7]]],
sections:[
{h:'Feeding with baleen',figs:['baleen'],html:`
<p>Humpbacks have no teeth. Instead, hundreds of plates of <span class="key">baleen</span>, made of keratin, hang from the upper jaw. A humpback takes a huge mouthful of water and krill in a <span class="key">lunge</span>: pleats in the throat skin (ventral grooves) unfold so the throat balloons out. The whale then closes its mouth and pushes the water out through the baleen with its tongue, trapping the krill on the fringed inner edges of the plates.</p>
<p>Humpbacks sometimes cooperate in <span class="key">bubble-net feeding</span>, blowing rings of bubbles that herd and concentrate krill or fish, then lunging up through the middle.</p>`},
{h:'Migration and fasting',figs:['migration'],html:`
<p>Food is abundant in the Southern Ocean in summer, but water there is too cold for newborn calves with little blubber. Warm, calm tropical waters are safer for calves but have little food for whales. Humpbacks solve this by migrating. They feed intensively in summer, store energy as <span class="key">blubber</span>, and then largely <span class="key">fast</span> during migration and the winter breeding season, for several months. Mothers produce fat-rich milk from these reserves while fasting.</p>`},
{h:'A song that changes',html:`
<p>Male humpbacks sing long, complex, repeated songs during the breeding season. All males in a population sing roughly the same song, which gradually changes over time. Noad and colleagues (2000) recorded east Australian humpbacks between 1995 and 1998. A completely new song, matching the song of the west Australian population, appeared in just two of 82 singers in 1995 and, by 1998, had entirely replaced the old song. This rapid, population-wide change is evidence of <span class="key">cultural transmission</span> of song between whales.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Long flippers',html:`
<p>Humpbacks have the longest flippers of any whale, up to a third of body length. Bumps called <span class="key">tubercles</span> on the leading edge help the flipper keep lift at steep angles, improving manoeuvrability when turning tightly to catch prey.</p>`}
],
adaptations:[
{type:'Structural',title:'Baleen plates',text:'Keratin plates strain krill from water.'},
{type:'Structural',title:'Expandable throat pleats',text:'Allow enormous mouthfuls in a lunge.'},
{type:'Behavioural',title:'Bubble-net feeding',text:'Bubbles herd prey for a group lunge.'},
{type:'Behavioural',title:'Long-distance migration',text:'Feed in Antarctic waters; breed in warm coastal waters.'},
{type:'Physiological',title:'Fasting on blubber',text:'Months of reduced feeding powered by fat reserves.'},
{type:'Behavioural',title:'Culturally transmitted song',text:'Males share and change songs across populations.'}
],
diagrams:[
{id:'baleen',title:'A lunge-feeding cycle',cap:'The whale engulfs a mouthful of water and krill as its throat pleats expand, then pushes water out through the baleen, trapping the krill. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Baleen lunge feeding">
<path d="M40,90 Q200,50 300,90 L300,110 Q200,190 40,130 Z" class="lnf"/>
${[100,130,160,190,220,250].map(x=>`<line x1="${x}" y1="${74+Math.abs(x-170)/12}" x2="${x}" y2="96" stroke="#ffa24a" stroke-width="2"/>`).join('')}
<path d="M60,140 Q170,200 290,130" class="ac" fill="none" stroke-dasharray="4 4"/>
<text x="330" y="80" class="o">Baleen plates from upper jaw</text>
<text x="330" y="150" class="a">Throat pleats expand</text>
<text x="330" y="190" class="s">Water expelled; krill trapped</text>
</svg>`},
{id:'migration',title:'The east Australian migration',cap:'Humpbacks feed in Antarctic waters in summer and travel north along the coast to breed and calve in warm waters in winter, then return south. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Humpback migration">
<defs><marker id="hma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="40" y="200" width="520" height="40" rx="10" class="blf"/><text x="300" y="225" class="b" text-anchor="middle">Antarctic: summer feeding on krill</text>
<rect x="160" y="20" width="280" height="40" rx="10" class="ocf"/><text x="300" y="45" class="o" text-anchor="middle">Tropics: winter calving and mating</text>
<path class="ac" d="M250,196 L250,64" marker-end="url(#hma)"/><path class="ac" d="M350,64 L350,196" marker-end="url(#hma)"/>
<text x="240" y="130" class="s" text-anchor="end">North: fasting</text><text x="360" y="130" class="s">South with calves</text>
</svg>`}
],
terms:[
['Baleen','Keratin plates hanging from the upper jaw of baleen whales, used to filter food from water.'],
['Lunge','A rapid forward surge with mouth open to engulf a large volume of water and prey.'],
['Bubble-net feeding','Using exhaled bubbles to herd and trap prey before lunging.'],
['Blubber','A thick layer of fat under the skin of marine mammals, used for insulation and energy storage.'],
['Fast','To go without food for an extended period.'],
['Cultural transmission','Passing behaviour between individuals by social learning.'],
['Tubercles','Rounded bumps, such as those on the leading edge of a humpback\'s flipper.']
],
quiz:[
{q:'What do humpbacks use to filter krill?',o:['Teeth','Baleen plates','Gill rakers','Tentacles'],a:1,e:'Made of keratin.'},
{q:'Why do humpbacks migrate to tropical waters?',o:['To feed','To calve and breed in warm, calm water','To escape ice only','To moult'],a:1,e:'They largely fast while there.'},
{q:'What did Noad et al. (2000) show?',o:['Songs never change','East coast males adopted the west coast song within two years','Females sing','Songs are genetic'],a:1,e:'Cultural transmission of song.'},
{q:'What powers humpbacks during migration?',o:['Feeding on the way','Stored blubber','Photosynthesis','Fish caught in the tropics'],a:1,e:'They fast for months.'}
],
refs:[
'Noad, M.J., Cato, D.H., Bryden, M.M., Jenner, M.-N. &amp; Jenner, K.C.S. (2000). Cultural revolution in whale songs. <i>Nature</i> 408: 537.',
'Department of Climate Change, Energy, the Environment and Water. <i>Megaptera novaeangliae</i> in the Species Profile and Threats Database (SPRAT).'
]
});
