SPECIES.push({
id:'rakali',name:'Rakali (water rat)',sci:'Hydromys chrysogaster',group:'Placental mammals',family:'Muridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A native rodent built like a small otter, which has learned to eat cane toads by cutting out the safe parts.',
summary:'The rakali is one of Australia\'s native rodents, found in rivers, lakes, estuaries and coasts across much of the continent and Tasmania. It is large for a rodent, with partly webbed hind feet, dense waterproof fur and a thick tail with a white tip. A skilled predator, it eats fish, crayfish, mussels, frogs and waterbirds. Parrott et al. (2019) showed that rakali in the Kimberley target large cane toads and eat only the non-toxic organs.',
stats:[['Length','~30–35 cm plus ~30 cm tail'],['Mass','~400–1300 g'],['Feet','partly webbed hind feet'],['Activity','mostly dusk and night']],
range:[[[114.5,-21.5],[118,-20.2],[123,-17],[129,-15],[135,-12.5],[141,-12.5],[145,-15],[147.5,-19],[150.5,-24],[152.5,-28.5],[151.5,-33],[149.5,-37],[146,-38.8],[141,-38.3],[138,-35],[140,-33],[144,-31],[146,-27],[141,-24],[135,-22],[128,-21],[121,-22]],[[144.6,-40.6],[148.3,-40.9],[148.3,-42.2],[147.2,-43.5],[145.2,-42.4]],[[114.8,-30.5],[116.5,-31],[118.5,-34.3],[117,-35.1],[115,-34.3]]],
sections:[
{h:'A rodent shaped for water',figs:['body'],html:`
<p>Rakali have a flattened head, small ears that fold shut, and broad, partly webbed hind feet that provide thrust when swimming. Their fur is dense and water-repellent, trapping air that insulates the body in cold water. The thick tail acts as a rudder. These traits are a striking case of <span class="key">convergent form</span>: rakali look and behave much like small otters, though they are rodents.</p>`},
{h:'Surgical toad-eaters',figs:['toad'],html:`
<p>Cane toads carry toxins in skin glands, especially the large parotoid glands behind the head. Parrott et al. (2019) found that rakali in the Kimberley preferentially targeted larger toads, flipped them over and opened the chest to eat the heart and liver, avoiding the toxic skin and glands. The authors suggested the rats either learned this quickly or adapted the handling methods they use on native frogs. Such <span class="key">prey handling</span> lets rakali exploit a toxic invader that kills many other predators.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Feeding tables',html:`
<p>Rakali often carry prey to a favourite rock or log, called a feeding table, where shells and scraps pile up. They are mainly active at dusk and night, avoiding birds of prey, and shelter in burrows in banks.</p>`}
],
adaptations:[
{type:'Structural',title:'Webbed hind feet',text:'Power swimming strokes.'},
{type:'Structural',title:'Water-repellent fur',text:'Traps air for insulation.'},
{type:'Structural',title:'Rudder tail',text:'Steers while swimming.'},
{type:'Behavioural',title:'Selective toad eating',text:'Eats heart and liver, avoids toxic skin.'},
{type:'Behavioural',title:'Feeding tables',text:'Carries prey to a safe spot to eat.'},
{type:'Behavioural',title:'Crepuscular activity',text:'Active at dusk and night.'}
],
diagrams:[
{id:'body',title:'Otter-like body plan',cap:'Flattened head, folding ears, partly webbed hind feet, dense fur and a thick rudder-like tail suit a semi-aquatic life. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Rakali body plan">
<path class="lnf" d="M80,110 Q90,70 160,70 L330,75 Q380,80 390,110 Q380,135 330,140 L160,145 Q90,145 80,110 Z"/>
<path class="ocf" d="M390,105 L560,95 L560,110 L390,120 Z"/><rect x="540" y="94" width="20" height="17" fill="#fff"/>
<path class="acf" d="M300,140 l-10,30 l40,0 z"/>
<circle cx="105" cy="95" r="4" fill="#000"/>
<text x="470" y="80" class="o" text-anchor="middle">Rudder tail, white tip</text>
<text x="310" y="190" class="a" text-anchor="middle">Webbed hind foot</text>
<text x="210" y="55" class="s" text-anchor="middle">Dense, water-repellent fur</text>
</svg>`},
{id:'toad',title:'Avoiding the toxin',cap:'Toxins are concentrated in the skin and parotoid glands; rakali open the chest and eat the heart and liver. After Parrott et al. (2019). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Cane toad organs">
<ellipse cx="300" cy="110" rx="160" ry="80" class="ocf"/>
<ellipse cx="200" cy="65" rx="40" ry="16" fill="var(--bad,#e05050)" opacity=".7"/><ellipse cx="400" cy="65" rx="40" ry="16" fill="var(--bad,#e05050)" opacity=".7"/>
<circle cx="290" cy="115" r="16" class="acf"/><ellipse cx="335" cy="135" rx="28" ry="16" class="acf"/>
<text x="300" y="30" class="o" text-anchor="middle">Toxic parotoid glands and skin</text>
<text x="300" y="210" class="a" text-anchor="middle">Heart and liver eaten</text>
</svg>`}
],
terms:[
['Convergent form','Similar body shape in unrelated animals that share a similar way of life.'],
['Prey handling','The way a predator manipulates and eats prey, which can avoid defences such as toxins.']
],
quiz:[
{q:'Which parts of cane toads do rakali eat?',o:['Skin','Heart and liver','Parotoid glands','Whole toad'],a:1,e:'Parrott et al. (2019).'},
{q:'Which toads did rakali prefer?',o:['Small toads','Larger toads','Juveniles only','Dead toads'],a:1,e:'They preferentially targeted larger toads.'},
{q:'What helps rakali swim?',o:['Flippers','Partly webbed hind feet','Fins','Gills'],a:1,e:'Plus a rudder-like tail.'}
],
refs:[
'Parrott, M.L., Doody, J.S., McHenry, C. &amp; Clulow, S. (2019). Eat your heart out: choice and handling of novel toxic prey by predatory water rats. <i>Australian Mammalogy</i> 42: 235–239.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
