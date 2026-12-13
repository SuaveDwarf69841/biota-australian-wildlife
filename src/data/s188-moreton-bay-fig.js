SPECIES.push({
id:'moreton-bay-fig',name:'Moreton Bay fig',sci:'Ficus macrophylla',group:'Plants',family:'Moraceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A giant fig that can start life high in another tree and send roots all the way to the ground.',
summary:'The Moreton Bay fig is a huge evergreen tree of the rainforests of eastern Australia, famous for its massive buttress roots and spreading crown. Its seeds, spread by birds and fruit bats, can sprout on the branch of another tree. The seedling then sends roots down to the soil, thickens, and may eventually surround its host. Each fig is really an enclosed flower cluster, pollinated only by a tiny wasp that lives and breeds inside it. Janzen (1979) described this remarkable partnership in his classic review, How to be a fig.',
stats:[['Height','up to about 50 m'],['Roots','Buttresses and aerial roots'],['Pollinator','Tiny fig wasp'],['Fruit eaters','Birds, flying-foxes']],
range:[],
points:[[153.0,-27.5,'Brisbane'],[152.6,-30.8,'Mid-north coast NSW'],[151.2,-33.9,'Sydney']],
sections:[
{h:'Starting at the top',figs:['strangle'],html:`
<p>Many figs begin life as <span class="key">hemiepiphyte</span>s: the seed germinates in a fork of a host tree, where there is more light than on the dark forest floor. Long <span class="key">adventitious roots</span> grow down the host's trunk to the soil. Once rooted, the fig grows quickly, its roots thicken and join into a lattice, and its crown can shade the host. Putz and Holbrook (1986) described how this strategy lets hemiepiphytes escape the competition for light near the ground.</p>`},
{h:'A flower inside out',figs:['wasp'],html:`
<p>A fig is not a true fruit but a hollow bundle of tiny flowers, open only through a narrow hole. A female fig wasp, carrying pollen, squeezes through the hole, pollinates the flowers and lays eggs in some of them. Her young hatch inside, mate, and new females leave carrying pollen to another fig. Each fig species depends on its own wasp, and the wasp depends on the fig: a tight <span class="key">mutualism</span> (Janzen 1979).</p>`},
{h:'A keystone fruit tree',html:`
<p>Moreton Bay figs fruit heavily and at different times from many other trees, so they feed birds and flying-foxes when other food is scarce. These animals then spread the seeds widely, including onto the branches of other trees, beginning the cycle again. Huge buttress roots help support the tree's weight in shallow rainforest soils.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Starts high in a host',text:'Seedlings get more light.'},
{type:'Structural',title:'Aerial roots',text:'Grow down to the soil.'},
{type:'Structural',title:'Buttress roots',text:'Support a huge trunk.'},
{type:'Structural',title:'Enclosed flowers',text:'Only fig wasps can enter.'},
{type:'Physiological',title:'Wasp partnership',text:'Pollination by one wasp.'},
{type:'Structural',title:'Abundant fruit',text:'Attracts seed dispersers.'}
],
diagrams:[
{id:'strangle',title:'From seed to giant',cap:'A seed sprouts high in a host tree, sends roots down to the soil, then thickens and may engulf the host. Conceptual sequence, after Putz &amp; Holbrook (1986).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Hemiepiphyte growth sequence">
<defs><marker id="mbf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Seed sprouts</text><text x="100" y="97" class="b" text-anchor="middle">in a host tree</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Roots grow</text><text x="300" y="97" class="o" text-anchor="middle">to the soil</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Fig thickens,</text><text x="500" y="97" class="a" text-anchor="middle">surrounds host</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#mbf)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#mbf)"/>
</svg>`},
{id:'wasp',title:'The fig and its wasp',cap:'Wasps pollinate the hidden flowers and breed inside the fig; their daughters carry pollen to the next fig. After Janzen (1979). Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Fig and fig wasp mutualism">
<defs><marker id="mbg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="50" width="200" height="80" rx="14" class="acf"/><text x="130" y="95" class="a" text-anchor="middle">Fig flowers</text>
<rect x="370" y="50" width="200" height="80" rx="14" class="ocf"/><text x="470" y="95" class="o" text-anchor="middle">Fig wasp</text>
<path class="ac" d="M232,75 L366,75" marker-end="url(#mbg)"/><path class="ac" d="M368,110 L234,110" marker-end="url(#mbg)"/>
<text x="300" y="65" class="s" text-anchor="middle">nursery for young</text>
<text x="300" y="132" class="s" text-anchor="middle">pollination</text>
</svg>`}
],
terms:[
['Hemiepiphyte','A plant that spends part of its life growing on another plant and part rooted in the ground, such as many figs.']
],
quiz:[
{q:'Where can a Moreton Bay fig seed sprout?',o:['Only in sand','On the branch of another tree','In water','Inside a fig wasp'],a:1,e:'It can start life as a hemiepiphyte.'},
{q:'What pollinates figs?',o:['Bees','Tiny fig wasps','Wind','Bats'],a:1,e:'Janzen (1979).'},
{q:'Why are fig trees important to wildlife?',o:['They have no fruit','They fruit heavily, feeding birds and flying-foxes','They are poisonous','They are always leafless'],a:1,e:'Key food when other fruit is scarce.'}
],
refs:[
'Janzen, D.H. (1979). How to be a fig. <i>Annual Review of Ecology and Systematics</i> 10: 13–51.',
'Putz, F.E. &amp; Holbrook, N.M. (1986). Notes on the natural history of hemiepiphytes. <i>Selbyana</i> 9(1).'
]
});
