SPECIES.push({
id:'koala',name:'Koala',sci:'Phascolarctos cinereus',group:'Marsupials',family:'Phascolarctidae',
iucn:'Vulnerable',epbc:'Endangered (Qld, NSW, ACT)',
tagline:'Living on toxic, low-energy eucalypt leaves through detoxification, hindgut fermentation and a slow-lane metabolism.',
summary:'An arboreal folivore that feeds almost entirely on <i>Eucalyptus</i> foliage, one of the most chemically defended and nutritionally poor diets of any mammal. Nearly every aspect of koala biology, from liver enzymes to sleep, is shaped by that diet.',
stats:[['Adult mass','~4–15 kg (larger in south)'],['Daily leaf intake','~200–500 g'],['Caecum length','~2 m'],['Resting/sleeping','18–22 h per day']],
range:[[[145,-16.5],[147,-19],[150,-22],[153.6,-26],[153.6,-28.5],[152.5,-32],[150.5,-35],[150,-37.5],[146,-39],[142,-38.5],[140,-38],[139.8,-36],[141.5,-34.5],[145,-33],[146,-29],[144.5,-25],[143.5,-20]]],
sections:[
{h:'The problem of eating eucalypts',html:`
<p>Eucalypt leaves are low in available nitrogen and high in fibre, lignin and <span class="key">plant secondary metabolites (PSMs)</span>. The most important PSMs for koalas are <span class="key">formylated phloroglucinol compounds (FPCs)</span>, which strongly deter feeding, along with essential-oil terpenes and tannins. Tannins bind protein and reduce digestibility. Foliar nitrogen and FPC concentrations vary several-fold between neighbouring trees of the same species, so the landscape is a mosaic of edible and inedible trees (Moore &amp; Foley 2005).</p>
<p>Koalas respond by being highly selective. Of the hundreds of eucalypt species, each population relies on a handful of locally preferred "food tree" species, and within those species individuals choose particular trees and leaves. Their smell is acute, and they sniff leaves before eating them.</p>`},
{h:'Detoxification',html:`
<p>PSMs absorbed from the gut are metabolised in the liver. Phase I oxidation by <span class="key">cytochrome P450</span> enzymes is followed by Phase II conjugation (for example glucuronidation), making the compounds more water-soluble so they can be excreted in urine. The koala genome (Johnson et al. 2018) revealed an expanded <b>CYP2C</b> gene family, highly expressed in the liver, consistent with this detoxification load.</p>
<p>Detoxification is costly in energy and in the loss of glucose and amino acids through conjugation, and it produces an acid load. This is one reason why intake is capped. Koalas also appear to regulate meal size and spacing to keep the absorbed PSM dose below a tolerable ceiling.</p>`},
{h:'Hindgut fermentation and digestion',figs:['gut'],html:`
<p>Koalas are <span class="key">hindgut fermenters</span>. Leaves are finely ground by the cheek teeth, whose sharp crests act like shears, which exposes cell contents. The <b>caecum</b> is about 2 m long, the largest relative to body size of any mammal, and with the proximal colon forms the fermentation chamber.</p>
<p>A <span class="key">colonic separation mechanism</span> in the proximal colon sorts digesta. Retrograde peristalsis returns solutes and fine particles (which are digestible and carry bacteria) to the caecum, while coarse, poorly digestible fibre moves on and is excreted as dry, fibrous pellets (Cork &amp; Warner 1983). The result: long retention of the most digestible fraction, rapid clearance of indigestible bulk, and lower gut fill than would be needed to ferment everything.</p>
<p>Even so, overall digestibility of cell-wall material is modest, and energy extraction is low. Koalas meet their water needs mostly from leaf moisture, although they do drink, particularly in hot weather.</p>`},
{h:'Energy economy',html:`
<p>Koalas have a <span class="key">basal metabolic rate</span> substantially below that predicted for a marsupial of their size, and a low field metabolic rate. Long periods of rest and sleep (often 18–22 hours a day) reduce energy expenditure. Their brain is relatively small for a mammal of their size, which may reduce the costs of one of the most energy-hungry tissues.</p>
<p>Thick, dense fur, especially on the back and rump, insulates and sheds rain. The low-energy lifestyle limits how far they can travel and how much energy is available for reproduction.</p>`},
{h:'Thermoregulation: hugging trees',figs:['hug'],html:`
<p>In hot weather koalas move low into trees with cooler trunks and press their bellies against them. Thermal imaging showed that trunks of some trees (for example <i>Acacia</i> and large eucalypts) can be several degrees cooler than air temperature, and that koalas transfer heat by conduction to the trunk, reducing the water they would otherwise need for evaporative cooling (Briscoe et al. 2014). The ventral fur is thinner, which improves this conductive exchange. Panting and licking the forearms are used at higher heat loads.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Hands, feet and arboreal life',html:`
<p>The forepaws are <span class="key">schizodactylous</span>: digits I and II oppose digits III–V, giving a strong double-thumb grip on branches. The hindfoot has an opposable, clawless first digit, and fused second and third digits (syndactyly) used for grooming. Long curved claws and rough friction pads allow climbing of smooth-barked trunks. Koalas have dermal ridges (fingerprints) on their digits.</p>`},
{h:'Communication and social life',html:`
<p>Koalas are largely solitary, with overlapping home ranges. Males have a sternal scent gland and mark trees. In the breeding season males produce a <b>bellow</b> with a far lower pitch than expected for their size. Charlton et al. (2013) found that this comes from specialised <span class="key">velar vocal folds</span> outside the larynx, at the junction of the oral and nasal cavities, which are much longer and heavier than the laryngeal folds.</p>`},
{h:'Reproduction',html:`
<p>Gestation is about 35 days, and a single young is born. The pouch opens downwards and toward the rear, and has a sphincter muscle at its opening. The young stays in the pouch for about six months. During weaning, the mother produces <span class="key">pap</span>, a soft caecal product that the young eats directly from her cloaca. Pap inoculates the young's gut with fermenting microbes and serves as a transitional food before it eats leaves.</p>`},
{h:'Conservation',html:`
<p>Under the EPBC Act, koala populations of Queensland, New South Wales and the ACT were uplisted from Vulnerable to <b>Endangered</b> in February 2022, after drought and the 2019–20 bushfires. Victorian and South Australian populations are not listed nationally. Threats include:</p>
<ul><li>habitat clearing and fragmentation, especially on fertile coastal lowlands;</li>
<li>disease: <i>Chlamydia pecorum</i> causes conjunctivitis, urinary-tract disease and infertility; <span class="key">koala retrovirus (KoRV)</span> is associated with immune suppression and cancers, and is currently becoming integrated into the germline of northern populations;</li>
<li>dog attacks and vehicle strike in peri-urban areas;</li>
<li>heatwaves and drought, which reduce leaf moisture and push animals to the ground in search of water.</li></ul>
<p>Some southern populations (for example on Kangaroo Island and in parts of Victoria) are descended from a few translocated animals, have low genetic diversity, and can overbrowse their food trees.</p>`}
],
adaptations:[
{type:'Physiological',title:'Expanded liver P450 system',text:'An enlarged CYP2C family supports oxidation of eucalypt terpenes and phenolics before conjugation and excretion.'},
{type:'Structural',title:'Giant caecum',text:'A ~2 m caecum and proximal colon form a hindgut fermentation chamber.'},
{type:'Physiological',title:'Colonic separation mechanism',text:'Retrograde flow selectively retains fine, digestible particles and solutes while coarse fibre is excreted.'},
{type:'Physiological',title:'Low metabolic rate',text:'BMR well below marsupial predictions matches the low energy yield of the diet.'},
{type:'Behavioural',title:'Selective feeding',text:'Sniffing and rejecting leaves high in FPCs and low in nitrogen keeps the PSM dose tolerable.'},
{type:'Behavioural',title:'Tree hugging',text:'Conductive heat loss to cool trunks saves water that would be spent on evaporative cooling.'},
{type:'Structural',title:'Schizodactylous hands',text:'Two opposable digits on each forepaw give a secure grip in the canopy.'},
{type:'Structural',title:'Velar vocal folds',text:'A second pair of vocal folds outside the larynx produces very low-pitched bellows.'}
],
diagrams:[
{id:'gut',title:'Koala hindgut and colonic separation',cap:'Leaf particles enter the caecum and proximal colon. Fine particles and solutes are returned to the caecum by retrograde movements for long fermentation; coarse fibre passes on and leaves as dry pellets. After Cork &amp; Warner (1983).',
svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Koala hindgut diagram"><defs><marker id="ka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker><marker id="kb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,60 C80,60 110,70 150,90" stroke-width="10" stroke-linecap="round" opacity=".5"/><text x="20" y="45" class="s">Small intestine</text>
<path class="acf" d="M150,80 C200,60 260,60 300,80 C330,95 330,120 300,130 C260,140 230,150 220,190 C210,240 240,280 200,295 C160,305 140,270 150,230 C160,180 130,130 150,80Z"/>
<text x="232" y="236" class="a">Caecum (~2 m)</text><text x="232" y="252" class="s">main fermentation</text>
<path class="lnf" d="M300,95 C360,85 400,100 450,95 C500,90 540,110 545,150 C548,190 520,220 480,225 C440,230 420,210 380,215" stroke-width="1.6"/>
<text x="400" y="80" class="h">Proximal colon</text>
<path class="oc" d="M360,110 C420,100 480,110 520,150 C530,190 500,210 470,210" marker-end="url(#ka)"/>
<text x="595" y="252" class="o" text-anchor="end">Coarse fibre moves on</text><text x="595" y="270" class="s" text-anchor="end">dry faecal pellets</text>
<path class="ac" d="M430,150 C380,150 330,140 280,110" marker-end="url(#kb)"/>
<text x="330" y="175" class="a">Retrograde return of fine</text><text x="330" y="191" class="a">particles, solutes, microbes</text>
${[0,1,2,3,4,5].map(i=>`<circle cx="${180+i*14}" cy="${110+(i%2)*10}" r="2.5" fill="var(--ac)"/>`).join('')}
${[0,1,2].map(i=>`<rect x="${440+i*18}" y="${120+i*8}" width="10" height="4" fill="var(--oc)" transform="rotate(30 ${445+i*18} ${122+i*8})"/>`).join('')}
</svg>`},
{id:'hug',title:'Heat flow when a koala hugs a cool trunk',cap:'On hot days a tree trunk can be cooler than air. Heat moves by conduction from the koala\'s thinly furred belly into the trunk, reducing the need for evaporative cooling. After Briscoe et al. (2014).',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Koala tree-hugging thermal diagram"><defs><linearGradient id="kt" x1="0" x2="1"><stop offset="0" stop-color="#7fb8ff" stop-opacity=".55"/><stop offset="1" stop-color="#7fb8ff" stop-opacity=".2"/></linearGradient><marker id="kc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<rect x="230" y="10" width="70" height="280" rx="18" fill="url(#kt)" stroke="var(--ac2)"/>
<text x="222" y="262" class="b" text-anchor="end">Trunk:</text><text x="222" y="280" class="b" text-anchor="end">cooler than air</text>
<path class="ocf" d="M300,90 C360,70 420,90 430,140 C440,190 410,240 350,245 C320,247 300,230 300,210Z"/>
<circle class="ocf" cx="330" cy="70" r="28"/><text x="440" y="120" class="o">Koala (core ~36 °C)</text>
<path class="oc" d="M360,140 L305,140" marker-end="url(#kc)"/><path class="oc" d="M360,175 L305,175" marker-end="url(#kc)"/><path class="oc" d="M360,210 L305,210" marker-end="url(#kc)"/>
<text x="440" y="180" class="h">Conduction</text><text x="440" y="196" class="s">thin ventral fur</text>
<text x="30" y="60" class="s">Hot air</text><text x="30" y="76" class="o">e.g. 39 °C</text>
<text x="440" y="250" class="s">Saves water otherwise used</text><text x="440" y="266" class="s">for panting and licking</text>
</svg>`}
],
terms:[
['Plant secondary metabolite (PSM)','A compound not required for basic plant metabolism that deters herbivores, such as terpenes, tannins and FPCs.'],
['Formylated phloroglucinol compound (FPC)','A class of eucalypt PSM that strongly limits koala and possum feeding.'],
['Cytochrome P450','A superfamily of haem enzymes that oxidise foreign compounds in Phase I detoxification.'],
['Hindgut fermentation','Microbial fermentation in the caecum and/or colon, after enzymatic digestion in the small intestine.'],
['Colonic separation mechanism','A process in the proximal colon that returns fine particles and fluid to the caecum while passing coarse fibre.'],
['Schizodactyly','Division of the digits into two opposing groups to form a grasping hand.'],
['Pap','A caecal product fed by a koala mother to her weaning young, which inoculates its gut with microbes.'],
['Koala retrovirus (KoRV)','A gammaretrovirus currently invading the koala germline, associated with immune suppression and neoplasia.']
],
quiz:[
{q:'Which eucalypt compounds most strongly limit how much a koala will eat?',o:['Cellulose','Formylated phloroglucinol compounds (FPCs)','Sucrose','Chlorophyll'],a:1,e:'FPCs act as potent feeding deterrents and their concentration varies greatly between individual trees.'},
{q:'What does the koala colonic separation mechanism achieve?',o:['It absorbs eucalyptus oil','It retains fine particles and solutes in the caecum while coarse fibre is excreted','It returns large particles for re-chewing','It digests lignin'],a:1,e:'Retrograde flow sends digestible fine particles back to the caecum; coarse fibre moves on.'},
{q:'Why does tree hugging help koalas in hot weather?',o:['It hides them from predators','It increases evaporative cooling','It lets heat leave the body by conduction into a cooler trunk, saving water','It raises their metabolic rate'],a:2,e:'Trunks can be cooler than air, so conductive heat loss reduces the need for water-costly evaporative cooling.'},
{q:'What is pap?',o:['Male scent marking','A caecal product eaten by the weaning young that seeds its gut microbes','A type of eucalypt leaf','Pouch secretion'],a:1,e:'Pap provides microbes and transitional nutrition.'},
{q:'In 2022, the EPBC Act status of koalas in Qld, NSW and the ACT changed to:',o:['Least Concern','Vulnerable','Endangered','Critically Endangered'],a:2,e:'They were uplisted to Endangered after drought and the 2019–20 fires compounded long-term declines.'}
],
refs:[
'Martin, R. &amp; Handasyde, K. (1999). <i>The Koala: Natural History, Conservation and Management</i>, 2nd edn. UNSW Press.',
'Moore, B.D. &amp; Foley, W.J. (2005). Tree use by koalas in a chemically complex landscape. <i>Nature</i> 435: 488–490.',
'Cork, S.J. &amp; Warner, A.C.I. (1983). The passage of digesta markers through the gut of a folivorous marsupial, the koala. <i>Journal of Comparative Physiology B</i> 152: 43–51.',
'Johnson, R.N. et al. (2018). Adaptation and conservation insights from the koala genome. <i>Nature Genetics</i> 50: 1102–1111.',
'Briscoe, N.J. et al. (2014). Tree-hugging koalas demonstrate a novel thermoregulatory mechanism for arboreal mammals. <i>Biology Letters</i> 10: 20140235.',
'Charlton, B.D., Frey, R. et al. (2013). Koalas use a novel vocal organ to produce unusually low-pitched mating calls. <i>Current Biology</i> 23: R1035–R1036.',
'Hume, I.D. (1999). <i>Marsupial Nutrition</i>. Cambridge University Press.',
'Department of Climate Change, Energy, the Environment and Water (2022). Conservation Advice for <i>Phascolarctos cinereus</i> (combined populations of Qld, NSW and the ACT).'
]
});
