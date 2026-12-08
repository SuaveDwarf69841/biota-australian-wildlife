CONCEPTS.push({
id:'environment',name:'The Australian environment as a challenge',
tagline:'Aridity, unpredictable rain, poor soils, heat and fire: the conditions every lesson returns to.',
summary:'Before studying individual animals, it helps to know the conditions they face. Australia is the driest inhabited continent, with highly variable rainfall, ancient, nutrient-poor soils and frequent fire. These conditions shape the adaptations you will meet in every species lesson.',
heroSvg:`<svg viewBox="0 0 400 260" role="img" aria-label="Heat exchange icon"><circle cx="300" cy="60" r="34" fill="rgba(255,162,74,.3)" stroke="var(--oc)" stroke-width="2"/>${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<line x1="${300+44*Math.cos(a)}" y1="${60+44*Math.sin(a)}" x2="${300+58*Math.cos(a)}" y2="${60+58*Math.sin(a)}" stroke="var(--oc)" stroke-width="2"/>`}).join('')}<path d="M0,210 C80,190 160,220 240,200 C300,186 360,200 400,195 L400,260 L0,260Z" fill="rgba(255,162,74,.12)" stroke="var(--oc)"/><ellipse cx="160" cy="170" rx="70" ry="34" fill="rgba(62,240,200,.18)" stroke="var(--ac)" stroke-width="2"/><path d="M90,170 L40,150 M230,160 L280,130 M160,204 L160,236" stroke="var(--ac)" stroke-width="2" stroke-dasharray="5 4"/></svg>`,
sections:[
{h:'Aridity and unpredictable rainfall',html:`
<p>About 70% of mainland Australia is arid or semi-arid, receiving under about 500 mm of rain a year. More important than the low average is the <span class="key">variability</span>. Rainfall varies strongly from year to year, driven by climate systems such as the El Niño–Southern Oscillation (ENSO) and the Indian Ocean Dipole. Droughts can last years, and are broken by short boom periods of rapid plant growth.</p>
<p>Animals respond with three broad strategies: <b>tolerate</b> (low water and energy needs, as in wombats and kangaroos), <b>avoid</b> (burrows, nocturnality, torpor, as in echidnas), and <b>track</b> (move to rain or breed quickly when it comes, as with kangaroo embryonic diapause).</p>`},
{h:'Nutrient-poor soils and tough plants',html:`
<p>Many Australian soils are old, highly weathered and very low in phosphorus and nitrogen. Plants on these soils tend to be <span class="key">sclerophyllous</span> (hard, tough leaves), long-lived, and rich in carbon-based defensive compounds such as tannins, terpenes and phenolics. This is why eucalypt leaves are such a hard diet for koalas and possums, and why many herbivores depend on microbial fermentation.</p>`},
{h:'Heat and the heat budget',figs:['budget'],html:`
<p>An animal's body temperature is stable only when heat gained equals heat lost. The <span class="key">heat budget</span> can be written as:</p>
<p style="font-family:Sora;color:var(--ac)">Heat storage = Metabolic heat ± Radiation ± Convection ± Conduction − Evaporation</p>
<ul>
<li><b>Radiation:</b> gain from the sun and hot ground; loss to the cooler night sky. Fur colour and posture change radiant load.</li>
<li><b>Convection:</b> exchange with moving air or water. Water removes heat about 25 times faster than air (critical for the platypus).</li>
<li><b>Conduction:</b> direct contact, such as koalas hugging cool trunks or kangaroos lying in cool scrapes.</li>
<li><b>Evaporation:</b> the only way to lose heat when the environment is hotter than the body, but it costs water (sweating, panting, licking, gaping).</li></ul>
<p>When air temperature exceeds body temperature, animals gain heat from the environment and can only dump it by evaporation, which is costly in a dry land. This is the central trade-off between keeping cool and saving water.</p>`},
{h:'Endotherms and ectotherms',html:`
<p><span class="key">Endotherms</span> (mammals, birds) produce most of their body heat metabolically, which costs a lot of food. <span class="key">Ectotherms</span> (reptiles, amphibians, most invertebrates) gain heat mainly from the environment, needing much less food, which is a major advantage in low-productivity landscapes. This helps explain why Australia's arid zone has an exceptionally rich lizard fauna.</p>
<p>Many Australian mammals blur the line through <span class="key">heterothermy</span>: they can let body temperature fall in torpor or hibernation (echidnas, pygmy-possums, many small dasyurids and bats) to save energy.</p>`},
{h:'Fire',html:`
<p>Fire is a frequent feature of most Australian ecosystems. Many plants resprout from lignotubers or epicormic buds, or release seed after fire. Animals use burrows, logs and rocky refuges, and some, like echidnas, use torpor to survive the food shortage after fire. Changes in fire regimes, especially more frequent and intense fires, are now a major conservation concern.</p>`}
],
diagrams:[
{id:'budget',title:'Pathways of heat exchange',cap:'The main routes of heat gain (orange) and loss (teal) for an animal in a hot, open habitat. When air is hotter than the body, evaporation is the only route for heat loss.',
svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Heat exchange pathways"><defs><marker id="ho" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker><marker id="ht" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<circle cx="520" cy="50" r="26" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/><text x="485" y="56" class="o" text-anchor="end">Sun</text>
<path d="M0,260 L600,260 L600,320 L0,320Z" fill="rgba(255,162,74,.12)"/><text x="20" y="300" class="s">Hot ground</text>
<ellipse class="lnf" cx="290" cy="180" rx="110" ry="55"/><text x="250" y="185" class="h">Body</text><text x="232" y="203" class="s">metabolic heat</text>
<path class="oc" d="M500,70 L380,140" marker-end="url(#ho)"/><text x="440" y="140" class="o">Solar radiation</text>
<path class="oc" d="M290,258 L290,238" marker-end="url(#ho)"/><text x="300" y="252" class="o">Conduction / reradiation</text>
<path class="oc" d="M60,170 L170,175" marker-end="url(#ho)"/><text x="30" y="160" class="o">Convection (hot air)</text>
<path class="ac" d="M220,135 L170,60" marker-end="url(#ht)"/><text x="80" y="50" class="a">Evaporation (panting, sweat, saliva)</text>
<path class="ac" d="M330,125 L360,40" marker-end="url(#ht)" stroke-dasharray="5 4"/><text x="370" y="30" class="a">Radiation to night sky</text>
</svg>`}
],
terms:[
['Rainfall variability','The degree to which annual rainfall departs from the average; in much of Australia it is among the highest in the world.'],
['Sclerophyll','Vegetation with hard, tough, long-lived leaves, typical of low-nutrient soils.'],
['Heat budget','The balance of all heat gains and losses that determines whether body temperature rises, falls or stays constant.'],
['Endotherm','An animal that generates most of its body heat by metabolism.'],
['Heterothermy','Variation in body temperature over time; includes torpor and hibernation.'],
['Evaporative cooling','Heat loss through evaporation of water, the only route of heat loss when ambient temperature exceeds body temperature.']
],
quiz:[
{q:'When air temperature is higher than body temperature, which route can still remove heat from the body?',o:['Convection','Conduction to air','Evaporation','Radiation to the sun'],a:2,e:'All dry routes then add heat; only evaporation can remove it, at the cost of water.'},
{q:'Why are many Australian plant leaves hard to digest?',o:['They contain too much water','Nutrient-poor soils favour tough, defended, low-nutrient leaves','They are too small','They lack cellulose'],a:1,e:'Low-phosphorus soils favour sclerophylly and carbon-based defences.'},
{q:'Which strategy is "tracking" unpredictable rain?',o:['Burrowing by day','Rapid breeding when rain comes, such as using embryonic diapause','Thick fur','Hibernation'],a:1,e:'Trackers respond quickly to pulses of productivity.'}
],
refs:[
'Withers, P.C., Cooper, C.E., Maloney, S.K., Bozinovic, F. &amp; Cruz-Neto, A.P. (2016). <i>Ecological and Environmental Physiology of Mammals</i>. Oxford University Press.',
'Morton, S.R. et al. (2011). A fresh framework for the ecology of arid Australia. <i>Journal of Arid Environments</i> 75: 313–329.',
'Dawson, T.J. (2012). <i>Kangaroos</i>, 2nd edn. CSIRO Publishing.',
'Bradshaw, S.D. (2003). <i>Vertebrate Ecophysiology: An Introduction to its Principles and Applications</i>. Cambridge University Press.'
]
});

CONCEPTS.push({
id:'marsupial-reproduction',name:'Marsupial reproduction and lactation',
tagline:'Short pregnancy, long lactation: how marsupials shift investment from placenta to milk.',
summary:'Marsupials give birth to tiny, undeveloped young after a short gestation, and do most of their reproductive investment through a long, sophisticated lactation. This lesson covers the shared plan, which you will see varied in kangaroos, koalas, wombats and devils.',
heroSvg:`<svg viewBox="0 0 400 260" role="img" aria-label="Lactation timeline icon"><path d="M20,200 C120,200 140,60 240,60 C320,60 340,140 380,150" fill="none" stroke="var(--ac)" stroke-width="3"/><path d="M20,210 L380,210" stroke="rgba(207,233,228,.4)"/><circle cx="40" cy="200" r="8" fill="var(--oc)"/><circle cx="240" cy="60" r="8" fill="var(--ac)"/><circle cx="360" cy="146" r="8" fill="var(--ac2)"/></svg>`,
sections:[
{h:'The marsupial plan',html:`
<p>Marsupials have a short gestation (about 12 to 40 days, depending on species) supported mainly by a <span class="key">yolk-sac (choriovitelline) placenta</span>. The neonate is tiny (often well under 1 g) and developmentally like an early fetus: its hindlimbs, eyes and ears are rudimentary, but its forelimbs, mouth, tongue and the nerves and muscles needed for breathing and sucking are well developed. It climbs unaided to a teat and attaches firmly.</p>
<p>Compared with placental mammals of similar size, marsupials invest little during pregnancy and a great deal during lactation. Lactation is long, and young grow and develop organs while attached to the teat.</p>`},
{h:'Phases of lactation',figs:['lact'],html:`
<p>Lactation is divided into phases (Tyndale-Biscoe 2005):</p>
<ul>
<li><b>Phase 1:</b> mammary development during pregnancy.</li>
<li><b>Phase 2a:</b> young permanently attached to the teat. Milk is dilute, with high carbohydrate (mostly oligosaccharides) and low fat.</li>
<li><b>Phase 2b:</b> young releases the teat and remains in the pouch. Milk composition begins to change.</li>
<li><b>Phase 3:</b> young leaves the pouch and suckles less often. Milk becomes concentrated, high in lipid and protein, with less carbohydrate.</li>
</ul>
<p>These changes are controlled locally by each mammary gland, and by the sucking young. This is why kangaroos can produce two different milks at once (asynchronous concurrent lactation). Milk also delivers immune proteins and antimicrobial peptides to young that lack a mature immune system.</p>`},
{h:'Embryonic diapause',html:`
<p>Many macropods (but not all marsupials) have <span class="key">embryonic diapause</span>. A post-partum oestrus and mating produce an embryo that arrests at the blastocyst stage. In most species the arrest is maintained by suckling: suckling releases prolactin, which inhibits the corpus luteum. Some species, such as the tammar wallaby, also have seasonal diapause controlled by day length through melatonin. Diapause lets a female replace a lost pouch young quickly, and synchronises births with favourable seasons.</p>`},
{h:'The pouch',html:`
<p>Pouches differ among groups. Kangaroos and koalas have well-developed pouches; the koala's opens downward, and wombat pouches open backwards. Some small dasyurids have only skin folds around the teats. In the Tasmanian devil, the number of teats (four) limits how many young can survive from a large litter.</p>`}
],
diagrams:[
{id:'lact',title:'Milk composition across lactation (schematic)',cap:'Typical macropod pattern. Carbohydrate dominates early milk; lipid and protein rise sharply as the young begins to leave the pouch. Times relative to pouch exit.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Milk composition over lactation"><g class="grd">${[60,110,160,210].map(y=>`<line x1="60" x2="560" y1="${y}" y2="${y}"/>`).join('')}</g>
<line class="ln" x1="60" y1="250" x2="560" y2="250"/><line class="ln" x1="60" y1="250" x2="60" y2="40"/>
<rect x="60" y="40" width="220" height="210" fill="rgba(62,240,200,.05)"/><rect x="280" y="40" width="110" height="210" fill="rgba(127,184,255,.05)"/><rect x="390" y="40" width="170" height="210" fill="rgba(255,162,74,.05)"/>
<text x="70" y="275" class="s">Phase 2a: attached</text><text x="290" y="275" class="s">Phase 2b</text><text x="400" y="275" class="s">Phase 3: young at foot</text>
<text x="20" y="150" transform="rotate(-90 20 150)" text-anchor="middle" class="s">% of milk solids (relative)</text>
<path class="bl" stroke-width="3" d="M60,120 C200,110 300,120 360,170 C420,220 480,225 560,228"/><text x="80" y="104" class="b">Carbohydrate</text>
<path class="oc" stroke-width="3" d="M60,220 C200,215 300,210 360,170 C400,130 470,80 560,70"/><text x="470" y="62" class="o">Lipid</text>
<path class="ac" stroke-width="3" d="M60,200 C200,195 300,190 360,160 C410,140 480,120 560,115"/><text x="470" y="140" class="a">Protein</text>
<line class="dim" x1="390" y1="40" x2="390" y2="250"/><text x="396" y="54" class="s">Pouch exit</text>
</svg>`}
],
terms:[
['Choriovitelline placenta','A yolk-sac placenta, the main form of placenta in most marsupials.'],
['Neonate','A newborn animal; in marsupials, highly altricial and often under 1 g.'],
['Phase 2a lactation','The stage when the young is permanently attached to the teat and milk is dilute and carbohydrate-rich.'],
['Phase 3 lactation','The late stage when the young is out of the pouch and milk is rich in lipid and protein.'],
['Post-partum oestrus','A fertile oestrus shortly after birth, which may lead to a diapausing embryo.'],
['Seasonal diapause','Embryonic arrest controlled by day length (via melatonin), as in the tammar wallaby.']
],
quiz:[
{q:'Which statement best describes marsupial reproductive investment?',o:['Long gestation, short lactation','Short gestation, long and complex lactation','No lactation','Eggs incubated in a pouch'],a:1,e:'Most marsupial investment is through milk.'},
{q:'Milk produced while the young is permanently attached (phase 2a) is typically:',o:['High in fat','Dilute and carbohydrate-rich','Pure protein','Identical to late milk'],a:1,e:'Early milk is dilute and rich in oligosaccharides.'},
{q:'In the tammar wallaby, seasonal diapause is controlled by:',o:['Rainfall','Day length via melatonin','Temperature','Food quality'],a:1,e:'Changing day length after the summer solstice releases diapause.'}
],
refs:[
'Tyndale-Biscoe, H. (2005). <i>Life of Marsupials</i>. CSIRO Publishing.',
'Tyndale-Biscoe, H. &amp; Renfree, M.B. (1987). <i>Reproductive Physiology of Marsupials</i>. Cambridge University Press.',
'Renfree, M.B. &amp; Shaw, G. (2000). Diapause. <i>Annual Review of Physiology</i> 62: 353–375.'
]
});

CONCEPTS.push({
id:'monotremes',name:'Monotreme biology',
tagline:'Egg-laying mammals: what platypuses and echidnas share, and how they differ from other mammals.',
summary:'Monotremes are mammals: they have hair, produce milk, and have three middle-ear bones and a single lower jaw bone. But they lay eggs, have a cloaca, and lack teats. This lesson sets out the shared monotreme plan behind the platypus and echidna lessons.',
heroSvg:`<svg viewBox="0 0 400 260" role="img" aria-label="Egg icon"><ellipse cx="200" cy="140" rx="70" ry="90" fill="rgba(62,240,200,.15)" stroke="var(--ac)" stroke-width="2.4"/><path d="M150,120 C180,100 220,100 250,120" stroke="var(--oc)" stroke-width="2" fill="none"/><circle cx="200" cy="160" r="20" fill="rgba(255,162,74,.3)" stroke="var(--oc)"/></svg>`,
sections:[
{h:'Shared features',html:`
<table style="width:100%;border-collapse:collapse;font-size:15px" class="stack"><thead><tr><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Feature</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Monotremes</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Marsupials</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--line)">Placentals</th></tr></thead><tbody>
<tr><td style="padding:8px">Birth</td><td style="padding:8px">Leathery egg</td><td style="padding:8px">Live, tiny neonate</td><td style="padding:8px">Live, well-developed young</td></tr>
<tr><td style="padding:8px">Teats</td><td style="padding:8px">None (milk patches)</td><td style="padding:8px">Yes, usually in pouch</td><td style="padding:8px">Yes</td></tr>
<tr><td style="padding:8px">Cloaca</td><td style="padding:8px">Yes</td><td style="padding:8px">Common urogenital opening</td><td style="padding:8px">No (separate openings)</td></tr>
<tr><td style="padding:8px">Active body temperature</td><td style="padding:8px">~30–32 °C</td><td style="padding:8px">~35–36 °C</td><td style="padding:8px">~36–38 °C</td></tr>
<tr><td style="padding:8px">Electroreception</td><td style="padding:8px">Yes (bill/beak)</td><td style="padding:8px">No</td><td style="padding:8px">No</td></tr>
</tbody></table>
<p style="margin-top:14px">Monotremes also share a shoulder girdle with an interclavicle and coracoids, spurs on the hindlimb of males, and a sprawling posture of the limbs.</p>`},
{h:'Eggs and milk',html:`
<p>Monotreme eggs are small, with a soft, leathery shell. Much of embryonic development happens in the uterus before laying, using nutrients secreted by the uterus as well as yolk. After laying, incubation is short (about 10 days). Hatchlings are tiny and undeveloped, like marsupial neonates. Milk is secreted from many ducts opening onto <span class="key">mammary areolae</span>, and the young lap or suck it from the skin and hair.</p>`},
{h:'Low and flexible body temperature',html:`
<p>Monotremes regulate body temperature, but at a lower level (about 30–32 °C) and with lower metabolic rates than most other mammals. The platypus regulates tightly even in cold water, while the echidna is strongly heterothermic, using daily torpor and hibernation. Compare these strategies when studying each lesson.</p>`},
{h:'Electroreception',html:`
<p>Monotremes are the only mammals with well-developed electroreception (a related system is found in the Guiana dolphin). Receptors are modified mucous glands in the skin of the bill or beak. The platypus has about 40,000; short-beaked echidnas have only a few hundred, and long-beaked echidnas of New Guinea have a few thousand. The number of receptors matches how important electroreception is in each species' feeding ecology: highest in a species hunting in water with eyes closed, lowest in one digging in dry soil.</p>`}
],
terms:[
['Monotreme','An egg-laying mammal of the order Monotremata (platypus and echidnas).'],
['Cloaca','A single common chamber and opening for the digestive, urinary and reproductive tracts.'],
['Leathery egg','An egg with a soft, flexible shell, as laid by monotremes and many reptiles.']
],
quiz:[
{q:'Which feature do monotremes lack?',o:['Hair','Milk','Teats','Mammary glands'],a:2,e:'Milk is secreted onto areolae (milk patches); there are no teats.'},
{q:'Why does the platypus have far more electroreceptors than the short-beaked echidna?',o:['It is larger','It hunts underwater with eyes closed, where electrical cues are most useful','Echidnas are blind','Echidnas only eat plants'],a:1,e:'Receptor number tracks the importance of electroreception in feeding.'},
{q:'Typical active body temperature of monotremes is about:',o:['37–38 °C','30–32 °C','20–22 °C','40 °C'],a:1,e:'Monotremes regulate at a relatively low body temperature.'}
],
refs:[
'Augee, M.L., Gooden, B. &amp; Musser, A. (2006). <i>Echidna: Extraordinary Egg-laying Mammal</i>. CSIRO Publishing.',
'Grant, T. &amp; Fanning, D. (2007). <i>Platypus</i>, 4th edn. CSIRO Publishing.',
'Pettigrew, J.D. (1999). Electroreception in monotremes. <i>Journal of Experimental Biology</i> 202: 1447–1454.',
'Withers, P.C. et al. (2016). <i>Ecological and Environmental Physiology of Mammals</i>. Oxford University Press.'
]
});
