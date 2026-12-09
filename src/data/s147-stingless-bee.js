SPECIES.push({
id:'stingless-bee',name:'Sugarbag bee',sci:'Tetragonula carbonaria',group:'Insects',family:'Apidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A tiny native bee with no sting that builds its brood in a perfect spiral staircase.',
summary:'Sugarbag bees are small, black, stingless bees of eastern Australia. They live in permanent colonies of thousands of workers inside tree hollows, with a single queen. Instead of stinging, they defend the nest by swarming and biting. They build their brood comb as a spiral and store honey and pollen in pots made of cerumen, a mix of wax and plant resin. Heard (1999) reviewed how stingless bees like Tetragonula pollinate crops such as macadamias.',
stats:[['Worker length','about 4 mm'],['Colony','Thousands of workers, one queen'],['Sting','None that works'],['Nest','Tree hollows']],
range:[],
points:[[152.9,-27.5,'SE Queensland'],[151.0,-33.5,'NSW coast']],
sections:[
{h:'A spiral nursery',figs:['nest'],html:`
<p>Inside the nest, workers build horizontal layers of brood cells that grow outward in a spiral, like a winding staircase. Each cell holds one egg and a supply of food, and is sealed once the egg is laid. Around the brood, workers build clusters of large pots of <span class="key">cerumen</span> filled with honey and pollen. The whole nest is wrapped in protective layers of resin and wax.</p>`},
{h:'Defending without a sting',html:`
<p>Sugarbag bees are <span class="key">eusocial</span>: workers cooperate to raise the queen's young. Their stingers are too small to use. Instead, guard bees stand at the entrance, and attackers are mobbed and bitten. Sticky resin smeared around the entrance helps trap ants and other intruders.</p>`},
{h:'Native crop pollinators',figs:['pollinate'],html:`
<p>Because colonies are permanent and can live in wooden boxes, sugarbag bees can be moved into orchards. Heard (1999) reviewed evidence that stingless bees pollinate crops including macadamia. They forage close to home, so they mostly work flowers within a few hundred metres of the nest. Colonies are sensitive to cold, so they are most active in warm weather.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Spiral brood comb',text:'Brood cells built in a spiral.'},
{type:'Structural',title:'Cerumen pots',text:'Wax and resin food stores.'},
{type:'Behavioural',title:'Biting defence',text:'Mobs and bites intruders.'},
{type:'Behavioural',title:'Resin traps',text:'Sticky resin at the entrance.'},
{type:'Behavioural',title:'Eusocial colony',text:'Workers raise the queen\'s young.'},
{type:'Behavioural',title:'Local foraging',text:'Works flowers near the nest.'}
],
diagrams:[
{id:'nest',title:'Inside a sugarbag nest',cap:'Spiral brood comb in the centre, surrounded by cerumen pots of honey and pollen, all wrapped in resin layers. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Stingless bee nest">
<rect x="150" y="20" width="300" height="180" rx="30" class="ocf"/>
<path class="ac" d="M300,110 m-8,0 a8,8 0 1,1 16,0 a16,16 0 1,1 -32,0 a24,24 0 1,1 48,0 a32,32 0 1,1 -64,0" fill="none"/>
<circle cx="200" cy="60" r="16" class="blf"/><circle cx="400" cy="60" r="16" class="blf"/><circle cx="200" cy="160" r="16" class="blf"/><circle cx="400" cy="160" r="16" class="blf"/>
<text x="300" y="185" class="a" text-anchor="middle">Spiral brood comb</text>
<text x="465" y="60" class="b">Honey and pollen pots</text>
<text x="135" y="110" class="o" text-anchor="end">Resin wrap</text>
</svg>`},
{id:'pollinate',title:'From box to orchard',cap:'Boxed colonies placed in orchards forage nearby flowers and carry pollen between them. After Heard (1999). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Crop pollination">
<defs><marker id="stb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Hive box</text><text x="100" y="102" class="s" text-anchor="middle">moved to orchard</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Foragers</text><text x="300" y="102" class="s" text-anchor="middle">visit nearby flowers</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Pollination</text><text x="500" y="102" class="s" text-anchor="middle">e.g. macadamia</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#stb)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#stb)"/>
</svg>`}
],
terms:[
['Cerumen','A building material made by stingless bees from wax mixed with plant resin.']
],
quiz:[
{q:'How do sugarbag bees defend their nest?',o:['With a painful sting','By biting and using sticky resin','By playing dead','They do not defend it'],a:1,e:'Their stingers do not work.'},
{q:'What shape is their brood comb?',o:['Hexagonal vertical sheets','A spiral','A single ball','Random clumps'],a:1,e:'Like a spiral staircase.'},
{q:'Which crop do stingless bees help pollinate?',o:['Wheat','Macadamia','Rice','Potatoes'],a:1,e:'Heard (1999).'}
],
refs:[
'Heard, T.A. (1999). The role of stingless bees in crop pollination. <i>Annual Review of Entomology</i> 44: 183–206.'
]
});
