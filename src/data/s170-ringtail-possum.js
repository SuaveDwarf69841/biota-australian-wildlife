SPECIES.push({
id:'ringtail-possum',name:'Common ringtail possum',sci:'Pseudocheirus peregrinus',group:'Marsupials',family:'Pseudocheiridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A leaf-eating possum that gets twice the goodness from its food by eating special droppings.',
summary:'The common ringtail possum is a small, leaf-eating possum of eastern Australia and Tasmania, common in gardens as well as forests. It uses its curled, partly bare-tipped tail to grip branches and carry nest material. Eucalypt leaves are tough and low in nutrients. Chilcott and Hume (1985) showed that ringtails produce two kinds of droppings: normal hard pellets, and soft pellets from the caecum, which they eat again. This caecotrophy lets them extract extra protein and vitamins from their leafy diet.',
stats:[['Mass','about 0.7–1.1 kg'],['Diet','Leaves, flowers, fruit'],['Tail','Prehensile, white tip'],['Nest','Leafy drey or tree hollow']],
range:[],
points:[[152.8,-27.5,'SE Queensland'],[151.0,-33.8,'Sydney region'],[145.0,-37.8,'Melbourne region'],[147.3,-42.5,'Tasmania']],
sections:[
{h:'A second helping',figs:['gut'],html:`
<p>Ringtails are <span class="key">folivore</span> specialists that rely on microbes in an enlarged <span class="key">caecum</span> to break down leaf material, a form of <span class="key">hindgut fermentation</span>. Chilcott and Hume (1985) found that fine, nutrient-rich material is held back in the caecum while coarse fibre passes out as hard pellets. During the day, while resting, the possum produces soft caecal pellets and eats them straight from the anus. This is called <span class="key">caecotrophy</span>.</p>`},
{h:'Why it works',figs:['pellets'],html:`
<p>Soft caecal pellets are rich in microbial protein and vitamins made by the gut bacteria. Eating them gives the possum a second chance to digest and absorb these nutrients in the stomach and small intestine. This lets a small animal live on leaves that would otherwise be too poor in protein to support it.</p>`},
{h:'Tail and drey',html:`
<p>The ringtail's tail is prehensile: it can wrap around branches for grip and curl around bundles of leaves and bark to carry them. With these the possum builds a ball-shaped nest called a drey in dense shrubs or tree forks, or uses a tree hollow. Families may share dreys, and both parents help care for the young.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Caecotrophy',text:'Eats soft caecal pellets.'},
{type:'Structural',title:'Enlarged caecum',text:'Houses fermenting microbes.'},
{type:'Physiological',title:'Selective retention',text:'Fine particles held for digestion.'},
{type:'Structural',title:'Prehensile tail',text:'Grips and carries nest material.'},
{type:'Behavioural',title:'Drey building',text:'Ball-shaped leaf nests.'},
{type:'Behavioural',title:'Nocturnal feeding',text:'Forages at night.'}
],
diagrams:[
{id:'gut',title:'Sorting food in the gut',cap:'Coarse fibre passes out as hard pellets; fine, nutritious material is held in the caecum and later eaten as soft pellets. After Chilcott &amp; Hume (1985). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Ringtail gut and caecotrophy">
<defs><marker id="rtp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="120" height="50" rx="10" class="blf"/><text x="80" y="100" class="b" text-anchor="middle">Stomach</text>
<rect x="220" y="20" width="160" height="60" rx="10" class="acf"/><text x="300" y="55" class="a" text-anchor="middle">Caecum (fine)</text>
<rect x="220" y="120" width="160" height="50" rx="10" class="ocf"/><text x="300" y="150" class="o" text-anchor="middle">Colon (coarse)</text>
<path class="ac" d="M142,90 L216,55" marker-end="url(#rtp)"/><path class="ac" d="M142,100 L216,140" marker-end="url(#rtp)"/>
<text x="470" y="55" class="a" text-anchor="middle">Soft pellets: eaten</text>
<text x="470" y="150" class="o" text-anchor="middle">Hard pellets: dropped</text>
<path class="ac" d="M382,50 L400,50" marker-end="url(#rtp)"/><path class="ac" d="M382,145 L400,145" marker-end="url(#rtp)"/>
</svg>`},
{id:'pellets',title:'Two kinds of droppings',cap:'Soft caecal pellets are rich in microbial protein and vitamins; hard pellets are mostly fibre. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Soft versus hard pellets">
<rect x="30" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="155" y="65" class="a" text-anchor="middle">Soft pellets</text>
<text x="155" y="95" class="s" text-anchor="middle">protein, vitamins</text>
<text x="155" y="118" class="s" text-anchor="middle">eaten again</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="445" y="65" class="o" text-anchor="middle">Hard pellets</text>
<text x="445" y="95" class="s" text-anchor="middle">mostly fibre</text>
<text x="445" y="118" class="s" text-anchor="middle">left behind</text>
</svg>`}
],
terms:[
['Caecotrophy','Eating soft, nutrient-rich droppings produced by the caecum to absorb more nutrients.']
],
quiz:[
{q:'What is caecotrophy?',o:['Storing food in the cheeks','Eating soft caecal pellets to absorb more nutrients','Sleeping through winter','Climbing with the tail'],a:1,e:'Chilcott &amp; Hume (1985).'},
{q:'What makes soft caecal pellets valuable?',o:['They are mostly fibre','They contain microbial protein and vitamins','They contain water only','They are sweet'],a:1,e:'Made by gut microbes.'},
{q:'What does the ringtail use its tail for?',o:['Swimming','Gripping branches and carrying nest material','Digging','Signalling only'],a:1,e:'It is prehensile.'}
],
refs:[
'Chilcott, M.J. &amp; Hume, I.D. (1985). Coprophagy and selective retention of fluid digesta: their role in the nutrition of the common ringtail possum, <i>Pseudocheirus peregrinus</i>. <i>Australian Journal of Zoology</i> 33: 1–15.'
]
});
