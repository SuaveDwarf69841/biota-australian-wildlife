SPECIES.push({
id:'cassowary',name:'Southern cassowary',sci:'Casuarius casuarius',group:'Birds',family:'Casuariidae',
iucn:'Least Concern',epbc:'Endangered (Australian population)',
tagline:'A rainforest gardener with a dagger claw, a heat-venting casque and fathers that raise the chicks.',
summary:'A large, flightless bird of the tropical rainforests of north Queensland and New Guinea. As one of the few animals able to swallow and disperse very large fruits, the cassowary is a keystone seed disperser for the Wet Tropics rainforest.',
stats:[['Height','up to ~1.8 m'],['Adult mass','~30–60 kg (females larger)'],['Inner claw','up to ~12 cm'],['Incubation (by male)','~50 days']],
range:[[[145,-15.3],[145.6,-15.8],[146.3,-18.3],[145.8,-18.9],[145.1,-17.2]],[[142.3,-10.7],[143.6,-12.3],[143.6,-14.2],[142.5,-13.2]]],
sections:[
{h:'Body plan',html:`
<p>Like the emu, the cassowary is a ratite with a keel-less sternum, tiny vestigial wings and powerful legs. The wing quills are reduced to a few bare, stiff spines. The plumage is coarse and black, hair-like, and sheds rain. The bare skin of the head and neck is blue, with red wattles. Each foot has three toes; the inner toe bears a <b>straight, dagger-like claw</b> up to about 12 cm long, used in defence. Cassowaries can run at up to about 50 km/h through dense forest, jump, and swim well.</p>`},
{h:'The casque as a thermal window',figs:['casque'],html:`
<p>On top of the head is a tall <span class="key">casque</span>, made of a keratin sheath over a core of spongy, foam-like bone. Its function has long been debated (suggestions include protection when pushing through vegetation, a signal of status, and a resonator for low-frequency calls).</p>
<p>Eastick et al. (2019) used thermal imaging of cassowaries across a range of temperatures. They found that the casque releases heat at high air temperatures and holds heat at low temperatures: the casque acts as a <span class="key">thermal window</span>, a body region where blood flow can be adjusted to control heat exchange. In a humid rainforest, where evaporative cooling is less effective, a large surface that can dump heat by radiation and convection is useful for a big, dark bird.</p>`},
{h:'Diet and seed dispersal',figs:['seed'],html:`
<p>Cassowaries are mainly <span class="key">frugivores</span>, eating fallen fruit of well over 200 plant species, as well as fungi, snails and small animals. They swallow fruits whole, including some too large for any other Australian animal to swallow, such as the fruits of certain laurels (<i>Cryptocarya</i>), quandongs and plum pines.</p>
<p>Fruit passes through the gut relatively quickly (often several hours), and the flesh is digested while most seeds pass out intact, deposited in a pile of dung often far from the parent tree. Cassowaries can move seeds up to several kilometres. For some large-seeded rainforest trees, cassowaries are the only effective long-distance disperser, so the bird plays a <span class="key">keystone</span> role in maintaining forest diversity and regeneration (Bradford &amp; Westcott 2010). Passage through the gut can also improve germination for some species.</p>`},
{h:'Calls',html:`
<p>Cassowaries make extremely deep booming calls, near the lower limit of human hearing. Low frequencies travel well through dense vegetation, which helps solitary birds communicate over distance in the forest.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding: fathers in charge',html:`
<p>Cassowaries are solitary outside the breeding season. Females are larger and more brightly coloured, and may mate with several males in a season (sequential polyandry, as in emus). The female lays 3–5 large, pale green eggs on the forest floor, then leaves. The male incubates them for about 50 days and then raises the striped chicks alone for around 9 months, leading them to fruiting trees and defending them.</p>`},
{h:'Conservation',html:`
<p>The Australian population of the southern cassowary is listed as <b>Endangered</b> under the EPBC Act. It is restricted to the Wet Tropics and parts of Cape York Peninsula. The main threats are clearing and fragmentation of lowland rainforest, vehicle strike, dog attacks, disease, and cyclones that strip fruit from the forest. Feeding cassowaries is illegal because it draws them to roads and people. Wildlife corridors and road-speed controls are key management tools.</p>`}
],
adaptations:[
{type:'Structural',title:'Casque thermal window',text:'Adjustable blood flow lets the casque dump heat when hot and conserve it when cool.'},
{type:'Structural',title:'Dagger claw',text:'A long, straight inner-toe claw for defence.'},
{type:'Structural',title:'Hair-like plumage and quills',text:'Coarse feathers shed rain; bare quills protect when moving through vegetation.'},
{type:'Physiological',title:'Fast fruit processing',text:'Rapid gut passage digests flesh and releases intact seeds.'},
{type:'Behavioural',title:'Long-distance seed dispersal',text:'Moves very large seeds far from parent trees.'},
{type:'Behavioural',title:'Low-frequency booming',text:'Deep calls travel well through dense forest.'},
{type:'Behavioural',title:'Male-only parental care',text:'Males incubate and raise chicks for about 9 months.'}
],
diagrams:[
{id:'casque',title:'The casque as a thermal window',cap:'Thermal imaging showed the casque losing heat at high air temperature and retaining it at low temperature. Blood flow to the casque surface can be adjusted. After Eastick et al. (2019).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Cassowary casque heat exchange"><defs><marker id="csa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<g transform="translate(40,20)"><text x="0" y="10" class="h">Hot day</text>
<path d="M90,60 C100,20 140,20 150,60 L150,90 L90,90Z" fill="rgba(255,162,74,.55)" stroke="var(--oc)"/>
<ellipse cx="120" cy="120" rx="50" ry="32" fill="rgba(127,184,255,.25)" stroke="var(--ac2)"/><path d="M165,125 L205,135 L165,140Z" class="lnf"/>
<path d="M120,150 L120,240" stroke="var(--ac2)" stroke-width="18" opacity=".4"/>
${[[95,30],[120,15],[145,30]].map(([x,y])=>`<path class="oc" d="M${x},${y+20} L${x+(x-120)*0.6},${y-5}" marker-end="url(#csa)"/>`).join('')}
<text x="175" y="50" class="o">Heat released</text></g>
<g transform="translate(330,20)"><text x="0" y="10" class="h">Cool day</text>
<path d="M90,60 C100,20 140,20 150,60 L150,90 L90,90Z" fill="rgba(127,184,255,.35)" stroke="var(--ac2)"/>
<ellipse cx="120" cy="120" rx="50" ry="32" fill="rgba(127,184,255,.25)" stroke="var(--ac2)"/><path d="M165,125 L205,135 L165,140Z" class="lnf"/>
<path d="M120,150 L120,240" stroke="var(--ac2)" stroke-width="18" opacity=".4"/>
<text x="175" y="50" class="b">Heat retained</text></g>
<text x="40" y="270" class="s">Keratin sheath over spongy bone; blood flow to the surface is adjustable</text>
</svg>`},
{id:'seed',title:'Cassowaries as long-distance seed dispersers',cap:'Large fruits are swallowed whole beneath the parent tree; seeds pass intact and are deposited in dung, often hundreds of metres to kilometres away, where competition with the parent is lower. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Seed dispersal diagram"><defs><marker id="csb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<line class="ln" x1="0" y1="200" x2="600" y2="200"/>
<path class="lnf" d="M60,200 L70,90 L90,90 L100,200Z"/><circle cx="80" cy="70" r="55" fill="rgba(62,240,200,.15)" stroke="var(--ac)"/>
${[[60,190],[90,192],[110,188]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" class="ocf"/>`).join('')}
<text x="20" y="225" class="s">Parent tree: fallen fruit</text>
<path class="ac" d="M140,170 C250,100 380,100 480,170" marker-end="url(#csb)" stroke-width="2.4" stroke-dasharray="6 5"/>
<text x="220" y="100" class="a">Gut passage: hours, up to kms</text>
<ellipse cx="500" cy="192" rx="36" ry="10" fill="rgba(255,162,74,.25)" stroke="var(--oc)"/>${[485,500,515].map(x=>`<circle cx="${x}" cy="190" r="5" fill="var(--oc)"/>`).join('')}
<path d="M500,182 c0,-20 10,-30 14,-40" stroke="var(--ac)" fill="none" stroke-width="2"/>
<text x="430" y="225" class="o">Seeds in dung germinate</text>
</svg>`}
],
terms:[
['Casque','A helmet-like crest on the head of a cassowary, of keratin over spongy bone.'],
['Thermal window','A body area where heat exchange can be adjusted by changing blood flow.'],
['Frugivore','An animal that eats mainly fruit.'],
['Seed dispersal','Movement of seeds away from the parent plant.'],
['Keystone species','A species with an effect on its ecosystem far larger than its abundance would suggest.']
],
quiz:[
{q:'What did Eastick et al. (2019) find about the cassowary casque?',o:['It stores water','It acts as a thermal window, releasing heat when hot','It is solid bone','It produces sound only'],a:1,e:'Thermal imaging showed adjustable heat exchange.'},
{q:'Why are cassowaries considered keystone seed dispersers?',o:['They eat leaves','They can swallow and move very large seeds that few other animals can','They bury seeds','They pollinate flowers'],a:1,e:'Some large-seeded trees depend on them.'},
{q:'Who raises cassowary chicks?',o:['The female','The male alone','Both parents','A group'],a:1,e:'Males incubate and rear the chicks for about 9 months.'},
{q:'What is the EPBC status of the Australian southern cassowary population?',o:['Least Concern','Vulnerable','Endangered','Extinct'],a:2,e:'Threats include habitat loss, vehicles and dogs.'}
],
refs:[
'Eastick, D.L., Tattersall, G.J., Watson, S.J., Lesku, J.A. &amp; Robert, K.A. (2019). Cassowary casques act as thermal windows. <i>Scientific Reports</i> 9: 1966.',
'Bradford, M.G. &amp; Westcott, D.A. (2010). Consequences of southern cassowary (<i>Casuarius casuarius</i>, L.) gut passage and deposition pattern on the germination of rainforest seeds. <i>Austral Ecology</i> 35: 325–333.',
'Westcott, D.A., Bentrupperbäumer, J., Bradford, M.G. &amp; McKeown, A. (2005). Incorporating patterns of disperser behaviour into models of seed dispersal and its effects on estimated dispersal curves. <i>Oecologia</i> 146: 57–67.',
'Davies, S.J.J.F. (2002). <i>Ratites and Tinamous</i>. Oxford University Press.',
'Department of Climate Change, Energy, the Environment and Water. Species Profile and Threats Database: <i>Casuarius casuarius johnsonii</i>.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Casuarius%20casuarius">Atlas of Living Australia</a>.'
]
});
