SPECIES.push({
id:'albany-pitcher-plant',name:'Albany pitcher plant',sci:'Cephalotus follicularis',group:'Plants',family:'Cephalotaceae',
iucn:'Vulnerable',epbc:'Not listed',
tagline:'A tiny carnivorous plant from south-west WA whose leaves form toothed pitchers that trap ants.',
summary:'The Albany pitcher plant grows only in damp, peaty soils along a short stretch of the south coast of Western Australia. It is the only species in its family. It grows two kinds of leaves: flat leaves for photosynthesis and pitcher-shaped traps that catch insects, mainly ants. Fukushima et al. (2017) sequenced its genome and compared gene activity in the two leaf types, finding digestive enzyme genes active in the traps.',
stats:[['Pitcher length','~2–5 cm'],['Main prey','Ants'],['Habitat','Damp peat, seeps'],['Range','~400 km of coast']],
range:[[[115,-33.8],[119.5,-34.0],[119.5,-35.2],[115,-34.8]]],
points:[[117.9,-35.0,'Albany']],
sections:[
{h:'Two kinds of leaves',figs:['leaves'],html:`
<p>This species shows <span class="key">heterophylly</span>: it grows flat, simple leaves and separate pitcher leaves. Flat leaves make most of the plant's sugars, while pitchers capture prey. Fukushima et al. (2017) grew plants under conditions that produced either leaf type, then compared which genes were switched on. Genes for digestive enzymes were active in pitchers, showing that each leaf type is specialised for its job.</p>`},
{h:'Anatomy of a trap',figs:['pitcher'],html:`
<p>Each pitcher is a <span class="key">carnivorous plant</span> trap. Hairy ridges on the outside guide ants up to the rim. The rim, or <span class="key">peristome</span>, bears nectar glands between sharp inward-pointing teeth, so insects that lean in to feed slip easily but cannot climb out. A lid keeps rain out so the digestive fluid stays concentrated, and translucent patches in the lid look like an exit, tiring trapped insects. Inside, glands release enzymes such as proteases and phosphatases.</p>`},
{h:'Why eat insects',html:`
<p>The peaty, waterlogged soils where it grows are very poor in nitrogen and phosphorus. Digesting insects supplies these nutrients, while the plant still makes its own sugars by photosynthesis. Microbes living in the pitcher fluid also help break down prey.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Pitcher leaves',text:'Leaves shaped as insect traps.'},
{type:'Structural',title:'Toothed peristome',text:'Inward teeth stop prey escaping.'},
{type:'Structural',title:'Lid with windows',text:'Keeps rain out and confuses prey.'},
{type:'Physiological',title:'Digestive enzymes',text:'Proteases and phosphatases release nutrients.'},
{type:'Structural',title:'Two leaf types',text:'Flat leaves photosynthesise, pitchers trap.'},
{type:'Behavioural',title:'Nectar lures',text:'Nectar glands attract ants.'}
],
diagrams:[
{id:'leaves',title:'Flat leaf and pitcher leaf',cap:'The plant divides work between flat photosynthetic leaves and pitcher traps. After Fukushima et al. (2017). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Two leaf types">
<ellipse cx="170" cy="90" rx="50" ry="70" class="acf"/><text x="170" y="185" class="a" text-anchor="middle">Flat leaf: photosynthesis</text>
<path class="ocf" d="M390,60 Q380,160 430,165 Q480,160 470,60 Z"/><ellipse cx="430" cy="55" rx="45" ry="14" class="ocf"/>
<text x="430" y="185" class="o" text-anchor="middle">Pitcher: digestion</text>
</svg>`},
{id:'pitcher',title:'Parts of the trap',cap:'Ridges guide ants to a toothed rim with nectar; the lid shields the fluid; glands inside secrete enzymes. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Pitcher parts">
<path class="ocf" d="M240,70 Q225,200 300,210 Q375,200 360,70 Z"/>
<path class="acf" d="M230,60 Q300,10 370,60 L360,70 L240,70 Z"/>
<path class="ln" d="M240,70 L250,82 L260,70 L270,82 L280,70 L290,82 L300,70 L310,82 L320,70 L330,82 L340,70 L350,82 L360,70"/>
<rect x="265" y="160" width="70" height="30" class="acf"/>
<text x="400" y="45" class="a">Lid with windows</text>
<text x="400" y="85" class="s">Toothed peristome</text>
<text x="400" y="180" class="a">Digestive glands</text>
<text x="200" y="140" class="s" text-anchor="end">Hairy ridges</text>
</svg>`}
],
terms:[
['Heterophylly','Producing leaves of distinctly different forms on the same plant.'],
['Carnivorous plant','A plant that attracts, traps and digests animals, absorbing nutrients from them.'],
['Peristome','The rim around the mouth of a pitcher trap.']
],
quiz:[
{q:'What are the two leaf types used for?',o:['Water and storage','Photosynthesis and trapping prey','Flowers and seeds','Climbing and shade'],a:1,e:'Fukushima et al. (2017).'},
{q:'What does the lid do?',o:['Closes on prey','Keeps rain out','Makes seeds','Stores water'],a:1,e:'Keeps the fluid concentrated.'},
{q:'Why do carnivorous plants eat insects?',o:['For sugar','For nitrogen and phosphorus','For water','For heat'],a:1,e:'Their soils are nutrient-poor.'}
],
refs:[
'Fukushima, K. et al. (2017). Genome of the pitcher plant <i>Cephalotus</i> reveals genetic changes associated with carnivory. <i>Nature Ecology &amp; Evolution</i> 1: 0059.',
'Lowrie, A. (1998). <i>Carnivorous Plants of Australia</i>, vol. 3. University of Western Australia Press, Perth.',
'Conran, J.G. (2004). Cephalotaceae. In Kubitzki, K. (ed.), <i>The Families and Genera of Vascular Plants</i>, vol. 6, pp. 65–68. Springer, Berlin.'
]
});
