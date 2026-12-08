SPECIES.push({
id:'greater-bilby',name:'Greater bilby',sci:'Macrotis lagotis',group:'Marsupials',family:'Thylacomyidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A desert burrow engineer that never needs to drink.',
summary:'A rabbit-sized, nocturnal marsupial of Australia\'s sandy deserts and grasslands. Bilbies live in deep spiral burrows, eat a mix of seeds, bulbs, fungi and invertebrates dug from the soil, and get all the water they need from their food.',
stats:[['Adult mass','~1–2.5 kg (males larger)'],['Gestation','~12–14 days'],['Burrow depth','up to ~2 m'],['Drinking','not required']],
range:[[[119,-19.5],[123,-17.8],[129,-18.3],[133,-19.3],[134.2,-22],[130,-23.8],[124,-23.8],[120,-22.2]],[[140.3,-22.7],[143.2,-22.7],[143.2,-26],[140.3,-26]]],
sections:[
{h:'Burrows as a microclimate',figs:['burrow'],html:`
<p>Bilbies are powerful diggers, with strong forelimbs bearing three large claws. Each animal maintains several burrows within its home range. Burrows descend steeply in a <span class="key">spiral</span> to around 2 m deep. At that depth, soil temperature and humidity are buffered against surface extremes: in summer the burrow is far cooler than the surface sand, and in winter it is warmer than the night air. Humidity in the burrow is high, reducing water lost by evaporation from the lungs and skin.</p>
<p>Spending the day underground and emerging at night means bilbies largely avoid the heat load that surface-active desert animals face. The burrows are also used by many other species, so bilbies function as <span class="key">ecosystem engineers</span>. Their digging while feeding turns over large amounts of soil, improving water infiltration and seedling establishment.</p>`},
{h:'Diet and water',html:`
<p>Bilbies are <span class="key">omnivores</span>. They dig small conical pits to extract seeds (for example of grasses such as <i>Yakirra</i>), bulbs of the sedge <i>Cyperus bulbosus</i>, termites, ants, beetle larvae and the fruiting bodies of underground fungi. Much soil is swallowed with food.</p>
<p>Bilbies have never been recorded drinking in the wild. They obtain water from food (free water in bulbs and invertebrates) and from metabolic water released by oxidising food. A low metabolic rate, a cool humid burrow, and concentrated urine all help keep water losses within what food can supply (Gibson &amp; Hume 2000).</p>`},
{h:'Senses and the ears',html:`
<p>The large ears are thin, nearly hairless and well supplied with blood. They are used for detecting prey and predators, and may help dump heat when the animal is active at night. The bilby's eyesight is poor, and it relies mainly on hearing and a keen sense of smell to find food underground.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>The bilby has one of the shortest gestation periods of any mammal, about 12–14 days. Females can breed throughout the year when conditions are good, producing one to three young per litter. The pouch opens <b>backwards</b>, which, as in wombats, keeps soil out while the mother digs. Young spend about 75–80 days in the pouch, and females can produce several litters a year. This fast reproductive rate lets populations increase quickly after rain.</p>`},
{h:'Conservation',html:`
<p>The greater bilby once lived across about 70% of mainland Australia. It now survives in the wild mainly in the Tanami and Great Sandy Deserts, the Pilbara and Kimberley, and a small area of south-west Queensland. The lesser bilby is extinct. Declines were driven by predation from introduced foxes and cats, competition with rabbits and livestock, and changes to Indigenous fire management. The species is listed as <b>Vulnerable</b> nationally.</p>
<p>Recovery work includes fenced predator-free areas (for example Currawinya in Queensland and several sites in WA, SA and NSW), Indigenous ranger programs that survey for bilbies by tracks and diggings and manage fire, and captive breeding.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Deep spiral burrows',text:'Burrows to ~2 m provide a cool, humid refuge from desert heat and dryness.'},
{type:'Physiological',title:'Independence from drinking',text:'Preformed and metabolic water from food meets all water needs.'},
{type:'Physiological',title:'Very short gestation',text:'About 12–14 days, allowing rapid, repeated breeding after rain.'},
{type:'Structural',title:'Digging forelimbs',text:'Strong forelimbs with large claws dig burrows and feeding pits.'},
{type:'Structural',title:'Backward-opening pouch',text:'Keeps soil out of the pouch while digging.'},
{type:'Structural',title:'Large thin ears',text:'Sensitive hearing and a possible route for heat loss.'},
{type:'Behavioural',title:'Nocturnality',text:'Foraging at night avoids the heat of the day.'}
],
diagrams:[
{id:'burrow',title:'A bilby burrow as a thermal refuge',cap:'Schematic cross-section. The burrow spirals steeply down to around 2 m. Temperature swings at the surface are large, but at depth soil temperature changes little through the day and humidity is high.',
svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Bilby burrow cross-section"><defs><linearGradient id="blg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa24a" stop-opacity=".28"/><stop offset="1" stop-color="#3ef0c8" stop-opacity=".12"/></linearGradient></defs>
<rect x="0" y="60" width="600" height="260" fill="url(#blg)"/><line class="ln" x1="0" y1="60" x2="600" y2="60"/>
<path class="ac" stroke-width="12" stroke-linecap="round" opacity=".75" d="M180,58 C220,90 260,95 270,130 C280,170 200,170 200,200 C200,240 290,235 300,260 C305,280 270,290 250,290"/>
<ellipse class="acf" cx="240" cy="292" rx="40" ry="14"/><text x="290" y="300" class="a">Nest chamber (~2 m)</text>
<text x="595" y="40" class="o" text-anchor="end">Surface: very hot by day, cold at night</text>
<text x="380" y="140" class="s">Temperature swing shrinks with depth</text>
<text x="380" y="250" class="a">Deep: stable, humid</text>
<g transform="translate(440,170)"><rect width="140" height="40" rx="8" fill="rgba(5,13,16,.7)" stroke="var(--line)"/><text x="10" y="17" class="s">Day/night range</text><rect x="10" y="24" width="120" height="6" fill="var(--oc)"/></g>
<g transform="translate(440,262)"><rect width="140" height="40" rx="8" fill="rgba(5,13,16,.7)" stroke="var(--line)"/><text x="10" y="17" class="s">Day/night range</text><rect x="10" y="24" width="18" height="6" fill="var(--ac)"/></g>
<text x="30" y="40" class="s">Ground level</text>
</svg>`}
],
terms:[
['Ecosystem engineer','An organism that creates, modifies or maintains habitats for other species, for example by digging.'],
['Metabolic water','Water produced by the oxidation of food, especially fats and carbohydrates.'],
['Preformed water','Water already present in food.'],
['Omnivore','An animal that eats both plant and animal material.']
],
quiz:[
{q:'How do bilbies meet their water needs?',o:['Drinking at waterholes','Water in food plus metabolic water','Absorbing dew through skin','Licking burrow walls'],a:1,e:'Bilbies are not recorded drinking in the wild; food and metabolic water suffice.'},
{q:'Why are bilby burrows important for thermal and water balance?',o:['They are hotter than the surface','At depth they are cool, stable and humid','They contain water pools','They are lined with fur'],a:1,e:'Deep soil buffers temperature extremes and keeps humidity high.'},
{q:'Bilby gestation lasts about:',o:['12–14 days','35 days','3 months','6 months'],a:0,e:'One of the shortest gestations of any mammal.'},
{q:'Which factor was a major cause of bilby decline?',o:['Predation by foxes and cats','Chlamydia','Mange','Snakebite'],a:0,e:'Introduced predators, together with rabbits, livestock and altered fire, drove range collapse.'}
],
refs:[
'Gibson, L.A. &amp; Hume, I.D. (2000). Seasonal field energetics and water influx rates of the greater bilby (<i>Macrotis lagotis</i>). <i>Australian Journal of Zoology</i> 48: 225–239.',
'Johnson, K.A. (2008). Bilby. In: Van Dyck, S. &amp; Strahan, R. (eds) <i>The Mammals of Australia</i>, 3rd edn. New Holland.',
'Commonwealth of Australia (2023). Recovery Plan for the Greater Bilby <i>Macrotis lagotis</i>: <a href="https://www.legislation.gov.au/F2023L00432/asmade/2023-04-11/text/original/pdf">legislation.gov.au F2023L00432</a>.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Macrotis%20lagotis">Atlas of Living Australia</a>.'
]
});
