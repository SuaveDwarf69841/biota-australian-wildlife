SPECIES.push({
id:'mulga',name:'Mulga',sci:'Acacia aneura (complex)',group:'Plants',family:'Fabaceae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A desert wattle shaped like a funnel, catching rain and pouring it down its own trunk.',
summary:'Mulga is a group of closely related wattles that dominates huge areas of arid and semi-arid Australia, forming open woodlands and shrublands. Instead of true leaves, mulga has narrow, upward-angled phyllodes. Its branches slope upwards and inwards, so rain running off the canopy is channelled down the stems to the base, a pattern studied by Pressland (1973). Mulga fixes nitrogen with root bacteria and survives long droughts.',
stats:[['Height','~2–10 m'],['Leaves','phyllodes (flattened stalks)'],['Woodland cover','~20% of Australia'],['Nitrogen','fixed by root nodule bacteria']],
range:[[[114,-23],[118,-22],[123,-21.5],[128,-20],[133,-20.5],[136,-21],[140,-22],[145,-23],[148,-25],[148.5,-28.5],[146,-31],[142,-32],[138,-31],[134,-30.5],[128,-29.5],[123,-30.5],[118.5,-30],[115,-28.5],[114,-25.5]]],
sections:[
{h:'Phyllodes instead of leaves',html:`
<p>Seedlings have feathery true leaves, but adult mulga bears <span class="key">phyllodes</span>: flattened leaf stalks that do the work of leaves. They are narrow, thick and held nearly upright, so the midday sun strikes them at a low angle and they heat up less. Thick cuticle and sunken stomata reduce water loss. Fine hairs and resin in some forms add to this protection.</p>`},
{h:'A funnel for rain',figs:['funnel'],html:`
<p>Mulga\'s branches angle upward and inward, so rain falling on the canopy runs down phyllodes and branches to the trunk. This <span class="key">stemflow</span> delivers water to the soil right at the base of the tree, where it soaks deeper than rain falling on open ground. Pressland (1973) measured how mulga woodland splits rainfall into throughfall, stemflow and interception; stemflow volume increased with tree size. Concentrating water near the roots is a major advantage in a land of small, irregular falls.</p>`},
{h:'Self-fertilising',figs:['nfix'],html:`
<p>Like other wattles, mulga forms root nodules containing rhizobia bacteria that perform <span class="key">nitrogen fixation</span>, converting nitrogen gas into ammonia the plant can use. In nutrient-poor desert soils this gives mulga a supply of nitrogen, and its fallen phyllodes enrich the soil beneath it.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Mulga in the landscape',html:`
<p>Mulga lands often form bands across gentle slopes, alternating with bare ground. Runoff from bare areas collects in the vegetated bands, supporting dense growth. Mulga seeds were ground into flour by Aboriginal people, and the hard wood was used for boomerangs and spear throwers. Mulga is sensitive to fire, so frequent fires can shift woodland towards grassland.</p>`}
],
adaptations:[
{type:'Structural',title:'Upright phyllodes',text:'Reduce heat load and water loss.'},
{type:'Structural',title:'Funnel-shaped canopy',text:'Channels rain down stems as stemflow.'},
{type:'Structural',title:'Thick cuticle, sunken stomata',text:'Limit transpiration.'},
{type:'Physiological',title:'Nitrogen fixation',text:'Root bacteria supply nitrogen in poor soils.'},
{type:'Physiological',title:'Drought tolerance',text:'Survives long dry periods.'},
{type:'Structural',title:'Deep and shallow roots',text:'Tap stemflow water and deeper soil moisture.'}
],
diagrams:[
{id:'funnel',title:'How mulga funnels rain',cap:'Rain intercepted by upward-angled branches runs down the stems (stemflow) and soaks in at the base, while some falls through gaps (throughfall). After Pressland (1973). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Mulga stemflow">
<defs><marker id="mga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac2)"/></marker></defs>
<path class="ln" d="M20,200 L580,200"/>
<path class="oc" d="M300,200 L300,140 M300,140 L220,60 M300,140 L380,60 M300,160 L250,90 M300,160 L350,90" stroke-width="4"/>
<path class="acf" d="M200,60 Q300,20 400,60 L380,70 Q300,40 220,70 Z"/>
${[0,1,2,3,4,5,6].map(i=>`<path class="bl" d="M${190+i*35},5 L${190+i*35},25"/>`).join('')}
<path class="bl" d="M240,80 L295,150" marker-end="url(#mga)" stroke-dasharray="3 3"/>
<path class="bl" d="M360,80 L305,150" marker-end="url(#mga)" stroke-dasharray="3 3"/>
<ellipse cx="300" cy="212" rx="60" ry="11" class="blf"/>
<text x="300" y="252" class="b" text-anchor="middle">Wet zone at the base</text>
<text x="250" y="128" class="b" text-anchor="end">Stemflow</text>
<path class="bl" d="M470,40 L470,190" stroke-dasharray="3 3"/><text x="480" y="180" class="s">Throughfall</text>
</svg>`},
{id:'nfix',title:'Nitrogen fixation in root nodules',cap:'Rhizobia in root nodules convert nitrogen gas into ammonia for the plant; the plant supplies sugars. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Root nodule nitrogen fixation">
<defs><marker id="mgb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="oc" d="M150,20 L150,200 M150,80 L80,140 M150,120 L230,180" stroke-width="3"/>
<circle cx="110" cy="115" r="14" class="acf"/><circle cx="195" cy="150" r="14" class="acf"/>
<rect x="300" y="40" width="260" height="60" rx="10" class="lnf"/><text x="430" y="76" class="s" text-anchor="middle">N2 from soil air</text>
<rect x="300" y="130" width="260" height="60" rx="10" class="acf"/><text x="430" y="166" class="a" text-anchor="middle">NH3 to the plant</text>
<path class="ac" d="M430,102 L430,126" marker-end="url(#mgb)"/>
<path class="ln" d="M210,150 L296,160"/><text x="250" y="210" class="s" text-anchor="middle">Nodule with rhizobia</text>
</svg>`}
],
terms:[
['Phyllodes','Flattened leaf stalks that function as leaves, as in many Australian wattles.'],
['Stemflow','Rainwater that runs down plant stems and trunks to the ground.'],
['Nitrogen fixation','The conversion of atmospheric nitrogen gas into ammonia by bacteria, making nitrogen available to plants.']
],
quiz:[
{q:'What are mulga phyllodes?',o:['Flowers','Flattened leaf stalks acting as leaves','Roots','Seed pods'],a:1,e:'They replace true leaves in adults.'},
{q:'What does the funnel-shaped canopy do?',o:['Shades animals','Channels rain to the base','Catches insects','Spreads seed'],a:1,e:'Stemflow concentrates water at the roots.'},
{q:'Which organisms fix nitrogen for mulga?',o:['Mycorrhizal fungi','Rhizobia bacteria','Termites','Algae'],a:1,e:'In root nodules.'}
],
refs:[
'Pressland, A.J. (1973). Rainfall partitioning by an arid woodland (<i>Acacia aneura</i> F. Muell.) in south-western Queensland. <i>Australian Journal of Botany</i> 21: 235–245.',
'Maslin, B.R. &amp; Reid, J.E. (2012). A taxonomic revision of mulga (<i>Acacia aneura</i> and its close relatives: Fabaceae) in Western Australia. <i>Nuytsia</i> 22: 129–267.'
]
});
