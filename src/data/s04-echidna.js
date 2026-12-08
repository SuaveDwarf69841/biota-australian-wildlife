SPECIES.push({
id:'echidna',name:'Short-beaked echidna',sci:'Tachyglossus aculeatus',group:'Monotremes',family:'Tachyglossidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A spiny ant-eater with a flexible thermostat, deep hibernation and a pouch that appears only when needed.',
summary:'Australia\'s most widespread native mammal, found from snowfields to deserts. It combines a highly specialised diet of ants and termites with one of the most flexible thermoregulatory systems of any mammal.',
stats:[['Adult mass','~2–7 kg'],['Active body temperature','~30–32 °C'],['Hibernation body temperature','as low as ~4–5 °C'],['Tongue extension','~15–18 cm']],
range:[[[112,-10],[155,-10],[155,-45],[112,-45]]],
sections:[
{h:'Feeding apparatus',figs:['tongue'],html:`
<p>Echidnas are <span class="key">myrmecophages</span>, feeding mainly on ants and termites, and also on beetle larvae and other soil invertebrates. The long, tubular snout (often called a beak) houses a long, narrow tongue that can be protruded rapidly and repeatedly. The tongue is coated with sticky mucus from enlarged submandibular salivary glands.</p>
<p>The tongue is extended by contraction of circular muscle, which squeezes it and makes it longer and thinner. Longitudinal muscles retract it. A sheath of muscle and connective tissue acts like a <span class="key">muscular hydrostat</span>. There are no teeth: keratinous spines on the back of the tongue grind prey against ridges on the palate.</p>
<p>The tip of the snout carries a small number of electroreceptors (a few hundred in the short-beaked echidna, far fewer than in the platypus), which may help to find prey in moist soil. Powerful, clawed forelimbs break open termite mounds and logs.</p>`},
{h:'Spines and body form',html:`
<p>The spines are modified hairs made of keratin and are mixed with fur, which is thicker in cold Tasmanian populations. When threatened on hard ground, an echidna curls into a ball; on soft ground it digs straight down, leaving only spines exposed, using its forelimbs and a strong grip. Panniculus carnosus (a sheet of skin muscle) controls the spines.</p>
<p>The hindfeet point backwards, and the long, curved second claw of the hindfoot is used to groom between the spines. Males have a non-venomous spur on the hind ankle, which secretes a milky substance during the breeding season that may function in chemical communication.</p>`},
{h:'A flexible thermostat',figs:['torpor'],html:`
<p>Echidnas have one of the lowest and most variable body temperatures (T<sub>b</sub>) of any mammal. When active, T<sub>b</sub> is usually 30–32 °C and may fluctuate by several degrees over a day. Basal metabolic rate is low.</p>
<p><b>Hibernation.</b> In cooler regions, echidnas hibernate for weeks to months in late autumn and winter. Body temperature falls close to burrow temperature, sometimes to about 4–5 °C, with periodic arousals (Nicol &amp; Andersen 2007). Metabolic rate drops to a small fraction of normal. Males end hibernation earlier than females in preparation for the breeding season.</p>
<p><b>Short-term torpor.</b> Outside winter, echidnas use short bouts of torpor when food is scarce, and after fire. After a prescribed burn, echidnas reduced activity and body temperature, sheltering in logs and burrows until food and cover recovered (Nowack et al. 2016).</p>
<p><b>Coping with heat.</b> Echidnas have few functional sweat glands and do not pant. Heat stress is lethal at body temperatures not far above normal, so in hot regions they become nocturnal and spend the day in burrows, caves or under logs. Cooper &amp; Withers (2023) found that echidnas blow mucus bubbles from the nose; the bubbles burst and wet the beak tip, which has a blood sinus, so evaporation cools the blood there.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>In the breeding season (mid-winter to spring), several males may follow a single female in a <span class="key">mating train</span> for days to weeks. In some cases males dig a trench around a female and compete within it.</p>
<p>About three weeks after mating, the female lays a single soft-shelled egg directly into a temporary pouch (<span class="key">incubatorium</span>) that develops on her belly in the breeding season. The egg hatches after about 10 days. The young, called a puggle, sucks milk from the two milk patches inside the pouch. When its spines begin to develop (around 50–60 days), the mother leaves it in a nursery burrow and returns every few days to feed it. Weaning occurs at about 6–7 months.</p>
<p>Echidna milk becomes much richer in lipid and protein toward the end of lactation, and it takes on a pink colour from iron-rich proteins. Echidnas are long-lived (wild individuals over 45 years have been recorded).</p>`},
{h:'Ecology and conservation',html:`
<p>Echidnas are important "ecosystem engineers": their digging turns over large volumes of soil, improving water infiltration and nutrient cycling. The species is listed as Least Concern, but local declines occur. Threats include road mortality, dog and fox predation, habitat clearing, and fire in fragmented landscapes.</p>`}
],
adaptations:[
{type:'Structural',title:'Hydrostatic tongue',text:'Circular muscles squeeze the tongue to protrude it rapidly; sticky mucus captures ants and termites.'},
{type:'Structural',title:'Spines from modified hairs',text:'Keratin spines and curling or digging-in behaviour provide passive defence.'},
{type:'Structural',title:'Digging forelimbs',text:'Short, powerful forelimbs with broad claws break open mounds and allow rapid burial.'},
{type:'Physiological',title:'Deep hibernation',text:'Body temperature can approach 4–5 °C for months, saving most winter energy expenditure.'},
{type:'Physiological',title:'Opportunistic torpor',text:'Short bouts of torpor after fire or food shortage reduce energy needs.'},
{type:'Physiological',title:'Temporary pouch',text:'An incubatorium forms only during the breeding season to hold egg and puggle.'},
{type:'Behavioural',title:'Bubble-blowing beak cooling',text:'Burst mucus bubbles wet a blood sinus at the beak tip for evaporative cooling.'},
{type:'Behavioural',title:'Nocturnality in heat',text:'Activity shifts to the night when ambient temperatures are high.'}
],
diagrams:[
{id:'tongue',title:'How the echidna tongue protrudes',cap:'Circular muscle contraction squeezes the tongue, making it longer and thinner like a hydrostat. Longitudinal muscle retracts it. Keratinous spines at the base grind prey against palatal ridges.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Echidna tongue mechanism"><defs><marker id="ea" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<path class="lnf" d="M20,80 C80,40 160,50 200,90 L470,118 C480,120 480,140 470,142 L200,160 C150,200 60,190 20,150Z"/>
<text x="290" y="86" class="s">Tubular snout (beak)</text>
<path class="acf" d="M120,128 C200,124 300,128 470,130 L560,131 C566,131 566,135 560,135 L470,136 C300,138 200,140 120,138Z"/>
<text x="595" y="172" class="a" text-anchor="end">Sticky mucus-coated tongue</text>
${[160,200,240,280,320,360,400].map(x=>`<ellipse cx="${x}" cy="133" rx="5" ry="11" class="oc" stroke-width="1.4"/>`).join('')}
<text x="160" y="210" class="o">Circular muscle squeezes → tongue lengthens</text>
<path class="oc" d="M420,200 L500,200" marker-end="url(#ea)"/>
${[100,112,124].map(x=>`<path d="M${x},128 l6,-8 l6,8" class="ln"/>`).join('')}
<text x="50" y="240" class="s">Keratin spines + palatal ridges (no teeth)</text>
<circle cx="565" cy="133" r="3" fill="var(--oc)"/><text x="595" y="30" class="s" text-anchor="end">Few electroreceptors</text><text x="595" y="46" class="s" text-anchor="end">at snout tip</text>
</svg>`},
{id:'torpor',title:'Body temperature over a year (schematic)',cap:'Pattern typical of Tasmanian echidnas. In winter, multi-week hibernation bouts drop T<sub>b</sub> toward burrow temperature, broken by periodic arousals to ~30 °C. In the active season T<sub>b</sub> varies by several degrees each day. Based on Nicol &amp; Andersen (2007).',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Echidna body temperature over a year"><g class="grd">${[50,100,150,200,250].map(y=>`<line x1="50" x2="580" y1="${y}" y2="${y}"/>`).join('')}</g>
<line class="ln" x1="50" y1="260" x2="580" y2="260"/><line class="ln" x1="50" y1="260" x2="50" y2="30"/>
${[['0',260],['10',200],['20',140],['30',80]].map(([t,y])=>`<text x="40" y="${y+4}" text-anchor="end" class="s">${t}</text>`).join('')}
<text x="14" y="150" transform="rotate(-90 14 150)" text-anchor="middle" class="s">Body temperature (°C)</text>
${['J','F','M','A','M','J','J','A','S','O','N','D'].map((m,i)=>`<text x="${72+i*44}" y="280" text-anchor="middle" class="s">${m}</text>`).join('')}
<rect x="226" y="30" width="155" height="230" fill="rgba(127,184,255,.08)"/><text x="232" y="44" class="b">Hibernation</text>
<path class="ac" stroke-width="2.4" d="M50,82 ${Array.from({length:18},(_,i)=>`L${58+i*10},${i%2?90:76}`).join(' ')} L235,84 L245,226 L270,234 L285,236 L290,92 L294,234 L320,238 L338,236 L342,90 L346,232 L370,232 L380,88 ${Array.from({length:20},(_,i)=>`L${390+i*10},${i%2?92:74}`).join(' ')}"/>
<text x="292" y="76" class="o" text-anchor="middle">Periodic arousals</text>
<path class="dim" d="M226,250 L381,250"/><text x="400" y="246" class="s">Burrow temperature</text>
</svg>`}
],
terms:[
['Myrmecophagy','A diet specialised on ants and/or termites.'],
['Muscular hydrostat','A structure supported by incompressible tissue and muscle, which changes shape by muscle contraction (e.g. tongue, trunk).'],
['Hibernation','A seasonal state of multi-day torpor with greatly reduced metabolic rate and body temperature.'],
['Torpor','A controlled reduction of metabolic rate and body temperature below normal levels to save energy.'],
['Heterothermy','Variation of body temperature over time, as opposed to strict homeothermy.'],
['Incubatorium','The temporary pouch of the female echidna that forms during the breeding season.'],
['Mating train','A line of males following a receptive female echidna during the breeding season.'],
['Puggle','Informal name for a young echidna in the pouch or nursery burrow.']
],
quiz:[
{q:'How does the echidna extend its tongue?',o:['Blood pressure in a sinus','Contraction of circular muscles that squeeze and lengthen it','A bony hyoid catapult','Longitudinal muscle contraction'],a:1,e:'Like a muscular hydrostat: squeezing a volume-constant structure lengthens it. Longitudinal muscles retract it.'},
{q:'What happens to echidna body temperature during hibernation?',o:['It stays near 37 °C','It falls toward burrow temperature, sometimes to about 4–5 °C','It rises to fight infection','It falls only 1–2 °C'],a:1,e:'Hibernating echidnas thermoconform to near-burrow temperatures, with periodic arousals.'},
{q:'Why is heat a particular danger to echidnas?',o:['They cannot dig in hot soil','They have few functional sweat glands and do not pant, so evaporative cooling is limited','Their spines absorb water','They hibernate in summer'],a:1,e:'Limited evaporative cooling means they rely on avoiding heat, plus beak-tip bubble cooling.'},
{q:'Where does the female echidna place her egg?',o:['In a nest of leaves','Into a temporary pouch on her belly','In a termite mound','On the surface for the male to guard'],a:1,e:'The egg is laid into an incubatorium that forms during breeding.'},
{q:'How did echidnas respond to a prescribed burn in the study by Nowack et al. (2016)?',o:['They migrated long distances','They used torpor and reduced activity while food recovered','They switched to eating plants','They died in large numbers'],a:1,e:'Torpor lowers energy needs during the post-fire food shortage.'}
],
refs:[
'Augee, M.L., Gooden, B. &amp; Musser, A. (2006). <i>Echidna: Extraordinary Egg-laying Mammal</i>. CSIRO Publishing.',
'Nicol, S. &amp; Andersen, N.A. (2007). The life history of an egg-laying mammal, the echidna. <i>Écoscience</i> 14: 275–285.',
'Nowack, J., Cooper, C.E. &amp; Geiser, F. (2016). Cool echidnas survive the fire. <i>Proceedings of the Royal Society B</i> 283: 20160382.',
'Cooper, C.E. &amp; Withers, P.C. (2023). Postural, pilo-erective and evaporative thermal windows of the short-beaked echidna (<i>Tachyglossus aculeatus</i>). <i>Biology Letters</i> 19: 20220495.',
'Grant, T. (2008). Short-beaked echidna. In: Van Dyck, S. &amp; Strahan, R. (eds) <i>The Mammals of Australia</i>, 3rd edn.',
'Withers, P.C., Cooper, C.E., Maloney, S.K., Bozinovic, F. &amp; Cruz-Neto, A.P. (2016). <i>Ecological and Environmental Physiology of Mammals</i>. Oxford University Press.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Tachyglossus%20aculeatus">Atlas of Living Australia</a>.'
]
});
