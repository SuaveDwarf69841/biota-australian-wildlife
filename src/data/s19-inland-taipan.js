SPECIES.push({
id:'inland-taipan',name:'Inland taipan',sci:'Oxyuranus microlepidotus',group:'Reptiles',family:'Elapidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The most toxic snake venom known in lab tests, matched to boom-and-bust rat prey in the cracking-clay plains.',
summary:'A shy elapid snake of the remote black-soil floodplains of the Channel Country, where Queensland meets South Australia. In standard mouse tests its venom is the most toxic of any snake. It feeds almost entirely on rodents, and changes colour with the seasons.',
stats:[['Length','~1.5–2 m (up to ~2.5 m)'],['Diet','mainly native rats'],['Venom','neurotoxic + procoagulant + myotoxic'],['Seasonal colour','darker in winter']],
range:[[[137,-23],[142.5,-23],[142.8,-28.6],[138,-29],[136.5,-26.5]]],
sections:[
{h:'Habitat: cracking clay plains',html:`
<p>Inland taipans live on the treeless, flat <b>black-soil (cracking clay) plains</b> and gibber country of the Channel Country. When these soils dry, they shrink and open deep cracks and holes. The cracks are the snake\'s shelter from heat and predators and the burrows of its main prey. Rainfall in this region is extremely variable, and the plains flood after big rains in the catchment.</p>`},
{h:'Diet: specialised on rats',html:`
<p>Inland taipans eat mammals almost exclusively, especially the <b>long-haired rat</b> (<i>Rattus villosissimus</i>), which undergoes huge population <span class="key">irruptions</span> after good seasons, as well as other native rodents. When rats are abundant, snakes feed heavily and lay down fat; when rats crash, snakes may go long periods with little food.</p>
<p>Hunting usually happens in the cracks and burrows, in confined spaces where a bitten rat could fight back. Inland taipans often strike repeatedly in quick succession and may hold the prey. A venom that acts extremely quickly and potently on mammals reduces the risk of injury to the snake and prevents the rat escaping deep into the crack network (Shine &amp; Covacevich 1983).</p>`},
{h:'Venom composition and action',figs:['venom'],html:`
<p>Inland taipan venom is a mixture with several actions:</p>
<ul><li><b>Presynaptic neurotoxin</b>: <span class="key">paradoxin</span>, a phospholipase A<sub>2</sub> complex, damages motor nerve terminals and stops acetylcholine release.</li>
<li><b>Postsynaptic neurotoxins</b> (three-finger toxins) block nicotinic acetylcholine receptors on the muscle.</li>
<li><b>Procoagulant</b>: a prothrombin activator converts prothrombin to thrombin, consuming clotting factors and causing <span class="key">venom-induced consumption coagulopathy</span> (blood that cannot clot).</li>
<li><b>Myotoxins</b> that break down skeletal muscle.</li></ul>
<p>Its lethality to mice is the highest of any snake tested (the median lethal dose, LD<sub>50</sub>, is extremely low). Note that LD<sub>50</sub> in mice is only one measure: actual danger to people also depends on venom yield, temperament and how often people are bitten. Inland taipans are reclusive and live far from people, and bites are very rare, mostly in people handling them. Treatment is with pressure immobilisation first aid and taipan antivenom.</p>`},
{h:'Seasonal colour change',figs:['colour'],html:`
<p>Inland taipans change colour with the seasons. In winter they are dark brown to almost black, especially on the head; in summer they are much paler, light brown to olive. Darker skin absorbs more solar radiation, so a dark snake basking at a burrow entrance in cool weather warms faster, while a paler snake reduces heat gain in summer. This is an example of <span class="key">thermal melanism</span> used seasonally. The dark head can be warmed while the body stays in the crack.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction and conservation',html:`
<p>Inland taipans lay eggs (oviparous), typically 10–20 per clutch, in deep cracks or abandoned burrows. Clutch frequency depends on food supply. The species is listed as Least Concern, but it occupies a small, specialised habitat. Grazing pressure and changes to flooding regimes could affect rat populations, and so the snakes.</p>`}
],
adaptations:[
{type:'Physiological',title:'Ultra-potent mammal-targeted venom',text:'Rapidly subdues rodents in confined burrows where they could retaliate.'},
{type:'Physiological',title:'Multi-action venom',text:'Neurotoxins, procoagulants and myotoxins act together.'},
{type:'Behavioural',title:'Rapid multiple strikes',text:'Several quick bites deliver venom before the rat can bite back.'},
{type:'Physiological',title:'Seasonal colour change',text:'Darker in winter for faster warming, paler in summer to reduce heat gain.'},
{type:'Behavioural',title:'Crack-dwelling',text:'Soil cracks provide thermal refuge and access to prey.'},
{type:'Physiological',title:'Fat storage in boom years',text:'Heavy feeding during rat irruptions carries snakes through crashes.'}
],
diagrams:[
{id:'venom',title:'Where taipan neurotoxins act',cap:'At the neuromuscular junction, presynaptic toxin (paradoxin) damages the nerve terminal and stops acetylcholine release; postsynaptic toxins block acetylcholine receptors on the muscle. Both cause paralysis. Procoagulant toxins act separately on blood clotting.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Neuromuscular junction toxin sites">
<path class="lnf" d="M80,20 L80,120 C80,160 140,170 300,170 C460,170 520,160 520,120 L520,20"/><text x="90" y="45" class="h">Motor nerve terminal</text>
${[160,220,280,340,400].map(x=>`<circle cx="${x}" cy="120" r="12" class="acf"/>`).join('')}<text x="160" y="90" class="a">ACh vesicles</text>
<rect x="420" y="70" width="90" height="34" rx="8" class="ocf"/><text x="428" y="92" class="o" style="font-size:12px">Paradoxin</text>
<rect x="40" y="210" width="520" height="50" rx="12" fill="rgba(127,184,255,.12)" stroke="var(--ac2)"/><text x="60" y="245" class="b">Muscle membrane</text>
${[200,250,300,350,400].map(x=>`<path d="M${x-10},210 l0,-12 l20,0 l0,12" stroke="var(--ac2)" fill="none" stroke-width="2"/>`).join('')}
<text x="60" y="195" class="s">ACh receptors</text>
${[250,350].map(x=>`<circle cx="${x}" cy="196" r="6" fill="var(--oc)"/>`).join('')}<text x="420" y="198" class="o">Postsynaptic toxins block</text>
</svg>`},
{id:'colour',title:'Seasonal colour cycle',cap:'Schematic. Inland taipans darken in the cooler months and become paler in the hotter months, changing how much solar radiation they absorb while basking.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Seasonal colour change">
${['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=>{const d=Math.cos((i-6)/12*2*Math.PI);const l=Math.round(70+((1-((d+1)/2))*120));return `<rect x="${30+i*46}" y="40" width="40" height="110" rx="8" fill="rgb(${l+40},${l+15},${l-20})"/><text x="${50+i*46}" y="172" text-anchor="middle" class="s">${m}</text>`}).join('')}
<text x="30" y="26" class="o">Summer: pale</text><text x="260" y="26" class="h">Winter: dark</text><text x="470" y="26" class="o">Summer: pale</text>
<text x="30" y="205" class="s">Dark absorbs more solar radiation for faster warming in cool weather</text>
</svg>`}
],
terms:[
['Elapid','A snake of the family Elapidae, with fixed front fangs; includes taipans, brown snakes and cobras.'],
['LD<sub>50</sub>','The dose that kills half of a test population; a measure of acute toxicity.'],
['Presynaptic neurotoxin','A toxin that acts on the nerve terminal, usually blocking neurotransmitter release.'],
['Postsynaptic neurotoxin','A toxin that blocks neurotransmitter receptors on the target cell.'],
['Venom-induced consumption coagulopathy','Depletion of clotting factors by procoagulant venom toxins, leaving blood unable to clot.'],
['Thermal melanism','Darker colouration that increases absorption of solar radiation to aid warming.'],
['Irruption','A sudden, large increase in an animal population.']
],
quiz:[
{q:'What is the inland taipan\'s main prey?',o:['Frogs','Lizards','Native rats, especially the long-haired rat','Birds'],a:2,e:'It is a mammal specialist.'},
{q:'Why might ultra-fast-acting venom benefit the inland taipan?',o:['It hunts fish','Prey caught in tight burrows could otherwise fight back or escape','It eats plants','It never bites'],a:1,e:'Rapid immobilisation reduces risk to the snake.'},
{q:'What does paradoxin do?',o:['Blocks ACh receptors on muscle','Damages the nerve terminal and stops ACh release','Clots blood','Digests muscle'],a:1,e:'It is a presynaptic phospholipase A2 neurotoxin.'},
{q:'Why do inland taipans darken in winter?',o:['Camouflage in snow','Darker skin absorbs more solar radiation for faster warming','To attract mates','Because of moulting only'],a:1,e:'Seasonal thermal melanism.'}
],
refs:[
'Shine, R. &amp; Covacevich, J. (1983). Ecology of highly venomous snakes: the Australian genus <i>Oxyuranus</i> (Elapidae). <i>Journal of Herpetology</i> 17: 60–69.',
'Fohlman, J. (1979). Comparison of two highly toxic Australian snake venoms: the taipan (<i>Oxyuranus scutellatus</i>) and the fierce snake (<i>Parademansia microlepidotus</i>). <i>Toxicon</i> 17: 170–172.',
'White, J. (2013). <i>A Clinician\'s Guide to Australian Venomous Bites and Stings</i>. CSL Ltd / Department of Health.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.',
'Shine, R. (1991). <i>Australian Snakes: A Natural History</i>. Reed Books.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Oxyuranus%20microlepidotus">Atlas of Living Australia</a>.'
]
});
