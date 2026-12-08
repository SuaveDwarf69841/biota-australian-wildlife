SPECIES.push({
id:'southern-right-whale',name:'Southern right whale',sci:'Eubalaena australis',group:'Placental mammals',family:'Balaenidae',
iucn:'Least Concern',epbc:'Endangered',
tagline:'A huge baleen whale that skims plankton in the Southern Ocean and raises its calves in sheltered Australian bays.',
summary:'Southern right whales feed in cold Southern Ocean waters in summer and migrate north to the southern Australian coast in winter to give birth and nurse calves. Adults reach about 18 m. They have no dorsal fin, a broadly arched mouth with very long baleen, and rough skin patches called callosities on the head. Hunted to near-extinction, the Australian population has been recovering, and Head of Bight in South Australia is its largest calving ground.',
stats:[['Length','up to ~18 m'],['Calving interval','~3 years'],['Season in Australia','May–October'],['Main calving ground','Head of Bight, SA']],
range:[],
points:[[131.1,-31.5,'Head of Bight'],[142.5,-38.4,'Warrnambool'],[117.9,-35.05,'Albany']],
sections:[
{h:'Skimming the plankton',figs:['skim'],html:`
<p>Right whales are skim feeders. They swim slowly with the mouth open, and water flows in at the front and out at the sides through hundreds of long <span class="key">baleen</span> plates hanging from the upper jaw. Fine fringes on the baleen trap copepods and krill. This continuous <span class="key">filter feeding</span> suits dense swarms of small plankton in the Southern Ocean.</p>
<p>A thick layer of <span class="key">blubber</span> stores energy for the long fast during migration and calving, and insulates against cold water.</p>`},
{h:'A nursery in shallow water',figs:['nursery'],html:`
<p>Charlton et al. (2019) analysed 25 years of cliff-top surveys at Head of Bight. Whales were concentrated within the 10 m depth contour in an area about 15 km by 2 km, and 70% of sightings were mothers with calves. Abundance peaked from mid-July to the end of August. Shallow, sheltered water may protect calves from rough seas and predators such as killer whales. The authors estimated that the core area could hold about 68 mother–calf pairs, suggesting that as the population grows, whales will spread to other bays such as Fowlers Bay.</p>
<p>Mothers do not feed while in Australian waters; they rely on blubber reserves to produce rich milk for their calves.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Long baleen plates',text:'Filter copepods and krill from water.'},
{type:'Behavioural',title:'Skim feeding',text:'Slow swimming with mouth open through plankton.'},
{type:'Structural',title:'Thick blubber',text:'Insulation and energy store for migration and fasting.'},
{type:'Behavioural',title:'Seasonal migration',text:'Feeds in the Southern Ocean, calves near the coast.'},
{type:'Behavioural',title:'Shallow-water calving',text:'Sheltered bays protect young calves.'},
{type:'Physiological',title:'Fasting lactation',text:'Mothers nurse calves using stored fat.'}
],
diagrams:[
{id:'skim',title:'How skim feeding works',cap:'Water enters the open mouth at the front and exits at the sides through baleen, which traps plankton. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Skim feeding">
<defs><marker id="srw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac2)"/></marker></defs>
<path class="lnf" d="M200,60 Q380,30 520,100 Q380,170 200,140 Z"/>
<path class="ocf" d="M200,60 Q260,100 200,140 L180,140 Q230,100 180,60 Z"/>
${Array.from({length:10},(_,i)=>`<path class="oc" d="M${230+i*12},${70+i*1} L${230+i*12},${130-i*1}"/>`).join('')}
<path class="bl" d="M60,100 L176,100" marker-end="url(#srw)"/>
<path class="bl" d="M300,62 L320,20" marker-end="url(#srw)"/><path class="bl" d="M300,138 L320,180" marker-end="url(#srw)"/>
<text x="110" y="90" class="b" text-anchor="middle">Water in</text>
<text x="330" y="18" class="b">Water out</text>
<text x="270" y="200" class="o" text-anchor="middle">Baleen traps plankton</text>
</svg>`},
{id:'nursery',title:'Head of Bight nursery',cap:'Most whales stayed in a narrow strip inside the 10 m depth contour, about 15 km long and 2 km wide; 70% were mother–calf pairs. After Charlton et al. (2019). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Calving area strip">
<rect x="20" y="30" width="560" height="50" class="ocf"/><text x="300" y="60" class="o" text-anchor="middle">Cliffs (Bunda Cliffs)</text>
<rect x="20" y="80" width="560" height="50" class="acf"/><text x="300" y="110" class="a" text-anchor="middle">&lt;10 m depth: ~15 km × 2 km core area</text>
<rect x="20" y="130" width="560" height="60" class="blf"/><text x="300" y="165" class="b" text-anchor="middle">Deeper water</text>
</svg>`}
],
terms:[
['Filter feeding','Feeding by straining small food particles or organisms from water.']
],
quiz:[
{q:'How do southern right whales feed?',o:['Hunting seals','Skim filter feeding','Bottom digging','Lunge feeding on fish'],a:1,e:'Baleen traps copepods and krill.'},
{q:'Where is Australia\'s largest right whale calving ground?',o:['Sydney Harbour','Head of Bight','Ningaloo','Hervey Bay'],a:1,e:'South Australia.'},
{q:'What proportion of whales at Head of Bight were mother–calf pairs?',o:['10%','30%','70%','100%'],a:2,e:'Charlton et al. (2019).'}
],
refs:[
'Charlton, C., Ward, R., McCauley, R.D., Brownell, R.L., Salgado Kent, C. &amp; Burnell, S. (2019). Southern right whale (<i>Eubalaena australis</i>), seasonal abundance and distribution at Head of Bight, South Australia. <i>Aquatic Conservation: Marine and Freshwater Ecosystems</i> 29: 576–588.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
