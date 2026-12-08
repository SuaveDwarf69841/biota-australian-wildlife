SPECIES.push({
id:'huntsman',name:'Huntsman spiders',sci:'Family Sparassidae (e.g. Isopeda, Holconia, Delena)',group:'Spiders',family:'Sparassidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Fast, flat, crab-legged hunters that live under bark and, in one Australian species, share their homes as families.',
summary:'Huntsman spiders are large, fast, flattened spiders that hunt without webs. Australia has well over a hundred described species, found from rainforest to desert. Their sideways-pointing legs and flat bodies let them squeeze under loose bark and into cracks. They are feared because of their size, but bites are uncommon and usually cause only short-lived local pain.',
stats:[['Leg span','up to ~15 cm or more'],['Hunting','active, no web'],['Habitat','under bark, rock and in cracks'],['Venom risk','low for humans']],
range:[[[113.5,-22.5],[114,-27],[115,-31.5],[115,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.3,-17],[139,-17.4],[136,-15],[136.8,-12],[132,-11.3],[129.5,-14.7],[126.5,-14],[122.5,-17],[120,-19.8],[117,-20.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Built for tight spaces',figs:['legs'],html:`
<p>Most spiders hold their legs so that the knees point upward. Huntsman spiders have <span class="key">laterigrade</span> legs: the legs are twisted so that they extend sideways and bend forward, like a crab\'s. Together with a strongly flattened body, this lets a huntsman press itself into gaps only a few millimetres deep, under the loose bark of eucalypts, beneath rocks or behind window frames. The common name "giant crab spider" comes from this posture.</p>
<p>Each foot carries dense tufts of fine hairs called <span class="key">scopulae</span> and claw tufts. Every hair splits into thousands of tiny branched tips that make very close contact with a surface, so adhesion comes from <span class="key">van der Waals forces</span> summed over a huge number of contact points. This lets huntsmen run up smooth walls and across ceilings.</p>`},
{h:'Hydraulic legs',figs:['hydraulic'],html:`
<p>Spiders have flexor muscles that bend their legs, but no extensor muscles at two of the main leg joints. Instead, the legs are straightened by <span class="key">hydraulic pressure</span>. Muscles in the front part of the body (the prosoma) contract and raise the pressure of the <span class="key">haemolymph</span>, which is pushed into the legs and forces the joints to extend (Parry &amp; Brown 1959). This is why dead spiders curl up: with no pressure, the flexor muscles pull the legs in.</p>
<p>Hydraulic extension allows the sudden, explosive sprints that huntsmen use to ambush insects and escape danger.</p>`},
{h:'Hunting without a web',html:`
<p>Huntsmen are <span class="key">sit-and-wait predators</span> that also actively search at night. They sense prey through vision and especially through <span class="key">trichobothria</span>, very fine hairs set in sockets on the legs that respond to the tiniest air movements made by a flying or walking insect. A huntsman rushes forward, seizes the prey with its front legs and injects venom with its fangs. Venom and digestive fluids liquefy the prey\'s tissues, which the spider then sucks up.</p>
<p>Bites to humans are uncommon. A prospective study of confirmed huntsman bites in Australia found that most caused only brief local pain and swelling, with no serious effects (Isbister &amp; Hirst 2003).</p>`},
{h:'The social huntsman',figs:['social'],html:`
<p>Almost all spiders are solitary and cannibalistic, but the flat huntsman <i>Delena cancerides</i> is a remarkable exception. It lives in colonies of up to around 300 spiders under the bark of trees such as wattles and she-oaks. A colony is usually a single mother and several successive broods of her offspring (Rowell &amp; Avilés 1995). The spiders share a single bark retreat, tolerate each other, share prey and do not cannibalise their siblings.</p>
<p>This is <span class="key">subsociality</span>, a family-based form of social life in which young stay with their mother for an extended time. Living together under one piece of bark may be favoured because suitable retreats are scarce, and a group can defend the shelter against intruders. Yip and Rayor (2011) found that young spiders feed more successfully when sharing large prey with siblings.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>Female huntsmen make a flat, papery egg sac that can hold up to around 200 eggs and guard it fiercely for several weeks, often without feeding. In many species the female then stays with the spiderlings for some time after they emerge. Like all spiders, huntsmen grow by <span class="key">moulting</span>, shedding their exoskeleton several times before reaching adult size.</p>`}
],
adaptations:[
{type:'Structural',title:'Laterigrade legs',text:'Sideways-pointing, forward-bending legs suited to crevices and fast sideways movement.'},
{type:'Structural',title:'Flattened body',text:'Allows the spider to shelter in very narrow gaps under bark and rock.'},
{type:'Structural',title:'Adhesive scopulae',text:'Branched foot hairs grip smooth surfaces by van der Waals forces.'},
{type:'Physiological',title:'Hydraulic leg extension',text:'Haemolymph pressure from the prosoma straightens the legs for rapid sprints.'},
{type:'Structural',title:'Trichobothria',text:'Air-movement-sensitive hairs detect nearby prey.'},
{type:'Behavioural',title:'Web-free ambush hunting',text:'Waiting and sprinting at prey rather than building a capture web.'},
{type:'Behavioural',title:'Family living (Delena cancerides)',text:'Mother and offspring share a bark retreat and prey without cannibalism.'}
],
diagrams:[
{id:'legs',title:'Leg posture: typical spider versus huntsman',cap:'Front views. In a typical spider the legs rise high above the body before bending down. In a huntsman the legs are twisted to extend sideways, and with the flat body this keeps the whole animal very low. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Leg posture comparison">
<line class="grd" x1="20" y1="190" x2="280" y2="190"/><line class="grd" x1="320" y1="190" x2="580" y2="190"/>
<ellipse cx="150" cy="150" rx="34" ry="22" class="lnf"/>
<path class="ln" d="M120,148 L80,90 L40,190"/><path class="ln" d="M180,148 L220,90 L260,190"/>
<ellipse cx="450" cy="178" rx="40" ry="10" class="ocf"/>
<path class="oc" d="M412,178 L360,170 L330,190"/><path class="oc" d="M488,178 L540,170 L570,190"/>
<text x="150" y="40" class="h" text-anchor="middle">Typical spider</text><text x="450" y="40" class="h" text-anchor="middle">Huntsman</text>
<text x="150" y="226" class="s" text-anchor="middle">Tall leg arch</text><text x="450" y="226" class="o" text-anchor="middle">Laterigrade, flat profile</text>
<text x="450" y="150" class="s" text-anchor="middle">fits gaps a few mm high</text>
</svg>`},
{id:'hydraulic',title:'How spider legs extend hydraulically',cap:'Muscles in the prosoma squeeze it, raising haemolymph pressure. Fluid is pushed into the leg and straightens the joints, which have flexor muscles but no extensors. Relaxing the pressure lets the flexors fold the leg back. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Hydraulic leg extension diagram">
<defs><marker id="hua" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<ellipse cx="120" cy="130" rx="80" ry="55" class="acf"/>
<text x="120" y="126" class="a" text-anchor="middle">Prosoma</text><text x="120" y="144" class="s" text-anchor="middle">muscles squeeze</text>
<path class="ln" d="M200,130 L320,130 L450,110 L560,150" stroke-width="10" opacity=".35"/>
<path class="ac" d="M210,130 L300,130" marker-end="url(#hua)"/><path class="ac" d="M330,128 L430,112" marker-end="url(#hua)"/>
<circle cx="320" cy="130" r="9" class="ocf"/><circle cx="450" cy="110" r="9" class="ocf"/>
<text x="320" y="170" class="o" text-anchor="middle">Joint</text><text x="450" y="90" class="o" text-anchor="middle">Joint</text>
<text x="370" y="210" class="a" text-anchor="middle">Haemolymph pressure straightens the leg</text>
<text x="370" y="232" class="s" text-anchor="middle">Flexor muscles bend it back</text>
</svg>`},
{id:'social',title:'A Delena cancerides colony under bark',cap:'A typical colony is one adult female with several cohorts of her young of different sizes, sharing one flat retreat under bark. Based on Rowell and Avilés (1995). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Social huntsman colony">
<rect x="40" y="60" width="520" height="22" rx="6" class="ocf"/><text x="300" y="50" class="o" text-anchor="middle">Loose bark</text>
<rect x="40" y="150" width="520" height="22" rx="6" class="dim"/><text x="300" y="196" class="s" text-anchor="middle">Tree trunk</text>
<ellipse cx="300" cy="116" rx="34" ry="14" class="acf"/><text x="300" y="121" class="a" text-anchor="middle">Mother</text>
${[[110,112,16],[170,122,14],[430,114,16],[490,124,12],[220,108,10],[380,124,10],[520,106,8],[80,128,8]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*0.45}" class="blf"/>`).join('')}
<text x="300" y="228" class="b" text-anchor="middle">Offspring of several ages share prey without cannibalism</text>
</svg>`}
],
terms:[
['Laterigrade','Having legs that extend sideways from the body and bend forward, like a crab.'],
['Scopulae','Dense tufts of fine, branched hairs on spider feet that provide adhesion to smooth surfaces.'],
['Van der Waals forces','Weak attractions between molecules in very close contact; summed over many tiny contacts they can hold an animal to a surface.'],
['Hydraulic pressure','Pressure in a fluid used to transmit force; in spiders it extends the legs.'],
['Haemolymph','The circulating fluid of arthropods, equivalent to blood.'],
['Sit-and-wait predator','A predator that stays still and ambushes prey that comes close rather than searching widely.'],
['Trichobothria','Long, very fine hairs set in flexible sockets that detect air movement and vibration.'],
['Subsociality','A social system in which parents and offspring live together for an extended period.'],
['Moulting','Shedding the exoskeleton so the animal can grow; also called ecdysis.']
],
quiz:[
{q:'What does "laterigrade" describe?',o:['Spinning webs sideways','Legs that extend sideways and bend forward','Moving only at night','A kind of venom'],a:1,e:'Crab-like legs that, with a flat body, fit narrow crevices.'},
{q:'How do spiders straighten their legs at the main joints?',o:['Extensor muscles','Haemolymph pressure','Elastic ligaments only','Air sacs'],a:1,e:'Hydraulic pressure from the prosoma (Parry & Brown 1959).'},
{q:'How do huntsmen climb smooth glass?',o:['Suction cups','Sticky silk','Scopulae using van der Waals forces','Claws only'],a:2,e:'Branched hairs make huge numbers of close contacts.'},
{q:'What is unusual about Delena cancerides?',o:['It spins huge webs','It lives in family colonies under bark','It is highly dangerous','It lives underwater'],a:1,e:'A subsocial huntsman (Rowell & Avilés 1995).'},
{q:'Why do dead spiders curl their legs in?',o:['Muscle cramps','There is no haemolymph pressure to extend them','Silk shrinks','The exoskeleton dries'],a:1,e:'Without pressure, flexor muscles fold the legs.'}
],
refs:[
'Rowell, D.M. &amp; Avilés, L. (1995). Sociality in a bark-dwelling huntsman spider from Australia, <i>Delena cancerides</i> Walckenaer (Araneae: Sparassidae). <i>Insectes Sociaux</i> 42: 287–302.',
'Yip, E.C. &amp; Rayor, L.S. (2011). Do social spiders cooperate in predator defense and foraging without a web? <i>Behavioral Ecology and Sociobiology</i> 65: 1935–1947.',
'Parry, D.A. &amp; Brown, R.H.J. (1959). The hydraulic mechanism of the spider leg. <i>Journal of Experimental Biology</i> 36: 423–433.',
'Isbister, G.K. &amp; Hirst, D. (2003). A prospective study of definite bites by spiders of the family Sparassidae (huntsmen spiders) with identification to species level. <i>Toxicon</i> 42(2) (August 2003). PubMed 12906887.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press.'
]
});
