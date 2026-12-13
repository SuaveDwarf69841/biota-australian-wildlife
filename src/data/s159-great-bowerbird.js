SPECIES.push({
id:'great-bowerbird',name:'Great bowerbird',sci:'Chlamydera nuchalis',group:'Birds',family:'Ptilonorhynchidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bird that arranges pebbles and bones in careful size order to create an optical illusion for its mate.',
summary:'Male great bowerbirds of northern Australia build an avenue of sticks and lay a court of grey and white objects, such as stones, bones and shells, at each end. Endler et al. (2010) found that males place small objects close to the avenue and larger ones further away. Seen from inside the bower, where the female stands, this makes the court look evenly patterned, an effect called forced perspective. Kelley and Endler (2012) showed that males whose courts produced a stronger illusion had more mating success.',
stats:[['Length','about 35 cm'],['Bower','Stick avenue with two courts'],['Decorations','Grey and white objects'],['Range','Tropical northern Australia']],
range:[],
points:[[126.5,-17.5,'Kimberley'],[132.0,-14.5,'Top End'],[145.0,-19.5,'North Queensland']],
sections:[
{h:'A theatre of stones',figs:['court'],html:`
<p>The bower is a pair of parallel stick walls forming an avenue, with open courts at each end covered in light-coloured objects. Endler et al. (2010) measured hundreds of objects and found a size gradient: small near the avenue, larger farther out. When objects are later moved, males restore the gradient within days, showing they actively maintain it.</p>`},
{h:'Forced perspective',figs:['view'],html:`
<p>From the female's viewing spot inside the avenue, distant objects look smaller. Because the distant ones are actually larger, the objects appear more evenly sized, making the court look smooth and regular. This is forced perspective, the same trick used in theatre and film sets. Kelley and Endler (2012) found that males with more regular-looking courts mated more often, so the illusion seems to matter in <span class="key">sexual selection</span>.</p>`},
{h:'Colourful extras',html:`
<p>Besides grey and white items, males add a few coloured objects, often green or red, placed where the female will see them during the display. The male himself has a small lilac crest on the back of his neck, which he flashes while displaying with these objects.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Bower building',text:'Stick avenue with courts.'},
{type:'Behavioural',title:'Size gradient',text:'Small objects near, large far.'},
{type:'Behavioural',title:'Court upkeep',text:'Restores the gradient if disturbed.'},
{type:'Structural',title:'Lilac crest',text:'Flashed during display.'},
{type:'Behavioural',title:'Coloured objects',text:'Shown to the female.'},
{type:'Behavioural',title:'Display from the court',text:'Female watches from the avenue.'}
],
diagrams:[
{id:'court',title:'The object gradient',cap:'Objects on the court get larger with distance from the avenue entrance. After Endler et al. (2010). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Bower court gradient">
<rect x="40" y="60" width="90" height="60" rx="6" class="ocf"/><text x="85" y="140" class="o" text-anchor="middle">Avenue</text>
<circle cx="170" cy="90" r="6" class="blf"/><circle cx="220" cy="90" r="9" class="blf"/><circle cx="280" cy="90" r="13" class="blf"/><circle cx="350" cy="90" r="17" class="blf"/><circle cx="430" cy="90" r="21" class="blf"/>
<text x="300" y="150" class="b" text-anchor="middle">Court objects</text>
<text x="170" y="60" class="s" text-anchor="middle">small</text><text x="430" y="55" class="s" text-anchor="middle">large</text>
</svg>`},
{id:'view',title:'How the female sees it',cap:'From inside the avenue, larger distant objects look about the same size as small near ones, so the court looks even. After Kelley &amp; Endler (2012). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Forced perspective">
<defs><marker id="gbb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Size gradient</text><text x="100" y="102" class="s" text-anchor="middle">small near, large far</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Female's view</text><text x="300" y="102" class="s" text-anchor="middle">court looks even</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Better illusion</text><text x="500" y="102" class="s" text-anchor="middle">more matings</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#gbb)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#gbb)"/>
</svg>`}
],
terms:[
['Forced perspective','An optical illusion that makes objects look closer, farther, larger or smaller than they are by changing their size with distance.']
],
quiz:[
{q:'How are objects arranged on a great bowerbird court?',o:['Randomly','Small near the avenue, larger farther away','Largest closest','By colour only'],a:1,e:'Endler et al. (2010).'},
{q:'What effect does this create for the female?',o:['The court looks even: forced perspective','The court looks empty','The male looks smaller','Nothing'],a:0,e:'A theatrical illusion.'},
{q:'What did Kelley and Endler (2012) find?',o:['Illusions did not matter','Stronger illusions meant more mating success','Females built the bowers','Males used only coloured objects'],a:1,e:'Illusion quality predicted success.'}
],
refs:[
'Endler, J.A., Endler, L.C. &amp; Doerr, N.R. (2010). Great bowerbirds create theaters with forced perspective when seen by their audience. <i>Current Biology</i> 20: 1679–1684.',
'Kelley, L.A. &amp; Endler, J.A. (2012). Illusions promote mating success in great bowerbirds. <i>Science</i> 335: 335–338.'
]
});
