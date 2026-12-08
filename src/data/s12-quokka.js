SPECIES.push({
id:'quokka',name:'Quokka',sci:'Setonix brachyurus',group:'Marsupials',family:'Macropodidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A small wallaby that gets through Rottnest summers by recycling nitrogen and rationing water.',
summary:'A small macropod of south-west Western Australia, best known from Rottnest Island. Decades of field physiology on Rottnest have made the quokka a classic study of how a herbivore copes with seasonal shortages of water and protein.',
stats:[['Adult mass','~2.5–5 kg'],['Gestation','~27 days'],['Pouch life','~6 months'],['Young per year','usually 1']],
range:[[[115.5,-31.6],[116.4,-31.6],[117.2,-33.4],[118.6,-34.5],[118.4,-35.1],[116.6,-35.2],[115.1,-34.4],[115.3,-33.2]]],
points:[[115.5,-32.0,'Rottnest Island'],[118.45,-34.92,'Bald Island']],
sections:[
{h:'Habitat and distribution',html:`
<p>Quokkas live on Rottnest and Bald Islands, and in scattered mainland populations in the south-west, where they depend on dense, swampy vegetation and thickets near streams and wetlands that provide cover from predators. Rottnest Island has the largest population, living in open scrub and heath with no foxes or cats.</p>`},
{h:'The Rottnest summer: water and nitrogen stress',figs:['n'],html:`
<p>Rottnest has a Mediterranean climate: wet winters and hot, dry summers. Through summer and autumn, the vegetation dries out and its protein (nitrogen) content falls. Fresh water is limited to a few soaks and seeps. Field studies from the 1950s onwards found that by late summer many quokkas lose body condition, become <b>anaemic</b> and show signs of nitrogen deficiency, and that mortality rises (Main and colleagues; reviewed in Hume 1999).</p>
<p>Quokkas use several strategies:</p>
<ul><li><b>Urea recycling.</b> Urea, the waste product of protein breakdown, is normally excreted by the kidneys. In quokkas on low-nitrogen diets, a larger share of urea is returned to the forestomach (via saliva and diffusion across the gut wall), where bacteria break it down to ammonia and use it to make microbial protein, which the quokka then digests. This <span class="key">urea recycling</span> saves nitrogen that would otherwise be lost in urine.</li>
<li><b>Reduced urinary nitrogen loss.</b> The kidneys conserve nitrogen when intake is low.</li>
<li><b>Water economy.</b> Quokkas produce concentrated urine and dry faeces, shelter in shade by day, and are active mainly at night. Animals with access to fresh or slightly brackish seeps cope better.</li>
<li><b>Diet selection.</b> They browse a range of shrubs and grasses, choosing the most nutritious parts available.</li></ul>`},
{h:'Digestion',html:`
<p>As macropods, quokkas are foregut fermenters with a sacciform and tubiform forestomach (see the red kangaroo lesson). The forestomach microbes are central to their nitrogen economy because they can turn non-protein nitrogen, such as recycled urea, into protein.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction',html:`
<p>Quokkas have <span class="key">embryonic diapause</span>. On Rottnest, breeding is seasonal: births occur mainly in late summer and autumn, and a post-partum mating produces a blastocyst held in diapause while the pouch young suckles. If the pouch young is lost, the blastocyst resumes development and is born about a month later. Mainland populations may breed over a longer season. When chased by a predator, a female may drop her pouch young, which can distract the predator; this behaviour is reported in several macropods.</p>`},
{h:'Conservation',html:`
<p>The quokka is listed as <b>Vulnerable</b>. Mainland populations have declined because of fox and cat predation, habitat clearing and drainage of swamps, and fires that remove dense cover. Large fires in the northern jarrah forest and along the south coast have reduced several subpopulations. On Rottnest, the population is secure from introduced predators but limited by summer conditions; feeding by tourists is banned because human food can make quokkas ill.</p>`}
],
adaptations:[
{type:'Physiological',title:'Urea recycling',text:'Urea returned to the forestomach is converted by microbes into protein the quokka can digest.'},
{type:'Physiological',title:'Nitrogen-conserving kidneys',text:'Reduced urinary nitrogen loss when dietary protein is low.'},
{type:'Physiological',title:'Water economy',text:'Concentrated urine and dry faeces reduce water loss during dry summers.'},
{type:'Physiological',title:'Embryonic diapause',text:'A dormant blastocyst allows rapid replacement of a lost pouch young.'},
{type:'Behavioural',title:'Nocturnal and shade-seeking',text:'Resting in dense cover by day reduces heat load and water needs.'},
{type:'Behavioural',title:'Dependence on dense cover',text:'Thickets and swamp vegetation provide shelter from predators on the mainland.'}
],
diagrams:[
{id:'n',title:'Urea recycling in a foregut fermenter',cap:'Protein breakdown in the body produces urea in the liver. Instead of excreting all of it in urine, quokkas on low-nitrogen diets return more urea to the forestomach. Microbes convert it to ammonia and then to microbial protein, which is digested further down the gut.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Urea recycling diagram"><defs><marker id="qka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker><marker id="qkb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker></defs>
<rect x="30" y="40" width="150" height="70" rx="14" class="ocf"/><text x="70" y="72" class="h">Liver</text><text x="50" y="92" class="s">amino acids → urea</text>
<rect x="420" y="40" width="150" height="70" rx="14" class="lnf"/><text x="460" y="72" class="h">Kidney</text><text x="438" y="92" class="s">urea lost in urine</text>
<path class="oc" d="M180,75 L415,75" marker-end="url(#qkb)"/><text x="245" y="64" class="o">Blood urea</text>
<rect x="160" y="190" width="280" height="80" rx="30" class="acf"/><text x="230" y="222" class="h">Forestomach</text><text x="180" y="244" class="s">urea → NH₃ → microbial protein</text>
<path class="ac" d="M290,80 L290,185" marker-end="url(#qka)" stroke-width="2.6"/><text x="300" y="140" class="a">Recycled via saliva</text><text x="300" y="158" class="a">and gut wall</text>
<path class="ac" d="M440,230 L560,230" marker-end="url(#qka)"/><text x="450" y="218" class="s">Digested</text><text x="450" y="254" class="s">downstream</text>
<text x="30" y="150" class="s">Low-protein diet:</text><text x="30" y="168" class="a">more urea recycled,</text><text x="30" y="186" class="o">less excreted</text>
</svg>`}
],
terms:[
['Urea recycling','Return of urea from the blood to the gut, where microbes use its nitrogen to make protein.'],
['Nitrogen balance','The difference between nitrogen intake and nitrogen loss; negative balance means protein is being lost from the body.'],
['Microbial protein','Protein synthesised by gut microbes, which the host digests as a source of amino acids.'],
['Mediterranean climate','A climate with cool, wet winters and hot, dry summers, as in south-west Western Australia.']
],
quiz:[
{q:'What is the main benefit of urea recycling for quokkas?',o:['It cools the body','It conserves nitrogen when dietary protein is low','It removes salt','It produces methane'],a:1,e:'Recycled urea nitrogen becomes microbial protein that the quokka digests.'},
{q:'When are Rottnest quokkas most stressed nutritionally?',o:['Mid-winter','Late summer and autumn','Spring','No seasonal pattern'],a:1,e:'By late summer vegetation is dry and low in nitrogen, and fresh water is scarce.'},
{q:'Where does microbial conversion of recycled urea occur in the quokka?',o:['Caecum only','Forestomach','Liver','Kidney'],a:1,e:'Forestomach microbes convert urea to ammonia and then protein.'}
],
refs:[
'Hume, I.D. (1999). <i>Marsupial Nutrition</i>. Cambridge University Press. (Chapter on macropod nitrogen metabolism, including Rottnest quokka studies.)',
'Tyndale-Biscoe, H. (2005). <i>Life of Marsupials</i>. CSIRO Publishing.',
'Dawson, T.J. (2012). <i>Kangaroos</i>, 2nd edn. CSIRO Publishing.',
'de Tores, P.J. (2008). Quokka. In: Van Dyck, S. &amp; Strahan, R. (eds) <i>The Mammals of Australia</i>, 3rd edn. New Holland.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Setonix%20brachyurus">Atlas of Living Australia</a>.'
]
});
