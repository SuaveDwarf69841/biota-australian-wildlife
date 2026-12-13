SPECIES.push({
id:'hip-pocket-frog',name:'Hip-pocket frog',sci:'Assa darlingtoni',group:'Amphibians',family:'Myobatrachidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tiny rainforest frog whose dad carries the tadpoles in pockets on his hips.',
summary:'The hip-pocket frog is one of Australia\'s smallest frogs, only about 2 cm long, living in leaf litter of mountain rainforests on the New South Wales–Queensland border. It never needs a pond. Eggs are laid on moist ground, and when the tadpoles hatch the male sits among them. They wriggle up his body into two skin pouches on his hips, where they develop into tiny froglets. Anstis (2013) describes this unusual form of paternal care.',
stats:[['Length','about 2 cm'],['Eggs','Laid on land'],['Tadpoles','Carried in hip pouches'],['Habitat','Mountain rainforest leaf litter']],
range:[],
points:[[153.0,-28.3,'Border Ranges, NSW–Qld']],
sections:[
{h:'Pockets for babies',figs:['pouch'],html:`
<p>After a female lays a small clutch of eggs in damp leaf litter, the male stays nearby. When the tadpoles hatch he sits in the jelly, and they wriggle up into openings on his sides leading to pouches above his hind legs. Each pouch holds several tadpoles. This is a striking case of <span class="key">paternal care</span>.</p>`},
{h:'Growing up without water',figs:['cycle'],html:`
<p>The tadpoles do not feed. They live on the yolk they hatched with while they develop inside the pouches over about two months. They then emerge as tiny froglets. This life without a pond makes the species part of a group of Australian frogs with terrestrial breeding, an adaptation to wet forests where standing water is scarce but the ground stays moist.</p>`},
{h:'Small and secretive',html:`
<p>Hip-pocket frogs are rarely seen. They live among leaves and moss on the forest floor, and males call with a soft, repeated "ek-ek-ek" from hidden spots. Their small range in high-altitude rainforest means changes to moisture and temperature could affect them.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Hip pouches',text:'Males carry tadpoles.'},
{type:'Behavioural',title:'Paternal care',text:'Fathers guard and carry young.'},
{type:'Behavioural',title:'Land eggs',text:'No pond needed.'},
{type:'Physiological',title:'Yolk-fed tadpoles',text:'Tadpoles do not feed.'},
{type:'Structural',title:'Tiny size',text:'Lives in leaf litter.'},
{type:'Behavioural',title:'Hidden calling',text:'Calls from cover.'}
],
diagrams:[
{id:'pouch',title:'Hip pouches',cap:'Tadpoles enter openings on the male\'s sides and develop in pouches above his hind legs. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Hip-pocket frog pouches">
<ellipse cx="300" cy="100" rx="120" ry="55" class="ocf"/>
<text x="300" y="80" class="o" text-anchor="middle">Male frog</text>
<ellipse cx="220" cy="130" rx="34" ry="16" class="acf"/><ellipse cx="380" cy="130" rx="34" ry="16" class="acf"/>
<text x="120" y="175" class="a" text-anchor="middle">Left pouch</text><text x="480" y="175" class="a" text-anchor="middle">Right pouch</text>
<path class="ln" d="M120,165 L200,138 M480,165 L400,138"/>
</svg>`},
{id:'cycle',title:'From egg to froglet',cap:'Eggs on land hatch into tadpoles that ride in the pouches until they become froglets. After Anstis (2013). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Hip-pocket frog life cycle">
<defs><marker id="hpf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Eggs on land</text><text x="100" y="102" class="s" text-anchor="middle">damp leaf litter</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">In the pouches</text><text x="300" y="102" class="s" text-anchor="middle">yolk-fed tadpoles</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Froglets</text><text x="500" y="102" class="s" text-anchor="middle">after ~2 months</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#hpf)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#hpf)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'Where do hip-pocket frog tadpoles develop?',o:['In a pond','In pouches on the father\'s hips','In the mother\'s mouth','In tree holes'],a:1,e:'Paternal care.'},
{q:'What do the tadpoles eat?',o:['Algae','Nothing: they live on yolk','Insects','Their siblings'],a:1,e:'They are yolk-fed.'},
{q:'About how long is an adult hip-pocket frog?',o:['2 cm','10 cm','20 cm','5 mm'],a:0,e:'One of Australia\'s smallest frogs.'}
],
refs:[
'Anstis, M. (2013). <i>Tadpoles and Frogs of Australia</i>. New Holland, Sydney.'
]
});
