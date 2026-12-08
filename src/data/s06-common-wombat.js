SPECIES.push({
id:'common-wombat',name:'Common wombat',sci:'Vombatus ursinus',group:'Marsupials',family:'Vombatidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A burrowing grazer with ever-growing teeth, a frugal metabolism and cube-shaped scats.',
summary:'A heavily built, burrowing herbivore of south-eastern Australia and Tasmania. Wombats are models of economy: low energy and water use, long digesta retention, and teeth that never stop growing.',
stats:[['Adult mass','~22–39 kg'],['Pouch life','~10 months'],['Digesta retention','~2–3 days'],['Burrow length','often >10 m']],
range:[[[150.3,-28.8],[153,-30.5],[151.3,-33.8],[150,-37.5],[146,-39],[142,-38.6],[140.8,-37.9],[143,-37],[146,-36],[148.5,-33],[149.5,-30]],[[143.5,-39.5],[149,-39.5],[149,-44],[143.5,-44]]],
sections:[
{h:'Body plan for digging',html:`
<p>Wombats are among the largest burrowing herbivores in the world. They have a short, barrel-shaped body, short powerful limbs, broad forefeet with strong flattened claws, and a flattened skull with large jaw muscles. Burrows can be over 10 m long with multiple entrances and chambers, and they provide a stable microclimate: cooler and more humid than the surface in summer, warmer in winter.</p>
<p>The rump has very thick skin over a tough, cartilage-rich plate. When a predator follows a wombat into its burrow, the wombat can block the tunnel with its rump, which protects the vulnerable head and body. The tail is tiny.</p>`},
{h:'Teeth and digestion',figs:['gut'],html:`
<p>Wombats are the only marsupials with a single pair of upper and lower incisors that are <span class="key">hypselodont</span> (ever-growing, open-rooted), like those of rodents. All their cheek teeth are also ever-growing. This compensates for heavy wear from tough, silica-rich grasses, sedges and roots, often eaten with soil.</p>
<p>Wombats are <span class="key">hindgut fermenters</span>, with fermentation mainly in a long, enlarged proximal colon rather than the caecum (which is small). Digesta stays in the gut for a long time (typically 2–3 days or more), which allows thorough fermentation of fibre and recovery of water. Wombats digest fibre more effectively than kangaroos on the same diet (Barboza &amp; Hume 1992).</p>`},
{h:'The cube-shaped scat',figs:['cube'],html:`
<p>Wombats produce cube-shaped faeces, which they deposit on prominent sites such as rocks and logs as territorial and social signals. Yang et al. (2021) dissected wombat intestines and found that the cubes form in the last part of the colon. The intestinal wall there has regions of different stiffness around its circumference. As the faeces are dried and compacted, rhythmic contractions deform the stiff and soft regions differently, sculpting flat faces and corners. Faeces are very dry, an indicator of efficient water recovery.</p>`},
{h:'Energy and water economy',html:`
<p>Wombats have very low basal and field metabolic rates compared with other marsupials and with placental herbivores of similar mass, and low rates of water turnover. Doubly labelled water studies of free-living wombats (Evans 2008) found field metabolic rates well below those expected for herbivorous marsupials of similar size. Their behaviour adds to the savings: wombats spend most of the day in burrows, emerging at night (or in the day in cold weather) to graze, and they may forage only a few hours a day.</p>
<p>These traits let wombats persist on poor-quality food and during drought, but also make them slow to breed and slow to recover from population declines.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>Females usually raise a single young. The pouch opens <b>backwards</b>, toward the hind legs, so it does not fill with soil while the mother digs. The young stays in the pouch for about 10 months and is weaned at about 15 months.</p>`},
{h:'Conservation and threats',html:`
<p>The common wombat is listed as Least Concern, but its range has contracted in western Victoria and South Australia since European settlement. Major threats are vehicle strike and <span class="key">sarcoptic mange</span>, caused by the mite <i>Sarcoptes scabiei</i>. Mange causes skin thickening, hair loss, cracking and secondary infection; badly affected wombats lose condition and die. Mange outbreaks have caused severe local declines (for example at Narawntapu National Park in Tasmania). Treatment with acaricides applied through burrow "flaps" is used locally. Other threats include habitat clearing, persecution as an agricultural pest, and drought.</p>`}
],
adaptations:[
{type:'Structural',title:'Ever-growing teeth',text:'Open-rooted incisors and cheek teeth balance wear from abrasive, gritty food.'},
{type:'Structural',title:'Rump shield',text:'Thick skin over a tough rump plate blocks burrows against predators.'},
{type:'Structural',title:'Backward-opening pouch',text:'The pouch opening faces the hind legs, keeping soil out while digging.'},
{type:'Structural',title:'Enlarged proximal colon',text:'A long colonic fermentation chamber with long retention extracts more from fibre.'},
{type:'Physiological',title:'Very low metabolic rate',text:'Low basal and field metabolic rates reduce food and water needs.'},
{type:'Physiological',title:'Efficient water recovery',text:'Dry, compact faeces reflect strong colonic water absorption.'},
{type:'Behavioural',title:'Burrowing',text:'Burrows buffer heat, cold and dryness and protect from predators.'},
{type:'Behavioural',title:'Scat marking',text:'Cubic scats on raised objects advertise presence and territory.'}
],
diagrams:[
{id:'gut',title:'Wombat gut: a colon fermenter',cap:'Unlike the koala, the wombat\'s caecum is small. Fermentation happens mostly in a long, sacculated proximal colon. The distal colon recovers water and shapes the scats. Proportions schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Wombat gut diagram">
<ellipse class="lnf" cx="70" cy="80" rx="45" ry="30"/><text x="40" y="40" class="s">Stomach</text>
<path class="ln" d="M110,90 C150,110 120,140 160,150 C200,160 180,120 220,120" stroke-width="7" opacity=".55"/><text x="120" y="180" class="s">Small intestine</text>
<circle class="lnf" cx="232" cy="140" r="10"/><text x="205" y="200" class="s">Small caecum</text>
<path class="acf" d="M240,120 C290,95 340,130 390,110 C440,90 490,130 520,110 C555,95 575,140 545,160 C515,180 470,150 430,170 C380,190 340,150 290,170 C260,180 240,160 240,140Z"/>
${[290,330,370,410,450,490].map(x=>`<line class="ln" x1="${x}" y1="105" x2="${x}" y2="180" opacity=".35"/>`).join('')}
<text x="310" y="80" class="a">Proximal colon: main fermentation chamber</text>
<path class="ocf" d="M545,160 C560,190 520,210 480,215 C430,222 390,218 360,224"/>
<path class="oc" d="M545,165 C560,195 520,212 480,216 C430,222 390,220 360,226" stroke-width="10" opacity=".55"/>
<text x="595" y="252" class="o" text-anchor="end">Distal colon: water recovery, cube formation</text>
${[0,1,2].map(i=>`<rect x="${320-i*22}" y="218" width="14" height="14" fill="var(--oc)"/>`).join('')}
</svg>`},
{id:'cube',title:'How the cube is shaped',cap:'Cross-section through the distal colon. Bands of stiffer and softer intestinal wall alternate around the circumference. During contractions the softer regions move more, so the drying faecal mass develops flat faces and corners. After Yang et al. (2021).',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Wombat cube formation diagram"><defs><marker id="wa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<circle cx="150" cy="130" r="90" fill="none" stroke="var(--ac)" stroke-width="14" stroke-dasharray="70.7 70.7" transform="rotate(22.5 150 130)"/>
<circle cx="150" cy="130" r="90" fill="none" stroke="var(--oc)" stroke-width="14" stroke-dasharray="70.7 70.7" stroke-dashoffset="70.7" transform="rotate(22.5 150 130)" opacity=".6"/>
<circle cx="150" cy="130" r="70" class="lnf"/><text x="112" y="134" class="s">Faecal mass</text>
<text x="20" y="20" class="a">Stiff wall regions</text><text x="20" y="250" class="o">Soft wall regions</text>
<path class="oc" d="M260,130 L340,130" marker-end="url(#wa)"/><text x="262" y="118" class="s">Contractions</text><text x="262" y="150" class="s">+ drying</text>
<rect x="390" y="55" width="150" height="150" rx="10" class="ocf"/><text x="420" y="135" class="h">Cube scat</text>
<text x="405" y="230" class="s">Flat faces, defined corners</text>
</svg>`}
],
terms:[
['Hypselodont','Teeth with open roots that grow continuously throughout life.'],
['Proximal colon fermentation','Hindgut fermentation concentrated in a long, enlarged first part of the colon rather than the caecum.'],
['Mean retention time','The average time a digesta marker spends in the gut; long retention improves fibre digestion.'],
['Field metabolic rate (FMR)','Total daily energy expenditure of a free-living animal, often measured with doubly labelled water.'],
['Sarcoptic mange','Skin disease caused by burrowing <i>Sarcoptes scabiei</i> mites.']
],
quiz:[
{q:'Where does most fermentation occur in wombats?',o:['A large caecum','The proximal colon','A forestomach','The small intestine'],a:1,e:'Wombats are colon fermenters; their caecum is small.'},
{q:'Why does the wombat pouch open backwards?',o:['To keep the joey warm','So soil does not enter while the mother digs','So the young can drink from a stream','To allow two young at once'],a:1,e:'A rear-facing opening points away from the digging forelimbs.'},
{q:'According to Yang et al. (2021), what causes cube-shaped scats?',o:['A square anus','Alternating stiffer and softer regions of the distal colon wall','Wombats shape scats with their paws','Cubic food items'],a:1,e:'Differences in wall stiffness around the circumference sculpt the drying faeces.'},
{q:'Ever-growing (hypselodont) teeth in wombats are an adaptation to:',o:['Eating soft fruit','Abrasive grasses, roots and grit','Hunting','Drinking salty water'],a:1,e:'Continuous growth balances rapid wear.'},
{q:'Which disease is a major cause of local wombat declines?',o:['Chlamydia','Sarcoptic mange','DFTD','Avian malaria'],a:1,e:'Mange caused by <i>Sarcoptes scabiei</i> mites leads to severe skin disease and death.'}
],
refs:[
'Triggs, B. (2009). <i>Wombats</i>, 2nd edn. CSIRO Publishing.',
'Barboza, P.S. &amp; Hume, I.D. (1992). Digestive tract limits on energy and nitrogen intake in two wombats and a kangaroo. <i>Physiological Zoology</i> 65: 1203–1221.',
'Yang, P.J., Lee, A.B., Chan, M. et al. (2021). Intestines of non-uniform stiffness mold the corners of wombat feces. <i>Soft Matter</i> 17: 475–488.',
'Evans, M.C. (2008). <i>Ecological Energetics of Wombats</i>. PhD thesis, University of New England. <a href="https://rune.une.edu.au/web/handle/1959.11/18241">rune.une.edu.au</a>',
'A review of wombat diet and nutrition (2020). <i>Australian Mammalogy</i>. <a href="https://publish.csiro.au/AM/AM20009">publish.csiro.au/AM/AM20009</a>',
'Hume, I.D. (1999). <i>Marsupial Nutrition</i>. Cambridge University Press.',
'Martin, A.M. PhD research on sarcoptic mange in Tasmanian wombats, University of Tasmania. <a href="https://eprints.utas.edu.au/31862/">eprints.utas.edu.au/31862</a>',
'Tasmanian Government, NRE Tas: <a href="https://nre.tas.gov.au/wildlife-management/fauna-of-tasmania/mammals/possums-kangaroos-and-wombats/wombat/wombat-mange/wombat-mange-faqs">Wombat mange FAQs</a>.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Vombatus%20ursinus">Atlas of Living Australia</a>.'
]
});
