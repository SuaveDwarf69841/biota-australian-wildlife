SPECIES.push({
id:'honey-possum',name:'Honey possum (noolbenger)',sci:'Tarsipes rostratus',group:'Marsupials',family:'Tarsipedidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A 10-gram marsupial that lives entirely on nectar and pollen, gathered with a brush-tipped tongue.',
summary:'The honey possum lives in the heathlands of south-western Australia and is one of very few mammals that feed only on nectar and pollen. Richardson, Wooller and Collins (1986) described its feeding apparatus: a long tongue with brush-like tips, combs in the roof of the mouth that scrape off pollen, and a stomach pouch that may store nectar. It is an important pollinator of banksias and other flowering plants.',
stats:[['Mass','~7–12 g'],['Diet','Nectar and pollen only'],['Gut transit of pollen','~6 h'],['Key plants','Banksias, other heath flowers']],
range:[[[114.8,-28.5],[116.5,-30],[118.5,-33.5],[122,-33.8],[119,-35],[115,-34.5],[115,-31]]],
sections:[
{h:'A tongue like a brush',figs:['tongue'],html:`
<p>The long, pointed snout holds a tongue that can extend far into a flower. Richardson et al. (1986) found long bristle-like projections at the tip and shorter ones along the upper surface that soak up nectar and trap pollen grains. A stiff keel supports the tongue, and comb-like ridges on the roof of the mouth scrape pollen off as the tongue is drawn back. The teeth are reduced to small pegs, because nectar and pollen need no chewing.</p>`},
{h:'Getting protein from pollen',figs:['gut'],html:`
<p>Nectar supplies sugar but almost no protein, so honey possums rely on pollen. Pollen passed through the gut in about six hours, and the proportion of emptied grains rose the longer they stayed, suggesting contents are extracted through pores in the tough pollen wall. A large stomach pouch may store nectar when flowers are abundant. As <span class="key">nectarivores</span>, they must visit many flowers every night.</p>`},
{h:'Flowers all year',html:`
<p>Because they cannot switch to other food, honey possums need heathland where something is flowering in every month. They use <span class="key">torpor</span> when food is short or nights are cold. While feeding they carry pollen between flowers, making them important <span class="key">pollinators</span> of banksias and other plants.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Brush-tipped tongue',text:'Collects nectar and pollen.'},
{type:'Structural',title:'Palatal combs',text:'Scrape pollen from the tongue.'},
{type:'Structural',title:'Reduced teeth',text:'No chewing needed.'},
{type:'Physiological',title:'Pollen digestion',text:'Extracts protein from pollen grains.'},
{type:'Structural',title:'Stomach pouch',text:'May store nectar.'},
{type:'Physiological',title:'Torpor',text:'Saves energy when food is short.'}
],
diagrams:[
{id:'tongue',title:'Collecting pollen and nectar',cap:'Brush-like tongue tips pick up nectar and pollen; combs on the palate scrape pollen off. After Richardson et al. (1986). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Honey possum tongue">
<path class="ocf" d="M40,60 L300,80 L300,120 L40,140 Z"/>
<path class="acf" d="M300,92 L520,98 L520,104 L300,110 Z"/>
<path class="ln" d="M500,98 L520,88 M505,98 L528,92 M510,104 L530,112 M500,104 L520,116"/>
<path class="ln" d="M150,78 L150,90 M170,79 L170,91 M190,80 L190,92 M210,81 L210,93"/>
<text x="180" y="50" class="o" text-anchor="middle">Palatal combs</text>
<text x="420" y="80" class="a" text-anchor="middle">Long tongue</text>
<text x="520" y="150" class="s" text-anchor="end">Brush-like tip</text>
</svg>`},
{id:'gut',title:'Nectar for energy, pollen for protein',cap:'Nectar provides sugars; pollen, which passes through the gut in about six hours, provides protein. After Richardson et al. (1986). Schematic.',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Nectar and pollen roles">
<rect x="40" y="40" width="220" height="70" rx="10" class="acf"/><text x="150" y="72" class="a" text-anchor="middle">Nectar</text><text x="150" y="94" class="s" text-anchor="middle">sugar = energy</text>
<rect x="340" y="40" width="220" height="70" rx="10" class="ocf"/><text x="450" y="72" class="o" text-anchor="middle">Pollen</text><text x="450" y="94" class="s" text-anchor="middle">protein, ~6 h in gut</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What does the honey possum eat?',o:['Insects','Only nectar and pollen','Leaves','Seeds'],a:1,e:'Richardson et al. (1986).'},
{q:'What do the palatal combs do?',o:['Grind seeds','Scrape pollen off the tongue','Filter water','Hold prey'],a:1,e:'They sit in the roof of the mouth.'},
{q:'Why is pollen important?',o:['Main source of protein','Source of water','Defence','No reason'],a:0,e:'Nectar lacks protein.'}
],
refs:[
'Richardson, K.C., Wooller, R.D. &amp; Collins, B.G. (1986). Adaptations to a diet of nectar and pollen in the marsupial <i>Tarsipes rostratus</i> (Marsupialia: Tarsipedidae). <i>Journal of Zoology</i> 208: 285–297.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
