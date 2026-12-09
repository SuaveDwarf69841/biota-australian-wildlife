SPECIES.push({
id:'magnetic-termite',name:'Magnetic termite',sci:'Amitermes meridionalis',group:'Insects',family:'Termitidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Termites that build tall, flat mounds lined up north to south like giant compass needles.',
summary:'Near Darwin, fields of thin, tombstone-shaped termite mounds all point the same way, north to south. They are built by magnetic termites, which live on seasonally flooded plains where they cannot retreat deep underground. Grigg (1973) measured how the shape and direction of the mounds affect their temperature. The broad faces catch the gentle morning and late afternoon sun, while only the narrow edge faces the fierce midday sun, keeping the mound from overheating.',
stats:[['Mound height','often 2–3 m or more'],['Mound shape','Thin wedge, aligned N–S'],['Habitat','Seasonally flooded plains'],['Diet','Grass and plant litter']],
range:[],
points:[[131.2,-13.3,'Darwin region, NT']],
sections:[
{h:'Built like a compass',figs:['sun'],html:`
<p>Grigg (1973) found that the broad east and west faces of a mound warm quickly in the morning and again in the afternoon, while at midday the sun shines on the thin top edge. This evens out the mound's temperature through the day. Mounds facing other directions, or round mounds, would heat more at midday. The termites stay comfortable by moving to the warmer or cooler side of the mound as the day goes on.</p>`},
{h:'Why not dig down?',figs:['flood'],html:`
<p>Many termites escape heat by moving deep into the soil. Magnetic termites live on plains that flood in the wet season, so the ground below is waterlogged for months. Living above ground in the mound solves this, but the mound must then manage its own temperature. Its shape and direction are a building answer to that problem, a classic example of termites acting as <span class="key">ecosystem engineers</span> that change their environment.</p>`},
{h:'Food stores',html:`
<p>Magnetic termites eat grass and plant litter. They collect it in the dry season and store it inside the mound, so the colony has food during the wet season when foraging across flooded ground is difficult.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'North–south mounds',text:'Avoid midday overheating.'},
{type:'Structural',title:'Thin wedge shape',text:'Broad faces warm morning and afternoon.'},
{type:'Behavioural',title:'Moving within mound',text:'Workers shift to comfortable zones.'},
{type:'Behavioural',title:'Living above ground',text:'Avoids waterlogged soil.'},
{type:'Behavioural',title:'Food storage',text:'Stores grass for the wet season.'},
{type:'Behavioural',title:'Colony building',text:'Workers build and repair mounds.'}
],
diagrams:[
{id:'sun',title:'Sun on a magnetic mound',cap:'Morning and afternoon sun hit the broad faces; midday sun hits only the narrow edge. After Grigg (1973). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sun angles on a magnetic termite mound">
<path class="ocf" d="M280,200 L290,60 L310,40 L320,200 Z"/>
<text x="300" y="215" class="o" text-anchor="middle">Mound (edge-on, N–S)</text>
<circle cx="80" cy="120" r="18" class="acf"/><text x="80" y="160" class="a" text-anchor="middle">Morning</text>
<circle cx="300" cy="18" r="14" class="acf"/><text x="340" y="22" class="a">Midday: thin edge only</text>
<circle cx="520" cy="120" r="18" class="acf"/><text x="520" y="160" class="a" text-anchor="middle">Afternoon</text>
<path class="ac" d="M100,122 L270,130"/><path class="ac" d="M500,122 L330,130"/>
<text x="185" y="110" class="s" text-anchor="middle">broad face</text><text x="415" y="110" class="s" text-anchor="middle">broad face</text>
</svg>`},
{id:'flood',title:'Why build up, not down',cap:'In the wet season the soil floods, so the colony lives above ground in the mound. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Flooded plains and mound living">
<rect x="30" y="30" width="250" height="120" rx="14" class="blf"/>
<text x="155" y="65" class="b" text-anchor="middle">Wet season</text>
<text x="155" y="100" class="s" text-anchor="middle">soil waterlogged</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="445" y="65" class="o" text-anchor="middle">Mound living</text>
<text x="445" y="100" class="s" text-anchor="middle">colony stays above water</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Which way do magnetic termite mounds point?',o:['East–west','North–south','Randomly','Towards water'],a:1,e:'Like compass needles.'},
{q:'Why does the alignment help?',o:['It catches more midday sun','Only the thin edge faces the midday sun','It blocks wind','It attracts mates'],a:1,e:'Grigg (1973).'},
{q:'Why can\'t these termites simply live deep underground?',o:['The soil is too hard','The plains flood in the wet season','It is too cold','Predators dig there'],a:1,e:'Waterlogged soil.'}
],
refs:[
'Grigg, G.C. (1973). Some consequences of the shape and orientation of "magnetic" termite mounds. <i>Australian Journal of Zoology</i> 21: 231–237.'
]
});
