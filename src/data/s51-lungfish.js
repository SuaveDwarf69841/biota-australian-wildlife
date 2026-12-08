SPECIES.push({
id:'lungfish',name:'Australian lungfish',sci:'Neoceratodus forsteri',group:'Fish',family:'Ceratodontidae',
iucn:'Endangered',epbc:'Vulnerable',
tagline:'A heavy-scaled river fish with gills and a lung that gulps air at the surface, found naturally in just a few Queensland rivers.',
summary:'The Australian lungfish lives in slow-flowing rivers of south-east Queensland, naturally in the Burnett and Mary rivers. It can breathe both with gills and with a single lung, has large overlapping scales and paddle-like fins, and may live for many decades. Its breeding depends on shallow, plant-filled riverbanks, which dams and weirs have reduced.',
stats:[['Length','up to ~1.5 m'],['Mass','up to ~40 kg'],['Lifespan','many decades'],['Native rivers','Burnett, Mary']],
range:[[[151.6,-24.6],[152.5,-24.9],[153.1,-25.9],[152.9,-26.6],[152.4,-26.5],[151.8,-26.2],[151,-25.6],[150.8,-25]]],
sections:[
{h:'Two ways to breathe',figs:['breathe'],html:`
<p>The Australian lungfish has functional gills and a single, elongated <span class="key">air-breathing lung</span> lying above the gut. The lung is a sac with a richly vascularised, folded inner wall, connected to the throat. The fish rises to the surface, opens its mouth, and gulps air, which is pushed into the lung by the floor of the mouth (<span class="key">buccal pumping</span>).</p>
<p>Unlike African and South American lungfishes, the Australian lungfish cannot survive out of water or by burrowing in mud; it is a <span class="key">facultative air breather</span>, mainly relying on its gills. Grigg (1965) studied lungfish in the Burnett and Mary rivers and found that air breathing was associated with activity, especially at night, rather than only with stagnant, oxygen-poor water. In the laboratory, fish allowed to surface used more oxygen than fish restricted to gills alone, so the lung supplements gill uptake when demand is high.</p>`},
{h:'Built for the river bottom',html:`
<p>Lungfish move slowly along the bottom using their fleshy, paddle-shaped pectoral and pelvic fins, and they can "walk" with them. They feed on plants, snails, shrimps, worms and other small animals. Instead of separate teeth they have broad <span class="key">tooth plates</span> with ridges that crush shells and plant material. A sensitive <span class="key">lateral line</span> and electroreceptors help them find prey in murky water at night.</p>`},
{h:'Breeding in weedy shallows',html:`
<p>Lungfish spawn in spring, scattering eggs among dense aquatic plants in shallow water. The eggs and young need well-oxygenated, stable, plant-rich habitat. Dams and weirs flood or change these shallows, and water level changes can strand eggs, so breeding success has declined in impounded reaches. Because adults are very long-lived, populations can look stable for decades while recruitment of young fish is poor.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Single vascularised lung',text:'Allows air breathing alongside the gills.'},
{type:'Physiological',title:'Facultative air breathing',text:'Gulps air when activity raises oxygen demand.'},
{type:'Structural',title:'Paddle-like fins',text:'Used to move slowly along the river bottom.'},
{type:'Structural',title:'Crushing tooth plates',text:'Grind snails, shrimps and plant material.'},
{type:'Structural',title:'Large, heavy scales',text:'Protect the body.'},
{type:'Physiological',title:'Long lifespan',text:'Adults may breed over many decades.'}
],
diagrams:[
{id:'breathe',title:'Gills and lung',cap:'Water passes over the gills for gas exchange; at the surface the fish gulps air, which buccal pumping pushes into the single lung above the gut. Schematic side view.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Lungfish gills and lung">
<path d="M40,120 Q120,60 300,70 Q480,80 560,120 Q480,165 300,170 Q120,175 40,120 Z" class="lnf"/>
<path d="M150,95 Q320,70 470,100 Q320,115 150,108 Z" class="acf"/>
${[95,105,115].map(x=>`<path d="M${x},100 q6,20 0,40" stroke="#7fb8ff" stroke-width="3" fill="none"/>`).join('')}
<line class="dim" x1="40" y1="30" x2="560" y2="30"/><path class="ac" d="M60,30 L60,110" stroke-dasharray="4 4"/>
<text x="310" y="58" class="a" text-anchor="middle">Single lung</text><text x="100" y="196" class="b" text-anchor="middle">Gills</text>
<text x="70" y="24" class="s">Surface: gulp air</text>
</svg>`}
],
terms:[
['Air-breathing lung','A gas-filled organ connected to the throat that allows a fish to absorb oxygen from air.'],
['Buccal pumping','Using movements of the mouth floor to push air or water into the lungs or over the gills.'],
['Facultative air breather','An animal that can breathe air but does not depend on it to survive.'],
['Tooth plates','Broad, fused dental plates used for crushing food.'],
['Lateral line','A sensory system of canals along the head and body that detects water movement and pressure changes.']
],
quiz:[
{q:'How does the Australian lungfish breathe?',o:['Lungs only','Gills and a single lung','Through its skin only','Gills only'],a:1,e:'It is a facultative air breather.'},
{q:'What did Grigg (1965) link air breathing to?',o:['Only stagnant water','Activity, especially at night','Feeding on land','Cold water'],a:1,e:'The lung supplements the gills when demand is high.'},
{q:'Why have dams harmed lungfish breeding?',o:['They make water too warm','They change the shallow, weedy spawning habitat','They add oxygen','They block air'],a:1,e:'Eggs need stable, plant-rich shallows.'},
{q:'What are tooth plates used for?',o:['Filter feeding','Crushing shells and plants','Display','Breathing'],a:1,e:'They replace separate teeth.'}
],
refs:[
'Grigg, G.C. (1965). Studies on the Queensland lungfish, <i>Neoceratodus forsteri</i> (Krefft). 3. Aerial respiration in relation to habits. <i>Australian Journal of Zoology</i> 13: 413–422.',
'Department of Climate Change, Energy, the Environment and Water. <i>Neoceratodus forsteri</i> in the Species Profile and Threats Database (SPRAT).',
'Bray, D.J. Australian Lungfish, <i>Neoceratodus forsteri</i>. In <i>Fishes of Australia</i>, Museums Victoria.'
]
});
