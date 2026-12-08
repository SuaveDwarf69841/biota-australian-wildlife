SPECIES.push({
id:'dugong',name:'Dugong',sci:'Dugong dugon',group:'Placental mammals',family:'Dugongidae',
iucn:'Vulnerable',epbc:'Listed migratory and marine',
tagline:'The only strictly marine plant-eating mammal, a slow-living grazer of seagrass meadows that "farms" its own food.',
summary:'Dugongs are large marine mammals of shallow, warm coastal waters. Northern Australia, from Shark Bay to Moreton Bay, holds most of the world\'s dugongs. They eat almost nothing but seagrass, digging up whole plants including the roots. They live a long time and reproduce very slowly, so populations are vulnerable to hunting, boat strikes, nets and seagrass loss.',
stats:[['Length','~2.5–3 m'],['Mass','up to ~400 kg'],['Lifespan','~70 years'],['Calving interval','~3–7 years']],
range:[[[113.3,-26],[113.8,-24],[114,-21.8],[116.5,-20.6],[121,-19.2],[122.4,-16.8],[124.5,-15],[127.8,-14],[129.6,-14.8],[130.3,-12.4],[132.5,-11.3],[136.6,-11.8],[136,-13.6],[135.6,-15],[137.7,-16.3],[140.6,-17.4],[141.6,-15],[141.5,-12.6],[142.5,-10.7],[143.5,-12.5],[145.3,-15],[146.2,-18.8],[149,-21.5],[151,-23.7],[153.2,-25.3],[153.5,-27.5],[152.8,-27.6],[152.3,-25.4],[150.3,-23.4],[148.3,-21.2],[145.6,-18.3],[144.6,-15.2],[142.9,-12.9],[141.8,-15.6],[140.4,-17.8],[137.6,-17.1],[134.8,-15.6],[135.4,-12.3],[132.6,-12.1],[130,-13.6],[128,-15.2],[125,-16],[122.9,-17.8],[121,-19.8],[117,-21],[114.6,-22],[114.4,-25.2]]],
sections:[
{h:'A seagrass specialist',figs:['mouth'],html:`
<p>Dugongs are strict <span class="key">herbivores</span> that feed almost entirely on seagrass, the flowering plants that form meadows in shallow, sheltered water. They prefer seagrasses such as <i>Halophila</i> and <i>Halodule</i>, which are low in fibre and high in nitrogen and starch, particularly the rhizomes (underground stems).</p>
<p>The snout is turned sharply downward, ending in a broad, horseshoe-shaped <span class="key">rostral disc</span> covered in thick, sensitive bristles. A dugong ploughs along the bottom, using the muscular upper lip and bristles to grip and uproot whole plants, leaving a characteristic meandering <span class="key">feeding trail</span> in the sediment. Rough horny pads in the mouth, rather than chewing teeth, grind the food.</p>`},
{h:'Cultivation grazing',figs:['cultivation'],html:`
<p>When dugongs repeatedly graze an area, they remove the slower-growing, more fibrous seagrasses and leave patches of bare sediment. Fast-growing "pioneer" species such as <i>Halophila ovalis</i>, which dugongs prefer, recolonise first. Preen (1995) showed experimentally in Moreton Bay that intensive grazing by herds shifted meadows toward these more nutritious species. This feedback is called <span class="key">cultivation grazing</span>: by feeding, dugongs maintain the kind of meadow they like to eat.</p>`},
{h:'Living in water as a mammal',html:`
<p>Dugongs breathe air through valve-like nostrils on top of the snout, surfacing every few minutes. Their bones are very dense and heavy (<span class="key">pachyostosis</span>), which acts as ballast and helps them stay on the bottom while grazing without spending energy. The forelimbs are paddle-like flippers used for steering, and a horizontal, whale-like fluked tail provides thrust.</p>
<p>Digesting seagrass relies on microbes. Dugongs are <span class="key">hindgut fermenters</span>: food passes through a very long intestine, and bacteria in the large intestine and caecum break down cellulose, releasing energy-rich fatty acids. Their metabolic rate is low for a mammal of their size, which suits a low-energy diet and limits them to warm water.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'A slow life history',html:`
<p>Females may not breed until they are 6–17 years old, give birth to a single calf after a pregnancy of about 13–15 months, and suckle it for around 18 months. The interval between calves is typically 3–7 years, and longer when seagrass is scarce. With so few young, a dugong population can grow at most about 5% per year even under ideal conditions (Marsh et al. 2011). Losses of seagrass after cyclones and floods can cause starvation and stop breeding for years.</p>`}
],
adaptations:[
{type:'Structural',title:'Down-turned rostral disc',text:'A bristled, muscular snout uproots whole seagrass plants.'},
{type:'Structural',title:'Horny grinding pads',text:'Pads in the mouth grind seagrass in place of most teeth.'},
{type:'Physiological',title:'Hindgut fermentation',text:'Microbes in a long gut digest cellulose.'},
{type:'Structural',title:'Dense, heavy bones',text:'Pachyostotic bones act as ballast for bottom feeding.'},
{type:'Behavioural',title:'Cultivation grazing',text:'Repeated grazing favours fast-growing, nutritious seagrass.'},
{type:'Physiological',title:'Low metabolic rate',text:'Matches a low-energy diet but restricts dugongs to warm water.'}
],
diagrams:[
{id:'mouth',title:'How a dugong feeds',cap:'The down-turned rostral disc ploughs the sediment. Bristles and the muscular lip grip seagrass and pull up rhizomes and roots, leaving a feeding trail. Schematic side view.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Dugong feeding diagram">
<rect x="0" y="190" width="600" height="70" class="dim"/>
<path d="M60,120 C120,70 330,70 420,110 C450,125 470,160 460,190 L420,190 C400,170 380,165 360,170 C300,180 140,180 60,150 Z" class="lnf"/>
<path d="M60,120 L20,95 L30,135 L20,170 L60,150" class="lnf"/>
<ellipse cx="440" cy="188" rx="24" ry="8" class="ocf"/>
${[400,420,440,460,480,500,520,540].map((x,i)=>`<path d="M${x},200 q4,-${14+i%3*6} 8,-${18+i%3*6}" stroke="#3ef0c8" fill="none"/>`).join('')}
<path d="M300,215 Q340,206 380,215 T460,215" class="oc" fill="none" stroke-dasharray="4 4"/>
<text x="470" y="140" class="o">Rostral disc</text><text x="470" y="156" class="s">with bristles</text>
<text x="300" y="244" class="o" text-anchor="middle">Feeding trail in sediment</text>
<text x="570" y="244" class="a" text-anchor="end">Seagrass</text>
</svg>`},
{id:'cultivation',title:'Cultivation grazing feedback loop',cap:'Intensive grazing removes fibrous seagrass and opens bare patches, which are recolonised by fast-growing species that dugongs prefer. Based on Preen (1995).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Cultivation grazing loop">
<defs><marker id="dua" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="200" y="20" width="200" height="44" rx="12" class="ocf"/><text x="300" y="47" class="o" text-anchor="middle">Dugong herd grazes</text>
<rect x="400" y="118" width="180" height="44" rx="12" class="lnf"/><text x="490" y="145" class="s" text-anchor="middle">Bare sediment patches</text>
<rect x="200" y="216" width="200" height="44" rx="12" class="acf"/><text x="300" y="243" class="a" text-anchor="middle">Pioneer seagrass regrows</text>
<rect x="20" y="118" width="180" height="44" rx="12" class="blf"/><text x="110" y="145" class="b" text-anchor="middle">Richer food for dugongs</text>
<path class="ac" d="M400,50 L480,114" marker-end="url(#dua)"/><path class="ac" d="M480,166 L402,226" marker-end="url(#dua)"/>
<path class="ac" d="M198,226 L120,166" marker-end="url(#dua)"/><path class="ac" d="M120,114 L198,52" marker-end="url(#dua)"/>
</svg>`}
],
terms:[
['Herbivore','An animal that feeds on plants.'],
['Rostral disc','The broad, down-turned, bristled pad at the end of a dugong\'s snout used to grip and uproot seagrass.'],
['Feeding trail','A meandering furrow left in the sediment where a dugong has uprooted seagrass.'],
['Cultivation grazing','Grazing that changes a plant community in a way that improves future food for the grazer.'],
['Pachyostosis','Thickening and increased density of bones, which acts as ballast in some aquatic animals.'],
['Hindgut fermenter','An animal that digests plant fibre by microbial fermentation in the large intestine and caecum.']
],
quiz:[
{q:'What do dugongs eat?',o:['Fish','Seagrass','Kelp only','Jellyfish'],a:1,e:'They are strict seagrass herbivores.'},
{q:'What is cultivation grazing?',o:['Dugongs planting seeds','Grazing that favours the seagrass dugongs prefer','Farming by humans','Grazing at night'],a:1,e:'Preen (1995) showed it experimentally in Moreton Bay.'},
{q:'What helps dugongs stay on the bottom while feeding?',o:['A swim bladder','Dense, heavy bones','Holding rocks','Air sacs'],a:1,e:'Pachyostotic bones act as ballast.'},
{q:'Why do dugong populations recover slowly?',o:['They have large litters','Late maturity, one calf and long calving intervals','They migrate','They hibernate'],a:1,e:'Maximum growth is only about 5% a year.'}
],
refs:[
'Marsh, H., O\'Shea, T.J. &amp; Reynolds, J.E. (2011). <i>Ecology and Conservation of the Sirenia: Dugongs and Manatees</i>. Cambridge University Press.',
'Preen, A. (1995). Impacts of dugong foraging on seagrass habitats: observational and experimental evidence for cultivation grazing. <i>Marine Ecology Progress Series</i> 124: 201–213.',
'Department of Climate Change, Energy, the Environment and Water. <i>Dugong dugon</i> in the Species Profile and Threats Database (SPRAT).'
]
});
