SPECIES.push({
id:'sea-lion',name:'Australian sea lion',sci:'Neophoca cinerea',group:'Placental mammals',family:'Otariidae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A deep-diving, sea-floor-hunting seal with an unusual 17½-month breeding cycle found nowhere else.',
summary:'The Australian sea lion is endemic to southern and western Australia, breeding on islands and remote beaches from the Houtman Abrolhos in Western Australia to the Pages Islands in South Australia. It is an eared seal (family Otariidae) that feeds on the sea floor. Its numbers have declined substantially, partly because of entanglement in fishing nets, and it is listed as Endangered.',
stats:[['Male length','up to ~2.5 m'],['Female mass','~60–100 kg'],['Breeding cycle','~17.5 months'],['Dives','commonly ~40–100 m']],
range:[[[113.8,-28.5],[114.6,-30],[115.2,-32.5],[115,-34.3],[118,-35.2],[121,-34],[124,-33.9],[129,-31.7],[134,-32.6],[136,-35.4],[137.7,-36],[138.7,-35.6],[138.2,-34.6],[136.6,-35],[135,-34.3],[131,-31.9],[126,-33.3],[121.5,-33.6],[118,-34.6],[115.6,-33.4],[115.4,-31.5],[114.6,-29]]],
sections:[
{h:'Built for diving',figs:['dive'],html:`
<p>Diving mammals must hold their breath while working hard underwater. Sea lions store much of their oxygen in the blood and muscles rather than the lungs, thanks to a large blood volume, a high concentration of <span class="key">haemoglobin</span> and muscles rich in <span class="key">myoglobin</span>. During a dive the <span class="key">dive response</span> slows the heart (bradycardia) and narrows blood vessels to less essential organs, saving oxygen for the brain and heart.</p>
<p>The <span class="key">aerobic dive limit</span> is the longest dive possible before lactic acid starts to build up because oxygen runs short. Costa and Gales (2003) measured diving and field metabolic rates of female Australian sea lions and found that they hunt mainly on the sea floor (<span class="key">benthic foraging</span>), with many dives close to or beyond their calculated aerobic dive limit. This suggests they work near their physiological maximum, leaving little reserve when food is scarce.</p>`},
{h:'Eared seals on land',html:`
<p>As otariids, sea lions have small external ear flaps and can rotate their hind flippers forward under the body, so they "walk" on all four limbs on land and can climb rocks and dunes. Underwater they swim mainly with their large front flippers, like underwater wings, steering with the hind flippers. Insulation comes from a layer of <span class="key">blubber</span> and dense fur.</p>`},
{h:'An unusual breeding cycle',figs:['cycle'],html:`
<p>Almost all seals breed every year at the same season. Australian sea lions instead breed about every 17.5 months, and different colonies are out of step with each other, so pups may be born in any month somewhere in the range. Gestation is about 14 months, including a delay of several months in which the embryo stops developing before implanting in the uterus (<span class="key">embryonic diapause</span>, or delayed implantation). Pups are suckled for about 15–18 months, much longer than in most seals.</p>
<p>The long cycle may suit an environment where food is relatively poor but stable throughout the year, so slow, steady investment in each pup works better than a short, intense lactation.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Conservation',html:`
<p>Females rarely move away from the colony where they were born (<span class="key">natal philopatry</span>), so each colony is largely isolated and small colonies cannot easily be rescued by immigrants. Deaths in gillnets set for sharks, entanglement in marine debris, and disease such as hookworm in pups have contributed to declines. Fishery closures around colonies aim to reduce bycatch.</p>`}
],
adaptations:[
{type:'Physiological',title:'High oxygen stores',text:'Large blood volume, haemoglobin and muscle myoglobin.'},
{type:'Physiological',title:'Dive response',text:'Slowed heart rate and restricted blood flow conserve oxygen.'},
{type:'Behavioural',title:'Benthic foraging',text:'Hunts prey on the sea floor, often near the aerobic dive limit.'},
{type:'Structural',title:'Rotating hind flippers',text:'Allow walking on land.'},
{type:'Physiological',title:'Delayed implantation',text:'Embryonic diapause adjusts the timing of birth.'},
{type:'Behavioural',title:'Long lactation',text:'Pups are suckled for 15–18 months.'}
],
diagrams:[
{id:'dive',title:'A benthic dive profile (schematic)',cap:'A typical dive: descent to the sea floor, a long bottom phase searching for prey, and ascent. Many dives approach the aerobic dive limit. Based on Costa and Gales (2003). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Sea lion dive profile">
<rect x="0" y="210" width="600" height="50" class="dim"/>
<line class="ln" x1="40" y1="30" x2="560" y2="30"/>
<path d="M60,30 L150,195 L420,198 L510,30" class="ac" fill="none" stroke-width="3"/>
<text x="60" y="20" class="s">Surface</text><text x="285" y="186" class="a" text-anchor="middle">Bottom phase: hunting on the sea floor</text>
<text x="300" y="236" class="o" text-anchor="middle">Sea floor (~40–100 m)</text>
<text x="30" y="120" class="s">Descent</text><text x="478" y="120" class="s">Ascent</text>
<text x="285" y="90" class="b" text-anchor="middle">heart rate slowed during the dive</text>
</svg>`},
{id:'cycle',title:'Annual versus 17.5-month breeding',cap:'Most seals give birth every 12 months at the same season. Australian sea lions breed about every 17.5 months, so the breeding season shifts through the calendar. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Breeding cycle comparison">
<line class="ln" x1="40" y1="80" x2="570" y2="80"/><line class="ln" x1="40" y1="160" x2="570" y2="160"/>
${[0,1,2,3].map(i=>`<circle cx="${60+i*120}" cy="80" r="9" class="blf"/>`).join('')}
${[0,1,2].map(i=>`<circle cx="${60+i*175}" cy="160" r="9" class="acf"/>`).join('')}
<text x="40" y="60" class="b">Typical seal: every 12 months</text>
<text x="40" y="140" class="a">Australian sea lion: every ~17.5 months</text>
<text x="300" y="200" class="s" text-anchor="middle">Time (years) →</text>
</svg>`}
],
terms:[
['Haemoglobin','The oxygen-carrying protein in red blood cells.'],
['Myoglobin','An oxygen-storing protein in muscle.'],
['Dive response','A reflex during breath-hold diving that slows heart rate and restricts blood flow to non-essential tissues.'],
['Aerobic dive limit','The longest dive that can be made without a build-up of lactic acid from anaerobic metabolism.'],
['Benthic foraging','Feeding on or near the sea floor.'],
['Blubber','A thick layer of fat under the skin of marine mammals, used for insulation and energy storage.'],
['Embryonic diapause','A pause in embryo development before implantation; also called delayed implantation.'],
['Natal philopatry','The tendency to stay at or return to the place of birth to breed.']
],
quiz:[
{q:'Where do diving sea lions store most of their oxygen?',o:['In the lungs','In blood and muscle','In the stomach','In blubber'],a:1,e:'High haemoglobin and myoglobin.'},
{q:'What did Costa & Gales (2003) find about foraging dives?',o:['They are shallow and short','Many are benthic and near the aerobic dive limit','They feed only at the surface','They never dive at night'],a:1,e:'They work near their physiological maximum.'},
{q:'How long is the Australian sea lion breeding cycle?',o:['6 months','12 months','About 17.5 months','3 years'],a:2,e:'Unique among seals.'},
{q:'Why are small colonies vulnerable?',o:['Females disperse widely','Females stay at their birth colony, so colonies are isolated','Males eat pups','They migrate'],a:1,e:'Natal philopatry.'}
],
refs:[
'Costa, D.P. &amp; Gales, N.J. (2003). Energetics of a benthic diver: seasonal foraging ecology of the Australian sea lion, <i>Neophoca cinerea</i>. <i>Ecological Monographs</i> 73: 27–43.',
'Department of Climate Change, Energy, the Environment and Water. <i>Neophoca cinerea</i> in the Species Profile and Threats Database (SPRAT).',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland.'
]
});
