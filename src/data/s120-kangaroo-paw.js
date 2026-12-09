SPECIES.push({
id:'kangaroo-paw',name:'Red and green kangaroo paw',sci:'Anigozanthos manglesii',group:'Plants',family:'Haemodoraceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Western Australia\'s floral emblem, a furry tubular flower shaped to dust honeyeaters with pollen.',
summary:'Kangaroo paws grow in the sandy heaths and woodlands of south-western Australia. Their tubular flowers are covered in branched, velvety hairs and are pollinated by nectar-feeding birds such as wattlebirds, which pick up pollen on their foreheads while feeding. Hopper and Burbidge (1978) watched red wattlebirds in a mixed population of two kangaroo paw species and found that the birds mostly moved between flowers of the same species, limiting cross-pollination.',
stats:[['Flower stem height','~0.3–1 m'],['Pollinators','Honeyeaters, wattlebirds'],['Flowering','Late winter to spring'],['Status','WA floral emblem']],
range:[[[114.8,-29],[116.5,-30],[117.5,-32],[116.5,-34.5],[115,-34.2],[115.2,-31]]],
sections:[
{h:'A flower for birds',figs:['pollen'],html:`
<p>Each flower is a curved tube with the stamens and style held at the opening. When a honeyeater pushes its bill into the tube for nectar, pollen is pressed onto the bird's head and later rubbed onto the stigma of the next flower. Red and green colours, lack of scent and plentiful nectar fit pollination by birds rather than insects. The stout, horizontal flower stems provide perches for visiting birds.</p>`},
{h:'Keeping species apart',figs:['moves'],html:`
<p>Hopper &amp; Burbidge (1978) studied red wattlebirds feeding in a hybrid population of <i>A. manglesii</i> and <i>A. humilis</i>. Birds stayed with one species about 97% of the time, and only 1.2% of 925 movements went between species. Flowering time, plant height and flower structure all encouraged birds to visit the nearest flower of the same species, which limits <span class="key">hybridisation</span> to places where the two species grow together.</p>`},
{h:'Living in poor sands',html:`
<p>Kangaroo paws grow from short underground stems (rhizomes) that store food and resprout after fire, then flower strongly in the following seasons. The woolly hairs covering flowers and stems may reduce water loss and protect against intense sunlight in the dry Mediterranean-type climate.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Tubular flowers',text:'Place pollen on birds\' heads.'},
{type:'Structural',title:'Perching stems',text:'Strong stems for visiting birds.'},
{type:'Physiological',title:'Rich nectar',text:'Rewards bird pollinators.'},
{type:'Structural',title:'Velvety hairs',text:'May reduce water loss.'},
{type:'Structural',title:'Rhizomes',text:'Store food and resprout after fire.'},
{type:'Physiological',title:'Timed flowering',text:'Different flowering times reduce hybrids.'}
],
diagrams:[
{id:'pollen',title:'Pollen on a bird\'s forehead',cap:'A honeyeater probing the flower tube touches the anthers with its head, then carries pollen to the next flower. Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Bird pollination of kangaroo paw">
<path class="acf" d="M300,160 Q300,90 360,60 L380,72 Q330,100 322,160 Z"/>
<circle cx="378" cy="58" r="6" class="ocf"/>
<ellipse cx="470" cy="60" rx="40" ry="22" class="blf"/><path class="ln" d="M432,58 L386,62"/>
<text x="470" y="105" class="b" text-anchor="middle">Honeyeater</text><text x="250" y="60" class="o" text-anchor="middle">Anthers</text>
<text x="300" y="182" class="a" text-anchor="middle">Flower tube with nectar</text>
</svg>`},
{id:'moves',title:'Where wattlebirds went next',cap:'Only 1.2% of 925 observed moves were between species. Data from Hopper &amp; Burbidge (1978).',
svg:`<svg viewBox="0 0 600 210" role="img" aria-label="Wattlebird movements">
<path class="ln" d="M110,30 L110,170 L560,170"/>
<rect x="180" y="40" width="120" height="130" class="acf"/><rect x="380" y="167" width="120" height="3" class="ocf"/>
<text x="240" y="32" class="a" text-anchor="middle">98.8%</text><text x="440" y="158" class="o" text-anchor="middle">1.2%</text>
<text x="240" y="192" class="s" text-anchor="middle">Same species</text><text x="440" y="192" class="s" text-anchor="middle">Other species</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Which animals pollinate kangaroo paws?',o:['Bees only','Nectar-feeding birds','Bats','Wind'],a:1,e:'Pollen lands on birds\' heads.'},
{q:'What share of wattlebird moves were between species?',o:['~1%','~25%','~50%','~90%'],a:0,e:'Hopper & Burbidge (1978).'},
{q:'How do kangaroo paws recover after fire?',o:['Only from seed','Resprouting from rhizomes','They cannot','By runners on the surface'],a:1,e:'Underground stems survive.'}
],
refs:[
'Hopper, S.D. &amp; Burbidge, A.H. (1978). Assortative pollination by red wattlebirds in a hybrid population of <i>Anigozanthos</i> Labill. (Haemodoraceae). <i>Australian Journal of Botany</i> 26: 335–350.',
'Hopper, S.D. (1993). <i>Kangaroo Paws and Catspaws: A Natural History and Field Guide</i>. Department of Conservation and Land Management, Perth.'
]
});
