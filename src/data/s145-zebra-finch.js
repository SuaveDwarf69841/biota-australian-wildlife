SPECIES.push({
id:'zebra-finch',name:'Zebra finch',sci:'Taeniopygia castanotis',group:'Birds',family:'Estrildidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tiny desert finch that breeds the moment rain falls and learns its song from dad.',
summary:'The zebra finch is a small seed-eating bird found across most of inland Australia. It is one of the best-studied birds in the world. Zann (1996) brought together decades of field and laboratory work showing how it copes with the arid zone: it eats dry grass seeds, survives on little water, and can start breeding soon after rain whenever food is available. Young males learn their song by copying an adult male, usually their father, during a short window early in life.',
stats:[['Mass','about 12 g'],['Diet','Grass seeds'],['Breeding','Opportunistic, after rain'],['Pair bond','Usually lifelong']],
range:[],
points:[[120.0,-24.0,'WA inland'],[133.9,-23.7,'Central Australia'],[140.0,-30.0,'Inland SA'],[146.0,-24.0,'Inland Qld']],
sections:[
{h:'Life on dry seeds',figs:['water'],html:`
<p>Zebra finches eat mostly fallen grass seeds, which contain very little water. Zann (1996) summarised studies showing they lose little water through their droppings and breath, and can survive long periods of water shortage. They usually stay within flying distance of water and drink often, and like some pigeons they can drink by sucking water up rather than tipping their heads back to swallow.</p>`},
{h:'Breeding when it rains',figs:['breed'],html:`
<p>In the arid zone, the timing of rain is unpredictable. Zebra finches practise <span class="key">opportunistic breeding</span>: pairs stay together and in breeding condition through much of the year, and start nesting soon after rain triggers a flush of grass seed. Zann (1996) noted that young can breed at a very early age, often within a few months of hatching, so populations can grow quickly in good seasons.</p>`},
{h:'Learning to sing',html:`
<p>Only male zebra finches sing. A young male listens to an adult tutor, usually his father, and memorises the song during a sensitive period in his first weeks. He then practises, gradually matching his own song to the memory. Once he reaches adulthood his song becomes fixed. This makes zebra finches a key model for how learning shapes the brain.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Water saving',text:'Low water loss on dry seeds.'},
{type:'Behavioural',title:'Suction drinking',text:'Sucks water up quickly.'},
{type:'Behavioural',title:'Opportunistic breeding',text:'Nests soon after rain.'},
{type:'Physiological',title:'Early maturity',text:'Can breed within months.'},
{type:'Behavioural',title:'Song learning',text:'Males copy an adult tutor.'},
{type:'Behavioural',title:'Lifelong pairs',text:'Ready to breed together quickly.'}
],
diagrams:[
{id:'water',title:'A small water budget',cap:'Water comes from drinking, seeds and metabolism; losses are kept low. After Zann (1996). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Zebra finch water budget">
<defs><marker id="zbf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="20" width="150" height="40" rx="10" class="acf"/><text x="95" y="45" class="a" text-anchor="middle">Drinking</text>
<rect x="20" y="75" width="150" height="40" rx="10" class="acf"/><text x="95" y="100" class="a" text-anchor="middle">Seeds</text>
<rect x="20" y="130" width="150" height="40" rx="10" class="acf"/><text x="95" y="155" class="a" text-anchor="middle">Metabolic water</text>
<rect x="240" y="70" width="120" height="50" rx="12" class="ocf"/><text x="300" y="100" class="o" text-anchor="middle">Finch</text>
<path class="ac" d="M172,40 L236,85" marker-end="url(#zbf)"/><path class="ac" d="M172,95 L236,95" marker-end="url(#zbf)"/><path class="ac" d="M172,150 L236,105" marker-end="url(#zbf)"/>
<text x="390" y="85" class="s">Dry droppings</text>
<text x="390" y="110" class="s">Low losses in breath</text>
</svg>`},
{id:'breed',title:'Rain to fledglings',cap:'Rain brings green grass and seed, and ready pairs begin nesting quickly. After Zann (1996). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Opportunistic breeding sequence">
<defs><marker id="zbg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Rain</text><text x="100" y="102" class="s" text-anchor="middle">unpredictable</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="acf"/><text x="300" y="80" class="a" text-anchor="middle">Seed flush</text><text x="300" y="102" class="s" text-anchor="middle">grasses set seed</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="ocf"/><text x="500" y="80" class="o" text-anchor="middle">Nesting</text><text x="500" y="102" class="s" text-anchor="middle">pairs already ready</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#zbg)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#zbg)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'What triggers zebra finch breeding in the arid zone?',o:['Day length only','Rain and a flush of seed','Snow','The full moon'],a:1,e:'Opportunistic breeding.'},
{q:'Who usually teaches a young male his song?',o:['His mother','An adult male tutor, usually his father','No one: it is innate','Other species'],a:1,e:'Song is learned early.'},
{q:'What do zebra finches mainly eat?',o:['Insects','Grass seeds','Nectar','Fruit'],a:1,e:'Zann (1996).'}
],
refs:[
'Zann, R.A. (1996). <i>The Zebra Finch: A Synthesis of Field and Laboratory Studies</i>. Oxford University Press, Oxford.'
]
});
