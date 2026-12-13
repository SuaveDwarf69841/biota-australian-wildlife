SPECIES.push({
id:'ant-mimic-spider',name:'Ant-mimicking jumping spider',sci:'Myrmarachne spp.',group:'Spiders',family:'Salticidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A jumping spider disguised as an ant, right down to waving its front legs like antennae.',
summary:'Myrmarachne jumping spiders of tropical Queensland look astonishingly like ants. Their bodies are narrowed into a fake waist and head, and they move in the jerky, zig-zag way that ants do. Many birds, wasps and spiders avoid ants, which bite, sting or taste bad, so looking like one is good protection. Ceccarelli (2008) filmed several North Queensland species and found that they also copy ant behaviour, holding up their front legs and waving them like antennae as they walk.',
stats:[['Body length','about 5–8 mm'],['Disguise','Looks and moves like an ant'],['Legs held up','Front pair, like antennae'],['Range','Tropical Queensland']],
range:[],
points:[[145.8,-16.9,'Cairns'],[146.8,-19.3,'Townsville'],[153.0,-27.5,'Brisbane']],
sections:[
{h:'Dressed as an ant',figs:['body'],html:`
<p>An ant has three body parts, six legs and two antennae, while a spider has two body parts and eight legs. <i>Myrmarachne</i> closes the gap by having a pinched-in waist on both body parts, so it appears to have three segments. This is <span class="key">Batesian mimicry</span>: a harmless or tasty animal copies a dangerous or distasteful one, so predators that have learned to avoid ants also leave the spider alone.</p>`},
{h:'Acting the part',figs:['walk'],html:`
<p>Looks are not enough on their own. Ceccarelli (2008) recorded Queensland <i>Myrmarachne</i> raising their first pair of legs and waving them up and down like ant antennae. They also walked in the stop-start, zig-zag pattern of foraging ants, rather than the smooth movement of most jumping spiders, and often lived close to the ants they resembled.</p>`},
{h:'Still a jumping spider',html:`
<p>Underneath the disguise, <i>Myrmarachne</i> has the large forward-facing <span class="key">principal eyes</span> of a jumping spider, giving it sharp vision for spotting prey and predators. Males have long, forward-pointing jaws used in contests with rival males.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Narrow waist',text:'Mimics an ant\'s body.'},
{type:'Behavioural',title:'Antenna waving',text:'Front legs held up.'},
{type:'Behavioural',title:'Ant-like walk',text:'Stop-start zig-zag gait.'},
{type:'Structural',title:'Principal eyes',text:'Sharp jumping-spider vision.'},
{type:'Behavioural',title:'Lives near ants',text:'Blends into the crowd.'},
{type:'Structural',title:'Long male jaws',text:'Used in rival contests.'}
],
diagrams:[
{id:'body',title:'Spider versus ant body plan',cap:'Constrictions in the spider\'s body create the look of an ant\'s three segments, and raised front legs stand in for antennae. Schematic, after Ceccarelli (2008).',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Ant mimic body plan">
<ellipse cx="160" cy="90" rx="30" ry="22" class="blf"/><ellipse cx="215" cy="90" rx="20" ry="16" class="blf"/><ellipse cx="275" cy="90" rx="38" ry="26" class="blf"/>
<ellipse cx="350" cy="90" rx="30" ry="22" class="acf"/><ellipse cx="405" cy="90" rx="20" ry="16" class="acf"/><ellipse cx="465" cy="90" rx="38" ry="26" class="acf"/>
<path class="ln" d="M135,80 L110,45 M375,80 L350,45"/>
<text x="210" y="150" class="b" text-anchor="middle">Ant</text>
<text x="405" y="150" class="a" text-anchor="middle">Myrmarachne</text>
<text x="300" y="30" class="s" text-anchor="middle">Antennae or raised front legs</text>
</svg>`},
{id:'walk',title:'Moving like an ant',cap:'Mimics combine body shape, leg waving and an ant-like walk. Conceptual, after Ceccarelli (2008).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Elements of ant mimicry">
<rect x="20" y="40" width="170" height="80" rx="14" class="blf"/><text x="105" y="75" class="b" text-anchor="middle">Ant-shaped</text><text x="105" y="97" class="b" text-anchor="middle">body</text>
<rect x="215" y="40" width="170" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Front legs</text><text x="300" y="97" class="o" text-anchor="middle">wave like antennae</text>
<rect x="410" y="40" width="170" height="80" rx="14" class="acf"/><text x="495" y="75" class="a" text-anchor="middle">Zig-zag,</text><text x="495" y="97" class="a" text-anchor="middle">stop-start walk</text>
</svg>`}
],
terms:[
['Batesian mimicry','Protective resemblance in which a harmless species looks like a harmful or distasteful one, so predators avoid it.']
],
quiz:[
{q:'What does Myrmarachne mimic?',o:['Wasps','Ants','Bird droppings','Leaves'],a:1,e:'Ceccarelli (2008).'},
{q:'What do its raised front legs imitate?',o:['Wings','Antennae','A sting','Mandibles'],a:1,e:'They wave like ant antennae.'},
{q:'Why does looking like an ant help?',o:['Ants are easy to catch','Many predators avoid ants','It helps it fly','It makes silk stronger'],a:1,e:'Batesian mimicry.'}
],
refs:[
'Ceccarelli, F.S. (2008). Behavioral mimicry in <i>Myrmarachne</i> species (Araneae, Salticidae) from North Queensland, Australia. <i>Journal of Arachnology</i> 36: 344–351.'
]
});
