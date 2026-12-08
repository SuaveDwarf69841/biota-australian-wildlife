SPECIES.push({
id:'brush-turkey',name:'Australian brush-turkey',sci:'Alectura lathami',group:'Birds',family:'Megapodiidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bird that never sits on its eggs, incubating them instead in a giant compost heap.',
summary:'The Australian brush-turkey is a megapode, one of a family of birds that incubate their eggs with heat from outside the body. Males rake leaf litter into mounds up to several metres across, and heat from decomposing plant material warms the eggs. The male tends the mound for months, adjusting it to hold the right temperature. Chicks hatch fully feathered, dig their way out and live independently from the first day.',
stats:[['Length','~60–75 cm'],['Mound','up to ~4 m wide, ~1 m high'],['Heat source','microbial decomposition'],['Parental care after hatching','none']],
range:[[[142.5,-11],[143.5,-14],[145.5,-16.5],[146.5,-19],[149,-21],[150.8,-23],[153.3,-27],[153.6,-29],[152.6,-32.5],[151,-34.5],[149.8,-34],[150.4,-30],[149,-26],[147,-22.5],[145,-18.5],[143,-15],[141.8,-11.8]]],
sections:[
{h:'A compost incubator',figs:['mound'],html:`
<p>Most birds warm their eggs with their own bodies. <span class="key">Megapodes</span> instead use external heat. The male brush-turkey rakes leaf litter, twigs and soil into a large mound. Bacteria and fungi break down the moist plant material, and this <span class="key">microbial decomposition</span> releases heat. Females lay eggs in holes dug into the warm core and leave.</p>
<p>The male checks the temperature by probing the mound with his bill and adds or removes material to keep the egg zone within a narrow range, usually around the low to mid 30s °C. This behavioural control of incubation temperature replaces the physiological warmth of brooding.</p>`},
{h:'Temperature shapes the brood',figs:['sexratio'],html:`
<p>Göth &amp; Booth (2005) incubated brush-turkey eggs at different constant temperatures. More males hatched at low temperatures and more females at high temperatures, with a 1:1 ratio at the average temperature found in natural mounds. The shift was explained by temperature-sensitive, sex-biased embryo mortality rather than by temperature deciding sex. Chicks from cooler eggs were also lighter. A well-tended mound therefore matters for both survival and the sex mix of the young.</p>`},
{h:'Born ready',html:`
<p>Brush-turkey chicks are <span class="key">superprecocial</span>: they hatch with flight feathers, dig up through as much as a metre of mound material, and can feed, hide and fly within hours. No parent ever cares for them. Large egg yolk reserves provide the energy for this long development and the climb out.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Suburban success',html:`
<p>Brush-turkeys have spread into the suburbs of Brisbane and Sydney, where garden mulch provides ideal mound material. Large, strong feet built for raking leaf litter can move several tonnes of material in a season.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Mound building',text:'Males rake leaf litter into heat-producing incubation mounds.'},
{type:'Behavioural',title:'Temperature control',text:'Adding or removing material keeps eggs in a narrow range.'},
{type:'Structural',title:'Bill as thermometer',text:'Males probe the mound to sense temperature.'},
{type:'Structural',title:'Powerful raking feet',text:'Move large volumes of litter and soil.'},
{type:'Physiological',title:'Yolk-rich eggs',text:'Fuel long development and hatching without care.'},
{type:'Physiological',title:'Superprecocial chicks',text:'Independent and able to fly within hours of hatching.'}
],
diagrams:[
{id:'mound',title:'Inside an incubation mound',cap:'Decomposing leaf litter in the mound core produces heat; eggs are buried in the warm zone while the male adjusts the covering layer. Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Brush-turkey mound cross-section">
<path class="ln" d="M20,210 L580,210"/>
<path class="ocf" d="M80,210 Q300,20 520,210 Z"/>
<path class="acf" d="M170,210 Q300,90 430,210 Z"/>
${[0,1,2,3,4].map(i=>`<ellipse cx="${230+i*35}" cy="${175-(i%2)*15}" rx="10" ry="14" fill="#f4eee0"/>`).join('')}
<text x="300" y="130" class="a" text-anchor="middle">Warm core</text>
<path class="ln" d="M380,165 L470,120"/><text x="475" y="118" class="s">Eggs</text>
<path class="ln" d="M150,150 L90,100"/><text x="90" y="92" class="o" text-anchor="middle">Leaf litter cover</text>
<text x="300" y="238" class="s" text-anchor="middle">Heat from microbial decomposition</text>
</svg>`},
{id:'sexratio',title:'Incubation temperature and hatchling sex',cap:'Cool incubation produced more males, warm incubation more females, with an even ratio near the average natural mound temperature. After Göth &amp; Booth (2005). Schematic, not real data.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Sex ratio versus temperature">
<path class="ln" d="M90,30 L90,190 L560,190"/>
<text x="40" y="110" class="s" text-anchor="middle" transform="rotate(-90 40 110)">Proportion male</text>
<path class="ln" d="M90,110 L560,110" stroke-dasharray="4 4"/><text x="555" y="102" class="s" text-anchor="end">1:1</text>
<path class="ac" d="M120,50 Q325,110 530,170" stroke-width="3"/>
<text x="140" y="215" class="b" text-anchor="middle">Cooler</text><text x="325" y="215" class="s" text-anchor="middle">Mound average</text><text x="510" y="215" class="o" text-anchor="middle">Warmer</text>
<circle cx="325" cy="110" r="6" fill="var(--ac)"/>
</svg>`}
],
terms:[
['Megapodes','Mound-building birds of the family Megapodiidae that incubate eggs with external heat sources rather than body heat.'],
['Microbial decomposition','The breakdown of dead organic matter by bacteria and fungi, which releases heat.'],
['Superprecocial','Describes young that hatch fully independent, needing no parental care at all.']
],
quiz:[
{q:'What heats a brush-turkey mound?',o:['The male sitting on it','Microbial decomposition','Volcanic soil','Only sunlight'],a:1,e:'Decomposing plant material releases heat.'},
{q:'How does the male control mound temperature?',o:['By panting','Adding or removing material','Pouring water','He cannot'],a:1,e:'He probes the mound and adjusts it.'},
{q:'What did Göth & Booth (2005) find at cooler temperatures?',o:['More females','More males','No hatching','Larger chicks'],a:1,e:'Caused by sex-biased embryo mortality.'},
{q:'What care do chicks receive after hatching?',o:['Both parents feed them','None','The male guards them','Females carry them'],a:1,e:'They are superprecocial.'}
],
refs:[
'Göth, A. &amp; Booth, D.T. (2005). Temperature-dependent sex ratio in a bird. <i>Biology Letters</i> 1: 31–33.',
'Jones, D.N., Dekker, R.W.R.J. &amp; Roselaar, C.S. (1995). <i>The Megapodes</i>. Oxford University Press, Oxford.'
]
});
