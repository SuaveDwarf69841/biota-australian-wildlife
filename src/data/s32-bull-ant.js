SPECIES.push({
id:'bull-ant',name:'Bull ants and jack jumpers',sci:'Genus Myrmecia',group:'Insects',family:'Formicidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Large, sharp-eyed, solo-hunting ants with a powerful sting, found almost only in Australia.',
summary:'Myrmecia is a genus of about 90 species of large ants, nearly all endemic to Australia. Unlike most ants, workers hunt alone and rely heavily on vision, with large eyes and long, toothed jaws. Their sting delivers a painful venom; in the jack jumper ant (M. pilosula) of south-eastern Australia and Tasmania, the venom causes serious allergic reactions in some people.',
stats:[['Worker length','~8–40 mm by species'],['Species','~90'],['Colony size','~hundreds to ~2000'],['Foraging','solitary, visual']],
range:[[[114.5,-28.5],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.5,-17.5],[138,-20],[134,-24],[128,-26],[121,-26],[116,-26]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Hunters that see',figs:['eyes'],html:`
<p>Most ant workers find food by following chemical trails laid by nestmates. Bull ant workers instead forage alone, finding prey (mainly other insects) by sight and navigating using landmarks and the pattern of light in the sky. They have unusually large <span class="key">compound eyes</span> for ants, made of thousands of individual units called <span class="key">ommatidia</span>, plus three small simple eyes on top of the head, the <span class="key">ocelli</span>, which help with orientation and detecting light levels.</p>
<p>Different <i>Myrmecia</i> species forage at different times of day, and their eyes are tuned to match. Greiner and colleagues (2007) compared closely related species and found that night-active species have larger facet lenses and wider light-receiving <span class="key">rhabdoms</span> that capture more light, while day-active species have smaller ones that give sharper vision in bright light.</p>`},
{h:'Jaws and sting',html:`
<p>Bull ants have long, straight <span class="key">mandibles</span> with rows of teeth, used to seize prey and to carry it. Like their wasp relatives, worker ants have a <span class="key">sting</span> that is a modified egg-laying tube (ovipositor), connected to a venom gland. Bull ants sting repeatedly and their venom contains small proteins (peptides) that cause intense pain, used to subdue prey and defend the nest.</p>
<p>Jack jumpers (the <i>M. pilosula</i> species group) move with sudden jumps. In Tasmania and south-eastern Australia, around 2–3% of people are allergic to their venom, and stings can cause <span class="key">anaphylaxis</span>. Brown and colleagues (2003) showed in a controlled trial in Tasmania that <span class="key">venom immunotherapy</span> (gradually increasing injections of purified venom) protects allergic people.</p>`},
{h:'Colony life',figs:['colony'],html:`
<p>Colonies are founded by a single mated queen. In many species she starts alone, sealing herself into a small chamber and raising the first workers, but she leaves the nest to forage for food, unlike queens of many other ants. Colonies are small by ant standards, from a few hundred to about two thousand workers, living in underground nests often marked by a mound of soil and gravel.</p>
<p>Like all ants, bull ants are <span class="key">eusocial</span>: there is a reproductive division of labour between the queen and sterile female workers, and overlapping generations cooperate to raise young.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'An unusual genome',html:`
<p>The jack jumper ant <i>M. pilosula</i> is famous in genetics for having the smallest possible chromosome number. Males, which develop from unfertilised eggs (<span class="key">haplodiploidy</span>), can have just one chromosome in each cell, and females two. This is the lowest number known in any animal.</p>`}
],
adaptations:[
{type:'Structural',title:'Large compound eyes',text:'Support visual hunting and landmark navigation.'},
{type:'Structural',title:'Eyes tuned to activity time',text:'Night-active species have larger facets and rhabdoms to capture more light.'},
{type:'Structural',title:'Long toothed mandibles',text:'Seize and carry insect prey.'},
{type:'Physiological',title:'Peptide venom',text:'Causes intense pain to deter predators and subdue prey.'},
{type:'Behavioural',title:'Solitary foraging',text:'Workers hunt alone rather than following chemical trails.'},
{type:'Behavioural',title:'Eusocial colonies',text:'A queen reproduces while sterile workers forage and care for the brood.'}
],
diagrams:[
{id:'eyes',title:'Day-active versus night-active bull ant eyes',cap:'Cross-sections of a few ommatidia. Night-active species have larger facet lenses and wider rhabdoms, gathering more light; day-active species have smaller facets for sharper vision. After Greiner et al. (2007). Schematic.',
svg:`<svg viewBox="0 0 600 270" role="img" aria-label="Ommatidia comparison">
<text x="150" y="30" class="h" text-anchor="middle">Day-active</text><text x="450" y="30" class="h" text-anchor="middle">Night-active</text>
${[0,1,2,3,4].map(i=>`<path d="M${90+i*24},60 L${102+i*24},60 L${98+i*24},200 L${94+i*24},200 Z" class="lnf"/><ellipse cx="${96+i*24}" cy="58" rx="12" ry="6" class="acf"/><line x1="${96+i*24}" y1="90" x2="${96+i*24}" y2="196" stroke="#ff6b7a" stroke-width="2"/>`).join('')}
${[0,1,2].map(i=>`<path d="M${380+i*44},60 L${416+i*44},60 L${404+i*44},200 L${392+i*44},200 Z" class="lnf"/><ellipse cx="${398+i*44}" cy="58" rx="22" ry="8" class="acf"/><line x1="${398+i*44}" y1="90" x2="${398+i*44}" y2="196" stroke="#ff6b7a" stroke-width="6"/>`).join('')}
<text x="150" y="228" class="s" text-anchor="middle">small facets, narrow rhabdoms</text>
<text x="450" y="228" class="s" text-anchor="middle">large facets, wide rhabdoms</text>
<text x="300" y="256" class="a" text-anchor="middle">Facet lens (green)</text>
<text x="300" y="140" class="o" text-anchor="middle">Rhabdom</text>
</svg>`},
{id:'colony',title:'A bull ant nest',cap:'A soil mound marks the entrance. Chambers below hold the queen, eggs, larvae and pupae; solitary foragers leave to hunt. Schematic.',
svg:`<svg viewBox="0 0 600 270" role="img" aria-label="Bull ant nest diagram">
<path d="M220,80 Q300,30 380,80 Z" class="ocf"/><line class="ln" x1="0" y1="80" x2="600" y2="80"/>
<path class="ln" d="M300,80 L300,140 L220,180 M300,140 L390,190 M300,140 L300,230"/>
<ellipse cx="220" cy="185" rx="46" ry="18" class="lnf"/><ellipse cx="390" cy="195" rx="46" ry="18" class="lnf"/><ellipse cx="300" cy="234" rx="52" ry="18" class="acf"/>
<text x="300" y="239" class="a" text-anchor="middle">Queen</text><text x="220" y="190" class="s" text-anchor="middle">Larvae</text><text x="390" y="200" class="s" text-anchor="middle">Pupae</text>
<text x="300" y="24" class="o" text-anchor="middle">Soil and gravel mound</text>
<text x="40" y="66" class="s">Solitary foragers hunt by sight</text>
</svg>`}
],
terms:[
['Compound eyes','Eyes made of many repeated optical units (ommatidia), each with its own lens.'],
['Ommatidia','The individual units of a compound eye, each with a lens and light-sensitive cells.'],
['Ocelli','Small simple eyes on the top of the head of many insects, sensitive to light level and orientation.'],
['Rhabdoms','The light-absorbing, pigment-containing core of each ommatidium.'],
['Mandibles','The paired jaws of insects.'],
['Sting','In ants, bees and wasps, a modified ovipositor connected to a venom gland.'],
['Anaphylaxis','A severe, rapid, whole-body allergic reaction that can be life-threatening.'],
['Venom immunotherapy','Treatment with gradually increasing doses of venom to reduce allergic reactions to stings.'],
['Eusocial','Living in colonies with overlapping generations, cooperative care of young and a reproductive division of labour.'],
['Haplodiploidy','A sex-determination system in which males develop from unfertilised eggs (haploid) and females from fertilised eggs (diploid).']
],
quiz:[
{q:'How do bull ant workers mainly find prey?',o:['Following pheromone trails','By sight, foraging alone','By echolocation','In large raiding columns'],a:1,e:'They are visual, solitary hunters.'},
{q:'What eye features do night-active Myrmecia species have?',o:['Smaller facets','Larger facets and wider rhabdoms','No eyes','Only ocelli'],a:1,e:'More light capture in dim conditions (Greiner et al. 2007).'},
{q:'The ant sting is a modified:',o:['Mandible','Leg','Ovipositor','Antenna'],a:2,e:'Which is why only females sting.'},
{q:'What treatment protects people allergic to jack jumper stings?',o:['Antibiotics','Venom immunotherapy','Antivenom','Vaccination against bacteria'],a:1,e:'Shown in a controlled trial by Brown et al. (2003).'}
],
refs:[
'Greiner, B., Narendra, A., Reid, S.F., Dacke, M., Ribi, W.A. &amp; Zeil, J. (2007). Eye structure correlates with distinct foraging-bout timing in primitive ants. <i>Current Biology</i> 17: R879–R880.',
'Brown, S.G.A., Wiese, M.D., Blackman, K.E. &amp; Heddle, R.J. (2003). Ant venom immunotherapy: a double-blind, placebo-controlled, crossover trial. <i>The Lancet</i> 361: 1001–1006.',
'Crosland, M.W.J. &amp; Crozier, R.H. (1986). <i>Myrmecia pilosula</i>, an ant with only one pair of chromosomes. <i>Science</i> 231: 1278.',
'Shattuck, S.O. (1999). <i>Australian Ants: Their Biology and Identification</i>. CSIRO Publishing.'
]
});
