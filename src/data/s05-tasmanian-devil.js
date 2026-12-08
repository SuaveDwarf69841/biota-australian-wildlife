SPECIES.push({
id:'tasmanian-devil',name:'Tasmanian devil',sci:'Sarcophilus harrisii',group:'Marsupials',family:'Dasyuridae',
iucn:'Endangered',epbc:'Endangered',
tagline:'Bone-crushing scavenger now living alongside a contagious cancer spread by its own bites.',
summary:'The largest living carnivorous marsupial, now confined to Tasmania. Its jaws, gut and behaviour make it a superb scavenger, but the same biting behaviour spreads devil facial tumour disease, a transmissible cancer that has driven a steep decline.',
stats:[['Adult mass','~6–12 kg'],['Litter born','up to ~20–30'],['Teats','4'],['Decline since 1996','~82% in local populations']],
range:[[[143.5,-39.5],[149,-39.5],[149,-44],[143.5,-44]]],
points:[[148.1,-42.6,'Maria Island insurance population']],
sections:[
{h:'Feeding apparatus and diet',figs:['skull'],html:`
<p>Devils are opportunistic carnivores and scavengers, eating wallabies, possums, wombats, birds, insects and carrion. They consume almost everything in a carcass, including bone, fur and skin. A devil can eat a large meal, said to be up to around 40% of its body mass, in a short time.</p>
<p>The skull is short and broad, with a high sagittal crest and wide zygomatic arches that provide large attachment areas for the <span class="key">temporalis</span> and <span class="key">masseter</span> muscles. Relative to body mass, the devil has the strongest bite of any living mammal measured, as shown by its <span class="key">bite force quotient</span> (BFQ) in the analysis of Wroe et al. (2005). The cheek teeth are robust and blunt-cusped for cracking bone, and the canines are large.</p>
<p>Fat is stored in the tail, and a thick tail is a useful field indicator of good body condition.</p>`},
{h:'Behaviour and social life',html:`
<p>Devils are nocturnal and solitary, but home ranges overlap widely and several devils often feed together at a carcass. Feeding is accompanied by a ritualised repertoire of growls, screeches, sneezes and postures, including a wide-mouthed "yawn" that signals threat rather than tiredness. These displays help settle disputes without serious fighting, but bites to the face and rump are still common, especially in the mating season.</p>
<p>Devils can travel long distances in a night (often several kilometres) with an energy-efficient loping gait. They are good at detecting carrion by smell.</p>`},
{h:'Reproduction',html:`
<p>Mating occurs mainly in late summer to autumn (February–March). After about 21 days of gestation, the female gives birth to up to 20–30 tiny young, but her backward-opening pouch has only four teats, so at most four survive. This <span class="key">over-production of neonates</span> means the first to attach survive. Young stay in the pouch about four months, then in a den, and are weaned at around 9–10 months. Females usually breed first at two years old.</p>
<p>Disease has changed this life history: in diseased areas, many devils now breed at one year old, because few survive long enough to breed repeatedly.</p>`},
{h:'Devil facial tumour disease (DFTD)',figs:['dftd'],html:`
<p><span class="key">DFTD</span> is a <span class="key">transmissible cancer</span>. The tumour cells themselves are the infectious agent, transferred as an <span class="key">allograft</span> when devils bite each other's faces. The cancer originated in Schwann cells (cells that support peripheral nerves). Tumours appear around the mouth and face, ulcerate, spread to other organs and usually kill within 6–12 months, often by starvation when tumours prevent feeding.</p>
<p>DFTD was first recorded in north-eastern Tasmania in 1996 and spread across most of the island. A second, independent transmissible cancer, <b>DFT2</b>, was identified in 2014 in the D'Entrecasteaux Channel region of the south-east.</p>
<p><b>Why does the immune system not reject the graft?</b> Normally, foreign cells carrying different MHC molecules would be rejected. DFT1 cells down-regulate surface expression of MHC class I molecules through epigenetic changes (Siddle et al. 2013), so the host's T cells do not recognise them. Low genetic diversity in devils, especially at MHC loci, may also reduce recognition.</p>
<p>Local devil populations fell by about 82% after the disease arrived, from an estimated 53,000 in 1996 to about 17,000 (Cunningham et al. 2021). The disease has not caused extinction, and some populations show signs of persisting with the disease at lower densities.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Ecological role and conservation',html:`
<p>As the top surviving native mammalian predator in Tasmania, the devil plays a key role. Where devils have declined, feral cats are more active, and carcasses persist longer, with knock-on effects on smaller mammals and scavenging insects. Devils may also suppress the establishment of red foxes in Tasmania.</p>
<p>Management responses include a disease-free <b>insurance population</b> on Maria Island and in captivity, translocations to boost genetic diversity in wild populations, vaccine research, and road-kill mitigation. The species is listed as Endangered by the IUCN and under the EPBC Act.</p>`}
],
adaptations:[
{type:'Structural',title:'Bone-crushing jaws',text:'Large temporalis and masseter attachments and robust teeth give the highest bite force quotient of any living mammal measured.'},
{type:'Structural',title:'Tail fat store',text:'Energy reserves in the tail buffer irregular scavenging success.'},
{type:'Physiological',title:'Rapid gorging',text:'A capacious gut lets a devil eat a large fraction of its mass in one feed when carrion is available.'},
{type:'Behavioural',title:'Ritualised feeding displays',text:'Vocal and postural displays settle competition at carcasses without escalating fights.'},
{type:'Behavioural',title:'Long nightly foraging',text:'A loping gait covers many kilometres searching for carrion.'},
{type:'Physiological',title:'Earlier breeding under disease',text:'Females in diseased areas now often breed at one year old, a life-history shift in response to high adult mortality.'}
],
diagrams:[
{id:'skull',title:'Devil skull and jaw muscles',cap:'A short, broad skull with a high sagittal crest and wide zygomatic arches gives large areas for jaw-closing muscles. Short jaws increase the mechanical advantage at the cheek teeth, where bone is cracked.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Tasmanian devil skull diagram">
<path class="lnf" d="M70,170 C70,120 120,90 200,80 C280,60 380,70 450,110 C500,140 520,170 510,190 L420,210 L250,215 C170,215 100,205 70,170Z"/>
<path class="ac" d="M200,80 C280,40 380,55 450,110" stroke-width="2.6"/><text x="270" y="40" class="a">Sagittal crest</text>
<path class="ocf" d="M300,90 C360,80 420,110 430,150 C400,160 340,150 300,140Z" opacity=".9"/><text x="440" y="100" class="o">Temporalis</text>
<path class="lnf" d="M90,200 C150,230 300,240 430,215 L440,240 C310,270 150,260 95,225Z"/>
<path class="ocf" d="M330,175 C370,175 400,200 400,230 C370,240 330,235 320,210Z"/><text x="410" y="260" class="o">Masseter</text>
<path class="ln" d="M110,172 l10,24 l10,-24 M140,175 l8,18 l8,-18 M175,180 l10,14 l10,-14 l10,14 l10,-14"/>
<text x="60" y="270" class="s">Large canines; robust, blunt cheek teeth</text>
<circle cx="440" cy="215" r="6" fill="var(--oc)"/><text x="470" y="215" class="s">Jaw joint</text>
<text x="20" y="40" class="h">Short snout</text><text x="20" y="58" class="s">higher mechanical advantage</text>
</svg>`},
{id:'dftd',title:'How DFTD is transmitted',cap:'Living tumour cells are passed from the face of one devil into a bite wound on another. Because DFT1 cells down-regulate MHC class I, host T cells do not recognise them as foreign, and the allograft grows.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="DFTD transmission diagram"><defs><marker id="da" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<circle class="lnf" cx="110" cy="110" r="70"/><text x="70" y="205" class="h">Infected devil</text>
${[[90,130],[110,145],[130,128],[100,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="rgba(255,107,122,.5)" stroke="#ff6b7a"/>`).join('')}
<text x="60" y="80" class="s">Facial tumours</text>
<path class="oc" d="M190,120 C250,80 330,80 390,120" marker-end="url(#da)" stroke-width="2.4"/><text x="230" y="70" class="o">Biting during feeding and mating</text>
<circle class="lnf" cx="470" cy="130" r="70"/><text x="430" y="225" class="h">New host</text>
<circle cx="440" cy="140" r="9" fill="rgba(255,107,122,.5)" stroke="#ff6b7a"/>
<g transform="translate(230,150)"><rect width="150" height="90" rx="12" fill="rgba(5,13,16,.8)" stroke="var(--line)"/>
<circle cx="35" cy="45" r="16" fill="rgba(255,107,122,.35)" stroke="#ff6b7a"/><text x="22" y="49" class="s">DFT1</text>
<text x="62" y="30" class="s">MHC I</text><text x="62" y="46" class="a">down-</text><text x="62" y="62" class="a">regulated</text><text x="62" y="80" class="s">T cells blind</text></g>
</svg>`}
],
terms:[
['Bite force quotient (BFQ)','Bite force adjusted for body mass, allowing comparison between species of different size.'],
['Transmissible cancer','A cancer whose cells themselves pass between individuals and act as an infectious agent.'],
['Allograft','Tissue transferred between genetically different individuals of the same species.'],
['MHC class I','Major histocompatibility complex molecules on nucleated cells that present peptides to cytotoxic T cells.'],
['Schwann cell','Glial cell of the peripheral nervous system that forms myelin; the cell of origin of DFT1.'],
['Insurance population','A disease-free population kept in captivity or isolation as a safeguard against extinction.']
],
quiz:[
{q:'What is the infectious agent in devil facial tumour disease?',o:['A virus','A bacterium','The cancer cells themselves','A prion'],a:2,e:'DFTD is a clonal transmissible cancer; tumour cells pass between devils during biting.'},
{q:'How do DFT1 cells avoid immune rejection?',o:['They hide inside red blood cells','They down-regulate MHC class I on their surface','They produce antibiotics','They mimic bacteria'],a:1,e:'Loss of surface MHC I prevents recognition by host cytotoxic T cells (Siddle et al. 2013).'},
{q:'Why do usually no more than four devil young survive from a litter?',o:['The mother kills extras','There are only four teats in the pouch','Young are born in separate months','Males eat them'],a:1,e:'Many more neonates are born than can attach; only those that secure a teat survive.'},
{q:'Which skull feature contributes most to the devil\'s strong bite?',o:['Long, narrow snout','Large areas for jaw-closing muscles and a short snout','Lack of canines','A hinged upper jaw'],a:1,e:'A high sagittal crest, broad zygomatic arches and short jaws increase muscle size and mechanical advantage.'},
{q:'What life-history change has been seen in diseased devil populations?',o:['Later first breeding','Earlier first breeding, often at one year old','Larger litters','No breeding'],a:1,e:'High adult mortality favours females breeding younger.'}
],
refs:[
'Jones, M.E., Dickman, C.R. &amp; Archer, M. (eds) (2003). <i>Predators with Pouches: The Biology of Carnivorous Marsupials</i>. CSIRO Publishing.',
'Owen, D. &amp; Pemberton, D. (2005). <i>Tasmanian Devil: A Unique and Threatened Animal</i>. Allen &amp; Unwin.',
'Wroe, S., McHenry, C. &amp; Thomason, J. (2005). Bite club: comparative bite force in big biting mammals. <i>Proceedings of the Royal Society B</i> 272: 619–625.',
'Pearse, A.-M. &amp; Swift, K. (2006). Allograft theory: transmission of devil facial-tumour disease. <i>Nature</i> 439: 549.',
'Siddle, H.V. et al. (2013). Reversible epigenetic down-regulation of MHC molecules by devil facial tumour disease illustrates immune escape by a contagious cancer. <i>PNAS</i> 110: 5103–5108.',
'Cunningham, C.X. et al. (2021). Quantifying 25 years of disease-caused declines in Tasmanian devil populations. <i>Ecology Letters</i> 24: 958–969.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Sarcophilus%20harrisii">Atlas of Living Australia</a>.'
]
});
