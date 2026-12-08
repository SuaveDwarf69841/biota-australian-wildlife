SPECIES.push({
id:'grass-tree',name:'Grass trees',sci:'Xanthorrhoea spp.',group:'Plants',family:'Asphodelaceae',
iucn:'Mostly Least Concern',epbc:'Some species listed',
tagline:'Slow-growing, fire-loving plants that flower after bushfire and record their own fire history in their trunks.',
summary:'Grass trees are long-lived plants with a crown of thin, grass-like leaves on top of a trunk formed from packed old leaf bases. They grow across much of southern and eastern Australia. Trunks lengthen only about 1–2 cm a year, so tall plants can be centuries old. They are highly flammable yet rarely killed by fire, and many flower prolifically in the spring after a burn. Lamont, Wittkuhn and Korczynskyj (2004) reviewed their ecology and physiology.',
stats:[['Trunk growth','~10–20 mm per year'],['Age of 3 m plant','~250 years'],['Flower spike','up to ~3 m'],['Fire response','resprouts and flowers']],
range:[[[114.8,-29.5],[116.5,-30.5],[118.5,-34.3],[117,-35.1],[115,-34.3]],[[137.5,-35],[139,-34.5],[141,-35],[143.5,-35],[146,-33.5],[148.5,-31],[150.5,-27],[152,-24],[153.3,-27.5],[153.6,-29],[152.5,-32.5],[151,-34],[150,-37],[147.5,-38],[145,-38.8],[142,-38.4],[140,-38],[138.5,-35.8]],[[144.6,-40.6],[148.3,-40.9],[148.3,-42.2],[147.2,-43.5],[145.2,-42.4]]],
sections:[
{h:'Built to survive fire',figs:['fire'],html:`
<p>Lamont et al. (2004) reported that burning dead leaves on a grass tree can exceed 1000 °C, yet the temperature 100 mm above the growing tip stays below 60 °C, and the roots are fully insulated. The tightly packed leaf bases and the skirt of dead leaves shield the <span class="key">apical meristem</span>, the growing point at the top of the trunk.</p>
<p>After fire, leaf production can be up to six times faster than on unburnt plants, and <i>X. preissii</i> restores its pre-fire leaf mass in about 40 weeks.</p>`},
{h:'Flowering after fire',figs:['flower'],html:`
<p>Grass trees are most likely to flower in the first spring after a fire, a response known as <span class="key">fire-stimulated flowering</span>. The flower spike can grow up to 100 mm a day and reach about 3 m. Mass flowering after fire floods the landscape with nectar and seed and may help seedlings establish in the nutrient-rich, open ash bed.</p>`},
{h:'A trunk that keeps records',html:`
<p>Each year\'s leaf bases are added to the trunk. Fires blacken the leaf bases present at the time, leaving dark bands. Counting and dating these bands lets researchers reconstruct a plant\'s age and the local <span class="key">fire history</span> over centuries.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Insulating leaf bases',text:'Protect the growing tip and trunk from heat.'},
{type:'Physiological',title:'Rapid post-fire leaf growth',text:'Up to six times faster after a burn.'},
{type:'Physiological',title:'Fire-stimulated flowering',text:'Flowers mainly in the spring after fire.'},
{type:'Structural',title:'Tall flower spike',text:'Grows up to 100 mm a day.'},
{type:'Physiological',title:'Slow, long life',text:'Trunks grow 1–2 cm a year; plants live centuries.'},
{type:'Structural',title:'Narrow, tough leaves',text:'Reduce water loss in dry summers.'}
],
diagrams:[
{id:'fire',title:'Heat shielding of the growing tip',cap:'Burning leaves can exceed 1000 °C, but packed leaf bases keep the apical meristem below 60 °C. After Lamont et al. (2004). Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Grass tree fire protection">
<path class="ln" d="M40,225 L560,225"/>
<rect x="270" y="110" width="60" height="115" class="ocf"/>
${Array.from({length:9},(_,i)=>`<path class="oc" d="M270,${120+i*12} L330,${116+i*12}"/>`).join('')}
${Array.from({length:14},(_,i)=>`<path class="ac" d="M300,105 L${170+i*20},${30+Math.abs(i-6.5)*8}"/>`).join('')}
<circle cx="300" cy="105" r="8" fill="var(--ac)"/>
<text x="470" y="40" class="o">&gt;1000 °C</text>
<path class="ln" d="M310,105 L420,110"/><text x="425" y="114" class="a">Meristem &lt;60 °C</text>
<text x="200" y="180" class="s" text-anchor="end">Packed leaf bases</text>
<path class="ln" d="M205,176 L266,170"/>
</svg>`},
{id:'flower',title:'From fire to flower',cap:'A spring fire is followed by rapid leaf regrowth and mass flowering, with spikes up to about 3 m tall. After Lamont et al. (2004). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Fire then flowering">
<defs><marker id="gtf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="160" height="56" rx="10" class="ocf"/><text x="100" y="103" class="o" text-anchor="middle">Fire</text>
<rect x="220" y="70" width="160" height="56" rx="10" class="acf"/><text x="300" y="103" class="a" text-anchor="middle">Fast leaf regrowth</text>
<rect x="420" y="70" width="160" height="56" rx="10" class="blf"/><text x="500" y="103" class="b" text-anchor="middle">Spring flowering</text>
<path class="ac" d="M182,98 L216,98" marker-end="url(#gtf)"/><path class="ac" d="M382,98 L416,98" marker-end="url(#gtf)"/>
</svg>`}
],
terms:[
['Apical meristem','The growing tip of a shoot or root, where new cells are produced.'],
['Fire-stimulated flowering','Flowering triggered by fire, often in the first season after a burn.'],
['Fire history','The record of when and how often fires have burned an area.']
],
quiz:[
{q:'How hot does the growing tip get during fire?',o:['Over 1000 °C','Below 60 °C','Exactly 100 °C','It burns'],a:1,e:'Lamont et al. (2004).'},
{q:'When do grass trees usually flower?',o:['Every year equally','In the first spring after fire','Only in winter','Never'],a:1,e:'Fire-stimulated flowering.'},
{q:'How fast does the trunk grow?',o:['~1 m a year','~10–20 mm a year','~1 mm a century','~50 cm a year'],a:1,e:'Tall plants are centuries old.'}
],
refs:[
'Lamont, B.B., Wittkuhn, R. &amp; Korczynskyj, D. (2004). Ecology and ecophysiology of grasstrees. <i>Australian Journal of Botany</i> 52: 561–582.'
]
});
