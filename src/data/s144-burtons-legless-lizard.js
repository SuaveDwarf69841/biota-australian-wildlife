SPECIES.push({
id:'burtons-legless-lizard',name:'Burton\'s legless lizard',sci:'Lialis burtonis',group:'Reptiles',family:'Pygopodidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A snake-like lizard with a pointed snout that swallows other lizards almost as big as itself.',
summary:'Burton\'s legless lizard is found across almost all of mainland Australia. It looks like a snake but is a legless lizard, related to geckos. It has a long, wedge-shaped snout, tiny flaps where hind legs would be, and ear openings that snakes lack. It specialises in eating skinks. Patchell and Shine (1986) showed that its flexible, hinged skull lets it grip hard-bodied skinks and swallow surprisingly large prey.',
stats:[['Length','up to ~60 cm'],['Diet','Mostly skinks'],['Limbs','Tiny hind-limb flaps'],['Range','Most of mainland Australia']],
range:[],
points:[[120.0,-26.0,'WA interior'],[133.9,-23.7,'Central Australia'],[131.0,-13.0,'Top End'],[147.0,-27.0,'Inland Qld'],[145.5,-34.5,'Riverina, NSW']],
sections:[
{h:'Not a snake',figs:['vs'],html:`
<p>Legless lizards are easy to mistake for snakes. Key differences: Burton's legless lizard has external ear openings, a broad, fleshy tongue, small flap-like remnants of hind limbs near the vent, and a tail that can break off and regrow. Snakes have none of these. Pygopodids are closely related to geckos, and like geckos they can make squeaking sounds.</p>`},
{h:'A skull built for skinks',figs:['skull'],html:`
<p>Skinks have smooth, hard scales and are slippery to hold. Patchell and Shine (1986) found that Lialis grabs a skink around the chest with a fast strike and holds it until it stops struggling. Its skull has hinge points in the snout and jaws, a form of <span class="key">cranial kinesis</span>, so the jaws can bend around the prey and close tightly. This lets it swallow skinks that are wide relative to its own head.</p>`},
{h:'Sit and wait',html:`
<p>Lialis is an <span class="key">ambush predation</span> specialist. It lies still among grass and leaf litter, often active at dawn and dusk, and strikes when a skink moves within reach. Its colour varies widely between individuals, from plain grey or brown to striped forms, helping it blend into many habitats across the continent.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Hinged skull',text:'Grips and swallows large skinks.'},
{type:'Structural',title:'Wedge snout',text:'Long, pointed head.'},
{type:'Behavioural',title:'Ambush hunting',text:'Waits for prey to come close.'},
{type:'Behavioural',title:'Strike and hold',text:'Holds skinks until still.'},
{type:'Structural',title:'Variable colour',text:'Blends into many habitats.'},
{type:'Structural',title:'Breakable tail',text:'Can drop and regrow its tail.'}
],
diagrams:[
{id:'vs',title:'Legless lizard versus snake',cap:'Features that separate a pygopodid lizard from a snake. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Legless lizard versus snake">
<rect x="30" y="20" width="250" height="160" rx="14" class="acf"/>
<text x="155" y="50" class="a" text-anchor="middle">Legless lizard</text>
<text x="155" y="80" class="s" text-anchor="middle">ear openings</text>
<text x="155" y="104" class="s" text-anchor="middle">broad, fleshy tongue</text>
<text x="155" y="128" class="s" text-anchor="middle">hind-limb flaps</text>
<text x="155" y="152" class="s" text-anchor="middle">tail can drop</text>
<rect x="320" y="20" width="250" height="160" rx="14" class="ocf"/>
<text x="445" y="50" class="o" text-anchor="middle">Snake</text>
<text x="445" y="80" class="s" text-anchor="middle">no ear openings</text>
<text x="445" y="104" class="s" text-anchor="middle">forked tongue</text>
<text x="445" y="128" class="s" text-anchor="middle">no limb flaps</text>
<text x="445" y="152" class="s" text-anchor="middle">tail does not drop</text>
</svg>`},
{id:'skull',title:'Hinges in the skull',cap:'Hinge points in the snout and jaws let the head bend around a skink and grip it firmly. After Patchell &amp; Shine (1986). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Kinetic skull">
<path class="ocf" d="M80,90 L300,60 L520,85 L300,110 Z"/>
<circle cx="300" cy="60" r="7" class="blf"/><circle cx="410" cy="72" r="7" class="blf"/>
<text x="300" y="40" class="b" text-anchor="middle">Snout hinge</text>
<text x="410" y="140" class="b" text-anchor="middle">Jaw joint</text>
<path class="ln" d="M410,80 L410,125"/>
<text x="100" y="140" class="a">Head bends around prey</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Which feature shows Lialis is a lizard, not a snake?',o:['No eyes','External ear openings','Fangs','A rattle'],a:1,e:'Snakes lack ear openings.'},
{q:'What does Burton\'s legless lizard mainly eat?',o:['Seeds','Skinks','Fish','Nectar'],a:1,e:'A skink specialist.'},
{q:'How does its skull help it feed?',o:['It is rigid and heavy','Hinges let it bend around prey','It has no jaws','It crushes shells'],a:1,e:'Patchell &amp; Shine (1986).'}
],
refs:[
'Patchell, F.C. &amp; Shine, R. (1986). Feeding mechanisms in pygopodid lizards: how can <i>Lialis</i> swallow such large prey? <i>Journal of Herpetology</i> 20: 59–64.',
'Wilson, S. &amp; Swan, G. (2017). <i>A Complete Guide to Reptiles of Australia</i>, 5th edn. Reed New Holland, Sydney.'
]
});
