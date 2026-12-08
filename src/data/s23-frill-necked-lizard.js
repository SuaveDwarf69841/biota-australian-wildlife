SPECIES.push({
id:'frill-necked-lizard',name:'Frill-necked lizard',sci:'Chlamydosaurus kingii',group:'Reptiles',family:'Agamidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tree-dwelling dragon that flares a huge frill, runs on two legs and slows right down in the dry season.',
summary:'A large agamid lizard of the tropical savanna woodlands of northern Australia. It spends most of its life on tree trunks, and its spectacular frill is a display structure used to deter predators and rivals. Its activity and metabolism swing dramatically between the wet and dry seasons.',
stats:[['Total length','up to ~90 cm'],['Frill diameter','up to ~30 cm'],['Habitat','tropical savanna'],['Clutch','~6–25 eggs']],
range:[[[121.5,-18.5],[124,-15],[129,-14.5],[130.5,-11.5],[137,-11.6],[136.5,-15],[140,-17.5],[141.6,-12.5],[142.5,-10.5],[145.5,-15],[146.5,-19],[148,-21],[145,-21],[140,-20.5],[135,-19],[130,-18.5],[125,-19]]],
sections:[
{h:'The frill',figs:['frill'],html:`
<p>The frill is a large, pleated flap of skin around the neck, supported by long, rod-like <span class="key">hyoid cartilages</span>. When the lizard opens its mouth wide, muscles attached to the hyoid apparatus pull these rods forward and outward, and the frill snaps open like an umbrella. Opening the mouth and erecting the frill are mechanically linked.</p>
<p>The frill is mainly a <span class="key">display structure</span>. Threatened lizards face the predator, gape to show a pink or yellow mouth, erect the frill, hiss and lash the tail, making themselves look far larger. Shine (1990) found that frills are used both in defence against predators and in displays between rival males, and that larger males have larger frills. If bluffing fails, the lizard turns and runs.</p>
<p>The frill\'s pleats form during embryonic development by a physical process: as the frill tissue grows faster than its surroundings, it buckles into regular folds, an <span class="key">elastic instability</span>, rather than each fold being separately specified by genes (Montandon et al. 2019).</p>`},
{h:'Running on two legs',html:`
<p>When it flees, the frill-necked lizard lifts its forelimbs and runs <span class="key">bipedally</span> on its long hind legs, with the frill folded back and the tail held out as a counterbalance. It usually runs to a tree and climbs out of reach. Bipedal running at high speed in lizards results from the body pitching upward as acceleration increases, with the centre of mass shifted backward.</p>`},
{h:'Wet season, dry season',figs:['season'],html:`
<p>Northern Australia has a strongly seasonal tropical climate: a hot, wet summer with abundant insects, and a long dry season with scarce food and water. Frill-necked lizards are a classic example of <span class="key">seasonal metabolic depression</span> in a reptile. Christian, Griffiths and Bedford (1996) measured field metabolic rates and water turnover using doubly labelled water and found that in the dry season lizards move less, perch higher in trees, allow body temperature to stay lower, and have much lower field metabolic rates and water turnover than in the wet season. This conserves energy and water until the rains return.</p>
<p>In the wet season, lizards are active, feed heavily on insects (especially termites, ants and cicadas) taken from the ground near their tree, and breed.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction and fire',html:`
<p>Females lay eggs in shallow nests in sunny, open ground early in the wet season. Incubation temperature affects sex: both very low and very high temperatures produce mainly females (a form of temperature-dependent sex determination, as in saltwater crocodiles). Savanna fires are frequent in the dry season; lizards survive by climbing high in trees. After fire, open ground makes it easier for them to find prey but exposes them to predators such as birds of prey.</p>`}
],
adaptations:[
{type:'Structural',title:'Erectile frill',text:'Hyoid rods spread a large skin frill linked to mouth opening, for threat and rival displays.'},
{type:'Behavioural',title:'Bluff display',text:'Gaping, hissing and frill erection make the lizard appear larger.'},
{type:'Structural',title:'Long hind limbs',text:'Allow fast bipedal running to the nearest tree.'},
{type:'Physiological',title:'Dry-season metabolic depression',text:'Lower field metabolic rate and water turnover during food and water scarcity.'},
{type:'Behavioural',title:'Arboreal sit-and-wait',text:'Perching on trunks and descending to catch insects.'},
{type:'Structural',title:'Bark-like camouflage',text:'Mottled grey-brown colour blends with tree trunks.'}
],
diagrams:[
{id:'frill',title:'How the frill opens',cap:'Long hyoid cartilages support the frill. Opening the mouth pulls the hyoid apparatus forward, and the rods swing outward, spreading the pleated skin. Schematic front view.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Frill-necked lizard frill diagram">
<g transform="translate(160,150)">${Array.from({length:13},(_,i)=>{const a=(-160+i*25)*Math.PI/180;return `<line x1="0" y1="0" x2="${Math.cos(a)*125}" y2="${Math.sin(a)*125}" stroke="var(--oc)" stroke-width="2"/>`}).join('')}
<path d="${Array.from({length:13},(_,i)=>{const a=(-160+i*25)*Math.PI/180;const r=i%2?118:132;return `${i?'L':'M'}${(Math.cos(a)*r).toFixed(1)},${(Math.sin(a)*r).toFixed(1)}`}).join('')}" fill="rgba(255,162,74,.18)" stroke="var(--oc)"/>
<ellipse cx="0" cy="0" rx="38" ry="46" class="lnf"/><ellipse cx="0" cy="18" rx="20" ry="14" fill="rgba(255,107,122,.5)" stroke="#ff6b7a"/></g>
<text x="330" y="60" class="o">Hyoid cartilage rods</text><text x="330" y="78" class="s">swing outward</text>
<text x="330" y="130" class="h">Pleated skin frill</text><text x="330" y="148" class="s">up to ~30 cm across</text>
<text x="330" y="200" class="s">Gaping mouth pulls the</text><text x="330" y="218" class="s">hyoid apparatus forward</text>
</svg>`},
{id:'season',title:'Wet-season versus dry-season energy use (schematic)',cap:'Field metabolic rate and water turnover are much lower in the dry season, when lizards are less active and keep a lower body temperature. Based on doubly labelled water studies by Christian and colleagues.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Seasonal metabolism comparison">
<line class="ln" x1="80" y1="210" x2="560" y2="210"/>
<rect x="120" y="50" width="90" height="160" rx="8" class="acf"/><rect x="230" y="150" width="90" height="60" rx="8" class="blf"/>
<rect x="360" y="70" width="90" height="140" rx="8" class="acf"/><rect x="470" y="160" width="90" height="50" rx="8" class="blf"/>
<text x="140" y="235" class="a">Wet</text><text x="250" y="235" class="b">Dry</text><text x="380" y="235" class="a">Wet</text><text x="490" y="235" class="b">Dry</text>
<text x="165" y="30" class="h" text-anchor="middle">Field metabolic rate</text><text x="460" y="30" class="h" text-anchor="middle">Water turnover</text>
</svg>`}
],
terms:[
['Hyoid cartilages','Rod-like elements of the hyoid apparatus (tongue and throat skeleton); in frill-necked lizards they support the frill.'],
['Display structure','A body part used mainly for signalling to other animals, such as predators or rivals.'],
['Bipedal locomotion','Moving on two legs.'],
['Seasonal metabolic depression','A seasonal reduction in metabolic rate that conserves energy and water during unfavourable periods.'],
['Elastic instability','Buckling of a growing tissue into folds because of mechanical stress rather than genetic patterning of each fold.'],
['Doubly labelled water','A technique using water labelled with heavy isotopes of hydrogen and oxygen to measure field metabolic rate and water turnover.']
],
quiz:[
{q:'What supports and spreads the frill?',o:['Ribs','Hyoid cartilage rods','Muscle only','Air pressure'],a:1,e:'Hyoid rods swing outward when the mouth opens.'},
{q:'According to Shine (1990), the frill is used for:',o:['Thermoregulation only','Displays to predators and rival males','Gliding','Catching insects'],a:1,e:'Both antipredator and intraspecific displays.'},
{q:'How do frill-necked lizards cope with the dry season?',o:['Migrate south','Reduce activity, body temperature and metabolic rate','Feed more','Aestivate underwater'],a:1,e:'Seasonal metabolic depression conserves energy and water.'},
{q:'How does the frill\'s folded pattern form in the embryo?',o:['Each fold is coded by a separate gene','By mechanical buckling as the tissue grows','By muscle contraction','By scales splitting'],a:1,e:'An elastic instability during growth (Montandon et al. 2019).'}
],
refs:[
'Shine, R. (1990). Function and evolution of the frill of the frillneck lizard, <i>Chlamydosaurus kingii</i> (Sauria: Agamidae). <i>Biological Journal of the Linnean Society</i> 40: 11–20.',
'Montandon, S.A., Fofonjka, A. &amp; Milinkovitch, M.C. (2019). Elastic instability during branchial ectoderm development causes folding of the <i>Chlamydosaurus</i> erectile frill. <i>eLife</i> 8: e44455.',
'Christian, K.A., Bedford, G.S. &amp; Griffiths, A.D. (1995). Frillneck lizard morphology: comparisons between sexes and sites. <i>Journal of Herpetology</i> 29: 576–583.',
'Christian, K.A., Griffiths, A.D. &amp; Bedford, G.S. (1996). Physiological ecology of frillneck lizards in a seasonal tropical environment. <i>Oecologia</i> 106: 49–56.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Chlamydosaurus%20kingii">Atlas of Living Australia</a>.'
]
});
