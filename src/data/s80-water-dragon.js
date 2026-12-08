SPECIES.push({
id:'water-dragon',name:'Eastern water dragon',sci:'Intellagama lesueurii',group:'Reptiles',family:'Agamidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A creek-side lizard that dives to escape danger and chooses nest sites to balance its brood\'s sex ratio.',
summary:'Eastern water dragons live along creeks, rivers and lakes of eastern Australia, from Cape York to Victoria, and are common in city parks. They bask on branches and rocks overhanging water and drop into it when threatened, swimming with their long, flattened tails and staying submerged for long periods. Females dig nests in open, sunny soil, and nest temperature affects the sex of the hatchlings.',
stats:[['Length','up to ~1 m including tail'],['Tail','about two-thirds of total length'],['Clutch','~6–18 eggs'],['Habitat','beside fresh water']],
range:[[[142.5,-11],[143.5,-14],[145.5,-16.5],[146.5,-19],[149,-21],[150.8,-23],[153.3,-27],[153.6,-29],[152.6,-32.5],[151,-34.5],[150,-37],[147.5,-37.9],[146,-38],[146.5,-36.5],[148.8,-35],[150,-31],[150.5,-27],[148.5,-23.5],[146,-20],[144.3,-17],[142.8,-13.5]]],
sections:[
{h:'Escape into water',figs:['escape'],html:`
<p>Water dragons perch on branches above water, where they bask and watch for danger. When threatened, they drop into the water and swim away using their laterally flattened tail, then hide on the bottom. Like many diving reptiles, they can slow their heart rate and remain underwater for long periods, a <span class="key">dive response</span> that conserves oxygen.</p>`},
{h:'Mothers choose the nest temperature',figs:['nest'],html:`
<p>Water dragons have <span class="key">temperature-dependent sex determination</span>. Doody et al. (2006) compared populations across 19 degrees of latitude and 1,200 m of elevation. Although air and soil temperatures varied greatly, nest temperatures did not differ significantly among sites. At cooler sites, females chose more open nest sites that received more sun, and to a lesser degree nested at different times. This <span class="key">nest-site choice</span> compensated for climate and kept hatchling sex ratios balanced.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Signals and territories',html:`
<p>Males defend territories along the water\'s edge, signalling with head-bobs, arm-waves and displays of their bright chest colours. Living in groups along creeks, water dragons can become very tolerant of people in parks.</p>`}
],
adaptations:[
{type:'Structural',title:'Flattened swimming tail',text:'Propels the lizard underwater.'},
{type:'Physiological',title:'Dive response',text:'Slowed heart rate extends time underwater.'},
{type:'Behavioural',title:'Perching over water',text:'Allows instant escape by dropping in.'},
{type:'Behavioural',title:'Nest-site choice',text:'Mothers select sunnier sites in cool climates.'},
{type:'Physiological',title:'Temperature-dependent sex',text:'Nest temperature affects hatchling sex.'},
{type:'Behavioural',title:'Visual displays',text:'Head-bobs and arm-waves signal territory.'}
],
diagrams:[
{id:'escape',title:'Bask, drop and dive',cap:'A water dragon basks on a branch over a creek, drops into the water when threatened, and hides on the bottom. Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Water dragon escape">
<defs><marker id="wda" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="110" width="560" height="100" class="blf"/>
<path class="oc" d="M20,50 L360,70" stroke-width="8"/>
<path class="acf" d="M200,52 L260,56 L300,62 L260,66 L200,62 Z"/>
<path class="ac" d="M280,72 Q320,100 330,150" marker-end="url(#wda)" stroke-dasharray="4 4"/>
<path class="acf" d="M300,185 L360,188 L410,194 L360,198 L300,195 Z"/>
<text x="140" y="30" class="o" text-anchor="middle">Basking branch</text>
<text x="470" y="130" class="b" text-anchor="middle">Creek</text>
<text x="450" y="185" class="a">Hides on bottom</text>
</svg>`},
{id:'nest',title:'Compensating for a cooler climate',cap:'At cool sites females choose more open, sunnier nest sites, so nest temperatures and sex ratios stay similar to those at warm sites. After Doody et al. (2006). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Nest site choice">
<rect x="20" y="30" width="260" height="150" rx="12" class="ocf"/><text x="150" y="60" class="o" text-anchor="middle">Warm site</text>
<text x="150" y="100" class="s" text-anchor="middle">Shadier nests</text><text x="150" y="130" class="s" text-anchor="middle">Nest ~ target temperature</text>
<rect x="320" y="30" width="260" height="150" rx="12" class="blf"/><text x="450" y="60" class="b" text-anchor="middle">Cool site</text>
<text x="450" y="100" class="s" text-anchor="middle">More open, sunnier nests</text><text x="450" y="130" class="s" text-anchor="middle">Nest ~ target temperature</text>
<text x="300" y="205" class="a" text-anchor="middle">Similar sex ratios at both</text>
</svg>`}
],
terms:[
['Dive response','Physiological changes during diving, such as a slowed heart rate, that conserve oxygen.'],
['Nest-site choice','Selection of a place to lay eggs, which can control the temperature and moisture eggs experience.']
],
quiz:[
{q:'How do water dragons escape predators?',o:['Climb higher','Drop into water and dive','Play dead','Change colour'],a:1,e:'They hide on the bottom.'},
{q:'What did Doody et al. (2006) find at cooler sites?',o:['Deeper nests','More open, sunnier nests','No nesting','More males'],a:1,e:'Nest choice compensated for climate.'},
{q:'What helps water dragons stay underwater?',o:['Gills','A dive response that slows the heart','Air sacs in the tail','Skin gills'],a:1,e:'Conserves oxygen.'}
],
refs:[
'Doody, J.S., Guarino, E., Georges, A., Corey, B. &amp; Murray, G. (2006). Nest site choice compensates for climate effects on sex ratios in a lizard with environmental sex determination. <i>Evolutionary Ecology</i> 20: 307–330.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing, Melbourne.'
]
});
