SPECIES.push({
id:'sturts-desert-pea',name:'Sturt\'s desert pea',sci:'Swainsona formosa',group:'Plants',family:'Fabaceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Blood-red desert flowers with a glossy black boss, built to be pollinated by birds.',
summary:'Sturt\'s desert pea is a sprawling legume of arid inland Australia and the floral emblem of South Australia. After rain it spreads grey, hairy stems across red sand and raises clusters of large red flowers, usually with a shiny black centre called a boss. The flowers are adapted for bird pollination. Jusaitis (1994) showed that pollen will not germinate until a waxy cuticle on the stigma is broken, a step normally done by visiting birds.',
stats:[['Habit','Prostrate annual or short-lived perennial'],['Flower','Red, often with black boss'],['Pollinators','Nectar-feeding birds'],['Flower life','7 stages over about 17 days']],
range:[],
points:[[118.5,-22.0,'Pilbara'],[133.9,-23.7,'Central Australia'],[138.6,-31.5,'Flinders Ranges'],[141.5,-31.9,'Broken Hill']],
sections:[
{h:'Flowers built for birds',figs:['flower'],html:`
<p>Bird-pollinated flowers tend to be red, large, sturdy and rich in nectar, with little scent. Sturt's desert pea fits this pattern. Honeyeaters and other birds probe for nectar and brush against the flower's reproductive parts, carrying pollen between plants. Insects, which see red poorly, are less attracted.</p>`},
{h:'A lock on the stigma',figs:['cuticle'],html:`
<p>Jusaitis (1994) studied flower development and found seven floral stages over about 17 days. The stigma is covered by a cuticle that must be ruptured before pollen can germinate. In the wild, birds do this as they feed. Although the plant is self-compatible, this <span class="key">stigmatic cuticle</span> stops a flower from pollinating itself before a visitor arrives, favouring cross-pollination.</p>`},
{h:'Waiting for rain',html:`
<p>Seeds have hard coats that resist water, a form of <span class="key">physical dormancy</span>. Seeds can stay viable in the soil until rain and abrasion or heat crack the coat. Seedlings then grow fast, spreading stems across the ground and flowering while soil moisture lasts. Grey hairs on the leaves reduce water loss and reflect sunlight.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Red flowers',text:'Large, sturdy, bird-attracting.'},
{type:'Physiological',title:'Stigmatic cuticle',text:'Pollen germinates only after rupture.'},
{type:'Structural',title:'Hard seed coat',text:'Seeds wait in soil for rain.'},
{type:'Structural',title:'Hairy grey leaves',text:'Reduce water loss.'},
{type:'Physiological',title:'Rapid growth',text:'Flowers while moisture lasts.'},
{type:'Structural',title:'Prostrate stems',text:'Spread low across sand.'}
],
diagrams:[
{id:'flower',title:'A bird-pollinated flower',cap:'Large red petals and a glossy boss advertise nectar to birds. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sturt's desert pea flower">
<path class="ocf" d="M300,40 Q370,60 360,120 Q330,110 300,110 Q270,110 240,120 Q230,60 300,40 Z"/>
<circle cx="300" cy="125" r="18" class="blf"/>
<path class="ocf" d="M285,140 Q270,200 300,205 Q330,200 315,140 Z"/>
<text x="390" y="70" class="o">Red standard petal</text>
<text x="330" y="128" class="b">Black boss</text>
<text x="330" y="190" class="o">Keel holds stigma</text>
<text x="40" y="120" class="a">Birds probe for nectar</text>
</svg>`},
{id:'cuticle',title:'Breaking the stigma seal',cap:'A cuticle on the stigma blocks pollen until a bird ruptures it. After Jusaitis (1994). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Stigmatic cuticle sequence">
<defs><marker id="sdp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Cuticle intact</text><text x="100" y="102" class="s" text-anchor="middle">pollen blocked</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Bird visits</text><text x="300" y="102" class="s" text-anchor="middle">cuticle ruptured</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Pollen grows</text><text x="500" y="102" class="s" text-anchor="middle">fertilisation</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#sdp)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#sdp)"/>
</svg>`}
],
terms:[
['Stigmatic cuticle','A waxy layer over the stigma that must be broken before pollen can germinate.'],
['Physical dormancy','Seed dormancy caused by a hard, water-proof seed coat that must be cracked before germination.']
],
quiz:[
{q:'What must happen before pollen can germinate on the stigma?',o:['The flower must close','The stigmatic cuticle must be ruptured','Frost must occur','Leaves must drop'],a:1,e:'Jusaitis (1994).'},
{q:'Which animals mainly pollinate Sturt\'s desert pea?',o:['Bats','Nectar-feeding birds','Moths','Ants'],a:1,e:'Red, sturdy, nectar-rich flowers.'},
{q:'How do the seeds survive dry years?',o:['They germinate immediately','Hard seed coats keep them dormant','They float to the coast','They are eaten and regrown'],a:1,e:'Physical dormancy.'}
],
refs:[
'Jusaitis, M. (1994). Floral development and breeding system of <i>Swainsona formosa</i> (Leguminosae). <i>HortScience</i> 29: 117–119.',
]
});
