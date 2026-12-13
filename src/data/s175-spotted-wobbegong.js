SPECIES.push({
id:'spotted-wobbegong',name:'Spotted wobbegong',sci:'Orectolobus maculatus',group:'Sharks',family:'Orectolobidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A flat, bearded carpet shark that lies on the reef and swallows passing fish whole.',
summary:'The spotted wobbegong is a flattened bottom-dwelling shark of rocky reefs and seagrass along the southern half of Australia. Its back is patterned with pale rings and saddles, and a fringe of branched skin flaps hangs around its mouth like a beard. It spends the day resting on the seafloor, often in caves or under ledges, and ambushes fish, octopus and crustaceans that come close. Last and Stevens (2009) describe its form, habits and biology in their guide to Australian sharks and rays.',
stats:[['Length','up to about 3 m'],['Body','Flattened, carpet-like'],['Hunting','Ambush at night'],['Young','Born live, large litters']],
range:[],
points:[[153.5,-28.0,'Gold Coast'],[151.3,-33.8,'Sydney'],[149.9,-37.1,'Eden'],[138.4,-35.3,'Gulf St Vincent'],[115.7,-32.0,'Perth']],
sections:[
{h:'A living carpet',figs:['head'],html:`
<p>The wobbegong's flat body and blotchy pattern let it disappear against rock, sand and weed. Around its head hangs a fringe of branched <span class="key">dermal lobes</span> that breaks up the outline of the jaw, making the shark look like part of the reef. This <span class="key">crypsis</span> lets it rest in the open without being noticed by prey (Last and Stevens 2009).</p>`},
{h:'The strike',html:`
<p>Wobbegongs use <span class="key">ambush predation</span>. They lie still, sometimes for hours, until a fish swims near the mouth. Then they lunge upward, opening the wide mouth so quickly that water and prey are drawn in by <span class="key">suction feeding</span>. Long, fang-like teeth in the front of the jaws grip slippery prey. Most hunting happens at night.</p>`},
{h:'Breathing while resting',figs:['breath'],html:`
<p>Many sharks must keep swimming to push water over their gills. Wobbegongs can rest motionless because they pump water instead, using <span class="key">buccal pumping</span>. Large openings called <span class="key">spiracles</span> just behind the eyes let water in from above, so the shark can breathe even when its mouth is pressed against the seafloor. Females give birth to live young after the eggs hatch inside the mother, a form of <span class="key">aplacental viviparity</span>.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Dermal lobes',text:'Beard of skin flaps hides the jaw.'},
{type:'Structural',title:'Flattened, patterned body',text:'Blends into the seafloor.'},
{type:'Behavioural',title:'Night ambush',text:'Waits motionless for prey.'},
{type:'Structural',title:'Fang-like teeth',text:'Grip slippery prey.'},
{type:'Structural',title:'Spiracles',text:'Take in water from above.'},
{type:'Physiological',title:'Buccal pumping',text:'Breathes while lying still.'}
],
diagrams:[
{id:'head',title:'A camouflaged head',cap:'Branched dermal lobes fringe the mouth, and spiracles behind the eyes take in water. Schematic, after Last &amp; Stevens (2009).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Wobbegong head features">
<ellipse cx="300" cy="100" rx="190" ry="60" class="blf"/>
<circle cx="250" cy="80" r="8" class="ocf"/><circle cx="350" cy="80" r="8" class="ocf"/>
<ellipse cx="225" cy="100" rx="9" ry="6" class="acf"/><ellipse cx="375" cy="100" rx="9" ry="6" class="acf"/>
<path class="ln" d="M130,140 L120,170 M160,150 L152,180 M440,150 L448,180 M470,140 L480,170"/>
<text x="300" y="140" class="b" text-anchor="middle">Wide mouth</text>
<text x="300" y="30" class="o" text-anchor="middle">Eyes</text>
<text x="300" y="110" class="a" text-anchor="middle">Spiracles</text>
<text x="300" y="192" class="s" text-anchor="middle">Dermal lobes fringe the jaw</text>
</svg>`},
{id:'breath',title:'Breathing without swimming',cap:'Water enters through the spiracles and mouth and is pumped out over the gills, so the shark can breathe while lying still. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Wobbegong buccal pumping">
<defs><marker id="wob" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="acf"/><text x="100" y="75" class="a" text-anchor="middle">Water in via</text><text x="100" y="97" class="a" text-anchor="middle">spiracles</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="blf"/><text x="300" y="75" class="b" text-anchor="middle">Mouth cavity</text><text x="300" y="97" class="b" text-anchor="middle">pumps</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="ocf"/><text x="500" y="75" class="o" text-anchor="middle">Out over</text><text x="500" y="97" class="o" text-anchor="middle">the gills</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#wob)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#wob)"/>
</svg>`}
],
terms:[
['Dermal lobes','Branched flaps of skin around the head of wobbegong sharks that break up the outline of the jaw.'],
['Spiracles','Openings behind the eyes of some sharks and rays that let water in for breathing.']
],
quiz:[
{q:'What are the wobbegong\'s dermal lobes for?',o:['Smelling','Breaking up the outline of its head','Swimming','Attracting mates only'],a:1,e:'They help with camouflage.'},
{q:'How can a wobbegong breathe while lying still?',o:['It holds its breath','It pumps water using spiracles and mouth','It breathes air','It absorbs oxygen through its skin'],a:1,e:'Buccal pumping.'},
{q:'How does the wobbegong catch prey?',o:['Chasing in open water','Ambush and suction','Filter feeding','Electric shocks'],a:1,e:'It waits on the seafloor.'}
],
refs:[
'Last, P.R. &amp; Stevens, J.D. (2009). <i>Sharks and Rays of Australia</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
