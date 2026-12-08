SPECIES.push({
id:'funnel-web',name:'Sydney funnel-web spider',sci:'Atrax robustus',group:'Spiders',family:'Atracidae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A burrowing mygalomorph whose venom targets a sodium channel that primates are uniquely sensitive to.',
summary:'One of the most medically significant spiders in the world. Funnel-webs are ground-dwelling mygalomorph spiders that live in silk-lined burrows in the humid soils of the Sydney region. Their venom contains a toxin that is lethal to primates, including humans, yet relatively harmless to many other mammals.',
stats:[['Body length','~1.5–3.5 cm'],['Wandering males','summer–autumn, after rain'],['Antivenom since','1981'],['Deaths since antivenom','none recorded']],
range:[[[150.3,-32.9],[152,-32.9],[151.3,-34.7],[150.2,-34.7]]],
sections:[
{h:'A mygalomorph body plan',figs:['fang'],html:`
<p>Funnel-webs belong to the <span class="key">Mygalomorphae</span>, the infraorder that also includes tarantulas and trapdoor spiders. Two features matter for their biology:</p>
<ul><li><b>Orthognath (paraxial) fangs</b> that point straight down and move parallel to each other, so the spider strikes downward by rearing up. This is why funnel-webs adopt a raised, fangs-forward threat posture. Most other spiders (Araneomorphae) have <span class="key">labidognath</span> fangs that close toward each other like pincers.</li>
<li><b>Book lungs</b> (two pairs) rather than the tracheae of many araneomorphs, combined with a cuticle that loses water relatively readily. Funnel-webs are therefore vulnerable to desiccation and depend on humid microhabitats.</li></ul>
<p>Females are heavier and long-lived (often 10 years or more) and rarely leave the burrow. Males are slimmer, with longer legs and a mating spur on the second leg.</p>`},
{h:'Burrows and trip-lines',html:`
<p>Funnel-webs build burrows in moist, cool, sheltered sites: under logs and rocks, in rockeries, and among tree roots. The entrance is often fringed with irregular silk <span class="key">trip-lines</span> that radiate over the ground. Vibrations on these lines tell the spider that prey (beetles, cockroaches, snails, small frogs and lizards) is near, and it rushes out to seize it. Living in a burrow also keeps the spider in high humidity.</p>`},
{h:'Wandering males',html:`
<p>In the warm, humid months (roughly November to April), mature males leave their burrows, mostly at night and after rain, to search for females. This is when most human encounters happen: wandering males fall into swimming pools (where they can survive submerged for hours, trapping air on their body hairs), enter houses and hide in shoes or laundry. The male\'s venom is considerably more toxic to primates than the female\'s.</p>`},
{h:'The venom and how it works',figs:['nav'],html:`
<p>The key lethal component is <b>δ-hexatoxin-Ar1a</b> (formerly called robustoxin or δ-atracotoxin), a small peptide stabilised by disulfide bonds. It binds to <span class="key">voltage-gated sodium (Na<sub>v</sub>) channels</span> on nerve cells and slows their <span class="key">inactivation</span>. Normally, Na<sub>v</sub> channels open briefly during an action potential, then rapidly inactivate. With the toxin bound, they stay open longer, causing repetitive, spontaneous firing of nerves and massive release of neurotransmitters.</p>
<p>Clinically this produces a <b>"autonomic storm"</b>: muscle twitching, sweating, salivation, tears, raised blood pressure and heart rate, and in severe cases pulmonary oedema, then hypotension and death. Symptoms can begin within minutes.</p>
<p>Many non-primate mammals (for example dogs, cats, rabbits) are much less affected, partly because components of their blood can neutralise the toxin. Insects are highly susceptible, which fits the venom\'s function in subduing prey.</p>
<p>First aid is the <b>pressure immobilisation technique</b> (firm bandaging of the limb and keeping the person still), which slows lymphatic spread of venom. A funnel-web antivenom, developed by Struan Sutherland at the Commonwealth Serum Laboratories and introduced in 1981, is raised in rabbits against male venom; there have been no recorded deaths from funnel-web bites since it became available. Australian Reptile Park collects venom from spiders handed in by the public.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'One spider or three?',html:`
<p>A 2025 study combining genetics and morphology showed that what was called <i>Atrax robustus</i> is actually three species (Loria et al. 2025): <i>A. robustus</i> in northern Sydney and the Central Coast, <i>A. montanus</i> (southern Sydney funnel-web) from the Watagans to the Southern Highlands and upper Blue Mountains, and <i>A. christenseni</i> (Newcastle funnel-web, nicknamed "Big Boy" because of its size) within about 25 km of Newcastle. This matters for medicine: venom composition may differ between species, and antivenom must work against all of them.</p>`},
{h:'Venom as a source of medicines',html:`
<p>Funnel-web venoms contain hundreds of peptides. A peptide from the related Darling Downs funnel-web (<i>Hadronyche infensa</i>), named Hi1a, blocks acid-sensing ion channel 1a (ASIC1a), which contributes to brain cell death after stroke. In animal models it greatly reduced brain damage, and it is being developed as a potential stroke and heart-attack treatment.</p>`}
],
adaptations:[
{type:'Structural',title:'Downward-striking fangs',text:'Orthognath fangs strike downward, driven by a raised attack posture.'},
{type:'Structural',title:'Silk trip-lines',text:'Lines radiating from the burrow transmit vibrations from passing prey.'},
{type:'Behavioural',title:'Humid burrows',text:'Burrows in moist, sheltered soil protect against desiccation.'},
{type:'Physiological',title:'Sodium-channel toxin',text:'δ-Hexatoxins delay Na<sub>v</sub> inactivation, causing repetitive nerve firing that rapidly subdues insect prey.'},
{type:'Behavioural',title:'Male wandering after rain',text:'Mate-searching is timed to humid nights, reducing water loss.'},
{type:'Structural',title:'Air-trapping hairs',text:'Hairs hold an air film, letting fallen spiders survive submerged for hours.'}
],
diagrams:[
{id:'fang',title:'Fang orientation: mygalomorph versus araneomorph',cap:'Funnel-webs have orthognath fangs that strike downward in parallel. Most other spiders have labidognath fangs that pinch together sideways. Front views of the chelicerae, schematic.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Fang orientation comparison"><defs><marker id="fwa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<text x="40" y="30" class="h">Funnel-web (orthognath)</text>
<rect x="70" y="50" width="60" height="110" rx="20" class="lnf"/><rect x="150" y="50" width="60" height="110" rx="20" class="lnf"/>
<path class="acf" d="M88,160 C90,190 96,215 110,235 L104,200Z"/><path class="acf" d="M168,160 C170,190 176,215 190,235 L184,200Z"/>
<path class="oc" d="M240,150 L240,230" marker-end="url(#fwa)"/><text x="250" y="200" class="o">Strike</text><text x="250" y="218" class="o">downward</text>
<text x="350" y="30" class="h">Most spiders (labidognath)</text>
<rect x="370" y="50" width="60" height="110" rx="20" class="lnf"/><rect x="450" y="50" width="60" height="110" rx="20" class="lnf"/>
<path class="acf" d="M412,160 C430,180 445,182 455,176 L428,170Z"/><path class="acf" d="M468,160 C452,180 437,184 427,178 L452,170Z"/>
<path class="oc" d="M380,230 L430,230" marker-end="url(#fwa)"/><path class="oc" d="M500,230 L450,230" marker-end="url(#fwa)"/><text x="395" y="262" class="o">Pinch sideways</text>
</svg>`},
{id:'nav',title:'How δ-hexatoxin changes a nerve impulse',cap:'Normally, voltage-gated sodium channels inactivate within about a millisecond, ending the action potential. With δ-hexatoxin bound, inactivation is slowed, so sodium current persists and nerves fire repeatedly, releasing excess neurotransmitter.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Action potential with and without toxin">
<line class="ln" x1="50" y1="210" x2="570" y2="210"/><line class="ln" x1="50" y1="210" x2="50" y2="30"/>
<text x="20" y="120" transform="rotate(-90 20 120)" text-anchor="middle" class="s">Membrane potential</text><text x="310" y="240" text-anchor="middle" class="s">Time</text>
<path class="bl" stroke-width="3" d="M60,190 L110,190 L120,50 L135,200 L150,195 L250,190"/><text x="100" y="40" class="b">Normal: single spike</text>
<path class="oc" stroke-width="3" d="M290,190 L320,190 L330,50 L345,140 L355,60 L368,145 L378,62 L392,150 L402,66 L416,155 L426,70 L440,160 L450,78 L464,165 L474,84 L490,175 L560,180"/>
<text x="330" y="30" class="o">With toxin: repetitive firing</text>
<text x="420" y="200" class="s">Na⁺ channels slow to inactivate</text>
</svg>`}
],
terms:[
['Mygalomorph','A spider of the infraorder Mygalomorphae (tarantulas, funnel-webs, trapdoor spiders), with downward-striking fangs and two pairs of book lungs.'],
['Orthognath fangs','Fangs that move parallel to the body axis and strike downward.'],
['Labidognath fangs','Fangs that close toward each other in a pincer action, as in most spiders.'],
['Book lung','A respiratory organ of stacked, leaf-like plates in an air-filled chamber.'],
['Voltage-gated sodium channel (Na<sub>v</sub>)','A membrane channel that opens when the cell depolarises and carries the inward current of the action potential.'],
['Channel inactivation','Rapid closure of an open sodium channel by an internal gate, which ends the action potential.'],
['Pressure immobilisation','First aid that uses firm bandaging and keeping the limb still to slow lymphatic spread of venom.'],
['Trip-line','A strand of silk that transmits vibrations from prey to the spider.']
],
quiz:[
{q:'How does δ-hexatoxin from funnel-webs affect nerves?',o:['It blocks sodium channels completely','It slows sodium channel inactivation, causing repetitive firing','It destroys myelin','It blocks acetylcholine receptors'],a:1,e:'Delayed inactivation prolongs sodium current, so nerves fire repeatedly.'},
{q:'Which sex of funnel-web is most often encountered and has the more dangerous venom to humans?',o:['Females','Wandering males','Juveniles','There is no difference'],a:1,e:'Males wander in search of females and their venom is more toxic to primates.'},
{q:'Funnel-web fangs are described as orthognath. What does that mean?',o:['They pinch sideways','They strike downward in parallel','They are absent','They inject silk'],a:1,e:'Mygalomorph fangs strike downward.'},
{q:'What did the 2025 study by Loria et al. find?',o:['Funnel-webs are not venomous','The Sydney funnel-web is actually three species','Antivenom no longer works','Funnel-webs live across Australia'],a:1,e:'A. robustus, A. montanus and A. christenseni.'},
{q:'What first aid is recommended for a funnel-web bite?',o:['Ice pack and a tourniquet','Pressure immobilisation bandage and keeping still','Cutting and sucking the wound','Washing with vinegar'],a:1,e:'It slows lymphatic spread until antivenom can be given.'}
],
refs:[
'Loria, S.F., Frank, S.C., Dupérré, N. et al. (2025). The world\'s most venomous spider is a species complex: systematics of the Sydney funnel-web spider (Atracidae: <i>Atrax robustus</i>). <i>BMC Ecology and Evolution</i> 25: 7.',
'Australian Museum: <a href="https://australian.museum/blog/amri-news/sydneys-famous-funnel-web-spider-splits-into-three/">Sydney\'s famous funnel-web spider splits into three</a>.',
'Nicholson, G.M., Little, M.J. &amp; Birinyi-Strachan, L.C. (1998). Structure and function of δ-atracotoxins: lethal neurotoxins targeting the voltage-gated sodium channel. <i>Toxicon</i> 36: 1489–1506.',
'Sutherland, S.K. &amp; Tibballs, J. (2001). <i>Australian Animal Toxins</i>, 2nd edn. Oxford University Press.',
'Isbister, G.K. et al. (2005). Funnel-web spider bite: a systematic review of recorded clinical cases. <i>Medical Journal of Australia</i> 182: 407–411.',
'Chassagnon, I.R. et al. (2017). Potent neuroprotection after stroke afforded by a double-knot spider-venom peptide that inhibits acid-sensing ion channel 1a. <i>PNAS</i> 114: 3750–3755.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Atrax%20robustus">Atlas of Living Australia</a>.'
]
});
