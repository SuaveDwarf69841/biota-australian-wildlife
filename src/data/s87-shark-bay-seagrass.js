SPECIES.push({
id:'shark-bay-seagrass',name:'Poseidon\'s ribbon weed (Shark Bay)',sci:'Posidonia australis',group:'Plants',family:'Posidoniaceae',
iucn:'Least Concern',epbc:'Not listed (Shark Bay World Heritage Area)',
tagline:'A seagrass meadow in Shark Bay that turned out to be a single plant spanning at least 180 km.',
summary:'Seagrasses are flowering plants that live fully submerged in the sea. Poseidon\'s ribbon weed forms dense meadows in sheltered bays of southern and western Australia. In 2022, Edgeloe and colleagues found that most of the Posidonia australis in Shark Bay belongs to one polyploid clone stretching at least 180 km, the largest known clone of any organism. Seagrass meadows stabilise sediment, store carbon and feed dugongs and green turtles.',
stats:[['Clone extent','at least 180 km'],['Estimated age','up to ~4,500 years'],['Chromosomes','2n = 40 (tetraploid)'],['Growth','spreading rhizomes']],
range:[],
points:[[113.6,-26.0,'Shark Bay'],[115.7,-32.2,'Cockburn Sound'],[137.8,-35.2,'Gulf St Vincent'],[151.2,-33.0,'Lake Macquarie']],
sections:[
{h:'A plant that spreads by rhizomes',figs:['rhizome'],html:`
<p>Seagrasses grow horizontal underground stems called <span class="key">rhizomes</span>, which send up leaf shoots and down roots at intervals. As rhizomes extend, a single plant can cover an ever-larger area, producing genetically identical shoots. This <span class="key">clonal growth</span> lets a successful genotype occupy a whole meadow without sexual reproduction.</p>
<p>Roots and rhizomes anchor the plant in soft sediment, and long, ribbon-like leaves bend with waves and currents rather than breaking.</p>`},
{h:'One clone, 180 km',figs:['clone'],html:`
<p>Edgeloe et al. (2022) sampled 10 meadows across Shark Bay. Nine were the same single clone, a <span class="key">polyploid</span> with double the usual number of chromosomes (2n = 40 instead of 20) and a genome about 1.7 times larger. The clone spans at least 180 km and is estimated to be up to about 4,500 years old, having spread after Shark Bay was flooded by rising seas.</p>
<p>Shark Bay is unusually salty and its temperatures vary widely. Polyploidy may give the clone extra genetic flexibility to tolerate these variable, stressful conditions.</p>`},
{h:'Life under water',html:`
<p>Seagrass leaves have thin cuticles so they can take up carbon dioxide and nutrients directly from seawater. Internal air channels carry oxygen from the leaves down to the roots, which lie in sediment with little oxygen. Seagrasses also flower and release pollen into the water.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Spreading rhizomes',text:'Allow one plant to cover a huge area.'},
{type:'Physiological',title:'Polyploidy',text:'Extra chromosome sets may aid tolerance of variable conditions.'},
{type:'Structural',title:'Ribbon leaves',text:'Bend with water movement.'},
{type:'Structural',title:'Internal air channels',text:'Carry oxygen to roots in low-oxygen sediment.'},
{type:'Physiological',title:'Uptake from seawater',text:'Thin leaf cuticles absorb CO2 and nutrients.'},
{type:'Physiological',title:'Underwater pollination',text:'Pollen is carried by water.'}
],
diagrams:[
{id:'rhizome',title:'Clonal spread by rhizomes',cap:'A horizontal rhizome grows through the sediment, sending up genetically identical leaf shoots and roots at intervals. Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Seagrass rhizome growth">
<rect x="20" y="20" width="560" height="130" class="blf"/><rect x="20" y="150" width="560" height="60" class="ocf"/>
<path class="oc" d="M60,165 L540,165" stroke-width="6"/>
${[0,1,2,3,4].map(i=>`<path class="ac" d="M${90+i*105},165 Q${85+i*105},90 ${95+i*105},40 M${100+i*105},165 Q${110+i*105},100 ${125+i*105},55" stroke-width="3"/><path class="ln" d="M${95+i*105},168 l-8,22 M${95+i*105},168 l8,22"/>`).join('')}
<text x="300" y="203" class="o" text-anchor="middle">Rhizome in sediment</text>
<text x="575" y="14" class="a" text-anchor="end">Leaf shoots</text>
</svg>`},
{id:'clone',title:'One genotype across a bay',cap:'Nine of ten sampled meadows in Shark Bay were the same polyploid clone, spanning at least 180 km; one site held a separate diploid plant. After Edgeloe et al. (2022). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Clone extent">
${Array.from({length:9},(_,i)=>`<circle cx="${70+i*52}" cy="${90+(i%2)*30}" r="16" class="acf"/>`).join('')}
<circle cx="545" cy="90" r="16" class="ocf"/>
<path class="ac" d="M70,160 L510,160" stroke-dasharray="5 5"/>
<text x="290" y="185" class="a" text-anchor="middle">Same clone, at least 180 km</text>
<text x="545" y="60" class="o" text-anchor="middle">Diploid</text>
</svg>`}
],
terms:[
['Rhizomes','Horizontal underground stems that produce new shoots and roots.'],
['Clonal growth','Growth that produces genetically identical shoots or individuals from one parent.'],
['Polyploid','Having more than two complete sets of chromosomes.']
],
quiz:[
{q:'How large is the Shark Bay seagrass clone?',o:['~1 km','At least 180 km','~10 m','The whole coast'],a:1,e:'Edgeloe et al. (2022).'},
{q:'What lets one seagrass plant cover a huge area?',o:['Seeds only','Spreading rhizomes','Floating leaves','Animal dispersal'],a:1,e:'Clonal growth.'},
{q:'How do seagrass roots get oxygen?',o:['From sediment','Through internal air channels from leaves','From bubbles','They need none'],a:1,e:'Sediment has little oxygen.'}
],
refs:[
'Edgeloe, J.M., Severn-Ellis, A.A., Bayer, P.E., Mehravi, S., Breed, M.F., Krauss, S.L., Batley, J., Kendrick, G.A. &amp; Sinclair, E.A. (2022). Extensive polyploid clonality was a successful strategy for seagrass to expand into a newly submerged environment. <i>Proceedings of the Royal Society B</i> 289: 20220538.',
'Larkum, A.W.D., Kendrick, G.A. &amp; Ralph, P.J. (eds) (2018). <i>Seagrasses of Australia</i>. Springer, Cham.'
]
});
