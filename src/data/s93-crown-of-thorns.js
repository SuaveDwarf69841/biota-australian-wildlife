SPECIES.push({
id:'crown-of-thorns',name:'Crown-of-thorns starfish',sci:'Acanthaster cf. solaris',group:'Marine invertebrates',family:'Acanthasteridae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A venomous, many-armed starfish that eats coral, and whose population booms can strip whole reefs.',
summary:'The crown-of-thorns starfish is a large sea star with up to about 20 arms covered in sharp, venomous spines. It feeds on living coral by pushing its stomach out over the coral and digesting the tissue. At normal densities it is part of the reef community, but periodic population outbreaks on the Great Barrier Reef, first detected at Green Island in 1962, have killed large areas of coral. Babcock et al. (2016) assessed the leading explanations for these outbreaks.',
stats:[['Diameter','typically ~25–35 cm'],['Arms','up to ~20'],['Spawning age','~2 years'],['Eggs','tens of millions per spawning']],
range:[],
points:[[145.95,-16.75,'Green Island'],[146.8,-18.5,'Central GBR'],[150.5,-21.5,'Southern GBR']],
sections:[
{h:'Eating coral from the outside',figs:['feed'],html:`
<p>Crown-of-thorns starfish are <span class="key">corallivores</span>. A starfish climbs onto a coral colony, turns its stomach out through its mouth, and spreads it over the coral surface. Enzymes digest the living tissue, leaving a white coral skeleton behind. This <span class="key">extra-oral digestion</span> lets the starfish feed on prey much wider than its mouth.</p>
<p>Many tube feet on the underside of each arm grip the reef and move the starfish slowly, operated by a hydraulic water vascular system.</p>`},
{h:'Why outbreaks happen',figs:['outbreak'],html:`
<p>Babcock et al. (2016) noted four waves of outbreaks on the Great Barrier Reef, beginning in 1962, 1979, 1993 and 2010. Adults spawn at about two years old and can release tens of millions of eggs, so small changes in larval survival can cause huge changes in numbers. The <span class="key">larval nutrition hypothesis</span> proposes that nutrient run-off fuels phytoplankton blooms that feed larvae: survival rose about eightfold for each doubling of chlorophyll in experiments. The predator removal hypothesis notes that outbreaks were more than three times as likely on fished reefs than on reefs protected from fishing.</p>`},
{h:'Spines for defence',html:`
<p>The long spines carry toxins that cause painful wounds, deterring most predators. Even so, many starfish show sublethal injuries, and a few fish, the giant triton snail and some crustaceans eat them. Like other sea stars, they can regrow lost arms.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Extra-oral digestion',text:'Stomach is pushed out over coral to digest it.'},
{type:'Physiological',title:'Enormous fecundity',text:'Tens of millions of eggs per spawning.'},
{type:'Structural',title:'Venomous spines',text:'Deter most predators.'},
{type:'Structural',title:'Many tube feet',text:'Grip reef and move the body.'},
{type:'Physiological',title:'Arm regeneration',text:'Regrows lost arms.'},
{type:'Behavioural',title:'Night feeding and hiding',text:'Adults often shelter by day in reef crevices.'}
],
diagrams:[
{id:'feed',title:'Digesting coral outside the body',cap:'The starfish everts its stomach over the coral surface and digests the living tissue, leaving bare white skeleton. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Extra-oral digestion">
<path class="ln" d="M40,190 L560,190"/>
<path class="acf" d="M140,190 Q160,110 220,120 Q260,60 320,110 Q380,80 420,130 Q460,140 460,190 Z"/>
<path class="ocf" d="M200,120 Q300,70 400,120 L380,130 Q300,100 220,130 Z"/>
${Array.from({length:12},(_,i)=>`<path class="oc" d="M${210+i*16},118 l0,-${14+(i%3)*4}"/>`).join('')}
<path class="lnf" d="M240,128 Q300,150 360,128 L360,140 Q300,160 240,140 Z"/>
<text x="300" y="60" class="o" text-anchor="middle">Starfish on coral</text>
<text x="470" y="160" class="a">Living coral</text>
<text x="300" y="175" class="s" text-anchor="middle">Everted stomach</text>
</svg>`},
{id:'outbreak',title:'Two leading explanations',cap:'Nutrient-fuelled plankton blooms may raise larval survival, while removal of predators by fishing may reduce mortality of young starfish. After Babcock et al. (2016). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Outbreak hypotheses">
<defs><marker id="cot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="190" height="56" rx="10" class="blf"/><text x="115" y="63" class="b" text-anchor="middle">Nutrient run-off</text>
<rect x="20" y="130" width="190" height="56" rx="10" class="ocf"/><text x="115" y="163" class="o" text-anchor="middle">Fewer predators</text>
<rect x="390" y="80" width="190" height="56" rx="10" class="acf"/><text x="485" y="113" class="a" text-anchor="middle">Outbreak</text>
<path class="ac" d="M212,58 L386,100" marker-end="url(#cot)"/><path class="ac" d="M212,158 L386,118" marker-end="url(#cot)"/>
<text x="300" y="50" class="s" text-anchor="middle">More larval food</text>
<text x="300" y="185" class="s" text-anchor="middle">Less mortality</text>
</svg>`}
],
terms:[
['Corallivores','Animals that feed on living coral.'],
['Extra-oral digestion','Digestion of food outside the body, for example by pushing the stomach out over prey.'],
['Larval nutrition hypothesis','The idea that extra food for larvae, from nutrient-driven plankton blooms, triggers population outbreaks.']
],
quiz:[
{q:'How does the crown-of-thorns starfish eat coral?',o:['Biting with teeth','Pushing its stomach out over the coral','Filtering plankton','Drilling holes'],a:1,e:'Extra-oral digestion.'},
{q:'When was the first GBR outbreak detected?',o:['1912','1962','1998','2016'],a:1,e:'At Green Island.'},
{q:'How much more likely were outbreaks on fished reefs?',o:['No difference','More than three times','Ten times less','Twice as unlikely'],a:1,e:'Supports the predator removal hypothesis.'}
],
refs:[
'Babcock, R.C., Dambacher, J.M., Morello, E.B., Plagányi, É.E., Hayes, K.R., Sweatman, H.P.A. &amp; Pratchett, M.S. (2016). Assessing different causes of crown-of-thorns starfish outbreaks and appropriate responses for management on the Great Barrier Reef. <i>PLoS ONE</i> 11: e0169048.',
'Hutchings, P., Kingsford, M. &amp; Hoegh-Guldberg, O. (eds) (2019). <i>The Great Barrier Reef: Biology, Environment and Management</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
