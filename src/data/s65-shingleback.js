SPECIES.push({
id:'shingleback',name:'Shingleback lizard',sci:'Tiliqua rugosa',group:'Reptiles',family:'Scincidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'An armoured, stumpy-tailed skink that keeps the same partner for decades.',
summary:'The shingleback, also called the sleepy lizard or bobtail, is a large skink of southern Australia\'s dry woodlands and shrublands. It has heavy, overlapping scales, a short fat tail that looks like a second head, and a bright blue tongue it flashes at predators. Females give birth to one to three very large young. A field study begun by Michael Bull in South Australia in the early 1980s showed that pairs reunite each spring, some for more than 20 years.',
stats:[['Length','~30–40 cm'],['Young','1–3, live-born'],['Diet','plants, fruit, flowers, invertebrates'],['Longest recorded pairing','27 years']],
range:[[[114,-27],[117,-25.5],[121,-27],[126,-28],[131,-27.5],[136,-26],[141,-26],[146,-25],[150,-26],[150.5,-30],[148,-34],[145,-36.5],[141,-37.5],[138.5,-35.5],[136,-34.5],[134,-32.8],[128,-31.8],[124,-33.8],[117.5,-35.2],[115,-33.8],[114.8,-30]]],
sections:[
{h:'Armour and a decoy tail',figs:['body'],html:`
<p>Shinglebacks are covered in thick, rough scales underlain by bony plates called <span class="key">osteoderms</span>, which make the body hard to bite. The short, broad tail stores fat for times when food is scarce, and its shape resembles the head. A predator that strikes the tail instead of the head is less likely to kill the lizard.</p>
<p>When threatened, a shingleback turns to face the attacker, opens its mouth wide and flashes a broad blue tongue against a pink mouth lining. This sudden <span class="key">deimatic display</span> can startle a predator into hesitating.</p>`},
{h:'Partners for decades',figs:['pairs'],html:`
<p>Leu et al. (2015) analysed 31 years of field data. Partner change was below 34% over five years; 110 partnerships lasted more than 10 years, and the longest recorded pairing was 27 years and still going. Pairs walk together for several weeks before mating each spring, with the male following close behind the female. Familiar pairs mated earlier in the season than new pairs, supporting the idea that <span class="key">mate familiarity</span> improves breeding coordination.</p>
<p>Long-term <span class="key">social monogamy</span> is rare in reptiles, making the shingleback an important model for understanding why pair bonds evolve.</p>`},
{h:'Big babies',html:`
<p>Shinglebacks are <span class="key">viviparous</span>. Young develop for about five months and are born very large, each up to about a third of the mother\'s mass. Large newborns can immediately eat the same food as adults and are less vulnerable to small predators.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Osteoderm armour',text:'Bony plates in the skin resist bites.'},
{type:'Structural',title:'Fat-storing tail',text:'Energy reserve for lean times, shaped like a head.'},
{type:'Behavioural',title:'Blue-tongue display',text:'Startles predators with sudden colour.'},
{type:'Behavioural',title:'Long-term pairing',text:'Pairs reunite each spring for many years.'},
{type:'Physiological',title:'Live birth of large young',text:'Few, very large offspring ready to feed.'},
{type:'Behavioural',title:'Omnivorous diet',text:'Eats plants, fruit, flowers and invertebrates.'}
],
diagrams:[
{id:'body',title:'Two-headed defence',cap:'The short, fat tail resembles the head, and bony osteoderms under the scales provide armour; the blue tongue is flashed in threat. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Shingleback body defences">
<path class="ocf" d="M90,110 Q90,70 160,70 L440,70 Q520,70 520,110 Q520,150 440,150 L160,150 Q90,150 90,110 Z"/>
${Array.from({length:14},(_,i)=>`<path class="oc" d="M${150+i*22},75 l10,15 l-10,15 l10,15 l-10,15"/>`).join('')}
<circle cx="490" cy="100" r="5" fill="#000"/>
<path d="M520,112 L575,105 L575,122 Z" fill="#4b7bff"/>
<path class="ln" d="M120,110 L60,50"/><text x="60" y="40" class="s" text-anchor="middle">Fat tail, head-like</text>
<path class="ln" d="M300,150 L300,190"/><text x="300" y="208" class="o" text-anchor="middle">Osteoderm scales</text>
<text x="560" y="145" class="b" text-anchor="middle">Blue tongue</text>
<text x="490" y="60" class="s" text-anchor="middle">Head</text>
</svg>`},
{id:'pairs',title:'How long shingleback pairs last',cap:'Of partnerships recorded in a 31-year study, 110 lasted more than 10 years and 31 more than 15; the longest was 27 years. After Leu et al. (2015).',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Pair duration bars">
<path class="ln" d="M110,30 L110,190 L560,190"/>
<rect x="150" y="30" width="80" height="160" class="acf"/><text x="190" y="22" class="a" text-anchor="middle">110</text>
<rect x="300" y="146" width="80" height="44" class="acf"/><text x="340" y="138" class="a" text-anchor="middle">31</text>
<rect x="450" y="186" width="80" height="4" class="ocf"/><text x="490" y="178" class="o" text-anchor="middle">1 (27 y)</text>
<text x="190" y="212" class="s" text-anchor="middle">&gt;10 years</text><text x="340" y="212" class="s" text-anchor="middle">&gt;15 years</text><text x="490" y="212" class="s" text-anchor="middle">Longest</text>
<text x="60" y="110" class="s" text-anchor="middle" transform="rotate(-90 60 110)">Partnerships</text>
</svg>`}
],
terms:[
['Osteoderms','Bony plates embedded in the skin of some reptiles and amphibians.'],
['Deimatic display','A sudden display, such as flashing bright colours, that startles a predator.'],
['Mate familiarity','Knowledge of a partner from previous breeding seasons, which can improve coordination of breeding.'],
['Social monogamy','A breeding system in which one male and one female pair and associate, though not necessarily mating exclusively.']
],
quiz:[
{q:'What is the shingleback\'s blue tongue used for?',o:['Smelling only','Startling predators','Catching insects','Cooling'],a:1,e:'A deimatic display.'},
{q:'What was the longest recorded pairing?',o:['2 years','10 years','27 years','50 years'],a:2,e:'Leu et al. (2015).'},
{q:'What advantage did familiar pairs have?',o:['Larger young','Mated earlier','Lived longer','Ate more'],a:1,e:'Supports the mate familiarity hypothesis.'},
{q:'Why might a head-shaped tail help?',o:['Stores water','Misdirects predator attacks','Helps swimming','Attracts mates'],a:1,e:'Strikes to the tail are less deadly.'}
],
refs:[
'Leu, S.T., Burzacott, D., Whiting, M.J. &amp; Bull, C.M. (2015). Mate familiarity affects pairing behaviour in a long-term monogamous lizard: evidence from detailed bio-logging and a 31-year field study. <i>Ethology</i> 121: 760–768.',
'Bull, C.M. (1988). Mate fidelity in an Australian lizard <i>Trachydosaurus rugosus</i>. <i>Behavioral Ecology and Sociobiology</i> 23: 45–49.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing, Melbourne.'
]
});
