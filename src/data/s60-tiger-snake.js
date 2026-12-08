SPECIES.push({
id:'tiger-snake',name:'Tiger snake',sci:'Notechis scutatus',group:'Reptiles',family:'Elapidae',
iucn:'Least Concern',epbc:'Not listed (some island forms listed by states)',
tagline:'A cold-tolerant venomous snake whose island populations grow bigger heads to swallow bigger prey.',
summary:'Tiger snakes live in the cool, wet south of Australia, from south-west Western Australia to south-east Queensland and Tasmania, and on many offshore islands. They often hunt frogs around wetlands. Their venom is strongly neurotoxic and coagulant. Island populations vary enormously in body size, and experiments by Aubret, Shine and Bonnet (2004) showed that head size responds to the size of prey eaten while young, a clear example of adaptive developmental plasticity.',
stats:[['Length','usually ~1–1.5 m'],['Birth','live young'],['Main prey','frogs; chicks on some islands'],['Climate','cool temperate']],
range:[[[114.8,-31],[116.5,-31.5],[118.5,-34.3],[117,-35.1],[115,-34.3]],[[137.5,-35],[139,-34.5],[141,-35],[143.5,-34],[146,-33.5],[148.5,-31.5],[150.5,-28],[153.2,-27.5],[153.6,-29],[152.5,-32.5],[151,-34],[150,-37],[147.5,-38],[145,-38.8],[142,-38.4],[140,-38],[138.5,-35.8]],[[144.6,-40.6],[148.3,-40.9],[148.3,-42.2],[147.2,-43.5],[145.2,-42.4]]],
sections:[
{h:'Built for the cool south',html:`
<p>Tiger snakes are active at lower body temperatures than many other Australian elapids. They bask in the morning to warm up and can remain active in cool, cloudy weather, which suits temperate wetlands, highlands and Tasmania. Like other snakes in cold climates, they are <span class="key">viviparous</span>: females carry developing young in the body, where basking keeps them warm, and give birth to live young rather than laying eggs in cold soil.</p>`},
{h:'Heads shaped by dinner',figs:['plastic'],html:`
<p>On some islands, tiger snakes feed mainly on large seabird chicks; elsewhere they eat small prey. Aubret et al. (2004) raised newborn snakes from two populations on either large or small prey. Snakes fed large prey grew relatively larger jaws. Part of the difference between populations was genetic, but part was a direct response to diet: <span class="key">phenotypic plasticity</span>. The plastic response was larger in the island population that eats big prey.</p>
<p>Because a snake swallows prey whole, the width of its <span class="key">gape</span> sets the largest meal it can take. Plasticity lets each snake match its jaws to the food actually available.</p>`},
{h:'Venom',figs:['venom'],html:`
<p>Tiger snake venom is rich in <span class="key">neurotoxin</span> components. Presynaptic toxins block the release of acetylcholine at nerve–muscle junctions, causing paralysis, along with procoagulant toxins that consume clotting factors and muscle-damaging myotoxins. Frogs and small vertebrates are subdued quickly. Bites to people are treated with tiger snake antivenom.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Cold tolerance',text:'Active at lower body temperatures than many elapids.'},
{type:'Physiological',title:'Live birth',text:'Embryos are kept warm inside the basking mother.'},
{type:'Structural',title:'Plastic jaw size',text:'Jaws grow larger when young snakes eat large prey.'},
{type:'Physiological',title:'Neurotoxic venom',text:'Paralyses prey by blocking nerve signals to muscles.'},
{type:'Behavioural',title:'Basking',text:'Morning basking raises body temperature for activity.'},
{type:'Behavioural',title:'Wetland foraging',text:'Hunts frogs around swamps and creeks.'}
],
diagrams:[
{id:'plastic',title:'Jaw size depends on diet',cap:'Newborn snakes raised on large prey developed relatively larger jaws than siblings raised on small prey; the effect was stronger in the island population that naturally eats large prey. After Aubret, Shine &amp; Bonnet (2004). Schematic, not real data.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Plasticity in jaw size">
<path class="ln" d="M90,30 L90,200 L560,200"/>
<text x="40" y="120" class="s" text-anchor="middle" transform="rotate(-90 40 120)">Relative jaw size</text>
<text x="200" y="225" class="s" text-anchor="middle">Small prey</text><text x="440" y="225" class="s" text-anchor="middle">Large prey</text>
<path class="oc" d="M200,120 L440,50" stroke-width="3"/><circle cx="200" cy="120" r="6" fill="var(--oc)"/><circle cx="440" cy="50" r="6" fill="var(--oc)"/>
<path class="bl" d="M200,170 L440,140" stroke-width="3"/><circle cx="200" cy="170" r="6" fill="var(--ac2)"/><circle cx="440" cy="140" r="6" fill="var(--ac2)"/>
<text x="455" y="46" class="o">Island (big prey)</text>
<text x="455" y="145" class="b">Mainland</text>
</svg>`},
{id:'venom',title:'Where the neurotoxin acts',cap:'Presynaptic neurotoxins damage the nerve terminal so acetylcholine is not released; without this signal the muscle cannot contract. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Neurotoxin at the neuromuscular junction">
<defs><marker id="tsn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="blf" d="M40,60 L250,60 Q300,60 300,110 Q300,160 250,160 L40,160 Z"/><text x="150" y="115" class="b" text-anchor="middle">Nerve terminal</text>
${[0,1,2].map(i=>`<circle cx="${270}" cy="${85+i*25}" r="6" class="acf"/>`).join('')}
<rect x="340" y="50" width="220" height="120" rx="12" class="lnf"/><text x="450" y="115" class="s" text-anchor="middle">Muscle fibre</text>
<path class="ac" d="M290,110 L334,110" marker-end="url(#tsn)" stroke-dasharray="4 4"/>
<text x="318" y="40" class="a" text-anchor="middle">Acetylcholine</text>
<path class="oc" d="M200,195 L262,150" stroke-width="2"/><text x="200" y="212" class="o" text-anchor="middle">Toxin blocks release</text>
</svg>`}
],
terms:[
['Viviparous','Giving birth to live young that developed inside the mother\'s body.'],
['Phenotypic plasticity','The ability of one genotype to produce different traits in different environments.'],
['Gape','The maximum width a mouth can open; in snakes it limits the largest prey that can be swallowed.'],
['Neurotoxin','A toxin that disrupts the nervous system, for example by blocking signals between nerves and muscles.']
],
quiz:[
{q:'What did Aubret et al. (2004) find?',o:['Jaw size is fixed at birth','Jaws grew larger on a diet of large prey','Venom changed with diet','Island snakes were smaller'],a:1,e:'Adaptive developmental plasticity.'},
{q:'Why is live birth useful in cold climates?',o:['Fewer young needed','Embryos stay warm in the basking mother','Eggs are too large','It avoids predators of adults'],a:1,e:'Cold soil would slow development.'},
{q:'How do presynaptic neurotoxins paralyse prey?',o:['Dissolve muscle','Stop acetylcholine release','Clot blood','Block oxygen'],a:1,e:'Muscles receive no signal.'}
],
refs:[
'Aubret, F., Shine, R. &amp; Bonnet, X. (2004). Adaptive developmental plasticity in snakes. <i>Nature</i> 431: 261–262.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing, Melbourne.',
'White, J. (2013). <i>A Clinician\'s Guide to Australian Venomous Bites and Stings</i>. CSL Ltd, Melbourne.'
]
});
