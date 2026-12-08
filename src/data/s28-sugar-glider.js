SPECIES.push({
id:'sugar-glider',name:'Sugar glider',sci:'Petaurus breviceps',group:'Marsupials',family:'Petauridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A pocket-sized marsupial that glides 50 metres between trees, eats sap and gum, and saves energy in torpor.',
summary:'Sugar gliders are small, nocturnal, tree-dwelling possums of eastern Australian forests. A furred gliding membrane lets them sail between trees. They feed on plant exudates (sap, gum and nectar) and insects, live in family groups in tree hollows, and enter torpor when food is short or the weather is cold. Genetic work in 2020–21 split the former species into three; the name Petaurus breviceps now applies to the coastal south-eastern form.',
stats:[['Head-body','~16–21 cm'],['Mass','~95–160 g'],['Glide','up to ~50 m'],['Group','up to ~7 adults']],
range:[[[152.5,-25],[153.6,-28],[153,-31],[151.5,-33.5],[150.5,-35.5],[149.9,-37.5],[147.5,-37.9],[145.5,-38.3],[143.5,-38.6],[142,-38],[143,-37.3],[145.5,-37],[147.8,-36.5],[148.9,-34],[149.9,-31],[150.8,-27.5],[151.3,-25]]],
sections:[
{h:'Gliding',figs:['glide'],html:`
<p>A sugar glider\'s <span class="key">patagium</span> is a furred skin membrane stretching from the fifth finger of the hand to the first toe of the foot. When the glider leaps and spreads its limbs, the membrane forms an aerofoil. This is <span class="key">gliding</span>, not powered flight: the animal trades height for horizontal distance.</p>
<p>The <span class="key">glide ratio</span> is horizontal distance travelled divided by height lost. Sugar gliders can cover up to about 50 m in a single glide, steering by changing limb positions and membrane tension, and using the long, bushy tail for stability. Just before landing they swing the body upright, so the membrane acts as an air brake and they land feet-first on the trunk.</p>
<p>Gliding is energetically cheap compared with climbing down one tree and up another, and it reduces exposure to ground predators.</p>`},
{h:'A diet of sap and gum',html:`
<p>Much of the sugar glider\'s diet is <span class="key">plant exudates</span>: acacia gum, eucalypt sap and manna, and nectar. Gliders bite through bark with their large lower incisors to start sap flowing, and return to the same wounds. Gum is a complex carbohydrate that is hard to digest; sugar gliders have a large <span class="key">caecum</span> where bacteria ferment it. In spring and summer they eat many insects, which supply the protein needed for breeding.</p>`},
{h:'Torpor',figs:['torpor'],html:`
<p>A 120-gram endotherm loses heat quickly on cold nights. When food is scarce or nights are cold, sugar gliders enter daily <span class="key">torpor</span>, a controlled drop in metabolic rate and body temperature. Körtner and Geiser (2000) recorded free-ranging gliders letting body temperature fall from about 36 °C to as low as about 10 °C for several hours, then rewarming.</p>
<p>Group members also <span class="key">huddle</span> together in the nest hollow. Huddling reduces the surface area each animal exposes to cold air, so all of them use less energy.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Social life and breeding',html:`
<p>Sugar gliders live in groups that share a leaf-lined tree hollow and defend a territory. The dominant male marks group members and the territory with scent from glands on the forehead and chest, so the group shares a common smell. One or two young are born after a gestation of about 16 days and spend about 70 days in the pouch.</p>`}
],
adaptations:[
{type:'Structural',title:'Gliding membrane',text:'A furred patagium from wrist to ankle forms an aerofoil.'},
{type:'Behavioural',title:'Gliding between trees',text:'Saves energy and avoids ground predators.'},
{type:'Structural',title:'Gouging lower incisors',text:'Open bark wounds to harvest sap and gum.'},
{type:'Physiological',title:'Caecal fermentation',text:'Bacteria in a large caecum digest complex gums.'},
{type:'Physiological',title:'Daily torpor',text:'Body temperature and metabolism drop on cold or food-poor nights.'},
{type:'Behavioural',title:'Huddling and scent-marked groups',text:'Shared nests save heat; scent identifies group members.'}
],
diagrams:[
{id:'glide',title:'A sugar glider\'s glide path',cap:'The glider leaps, spreads its membrane and descends along a shallow path, then pitches up to brake before landing. Glide ratio is horizontal distance over height lost. Distances are illustrative.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Glide path diagram">
<rect x="40" y="30" width="16" height="230" class="dim"/><rect x="540" y="30" width="16" height="230" class="dim"/>
<path d="M58,60 Q200,90 400,170 Q500,200 536,190" class="ac" fill="none" stroke-dasharray="6 5"/>
<path d="M270,118 l-26,-10 l12,16 l-12,16 l26,-10 l26,10 l-12,-16 l12,-16 z" class="ocf"/>
<line class="dim" x1="70" y1="60" x2="70" y2="190"/><line class="dim" x1="70" y1="225" x2="530" y2="225"/>
<text x="80" y="130" class="s">Height lost</text>
<text x="300" y="248" class="s" text-anchor="middle">Horizontal distance (up to ~50 m)</text>
<text x="300" y="80" class="o">Membrane spread</text>
<text x="530" y="160" class="a" text-anchor="end">Pitch up to brake</text>
</svg>`},
{id:'torpor',title:'Body temperature through a night of torpor (schematic)',cap:'On a cold night a sugar glider may lower its body temperature for several hours, then rewarm before dawn. After field data of Körtner and Geiser (2000). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Torpor body temperature curve">
<line class="ln" x1="60" y1="210" x2="560" y2="210"/><line class="ln" x1="60" y1="30" x2="60" y2="210"/>
<path d="M60,60 L180,62 C220,70 240,170 280,175 L380,178 C410,176 430,70 460,62 L560,60" class="ac" fill="none" stroke-width="3"/>
<text x="70" y="50" class="a">~36 °C active</text><text x="330" y="200" class="o" text-anchor="middle">torpor, as low as ~10 °C</text>
<text x="470" y="50" class="a">rewarm</text>
<text x="60" y="234" class="s">Dusk</text><text x="560" y="234" class="s" text-anchor="end">Dawn</text>
<text x="310" y="234" class="s" text-anchor="middle">Time</text>
</svg>`}
],
terms:[
['Gliding','Moving through the air without flapping, using a lifting surface to trade height for horizontal distance.'],
['Glide ratio','Horizontal distance travelled divided by height lost during a glide.'],
['Plant exudates','Substances released by plants, such as sap, gum, manna and nectar.'],
['Caecum','A blind pouch at the start of the large intestine where microbes ferment hard-to-digest food.'],
['Torpor','A controlled, temporary reduction in metabolic rate and body temperature that saves energy.'],
['Huddle','To cluster together for warmth, reducing the exposed surface area of each animal.']
],
quiz:[
{q:'Where does the sugar glider\'s patagium attach?',o:['Shoulder to tail','Fifth finger to first toe','Neck to hip','Elbow to knee'],a:1,e:'It stretches from the hand to the foot.'},
{q:'How do sugar gliders digest gum?',o:['Stomach acid only','Bacterial fermentation in a large caecum','They cannot digest it','Enzymes in saliva'],a:1,e:'Gum is a complex carbohydrate fermented by microbes.'},
{q:'What is torpor?',o:['Sleep','A controlled drop in metabolic rate and body temperature','Fever','Migration'],a:1,e:'It saves energy on cold or food-poor nights.'},
{q:'Why do sugar gliders huddle?',o:['To hide from owls','To reduce heat loss','To groom','To share food'],a:1,e:'Less exposed surface area per animal.'}
],
refs:[
'Körtner, G. &amp; Geiser, F. (2000). Torpor and activity patterns in free-ranging sugar gliders <i>Petaurus breviceps</i> (Marsupialia). <i>Oecologia</i> 123: 350–357.',
'Cremona, T., Baker, A.M., Cooper, S.J.B., Montague-Drake, R., Stobo-Wilson, A.M. &amp; Carthew, S.M. (2021). Integrative taxonomic investigation of <i>Petaurus breviceps</i> (Marsupialia: Petauridae) reveals three distinct species. <i>Zoological Journal of the Linnean Society</i> 191: 503–527.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland.',
'Jackson, S. (2003). <i>Australian Mammals: Biology and Captive Management</i>. CSIRO Publishing.'
]
});
