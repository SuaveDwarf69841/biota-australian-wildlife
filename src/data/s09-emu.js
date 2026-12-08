SPECIES.push({
id:'emu',name:'Emu',sci:'Dromaius novaehollandiae',group:'Birds',family:'Casuariidae',
iucn:'Least Concern',epbc:'Not listed (mainland)',
tagline:'A nomadic, flightless giant that handles desert heat with feathers and panting, and fathers that fast for eight weeks.',
summary:'Australia\'s largest bird and the second-largest living bird by height. Emus range over almost the whole mainland, moving long distances to follow rain and food. Their thermal physiology and the males\' extraordinary incubation fast are classic examples of physiological adaptation.',
stats:[['Height','~1.5–1.9 m'],['Adult mass','~30–45 kg'],['Incubation','~56 days'],['Running speed','up to ~50 km/h']],
range:[[[112,-10],[155,-10],[155,-39.2],[112,-39.2]]],
sections:[
{h:'Body plan of a cursorial bird',html:`
<p>Emus are <span class="key">ratites</span>: flightless birds with a flat sternum lacking a keel, so there is no anchor for large flight muscles. The wings are tiny (about 20 cm) with a single claw. In contrast, the legs are long and massively muscled, with three forward-pointing toes. Emus are <span class="key">cursorial</span> (built for running): they can cruise at walking pace over very long distances and sprint at up to about 50 km/h. The long distal leg bones and tendons store elastic energy in a similar way to kangaroo legs.</p>
<p>Females are usually larger than males. Both sexes have a <b>tracheal pouch</b>, a thin-walled sac opening from the trachea through a slit in the tracheal rings; it is larger in females and resonates their deep booming and drumming calls, audible over long distances.</p>`},
{h:'Feathers and heat',figs:['feather'],html:`
<p>Emu feathers are unusual: each has an <span class="key">aftershaft</span> as long as the main shaft, so feathers appear double. The barbs are loose and hair-like, without the hooked barbules that lock vane feathers together. The plumage forms a deep, shaggy coat.</p>
<p>This coat is a key thermal adaptation. In full sun, the outer feathers can become far hotter than the air, but the thick, loose layer means little of this heat reaches the skin. Plumage acts as a radiation shield. In cold desert nights, the same coat insulates. Emus can also adjust plumage, raising feathers to increase airflow to the skin, and expose bare skin on the neck and legs to lose heat.</p>`},
{h:'Panting and water',html:`
<p>Birds lack sweat glands. Emus lose heat mainly through <span class="key">respiratory evaporative cooling</span> by panting, which they can sustain for hours. Panting increases air flow over moist respiratory surfaces, but without overventilating the lungs, because the air moves mostly in the trachea and upper airways (dead space). This limits the loss of CO<sub>2</sub> and helps avoid respiratory alkalosis.</p>
<p>Emus have elaborate <span class="key">nasal turbinates</span>. When the bird breathes out, warm, moist air from the lungs passes over cooler turbinate surfaces, and water condenses and is recovered. This saves a great deal of respiratory water in dry conditions, and when the bird is not heat-stressed. Emus drink readily when water is available, but can obtain much of their water from green vegetation and fruit.</p>`},
{h:'Feeding and movement',html:`
<p>Emus are omnivores, eating fruits, seeds, flowers, green shoots and insects (especially grasshoppers and caterpillars in season). They swallow stones (gastroliths) that help grind food in the muscular gizzard. They are important <span class="key">seed dispersers</span>: seeds of many fleshy-fruited plants pass through the gut intact, and can be carried many kilometres.</p>
<p>Emus are <span class="key">nomadic</span> in arid areas, tracking rainfall and the resulting plant growth over hundreds of kilometres. In Western Australia, seasonal movements north–south are well known, and the State Barrier Fence was partly built to stop emus moving into farmland.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding: the fasting father',figs:['fast'],html:`
<p>Emus pair in summer and breed in winter. The female lays a clutch of about 5–15 large, dark green eggs, then often leaves to mate with another male (<span class="key">sequential polyandry</span>). The male incubates alone for about 8 weeks.</p>
<p>During incubation, the male barely leaves the nest and rarely eats or drinks. He lives on fat reserves laid down beforehand, and lowers his metabolic rate. Males can lose a large share of their body mass, often cited as up to about a third, by the time the chicks hatch. After hatching, the male guards the striped chicks for up to about 18 months.</p>`},
{h:'Conservation',html:`
<p>The mainland emu is common and widespread, and its range has expanded locally because of artificial water points for livestock. Emus were once considered agricultural pests, notably in the Western Australian wheatbelt in the 1930s. The Tasmanian, Kangaroo Island and King Island forms were all hunted to extinction in the 1800s. The coastal emu population of northern New South Wales is listed as endangered under NSW law.</p>`}
],
adaptations:[
{type:'Structural',title:'Double feathers',text:'Long aftershafts and loose barbs create a thick, shaggy coat that shields against solar radiation and insulates at night.'},
{type:'Structural',title:'Cursorial legs',text:'Long, muscular legs and elastic tendons give efficient long-distance walking and fast running.'},
{type:'Structural',title:'Nasal turbinates',text:'Cool turbinate surfaces recover water from exhaled air.'},
{type:'Physiological',title:'Sustained panting',text:'Respiratory evaporative cooling with ventilation of dead space limits CO2 loss.'},
{type:'Physiological',title:'Incubation fast',text:'Males live on stored fat and reduce metabolic rate for about 8 weeks.'},
{type:'Behavioural',title:'Nomadism',text:'Long-distance movements track rain and food across arid regions.'},
{type:'Behavioural',title:'Sequential polyandry',text:'Females may mate with several males, each of which incubates a clutch.'}
],
diagrams:[
{id:'feather',title:'Emu plumage as a radiation shield',cap:'Each feather has an aftershaft as long as the main shaft, and loose barbs. The outer plumage absorbs solar radiation and can become very hot, but the deep, loose layer limits heat reaching the skin. Raising the feathers increases air flow to the skin.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Emu feather and heat diagram"><defs><marker id="ema" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<g transform="translate(40,40)"><path class="ln" d="M60,220 L60,90 C60,40 50,10 30,0" stroke-width="2"/><path class="ac" d="M60,220 L60,90 C60,40 75,10 95,0" stroke-width="2"/>
${Array.from({length:12},(_,i)=>`<path class="ln" d="M60,${80+i*12} C40,${70+i*12} 25,${62+i*12} 10,${60+i*12}" opacity=".6"/><path class="ac" d="M60,${80+i*12} C80,${70+i*12} 95,${62+i*12} 110,${60+i*12}" opacity=".6"/>`).join('')}
<text x="-10" y="250" class="s">Main shaft</text><text x="80" y="250" class="a">Aftershaft</text></g>
<circle cx="540" cy="40" r="22" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/>
<path class="oc" d="M520,60 L420,120" marker-end="url(#ema)"/><path class="oc" d="M545,70 L470,125" marker-end="url(#ema)"/>
<path d="M230,140 C300,120 400,118 560,130 L560,175 C400,165 300,170 230,185Z" fill="rgba(255,162,74,.2)" stroke="var(--oc)"/>
<text x="250" y="112" class="o">Outer plumage: very hot</text>
<path d="M230,185 C300,170 400,165 560,175 L560,215 C400,208 300,212 230,225Z" fill="rgba(62,240,200,.12)" stroke="var(--ac)" stroke-dasharray="4 4"/>
<text x="250" y="206" class="a">Deep, loose layer</text>
<rect x="230" y="225" width="330" height="22" fill="rgba(207,233,228,.12)" stroke="rgba(207,233,228,.4)"/><text x="250" y="241" class="s">Skin stays near body temperature</text>
</svg>`},
{id:'fast',title:'Male body mass through incubation (schematic)',cap:'Males fatten before breeding, then incubate for about 8 weeks with little or no food or water. Mass declines steadily, often by up to about a third, before chicks hatch. Values schematic.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Emu mass loss graph"><g class="grd">${[60,110,160,210].map(y=>`<line x1="70" x2="560" y1="${y}" y2="${y}"/>`).join('')}</g>
<line class="ln" x1="70" y1="240" x2="560" y2="240"/><line class="ln" x1="70" y1="240" x2="70" y2="40"/>
${[0,2,4,6,8].map(w=>`<text x="${120+w*50}" y="258" text-anchor="middle" class="s">${w}</text>`).join('')}<text x="320" y="276" text-anchor="middle" class="s">Weeks of incubation</text>
<text x="62" y="64" text-anchor="end" class="s">100%</text><text x="62" y="164" text-anchor="end" class="s">80%</text><text x="62" y="214" text-anchor="end" class="s">70%</text>
<path class="oc" stroke-width="3" d="M120,60 C200,85 300,130 520,205"/>
<rect x="120" y="40" width="400" height="200" fill="rgba(255,162,74,.05)"/>
<text x="130" y="230" class="o">Little food or water; living on fat</text>
<circle cx="520" cy="205" r="5" fill="var(--ac)"/><text x="540" y="230" class="a" text-anchor="end">Chicks hatch</text>
</svg>`}
],
terms:[
['Ratite','A flightless bird with a flat, keel-less sternum (emu, cassowary, ostrich, rhea, kiwi).'],
['Cursorial','Adapted for running.'],
['Aftershaft','A secondary shaft arising from the base of a feather; in emus as long as the main shaft.'],
['Respiratory evaporative cooling','Heat loss by evaporation from airway surfaces, increased by panting.'],
['Nasal turbinate','A thin, scroll-like bone in the nasal cavity covered with moist epithelium, which exchanges heat and water with respired air.'],
['Sequential polyandry','A mating system in which a female mates with several males in turn during a breeding season.'],
['Gastrolith','A stone swallowed to help grind food in the gizzard.']
],
quiz:[
{q:'How does emu plumage protect against solar heat?',o:['It reflects all sunlight','Outer feathers absorb heat but a deep, loose layer keeps it from the skin','It sweats','It stores water'],a:1,e:'The plumage is a radiation shield: hot outside, insulated inside.'},
{q:'Why does panting not cause severe respiratory alkalosis in emus?',o:['They hold their breath','Panting mostly ventilates the dead space, not the gas-exchange surfaces','They breathe through their skin','They drink acid'],a:1,e:'Shallow, rapid breaths move air in the upper airways, limiting CO2 loss.'},
{q:'Which parent incubates emu eggs?',o:['The female','The male','Both alternately','Neither: they are buried'],a:1,e:'The male incubates alone for about 8 weeks, largely fasting.'},
{q:'What is the function of nasal turbinates in a dry environment?',o:['Smell only','Recovering water from exhaled air','Heating the brain','Making sound'],a:1,e:'Exhaled air cools over the turbinates and water condenses.'}
],
refs:[
'Davies, S.J.J.F. (2002). <i>Ratites and Tinamous</i>. Oxford University Press.',
'Maloney, S.K. &amp; Dawson, T.J. (1994). Thermoregulation in a large bird, the emu (<i>Dromaius novaehollandiae</i>). <i>Journal of Comparative Physiology B</i> 164: 464–472.',
'Maloney, S.K. &amp; Dawson, T.J. (1998). Changes in pattern of heat loss at high ambient temperature caused by water deprivation in a large flightless bird, the emu. <i>Physiological Zoology</i> 71: 712–719.',
'Eastman, M. (1969). <i>The Life of the Emu</i>. Angus &amp; Robertson.',
'Withers, P.C. (1992). <i>Comparative Animal Physiology</i>. Saunders College Publishing.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Dromaius%20novaehollandiae">Atlas of Living Australia</a>.'
]
});
