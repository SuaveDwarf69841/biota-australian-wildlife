SPECIES.push({
id:'banksia',name:'Banksias',sci:'Genus Banksia',group:'Plants',family:'Proteaceae',
iucn:'Varies by species',epbc:'Some species listed',
tagline:'Iconic shrubs and trees with bottlebrush flower spikes, fire-triggered seed release and special roots for phosphorus-poor soils.',
summary:'Banksias are a genus of about 170 species of woody plants, almost all endemic to Australia, with the greatest diversity in the south-west of Western Australia. Their large flower spikes feed honeyeaters, possums and insects. Many species hold seeds in woody cones for years until a fire releases them, and all have cluster roots that help them extract phosphorus from some of the poorest soils on Earth.',
stats:[['Species','~170'],['Centre of diversity','south-west WA'],['Pollinators','birds, mammals, insects'],['Seed storage','woody follicles']],
range:[[[114.5,-27],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[124,-32.5],[121,-31],[117.5,-29.5],[116,-27.5]],[[137.5,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[142,-13],[145,-19],[148,-23],[150.5,-27],[150,-31],[148.5,-35],[145.5,-37],[141,-37],[138.5,-35]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Seeds waiting for fire',figs:['serotiny'],html:`
<p>In many banksias, each fertilised flower develops into a woody <span class="key">follicle</span> sealed with resin, and these follicles stay closed on the plant for years. Seeds are released in large numbers only after the follicles are heated by fire or the branch dies. This is <span class="key">serotiny</span>, canopy seed storage. Lamont, Le Maitre, Cowling and Enright (1991) reviewed how serotiny suits fire-prone landscapes with nutrient-poor soils: seeds are protected from seed-eating animals until a fire clears the ground of competitors and leaves an ash bed rich in nutrients, ideal for seedlings.</p>
<p>Some banksias are killed by fire and rely entirely on this seed release (<span class="key">obligate seeders</span>). Others survive fire and resprout from a woody underground <span class="key">lignotuber</span> or from buds under thick bark.</p>`},
{h:'Cluster roots for poor soils',figs:['roots'],html:`
<p>South-western Australian soils are ancient and weathered, with extremely low phosphorus. Banksias, like most Proteaceae, form <span class="key">cluster roots</span> (proteoid roots): dense bottlebrush-like clusters of short rootlets that grow in the topsoil, often after rain. Lamont (2003) reviewed their structure and function. Over a few days, the clusters release large amounts of <span class="key">carboxylates</span> such as citrate, which free phosphate bound to iron and aluminium in the soil so the roots can absorb it. Cluster roots take the place of the fungal partnerships (mycorrhizas) that most plants rely on.</p>`},
{h:'Flowers for birds and mammals',html:`
<p>A banksia flower spike contains hundreds to thousands of individual flowers, producing abundant nectar. Honeyeaters, lorikeets, possums, honey possums and even small rodents feed on the nectar and carry pollen between plants. The long, stiff styles of each flower hold pollen at the tip (<span class="key">pollen presenter</span>), where it brushes onto the face or fur of visiting animals.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Threats',html:`
<p>Many banksias are threatened by the introduced soil-borne pathogen <i>Phytophthora cinnamomi</i>, which causes dieback by rotting roots, and by fire regimes that are too frequent for obligate seeders to build up a new seed bank between fires.</p>`}
],
adaptations:[
{type:'Structural',title:'Woody, resin-sealed follicles',text:'Protect seeds in the canopy for years.'},
{type:'Physiological',title:'Serotiny',text:'Heat from fire triggers mass seed release.'},
{type:'Structural',title:'Lignotuber (some species)',text:'Stores buds and reserves for resprouting after fire.'},
{type:'Structural',title:'Cluster roots',text:'Dense rootlet clusters in the topsoil.'},
{type:'Physiological',title:'Carboxylate exudation',text:'Releases citrate to free phosphate from soil.'},
{type:'Structural',title:'Pollen presenters',text:'Styles hold pollen where visiting animals pick it up.'}
],
diagrams:[
{id:'serotiny',title:'Serotiny: fire-triggered seed release',cap:'Seeds are held in closed woody follicles for years. Fire heats the follicles, they split open and release seeds onto a cleared, nutrient-rich ash bed. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Serotiny diagram">
<defs><marker id="bka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
${[0,1,2].map(i=>`<g transform="translate(${90+i*200},100)"><ellipse rx="40" ry="62" class="${i==1?'ocf':'lnf'}"/>${[-30,-10,10,30].map(y=>`<path d="M-26,${y} q${i==2?-20:-8},-6 0,-12 M26,${y} q${i==2?20:8},-6 0,-12" class="ln" fill="none"/>`).join('')}</g>`).join('')}
<path class="ac" d="M140,100 L236,100" marker-end="url(#bka)"/><path class="ac" d="M340,100 L436,100" marker-end="url(#bka)"/>
${[0,1,2,3,4].map(i=>`<circle cx="${450+i*18}" cy="${190+(i%2)*8}" r="4" class="acf"/>`).join('')}
<text x="90" y="200" class="s" text-anchor="middle">Closed follicles</text><text x="290" y="200" class="o" text-anchor="middle">Fire heats cone</text><text x="490" y="226" class="a" text-anchor="middle">Seeds released</text>
</svg>`},
{id:'roots',title:'How cluster roots release phosphorus',cap:'Cluster roots release carboxylates such as citrate into the soil. Citrate binds iron and aluminium, freeing phosphate that the roots then absorb. After Lamont (2003). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Cluster root phosphorus uptake"><defs><marker id="bkr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<line class="ln" x1="140" y1="20" x2="140" y2="240" stroke-width="5"/>
${Array.from({length:14},(_,i)=>`<line x1="140" y1="${70+i*8}" x2="${i%2?178:102}" y2="${66+i*8}" class="ln"/>`).join('')}
<text x="60" y="56" class="s">Cluster root</text>
<rect x="250" y="60" width="140" height="40" rx="10" class="acf"/><text x="320" y="85" class="a" text-anchor="middle">Citrate released</text>
<rect x="420" y="60" width="160" height="40" rx="10" class="ocf"/><text x="500" y="85" class="o" text-anchor="middle">Fe/Al–phosphate</text>
<rect x="330" y="170" width="190" height="40" rx="10" class="blf"/><text x="425" y="195" class="b" text-anchor="middle">Free phosphate</text>
<path class="ac" d="M390,80 L414,80" marker-end="url(#bkr)"/><path class="ac" d="M480,102 L442,164" marker-end="url(#bkr)"/><path class="ac" d="M330,190 L194,142" marker-end="url(#bkr)"/>
<text x="240" y="236" class="s">absorbed by rootlets</text>
</svg>`}
],
terms:[
['Follicle','A dry fruit that splits open along one side; in banksias, woody and often sealed with resin.'],
['Serotiny','Storage of seeds in closed fruits on the plant until an environmental trigger, often fire, releases them.'],
['Obligate seeders','Plants killed by fire that regenerate only from seed.'],
['Lignotuber','A woody swelling at the base of the stem containing buds and food reserves for resprouting.'],
['Cluster roots','Dense clusters of short rootlets that release chemicals to mobilise nutrients; also called proteoid roots.'],
['Carboxylates','Organic acid anions, such as citrate and malate, released by roots to mobilise phosphate.'],
['Pollen presenter','The tip of the style where pollen is placed for collection by pollinators.']
],
quiz:[
{q:'What is serotiny?',o:['Seed storage in soil','Seed storage on the plant until a trigger such as fire','Flowering at night','Leaf shedding'],a:1,e:'Lamont et al. (1991).'},
{q:'What do cluster roots release to obtain phosphorus?',o:['Oxygen','Carboxylates such as citrate','Nitrogen gas','Sugar'],a:1,e:'Citrate frees phosphate bound to iron and aluminium.'},
{q:'Why might fire too often threaten obligate seeders?',o:['They need fire every year','They cannot build up a new seed bank between fires','They resprout too fast','They have no seeds'],a:1,e:'They regenerate only from seed.'},
{q:'Which animals pollinate banksias?',o:['Only bees','Birds, mammals and insects','Wind only','Bats only'],a:1,e:'Including honeyeaters and honey possums.'}
],
refs:[
'Lamont, B.B., Le Maitre, D.C., Cowling, R.M. &amp; Enright, N.J. (1991). Canopy seed storage in woody plants. <i>Botanical Review</i> 57: 277–317.',
'Lamont, B.B. (2003). Structure, ecology and physiology of root clusters: a review. <i>Plant and Soil</i> 248: 1–19.',
'George, A.S. (1984). <i>The Banksia Book</i>. Kangaroo Press.'
]
});
