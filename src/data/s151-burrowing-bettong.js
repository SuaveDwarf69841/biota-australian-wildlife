SPECIES.push({
id:'burrowing-bettong',name:'Burrowing bettong (boodie)',sci:'Bettongia lesueur',group:'Marsupials',family:'Potoroidae',
iucn:'Near Threatened',epbc:'Vulnerable',
tagline:'The only member of the kangaroo family that lives in burrows, digging warrens like a rabbit.',
summary:'The burrowing bettong, or boodie, is a small, stocky relative of kangaroos. It is the only one that regularly digs and lives in burrows, often in large shared warrens. Once found across much of arid and semi-arid Australia, it disappeared from the mainland after foxes and cats spread, surviving only on islands off Western Australia. Short and Turner (2000) reintroduced boodies to a fenced, fox-free peninsula at Shark Bay, showing how predator control can bring mammals back.',
stats:[['Mass','about 1–1.5 kg'],['Shelter','Burrows and warrens'],['Diet','Roots, bulbs, fungi, seeds'],['Activity','Nocturnal']],
range:[],
points:[[115.4,-20.8,'Barrow Island'],[113.6,-26.0,'Shark Bay']],
sections:[
{h:'A kangaroo that digs',figs:['warren'],html:`
<p>Boodies dig with their strong forepaws and live in burrows by day. Groups may share complex warrens with many entrances. Burrows shelter them from heat and from birds of prey. While foraging at night they dig for roots, bulbs, seeds and underground fungi, turning over large amounts of soil. This makes them <span class="key">ecosystem engineers</span>: their diggings help water and seeds enter the soil.</p>`},
{h:'Lost from the mainland',figs:['reintro'],html:`
<p>Boodies were common in the 1800s, but by the mid-1900s they had vanished from the mainland. Foxes and cats were major causes, along with rabbits competing for food and changes to fire. They survived on Barrow, Bernier and Dorre islands, which never had foxes. Short and Turner (2000) moved island boodies to Heirisson Prong at Shark Bay, behind a predator-proof fence, and the population grew, although animals that crossed outside the fence were vulnerable to cats.</p>`},
{h:'Safe havens',html:`
<p>Since then, boodies have been released into several fenced reserves and predator-free islands. These havens let a species that cannot cope with introduced predators keep its role in the ecosystem while longer-term control of foxes and cats is developed.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Burrow living',text:'Shelters in warrens by day.'},
{type:'Structural',title:'Strong forepaws',text:'Digs burrows and food.'},
{type:'Behavioural',title:'Nocturnal foraging',text:'Feeds at night.'},
{type:'Behavioural',title:'Varied diet',text:'Roots, bulbs, fungi and seeds.'},
{type:'Behavioural',title:'Shared warrens',text:'Groups live together.'},
{type:'Physiological',title:'Water economy',text:'Gets water mainly from food.'}
],
diagrams:[
{id:'warren',title:'A boodie warren',cap:'Several entrances lead to connected tunnels where groups rest by day. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Boodie warren">
<path class="ln" d="M20,50 L580,50"/><text x="30" y="40" class="s">Ground surface</text>
<path class="ac" d="M120,50 Q150,110 240,120 L360,120 Q450,115 480,50" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<path class="ac" d="M300,50 L300,118" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<ellipse cx="240" cy="140" rx="45" ry="18" class="ocf"/><text x="240" y="145" class="o" text-anchor="middle">Rest</text>
<ellipse cx="380" cy="140" rx="45" ry="18" class="ocf"/><text x="380" y="145" class="o" text-anchor="middle">Rest</text>
<text x="300" y="185" class="a" text-anchor="middle">Connected tunnels, several entrances</text>
</svg>`},
{id:'reintro',title:'From island to mainland',cap:'Island boodies were moved behind a predator-proof fence on the mainland. After Short &amp; Turner (2000). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Reintroduction">
<defs><marker id="bbt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Island source</text><text x="100" y="102" class="s" text-anchor="middle">fox-free</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Fenced site</text><text x="300" y="102" class="s" text-anchor="middle">foxes removed</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Population grows</text><text x="500" y="102" class="s" text-anchor="middle">inside the fence</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#bbt)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#bbt)"/>
</svg>`}
],
terms:[
['Reintroduction','Returning a species to part of its former range where it had disappeared.']
],
quiz:[
{q:'What makes the boodie unusual among kangaroos and their relatives?',o:['It climbs trees','It lives in burrows','It swims','It lays eggs'],a:1,e:'The only regular burrower.'},
{q:'Where did boodies survive after vanishing from the mainland?',o:['Tasmania','Islands off Western Australia','New Guinea','Kangaroo Island'],a:1,e:'Barrow, Bernier and Dorre islands.'},
{q:'What made the Shark Bay reintroduction work?',o:['Extra rain','A predator-proof fence','Feeding stations only','Moving them at night'],a:1,e:'Short &amp; Turner (2000).'}
],
refs:[
'Short, J. &amp; Turner, B. (2000). Reintroduction of the burrowing bettong <i>Bettongia lesueur</i> (Marsupialia: Potoroidae) to mainland Australia. <i>Biological Conservation</i> 96: 185–196.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
