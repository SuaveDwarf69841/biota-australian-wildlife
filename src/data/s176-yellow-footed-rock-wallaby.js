SPECIES.push({
id:'yellow-footed-rock-wallaby',name:'Yellow-footed rock-wallaby',sci:'Petrogale xanthopus',group:'Marsupials',family:'Macropodidae',
iucn:'Near Threatened',epbc:'Vulnerable',
tagline:'A striped, ring-tailed wallaby that bounds up cliffs on padded, grippy feet.',
summary:'The yellow-footed rock-wallaby is one of Australia\'s most colourful marsupials, with yellow-orange limbs, a white cheek stripe and a ringed tail. It lives on rocky ranges and gorges in the semi-arid Flinders and Gawler Ranges of South Australia, western New South Wales and central-western Queensland. Thick, rough pads on its short hind feet grip bare rock, and its long tail helps it balance on ledges. Sharp (1997) followed rock-wallabies in Queensland and found that they depend on caves and crevices to escape the heat.',
stats:[['Mass','about 6–11 kg'],['Habitat','Rocky ranges, gorges'],['Feet','Rough, padded soles'],['Diet','Grasses, forbs, browse']],
range:[],
points:[[138.6,-32.4,'Flinders Ranges'],[145.7,-30.6,'Gundabooka (NSW)'],[145.0,-24.5,'Central-west Qld']],
sections:[
{h:'Grip on bare rock',figs:['foot'],html:`
<p>Rock-wallabies are <span class="key">saxicolous</span>, which means rock-dwelling. Compared with other wallabies their hind feet are short, and the soles are covered with thick, rough, granular pads that grip like the tread of a climbing shoe. The long tail is not used to prop the body but acts as a <span class="key">counterbalance</span> during leaps between ledges, and it is not prehensile.</p>`},
{h:'Escaping the heat',figs:['shelter'],html:`
<p>Their ranges are hot and dry in summer. Sharp (1997) found that yellow-footed rock-wallabies spent the hottest part of the day in caves, deep crevices and under overhangs, where the <span class="key">microclimate</span> stays cooler and more humid than the open hillside. This behavioural <span class="key">thermoregulation</span> saves water that would otherwise be lost through panting and licking the forearms. They feed in the cooler evening and night.</p>`},
{h:'Holding on in the ranges',html:`
<p>Populations fell after European settlement because of hunting for skins, competition from feral goats and rabbits, and predation by foxes. Fox control and goat removal in the Flinders Ranges have helped colonies recover, showing how much these wallabies depend on safe rocky refuges.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Granular foot pads',text:'Grip bare rock.'},
{type:'Structural',title:'Short hind feet',text:'Agile on narrow ledges.'},
{type:'Structural',title:'Long tail',text:'Counterbalance when leaping.'},
{type:'Behavioural',title:'Rock shelters',text:'Rests in caves in the heat.'},
{type:'Behavioural',title:'Evening feeding',text:'Forages when it is cooler.'},
{type:'Structural',title:'Patterned coat',text:'Blends with rock and shadow.'}
],
diagrams:[
{id:'foot',title:'Built for climbing',cap:'Short feet with thick, rough pads grip the rock while the long tail balances the body in a leap. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Rock-wallaby foot and tail">
<rect x="60" y="60" width="200" height="70" rx="30" class="blf"/>
<circle cx="100" cy="95" r="10" class="acf"/><circle cx="135" cy="95" r="10" class="acf"/><circle cx="170" cy="95" r="10" class="acf"/><circle cx="205" cy="95" r="10" class="acf"/>
<text x="160" y="160" class="a" text-anchor="middle">Granular pads</text>
<text x="160" y="45" class="b" text-anchor="middle">Short hind foot</text>
<path class="ln" d="M330,150 Q430,40 560,120"/>
<text x="450" y="160" class="o" text-anchor="middle">Tail counterbalance</text>
</svg>`},
{id:'shelter',title:'Cool caves on a hot day',cap:'Caves and crevices stay cooler and more humid than the exposed hillside, so resting there in the heat of the day saves water. Values are illustrative, after Sharp (1997).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Shelter versus open hillside">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="40" width="100" height="130" rx="6" class="ocf"/>
<rect x="350" y="95" width="100" height="75" rx="6" class="acf"/>
<text x="220" y="30" class="o" text-anchor="middle">Open slope</text>
<text x="400" y="85" class="a" text-anchor="middle">Cave</text>
<text x="310" y="192" class="s" text-anchor="middle">Midday temperature</text>
</svg>`}
],
terms:[
['Saxicolous','Living on or among rocks.']
],
quiz:[
{q:'What helps a rock-wallaby grip bare rock?',o:['Long claws only','Thick, rough foot pads','Sticky toe hairs','A prehensile tail'],a:1,e:'Granular pads act like tread.'},
{q:'What does the long tail do?',o:['Grips branches','Acts as a counterbalance','Stores fat','Digs burrows'],a:1,e:'It balances leaps.'},
{q:'Where did Sharp (1997) find rock-wallabies on hot days?',o:['In open grassland','In caves and crevices','In creek water','In tree tops'],a:1,e:'Shelters are cooler.'}
],
refs:[
'Sharp, A. (1997). The use of shelter sites by yellow-footed rock-wallabies, <i>Petrogale xanthopus</i>, in central-western Queensland. <i>Australian Mammalogy</i> 19(2): 239 onwards.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland, Sydney.'
]
});
