SPECIES.push({
id:'green-tree-ant',name:'Green tree ant',sci:'Oecophylla smaragdina',group:'Insects',family:'Formicidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Ants that build leaf nests by forming living chains and stitching with silk from their own larvae.',
summary:'Green tree ants, also called weaver ants, live in trees across tropical northern Australia. Colonies can hold hundreds of thousands of workers spread across many leaf nests in several trees. Hölldobler and Wilson (1977) described how they build: teams of workers grab leaf edges and pull them together, sometimes forming chains of ants to bridge gaps, while other workers hold larvae and use the silk the larvae produce to glue the leaves in place.',
stats:[['Worker length','about 1 cm'],['Colony','Up to hundreds of thousands'],['Nests','Many leaf nests across trees'],['Abdomen','Green in workers']],
range:[],
points:[[126.5,-16.0,'Kimberley'],[131.0,-13.5,'Top End'],[142.5,-14.5,'Cape York'],[146.0,-19.0,'North Queensland']],
sections:[
{h:'Building with living chains',figs:['chain'],html:`
<p>To make a nest, workers line up along a leaf edge and pull it toward another leaf. If the gap is too wide for one ant, they hold onto each other to form a chain that can bend the leaf over. Hölldobler and Wilson (1977) described how many teams work together until the leaves meet and are held in a tent shape.</p>`},
{h:'Larvae as glue guns',figs:['silk'],html:`
<p>Adult weaver ants cannot make silk. Instead, workers carry older larvae to the seam and gently squeeze them, so the larvae release silk threads. The workers move the larvae back and forth like shuttles, weaving a sheet that binds the leaves together. Using the young as tools in this way is a striking example of a <span class="key">eusocial</span> colony working as a single unit.</p>`},
{h:'Defending the territory',html:`
<p>Green tree ants are fierce defenders, biting intruders and spraying formic acid into the wound. A colony patrols its trees and attacks other insects, which is why the ants have been used to protect fruit trees from pests. Many Aboriginal people of northern Australia also know them as a food and medicine, licking the sour green abdomen or making a drink from crushed ants.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Living chains',text:'Ants link to bridge gaps.'},
{type:'Behavioural',title:'Larval silk',text:'Larvae used as glue guns.'},
{type:'Behavioural',title:'Team building',text:'Many workers pull leaves together.'},
{type:'Behavioural',title:'Multiple nests',text:'One colony across several trees.'},
{type:'Physiological',title:'Formic acid',text:'Sprayed into bite wounds.'},
{type:'Behavioural',title:'Territory patrols',text:'Remove intruding insects.'}
],
diagrams:[
{id:'chain',title:'Pulling leaves together',cap:'Workers link into chains to bend one leaf toward another. After Hölldobler &amp; Wilson (1977). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Ant chain pulling leaves">
<path class="acf" d="M40,60 Q200,30 280,70 L280,90 Q200,60 40,90 Z"/>
<path class="acf" d="M320,150 Q420,120 560,140 L560,165 Q420,150 320,175 Z"/>
<circle cx="285" cy="95" r="6" class="ocf"/><circle cx="295" cy="108" r="6" class="ocf"/><circle cx="303" cy="122" r="6" class="ocf"/><circle cx="312" cy="136" r="6" class="ocf"/><circle cx="320" cy="150" r="6" class="ocf"/>
<text x="345" y="110" class="o">Chain of workers</text>
<text x="100" y="110" class="a">Upper leaf</text><text x="440" y="190" class="a" text-anchor="middle">Lower leaf</text>
</svg>`},
{id:'silk',title:'Weaving with larvae',cap:'Workers hold larvae at the seam, and the larvae release silk that binds the leaves. After Hölldobler &amp; Wilson (1977). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Larval silk weaving">
<defs><marker id="wva" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Leaves held</text><text x="100" y="102" class="s" text-anchor="middle">by worker teams</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Larva squeezed</text><text x="300" y="102" class="s" text-anchor="middle">releases silk</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Seam woven</text><text x="500" y="102" class="s" text-anchor="middle">nest sealed</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#wva)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#wva)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'Where does the silk for green tree ant nests come from?',o:['Adult workers\' glands','Larvae held by workers','Spiders','Plant sap'],a:1,e:'Hölldobler &amp; Wilson (1977).'},
{q:'How do workers bridge a wide gap between leaves?',o:['By jumping','By forming living chains','By using sticks','They cannot'],a:1,e:'Ants hold onto each other.'},
{q:'Why have green tree ants been used in orchards?',o:['To pollinate','To attack pest insects','To make honey','To loosen soil'],a:1,e:'They defend their trees fiercely.'}
],
refs:[
'Hölldobler, B. &amp; Wilson, E.O. (1977). Weaver ants. <i>Scientific American</i> 237(6): 146–154.'
]
});
