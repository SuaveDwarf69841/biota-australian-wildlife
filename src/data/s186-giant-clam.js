SPECIES.push({
id:'giant-clam',name:'Giant clam',sci:'Tridacna gigas',group:'Marine invertebrates',family:'Cardiidae',
iucn:'Critically Endangered',epbc:'Not listed',
tagline:'The world\'s largest clam runs a solar farm of algae inside its glittering lips.',
summary:'The giant clam is the largest living bivalve, growing over a metre across and weighing more than 200 kg. On the Great Barrier Reef it sits open to the sun, its fleshy mantle lit with shimmering blues and greens. Inside the mantle live single-celled algae that photosynthesise and share their sugars with the clam. Holt and colleagues (2014) showed that tiny reflective cells in the mantle scatter sunlight deep into the tissue, spreading it evenly over columns of algae so that they can use bright tropical light efficiently.',
stats:[['Width','over 1 m'],['Mass','over 200 kg'],['Food','Algal sugars plus plankton'],['Lifespan','Many decades']],
range:[],
points:[[145.45,-14.7,'Lizard Island'],[145.8,-16.9,'Cairns reefs'],[148.9,-20.3,'Whitsundays']],
sections:[
{h:'A farm in the mantle',figs:['farm'],html:`
<p>The clam's mantle holds dense populations of <span class="key">zooxanthellae</span>, the same kind of symbiotic algae found in corals. In this <span class="key">mutualism</span> the algae get a safe, sunlit home and nutrients from the clam's waste, while the clam receives sugars made by photosynthesis. Filter feeding on plankton supplies the rest of its needs.</p>`},
{h:'Spreading the light',figs:['iridocytes'],html:`
<p>Tropical sunlight is so strong that algae at the surface of the mantle could be overwhelmed while those deeper down get too little. Holt and colleagues (2014) found that the mantle's top layer contains <span class="key">iridocytes</span>, cells packed with reflective platelets. These scatter light sideways and downward into the tissue, where the algae are arranged in vertical pillars. The result is gentler, more even lighting across many layers of algae, boosting how much sunlight the clam\'s partners can use.</p>`},
{h:'Big, slow and vulnerable',html:`
<p>Giant clams settle as tiny larvae, then stay in one place for life, growing slowly over decades. Their size and fixed position made them easy targets for harvesting, and populations have disappeared from many reefs in the Indo-Pacific. The Great Barrier Reef remains one of their strongholds.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Algal partnership',text:'Gets sugars from zooxanthellae.'},
{type:'Structural',title:'Iridocytes',text:'Scatter light into the tissue.'},
{type:'Structural',title:'Algal pillars',text:'Algae stacked in columns.'},
{type:'Behavioural',title:'Opens to the sun',text:'Exposes mantle in daylight.'},
{type:'Physiological',title:'Filter feeding',text:'Also strains plankton.'},
{type:'Structural',title:'Massive shell',text:'Protects the soft body.'}
],
diagrams:[
{id:'farm',title:'Trading with algae',cap:'The clam provides shelter and nutrients; the algae provide sugars from photosynthesis. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Giant clam and algae mutualism">
<defs><marker id="gcl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="50" width="200" height="80" rx="14" class="blf"/><text x="130" y="95" class="b" text-anchor="middle">Giant clam</text>
<rect x="370" y="50" width="200" height="80" rx="14" class="acf"/><text x="470" y="95" class="a" text-anchor="middle">Zooxanthellae</text>
<path class="ac" d="M232,75 L366,75" marker-end="url(#gcl)"/><path class="ac" d="M368,110 L234,110" marker-end="url(#gcl)"/>
<text x="300" y="65" class="s" text-anchor="middle">shelter, nutrients</text>
<text x="300" y="132" class="s" text-anchor="middle">sugars</text>
</svg>`},
{id:'iridocytes',title:'Light scattering into the mantle',cap:'Iridocytes near the surface scatter sunlight sideways and down, spreading it over vertical pillars of algae. Schematic, after Holt et al. (2014).',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Iridocytes scattering light">
<defs><marker id="gcm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="100" y="60" width="400" height="20" class="ocf"/>
<rect x="140" y="90" width="20" height="110" class="acf"/><rect x="220" y="90" width="20" height="110" class="acf"/><rect x="300" y="90" width="20" height="110" class="acf"/><rect x="380" y="90" width="20" height="110" class="acf"/><rect x="460" y="90" width="20" height="110" class="acf"/>
<path class="ac" d="M300,10 L300,56" marker-end="url(#gcm)"/>
<path class="ac" d="M300,80 L200,130" marker-end="url(#gcm)"/><path class="ac" d="M300,80 L400,130" marker-end="url(#gcm)"/>
<text x="360" y="30" class="s" text-anchor="start">Sunlight</text>
<text x="100" y="50" class="o" text-anchor="start">Iridocytes</text>
<text x="545" y="150" class="a" text-anchor="middle">Algal</text>
<text x="545" y="170" class="a" text-anchor="middle">pillars</text>
</svg>`}
],
terms:[
['Iridocytes','Cells containing stacks of reflective platelets that scatter or reflect light, producing iridescent colours.']
],
quiz:[
{q:'What lives inside the giant clam\'s mantle?',o:['Fungi','Symbiotic algae','Parasitic worms','Fish eggs'],a:1,e:'Zooxanthellae.'},
{q:'What do iridocytes do?',o:['Make venom','Scatter sunlight deeper into the tissue','Digest plankton','Build the shell'],a:1,e:'Holt et al. (2014).'},
{q:'Why is spreading light useful?',o:['It cools the water','It gives many layers of algae gentler, more even light','It attracts mates','It scares predators'],a:1,e:'Strong sun is spread out.'}
],
refs:[
'Holt, A.L., Vahidinia, S., Gagnon, Y.L., Morse, D.E. &amp; Sweeney, A.M. (2014). Photosymbiotic giant clams are transformers of solar flux. <i>Journal of the Royal Society Interface</i> 11: 20140678.'
]
});
