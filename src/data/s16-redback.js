SPECIES.push({
id:'redback',name:'Redback spider',sci:'Latrodectus hasselti',group:'Spiders',family:'Theridiidae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A tangle-web widow whose males somersault into the female\'s jaws, and whose venom empties nerve terminals.',
summary:'Australia\'s most commonly medically treated spider, found almost everywhere people live. Redbacks are widow spiders: their venom contains α-latrotoxin, which forces nerve endings to dump their neurotransmitter. Their mating system includes one of the best-studied examples of male self-sacrifice.',
stats:[['Female body length','~10 mm'],['Male body length','~3–4 mm'],['Egg sacs per female','several, ~250 eggs each'],['Main toxin','α-latrotoxin']],
range:[[[112,-10],[155,-10],[155,-45],[112,-45]]],
sections:[
{h:'Form and the tangle web',figs:['web'],html:`
<p>Females are glossy black with a red (sometimes orange) stripe on the upper abdomen and a red hourglass mark underneath, a <span class="key">warning (aposematic)</span> pattern. Males are tiny and pale brown.</p>
<p>Redbacks are <span class="key">theridiids</span> (cobweb spiders). The web has an irregular tangle in a sheltered retreat (under ledges, in letterboxes, among rubbish), from which vertical sticky <span class="key">gumfoot lines</span> run to the ground. When a walking insect, spider or small lizard touches a gumfoot line, the line breaks free at its base and the sticky end lifts the prey off the ground. The spider then flings sticky silk over the prey with its fourth legs, which bear a comb of serrated bristles, before biting.</p>`},
{h:'α-Latrotoxin',figs:['syn'],html:`
<p>The dangerous component for vertebrates is <b>α-latrotoxin</b>, a large protein (about 130 kDa). It binds to receptors on the presynaptic membrane of nerve terminals (neurexins, latrophilins and others), inserts into the membrane, and forms <span class="key">cation pores</span> that let calcium flood in. The result is <b>massive, uncontrolled exocytosis</b> of neurotransmitters (acetylcholine, noradrenaline and others) until terminals are depleted.</p>
<p>The clinical syndrome is <span class="key">latrodectism</span>: local pain that spreads, then sweating (often in odd patches), pain in the abdomen, chest or back, nausea, headache and raised blood pressure. It is rarely life-threatening and there have been no recorded deaths since antivenom became available in 1956.</p>
<p>A large randomised trial, RAVE-II (Isbister et al. 2014), found that adding antivenom to standard pain relief gave no significant extra improvement in pain compared with placebo. Treatment now focuses on analgesia, with antivenom considered case by case. The venom also contains latroinsectotoxins, which target insects, the spider's prey.</p>`},
{h:'Sexual cannibalism and the somersault',figs:['som'],html:`
<p>Redback mating is a classic study in behavioural ecology. During copulation, the male inserts one of his two sperm-transferring palps and then flips over (a <span class="key">somersault</span>), placing his abdomen directly over the female's fangs. She often begins to eat him while mating continues. Andrade (1996) showed that this apparent suicide pays: males that were cannibalised copulated for longer, fertilised more eggs, and the female was more likely to reject later suitors.</p>
<p>Males that survive a first mating may insert the second palp; few males mate with more than one female in their life, because mature males are rare and their search for females is dangerous. Males may also mate with immature females just before their final moult, avoiding cannibalism (Biaggio et al. 2016).</p>
<p>Females store sperm and can produce several egg sacs over many months from one mating.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Ecology and spread',html:`
<p>Redbacks thrive in human-modified environments: dry, sheltered spaces in and around buildings, fences, play equipment and rubbish. They are also found in natural habitats across most of Australia. They have been accidentally introduced to New Zealand, Japan and elsewhere in shipping cargo. Spiderlings disperse by <span class="key">ballooning</span>, releasing silk threads that catch the wind.</p>`}
],
adaptations:[
{type:'Structural',title:'Gumfoot lines',text:'Sticky lines that snap free and hoist walking prey off the ground.'},
{type:'Structural',title:'Comb-footed hind legs',text:'Serrated bristles on the fourth legs fling sticky silk over prey.'},
{type:'Physiological',title:'α-Latrotoxin',text:'Pore-forming toxin causes massive neurotransmitter release from nerve terminals.'},
{type:'Behavioural',title:'Male somersault',text:'Self-sacrifice lengthens copulation and raises paternity.'},
{type:'Physiological',title:'Sperm storage',text:'Females fertilise several egg sacs from a single mating.'},
{type:'Structural',title:'Warning colouration',text:'Red markings on black advertise unpalatability.'},
{type:'Behavioural',title:'Ballooning',text:'Spiderlings disperse on silk threads carried by the wind.'}
],
diagrams:[
{id:'web',title:'Redback web and gumfoot capture',cap:'An irregular tangle with a retreat above; vertical sticky gumfoot lines run to the ground. When prey touches one, it breaks free at the base and the tension lifts the prey off the ground.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Redback web diagram">
<path d="M0,40 L600,40" class="ln" stroke-width="6" opacity=".4"/><text x="20" y="28" class="s">Overhang or ledge</text>
${Array.from({length:18},(_,i)=>`<line x1="${120+((i*53)%300)}" y1="${45+((i*37)%70)}" x2="${140+((i*71)%300)}" y2="${50+((i*29)%80)}" stroke="rgba(207,233,228,.5)"/>`).join('')}
<ellipse cx="250" cy="70" rx="14" ry="10" fill="#111" stroke="#ff6b7a"/><rect x="244" y="66" width="12" height="4" fill="#ff6b7a"/><text x="270" y="62" class="s">Female in retreat</text>
${[160,220,300,380].map(x=>`<line x1="${x}" y1="130" x2="${x}" y2="270" stroke="var(--ac)" stroke-dasharray="2 3"/><circle cx="${x}" cy="262" r="3" fill="var(--ac)"/>`).join('')}
<text x="150" y="292" class="a">Gumfoot lines (sticky near base)</text>
<line x1="460" y1="130" x2="470" y2="220" stroke="var(--ac)" stroke-dasharray="2 3"/><ellipse cx="470" cy="226" rx="12" ry="7" class="ocf"/><text x="490" y="240" class="o">Prey lifted</text>
<line class="ln" x1="0" y1="272" x2="600" y2="272"/><text x="20" y="292" class="s">Ground</text>
</svg>`},
{id:'syn',title:'α-Latrotoxin at the nerve terminal',cap:'The toxin binds presynaptic receptors, inserts into the membrane and forms pores. Calcium floods in and vesicles release their neurotransmitter in an uncontrolled burst until the terminal is depleted.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Latrotoxin synapse diagram"><defs><marker id="rba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<path class="lnf" d="M60,20 L60,150 C60,190 120,200 300,200 C480,200 540,190 540,150 L540,20"/><text x="70" y="40" class="h">Presynaptic terminal</text>
${[[140,110],[190,140],[250,120],[320,150],[380,115],[430,145],[480,120]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" class="acf"/>`).join('')}
<text x="160" y="80" class="a">Vesicles of neurotransmitter</text>
<rect x="280" y="190" width="40" height="22" rx="6" class="ocf"/><text x="330" y="182" class="o">Toxin pore</text>
<path class="oc" d="M300,250 L300,215" marker-end="url(#rba)"/><text x="310" y="248" class="o">Ca²⁺ influx</text>
${[120,170,420,470].map(x=>`<path class="oc" d="M${x},205 L${x},250" marker-end="url(#rba)"/>`).join('')}
<text x="40" y="270" class="s">Massive release, then depletion</text>
<line class="ln" x1="40" y1="258" x2="560" y2="258" opacity=".3"/>
</svg>`},
{id:'som',title:'The redback male\'s somersault',cap:'After inserting a palp, the tiny male flips over so that his abdomen rests on the female\'s mouthparts. Cannibalised males copulate longer and fertilise more eggs (Andrade 1996). Not to scale.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Redback somersault diagram"><defs><marker id="rbb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<ellipse cx="200" cy="140" rx="110" ry="70" fill="#121a1c" stroke="#cfe9e4"/><path d="M160,110 l80,0 l-10,14 l-60,0z" fill="#ff6b7a"/><text x="150" y="235" class="h">Female (~10 mm)</text>
<circle cx="320" cy="140" r="26" fill="#121a1c" stroke="#cfe9e4"/><text x="296" y="102" class="s">Mouthparts</text>
<ellipse cx="370" cy="130" rx="22" ry="12" class="ocf"/><text x="400" y="118" class="o">Male (~3 mm)</text>
<path class="ac" d="M460,80 C520,90 520,170 460,170" marker-end="url(#rbb)"/><text x="470" y="200" class="a">Flips abdomen</text><text x="470" y="218" class="a">onto female's fangs</text>
</svg>`}
],
terms:[
['Theridiidae','The cobweb or comb-footed spiders, which build irregular tangle webs.'],
['Gumfoot line','A vertical silk line with sticky droplets near its base, anchored loosely to the ground.'],
['α-Latrotoxin','A pore-forming protein toxin of widow spiders that triggers massive neurotransmitter release.'],
['Latrodectism','The clinical syndrome caused by widow spider envenoming.'],
['Sexual cannibalism','The female eating the male before, during or after mating.'],
['Aposematism','Conspicuous colouring that warns predators of danger or distastefulness.'],
['Ballooning','Dispersal by spiders on silk threads carried by air currents.']
],
quiz:[
{q:'How does α-latrotoxin act?',o:['It blocks sodium channels','It forms presynaptic pores, causing massive neurotransmitter release','It digests muscle','It blocks acetylcholinesterase'],a:1,e:'Calcium entry through toxin pores drives uncontrolled exocytosis.'},
{q:'What benefit did Andrade (1996) find for males that were cannibalised?',o:['None','Longer copulation and more eggs fertilised','They escaped more often','They grew larger'],a:1,e:'Self-sacrifice increased paternity.'},
{q:'How do gumfoot lines capture prey?',o:['They wrap prey like a cocoon','They break free at the base and lift walking prey','They glue flying insects','They inject venom'],a:1,e:'The tensioned line hoists prey off the ground.'},
{q:'What did the RAVE-II trial find about redback antivenom?',o:['It cured all symptoms','It gave no significant extra pain relief over placebo with standard care','It was dangerous','It worked only for children'],a:1,e:'Management now focuses on analgesia.'}
],
refs:[
'Andrade, M.C.B. (1996). Sexual selection for male sacrifice in the Australian redback spider. <i>Science</i> 271: 70–72.',
'Isbister, G.K. et al. (2014). Antivenom for treatment of redback spider envenoming (RAVE-II): a randomised controlled trial. <i>Annals of Emergency Medicine</i> 64: 620–628.',
'Ushkaryov, Y.A., Volynski, K.E. &amp; Ashton, A.C. (2004). The multiple actions of black widow spider toxins and their selective use in neurosecretion studies. <i>Toxicon</i> 43: 527–542.',
'Biaggio, M.D., Sandomirsky, I., Lubin, Y., Harari, A.R. &amp; Andrade, M.C.B. (2016). Copulation with immature females increases male fitness in cannibalistic widow spiders. <i>Biology Letters</i> 12: 20160516.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Latrodectus%20hasselti">Atlas of Living Australia</a>.'
]
});
