SPECIES.push({
id:'malleefowl',name:'Malleefowl',sci:'Leipoa ocellata',group:'Birds',family:'Megapodiidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A ground bird that builds a giant compost heap and tends it for months to keep its eggs at the right temperature.',
summary:'Malleefowl live in dry mallee woodland across southern Australia. They do not sit on their eggs. Instead, a pair builds a large mound of sand and leaf litter, and the eggs are incubated by heat from rotting plant material and the sun. Frith (1956) recorded temperatures inside mounds and showed that the birds keep the egg chamber within a narrow range by adding or removing soil, mainly working to cool it rather than warm it.',
stats:[['Mound diameter','~3–5 m'],['Egg chamber temp','~33–34 °C'],['Eggs per season','~15–25'],['Chicks','Independent at hatching']],
range:[[[116.5,-29],[121,-30],[123,-33],[119,-33.8],[116.5,-32]],[[134,-32],[140,-33],[144,-34],[145,-36.5],[141,-37],[137,-35.5],[134.5,-34]]],
sections:[
{h:'A compost-heap incubator',figs:['mound'],html:`
<p>Malleefowl are <span class="key">megapodes</span>. In winter the pair digs a pit and fills it with leaf litter, which rots after rain and produces heat. Eggs are laid into a chamber in the litter and covered with sand. Frith (1956) found that most incubation heat comes from this fermentation, with sunshine becoming important late in the season.</p>`},
{h:'Constant adjustment',figs:['temp'],html:`
<p>The male tests the mound temperature, probably with his bill, and opens or covers it. In spring he removes sand on cool mornings, and in hot summer he piles more sand on to shade the eggs. Frith (1956) found that the birds' main job is cooling, keeping the chamber near 33–34 °C. Late in autumn, when fermentation fades, they open the mound in the middle of the day so the sun can warm the sand and then cover it again.</p>`},
{h:'Chicks on their own',html:`
<p>Chicks dig their way out of the mound and receive no care from their parents. They are <span class="key">superprecocial</span>, able to run and feed by themselves at once and fly within a day. Freedom from incubation lets parents lay many eggs over a long season, but the cost is months of mound work by the male (Frith 1962).</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Mound building',text:'Leaf litter provides heat as it rots.'},
{type:'Behavioural',title:'Temperature control',text:'Adds or removes sand to hold ~33–34 °C.'},
{type:'Structural',title:'Strong feet',text:'Rake and move large amounts of soil.'},
{type:'Physiological',title:'Large yolky eggs',text:'Support well-developed chicks.'},
{type:'Behavioural',title:'Superprecocial chicks',text:'Independent at hatching.'},
{type:'Behavioural',title:'Long laying season',text:'Many eggs laid over months.'}
],
diagrams:[
{id:'mound',title:'Inside a malleefowl mound',cap:'Rotting leaf litter heats the egg chamber; a sand cap insulates it. After Frith (1956). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Mound cross-section">
<path class="ocf" d="M60,190 Q300,20 540,190 Z"/>
<path class="acf" d="M160,190 Q300,90 440,190 Z"/>
<ellipse cx="270" cy="176" rx="12" ry="8" class="blf"/><ellipse cx="300" cy="180" rx="12" ry="8" class="blf"/><ellipse cx="330" cy="176" rx="12" ry="8" class="blf"/>
<text x="300" y="80" class="o" text-anchor="middle">Sand cap</text>
<text x="300" y="158" class="a" text-anchor="middle">Rotting leaf litter</text>
<text x="300" y="208" class="s" text-anchor="middle">Egg chamber ~33–34 °C</text>
</svg>`},
{id:'temp',title:'What the birds do through the season',cap:'Early on the birds release heat, in summer they add sand to shade the eggs, and in autumn they open the mound to the sun. After Frith (1956). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Seasonal mound management">
<rect x="20" y="50" width="170" height="70" rx="10" class="acf"/><text x="105" y="80" class="a" text-anchor="middle">Spring</text><text x="105" y="102" class="s" text-anchor="middle">open to release heat</text>
<rect x="215" y="50" width="170" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Summer</text><text x="300" y="102" class="s" text-anchor="middle">add sand to shade</text>
<rect x="410" y="50" width="170" height="70" rx="10" class="blf"/><text x="495" y="80" class="b" text-anchor="middle">Autumn</text><text x="495" y="102" class="s" text-anchor="middle">open to the sun</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Where does most incubation heat come from?',o:['The parents\' bodies','Rotting leaf litter','Volcanic soil','Hot springs'],a:1,e:'Frith (1956).'},
{q:'What is the birds\' main job at the mound?',o:['Warming it','Cooling it','Feeding chicks','Guarding against rain'],a:1,e:'They mostly remove heat.'},
{q:'How much care do chicks get after hatching?',o:['Months of feeding','None','A week','Until adult'],a:1,e:'They are superprecocial.'}
],
refs:[
'Frith, H.J. (1956). Temperature regulation in the nesting mounds of the mallee-fowl, <i>Leipoa ocellata</i> Gould. <i>CSIRO Wildlife Research</i> 1: 79–95.',
'Frith, H.J. (1962). <i>The Mallee-fowl: The Bird that Builds an Incubator</i>. Angus &amp; Robertson, Sydney.'
]
});
