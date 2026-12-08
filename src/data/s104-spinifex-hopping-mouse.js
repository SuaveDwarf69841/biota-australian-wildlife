SPECIES.push({
id:'spinifex-hopping-mouse',name:'Spinifex hopping mouse',sci:'Notomys alexis',group:'Placental mammals',family:'Muridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tiny desert hopper that can live on dry seeds without ever drinking.',
summary:'Spinifex hopping mice live in the sandy deserts of central and western Australia. They hop on long hind legs, spend the day in deep humid burrows and come out at night. MacMillen and Lee (1967) showed they can survive on dry seed alone with no drinking water, and later work found their urine is among the most concentrated known for any mammal (MacMillen &amp; Lee 1969).',
stats:[['Mass','~30–45 g'],['Water needs','Can survive without drinking'],['Max urine concentration','~9,000 mOsm/kg'],['Active','Night']],
range:[[[116,-22],[121,-20],[127,-19],[133,-19],[138,-21],[140,-25],[139,-29],[134,-30],[128,-29],[122,-28],[117,-26]]],
sections:[
{h:'Living without drinking',figs:['water'],html:`
<p>MacMillen &amp; Lee (1967) kept hopping mice on dry seed with no water and found they maintained body mass. They balance their water budget mainly with <span class="key">metabolic water</span> made when food is broken down, plus small amounts of water in the seed. Very little water is lost in faeces or urine.</p>`},
{h:'Super-concentrated urine',figs:['urine'],html:`
<p>MacMillen &amp; Lee (1969) measured urine of about 9,000 mOsm/kg, many times saltier than blood (about 300 mOsm/kg) and roughly seven times the human maximum. The kidney has a long inner medulla and an elongated <span class="key">renal papilla</span>, which lengthen the loops that build up a strong salt gradient. This lets the mouse remove waste while losing almost no water.</p>`},
{h:'Cool, humid burrows',html:`
<p>Spinifex hopping mice are <span class="key">nocturnal</span>. By day they shelter in deep burrows, where air is cooler and more humid than at the surface, reducing water lost by breathing. Their long hind legs allow fast <span class="key">bipedal</span> hops that cover open sand quickly between patches of cover.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Concentrated urine',text:'Among the highest of any mammal.'},
{type:'Physiological',title:'Metabolic water',text:'Water made from food.'},
{type:'Structural',title:'Long renal papilla',text:'Supports a strong kidney gradient.'},
{type:'Behavioural',title:'Night activity',text:'Avoids daytime heat.'},
{type:'Behavioural',title:'Deep burrows',text:'Cool, humid daytime shelter.'},
{type:'Structural',title:'Long hind legs',text:'Fast bipedal hopping.'}
],
diagrams:[
{id:'water',title:'A water budget without drinking',cap:'Water comes from food and metabolism; losses are kept low. After MacMillen &amp; Lee (1967). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Water budget">
<defs><marker id="shm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="230" y="70" width="140" height="60" rx="10" class="ocf"/><text x="300" y="105" class="o" text-anchor="middle">Mouse</text>
<rect x="20" y="30" width="160" height="44" rx="8" class="acf"/><text x="100" y="57" class="a" text-anchor="middle">Metabolic water</text>
<rect x="20" y="126" width="160" height="44" rx="8" class="acf"/><text x="100" y="153" class="a" text-anchor="middle">Water in seeds</text>
<path class="ac" d="M182,52 L226,85" marker-end="url(#shm)"/><path class="ac" d="M182,148 L226,115" marker-end="url(#shm)"/>
<text x="400" y="80" class="s">Tiny urine volume</text><text x="400" y="125" class="s">Dry faeces</text>
</svg>`},
{id:'urine',title:'Maximum urine concentration',cap:'Approximate maximum urine osmolality. Hopping mouse value from MacMillen &amp; Lee (1969); human value from standard physiology texts.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Urine concentration comparison">
<path class="ln" d="M110,30 L110,180 L560,180"/>
<rect x="160" y="170" width="100" height="10" class="blf"/><rect x="300" y="163" width="100" height="17" class="ocf"/><rect x="440" y="40" width="100" height="140" class="acf"/>
<text x="210" y="160" class="b" text-anchor="middle">300</text><text x="350" y="153" class="o" text-anchor="middle">~1,200</text><text x="490" y="32" class="a" text-anchor="middle">~9,000</text>
<text x="210" y="200" class="s" text-anchor="middle">Blood</text><text x="350" y="200" class="s" text-anchor="middle">Human urine</text><text x="490" y="200" class="s" text-anchor="middle">Hopping mouse</text>
</svg>`}
],
terms:[
['Renal papilla','The tip of the kidney\'s inner medulla, where concentrated urine drains into the renal pelvis.']
],
quiz:[
{q:'How do spinifex hopping mice get water?',o:['Drinking daily','Metabolic water and seeds','Dew on fur','Licking rocks'],a:1,e:'MacMillen & Lee (1967).'},
{q:'Roughly how concentrated can their urine be?',o:['~300 mOsm/kg','~1,200 mOsm/kg','~9,000 mOsm/kg','~50 mOsm/kg'],a:2,e:'MacMillen & Lee (1969).'},
{q:'Why shelter in burrows by day?',o:['Cooler and more humid','To store food only','To hibernate','To avoid rain'],a:0,e:'Reduces water loss.'}
],
refs:[
'MacMillen, R.E. &amp; Lee, A.K. (1967). Australian desert mice: independence of exogenous water. <i>Science</i> 158: 383–385.',
'MacMillen, R.E. &amp; Lee, A.K. (1969). Water metabolism of Australian hopping mice. <i>Comparative Biochemistry and Physiology</i> 28: 493–514.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
