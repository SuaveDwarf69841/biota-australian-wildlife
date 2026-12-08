SPECIES.push({
id:'red-crab',name:'Christmas Island red crab',sci:'Gecarcoidea natalis',group:'Crustaceans',family:'Gecarcinidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A land crab that breathes air, lives in rainforest and marches to the sea in its tens of millions to spawn.',
summary:'Red crabs are land crabs found only on Christmas Island, an Australian territory in the Indian Ocean. Tens of millions live on the rainforest floor, where they eat leaf litter and seedlings and shape the forest. Each year, with the onset of the wet season, adults migrate to the coast to breed, timed to the phase of the moon.',
stats:[['Carapace width','~10–12 cm'],['Population','tens of millions'],['Eggs per female','up to ~100 000'],['Habitat','rainforest floor']],
range:[],points:[[112.6,-13.2,'◄ Christmas Island, ~1,550 km NW of Exmouth']],
sections:[
{h:'A crab that lives on land',figs:['gills'],html:`
<p>Moving from sea to land poses two big problems: breathing air and avoiding drying out. Red crabs breathe air using their gill chambers, whose linings are richly supplied with blood vessels and function as <span class="key">branchiostegal lungs</span>. The gills themselves are reduced and stiffened so they do not collapse in air.</p>
<p>To conserve water, crabs are active mainly during the wet season and in humid conditions, and shelter in burrows or crevices during the dry season, plugging the entrance to keep humidity high. They can reabsorb salts and water from their urine and "drink" by dipping into dew or pools.</p>`},
{h:'The great migration',figs:['migration'],html:`
<p>At the start of the wet season (usually October–December), rain triggers adults to leave the forest and walk to the coast, several kilometres in about a week. Adamczewska and Morris (2001) tracked migrating crabs and found they moved mainly in the morning and late afternoon, avoiding the hottest and driest periods, and that rain and humidity strongly controlled activity.</p>
<p>The migration demands great endurance. During it, crabs switch to using stored glycogen and fat, and hormones (such as crustacean hyperglycaemic hormone) mobilise energy. Males arrive first and dig burrows on the shore terraces, where mating takes place. Females then stay in the burrows for about two weeks while their eggs develop.</p>
<p>Spawning is precisely timed. Before dawn, around the turn of the high tide during the last quarter of the moon, females release their eggs into the sea, where they hatch instantly into larvae. This timing gives the smallest tidal range, so females are less likely to be washed away.</p>`},
{h:'Rainforest engineers',html:`
<p>With densities often above one crab per square metre, red crabs eat much of the fallen leaf litter and many seedlings. They speed up nutrient cycling and control which plants establish, so the forest floor is unusually bare. They are a <span class="key">keystone species</span> of Christmas Island\'s forests.</p>
<p>The introduced yellow crazy ant forms "supercolonies" that spray formic acid and have killed tens of millions of red crabs. Where crabs disappeared, seedlings and litter built up and the forest changed, an <span class="key">invasional meltdown</span> described by O\'Dowd, Green and Lake (2003).</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Larvae and return',html:`
<p>The larvae spend about a month developing at sea. In most years nearly all are eaten by fish, manta rays and whale sharks. In occasional good years, huge numbers of tiny juvenile crabs, about 5 mm across, emerge from the sea and walk inland to the forest, renewing the population.</p>`}
],
adaptations:[
{type:'Structural',title:'Branchiostegal lungs',text:'Vascularised gill-chamber linings allow breathing air.'},
{type:'Structural',title:'Stiffened, reduced gills',text:'Do not collapse out of water.'},
{type:'Behavioural',title:'Burrow sheltering',text:'Plugged burrows keep humidity high in the dry season.'},
{type:'Physiological',title:'Water and salt recovery',text:'Reabsorb salts and water from urine.'},
{type:'Physiological',title:'Endurance metabolism',text:'Mobilise glycogen and fat during migration.'},
{type:'Behavioural',title:'Lunar-timed spawning',text:'Release eggs at high tide in the last lunar quarter.'}
],
diagrams:[
{id:'gills',title:'Breathing air in a gill chamber',cap:'The gill chamber lining under the carapace is richly supplied with blood vessels and works as a lung. Reduced, stiffened gills inside do not collapse in air. Schematic cross-section.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Land crab gill chamber">
<path d="M80,150 Q300,20 520,150 Z" class="ocf"/>
<path d="M120,148 Q200,80 280,148 Z" fill="rgba(127,184,255,.12)" stroke="#7fb8ff"/>
<path d="M320,148 Q400,80 480,148 Z" fill="rgba(127,184,255,.12)" stroke="#7fb8ff"/>
${[150,170,190,210,230,250].map(x=>`<line x1="${x}" y1="146" x2="${x}" y2="${128-Math.abs(x-200)/4}" stroke="#3ef0c8" stroke-width="3"/>`).join('')}
${[140,170,200,230,260].map(x=>`<path d="M${x},${148-(60-Math.abs(x-200))*0.9} q5,-6 10,0" stroke="#ff6b7a" fill="none"/>`).join('')}
<text x="300" y="186" class="o" text-anchor="middle">Carapace</text>
<text x="400" y="200" class="b">Gill chamber (air)</text><text x="400" y="218" class="s">lining rich in blood vessels</text>
<text x="40" y="210" class="a">Stiffened gills</text>
</svg>`},
{id:'migration',title:'The breeding migration (schematic)',cap:'Rain at the start of the wet season triggers adults to walk to the coast. Males dig burrows and mate; females brood eggs and then release them into the sea before dawn on a high tide in the last quarter of the moon.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Red crab migration timeline">
<defs><marker id="rca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
${[['Rain begins','blf'],['Walk to coast','ocf'],['Mating burrows','lnf'],['Females brood','acf'],['Spawn at sea','blf']].map(([t,c],i)=>`<rect x="${10+i*118}" y="90" width="108" height="50" rx="10" class="${c}"/><text x="${64+i*118}" y="120" class="s" text-anchor="middle">${t}</text>${i<4?`<path class="ac" d="M${120+i*118},115 L${126+i*118},115" marker-end="url(#rca)"/>`:''}`).join('')}
<text x="300" y="50" class="h" text-anchor="middle">Oct–Dec, about 3 weeks</text>
<text x="536" y="170" class="a" text-anchor="end">last lunar quarter,</text><text x="536" y="188" class="a" text-anchor="end">pre-dawn high tide</text>
</svg>`}
],
terms:[
['Branchiostegal lungs','Gill chambers of land crabs whose vascularised linings work as air-breathing lungs.'],
['Keystone species','A species with a much larger effect on its ecosystem than its numbers alone would suggest.'],
['Invasional meltdown','When one invasive species helps others establish or increases their impacts, accelerating ecosystem change.']
],
quiz:[
{q:'How do red crabs breathe air?',o:['Through their legs','Vascularised gill-chamber linings','Through spiracles','Only underwater'],a:1,e:'Branchiostegal lungs.'},
{q:'What triggers the breeding migration?',o:['Cold weather','Onset of wet-season rain','Full moon only','Food shortage'],a:1,e:'Rain and humidity control activity (Adamczewska & Morris 2001).'},
{q:'When do females release their eggs?',o:['At midday','Before dawn at high tide in the last lunar quarter','At low tide during full moon','In the forest'],a:1,e:'This timing gives the smallest tidal range.'},
{q:'Which invader has killed tens of millions of red crabs?',o:['Cane toad','Yellow crazy ant','Red fox','Black rat'],a:1,e:'An invasional meltdown (O\'Dowd et al. 2003).'}
],
refs:[
'Adamczewska, A.M. &amp; Morris, S. (2001). Ecology and behavior of <i>Gecarcoidea natalis</i>, the Christmas Island red crab, during the annual breeding migration. <i>Biological Bulletin</i> 200: 305–320.',
'O\'Dowd, D.J., Green, P.T. &amp; Lake, P.S. (2003). Invasional "meltdown" on an oceanic island. <i>Ecology Letters</i> 6: 812–817.',
'Hicks, J.W. (1985). The breeding behaviour and migrations of the terrestrial crab <i>Gecarcoidea natalis</i> (Decapoda: Brachyura). <i>Australian Journal of Zoology</i> 33: 127–142.',
'Parks Australia. Christmas Island National Park: red crab migration.'
]
});
