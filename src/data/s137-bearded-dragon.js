SPECIES.push({
id:'bearded-dragon',name:'Central bearded dragon',sci:'Pogona vitticeps',group:'Reptiles',family:'Agamidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A spiky desert lizard whose eggs can switch sex in the heat and whose skin changes colour to warm up.',
summary:'The central bearded dragon lives in the arid and semi-arid interior of eastern Australia. It puffs out a spiny throat "beard" when threatened and signals with head-bobs and arm-waves. Its sex is normally set by chromosomes, but Quinn et al. (2007) and Holleley et al. (2015) showed that hot incubation can override this, turning genetic males into fertile females. It also darkens or lightens its skin to help control its temperature (Smith et al. 2016).',
stats:[['Length','up to ~50 cm'],['Sex chromosomes','ZZ male, ZW female'],['Sex reversal','At hot incubation'],['Diet','Insects and plants']],
range:[],
points:[[133.9,-23.7,'Central Australia'],[137.5,-29.0,'Northern SA'],[145.0,-31.5,'Western NSW']],
sections:[
{h:'Hot eggs, switched sex',figs:['sex'],html:`
<p>In bearded dragons, females have ZW <span class="key">sex chromosomes</span> and males have ZZ. Quinn et al. (2007) found that when eggs are incubated hot, ZZ embryos develop as females, a process called <span class="key">sex reversal</span>. Holleley et al. (2015) then found sex-reversed females in wild populations and showed they were fertile and laid eggs. So in this lizard, both genes and nest temperature shape whether a hatchling becomes male or female.</p>`},
{h:'Colour as a heater',figs:['colour'],html:`
<p>Bearded dragons rely on the sun for body heat, a key part of <span class="key">thermoregulation</span> in reptiles. Smith et al. (2016) found that dragons darken their backs when cool, absorbing more sunlight, and lighten as they warm up. Different body regions changed in different ways: the back tracked temperature, while the throat and beard changed mainly during social signalling.</p>`},
{h:'Beards and arm-waves',html:`
<p>When threatened, a bearded dragon opens its mouth, flattens its body and puffs out the spiny skin under its chin, making it look bigger. Dominant males head-bob to assert themselves, while slow arm-waving is used as a submissive or appeasing signal. These displays let dragons settle disputes without always fighting.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Sex reversal',text:'Hot eggs make ZZ embryos female.'},
{type:'Physiological',title:'Colour change',text:'Darkens to warm, lightens when hot.'},
{type:'Behavioural',title:'Basking',text:'Uses the sun to heat up.'},
{type:'Structural',title:'Spiny beard',text:'Puffs out to look bigger.'},
{type:'Behavioural',title:'Head-bobs and arm-waves',text:'Signals dominance or submission.'},
{type:'Behavioural',title:'Varied diet',text:'Eats insects and plants.'}
],
diagrams:[
{id:'sex',title:'Genes and temperature',cap:'ZW embryos become females. ZZ embryos become males at normal temperatures but females when incubated hot. After Quinn et al. (2007) and Holleley et al. (2015). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sex determination in bearded dragons">
<defs><marker id="bdd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="20" width="140" height="50" rx="10" class="blf"/><text x="100" y="50" class="b" text-anchor="middle">ZW embryo</text>
<rect x="30" y="140" width="140" height="50" rx="10" class="blf"/><text x="100" y="170" class="b" text-anchor="middle">ZZ embryo</text>
<rect x="420" y="20" width="150" height="50" rx="10" class="acf"/><text x="495" y="50" class="a" text-anchor="middle">Female</text>
<rect x="420" y="90" width="150" height="50" rx="10" class="acf"/><text x="495" y="120" class="a" text-anchor="middle">Female (reversed)</text>
<rect x="420" y="160" width="150" height="50" rx="10" class="ocf"/><text x="495" y="190" class="o" text-anchor="middle">Male</text>
<path class="ac" d="M172,45 L416,45" marker-end="url(#bdd)"/>
<path class="ac" d="M172,160 L416,118" marker-end="url(#bdd)"/><text x="290" y="125" class="s" text-anchor="middle">hot incubation</text>
<path class="ac" d="M172,170 L416,185" marker-end="url(#bdd)"/><text x="290" y="200" class="s" text-anchor="middle">cooler incubation</text>
</svg>`},
{id:'colour',title:'Colour change with temperature',cap:'The back is darker when cool, absorbing more sunlight, and paler when warm. After Smith et al. (2016). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Colour change">
<rect x="30" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="155" y="65" class="o" text-anchor="middle">Cool morning</text>
<text x="155" y="95" class="s" text-anchor="middle">dark back</text>
<text x="155" y="120" class="s" text-anchor="middle">absorbs more heat</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="445" y="65" class="a" text-anchor="middle">Warmed up</text>
<text x="445" y="95" class="s" text-anchor="middle">pale back</text>
<text x="445" y="120" class="s" text-anchor="middle">reflects more light</text>
</svg>`}
],
terms:[
['Sex chromosomes','Chromosomes that differ between the sexes and help set an animal\'s sex, such as ZZ/ZW in bearded dragons.'],
['Sex reversal','Development as the sex opposite to that expected from an individual\'s sex chromosomes.']
],
quiz:[
{q:'What happens to ZZ bearded dragon embryos incubated hot?',o:['They die','They develop as females','They become larger males','Nothing changes'],a:1,e:'Quinn et al. (2007).'},
{q:'Why does a cool bearded dragon darken its back?',o:['To hide from birds','To absorb more sunlight','To attract mates only','To lose heat'],a:1,e:'Smith et al. (2016).'},
{q:'What does slow arm-waving usually signal?',o:['Aggression','Submission or appeasement','Hunger','Egg laying'],a:1,e:'Head-bobs signal dominance.'}
],
refs:[
'Quinn, A.E., Georges, A., Sarre, S.D., Guarino, F., Ezaz, T. &amp; Graves, J.A.M. (2007). Temperature sex reversal implies sex gene dosage in a reptile. <i>Science</i> 316: 411.',
'Holleley, C.E., O\'Meally, D., Sarre, S.D., Graves, J.A.M., Ezaz, T., Matsubara, K., Azad, B., Zhang, X. &amp; Georges, A. (2015). Sex reversal triggers the rapid transition from genetic to temperature-dependent sex. <i>Nature</i> 523: 79–82.',
'Smith, K.R., Cadena, V., Endler, J.A., Kearney, M.R., Porter, W.P. &amp; Stuart-Fox, D. (2016). Colour change on different body regions provides thermal and signalling advantages in bearded dragon lizards. <i>Proceedings of the Royal Society B</i> 283: 20160626.'
]
});
