SPECIES.push({
id:'flying-fox',name:'Grey-headed flying-fox',sci:'Pteropus poliocephalus',group:'Placental mammals',family:'Pteropodidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'Australia\'s largest bat, a nomadic night-time gardener that carries pollen and seed for hundreds of kilometres.',
summary:'The grey-headed flying-fox is a large fruit bat endemic to the forests of eastern Australia, from Queensland to Victoria and into South Australia. It feeds mainly on nectar and pollen of eucalypts and other myrtles, and on rainforest fruits. Because flowering is patchy and unpredictable, it travels long distances between roosting camps. It is very sensitive to extreme heat.',
stats:[['Wingspan','up to ~1 m'],['Mass','~600–1000 g'],['Young','one per year'],['Nightly travel','often 20–50 km']],
range:[[[153.6,-24.5],[153.6,-28.2],[153.1,-30.8],[152.5,-32.5],[151.3,-33.9],[150.4,-35.6],[149.9,-37.6],[147.5,-38],[145,-38.4],[143.5,-38.6],[141,-38.1],[139.5,-36.5],[138.4,-35],[138.8,-34.6],[141,-37],[143.5,-37.2],[145.5,-36.3],[147.8,-36.3],[148.8,-33.5],[149.8,-30.5],[150.6,-27.5],[151.5,-24.5],[152.8,-24]]],
sections:[
{h:'Built for powered flight',figs:['wing'],html:`
<p>Bats are the only mammals capable of true <span class="key">powered flight</span>. The flying-fox wing is a skin membrane, the <span class="key">patagium</span>, stretched between greatly elongated finger bones, the arm, the body and the hind legs. Unlike a bird wing, the membrane contains muscle fibres and elastic fibres, and the bat can change its shape and tension during each wingbeat for fine control.</p>
<p>The thumb stays short and clawed for climbing and handling food. Flying-foxes rely on large eyes and a keen sense of smell to find flowers and fruit at night; unlike most small bats, they do not use echolocation.</p>`},
{h:'Hanging upside down',html:`
<p>Roosting head-down saves energy. The toes close around a branch under the bat\'s own body weight using a <span class="key">tendon locking mechanism</span>: ridges on the flexor tendon engage with a sheath so the grip holds without continuous muscle effort. A flying-fox can sleep hanging, and needs to let go and drop to take off.</p>`},
{h:'A nomad following the flowers',html:`
<p>Eucalypts flower heavily in some years and places and hardly at all in others. Grey-headed flying-foxes track this patchy food supply by moving among a network of roosting <span class="key">camps</span>, sometimes travelling hundreds of kilometres in a few weeks (Eby 1991). Each night they fly out from the camp to feed, often 20 km or more.</p>
<p>This makes them important <span class="key">long-distance pollinators</span> and seed dispersers. A bat feeding on nectar carries pollen on its fur between trees many kilometres apart, linking fragmented forest patches. Because they defecate seeds in flight, they also spread rainforest plants across cleared land.</p>`},
{h:'Too hot to handle',figs:['heat'],html:`
<p>Flying-foxes regulate body temperature at about 37 °C. When the air is hotter than that, they must lose heat by evaporation. They fan their wings, pant, lick their wrists and wing membranes and spread saliva, and move to shadier, lower branches. These are forms of <span class="key">evaporative cooling</span> and they cost water.</p>
<p>On extreme days, above about 42 °C in the shade, these responses fail. Welbergen and colleagues (2008) documented mass deaths in camps during heat events, with tens of thousands of flying-foxes dying on single days; mothers and young were especially affected. Extreme heat events are now a major conservation threat to the species.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>Mating peaks in autumn, and a single young is born in spring after about six months\' gestation. For the first few weeks the young clings to its mother\'s belly as she flies; later it is left in a crèche in the camp at night. With only one young a year and slow maturity, populations recover slowly from mass mortality.</p>`}
],
adaptations:[
{type:'Structural',title:'Membrane wing',text:'Skin patagium on elongated fingers, with muscle and elastic fibres to control its shape.'},
{type:'Structural',title:'Tendon locking feet',text:'Hold the bat on its roost without continuous muscle effort.'},
{type:'Structural',title:'Large eyes and keen smell',text:'Find flowers and fruit at night without echolocation.'},
{type:'Behavioural',title:'Nomadic movement',text:'Track unpredictable flowering across a network of camps.'},
{type:'Behavioural',title:'Heat-stress behaviours',text:'Wing fanning, panting, saliva spreading and moving to shade.'},
{type:'Physiological',title:'Fast digestion',text:'Food passes through the short gut quickly, keeping the bat light for flight.'}
],
diagrams:[
{id:'wing',title:'The flying-fox wing',cap:'The wing membrane is supported mainly by the long bones of fingers 2 to 5. The thumb stays short and clawed. Schematic.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Flying-fox wing diagram">
<path d="M150,190 L230,120 L330,40 L470,70 L560,140 L520,190 L430,170 L360,230 L280,220 Z" class="ocf"/>
<path class="ln" d="M150,190 L230,120"/><path class="ln" d="M230,120 L330,40"/><path class="ln" d="M230,120 L470,70"/><path class="ln" d="M230,120 L560,140"/><path class="ln" d="M230,120 L520,190"/><path class="ln" d="M230,120 L430,170"/>
<path class="ac" d="M230,120 L214,96"/><circle cx="214" cy="96" r="4" class="acf"/>
<ellipse cx="110" cy="210" rx="56" ry="26" class="lnf"/>
<text x="20" y="40" class="a">Thumb with claw</text><path class="ac" d="M120,44 L208,92"/>
<text x="350" y="30" class="s">Fingers 2–5 support the wing</text>
<text x="290" y="262" class="o">Patagium (skin membrane)</text>
<text x="40" y="262" class="s">Body</text>
</svg>`},
{id:'heat',title:'Heat stress responses as air temperature rises',cap:'As air temperature approaches and exceeds body temperature, flying-foxes escalate their cooling behaviour. Above about 42 °C, evaporative cooling cannot keep up and mass deaths can occur. After Welbergen et al. (2008). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Heat stress response diagram">
<defs><linearGradient id="ffh" x1="0" x2="1"><stop offset="0" stop-color="#3ef0c8" stop-opacity=".35"/><stop offset=".6" stop-color="#ffa24a" stop-opacity=".45"/><stop offset="1" stop-color="#ff6b7a" stop-opacity=".6"/></linearGradient></defs>
<rect x="40" y="90" width="520" height="40" rx="10" fill="url(#ffh)"/>
<text x="40" y="154" class="s">30 °C</text><text x="300" y="154" class="s" text-anchor="middle">37 °C</text><text x="560" y="154" class="s" text-anchor="end">42 °C +</text>
<text x="40" y="70" class="a">Rest, shade</text><text x="300" y="70" class="o" text-anchor="middle">Fan wings, pant</text><text x="560" y="70" class="o" text-anchor="end">Lick, spread saliva</text>
<text x="300" y="200" class="h" text-anchor="middle">Cooling fails above ~42 °C</text>
<text x="300" y="222" class="s" text-anchor="middle">Mass mortality in camps</text>
</svg>`}
],
terms:[
['Powered flight','Flight driven by flapping wings, as opposed to gliding.'],
['Patagium','A membrane of skin used for flight or gliding, as in bats and gliders.'],
['Tendon locking mechanism','A ratchet-like engagement between a tendon and its sheath that holds the toes closed without continuous muscle contraction.'],
['Camp','A communal daytime roost of flying-foxes, sometimes holding tens of thousands of bats.'],
['Long-distance pollinators','Animals that carry pollen between plants far apart, linking separated plant populations.'],
['Evaporative cooling','Heat loss from evaporating water from the skin or airways.']
],
quiz:[
{q:'What supports most of the flying-fox wing membrane?',o:['The ribs','Elongated finger bones','Feathers','The tail'],a:1,e:'Fingers 2 to 5 are greatly elongated.'},
{q:'Why do grey-headed flying-foxes move between camps?',o:['To escape predators','To track unpredictable eucalypt flowering','To hibernate','To find caves'],a:1,e:'Food supply is patchy in time and space.'},
{q:'At what approximate shade temperature do mass deaths occur?',o:['30 °C','35 °C','Above about 42 °C','50 °C'],a:2,e:'Welbergen et al. (2008).'},
{q:'How do flying-foxes find food at night?',o:['Echolocation','Large eyes and keen sense of smell','Electroreception','Heat sensing'],a:1,e:'Unlike most small bats, they do not echolocate.'}
],
refs:[
'Welbergen, J.A., Klose, S.M., Markus, N. &amp; Eby, P. (2008). Climate change and the effects of temperature extremes on Australian flying-foxes. <i>Proceedings of the Royal Society B</i> 275: 419–425.',
'Eby, P. (1991). Seasonal movements of grey-headed flying-foxes, <i>Pteropus poliocephalus</i> (Chiroptera: Pteropodidae), from two maternity camps in northern New South Wales. <i>Wildlife Research</i> 18: 547–559.',
'Department of Climate Change, Energy, the Environment and Water (2021). <i>National Recovery Plan for the Grey-headed Flying-fox</i> Pteropus poliocephalus.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland.'
]
});
