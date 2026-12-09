SPECIES.push({
id:'crucifix-toad',name:'Crucifix toad',sci:'Notaden bennettii',group:'Amphibians',family:'Limnodynastidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A round, yellow burrowing frog that oozes a powerful natural glue to gum up attacking ants.',
summary:'The crucifix toad, also called the holy cross frog, is a round, yellow-green frog with a cross-shaped pattern of dark spots. It lives in the black-soil plains of inland New South Wales and Queensland, spending dry periods buried underground and emerging after heavy rain. When disturbed it releases a sticky skin secretion. Graham et al. (2005) found this secretion is a protein-based glue that sets quickly into a tough, elastic solid that sticks even in wet conditions.',
stats:[['Length','~4–6 cm'],['Active','After heavy rain'],['Diet','Ants and termites'],['Glue water content','~85–90%']],
range:[[[143,-24],[148,-24],[150,-28],[149,-32],[145,-33],[142,-29]]],
sections:[
{h:'A defensive glue',figs:['glue'],html:`
<p>When handled or attacked, the crucifix toad releases a sticky secretion from its skin. Graham et al. (2005) found the glue is made mainly of large proteins and contains about 85–90% water. Moist glue had a tensile strength of up to 78 kPa, and dried glue a shear strength of about 1.7 MPa, while staying flexible. Because it sets fast and sticks to wet surfaces, it can glue up the mouthparts and legs of biting insects such as ants.</p>`},
{h:'Waiting underground',figs:['burrow'],html:`
<p>Black-soil plains flood after summer storms and then dry hard for months. Crucifix toads burrow into the soil and remain inactive in <span class="key">aestivation</span> during dry periods, reducing water loss and energy use. Heavy rain triggers mass emergence, loud calling and rapid breeding in temporary pools, where tadpoles must develop before the water disappears.</p>`},
{h:'Eating ants and termites',html:`
<p>The toad feeds mainly on ants and termites, which emerge in large numbers after rain. Its round body and short legs suit digging rather than leaping. Bright yellow colour may warn predators that the frog is unpleasant, an example of <span class="key">aposematism</span>.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Protein glue',text:'Sticky secretion traps attackers.'},
{type:'Behavioural',title:'Burrowing',text:'Buries itself in dry soil.'},
{type:'Physiological',title:'Aestivation',text:'Dormant during dry periods.'},
{type:'Behavioural',title:'Rain-triggered breeding',text:'Breeds fast in temporary pools.'},
{type:'Structural',title:'Round body, short legs',text:'Suited to digging.'},
{type:'Structural',title:'Warning colour',text:'Yellow skin may deter predators.'}
],
diagrams:[
{id:'glue',title:'Glue properties',cap:'Measured properties of the frog glue. Data from Graham et al. (2005).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Glue properties">
<rect x="20" y="40" width="170" height="80" rx="10" class="acf"/><text x="105" y="74" class="a" text-anchor="middle">85–90%</text><text x="105" y="98" class="s" text-anchor="middle">water in moist glue</text>
<rect x="215" y="40" width="170" height="80" rx="10" class="ocf"/><text x="300" y="74" class="o" text-anchor="middle">up to 78 kPa</text><text x="300" y="98" class="s" text-anchor="middle">moist tensile strength</text>
<rect x="410" y="40" width="170" height="80" rx="10" class="blf"/><text x="495" y="74" class="b" text-anchor="middle">~1.7 MPa</text><text x="495" y="98" class="s" text-anchor="middle">dry shear strength</text>
</svg>`},
{id:'burrow',title:'Dry season and wet season',cap:'Toads stay buried in dry soil and emerge to breed after heavy rain. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Burrowing and emergence">
<path class="ln" d="M20,80 L580,80"/>
<rect x="20" y="80" width="270" height="100" class="ocf"/><ellipse cx="155" cy="140" rx="24" ry="16" class="acf"/>
<text x="155" y="60" class="o" text-anchor="middle">Dry: buried, dormant</text>
<rect x="310" y="60" width="270" height="20" class="blf"/><ellipse cx="445" cy="64" rx="24" ry="14" class="acf"/>
<text x="445" y="40" class="b" text-anchor="middle">After rain: pools, breeding</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What is the toad\'s skin secretion mainly made of?',o:['Fat','Proteins','Sugar','Venom peptides only'],a:1,e:'Graham et al. (2005).'},
{q:'What does the toad do during dry periods?',o:['Migrates','Burrows and aestivates','Climbs trees','Lives in rivers'],a:1,e:'It waits underground.'},
{q:'What triggers breeding?',o:['Cold weather','Heavy rain','Full moon','Fire'],a:1,e:'Temporary pools form.'}
],
refs:[
'Graham, L.D., Glattauer, V., Huson, M.G., Maxwell, J.M., Knott, R.B., White, J.W., Vaughan, P.R., Peng, Y., Tyler, M.J., Werkmeister, J.A. &amp; Ramshaw, J.A.M. (2005). Characterization of a protein-based adhesive elastomer secreted by the Australian frog <i>Notaden bennetti</i>. <i>Biomacromolecules</i> 6: 3300–3312.',
'Anstis, M. (2013). <i>Tadpoles and Frogs of Australia</i>. New Holland, Sydney.'
]
});
