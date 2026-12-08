SPECIES.push({
id:'olive-sea-snake',name:'Olive sea snake',sci:'Aipysurus laevis',group:'Reptiles',family:'Elapidae',
iucn:'Least Concern',epbc:'Listed marine species',
tagline:'A reef-dwelling sea snake that breathes air, drinks rain and can sense light with its tail.',
summary:'The olive sea snake is a large, venomous sea snake of coral reefs in northern Australia, from the Great Barrier Reef to the Timor Sea. It spends its whole life at sea, surfacing to breathe air, and gives birth to live young in the water. It hunts fish and fish eggs in reef crevices. Remarkably, its tail tip contains light-sensitive cells that let it detect whether its tail is exposed.',
stats:[['Length','up to ~2 m'],['Birth','live young at sea'],['Dive time','often over an hour at rest'],['Diet','fish, fish eggs, prawns']],
range:[],
points:[[146.2,-17.5,'Great Barrier Reef'],[123,-12.3,'Ashmore Reef'],[113.7,-22.6,'Ningaloo']],
sections:[
{h:'Built for the sea',figs:['body'],html:`
<p>Sea snakes are fully marine. The tail is flattened sideways into a paddle, the body is compressed for swimming, and valves close the nostrils underwater. A single elongated lung extends most of the body length, storing air and helping with buoyancy. Olive sea snakes can also take up some oxygen across the skin, a form of <span class="key">cutaneous respiration</span>, which helps extend dives.</p>
<p>Sea snakes are <span class="key">viviparous</span>, so they never need to come ashore to lay eggs.</p>`},
{h:'A tail that sees light',figs:['tail'],html:`
<p>Divers noticed that olive sea snakes pulled their tails into crevices when lit. Zimmerman &amp; Heatwole (1990) showed experimentally that the tail responds to light even when the head is shaded. Crowe-Riddell et al. (2019) found that this <span class="key">cutaneous photoreception</span> depends on melanopsin, a light-sensitive protein in the skin. Hiding a visible tail tip while resting may reduce attacks from predators.</p>`},
{h:'Fresh water in a salty world',html:`
<p>Although they live in the sea, sea snakes become dehydrated if they drink only seawater. They drink fresh water from rain lenses that form on the sea surface during storms. Sublingual <span class="key">salt glands</span> under the tongue remove some excess salt.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Paddle tail',text:'A flattened tail drives swimming.'},
{type:'Structural',title:'Valved nostrils',text:'Seal out water during dives.'},
{type:'Physiological',title:'Cutaneous respiration',text:'Some oxygen uptake through the skin.'},
{type:'Physiological',title:'Tail photoreception',text:'Light-sensitive skin on the tail tip.'},
{type:'Physiological',title:'Live birth at sea',text:'No need to come ashore.'},
{type:'Behavioural',title:'Drinking rainwater',text:'Uses freshwater surface layers after rain.'}
],
diagrams:[
{id:'body',title:'Sea snake body plan',cap:'The paddle-shaped tail, laterally compressed body, valved nostrils and a long lung adapt sea snakes to marine life. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sea snake body plan">
<path class="ocf" d="M60,110 Q150,70 260,110 T460,110 L540,80 L560,140 L460,120 Q360,150 260,120 T60,120 Z"/>
<path class="bl" d="M110,112 L430,112" stroke-width="5" opacity=".6"/>
<circle cx="70" cy="110" r="4" fill="#000"/>
<path class="ln" d="M60,105 L40,60"/><text x="20" y="50" class="s">Valved nostrils</text>
<path class="ln" d="M270,112 L270,175"/><text x="270" y="192" class="b" text-anchor="middle">Long single lung</text>
<path class="ln" d="M540,90 L510,45"/><text x="510" y="36" class="o" text-anchor="middle">Paddle tail</text>
</svg>`},
{id:'tail',title:'Light sensing in the tail',cap:'When light falls on the tail tip, melanopsin in the skin triggers a signal and the snake withdraws its tail. After Zimmerman &amp; Heatwole (1990) and Crowe-Riddell et al. (2019). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Tail photoreception">
<defs><marker id="osa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="140" height="56" rx="10" class="lnf"/><text x="90" y="103" class="s" text-anchor="middle">Light on tail</text>
<rect x="225" y="70" width="150" height="56" rx="10" class="acf"/><text x="300" y="103" class="a" text-anchor="middle">Melanopsin in skin</text>
<rect x="440" y="70" width="140" height="56" rx="10" class="ocf"/><text x="510" y="103" class="o" text-anchor="middle">Tail withdrawn</text>
<path class="ac" d="M162,98 L221,98" marker-end="url(#osa)"/><path class="ac" d="M377,98 L436,98" marker-end="url(#osa)"/>
<text x="300" y="180" class="s" text-anchor="middle">Works even when the head is shaded</text>
</svg>`}
],
terms:[
['Cutaneous respiration','Gas exchange through the skin rather than only through lungs or gills.'],
['Cutaneous photoreception','Detection of light by sensory cells in the skin rather than the eyes.']
],
quiz:[
{q:'What did Zimmerman & Heatwole (1990) discover?',o:['Sea snakes are deaf','The tail can sense light','Sea snakes lay eggs','They breathe water'],a:1,e:'Cutaneous photoreception.'},
{q:'Which protein underlies tail light sensing?',o:['Haemoglobin','Melanopsin','Keratin','Collagen'],a:1,e:'Crowe-Riddell et al. (2019).'},
{q:'How do sea snakes get fresh water?',o:['From fish','From rain layers on the sea surface','They need none','From coral'],a:1,e:'They dehydrate on seawater alone.'}
],
refs:[
'Zimmerman, K. &amp; Heatwole, H. (1990). Cutaneous photoreception: a new sensory mechanism for reptiles. <i>Copeia</i> 1990: 860–862.',
'Crowe-Riddell, J.M., Simões, B.F., Partridge, J.C. et al. (2019). Phototactic tails: evolution and molecular basis of a novel sensory trait in sea snakes. <i>Molecular Ecology</i> 28: 2013–2028.',
'Heatwole, H. (1999). <i>Sea Snakes</i>, 2nd edn. UNSW Press, Sydney.'
]
});
