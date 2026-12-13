SPECIES.push({
id:'brushtail-possum',name:'Common brushtail possum',sci:'Trichosurus vulpecula',group:'Marsupials',family:'Phalangeridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bold, adaptable possum that lives in roofs, and in the west can eat plants that would poison a sheep.',
summary:'The common brushtail possum is Australia\'s most widespread possum, found from tropical woodlands to Tasmanian forests, and is a familiar visitor to suburban roofs and gardens. It eats leaves, flowers, fruit and the occasional egg. In south-west Western Australia, many native plants called poison peas contain fluoroacetate, a toxin that blocks energy production in cells. Twigg and King (1991) reviewed how brushtails and other animals that live alongside these plants have become far more tolerant of the toxin than populations elsewhere.',
stats:[['Mass','about 1.5–4.5 kg'],['Diet','Leaves, flowers, fruit'],['Dens','Tree hollows, roofs'],['Tail','Bushy, prehensile tip']],
range:[],
points:[[116.0,-32.5,'South-west WA'],[133.9,-23.7,'Central Australia'],[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne'],[147.3,-42.9,'Hobart']],
sections:[
{h:'Living with poison plants',figs:['toxin'],html:`
<p>Dozens of species of <i>Gastrolobium</i> and related plants in south-west WA make <span class="key">fluoroacetate</span>. Inside the body it is converted into a compound that jams the cell's energy cycle. Twigg and King (1991) reviewed tests showing that brushtail possums from this region can survive doses many times higher than possums from eastern Australia, where these plants do not grow. Local tolerance lets western brushtails feed on foliage that would kill other animals.</p>`},
{h:'A flexible diet',figs:['diet'],html:`
<p>Brushtails are generalist <span class="key">folivore</span> feeders that mix leaves with flowers, fruit, buds and sometimes insects or bird eggs. Microbes in an enlarged <span class="key">caecum</span> help ferment tough plant material through <span class="key">hindgut fermentation</span>. Because they can switch foods, brushtails cope with many habitats, including cities.</p>`},
{h:'At home in the suburbs',html:`
<p>Brushtails den in tree hollows, but readily use roof spaces, sheds and nest boxes. They are <span class="key">nocturnal</span>, and their sharp claws and strong, partly bare tail tip let them climb fences, wires and trunks. Marking with scent glands helps them keep spacing between neighbours.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Fluoroacetate tolerance',text:'Western possums resist the toxin.'},
{type:'Structural',title:'Enlarged caecum',text:'Ferments plant material.'},
{type:'Behavioural',title:'Flexible diet',text:'Switches between foods.'},
{type:'Behavioural',title:'Uses roofs as dens',text:'Thrives in suburbs.'},
{type:'Structural',title:'Sharp claws',text:'Climbs trunks and fences.'},
{type:'Behavioural',title:'Scent marking',text:'Signals to neighbours.'}
],
diagrams:[
{id:'toxin',title:'Tolerance where the plants grow',cap:'Brushtails from south-west WA, where fluoroacetate plants grow, tolerate far higher doses than eastern populations. Bar heights are illustrative, after Twigg &amp; King (1991).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Fluoroacetate tolerance comparison">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="35" width="100" height="135" rx="6" class="acf"/>
<rect x="350" y="135" width="100" height="35" rx="6" class="ocf"/>
<text x="220" y="25" class="a" text-anchor="middle">South-west WA</text>
<text x="400" y="125" class="o" text-anchor="middle">Eastern Australia</text>
<text x="310" y="192" class="s" text-anchor="middle">Dose tolerated</text>
</svg>`},
{id:'diet',title:'A mixed menu',cap:'Leaves form the bulk of the diet, topped up with flowers, fruit and occasional animal food. Proportions are illustrative.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Brushtail diet mix">
<rect x="40" y="60" width="300" height="50" class="acf"/>
<rect x="340" y="60" width="120" height="50" class="ocf"/>
<rect x="460" y="60" width="70" height="50" class="blf"/>
<rect x="530" y="60" width="30" height="50" class="lnf"/>
<text x="190" y="90" class="a" text-anchor="middle">Leaves</text>
<text x="400" y="90" class="o" text-anchor="middle">Flowers</text>
<text x="495" y="140" class="b" text-anchor="middle">Fruit</text>
<text x="545" y="45" class="s" text-anchor="middle">Other</text>
</svg>`}
],
terms:[
['Fluoroacetate','A toxin made by some plants, including poison peas of south-west WA, that blocks energy production in cells; the basis of the pesticide 1080.']
],
quiz:[
{q:'What toxin do poison peas in south-west WA contain?',o:['Cyanide','Fluoroacetate','Nicotine','Caffeine'],a:1,e:'Twigg &amp; King (1991).'},
{q:'Which brushtails tolerate it best?',o:['Tasmanian possums','Eastern possums','Possums from south-west WA','None of them'],a:2,e:'They live alongside the plants.'},
{q:'Why do brushtails do well in cities?',o:['They eat only grass','They use roofs as dens and eat varied foods','They hibernate','They cannot climb'],a:1,e:'Flexible diet and den use.'}
],
refs:[
'Twigg, L.E. &amp; King, D.R. (1991). The impact of fluoroacetate-bearing vegetation on native Australian fauna: a review. <i>Oikos</i> 61: 412–430.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland, Sydney.'
]
});
