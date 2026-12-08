SPECIES.push({
id:'northern-quoll',name:'Northern quoll',sci:'Dasyurus hallucatus',group:'Marsupials',family:'Dasyuridae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A spotted marsupial hunter whose males breed once and die, now taught by scientists to refuse cane toads.',
summary:'The northern quoll is the smallest of Australia\'s four quolls, a cat-sized carnivorous marsupial of rocky country and savanna across northern Australia. It eats insects, small vertebrates, fruit and nectar. Males live hard and fast: after a frantic first breeding season almost all of them die. The arrival of poisonous cane toads caused local extinctions, and experiments showed that quolls can be trained to avoid toads.',
stats:[['Mass','~300–900 g'],['Male lifespan','~1 year'],['Female lifespan','~2–3 years'],['Litter','up to 8 young']],
range:[[[116.5,-20.5],[119.5,-20.3],[120,-22],[117,-22.5]],[[123.5,-16.5],[126,-14.5],[128.5,-15],[128,-17.5],[125,-18]],[[130.5,-12.3],[134,-12],[135,-13.5],[132.5,-15],[130.5,-14]],[[143.5,-14],[145.4,-15],[146.5,-19],[149,-21.5],[151.5,-24.5],[150,-25.5],[146.5,-22],[144.5,-18.5]]],
sections:[
{h:'Breed once, then die',figs:['semel'],html:`
<p>Oakwood, Bradley &amp; Cockburn (2001) followed a wild population in the Northern Territory. After the single, intense mating season, nearly all males died, with weight loss, anaemia and parasite loads typical of severe stress. Males are therefore <span class="key">semelparous</span>, while females can survive to breed in a second or third year. Northern quolls are the largest mammal known to show male die-off.</p>
<p>Investing everything in one season makes sense when food is seasonal and male survival to a second year is unlikely anyway. Each male\'s best strategy is to mate with as many females as possible in his single chance.</p>`},
{h:'Teaching quolls to avoid toads',figs:['cta'],html:`
<p>Quolls attack cane toads as they would native frogs and are killed by the toads\' toxins. O\'Donnell, Webb &amp; Shine (2010) fed young quolls a dead toad laced with a nausea-inducing chemical. The quolls formed a <span class="key">conditioned taste aversion</span> and then avoided live toads. After release, toad-smart quolls survived much better: daily survival was 0.88 versus 0.58 for males and 0.94 versus 0.84 for females.</p>`},
{h:'A generalist hunter',html:`
<p>Northern quolls are mainly nocturnal and den in rock crevices and tree hollows. They have sharp teeth, strong jaws and a broad, mixed diet, which lets them use whatever food the season provides. Rough pads on the feet help them climb rocks and trees.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Male semelparity',text:'Males invest everything in one breeding season.'},
{type:'Behavioural',title:'Learned toad avoidance',text:'Conditioned taste aversion protects trained quolls.'},
{type:'Structural',title:'Carnivore dentition',text:'Sharp teeth for a mixed animal diet.'},
{type:'Structural',title:'Ridged foot pads',text:'Grip rocks and tree trunks.'},
{type:'Behavioural',title:'Rock-den use',text:'Shelters in crevices by day.'},
{type:'Behavioural',title:'Generalist diet',text:'Eats insects, vertebrates, fruit and nectar.'}
],
diagrams:[
{id:'semel',title:'Male die-off after breeding',cap:'Males and females are present through the first breeding season; afterwards nearly all males die while many females survive to breed again. After Oakwood, Bradley &amp; Cockburn (2001). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Survival of male and female quolls">
<path class="ln" d="M90,30 L90,190 L560,190"/>
<text x="40" y="110" class="s" text-anchor="middle" transform="rotate(-90 40 110)">Animals alive</text>
<path class="bl" d="M100,50 L300,60 L340,180 L540,186" stroke-width="3"/>
<path class="oc" d="M100,60 L300,75 L360,110 L540,140" stroke-width="3"/>
<rect x="250" y="30" width="80" height="160" fill="var(--ac)" opacity=".1"/>
<text x="290" y="24" class="a" text-anchor="middle">Mating season</text>
<text x="545" y="180" class="b" text-anchor="end">Males</text><text x="545" y="120" class="o" text-anchor="end">Females</text>
<text x="325" y="212" class="s" text-anchor="middle">Time (first year to second year)</text>
</svg>`},
{id:'cta',title:'Toad-smart versus naive quolls',cap:'Mean daily apparent survival after release for quolls trained to avoid toads compared with untrained quolls. Data from O\'Donnell, Webb &amp; Shine (2010).',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Survival bar chart">
<path class="ln" d="M90,30 L90,190 L560,190"/>
<rect x="120" y="40" width="60" height="150" class="acf"/><rect x="190" y="56" width="60" height="134" class="lnf"/>
<rect x="340" y="49" width="60" height="141" class="acf"/><rect x="410" y="103" width="60" height="87" class="lnf"/>
<text x="150" y="34" class="a" text-anchor="middle">0.94</text><text x="220" y="50" class="s" text-anchor="middle">0.84</text>
<text x="370" y="43" class="a" text-anchor="middle">0.88</text><text x="440" y="97" class="s" text-anchor="middle">0.58</text>
<text x="185" y="212" class="s" text-anchor="middle">Females</text><text x="405" y="212" class="s" text-anchor="middle">Males</text>
<rect x="490" y="40" width="14" height="14" class="acf"/><text x="510" y="52" class="a">Trained</text>
<rect x="490" y="64" width="14" height="14" class="lnf"/><text x="510" y="76" class="s">Naive</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What happens to most male northern quolls after their first breeding season?',o:['They migrate','They die','They hibernate','They become female'],a:1,e:'Male semelparity.'},
{q:'How were quolls taught to avoid toads?',o:['Electric fences','Eating a toad laced with a nausea-causing chemical','Watching other quolls','Toad-shaped toys'],a:1,e:'Conditioned taste aversion.'},
{q:'What was the daily survival of naive males?',o:['0.94','0.84','0.58','0.99'],a:2,e:'Compared with 0.88 for trained males.'}
],
refs:[
'Oakwood, M., Bradley, A.J. &amp; Cockburn, A. (2001). Semelparity in a large marsupial. <i>Proceedings of the Royal Society B</i> 268: 407–411.',
'O\'Donnell, S., Webb, J.K. &amp; Shine, R. (2010). Conditioned taste aversion enhances the survival of an endangered predator imperilled by a toxic invader. <i>Journal of Applied Ecology</i> 47: 558–565.'
]
});
