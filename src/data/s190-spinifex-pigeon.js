SPECIES.push({
id:'spinifex-pigeon',name:'Spinifex pigeon',sci:'Geophaps plumifera',group:'Birds',family:'Columbidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A crested desert pigeon that keeps its cool on scorching rocky ranges.',
summary:'The spinifex pigeon is a small, rusty-coloured pigeon with a tall pointed crest and red facial skin, living among the spinifex and rocks of Australia\'s hot, arid north and centre. It feeds on the ground on seeds and must drink, yet it lives where summer air temperatures often exceed body temperature. Withers and Williams (1990) measured its metabolism and breathing and found it has an unusually low metabolic rate and handles heat very well, helping it save both energy and water.',
stats:[['Length','about 20–22 cm'],['Mass','about 80–100 g'],['Diet','Grass and herb seeds'],['Habitat','Rocky spinifex country']],
range:[],
points:[[118.6,-21.5,'Pilbara'],[127.5,-17.5,'Kimberley'],[133.9,-23.7,'Alice Springs'],[139.5,-20.7,'Mount Isa']],
sections:[
{h:'A low-energy lifestyle',figs:['bmr'],html:`
<p>Withers and Williams (1990) found that the spinifex pigeon's <span class="key">basal metabolic rate (BMR)</span> is well below that expected for a bird of its size. Producing less internal heat means less heat to get rid of in hot weather, and less food and water needed overall, an advantage where seeds and water can be patchy.</p>`},
{h:'Handling the heat',figs:['heat'],html:`
<p>In the same study, the pigeons coped with high air temperatures at little extra metabolic cost. When they do need to cool, birds lose heat by panting and <span class="key">evaporative cooling</span> from the airways. Pigeons rest in the shade of rocks and spinifex during the hottest hours and feed in the morning and late afternoon.</p>`},
{h:'Life in the spinifex',html:`
<p>Their rusty, barred plumage matches red rock and soil, giving good camouflage when they freeze. They run fast between clumps of spinifex rather than flying far, and live in small groups that visit rock pools and soaks to drink each day.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Low metabolic rate',text:'Less heat and water needed.'},
{type:'Physiological',title:'Heat tolerance',text:'Copes with high air temperatures.'},
{type:'Physiological',title:'Evaporative cooling',text:'Panting sheds heat.'},
{type:'Behavioural',title:'Shade seeking',text:'Rests through midday.'},
{type:'Structural',title:'Rust-coloured plumage',text:'Matches red rocks.'},
{type:'Behavioural',title:'Daily drinking',text:'Visits rock pools.'}
],
diagrams:[
{id:'bmr',title:'Lower than expected',cap:'The spinifex pigeon\'s basal metabolic rate is below that predicted for a bird of its size. Bar heights are illustrative, after Withers &amp; Williams (1990).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Metabolic rate comparison">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="45" width="100" height="125" rx="6" class="ocf"/>
<rect x="350" y="100" width="100" height="70" rx="6" class="acf"/>
<text x="220" y="35" class="o" text-anchor="middle">Expected</text>
<text x="400" y="90" class="a" text-anchor="middle">Spinifex pigeon</text>
<text x="310" y="192" class="s" text-anchor="middle">Basal metabolic rate</text>
</svg>`},
{id:'heat',title:'Ways to stay cool',cap:'Low heat production, tolerance of hot air, evaporative cooling and shade all reduce the cost of desert heat. Conceptual.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Pigeon cooling strategies">
<rect x="10" y="40" width="135" height="80" rx="14" class="acf"/><text x="77" y="75" class="a" text-anchor="middle">Low</text><text x="77" y="97" class="a" text-anchor="middle">metabolism</text>
<rect x="160" y="40" width="135" height="80" rx="14" class="ocf"/><text x="227" y="75" class="o" text-anchor="middle">Tolerates</text><text x="227" y="97" class="o" text-anchor="middle">hot air</text>
<rect x="310" y="40" width="135" height="80" rx="14" class="blf"/><text x="377" y="75" class="b" text-anchor="middle">Panting</text><text x="377" y="97" class="b" text-anchor="middle">when needed</text>
<rect x="460" y="40" width="130" height="80" rx="14" class="acf"/><text x="525" y="75" class="a" text-anchor="middle">Rests</text><text x="525" y="97" class="a" text-anchor="middle">in shade</text>
</svg>`}
],
terms:[
['Arid zone','The dry interior of Australia, where low, unreliable rainfall and high temperatures shape how plants and animals live.']
],
quiz:[
{q:'What did Withers and Williams (1990) find about the pigeon\'s metabolism?',o:['It is unusually high','It is lower than expected for its size','It is the same as a mammal\'s','It stops at night'],a:1,e:'A low BMR.'},
{q:'Why is a low metabolic rate useful in the desert?',o:['It makes feathers grow','Less heat to lose and less food and water needed','It helps swimming','It makes eggs bigger'],a:1,e:'Saves energy and water.'},
{q:'When are spinifex pigeons most active?',o:['At midday','Morning and late afternoon','Only at night','Only in rain'],a:1,e:'They rest in shade at midday.'}
],
refs:[
'Withers, P.C. &amp; Williams, J.B. (1990). Metabolic and respiratory physiology of an arid-adapted Australian bird, the spinifex pigeon. <i>Condor</i> 92: 961–969.'
]
});
