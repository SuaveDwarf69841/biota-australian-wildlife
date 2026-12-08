SPECIES.push({
id:'numbat',name:'Numbat',sci:'Myrmecobius fasciatus',group:'Marsupials',family:'Myrmecobiidae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A day-active termite specialist whose daily schedule follows soil temperature.',
summary:'A small, striped marsupial and the state animal of Western Australia. The numbat is the only marsupial that is fully diurnal and one of very few mammals that eat almost nothing but termites. Its activity, body temperature and survival all depend on the behaviour of its prey.',
stats:[['Adult mass','~400–700 g'],['Termites eaten','~15,000–20,000 per day'],['Teeth','~50 (small, peg-like)'],['Litter','up to 4']],
range:[[[115.9,-31.9],[117.4,-31.9],[117.8,-33],[117.3,-34.7],[116.1,-34.6],[115.9,-33]]],
points:[[116.95,-32.8,'Dryandra'],[116.6,-34.25,'Perup']],
sections:[
{h:'A termite specialist',html:`
<p>Numbats feed almost entirely on <span class="key">subterranean termites</span>, mainly species of <i>Coptotermes</i>, <i>Heterotermes</i> and related genera, which travel through shallow galleries just under the soil surface. Unlike echidnas, numbats lack strong claws for breaking into mounds; instead, they scratch away shallow soil and pieces of wood to expose galleries, then lick up termites with a long, narrow tongue (up to about 10 cm) coated with sticky saliva from large salivary glands.</p>
<p>The numbat has about 50 small, peg-like, widely spaced teeth, more than almost any other land mammal. Termites are swallowed mostly whole, and the teeth play little role in chewing. A numbat needs to eat in the order of 15,000–20,000 termites a day, which takes much of its active time.</p>`},
{h:'Activity tuned to termites',figs:['activity'],html:`
<p>Numbats are the only fully <span class="key">diurnal</span> marsupial. This is because their prey is only available near the surface when the soil is warm enough. In winter, termites come close to the surface around the middle of the day, so numbats are active from mid-morning to mid-afternoon. In summer, the shallow soil becomes too hot in the middle of the day, and termites move deeper; numbats then shift to a <span class="key">bimodal</span> pattern of activity in the morning and late afternoon (Christensen et al. 1984; Cooper &amp; Withers 2004).</p>
<p>This is a clear example of a predator's behaviour being set by the thermal ecology of its prey.</p>`},
{h:'Energetics and torpor',html:`
<p>Termites are small and contain a lot of indigestible material, so the energy yield per prey item is low. Numbats have a <b>low basal metabolic rate</b> compared with other marsupials of similar size, consistent with the general pattern that ant- and termite-eating mammals have low metabolic rates. At night, they shelter in hollow logs or burrows lined with plant material and enter <span class="key">daily torpor</span> in cold weather, letting body temperature fall to save energy (Cooper &amp; Withers 2004). In the morning they rewarm, partly by basking in the sun.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>Females have no true pouch. The four teats are surrounded by a patch of crimped hair and swollen skin. Up to four young are born in January–February after about two weeks of gestation. They cling to the teats, held by the crimped hair, for about six months, then are left in a nest burrow while the mother forages. Young become independent around November–December.</p>`},
{h:'Conservation',html:`
<p>Numbats once ranged across much of southern and central Australia. By the late 1970s, only two natural populations remained, at Dryandra Woodland and Perup in south-west Western Australia. The main cause of decline was predation by introduced red foxes, with feral cats and birds of prey also important. Habitat clearing and changes to fire regimes, which reduce the hollow logs they need for shelter, add to this.</p>
<p>Fox baiting (using the toxin 1080; many native south-west species, which live alongside fluoroacetate-bearing <i>Gastrolobium</i> plants, tolerate it well), captive breeding at Perth Zoo, and reintroductions to fenced, predator-free reserves have helped. The species is listed as <b>Endangered</b> under the EPBC Act and by the IUCN, with fewer than about 1,000 mature individuals estimated in the wild.</p>`}
],
adaptations:[
{type:'Structural',title:'Long sticky tongue',text:'A tongue up to ~10 cm long, wetted by large salivary glands, picks termites from galleries.'},
{type:'Structural',title:'Many small peg-like teeth',text:'About 50 teeth that play little role in chewing termites.'},
{type:'Behavioural',title:'Diurnal, temperature-tracking activity',text:'Active when termites are near the surface: midday in winter, morning and late afternoon in summer.'},
{type:'Physiological',title:'Low metabolic rate',text:'Low BMR suits the low energy yield of a termite diet.'},
{type:'Physiological',title:'Daily torpor',text:'Overnight torpor in cold weather lowers energy expenditure.'},
{type:'Behavioural',title:'Log shelters and basking',text:'Hollow logs give refuge from predators; basking aids rewarming.'}
],
diagrams:[
{id:'activity',title:'Numbat activity across the day, winter versus summer',cap:'Schematic. In winter, numbats forage in a single midday block when warm shallow soil brings termites near the surface. In summer, they forage in the morning and late afternoon, avoiding the hottest hours when termites move deeper. After Christensen et al. (1984) and Cooper &amp; Withers (2004).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Numbat activity patterns"><g class="grd">${[70,130,190].map(y=>`<line x1="60" x2="560" y1="${y}" y2="${y}"/>`).join('')}</g>
<line class="ln" x1="60" y1="230" x2="560" y2="230"/>
${[6,8,10,12,14,16,18].map((h,i)=>`<text x="${60+i*83.3}" y="250" text-anchor="middle" class="s">${h}:00</text>`).join('')}
<text x="310" y="272" text-anchor="middle" class="s">Time of day</text>
<path class="bl" stroke-width="3" d="M60,228 C180,226 230,80 310,80 C390,80 440,226 560,228" fill="rgba(127,184,255,.12)"/>
<text x="250" y="66" class="b">Winter: single midday peak</text>
<path class="oc" stroke-width="3" d="M60,228 C100,226 130,110 175,110 C220,110 240,220 310,222 C380,220 400,120 445,120 C490,120 520,226 560,228" fill="rgba(255,162,74,.12)"/>
<text x="110" y="100" class="o">Summer: morning</text><text x="420" y="110" class="o">late afternoon</text>
<text x="285" y="200" class="s">too hot</text>
</svg>`}
],
terms:[
['Diurnal','Active during the day.'],
['Bimodal activity','Activity concentrated in two periods of the day, typically morning and late afternoon.'],
['Daily torpor','A short (less than 24 h) bout of reduced metabolic rate and body temperature.'],
['Termitivory','Feeding on termites.'],
['1080 (sodium fluoroacetate)','A toxin used in baits for foxes; many south-west Australian native animals tolerate it because it occurs naturally in local <i>Gastrolobium</i> plants.']
],
quiz:[
{q:'Why are numbats active by day?',o:['To avoid owls','Their termite prey is near the surface only when the soil is warm','They cannot see at night','To bask for vitamin D'],a:1,e:'Numbat activity tracks the thermal behaviour of termites in shallow soil.'},
{q:'How does numbat activity change in summer?',o:['It becomes nocturnal','It shifts to morning and late afternoon','It stops completely','It becomes continuous all day'],a:1,e:'The midday soil becomes too hot, so termites go deeper.'},
{q:'Which threat caused most of the numbat\'s historical decline?',o:['Disease','Fox predation','Hunting for fur','Drought'],a:1,e:'Introduced red foxes were the main driver; fox control is central to recovery.'},
{q:'How do numbat young stay attached without a pouch?',o:['They ride on the mother\'s back from birth','They cling to teats surrounded by crimped hair','They are left in a nest from birth','They are carried in the mouth'],a:1,e:'Crimped hair around the teats helps young stay attached.'}
],
refs:[
'Friend, J.A. (1989). Myrmecobiidae. In: Walton, D.W. &amp; Richardson, B.J. (eds) <i>Fauna of Australia</i>, Vol. 1B Mammalia. AGPS, Canberra.',
'Christensen, P., Maisey, K. &amp; Perry, D.H. (1984). Radiotracking the numbat, <i>Myrmecobius fasciatus</i>, in the Perup Forest of Western Australia. <i>Australian Wildlife Research</i> 11: 275–288.',
'Cooper, C.E. &amp; Withers, P.C. (2004). Patterns of body temperature variation and torpor in the numbat, <i>Myrmecobius fasciatus</i>. <i>Physiological and Biochemical Zoology</i> 77: 975–983.',
'Cooper, C.E. &amp; Withers, P.C. (2002). Metabolic physiology of the numbat. <i>Journal of Comparative Physiology B</i> 172: 669–675.',
'Department of Climate Change, Energy, the Environment and Water. <a href="https://www.agriculture.gov.au/sites/default/files/documents/numbat-recovery-plan.pdf">Numbat recovery plan</a>.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Myrmecobius%20fasciatus">Atlas of Living Australia</a>.'
]
});
