SPECIES.push({
id:'spiny-tailed-gecko',name:'Eastern spiny-tailed gecko',sci:'Strophurus williamsi',group:'Reptiles',family:'Diplodactylidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A small gecko that fires sticky, smelly goo from its tail at attackers.',
summary:'The eastern spiny-tailed gecko is a small grey gecko of the dry woodlands and shrublands of inland eastern Australia. Rows of spines line its tail and back, and its eyes are ringed with striking colour. When threatened it opens its bright mouth and squirts a sticky, foul-smelling fluid from glands in its tail. Rosenberg and Russell (1980) dissected these geckos and showed how the tail glands and muscles work to produce this unusual defence.',
stats:[['Length','about 10–12 cm total'],['Tail','Spiny, holds glands'],['Activity','Nocturnal, climbs shrubs'],['Defence','Tail squirting']],
range:[],
points:[[149.0,-24.5,'Central Qld'],[146.5,-31.0,'Western NSW'],[140.6,-28.5,'NE South Australia']],
sections:[
{h:'A tail full of glue',figs:['tail'],html:`
<p>Inside the tail of <i>Strophurus</i> geckos are large <span class="key">caudal glands</span> packed with a thick, sticky secretion. Rosenberg and Russell (1980) showed that the glands sit just under the skin along the top of the tail, surrounded by muscle. When the gecko contracts these muscles, the fluid is forced out through thin spots in the skin and sprays as sticky threads towards the attacker.</p>`},
{h:'Defence in stages',figs:['defence'],html:`
<p>A threatened gecko first relies on its grey, bark-like colours and stays still. If that fails it gapes, showing a bright mouth lining in a <span class="key">deimatic display</span> that can startle a predator. The final step is squirting. The sticky, smelly fluid can gum up the eyes and mouth of a bird or spider, giving the gecko time to escape (Rosenberg and Russell 1980).</p>`},
{h:'Living in the shrubs',html:`
<p>These geckos are <span class="key">nocturnal</span> and climb through low trees and shrubs to hunt insects and spiders. During the day they rest on branches or under bark, where their colours and the spines on the tail help them pass for a twig.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Caudal glands',text:'Store sticky secretion in the tail.'},
{type:'Structural',title:'Tail muscles',text:'Squeeze glands to squirt.'},
{type:'Behavioural',title:'Gape display',text:'Shows a bright mouth lining.'},
{type:'Structural',title:'Spiny tail',text:'Deters and disguises.'},
{type:'Structural',title:'Bark-like colours',text:'Blend in on branches.'},
{type:'Behavioural',title:'Nocturnal hunting',text:'Forages for insects at night.'}
],
diagrams:[
{id:'tail',title:'Inside a squirting tail',cap:'Caudal glands lie under the skin along the top of the tail; muscle contraction forces the secretion out as sticky threads. Schematic, after Rosenberg &amp; Russell (1980).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Spiny-tailed gecko tail glands">
<defs><marker id="sgk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path d="M40,110 Q300,60 470,110 Q300,160 40,110 Z" class="blf"/>
<ellipse cx="260" cy="98" rx="120" ry="14" class="acf"/>
<path class="ac" d="M300,84 L330,40" marker-end="url(#sgk)"/><path class="ac" d="M250,84 L250,40" marker-end="url(#sgk)"/>
<text x="400" y="40" class="a" text-anchor="middle">Sticky threads</text>
<text x="260" y="150" class="b" text-anchor="middle">Tail muscle</text>
<text x="530" y="115" class="s" text-anchor="middle">Tail tip</text>
<text x="100" y="60" class="a" text-anchor="middle">Caudal gland</text>
</svg>`},
{id:'defence',title:'Three lines of defence',cap:'The gecko escalates from camouflage to a startling gape display, then to squirting. Conceptual sequence.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Gecko defence sequence">
<defs><marker id="sgl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Freeze,</text><text x="100" y="97" class="b" text-anchor="middle">look like bark</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Gape, show</text><text x="300" y="97" class="o" text-anchor="middle">bright mouth</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Squirt</text><text x="500" y="97" class="a" text-anchor="middle">sticky fluid</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#sgl)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#sgl)"/>
</svg>`}
],
terms:[
['Caudal glands','Glands in the tail; in Strophurus geckos they store a sticky secretion that can be squirted at predators.']
],
quiz:[
{q:'Where is the gecko\'s defensive fluid stored?',o:['In the cheeks','In glands in the tail','In the stomach','Under the eyes'],a:1,e:'Rosenberg &amp; Russell (1980).'},
{q:'What makes the fluid squirt out?',o:['Air pressure from the lungs','Contraction of tail muscles','Heat from the sun','Gravity'],a:1,e:'Muscles squeeze the glands.'},
{q:'What is the gape display for?',o:['Cooling down','Startling predators','Catching insects','Drinking dew'],a:1,e:'A deimatic display.'}
],
refs:[
'Rosenberg, H.I. &amp; Russell, A.P. (1980). Structural and functional aspects of tail squirting: a unique defense mechanism of <i>Diplodactylus</i> (Reptilia: Gekkonidae). <i>Canadian Journal of Zoology</i> 58: 865–881.'
]
});
