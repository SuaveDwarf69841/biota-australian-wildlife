SPECIES.push({
id:'eucalypts',name:'Eucalypts',sci:'Eucalyptus, Corymbia and Angophora',group:'Plants',family:'Myrtaceae',
iucn:'Many species assessed',epbc:'Some species listed',
tagline:'The trees that define the continent: hanging leaves, oil glands, and buds hidden from fire.',
summary:'Eucalypts dominate most Australian forests and woodlands, from wet tall forests to desert mallee. Their leaves, bark, buds and roots show how plants cope with nutrient-poor soils, intense sunlight, drought and fire, and they shape the lives of koalas, possums, insects and birds.',
stats:[['Species','~900 (3 genera)'],['Tallest (mountain ash)','~100 m'],['Leaf oil glands','visible as translucent dots'],['Typical fire response','resprouting']],
range:[[[112,-10],[155,-10],[155,-45],[112,-45]]],
sections:[
{h:'Leaves for a harsh light and water climate',figs:['leaf'],html:`
<p>Adult eucalypt leaves are typically <span class="key">sclerophyllous</span>: thick, tough and long-lived, with a thick cuticle and abundant fibres. Such leaves are cheap to maintain per year of life and are typical of plants on low-nutrient soils, because a long leaf life means nutrients are used for longer.</p>
<p>Most adult leaves <b>hang vertically</b> on twisted petioles and are <span class="key">isobilateral</span>: both sides have palisade tissue and stomata. Hanging vertically, the leaf blade intercepts low-angle morning and evening light but receives much less of the intense midday sun, reducing heat load and water loss when evaporative demand is highest. It also lets more light through the canopy, which explains the open, dappled shade of eucalypt forests.</p>
<p>Many eucalypts show <span class="key">heteroblasty</span>: juvenile leaves are often opposite, horizontal, broad and dorsiventral (palisade on the upper side only), while adult leaves are alternate, pendulous and isobilateral.</p>`},
{h:'Oil glands and defence',html:`
<p>Eucalypt leaves are dotted with <span class="key">secretory cavities</span> (oil glands), visible as translucent dots against the light. They contain essential oils dominated by terpenes such as 1,8-cineole and α-pinene. These, together with phenolics, tannins and formylated phloroglucinol compounds, deter many herbivores (see the koala lesson). The oils are volatile and flammable, which contributes to the intensity of eucalypt forest fires. The blue haze of the Blue Mountains is partly attributed to volatile terpenes released from eucalypt forests.</p>`},
{h:'Surviving fire: lignotubers and epicormic buds',figs:['fire'],html:`
<p>Most eucalypts are <span class="key">resprouters</span>. Two structures are key:</p>
<ul><li><b>Lignotubers</b>: swollen woody structures at or just below ground level, full of dormant buds and starch reserves. After fire or other damage kills the stems, new shoots grow from the lignotuber. Mallee eucalypts, with many stems from one large lignotuber, rely on this strategy.</li>
<li><b>Epicormic buds</b>: in eucalypts these lie deep within the bark, in strands of meristematic tissue, protected from heat by thick bark. After a fire scorches the canopy, they sprout along the trunk and branches, quickly restoring leaf area. Burrows (2013) showed that this deeply embedded epicormic bud structure is a distinctive feature of eucalypts.</li></ul>
<p>A few eucalypts, notably mountain ash (<i>E. regnans</i>) and alpine ash (<i>E. delegatensis</i>), are usually killed by intense fire and regenerate from seed released from woody capsules in the canopy after fire (<span class="key">obligate seeders</span>). Too-frequent fires can eliminate such species locally, because young trees are killed before they produce seed.</p>`},
{h:'Bark',html:`
<p>Eucalypt bark varies greatly: smooth bark shed annually in ribbons or plates (gums), fibrous stringybark, hard, deeply furrowed ironbark, and tessellated "box" bark. Thick bark insulates the cambium and epicormic buds from fire heat. Shedding bark removes epiphytes and parasites and exposes photosynthetic green tissue beneath on some smooth-barked species, but hanging ribbons can also carry fire into the canopy.</p>`},
{h:'Flowers and the operculum',html:`
<p>The name <i>Eucalyptus</i> means "well covered", referring to the <span class="key">operculum</span>, a cap formed from fused petals and/or sepals that covers the flower bud and falls off when the flower opens. The showy part of a eucalypt flower is the mass of stamens. Flowers produce copious nectar and pollen and are pollinated by insects, birds (honeyeaters, lorikeets) and mammals (flying-foxes, possums). The woody fruit is a capsule ("gumnut").</p>`},
{h:'Roots and nutrients',html:`
<p>Eucalypts form partnerships with <span class="key">mycorrhizal</span> fungi (both ectomycorrhizal and arbuscular), which extend the root system and greatly improve uptake of phosphorus from poor soils. Some species have deep roots that reach groundwater, allowing them to keep transpiring in drought. Leaves withdraw (resorb) a large share of their nitrogen and phosphorus before they are shed.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Ecological importance and conservation',html:`
<p>Eucalypts provide food (leaves, nectar, pollen, sap, seeds) and shelter (especially <b>tree hollows</b>, which take a century or more to form) for a vast number of animals. Many threatened species, from koalas to cockatoos, gliders and owls, depend on old eucalypts. Threats include clearing, altered fire regimes, dieback (from causes such as root-rot pathogens like <i>Phytophthora cinnamomi</i> in WA jarrah forest, and insect outbreaks), and drought. Many eucalypt species with small ranges are listed as threatened.</p>`}
],
adaptations:[
{type:'Structural',title:'Pendulous isobilateral leaves',text:'Vertical leaves avoid peak midday radiation and photosynthesise on both sides.'},
{type:'Structural',title:'Sclerophylly',text:'Tough, long-lived leaves suit nutrient-poor soils.'},
{type:'Structural',title:'Lignotuber',text:'A basal woody organ with buds and reserves that resprouts after fire or damage.'},
{type:'Structural',title:'Deep epicormic buds',text:'Bud strands protected deep in the bark sprout after canopy fire.'},
{type:'Physiological',title:'Terpene-rich oil glands',text:'Volatile oils deter herbivores and insects.'},
{type:'Physiological',title:'Nutrient resorption',text:'Withdrawing N and P from leaves before shedding conserves scarce nutrients.'},
{type:'Physiological',title:'Mycorrhizal partnerships',text:'Fungal partners greatly improve phosphorus uptake.'},
{type:'Structural',title:'Operculum',text:'A cap of fused floral parts protects the developing flower.'}
],
diagrams:[
{id:'leaf',title:'Dorsiventral versus isobilateral leaves',cap:'Cross-sections. Juvenile leaves (left) are often dorsiventral, with palisade on the upper side and stomata mainly below. Adult leaves (right) are isobilateral, with palisade and stomata on both faces, and hang vertically, so neither face takes the full midday sun.',
svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Leaf cross-section comparison">
<g transform="translate(20,40)"><text x="0" y="0" class="h">Juvenile: dorsiventral</text>
<rect x="0" y="20" width="250" height="10" class="ocf"/>${Array.from({length:12},(_,i)=>`<rect x="${4+i*20.5}" y="32" width="14" height="40" rx="6" class="acf"/>`).join('')}
${Array.from({length:14},(_,i)=>`<circle cx="${10+i*17.5}" cy="${90+(i%2)*10}" r="8" class="lnf"/>`).join('')}
<rect x="0" y="112" width="250" height="10" class="ocf"/>${[40,110,180].map(x=>`<path d="M${x},122 q6,8 12,0" class="ln"/>`).join('')}
<text x="0" y="150" class="s">Palisade upper side only</text><text x="0" y="168" class="s">Stomata mostly underneath</text>
<circle cx="230" cy="215" r="18" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/><path d="M230,195 L230,175" class="oc"/><rect x="40" y="190" width="150" height="8" class="lnf"/><text x="40" y="230" class="s">Leaf held horizontally</text></g>
<g transform="translate(320,40)"><text x="0" y="0" class="h">Adult: isobilateral</text>
<rect x="0" y="20" width="250" height="10" class="ocf"/>${Array.from({length:12},(_,i)=>`<rect x="${4+i*20.5}" y="32" width="14" height="30" rx="6" class="acf"/>`).join('')}
${Array.from({length:14},(_,i)=>`<circle cx="${10+i*17.5}" cy="${72}" r="7" class="lnf"/>`).join('')}
${Array.from({length:12},(_,i)=>`<rect x="${4+i*20.5}" y="82" width="14" height="30" rx="6" class="acf"/>`).join('')}
<rect x="0" y="112" width="250" height="10" class="ocf"/>${[40,110,180].map(x=>`<path d="M${x},20 q6,-8 12,0" class="ln"/><path d="M${x},122 q6,8 12,0" class="ln"/>`).join('')}
<text x="0" y="150" class="s">Palisade on both sides</text><text x="0" y="168" class="s">Stomata on both faces</text>
<circle cx="230" cy="215" r="18" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/><path d="M230,195 L230,175" class="oc"/><rect x="100" y="180" width="8" height="70" class="lnf"/><text x="0" y="262" class="s">Leaf hangs vertically: edge-on to midday sun</text></g>
</svg>`},
{id:'fire',title:'Where eucalypts resprout after fire',cap:'Epicormic buds lie deep in the bark and sprout along the trunk and branches after the canopy is scorched. Lignotubers at the base hold buds and reserves for resprouting if the stems are killed. Obligate seeders such as mountain ash instead regenerate from seed.',
svg:`<svg viewBox="0 0 600 320" role="img" aria-label="Eucalypt fire recovery diagram">
<path d="M0,270 L600,270 L600,320 L0,320Z" fill="rgba(255,162,74,.12)"/><line class="ln" x1="0" y1="270" x2="600" y2="270"/>
<path class="lnf" d="M180,270 L190,80 L210,80 L220,270Z"/>
<path class="ln" d="M200,110 L130,50 M200,130 L280,60 M200,95 L200,30" stroke-width="5" opacity=".6"/>
<text x="120" y="24" class="s">Scorched canopy</text>
${[[188,120],[212,150],[188,180],[212,210],[160,70],[250,85]].map(([x,y])=>`<path d="M${x},${y} c${x<200?-14:14},-6 ${x<200?-20:20},-16 ${x<200?-18:18},-26" stroke="var(--ac)" stroke-width="2.2" fill="none"/><circle cx="${x}" cy="${y}" r="3.2" fill="var(--ac)"/>`).join('')}
<text x="250" y="150" class="a">Epicormic shoots from buds</text><text x="250" y="168" class="a">deep in the bark</text>
<g transform="translate(360,170)"><rect width="220" height="80" rx="12" fill="rgba(5,13,16,.75)" stroke="var(--line)"/>
<rect x="16" y="20" width="188" height="16" fill="rgba(255,162,74,.35)" stroke="var(--oc)"/><text x="20" y="32" class="s" style="font-size:10px">Bark (insulates)</text>
<rect x="16" y="36" width="188" height="24" fill="rgba(207,233,228,.12)" stroke="rgba(207,233,228,.4)"/><text x="20" y="53" class="s" style="font-size:10px">Wood</text>
<path d="M160,24 l0,12" stroke="var(--ac)" stroke-width="3"/><circle cx="160" cy="24" r="3" fill="var(--ac)"/><text x="120" y="13" class="a" style="font-size:11px">Bud strand</text></g>
<ellipse class="ocf" cx="200" cy="278" rx="60" ry="18"/><text x="275" y="300" class="o">Lignotuber: buds + reserves</text>
${[150,250].map(x=>`<path d="M${x},270 c0,-18 ${x<200?-10:10},-30 ${x<200?-6:6},-46" stroke="var(--ac)" stroke-width="2.2" fill="none"/>`).join('')}
</svg>`}
],
terms:[
['Sclerophyllous','Having hard, tough, long-lived leaves.'],
['Isobilateral leaf','A leaf with palisade tissue and stomata on both faces, typically held vertically.'],
['Dorsiventral leaf','A leaf with distinct upper (palisade) and lower (spongy, stomatal) sides.'],
['Heteroblasty','A marked change in leaf form between juvenile and adult growth stages.'],
['Lignotuber','A woody swelling at the base of the stem containing dormant buds and stored reserves.'],
['Epicormic bud','A dormant bud beneath the bark that sprouts after damage such as fire.'],
['Obligate seeder','A plant killed by fire that regenerates only from seed.'],
['Operculum','The cap of fused petals and/or sepals covering a eucalypt flower bud.'],
['Mycorrhiza','A mutualistic association between plant roots and fungi that improves nutrient uptake.'],
['Nutrient resorption','Withdrawal of nutrients from senescing leaves before they are shed.']
],
quiz:[
{q:'What advantage do vertically hanging adult eucalypt leaves have?',o:['They catch more midday sun','They intercept less intense midday radiation, reducing heat load and water loss','They shed rain faster','They attract pollinators'],a:1,e:'Hanging edge-on to the midday sun lowers heat load when evaporative demand is highest.'},
{q:'Where are eucalypt epicormic buds located?',o:['On the leaf tips','Deep within the bark, in strands of meristematic tissue','Inside the gumnut','In the roots only'],a:1,e:'Deeply embedded buds are protected from fire heat by bark.'},
{q:'Which eucalypt is typically killed by intense fire and regenerates from seed?',o:['Mallee species','Mountain ash (E. regnans)','Most ironbarks','River red gum'],a:1,e:'Mountain ash is an obligate seeder.'},
{q:'What is the operculum?',o:['A woody fruit','A cap of fused floral parts over the bud','An oil gland','A root nodule'],a:1,e:'It gives the genus its name, meaning "well covered".'},
{q:'How do mycorrhizal fungi help eucalypts?',o:['They fix nitrogen from air','They improve phosphorus uptake from poor soils','They protect against fire','They pollinate flowers'],a:1,e:'Fungal hyphae extend the root system and access phosphorus.'}
],
refs:[
'Williams, J.E. &amp; Woinarski, J.C.Z. (eds) (1997). <i>Eucalypt Ecology: Individuals to Ecosystems</i>. Cambridge University Press.',
'Burrows, G.E. (2013). Buds, bushfires and resprouting in the eucalypts. <i>Australian Journal of Botany</i> 61: 331–349.',
'Nicolle, D. (2006). A classification and census of regenerative strategies in the eucalypts (<i>Angophora</i>, <i>Corymbia</i> and <i>Eucalyptus</i>—Myrtaceae), with special reference to the obligate seeders. <i>Australian Journal of Botany</i> 54: 391–407.',
'Brooker, M.I.H. &amp; Kleinig, D.A. (2006). <i>Field Guide to Eucalypts</i>, Vol. 1, 3rd edn. Bloomings Books.',
'James, S.A. &amp; Bell, D.T. (2000). Leaf orientation, light interception and stomatal conductance of <i>Eucalyptus globulus</i> ssp. <i>globulus</i> leaves. <i>Tree Physiology</i> 20: 815–823.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Eucalyptus">Atlas of Living Australia</a>.'
]
});
