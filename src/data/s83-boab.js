SPECIES.push({
id:'boab',name:'Boab',sci:'Adansonia gregorii',group:'Plants',family:'Malvaceae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A bottle-shaped tree of the Kimberley that stores water in its trunk and drops its leaves in the dry.',
summary:'The boab is Australia\'s only baobab, found in the Kimberley of Western Australia and nearby parts of the Northern Territory. Its swollen trunk, up to about 5 m across, stores water through the long dry season, when the tree is leafless. Large white flowers open at night and are visited by hawk-moths. Aboriginal people have used boabs for water, food, fibre and medicine, and some trees bear carvings.',
stats:[['Height','usually ~9–12 m'],['Trunk diameter','up to ~5 m'],['Leaves','shed in the dry season'],['Flowers','white, open at night']],
range:[[[121.8,-17.2],[124,-15.5],[126.5,-14],[128.5,-14.8],[130,-15.5],[129.8,-17.2],[127.5,-18.8],[124.5,-18.8],[122.5,-18.2]]],
sections:[
{h:'A trunk full of water',figs:['trunk'],html:`
<p>The boab trunk is made largely of soft, spongy wood with a high water content. Water absorbed in the wet season is held in this tissue and used through the dry months, a strategy called <span class="key">stem water storage</span>. The trunk swells and shrinks slightly as water is taken up and used.</p>
<p>The bark contains green tissue that can photosynthesise when the tree is leafless, providing a little energy without the water cost of leaves.</p>`},
{h:'Leafless in the dry',figs:['year'],html:`
<p>Boabs are <span class="key">drought deciduous</span>: they shed their leaves in the dry season, when water loss through leaves would be too costly, and grow new leaves and flowers with the wet season, roughly December to May. This timing matches the monsoonal climate of the Kimberley.</p>`},
{h:'Night flowers',html:`
<p>The large, fragrant white flowers open in the evening. Long-tongued hawk-moths visit them for nectar and carry pollen between trees. The hard-shelled fruits contain seeds embedded in a dry, edible pulp.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Swollen trunk',text:'Stores water for the dry season.'},
{type:'Physiological',title:'Drought deciduousness',text:'Sheds leaves to save water.'},
{type:'Physiological',title:'Bark photosynthesis',text:'Green bark tissue fixes carbon when leafless.'},
{type:'Structural',title:'Large night flowers',text:'Attract hawk-moth pollinators.'},
{type:'Structural',title:'Hard-shelled fruit',text:'Protects seeds in a dry environment.'},
{type:'Physiological',title:'Wet-season growth',text:'Leaves and flowers appear with the monsoon.'}
],
diagrams:[
{id:'trunk',title:'Water stored in the trunk',cap:'Spongy, water-rich wood in the swollen trunk stores water absorbed in the wet season for use in the dry. Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Boab water storage">
<path class="ln" d="M40,220 L560,220"/>
<path class="ocf" d="M240,220 Q190,140 240,80 L360,80 Q410,140 360,220 Z"/>
<path class="blf" d="M260,205 Q225,145 262,95 L338,95 Q375,145 340,205 Z"/>
<path class="oc" d="M250,80 L200,30 M280,80 L270,25 M320,80 L330,25 M350,80 L400,30" stroke-width="4"/>
<text x="300" y="155" class="b" text-anchor="middle">Water-rich wood</text>
<path class="ln" d="M380,170 L450,170"/><text x="455" y="174" class="o">Green bark</text>
<text x="300" y="240" class="s" text-anchor="middle">Leafless in the dry season</text>
</svg>`},
{id:'year',title:'The boab year',cap:'New leaves and flowers in the wet season (about December to May); leaf fall and reliance on stored water in the dry. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Boab seasonal cycle">
<rect x="20" y="60" width="270" height="70" rx="12" class="acf"/><text x="155" y="90" class="a" text-anchor="middle">Wet season</text><text x="155" y="115" class="s" text-anchor="middle">Leaves, flowers, water uptake</text>
<rect x="310" y="60" width="270" height="70" rx="12" class="ocf"/><text x="445" y="90" class="o" text-anchor="middle">Dry season</text><text x="445" y="115" class="s" text-anchor="middle">Leafless, uses stored water</text>
<text x="300" y="170" class="s" text-anchor="middle">Monsoonal climate of the Kimberley</text>
</svg>`}
],
terms:[
['Stem water storage','Holding water in swollen stems or trunks for use in dry periods.'],
['Drought deciduous','Shedding leaves during the dry season to reduce water loss.']
],
quiz:[
{q:'Where does the boab store water?',o:['In its roots only','In its swollen trunk','In its fruit','It does not'],a:1,e:'Spongy, water-rich wood.'},
{q:'When does the boab lose its leaves?',o:['Wet season','Dry season','Never','After fire only'],a:1,e:'Drought deciduous.'},
{q:'Which animals pollinate boab flowers?',o:['Bees by day','Hawk-moths at night','Wind','Bats only'],a:1,e:'Flowers open at night.'}
],
refs:[
'Baum, D.A. (1995). A systematic revision of <i>Adansonia</i> (Bombacaceae). <i>Annals of the Missouri Botanical Garden</i> 82: 440–471.',
'O\'Connor, S., Balme, J. et al. (2022). Art in the bark: Indigenous carved boab trees (<i>Adansonia gregorii</i>) in north-west Australia. <i>Antiquity</i> 96: 1574–1591.'
]
});
