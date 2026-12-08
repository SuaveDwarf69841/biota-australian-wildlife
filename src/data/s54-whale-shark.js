SPECIES.push({
id:'whale-shark',name:'Whale shark',sci:'Rhincodon typus',group:'Sharks',family:'Rhincodontidae',
iucn:'Endangered',epbc:'Vulnerable',
tagline:'The largest fish in the world, a gentle filter feeder that gathers each year at Ningaloo Reef.',
summary:'Whale sharks are found in warm seas worldwide. One of the best-known aggregations is at Ningaloo Reef in Western Australia, where they appear each year from about March to July, coinciding with a seasonal pulse of plankton after mass coral spawning. Despite their size, they feed on tiny plankton and small fish by filtering water through their gills.',
stats:[['Length','commonly ~4–12 m'],['Mass','many tonnes'],['Diet','plankton, krill, small fish'],['Ningaloo season','~March–July']],
range:[[[113.3,-21.6],[114.2,-21.8],[114.1,-23.5],[113.6,-24.3],[113.2,-23]]],
points:[[113.8,-22.6,'Ningaloo Reef']],
sections:[
{h:'Filtering giants',figs:['filter'],html:`
<p>Whale sharks are <span class="key">filter feeders</span>. They swim with the huge mouth open (<span class="key">ram filtration</span>) or hang vertically and suck in water (<span class="key">active suction feeding</span>). Water passes out through the gills, but food is trapped by <span class="key">filter pads</span>: spongy, mesh-like plates that span the gill openings inside the mouth. Particles smaller than a millimetre are retained and swallowed. Tiny teeth in the jaws play no part in feeding.</p>
<p>Filter feeding lets a very large animal live on very small but abundant food. Large size reduces the energy cost of swimming per kilogram, and the enormous mouth processes hundreds of cubic metres of water each hour.</p>`},
{h:'Following the food to Ningaloo',html:`
<p>At Ningaloo, whale sharks arrive as plankton blooms after mass coral spawning in autumn, when krill and other zooplankton concentrate along the reef edge. Meekan and colleagues (2006) used photo-identification of each shark\'s unique pattern of spots and stripes behind the gills to estimate that a population of roughly 300–500 sharks visited the reef. Most identified sharks were juvenile males, and some individuals returned over more than a decade. Satellite tags show that whale sharks travel thousands of kilometres across the Indian Ocean between seasons.</p>`},
{h:'Diving deep',html:`
<p>Although they are often seen at the surface, whale sharks regularly dive to hundreds of metres and sometimes more than 1000 m. Their huge body mass retains heat (<span class="key">thermal inertia</span>), so they can make deep dives into cold water and then return to warm surface water to rewarm.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction and conservation',html:`
<p>Whale sharks are thought to grow slowly and mature late, at 25 years or more. Females carry hundreds of embryos at different stages, which hatch inside the mother (<span class="key">aplacental viviparity</span>). Ship strikes and fishing elsewhere in their range have reduced global numbers, and the species is listed as Endangered. At Ningaloo, regulated ecotourism provides strong economic reasons to protect them.</p>`}
],
adaptations:[
{type:'Structural',title:'Filter pads',text:'Spongy mesh across the gills traps tiny food particles.'},
{type:'Structural',title:'Huge terminal mouth',text:'Processes vast volumes of water.'},
{type:'Behavioural',title:'Ram and suction feeding',text:'Switches method to suit food density.'},
{type:'Behavioural',title:'Seasonal aggregation',text:'Gathers at Ningaloo when plankton blooms.'},
{type:'Physiological',title:'Thermal inertia',text:'Large body retains heat on deep dives.'},
{type:'Structural',title:'Unique spot patterns',text:'Disruptive patterning; also allows photo-identification.'}
],
diagrams:[
{id:'filter',title:'How filter feeding works',cap:'Water enters the mouth, passes through the filter pads and leaves through the gill slits. Food particles caught on the pads are swallowed. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Whale shark filter feeding">
<defs><marker id="wsa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#7fb8ff"/></marker></defs>
<path d="M60,90 L200,60 Q400,40 560,120 Q400,190 200,170 L60,150 Z" class="lnf"/>
<rect x="60" y="94" width="40" height="52" rx="8" fill="rgba(5,13,16,.9)" stroke="#7fb8ff"/>
${[170,190,210,230,250].map(x=>`<line x1="${x}" y1="80" x2="${x}" y2="160" stroke="#ffa24a" stroke-width="3"/>`).join('')}
<path d="M20,120 L58,120" stroke="#7fb8ff" stroke-width="3" marker-end="url(#wsa)"/>
<path d="M210,165 L230,212" stroke="#7fb8ff" stroke-width="3" marker-end="url(#wsa)"/>
<text x="20" y="80" class="b">Water in</text><text x="250" y="226" class="b">Water out through gills</text>
<text x="210" y="40" class="o" text-anchor="middle">Filter pads trap plankton</text>
</svg>`}
],
terms:[
['Filter feeders','Animals that feed by straining small food particles from water.'],
['Ram filtration','Filter feeding by swimming forward with the mouth open.'],
['Active suction feeding','Drawing water into the mouth by expanding the mouth cavity.'],
['Filter pads','Spongy, mesh-like structures across the gill openings of whale sharks that trap food.'],
['Thermal inertia','Resistance of a large body to changes in temperature.'],
['Aplacental viviparity','Giving birth to live young that are nourished in the uterus without a placenta.']
],
quiz:[
{q:'What traps food in a whale shark\'s mouth?',o:['Teeth','Filter pads across the gills','Baleen','Tentacles'],a:1,e:'Spongy mesh retains tiny particles.'},
{q:'How were Ningaloo whale sharks counted?',o:['Aerial photos only','Photo-ID of unique spot patterns','Tagging every shark','Sonar'],a:1,e:'Meekan et al. (2006).'},
{q:'Why do whale sharks gather at Ningaloo in autumn?',o:['To breed','Plankton blooms after coral spawning','Cold water','To escape predators'],a:1,e:'They follow the food.'},
{q:'Most whale sharks identified at Ningaloo were:',o:['Adult females','Juvenile males','Newborns','Adult males only'],a:1,e:'Meekan et al. (2006).'}
],
refs:[
'Meekan, M.G., Bradshaw, C.J.A., Press, M., McLean, C., Richards, A., Quasnichka, S. &amp; Taylor, J.G. (2006). Population size and structure of whale sharks <i>Rhincodon typus</i> at Ningaloo Reef, Western Australia. <i>Marine Ecology Progress Series</i> 319: 275–285.',
'Department of Climate Change, Energy, the Environment and Water. <i>Rhincodon typus</i> in the Species Profile and Threats Database (SPRAT).'
]
});
