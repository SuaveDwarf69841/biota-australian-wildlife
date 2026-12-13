SPECIES.push({
id:'striped-possum',name:'Striped possum',sci:'Dactylopsila trivirgata',group:'Marsupials',family:'Petauridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A skunk-striped rainforest possum that taps trees and hooks out grubs with an extra-long finger.',
summary:'The striped possum lives in tropical rainforest in north-eastern Queensland. It has bold black and white stripes and a strong, musky smell. Rawlins and Handasyde (2002) studied its diet in far north Queensland and found it eats mostly insects, especially wood-boring beetle larvae, plus ants, termites and some fruit. To reach grubs hidden in wood, it chisels with its front teeth and probes with a very long, thin fourth finger and long tongue.',
stats:[['Mass','about 250–550 g'],['Diet','Wood-boring grubs, insects, fruit'],['Special tool','Long fourth finger'],['Activity','Nocturnal']],
range:[],
points:[[143.0,-14.0,'Cape York'],[145.6,-17.2,'Wet Tropics']],
sections:[
{h:'Hunting grubs in wood',figs:['finger'],html:`
<p>Beetle larvae tunnel inside branches, out of reach of most animals. Striped possums listen and tap along branches, then bite into the wood with strong, forward-pointing incisors. They push their long fourth finger, which has a hooked claw, into the tunnel and drag the grub out, or use their long tongue. This kind of <span class="key">extractive foraging</span> gives access to rich food other animals cannot reach.</p>`},
{h:'A high-energy diet',figs:['diet'],html:`
<p>Rawlins and Handasyde (2002) found that insects made up most of the diet, with wood-boring larvae especially important. Insect larvae are rich in fat and protein, but they are scattered and take effort to extract, so possums travel through the canopy at night checking many branches. Fruit and some leaves fill in when insects are scarcer.</p>`},
{h:'Stripes and smell',html:`
<p>The bold stripes and strong odour resemble those of skunks in other parts of the world. They may warn predators that the possum is unpleasant to tackle. Striped possums are also fast and noisy climbers, leaping between branches with loud calls and crashing through the foliage.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Long fourth finger',text:'Hooks grubs out of tunnels.'},
{type:'Structural',title:'Chisel incisors',text:'Bite open wood.'},
{type:'Structural',title:'Long tongue',text:'Reaches into holes.'},
{type:'Behavioural',title:'Tapping and listening',text:'Finds hidden grubs.'},
{type:'Structural',title:'Bold stripes',text:'Warning colouration.'},
{type:'Physiological',title:'Strong odour',text:'May deter predators.'}
],
diagrams:[
{id:'finger',title:'Grub extraction',cap:'The possum bites into the branch and hooks a beetle larva out with its long fourth finger. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Extracting a grub">
<rect x="40" y="70" width="520" height="50" rx="20" class="ocf"/>
<path class="ln" d="M200,95 L420,95" stroke-dasharray="6 5"/>
<ellipse cx="430" cy="95" rx="20" ry="9" class="acf"/>
<text x="430" y="145" class="a" text-anchor="middle">Beetle larva</text>
<path class="ac" d="M150,30 L250,90 L400,92" fill="none" stroke-width="3"/>
<text x="110" y="25" class="b">Long fourth finger</text>
<text x="300" y="145" class="o" text-anchor="middle">Larva tunnel</text>
</svg>`},
{id:'diet',title:'What striped possums eat',cap:'Mostly insects, especially wood-boring larvae, with some fruit and leaves. After Rawlins &amp; Handasyde (2002). Simplified.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Diet composition">
<rect x="30" y="40" width="360" height="40" rx="8" class="acf"/><text x="210" y="65" class="a" text-anchor="middle">Insects (mostly larvae)</text>
<rect x="400" y="40" width="100" height="40" rx="8" class="blf"/><text x="450" y="65" class="b" text-anchor="middle">Fruit</text>
<rect x="510" y="40" width="60" height="40" rx="8" class="ocf"/>
<text x="540" y="105" class="o" text-anchor="middle">Leaves</text>
<text x="300" y="140" class="s" text-anchor="middle">Approximate share of diet</text>
</svg>`}
],
terms:[
['Extractive foraging','Getting food that is hidden inside a covering, such as grubs in wood, by breaking or probing into it.']
],
quiz:[
{q:'What does the striped possum use to pull grubs out of wood?',o:['Its tail','A long fourth finger','Its hind feet','A stick'],a:1,e:'Plus its long tongue.'},
{q:'What made up most of its diet in Rawlins and Handasyde (2002)?',o:['Leaves','Insects, especially larvae','Seeds','Fish'],a:1,e:'Wood-boring grubs were key.'},
{q:'What might the bold stripes and smell do?',o:['Attract prey','Warn predators','Keep it cool','Help it swim'],a:1,e:'Like skunks elsewhere.'}
],
refs:[
'Rawlins, D.R. &amp; Handasyde, K.A. (2002). The feeding ecology of the striped possum <i>Dactylopsila trivirgata</i> (Marsupialia: Petauridae) in far north Queensland, Australia. <i>Journal of Zoology</i> 257: 195–206.'
]
});
