SPECIES.push({
id:'southern-brown-bandicoot',name:'Southern brown bandicoot',sci:'Isoodon obesulus',group:'Marsupials',family:'Peramelidae',
iucn:'Least Concern',epbc:'Endangered (SE)',
tagline:'A fast-breeding digger whose placenta is unlike any other marsupial\'s.',
summary:'Southern brown bandicoots live in heath, woodland and forest edges in south-western and south-eastern Australia and Tasmania. They dig conical holes to find insects, worms, fungi and roots, turning over large amounts of soil. Bandicoots have the shortest pregnancy of any mammal, about 12 days, and unlike most marsupials they form a chorioallantoic placenta. Padykula and Taylor (1976) showed that in bandicoots the fetal layer of this placenta disappears late in pregnancy, bringing maternal and fetal blood very close together.',
stats:[['Mass','~0.5–1.8 kg'],['Gestation','~12 days'],['Litter','~2–4'],['Diet','Insects, worms, fungi, roots']],
range:[[[114.8,-31],[117,-32],[118,-34.8],[115,-34.5]],[[137,-35.8],[140,-37],[142,-38.3],[146,-38.8],[149.5,-37.3],[150.5,-35],[151.3,-33.5],[150.3,-34.2],[148,-36.5],[143,-37.3],[139.5,-36]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[145.5,-43.4]]],
sections:[
{h:'A placenta like no other marsupial',figs:['placenta'],html:`
<p>Most marsupials rely mainly on a yolk-sac <span class="key">choriovitelline placenta</span>. Bandicoots also form a <span class="key">chorioallantoic placenta</span>, the type typical of placental mammals. Padykula &amp; Taylor (1976) used electron microscopy to show that in bandicoots the fetal trophoblast layer is present early but disappears by late pregnancy, apparently fusing with maternal tissue. Near birth, maternal and fetal blood are separated only by a very thin barrier, which may allow rapid exchange during an extremely short pregnancy.</p>`},
{h:'Breeding fast',figs:['repro'],html:`
<p>Pregnancy lasts about 12 days, among the shortest of any mammal, and young are weaned at about 60 days. Females can carry a new litter soon after the previous one leaves the pouch, so several litters can be raised in a good season. This fast turnover helps populations recover after fire or drought, when food becomes plentiful.</p>`},
{h:'Ecosystem engineers',html:`
<p>Bandicoots dig many small conical pits each night while foraging. This mixes leaf litter into soil, improves water infiltration and helps spread fungal spores, making them important <span class="key">ecosystem engineers</span>. The pouch opens backwards, keeping soil out while digging.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Chorioallantoic placenta',text:'Close maternal–fetal exchange.'},
{type:'Physiological',title:'12-day pregnancy',text:'Among the shortest of mammals.'},
{type:'Physiological',title:'Rapid breeding',text:'Several litters per season.'},
{type:'Structural',title:'Strong claws',text:'Dig foraging pits.'},
{type:'Structural',title:'Backward pouch',text:'Keeps soil out.'},
{type:'Behavioural',title:'Night digging',text:'Finds invertebrates and fungi.'}
],
diagrams:[
{id:'placenta',title:'The barrier thins late in pregnancy',cap:'Early on a fetal trophoblast layer separates the blood supplies; by late pregnancy it is lost and the barrier is very thin. After Padykula &amp; Taylor (1976). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Placental barrier thinning">
<rect x="40" y="40" width="200" height="40" class="ocf"/><rect x="40" y="80" width="200" height="22" class="acf"/><rect x="40" y="102" width="200" height="40" class="blf"/>
<text x="140" y="65" class="o" text-anchor="middle">Maternal blood</text><text x="140" y="96" class="a" text-anchor="middle">Trophoblast</text><text x="140" y="127" class="b" text-anchor="middle">Fetal blood</text>
<text x="140" y="172" class="s" text-anchor="middle">Early pregnancy</text>
<rect x="360" y="40" width="200" height="50" class="ocf"/><rect x="360" y="90" width="200" height="4" class="acf"/><rect x="360" y="94" width="200" height="48" class="blf"/>
<text x="460" y="70" class="o" text-anchor="middle">Maternal blood</text><text x="460" y="124" class="b" text-anchor="middle">Fetal blood</text>
<text x="460" y="172" class="s" text-anchor="middle">Late pregnancy: thin barrier</text>
</svg>`},
{id:'repro',title:'A very short pregnancy',cap:'Bandicoot gestation is about 12 days, followed by about two months in the pouch. Approximate values.',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Reproductive timeline">
<path class="ln" d="M40,100 L570,100"/>
<rect x="40" y="70" width="60" height="30" class="ocf"/><rect x="100" y="70" width="300" height="30" class="acf"/>
<text x="70" y="60" class="o" text-anchor="middle">~12 d</text><text x="250" y="60" class="a" text-anchor="middle">Pouch ~60 d</text>
<text x="70" y="125" class="s" text-anchor="middle">Pregnancy</text><text x="250" y="125" class="s" text-anchor="middle">Lactation</text>
</svg>`}
],
terms:[
['Chorioallantoic placenta','A placenta formed by the chorion and allantois, typical of placental mammals and also found in bandicoots.'],
['Ecosystem engineers','Species that change the physical environment in ways that affect many other species.']
],
quiz:[
{q:'What is unusual about the bandicoot placenta?',o:['It is absent','It is chorioallantoic with a very thin barrier','It is made of shell','It forms outside the body'],a:1,e:'Padykula & Taylor (1976).'},
{q:'How long is bandicoot pregnancy?',o:['~12 days','~3 months','~1 year','~5 days'],a:0,e:'One of the shortest of mammals.'},
{q:'Why are bandicoots called ecosystem engineers?',o:['They build dams','Their digging turns over soil','They spread seeds by flight','They eat pests only'],a:1,e:'Foraging pits mix litter and soil.'}
],
refs:[
'Padykula, H.A. &amp; Taylor, J.M. (1976). Ultrastructural evidence for loss of the trophoblastic layer in the chorioallantoic placenta of Australian bandicoots (Marsupialia: Peramelidae). <i>The Anatomical Record</i> 186: 357–385.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
