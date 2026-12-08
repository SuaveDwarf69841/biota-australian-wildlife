SPECIES.push({
id:'dingo',name:'Dingo',sci:'Canis dingo (also treated as Canis familiaris)',group:'Placental mammals',family:'Canidae',
iucn:'Not separately assessed',epbc:'Not listed',
tagline:'Australia\'s largest land predator: one breeding season a year, howls instead of barks, and a top-down regulator of ecosystems.',
summary:'The dingo is Australia\'s largest terrestrial predator. It lives in almost every habitat on the mainland, from deserts to alpine forest, in family-based packs. Research on dingoes is central to understanding how top predators shape ecosystems, and how predator control affects wildlife and livestock.',
stats:[['Adult mass','~12–20 kg'],['Breeding','once a year'],['Litter','~4–6 pups'],['Dingo Fence','~5,600 km']],
range:[[[112,-10],[155,-10],[155,-39.2],[112,-39.2]]],
sections:[
{h:'Body and senses',html:`
<p>Dingoes are lean, medium-sized canids with a broad head, erect ears and a bushy tail. Compared with domestic dogs of similar size, they have relatively larger canine and carnassial teeth and a flatter skull. They are flexible: they can rotate their wrists and turn their heads unusually far, which helps with climbing, using paws to manipulate objects, and moving through rocky terrain. Coat colour is usually ginger, with white feet and tail tip; black-and-tan and cream dingoes also occur.</p>
<p>Like other canids, dingoes rely heavily on smell and hearing, and they can run for long distances at a steady trot, an efficient gait for searching large home ranges.</p>`},
{h:'Diet and hunting',html:`
<p>Dingoes are <span class="key">generalist predators</span>. Their diet varies with what is common locally: kangaroos and wallabies, rabbits, rodents, possums, wombats, birds, reptiles, insects and carrion. They hunt alone for small prey and cooperate in packs to bring down large kangaroos, often by chasing them into fences or water or by relay running. In some places they also kill livestock, especially sheep and calves, which drives most dingo control.</p>
<p>In arid areas, dingoes need to drink, particularly in summer; their distribution there is linked to water points. They can get some water from prey.</p>`},
{h:'Social life and reproduction',figs:['repro'],html:`
<p>Dingoes live in packs, usually a dominant breeding pair with their offspring from previous years, defending a territory. Communication uses scent marking, body language and <b>howling</b>, which carries over long distances and helps pack members find each other and advertise territory. Dingoes rarely bark.</p>
<p>A key difference from domestic dogs is reproduction. Female dingoes come into oestrus <b>once a year</b> (domestic dogs usually twice), and males show a seasonal rise in testosterone and testis size. Mating occurs in autumn and early winter, and pups are born after about 63 days, in winter. Often only the dominant female in a pack successfully raises a litter, and other pack members help feed pups. This <span class="key">seasonal monoestrus</span> means dingo populations recover more slowly from control than would dog populations.</p>`},
{h:'A top predator in the ecosystem',figs:['cascade'],html:`
<p>Dingoes are an <span class="key">apex predator</span>. Evidence summarised by Letnic, Ritchie &amp; Dickman (2012) suggests that dingoes can:</p>
<ul><li>suppress populations of large herbivores (kangaroos), reducing grazing pressure;</li>
<li>suppress introduced <span class="key">mesopredators</span> (red foxes and feral cats), both by killing them and by making them avoid areas where dingoes are active;</li>
<li>therefore indirectly benefit small native mammals and ground-nesting birds that foxes and cats eat.</li></ul>
<p>These chains of indirect effects are called <span class="key">trophic cascades</span>. The best-known natural experiment is the <b>Dingo Fence</b> (about 5,600 km), which excludes dingoes from sheep country in the south-east. Inside the fence, where dingoes are rare, kangaroo and fox numbers are generally higher, and vegetation and small-mammal communities differ from outside. The strength of these effects varies between places and is still debated, partly because lethal control alters dingo pack structure.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Management and conservation',html:`
<p>Dingoes are protected in national parks in most states, but are managed as "wild dogs" on agricultural land, using baiting with 1080, trapping, shooting and fencing. <span class="key">Hybridisation</span> with domestic dogs is common in the south-east, and the genetic identity of dingoes there is a conservation concern; populations in central and northern Australia are mostly pure dingo. The dingoes of K'gari (Fraser Island) are a well-known isolated population where interactions with visitors are carefully managed.</p>`}
],
adaptations:[
{type:'Structural',title:'Large carnassials and canines',text:'Strong cutting teeth for killing and processing large prey.'},
{type:'Structural',title:'Flexible wrists and neck',text:'Rotating wrists and a highly mobile neck aid climbing and manipulating objects.'},
{type:'Physiological',title:'Seasonal breeding',text:'One oestrus per year, timed so pups are born in winter and weaned into spring.'},
{type:'Behavioural',title:'Cooperative hunting',text:'Packs can bring down large kangaroos.'},
{type:'Behavioural',title:'Howling',text:'Long-distance communication across large territories.'},
{type:'Behavioural',title:'Efficient trotting',text:'Covers large home ranges searching for prey and water.'}
],
diagrams:[
{id:'repro',title:'The dingo breeding year',cap:'Schematic for southern Australia. A single annual breeding season: mating in autumn, pups born in winter after ~63 days, weaning and den emergence in spring. Domestic dogs can breed twice a year at any season.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Dingo breeding calendar">
${['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=>`<text x="${45+i*46}" y="200" text-anchor="middle" class="s">${m}</text>`).join('')}
<line class="ln" x1="22" y1="180" x2="580" y2="180"/>
<rect x="160" y="110" width="140" height="40" rx="10" class="ocf"/><text x="172" y="135" class="o">Mating (Mar–May)</text>
<rect x="290" y="60" width="160" height="40" rx="10" class="acf"/><text x="370" y="85" class="a" text-anchor="middle">Pups born (Jun–Aug)</text>
<rect x="380" y="130" width="196" height="40" rx="10" class="blf"/><text x="478" y="155" class="b" text-anchor="middle">Weaning, den emergence</text>
<text x="22" y="30" class="h">One oestrus per year</text><text x="22" y="50" class="s">(domestic dogs: usually two, any season)</text>
</svg>`},
{id:'cascade',title:'A dingo trophic cascade',cap:'Arrows show negative (suppressing) effects. By suppressing foxes, cats and kangaroos, dingoes can indirectly benefit small native mammals and vegetation. Strength varies with place and management. After Letnic et al. (2012).',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Dingo trophic cascade diagram"><defs><marker id="dga" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<rect x="230" y="16" width="140" height="44" rx="12" class="ocf"/><text x="276" y="44" class="h">Dingo</text>
<rect x="60" y="120" width="180" height="44" rx="12" class="lnf"/><text x="74" y="148" class="h">Foxes and cats</text>
<rect x="360" y="120" width="180" height="44" rx="12" class="lnf"/><text x="404" y="148" class="h">Kangaroos</text>
<rect x="40" y="230" width="220" height="44" rx="12" class="acf"/><text x="52" y="258" class="a">Small mammals, birds</text>
<rect x="360" y="230" width="180" height="44" rx="12" class="acf"/><text x="392" y="258" class="a">Vegetation</text>
<path class="oc" d="M270,60 L170,116" marker-end="url(#dga)"/><path class="oc" d="M330,60 L430,116" marker-end="url(#dga)"/>
<path class="oc" d="M150,164 L150,226" marker-end="url(#dga)"/><path class="oc" d="M450,164 L450,226" marker-end="url(#dga)"/>
<text x="160" y="200" class="o">− predation</text><text x="460" y="200" class="o">− grazing</text>
<text x="300" y="96" class="o" text-anchor="middle">− suppression</text>
</svg>`}
],
terms:[
['Apex predator','A predator at the top of a food chain with few or no natural predators of its own.'],
['Mesopredator','A mid-sized predator, such as a fox or cat, whose numbers can be controlled by a larger apex predator.'],
['Trophic cascade','Indirect effects of a predator that pass down a food chain, for example predator → herbivore → plants.'],
['Mesopredator release','An increase in mid-sized predators when an apex predator is removed.'],
['Seasonal monoestrus','Having one oestrous period per year at a fixed season.'],
['Generalist predator','A predator that eats a wide range of prey depending on availability.'],
['Hybridisation','Interbreeding between genetically distinct populations or species.']
],
quiz:[
{q:'How often do female dingoes come into oestrus?',o:['Twice a year','Once a year','Continuously','Every two years'],a:1,e:'Dingoes are seasonally monoestrous, unlike most domestic dogs.'},
{q:'What is mesopredator release?',o:['Release of captive dingoes','An increase in foxes and cats when dingoes are removed','Dingoes leaving packs','Feral cats eating dingoes'],a:1,e:'Removing an apex predator can let mid-sized predators increase.'},
{q:'Which large-scale "experiment" is used to study dingo effects?',o:['The Rabbit-proof Fence','The Dingo Fence','Kangaroo Island','The Nullarbor railway'],a:1,e:'The ~5,600 km fence separates areas with and without many dingoes.'},
{q:'How do dingoes usually communicate over long distances?',o:['Barking','Howling','Drumming','Ultrasound'],a:1,e:'Dingoes howl and rarely bark.'}
],
refs:[
'Letnic, M., Ritchie, E.G. &amp; Dickman, C.R. (2012). Top predators as biodiversity regulators: the dingo <i>Canis lupus dingo</i> as a case study. <i>Biological Reviews</i> 87: 390–413.',
'Corbett, L.K. (1995). <i>The Dingo in Australia and Asia</i>. UNSW Press.',
'Fleming, P., Corbett, L., Harden, R. &amp; Thomson, P. (2001). <i>Managing the Impacts of Dingoes and Other Wild Dogs</i>. Bureau of Rural Sciences, Canberra.',
'Smith, B. (ed.) (2015). <i>The Dingo Debate: Origins, Behaviour and Conservation</i>. CSIRO Publishing.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Canis%20dingo">Atlas of Living Australia</a>.'
]
});
