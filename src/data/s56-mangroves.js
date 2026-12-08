SPECIES.push({
id:'mangroves',name:'Mangroves',sci:'e.g. Avicennia marina, Rhizophora stylosa',group:'Plants',family:'Various',
iucn:'Varies by species',epbc:'Not listed',
tagline:'Trees that grow in salt water and waterlogged mud, with roots that breathe air and seeds that sprout on the parent.',
summary:'Mangroves are trees and shrubs that grow in the intertidal zone of tropical and warm-temperate coasts. Australia has around 40 mangrove species, the most diverse in the north. They stabilise shorelines, trap sediment, store large amounts of carbon and are nurseries for fish and prawns. To live where roots are flooded by seawater twice a day, they have remarkable adaptations for salt, low oxygen and reproduction.',
stats:[['Species in Australia','~40'],['Habitat','intertidal coasts'],['Southernmost','Victoria (Avicennia)'],['Role','fish nurseries, carbon store']],
range:[[[113.7,-22],[114.2,-26],[114.6,-28.5],[113.5,-24.5],[116,-20.7],[121,-19.5],[122.5,-17],[125,-14.5],[128,-14.5],[130.3,-12.4],[132.5,-11.3],[136.6,-11.8],[135.6,-15],[140,-17.4],[141.6,-12.6],[142.5,-10.7],[145.3,-15],[146.3,-19],[149.5,-21.8],[153.2,-25.3],[153.4,-28],[152.5,-32],[151,-34],[150.2,-36],[149.9,-37.5],[147.8,-38],[145.5,-38.4],[144,-38.2],[138.5,-35],[137.6,-33],[136,-34.5],[137.6,-34.8],[138.4,-34.4],[143.8,-38],[147.6,-37.8],[149.5,-37.2],[150,-35.5],[151.4,-33],[153,-28.5],[152.8,-25.6],[150.8,-23.5],[148.8,-20.8],[145.8,-18],[144.4,-14.4],[142.8,-12.6],[141.2,-15.8],[140.2,-17.8],[136.6,-15.8],[135.2,-12.6],[132,-12.3],[129.2,-15.2],[126.5,-14.8],[123.7,-17.2],[121.6,-19.6],[117,-21],[114.6,-22.4]]],
sections:[
{h:'Living with salt',figs:['salt'],html:`
<p>Seawater is about 3.5% salt, which would dehydrate and poison the tissues of most plants. Mangroves deal with salt in three main ways. <span class="key">Salt exclusion</span>: the roots of species such as <i>Rhizophora</i> filter out more than 90% of the salt as water is taken up, using ultrafiltration across cell membranes. <span class="key">Salt secretion</span>: species such as the grey mangrove (<i>Avicennia marina</i>) take up more salt but excrete it through <span class="key">leaf salt glands</span>; salt crystals can often be seen on the leaf surface. <span class="key">Salt accumulation</span>: some species store salt in older leaves and bark and shed them.</p>
<p>Mangrove leaves are also thick, waxy and water-conserving, like those of desert plants, because obtaining fresh water from salty soil is so costly.</p>`},
{h:'Roots that breathe',figs:['roots'],html:`
<p>Waterlogged mud contains almost no oxygen, so roots cannot breathe in the usual way. Mangroves grow special aerial roots. The grey mangrove sends up hundreds of pencil-like <span class="key">pneumatophores</span> from shallow cable roots; they poke out of the mud and are exposed to air at low tide. Their surfaces have pores called <span class="key">lenticels</span> through which air enters and diffuses down through spongy tissue (<span class="key">aerenchyma</span>) to the buried roots. Red mangroves (<i>Rhizophora</i>) instead have arching stilt roots that brace the tree and also carry lenticels.</p>`},
{h:'Seeds that sprout on the tree',html:`
<p>Many mangroves show <span class="key">vivipary</span>: the seed germinates while still attached to the parent tree. In <i>Rhizophora</i> a long, pencil-shaped seedling (propagule) grows from the fruit before dropping. Propagules float, can survive weeks to months at sea, and root quickly once stranded in mud. This gives seedlings a head start in a harsh, shifting environment.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Dieback and change',html:`
<p>In late 2015 to early 2016, mangroves died along about 1000 km of the Gulf of Carpentaria coast, more than 7400 hectares (Duke et al. 2017). The event coincided with severe drought, unusually high temperatures and a temporary drop in sea level, suggesting the trees died of moisture stress. It showed that even salt-adapted mangroves have limits under extreme climate events.</p>`}
],
adaptations:[
{type:'Physiological',title:'Salt exclusion',text:'Roots filter out most salt during water uptake.'},
{type:'Structural',title:'Leaf salt glands',text:'Excrete excess salt onto the leaf surface.'},
{type:'Structural',title:'Pneumatophores and stilt roots',text:'Aerial roots with lenticels take in air.'},
{type:'Structural',title:'Aerenchyma',text:'Spongy tissue carries air down to buried roots.'},
{type:'Physiological',title:'Vivipary',text:'Seeds germinate on the parent tree.'},
{type:'Structural',title:'Floating propagules',text:'Disperse by sea and root quickly when stranded.'}
],
diagrams:[
{id:'salt',title:'Three ways of handling salt',cap:'Mangroves exclude salt at the roots, secrete it from leaf glands, or store it in leaves that are later shed. Many species combine strategies. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Mangrove salt strategies">
${[['Exclusion','Roots filter out salt','acf','a'],['Secretion','Leaf glands excrete salt','ocf','o'],['Accumulation','Salt stored, leaves shed','blf','b']].map(([t,d,c,tc],i)=>`<rect x="${20+i*195}" y="50" width="175" height="110" rx="14" class="${c}"/><text x="${107+i*195}" y="90" class="${tc}" text-anchor="middle">${t}</text><text x="${107+i*195}" y="120" class="s" text-anchor="middle">${d}</text>`).join('')}
<text x="300" y="200" class="s" text-anchor="middle">e.g. Rhizophora (exclusion), Avicennia (secretion)</text>
</svg>`},
{id:'roots',title:'Pneumatophores',cap:'Shallow cable roots send up pencil-like pneumatophores. Air enters through lenticels at low tide and diffuses through aerenchyma to the roots in oxygen-poor mud. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Pneumatophores diagram">
<rect x="0" y="150" width="600" height="110" class="dim"/>
<line x1="0" y1="120" x2="600" y2="120" stroke="#7fb8ff" stroke-dasharray="6 4"/>
<path d="M60,200 L540,200" stroke="#ffa24a" stroke-width="6"/>
${[160,200,240,280,320,360,400,440].map(x=>`<line x1="${x}" y1="200" x2="${x}" y2="${100+(x%3)*8}" stroke="#ffa24a" stroke-width="5"/><circle cx="${x}" cy="${110+(x%3)*8}" r="2" fill="#3ef0c8"/>`).join('')}
<text x="20" y="112" class="b">High tide</text><text x="40" y="240" class="s">Oxygen-poor mud</text>
<text x="560" y="224" class="o" text-anchor="end">Cable root</text>
<text x="300" y="60" class="a" text-anchor="middle">Lenticels take in air at low tide</text>
</svg>`}
],
terms:[
['Salt exclusion','Preventing salt from entering the plant at the roots.'],
['Salt secretion','Actively excreting salt from the plant, for example through leaf glands.'],
['Leaf salt glands','Glands on mangrove leaves that excrete excess salt onto the leaf surface.'],
['Salt accumulation','Storing salt in tissues such as older leaves that are later shed.'],
['Pneumatophores','Aerial roots that grow upward out of waterlogged soil and take in air.'],
['Lenticels','Small pores in bark or root surfaces that allow gas exchange.'],
['Aerenchyma','Plant tissue with large air spaces that allows air to move to submerged parts.'],
['Vivipary','In plants, germination of a seed while still attached to the parent.']
],
quiz:[
{q:'How does the grey mangrove (Avicennia) get rid of salt?',o:['It cannot','Leaf salt glands secrete it','It stores it in seeds','Through flowers'],a:1,e:'Salt crystals can be seen on the leaves.'},
{q:'What are pneumatophores for?',o:['Anchoring only','Taking in air for roots in oxygen-poor mud','Storing salt','Reproduction'],a:1,e:'Air enters through lenticels.'},
{q:'What is vivipary in mangroves?',o:['Live birth','Seeds germinating on the parent tree','Flowering underwater','Wind pollination'],a:1,e:'Propagules drop and float.'},
{q:'What coincided with the 2015–16 Gulf of Carpentaria dieback?',o:['A cyclone','Drought, heat and a temporary drop in sea level','An oil spill','Disease'],a:1,e:'Duke et al. (2017).'}
],
refs:[
'Duke, N.C., Kovacs, J.M., Griffiths, A.D., Preece, L., Hill, D.J.E., van Oosterzee, P., Mackenzie, J., Morning, H.S. &amp; Burrows, D. (2017). Large-scale dieback of mangroves in Australia\'s Gulf of Carpentaria: a severe ecosystem response, coincidental with an unusually extreme weather event. <i>Marine and Freshwater Research</i> 68: 1816–1829.',
'Tomlinson, P.B. (2016). <i>The Botany of Mangroves</i>, 2nd edn. Cambridge University Press.',
'Duke, N.C. (2006). <i>Australia\'s Mangroves</i>. University of Queensland.'
]
});
