SPECIES.push({
id:'eastern-quoll',name:'Eastern quoll',sci:'Dasyurus viverrinus',group:'Mammals',family:'Dasyuridae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A spotted, cat-sized marsupial predator that now survives in the wild mainly in Tasmania.',
summary:'The eastern quoll is a nocturnal marsupial carnivore with white spots on its body but not on its tail. It comes in two colour forms, fawn and black. Once widespread in south-eastern mainland Australia, it disappeared from the mainland in the twentieth century and now survives mainly in Tasmania, where foxes never became established. Tasmanian numbers then fell sharply in the early 2000s. Fancourt et al. (2015) linked that decline to a run of unfavourable weather. Reintroduced populations now live in fenced reserves on the mainland.',
stats:[['Body mass','about 0.7–2 kg'],['Activity','Nocturnal'],['Diet','Insects, small mammals, carrion'],['Colour forms','Fawn and black']],
range:[],
points:[[147.0,-42.0,'Tasmania'],[149.2,-35.2,'Mulligans Flat (ACT)']],
sections:[
{h:'A small night hunter',html:`
<p>Eastern quolls forage at night, mostly on the ground, eating insects and other invertebrates, small mammals, birds and carrion. They shelter by day in dens, burrows or hollow logs. Their spotted coat appears in a fawn form and a black form, a striking case of <span class="key">colour polymorphism</span> within one population. Unlike the larger spotted-tailed quoll, the eastern quoll has no spots on its tail.</p>`},
{h:'A sudden decline in Tasmania',figs:['decline'],html:`
<p>Fancourt et al. (2015) analysed long-term spotlight counts across Tasmania. They detected a clear changepoint in 2003, when mean sightings fell from about 56 to 31 per survey. In 2001–2003, winter minimum temperatures were warmer than usual and the wettest quarter of the year was wetter. The authors suggested that this weather reduced breeding success or survival. Numbers did not recover after 2005 even when weather returned to normal, which suggests that other pressures kept the population low.</p>`},
{h:'Why foxes matter',figs:['foxes'],html:`
<p>Red foxes and cats are thought to have contributed to the mainland loss of the eastern quoll. Tasmania lacked established foxes, which helped the species survive there. Ecologists also discuss <span class="key">mesopredator release</span>: when a larger predator declines, smaller predators such as cats can become more common and put more pressure on native mammals. Fenced reintroductions on the mainland aim to give quolls predator-free space to breed.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Nocturnal foraging',text:'Hunts at night on the ground.'},
{type:'Behavioural',title:'Den use',text:'Shelters in burrows and logs by day.'},
{type:'Structural',title:'Spotted coat',text:'Fawn and black colour forms.'},
{type:'Behavioural',title:'Generalist diet',text:'Insects, small vertebrates and carrion.'},
{type:'Structural',title:'Carnivore teeth',text:'Sharp teeth for flesh and insects.'},
{type:'Physiological',title:'Seasonal breeding',text:'Young born once a year in winter.'}
],
diagrams:[
{id:'decline',title:'A changepoint in sightings',cap:'Mean spotlight sightings dropped from about 56 to 31 after a changepoint in 2003. After Fancourt et al. (2015). Simplified.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Eastern quoll decline">
<path class="ln" d="M60,30 L60,180 L570,180"/>
<text x="50" y="40" class="s" text-anchor="end">60</text><text x="50" y="180" class="s" text-anchor="end">0</text>
<path class="ac" d="M60,49 L320,49" stroke-width="4"/>
<path class="ac" d="M320,107 L560,107" stroke-width="4"/>
<path class="ln" d="M320,30 L320,180" stroke-dasharray="5 5"/>
<text x="190" y="40" class="a" text-anchor="middle">about 56</text>
<text x="440" y="98" class="a" text-anchor="middle">about 31</text>
<text x="320" y="202" class="o" text-anchor="middle">2003 changepoint</text>
<text x="180" y="150" class="s" text-anchor="middle">Weather 2001–03: warmer winters, wetter</text>
</svg>`},
{id:'foxes',title:'Where eastern quolls persisted',cap:'Quolls were lost from mainland areas with foxes and persisted in fox-free Tasmania. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Fox presence and quoll survival">
<defs><marker id="eqa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="40" width="240" height="100" rx="12" class="ocf"/>
<text x="150" y="80" class="o" text-anchor="middle">Mainland: foxes</text><text x="150" y="108" class="s" text-anchor="middle">quolls lost</text>
<rect x="330" y="40" width="240" height="100" rx="12" class="acf"/>
<text x="450" y="80" class="a" text-anchor="middle">Tasmania: no foxes</text><text x="450" y="108" class="s" text-anchor="middle">quolls persisted</text>
<path class="ac" d="M272,90 L326,90" marker-end="url(#eqa)"/>
</svg>`}
],
terms:[
['Changepoint','A point in a time series where the average level shifts abruptly.']
],
quiz:[
{q:'Where do wild eastern quolls mainly survive?',o:['Western Australia','Tasmania','Cape York','Kangaroo Island'],a:1,e:'They were lost from the mainland.'},
{q:'When did Fancourt et al. (2015) detect a changepoint?',o:['1963','2003','1990','2015'],a:1,e:'Sightings fell from about 56 to 31.'},
{q:'Which feature separates the eastern quoll from the spotted-tailed quoll?',o:['No spots on the tail','It has no spots','It is larger','It lays eggs'],a:0,e:'Spots on body only.'}
],
refs:[
'Fancourt, B.A., Bateman, B.L., VanDerWal, J., Nicol, S.C., Hawkins, C.E., Jones, M.E. &amp; Johnson, C.N. (2015). Testing the role of climate change in species decline: is the eastern quoll a victim of a change in the weather? <i>PLoS ONE</i> 10: e0129420.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
