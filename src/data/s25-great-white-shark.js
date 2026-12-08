SPECIES.push({
id:'great-white-shark',name:'White shark',sci:'Carcharodon carcharias',group:'Sharks',family:'Lamnidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A warm-bodied ocean predator that senses electric fields, swims thousands of kilometres and replaces its teeth for life.',
summary:'The white shark (great white) is a large lamnid shark of temperate and subtropical coasts. In Australia it ranges from about North West Cape in Western Australia, around the south coast and Tasmania, to central Queensland. It keeps parts of its body warmer than the sea, which powers fast swimming and digestion in cold water. Australian tagging shows separate southern-western and eastern populations, with long seasonal migrations.',
stats:[['Length','usually 4–5 m, max ~6 m'],['Body temperature','up to ~14 °C above water'],['Teeth','~300, in replacing rows'],['Gestation','thought to be ~12–18 months']],
range:[[[113.3,-22],[114.3,-22.3],[113.8,-26],[114.8,-29],[115.3,-33],[115,-34.5],[118,-35.6],[123,-34.4],[129,-32],[134,-33],[136,-35.4],[138.5,-36],[140.5,-38.4],[144,-39],[146.5,-39.4],[148.6,-38],[150.2,-37],[150.8,-34],[152.6,-31.5],[153.8,-28],[153.4,-25],[151.5,-23],[150.6,-22.5],[150.2,-23.4],[152.4,-25.5],[153,-28.2],[152.3,-31.7],[150.3,-34.4],[149.6,-37.3],[147.6,-37.6],[144.5,-37.9],[140.2,-37.5],[138.4,-34.9],[135.8,-34.4],[132,-31.9],[128,-31.6],[123.3,-33.8],[118.2,-34.9],[115.6,-33.6],[115.6,-31],[114.6,-28],[113.6,-24.5]],[[144.5,-40.6],[148.4,-40.7],[148.4,-43.4],[146,-43.8],[144.6,-41.6]]],
sections:[
{h:'A warm-bodied shark',figs:['rete'],html:`
<p>Most fish are the same temperature as the water around them, because heat made by their muscles is lost across the gills. White sharks are an exception. Like tunas and the other lamnid sharks, they show <span class="key">regional endothermy</span>: they keep the swimming muscles, the stomach, the brain and the eyes warmer than the surrounding sea.</p>
<p>The key structure is the <span class="key">rete mirabile</span> ("wonderful net"), a dense bundle of small arteries and veins running side by side. Warm venous blood leaving the muscles passes right next to cold arterial blood arriving from the gills, and heat crosses from vein to artery. This <span class="key">countercurrent heat exchange</span> traps heat inside the body instead of losing it at the gills. Goldman (1997) measured stomach temperatures in free-swimming white sharks about 14 °C above the water.</p>
<p>The <span class="key">red muscle</span> used for steady cruising lies deep near the backbone, not just under the skin as in most fish, which helps keep it warm. Warm muscle contracts and relaxes faster, giving more power, and warm stomachs digest large meals of seal and whale blubber more quickly. Warmth also lets the shark hunt in cold southern waters and dive into deep, cold layers.</p>`},
{h:'Sensing prey',figs:['senses'],html:`
<p>White sharks use a sequence of senses as they close on prey: smell and hearing at long range, the <span class="key">lateral line</span> (which detects water movement) and vision at middle range, and electroreception at the last moment. The <span class="key">ampullae of Lorenzini</span> are jelly-filled pores concentrated on the snout. They detect the weak electric fields produced by the muscles and nerves of living animals, as Kalmijn (1971) showed experimentally in sharks and rays. During the final strike, when the eyes are rolled back for protection, the ampullae guide the bite.</p>`},
{h:'Teeth and jaws',html:`
<p>White shark teeth are broad, triangular and <span class="key">serrated</span>, suited to sawing chunks from large prey such as seals. The upper jaw is only loosely attached to the skull, so it can be thrust forward when biting (<span class="key">jaw protrusion</span>). Teeth sit in rows on the jaw and are continuously replaced throughout life: as a functional tooth breaks or wears, the next tooth in the row moves forward like a conveyor belt.</p>`},
{h:'Breathing, buoyancy and migration',html:`
<p>White sharks are <span class="key">ram ventilators</span>: they must swim forward with the mouth slightly open to push water over the gills. Like other sharks they have no swim bladder. Instead, a huge oil-rich liver, up to about a quarter of body mass, provides lift, along with the upward thrust from the pectoral fins.</p>
<p>Satellite and acoustic tagging in Australia (Bruce, Stevens &amp; Malcolm 2006) found that white sharks travel thousands of kilometres along the coast, often swimming near the surface between seal colonies, and making regular seasonal movements. Juveniles use coastal nursery areas such as Port Stephens in New South Wales and the Corner Inlet area of Victoria.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>White sharks give birth to live young without a placenta (<span class="key">aplacental viviparity</span>). After the yolk is used up, the embryos feed in the uterus on a supply of unfertilised eggs released by the mother (<span class="key">oophagy</span>). Litters are small, about 2–10 pups, each born at about 1.2–1.5 m long. Females are thought to mature at around 4.5–5 m and to breed only every two to three years. This slow reproduction is why white shark populations recover slowly and why the species is protected in Australian waters.</p>`}
],
adaptations:[
{type:'Physiological',title:'Regional endothermy',text:'Muscles, stomach, brain and eyes are kept warmer than the sea.'},
{type:'Structural',title:'Retia mirabilia',text:'Countercurrent heat exchangers in the blood supply trap metabolic heat.'},
{type:'Structural',title:'Ampullae of Lorenzini',text:'Electroreceptors on the snout detect weak bioelectric fields of prey.'},
{type:'Structural',title:'Serrated replaceable teeth',text:'Saw-edged teeth replaced throughout life on a conveyor-belt system.'},
{type:'Structural',title:'Oil-rich liver',text:'Provides buoyancy in place of a swim bladder and stores energy.'},
{type:'Behavioural',title:'Long-distance migration',text:'Seasonal movements of thousands of kilometres between feeding and nursery areas.'},
{type:'Physiological',title:'Oophagous embryos',text:'Embryos eat unfertilised eggs in the uterus and are born large.'}
],
diagrams:[
{id:'rete',title:'Countercurrent heat exchange in the rete mirabile',cap:'Cold arterial blood coming from the gills runs beside warm venous blood leaving the muscle. Heat moves across along the whole length, so blood reaching the muscle is already warmed and little heat escapes at the gills. Temperatures are illustrative.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Countercurrent heat exchange diagram">
<defs><marker id="gwa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#7fb8ff"/></marker><marker id="gwo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<rect x="20" y="70" width="90" height="130" rx="12" class="blf"/><text x="65" y="140" class="b" text-anchor="middle">Gills</text>
<rect x="490" y="70" width="90" height="130" rx="12" class="ocf"/><text x="535" y="140" class="o" text-anchor="middle">Muscle</text>
<line x1="120" y1="110" x2="476" y2="110" stroke="#7fb8ff" stroke-width="4" marker-end="url(#gwa)"/>
<line x1="476" y1="160" x2="124" y2="160" stroke="var(--oc)" stroke-width="4" marker-end="url(#gwo)"/>
${[170,230,290,350,410].map(x=>`<line x1="${x}" y1="152" x2="${x}" y2="118" stroke="#ff6b7a" stroke-width="2" stroke-dasharray="3 3"/>`).join('')}
<text x="300" y="60" class="h" text-anchor="middle">Rete mirabile</text>
<text x="140" y="98" class="b">Artery 15 °C</text><text x="462" y="98" class="b" text-anchor="end">warms to 26 °C</text>
<text x="462" y="186" class="o" text-anchor="end">Vein 27 °C</text><text x="140" y="186" class="o">cools to 16 °C</text>
<text x="300" y="236" class="s" text-anchor="middle">Heat crosses from vein to artery along the whole bundle</text>
</svg>`},
{id:'senses',title:'Senses used at different distances',cap:'A simplified sequence of senses as a white shark approaches prey. Smell and hearing work at long range, the lateral line and vision at middle range, and the ampullae of Lorenzini only in the last metre or so. Distances are approximate.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Shark senses by distance">
<line class="ln" x1="40" y1="160" x2="560" y2="160"/>
<rect x="40" y="110" width="200" height="34" rx="8" class="blf"/><text x="140" y="132" class="b" text-anchor="middle">Smell, hearing</text>
<rect x="250" y="110" width="170" height="34" rx="8" class="acf"/><text x="335" y="132" class="a" text-anchor="middle">Lateral line, vision</text>
<rect x="430" y="110" width="130" height="34" rx="8" class="ocf"/><text x="495" y="132" class="o" text-anchor="middle">Electroreception</text>
<text x="40" y="186" class="s">hundreds of metres</text><text x="300" y="186" class="s">tens of metres</text><text x="560" y="186" class="s" text-anchor="end">under 1 m</text>
<text x="300" y="60" class="h" text-anchor="middle">Distance to prey decreases from left to right</text>
<text x="300" y="220" class="s" text-anchor="middle">Ampullae guide the final bite when the eyes are rolled back</text>
</svg>`}
],
terms:[
['Regional endothermy','Keeping particular body regions warmer than the environment using heat from metabolism, while the rest of the body stays near water temperature.'],
['Rete mirabile','A network of closely packed small arteries and veins that exchanges heat (or gases) between incoming and outgoing blood; plural retia mirabilia.'],
['Countercurrent heat exchange','Heat transfer between two fluids flowing in opposite directions side by side, which retains heat very efficiently.'],
['Red muscle','Slow-twitch, oxidative muscle rich in myoglobin and mitochondria, used for sustained swimming.'],
['Lateral line','A sensory system of canals along the head and body that detects water movement and pressure changes.'],
['Ampullae of Lorenzini','Jelly-filled electroreceptor organs in the skin of sharks and rays that detect weak electric fields.'],
['Serrated','Having a saw-like edge.'],
['Jaw protrusion','Forward movement of the upper jaw away from the skull during a bite.'],
['Ram ventilation','Breathing by swimming forward with the mouth open so water is forced over the gills.'],
['Aplacental viviparity','Giving birth to live young that are nourished in the uterus without a placenta.'],
['Oophagy','Feeding by embryos on unfertilised eggs produced by the mother.']
],
quiz:[
{q:'What structure allows white sharks to keep their muscles warm?',o:['Swim bladder','Rete mirabile','Lateral line','Spiracle'],a:1,e:'A countercurrent heat exchanger in the blood supply.'},
{q:'In countercurrent exchange, heat moves from:',o:['Artery to vein','Warm venous blood to cold arterial blood','Gills to water','Skin to muscle'],a:1,e:'Heat is passed back into incoming blood instead of being lost at the gills.'},
{q:'What do the ampullae of Lorenzini detect?',o:['Light','Sound','Weak electric fields','Smell'],a:2,e:'Bioelectric fields from prey muscles and nerves (Kalmijn 1971).'},
{q:'How do white shark embryos feed after their yolk is used?',o:['Through a placenta','By eating unfertilised eggs','On uterine milk only','They do not feed'],a:1,e:'Oophagy, a form of aplacental viviparity.'},
{q:'What gives a white shark buoyancy?',o:['A swim bladder','Gas in the gut','A large oil-rich liver','Hollow bones'],a:2,e:'Sharks lack a swim bladder; liver oil is less dense than seawater.'}
],
refs:[
'Goldman, K.J. (1997). Regulation of body temperature in the white shark, <i>Carcharodon carcharias</i>. <i>Journal of Comparative Physiology B</i> 167: 423–429.',
'Kalmijn, A.J. (1971). The electric sense of sharks and rays. <i>Journal of Experimental Biology</i> 55: 371–383.',
'Bruce, B.D., Stevens, J.D. &amp; Malcolm, H. (2006). Movements and swimming behaviour of white sharks (<i>Carcharodon carcharias</i>) in Australian waters. <i>Marine Biology</i> 150: 161–172.',
'Bernal, D., Dickson, K.A., Shadwick, R.E. &amp; Graham, J.B. (2001). Analysis of the evolutionary convergence for high performance swimming in lamnid sharks and tunas. <i>Comparative Biochemistry and Physiology A</i> 129: 695–726.',
'Department of Climate Change, Energy, the Environment and Water. <i>Carcharodon carcharias</i> in the Species Profile and Threats Database (SPRAT).'
]
});
