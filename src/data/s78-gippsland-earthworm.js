SPECIES.push({
id:'gippsland-earthworm',name:'Giant Gippsland earthworm',sci:'Megascolides australis',group:'Invertebrates',family:'Megascolecidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'An earthworm usually about a metre long that gurgles in its burrow and rarely sees daylight.',
summary:'The giant Gippsland earthworm is one of the largest earthworms in the world, typically about 1 m long and up to about 3 m when stretched. It lives only in a small area of the Bass River valley in South Gippsland, Victoria, in deep, moist clay soils along creek banks and slopes. It spends almost its whole life in permanent burrows, feeding on roots and organic matter, and breeds very slowly. People often detect it by the gurgling sound it makes as it moves.',
stats:[['Length','~1 m (up to ~3 m extended)'],['Mass','~200 g'],['Egg capsule','~4–7 cm, ~12 months to hatch'],['Maturity','~5 years']],
range:[[[145.4,-38.25],[145.95,-38.3],[146.0,-38.55],[145.5,-38.6]]],
points:[[145.65,-38.42,'Bass River valley']],
sections:[
{h:'A long body built for burrowing',figs:['burrow'],html:`
<p>Earthworms move using a <span class="key">hydrostatic skeleton</span>: fluid-filled body segments surrounded by circular and longitudinal muscles. Contracting circular muscles makes a segment long and thin; contracting longitudinal muscles makes it short and fat. Waves of these changes, called <span class="key">peristalsis</span>, push the worm through its burrow, while tiny bristles anchor segments in place.</p>
<p>Giant Gippsland earthworms live in burrows often around half a metre deep. Their skin must stay moist because they breathe through it, so they need permanently damp soil.</p>`},
{h:'Slow life in wet clay',figs:['life'],html:`
<p>Van Praagh (1992) studied the species\' biology. Breeding occurs mainly in the warmer months. Large egg capsules, about 4–7 cm long, are laid in the burrows and take around a year to hatch, producing young about 20 cm long. Worms take several years to mature. This slow <span class="key">life history</span> means populations recover very slowly from disturbance.</p>
<p>Because the worms live in small, isolated colonies in particular soils, ploughing, drainage changes and heavy machinery can destroy whole colonies.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Hydrostatic skeleton',text:'Fluid-filled segments allow powerful burrowing.'},
{type:'Behavioural',title:'Permanent burrows',text:'Spend almost all of life underground.'},
{type:'Physiological',title:'Skin breathing',text:'Gas exchange through moist skin.'},
{type:'Structural',title:'Large egg capsules',text:'Protect developing young for about a year.'},
{type:'Physiological',title:'Slow growth and maturity',text:'Years to reach breeding age.'},
{type:'Structural',title:'Segment bristles',text:'Anchor the body while other segments push forward.'}
],
diagrams:[
{id:'burrow',title:'Moving by peristalsis',cap:'Circular muscles squeeze segments long and thin; longitudinal muscles shorten them; waves of change push the worm forward while bristles grip the burrow. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Earthworm peristalsis">
<defs><marker id="gew" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="60" width="560" height="80" rx="40" class="lnf"/>
${Array.from({length:14},(_,i)=>{const fat=(i>=4&&i<=7);return `<rect x="${50+i*36}" y="${fat?72:88}" width="32" height="${fat?56:24}" rx="${fat?14:10}" class="ocf"/>`}).join('')}
<path class="ac" d="M460,40 L560,40" marker-end="url(#gew)"/><text x="510" y="30" class="a" text-anchor="middle">Direction</text>
<text x="250" y="165" class="o" text-anchor="middle">Short, fat segments anchor</text>
<text x="450" y="165" class="s" text-anchor="middle">Long, thin segments extend</text>
</svg>`},
{id:'life',title:'A slow life cycle',cap:'Egg capsules laid in burrows take about 12 months to hatch, and young take several years to mature. After Van Praagh (1992). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Earthworm life cycle">
<defs><marker id="gex" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="160" height="56" rx="10" class="ocf"/><text x="100" y="103" class="o" text-anchor="middle">Egg capsule</text>
<rect x="220" y="70" width="160" height="56" rx="10" class="acf"/><text x="300" y="103" class="a" text-anchor="middle">Hatchling ~20 cm</text>
<rect x="420" y="70" width="160" height="56" rx="10" class="blf"/><text x="500" y="103" class="b" text-anchor="middle">Adult</text>
<path class="ac" d="M182,98 L216,98" marker-end="url(#gex)"/><path class="ac" d="M382,98 L416,98" marker-end="url(#gex)"/>
<text x="200" y="155" class="s" text-anchor="middle">~12 months</text><text x="400" y="155" class="s" text-anchor="middle">several years</text>
</svg>`}
],
terms:[
['Hydrostatic skeleton','Support provided by fluid under pressure in a body cavity, acted on by muscles.'],
['Peristalsis','Waves of muscle contraction that move along a tube or body.'],
['Life history','The pattern of growth, reproduction and survival over an organism\'s lifetime.']
],
quiz:[
{q:'How does an earthworm move?',o:['With legs','By waves of muscle contraction (peristalsis)','By cilia','By jet propulsion'],a:1,e:'Acting on a hydrostatic skeleton.'},
{q:'Why must the earthworm\'s soil stay moist?',o:['For food','It breathes through its skin','To cool down','To lay eggs only'],a:1,e:'Gas exchange needs moist skin.'},
{q:'How long do egg capsules take to hatch?',o:['1 week','About 12 months','5 years','1 day'],a:1,e:'Van Praagh (1992).'}
],
refs:[
'Van Praagh, B.D. (1992). Observations on the biology of the giant Gippsland earthworm <i>Megascolides australis</i> McCoy, 1878. <i>Soil Biology and Biochemistry</i> 24: 1463–1467.',
'Van Praagh, B.D., Yen, A.L. &amp; Rosengren, N. (2007). The conservation of the giant Gippsland earthworm <i>Megascolides australis</i>. <i>The Victorian Naturalist</i> 124: 249–253.'
]
});
