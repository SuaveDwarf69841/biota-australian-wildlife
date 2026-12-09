SPECIES.push({
id:'greater-glider',name:'Greater glider',sci:'Petauroides volans',group:'Marsupials',family:'Pseudocheiridae',
iucn:'Vulnerable',epbc:'Endangered',
tagline:'A cat-sized gliding possum that lives almost entirely on eucalypt leaves.',
summary:'Greater gliders live in tall eucalypt forests of eastern Australia. They glide up to 100 m between trees on a membrane stretched from elbow to ankle, and feed almost only on eucalypt leaves and buds. Comport, Ward and Foley (1996) radio-tracked a dense tropical population in Queensland and found small home ranges of about 2.5 ha for males and 1.3 ha for females, with young leaves and flower buds of a single eucalypt species making up most of the diet.',
stats:[['Mass','~0.9–1.7 kg'],['Glide','up to ~100 m'],['Home range','~1–3 ha'],['Diet','Eucalypt leaves and buds']],
range:[[[145,-16],[146.5,-18.5],[148.5,-21],[151,-24],[153,-28],[152.5,-32],[150.5,-35.5],[148.5,-37.7],[145,-38],[145,-36.5],[148,-34],[149.5,-30],[149,-25],[147,-22],[145,-19]]],
sections:[
{h:'Gliding between trees',figs:['glide'],html:`
<p>The greater glider's <span class="key">patagium</span> stretches from the elbow to the ankle, giving a triangular gliding shape rather than the square shape of sugar gliders. By climbing high and launching, a glider can cross up to about 100 m with little energy, which lets a leaf-eater with a low-energy diet travel between feeding trees without descending to the ground.</p>`},
{h:'Living on eucalypt leaves',figs:['diet'],html:`
<p>Eucalypt leaves are low in nutrients and full of defensive chemicals. Greater gliders are specialised <span class="key">folivores</span> with a large caecum where microbes ferment fibre, making them <span class="key">hindgut fermenters</span>. Comport et al. (1996) found the main food in their population was young leaves and flower buds of <i>Eucalyptus acmenoides</i>, more nutritious than mature leaves. Low-energy food also means a low-energy lifestyle with long periods of rest.</p>`},
{h:'Hollows and fire',html:`
<p>Gliders sleep by day in hollows of large old trees and each animal uses several dens. Their thick fur insulates well, but they are sensitive to heat and dehydration. Loss of hollow-bearing trees through logging, and large areas burnt in the 2019–20 fires, led to the species being uplisted to Endangered under national law in 2022.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Elbow-to-ankle patagium',text:'Gliding membrane for travel between trees.'},
{type:'Structural',title:'Large caecum',text:'Microbial fermentation of leaves.'},
{type:'Behavioural',title:'Selective feeding',text:'Chooses young leaves and buds.'},
{type:'Physiological',title:'Low metabolic lifestyle',text:'Saves energy on a poor diet.'},
{type:'Structural',title:'Thick fur',text:'Insulation in cold forests.'},
{type:'Behavioural',title:'Hollow dens',text:'Sleeps in old tree hollows.'}
],
diagrams:[
{id:'glide',title:'Two glider body plans',cap:'The greater glider\'s membrane runs from elbow to ankle; the sugar glider\'s runs from wrist to ankle. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Glider membrane shapes">
<path class="acf" d="M150,40 L230,100 L150,170 L70,100 Z"/><text x="150" y="192" class="a" text-anchor="middle">Greater glider: elbow–ankle</text>
<path class="ocf" d="M380,50 L520,50 L520,160 L380,160 Z"/><text x="450" y="192" class="o" text-anchor="middle">Sugar glider: wrist–ankle</text>
</svg>`},
{id:'diet',title:'Small home ranges in rich forest',cap:'Mean home ranges in a high-density tropical population. Data from Comport et al. (1996).',
svg:`<svg viewBox="0 0 600 210" role="img" aria-label="Home range sizes">
<path class="ln" d="M110,30 L110,170 L560,170"/>
<rect x="180" y="40" width="110" height="130" class="acf"/><rect x="380" y="102" width="110" height="68" class="ocf"/>
<text x="235" y="32" class="a" text-anchor="middle">2.5 ha</text><text x="435" y="94" class="o" text-anchor="middle">1.3 ha</text>
<text x="235" y="192" class="s" text-anchor="middle">Males</text><text x="435" y="192" class="s" text-anchor="middle">Females</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Where does the greater glider\'s membrane attach?',o:['Wrist to ankle','Elbow to ankle','Neck to tail','Fingers only'],a:1,e:'It gives a triangular shape.'},
{q:'What was the main food in Comport et al. (1996)?',o:['Insects','Young leaves and buds of one eucalypt','Nectar','Seeds'],a:1,e:'Eucalyptus acmenoides.'},
{q:'Why was it uplisted to Endangered?',o:['Disease only','Loss of hollow trees and fire','Hunting','Cane toads'],a:1,e:'Logging and the 2019–20 fires.'}
],
refs:[
'Comport, S.S., Ward, S.J. &amp; Foley, W.J. (1996). Home ranges, time budgets and food-tree use in a high-density tropical population of greater gliders, <i>Petauroides volans minor</i> (Pseudocheiridae: Marsupialia). <i>Wildlife Research</i> 23: 401–419.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
