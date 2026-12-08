SPECIES.push({
id:'lyrebird',name:'Superb lyrebird',sci:'Menura novaehollandiae',group:'Birds',family:'Menuridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The forest\'s great mimic, which sings other birds\' songs in a choreographed dance and digs over the forest floor.',
summary:'The superb lyrebird is a large, ground-dwelling songbird of the wet forests of south-eastern Australia, from south-east Queensland to Victoria (and introduced to Tasmania). Males are famous for their elaborate tail and for winter courtship displays packed with accurate imitations of other species. Both sexes forage by raking through leaf litter and soil, which reshapes the forest floor.',
stats:[['Length','male ~80–100 cm incl. tail'],['Mass','~0.9–1.1 kg'],['Clutch','one egg'],['Display season','winter']],
range:[[[152.4,-26.5],[153.2,-28.2],[152.7,-30.8],[152,-32.6],[151,-33.9],[150.3,-35.6],[149.9,-37.5],[148,-37.7],[146.5,-38.4],[145.4,-38],[145.8,-37.3],[147.6,-36.8],[148.5,-35.2],[149.6,-33.4],[150.6,-31],[151.5,-28.8],[151.8,-26.8]],[[145.5,-41.2],[147.2,-41.4],[147.5,-42.9],[146.2,-43.1],[145.4,-42.2]]],
sections:[
{h:'A master of vocal mimicry',figs:['repertoire'],html:`
<p>Lyrebirds are <span class="key">oscine songbirds</span>, which learn their songs from others rather than inheriting them. The male\'s winter song is mostly <span class="key">vocal mimicry</span>: accurate copies of other birds such as kookaburras, pied currawongs, whipbirds and rosellas, delivered in a fairly fixed order along with the lyrebird\'s own sounds. Young males learn this repertoire mainly from older lyrebirds, not directly from the species being copied, so local mimicry "dialects" are passed down.</p>
<p>The <span class="key">syrinx</span>, the bird\'s sound-producing organ where the trachea divides, gives fine independent control of two sound sources. This helps lyrebirds reproduce complex calls, including two-part calls of some species.</p>
<p>Females also sing and mimic, mainly when defending the nest area, as described by Dalziell and Welbergen (2016).</p>`},
{h:'Song and dance together',html:`
<p>A displaying male clears a small mound in the forest, then spreads his tail forward over his head and back, a shimmering veil of fine filamentary feathers. Dalziell and colleagues (2013) showed that particular song types are matched to particular dance movements, a choreography reminiscent of human dance. In 2021 they also found that males imitate the sound of a mixed flock of small birds mobbing a predator, an <span class="key">acoustic illusion</span> produced especially when a female tries to leave during courtship.</p>`},
{h:'Gardener of the forest floor',figs:['engineer'],html:`
<p>Lyrebirds feed on invertebrates in the leaf litter and topsoil, scratching with very large, powerful feet and long claws. A study in the Central Highlands of Victoria estimated that they displace on average around 155 tonnes of litter and soil per hectare per year, more than any other digging animal measured (Maisey et al. 2021).</p>
<p>This makes the lyrebird an <span class="key">ecosystem engineer</span>: by turning over litter, it speeds decomposition, buries litter that would otherwise fuel fires, alters seedling establishment and creates bare patches used by other species.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding',html:`
<p>Lyrebirds breed in winter. The female alone builds a large domed nest of sticks on the ground, a stump or a ledge, lays a single egg, incubates it for about seven weeks and raises the chick. The long incubation and single-egg clutch are unusual among songbirds and mean slow population growth.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Learned vocal mimicry',text:'Males learn accurate copies of other species\' calls from older lyrebirds.'},
{type:'Structural',title:'Complex syrinx',text:'Fine control of two sound sources at the base of the trachea.'},
{type:'Behavioural',title:'Choreographed display',text:'Specific dance moves are matched to specific song types.'},
{type:'Structural',title:'Lyre-shaped tail',text:'Long, modified tail feathers thrown forward over the head in display.'},
{type:'Structural',title:'Powerful digging feet',text:'Large feet and claws rake through litter and soil for invertebrates.'},
{type:'Behavioural',title:'Ecosystem engineering',text:'Foraging turns over large volumes of litter and soil.'}
],
diagrams:[
{id:'repertoire',title:'A male\'s winter song (schematic)',cap:'A male\'s song is a sequence of mimicked calls of other species, delivered in a fairly consistent order with the lyrebird\'s own song types. The species shown are examples commonly copied. Schematic, not a recording.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Lyrebird mimicry sequence">
<line class="ln" x1="30" y1="160" x2="570" y2="160"/>
${[['acf',30],['blf',120],['ocf',210],['lnf',300],['blf',390],['acf',480]].map(([c,x],i)=>`<rect x="${x}" y="${100+(i%2)*10}" width="80" height="${40-(i%2)*10}" rx="6" class="${c}"/>`).join('')}
<text x="70" y="88" class="a" text-anchor="middle">Kookaburra</text><text x="160" y="200" class="b" text-anchor="middle">Currawong</text>
<text x="250" y="88" class="o" text-anchor="middle">Whipbird</text><text x="340" y="200" class="s" text-anchor="middle">Own song</text>
<text x="430" y="88" class="b" text-anchor="middle">Rosella</text><text x="520" y="200" class="a" text-anchor="middle">Mob flock</text>
<text x="300" y="34" class="h" text-anchor="middle">Learned, mimicked call types in sequence</text>
<text x="570" y="226" class="s" text-anchor="end">Time</text>
</svg>`},
{id:'engineer',title:'How lyrebird foraging changes the forest floor',cap:'Scratching for invertebrates mixes litter into the soil. This speeds decomposition, reduces surface fuel for fires and creates bare patches where some seedlings establish. After Maisey et al. (2021). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Lyrebird ecosystem engineering">
<defs><marker id="lya" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="220" y="20" width="160" height="44" rx="12" class="ocf"/><text x="300" y="47" class="o" text-anchor="middle">Lyrebird scratching</text>
${[[90,'Faster decomposition'],[300,'Less surface fuel'],[510,'Bare seedbeds']].map(([x,t])=>`<path class="ac" d="M300,66 L${x},130" marker-end="url(#lya)"/><rect x="${x-90}" y="134" width="180" height="40" rx="10" class="acf"/><text x="${x}" y="159" class="a" text-anchor="middle">${t}</text>`).join('')}
<text x="300" y="220" class="h" text-anchor="middle">~155 t litter and soil per ha per year</text>
<text x="300" y="242" class="s" text-anchor="middle">average estimate, Central Highlands, Victoria</text>
</svg>`}
],
terms:[
['Oscine songbirds','Songbirds (suborder Passeri) that learn their songs from others.'],
['Vocal mimicry','Imitation of the sounds of other species or the environment.'],
['Syrinx','The vocal organ of birds, located where the trachea divides into the two bronchi.'],
['Acoustic illusion','A sound produced to give a false impression, such as one bird imitating a whole flock.'],
['Ecosystem engineer','An organism that substantially creates, modifies or maintains habitat for other species.']
],
quiz:[
{q:'From whom do young male lyrebirds mainly learn their mimicry?',o:['Directly from the copied species','Older lyrebirds','They are born knowing it','Their mother only'],a:1,e:'Mimicry is culturally transmitted between lyrebirds.'},
{q:'What is the syrinx?',o:['A tail feather','The bird\'s vocal organ','A digging claw','A nest type'],a:1,e:'Located at the base of the trachea.'},
{q:'Why is the lyrebird called an ecosystem engineer?',o:['It builds dams','It turns over huge amounts of litter and soil','It pollinates trees','It eats pests'],a:1,e:'About 155 t per hectare per year (Maisey et al. 2021).'},
{q:'How many eggs does a female lyrebird lay per clutch?',o:['One','Three','Five','Ten'],a:0,e:'A single egg, incubated for about seven weeks.'}
],
refs:[
'Dalziell, A.H., Peters, R.A., Cockburn, A., Dorland, A.D., Maisey, A.C. &amp; Magrath, R.D. (2013). Dance choreography is coordinated with song repertoire in a complex avian display. <i>Current Biology</i> 23: 1132–1135.',
'Dalziell, A.H. &amp; Welbergen, J.A. (2016). Elaborate mimetic vocal displays by female superb lyrebirds. <i>Frontiers in Ecology and Evolution</i> 4: 34.',
'Dalziell, A.H., Maisey, A.C., Magrath, R.D. &amp; Welbergen, J.A. (2021). Male lyrebirds create a complex acoustic illusion of a mobbing flock during courtship and copulation. <i>Current Biology</i>. doi:10.1016/j.cub.2021.02.003.',
'Maisey, A.C. et al. (2021). Foraging by an avian ecosystem engineer extensively modifies the litter and soil layer in forest ecosystems. <i>Ecological Applications</i>. PubMed 32810887.',
'Higgins, P.J., Peter, J.M. &amp; Steele, W.K. (eds) (2001). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 5. Oxford University Press.'
]
});
