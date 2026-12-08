SPECIES.push({
id:'spotted-handfish',name:'Spotted handfish',sci:'Brachionichthys hirsutus',group:'Fish',family:'Brachionichthyidae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A tiny Tasmanian fish that walks on hand-like fins and wraps its eggs around stalks on the sea floor.',
summary:'The spotted handfish is a small, slow-moving fish found only in the Derwent estuary and nearby waters of south-east Tasmania. It is a relative of anglerfishes and walks along the sea floor on modified fins that look like hands. Females attach a cluster of eggs around upright stalks, such as seagrass or sea squirts, and guard them. Loss of these spawning stalks is a major threat, so conservation teams install artificial spawning habitat.',
stats:[['Length','~7–12 cm'],['Habitat','Silty sea floor, 2–20 m'],['Range','South-east Tasmania'],['Movement','Walks on fins']],
range:[],
points:[[147.35,-42.95,'Derwent estuary']],
sections:[
{h:'Walking, not swimming',figs:['fins'],html:`
<p>Handfishes rarely swim. Their pectoral fins are modified into limb-like structures with an elbow-like joint, and the pelvic fins sit beneath the body, so the fish props itself up and walks slowly across silt. Last &amp; Gledhill (2009) describe these modified fins as a defining feature of the family. Moving slowly on the bottom suits a fish that hunts small crustaceans and worms on the sediment surface.</p>`},
{h:'Eggs wrapped around stalks',figs:['eggs'],html:`
<p>In spring, a female lays a cluster of eggs that she wraps around an upright structure on the sea floor, such as a seagrass stalk or a stalked sea squirt, and stays nearby to guard it. Young hatch as small, fully formed fish, so there is no drifting larval stage. This means populations do not spread far and depend on local spawning sites, which makes them vulnerable.</p>`},
{h:'Building new nurseries',html:`
<p>Invasive northern Pacific seastars have reduced the natural stalks that handfish use. CSIRO and partners have installed thin artificial stalks as <span class="key">artificial spawning habitat</span>, which females have used to lay eggs, and have bred handfish in aquariums to support the wild population.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Hand-like fins',text:'Pectoral fins used to walk.'},
{type:'Behavioural',title:'Bottom walking',text:'Moves slowly across silt.'},
{type:'Behavioural',title:'Egg guarding',text:'Female guards her egg mass.'},
{type:'Behavioural',title:'Stalk spawning',text:'Eggs wrapped around upright stalks.'},
{type:'Physiological',title:'Direct development',text:'No drifting larval stage.'},
{type:'Structural',title:'Small lure',text:'Anglerfish-like lure on the head.'}
],
diagrams:[
{id:'fins',title:'Fins used as limbs',cap:'Pectoral fins bend like an elbow and act as legs on the sea floor. After Last &amp; Gledhill (2009). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Handfish fins">
<ellipse cx="300" cy="90" rx="150" ry="45" class="ocf"/>
<path class="ac" d="M240,125 L215,150 L235,170" stroke-width="3"/><path class="ac" d="M330,130 L340,170" stroke-width="3"/>
<path class="ln" d="M60,172 L560,172"/>
<text x="200" y="192" class="a" text-anchor="middle">Pectoral fin</text><text x="360" y="192" class="a" text-anchor="middle">Pelvic fin</text>
<text x="300" y="95" class="o" text-anchor="middle">Body</text>
</svg>`},
{id:'eggs',title:'An egg mass on a stalk',cap:'Females wrap eggs around an upright stalk and guard them; artificial stalks now replace lost ones. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Egg mass on stalk">
<path class="ln" d="M40,175 L560,175"/>
<path class="ac" d="M200,175 L200,50" stroke-width="3"/><ellipse cx="200" cy="100" rx="30" ry="40" class="ocf"/>
<text x="245" y="105" class="o">Egg mass</text>
<path class="ln" d="M420,175 L420,60" stroke-width="3"/><text x="440" y="90" class="s">Artificial stalk</text>
</svg>`}
],
terms:[
['Artificial spawning habitat','Human-made structures placed in the environment to provide sites for animals to lay eggs.']
],
quiz:[
{q:'How do handfish usually move?',o:['Fast swimming','Walking on fins','Jet propulsion','Drifting'],a:1,e:'Pectoral fins act as limbs.'},
{q:'Where do females place their eggs?',o:['Floating at the surface','Around upright stalks','In sand burrows','In their mouth'],a:1,e:'They guard the egg mass.'},
{q:'Why are handfish populations vulnerable?',o:['No drifting larvae, local spawning sites lost','They live in deep ocean','They migrate widely','They eat coral'],a:0,e:'Spawning habitat loss is a major threat.'}
],
refs:[
'Last, P.R. &amp; Gledhill, D.C. (2009). A revision of the Australian handfishes (Lophiiformes: Brachionichthyidae), with descriptions of three new genera and nine new species. <i>Zootaxa</i> 2252: 1–77.',
'Department of the Environment (2015). <i>Spotted handfish: installing and assessing new artificial breeding habitat (Tas)</i>. Fact sheet. Commonwealth of Australia, Canberra.'
]
});
