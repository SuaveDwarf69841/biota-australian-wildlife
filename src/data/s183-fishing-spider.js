SPECIES.push({
id:'fishing-spider',name:'Australian fishing spider',sci:'Dolomedes facetus',group:'Spiders',family:'Pisauridae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A spider that runs on water, feels ripples with its feet and can catch small fish.',
summary:'The Australian fishing spider lives along the edges of ponds, creeks and garden water features in eastern Australia. It rests with its front legs on the water surface, sensing the ripples made by struggling insects, tadpoles and even small fish. Water-repellent hairs let it run across the surface and dive underwater wrapped in a film of air. Nyffeler and Pusey (2014) gathered records of fish-eating spiders from every continent except Antarctica and found that Dolomedes species, including Australian ones, are among the most frequent fish hunters.',
stats:[['Body length','up to about 2 cm'],['Leg span','up to about 6 cm'],['Habitat','Pond and creek edges'],['Prey','Insects, tadpoles, small fish']],
range:[],
points:[[145.7,-17.0,'Cairns region'],[153.0,-27.5,'Brisbane'],[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne']],
sections:[
{h:'Listening to the water',figs:['ripple'],html:`
<p>A fishing spider waits at the water's edge with its hind legs on a leaf or rock and its front legs resting lightly on the surface. Prey struggling on or under the water sends out ripples. Sensory hairs and slit organs on the legs pick up these surface waves, much like <span class="key">substrate-borne vibration</span> on land, and tell the spider which direction to run.</p>`},
{h:'Walking on water',figs:['hairs'],html:`
<p>The spider's body and legs are covered in dense, water-repellent hairs. Because of <span class="key">surface tension</span>, the water bends under its feet rather than breaking, so the spider can stand and run on the surface. When it dives to escape danger or chase prey, air trapped among the hairs forms a silvery film that keeps it dry and gives it a little oxygen while submerged.</p>`},
{h:'A fish-eating spider',html:`
<p>Nyffeler and Pusey (2014) collected reports of spiders catching fish from around the world and found that semi-aquatic spiders like <i>Dolomedes</i> account for most of them. The spider grabs a fish near the surface, injects venom with its fangs, then drags it to land to feed, often on a fish larger than itself. Females carry their round egg sac in their fangs and later build a silk nursery web for the young.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Water-repellent hairs',text:'Let it stand on water.'},
{type:'Structural',title:'Sensory leg hairs',text:'Detect surface ripples.'},
{type:'Behavioural',title:'Sit-and-wait fishing',text:'Legs rest on the surface.'},
{type:'Behavioural',title:'Diving escape',text:'Hides underwater in an air film.'},
{type:'Physiological',title:'Fast-acting venom',text:'Subdues fish quickly.'},
{type:'Behavioural',title:'Nursery web',text:'Silk tent guards spiderlings.'}
],
diagrams:[
{id:'ripple',title:'Hunting by ripples',cap:'Ripples from struggling prey reach the spider\'s legs on the surface; it turns and runs toward the source. Schematic, after Foelix (2011).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Fishing spider sensing ripples">
<defs><marker id="fsp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<line x1="20" y1="120" x2="580" y2="120" class="ln"/>
<ellipse cx="140" cy="105" rx="40" ry="16" class="blf"/>
<circle cx="440" cy="120" r="10" class="ocf"/>
<path class="ac" d="M410,120 Q400,105 390,120 M380,120 Q365,98 350,120 M340,120 Q320,92 300,120"/>
<path class="ac" d="M260,150 L190,150" marker-end="url(#fsp)"/>
<text x="140" y="80" class="b" text-anchor="middle">Spider</text>
<text x="440" y="155" class="o" text-anchor="middle">Prey</text>
<text x="350" y="85" class="a" text-anchor="middle">Ripples</text>
<text x="225" y="175" class="s" text-anchor="middle">Signal reaches legs</text>
</svg>`},
{id:'hairs',title:'Standing on the surface',cap:'Water-repellent hairs push down on the water without breaking the surface film; underwater they trap a layer of air. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Water-repellent hairs on water">
<path class="ln" d="M20,110 L200,110 Q300,140 400,110 L580,110"/>
<rect x="200" y="50" width="200" height="40" rx="18" class="blf"/>
<path class="ln" d="M230,90 L235,120 M260,90 L265,128 M290,90 L295,132 M320,90 L320,133 M350,90 L345,128 M380,90 L375,120"/>
<text x="300" y="40" class="b" text-anchor="middle">Leg with dense hairs</text>
<text x="300" y="165" class="a" text-anchor="middle">Surface film bends, does not break</text>
</svg>`}
],
terms:[
['Surface tension','The elastic-like force at the surface of water that lets light, water-repellent objects stand on it without sinking.']
],
quiz:[
{q:'How does a fishing spider detect prey on water?',o:['By smell only','By sensing ripples with its legs','By echolocation','By sight only'],a:1,e:'Surface waves reach its legs.'},
{q:'What lets it stand on water?',o:['Webbed feet','Water-repellent hairs and surface tension','Air bladders','Floating silk'],a:1,e:'The surface bends but does not break.'},
{q:'What did Nyffeler and Pusey (2014) find?',o:['Spiders never eat fish','Fish-eating spiders occur on every continent except Antarctica','Only tropical spiders swim','Fishing spiders eat plants'],a:1,e:'A global pattern.'}
],
refs:[
'Nyffeler, M. &amp; Pusey, B.J. (2014). Fish predation by semi-aquatic spiders: a global pattern. <i>PLoS ONE</i> 9: e99459.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press, New York.'
]
});
