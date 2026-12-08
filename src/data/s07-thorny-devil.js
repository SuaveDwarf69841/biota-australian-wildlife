SPECIES.push({
id:'thorny-devil',name:'Thorny devil',sci:'Moloch horridus',group:'Reptiles',family:'Agamidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A spiny desert ant-eater whose skin wicks water from damp sand to its mouth.',
summary:'A small, slow-moving agamid lizard of the sandy deserts and shrublands of western and central Australia. It eats only ants and can drink by touching moisture with any part of its body, thanks to a network of capillary channels in its skin.',
stats:[['Total length','up to ~20 cm'],['Adult mass','~30–90 g'],['Diet','ants (almost exclusively)'],['Clutch','~3–10 eggs']],
range:[[[113.5,-24],[119,-21],[124,-19.5],[130,-19.5],[136,-21],[138.5,-25],[137.5,-30],[134,-31.5],[128,-31],[122,-33],[117,-31],[114.5,-28]]],
sections:[
{h:'Harvesting water through the skin',figs:['skin'],html:`
<p>Free water is rare in the thorny devil's habitat. The species has a remarkable ability to collect water with its skin. Between the overlapping, spiny scales runs a network of narrow, semi-tubular <span class="key">capillary channels</span>, open at the skin surface. Water that touches any part of the skin is drawn into the channels by <span class="key">capillarity</span> and spreads across the body surface toward the corners of the mouth.</p>
<p>The lizard drinks by making rhythmic jaw (gulping) movements that pull water from the channels into the mouth. Experiments showed that thorny devils can take up water by standing in damp sand, shovelling damp sand onto their backs, or from rain and dew, but not effectively from humid air alone (Comanns et al. 2016). The channels must be filled before water can reach the mouth, so the skin functions as a water reservoir as well as a conduit (Comanns et al. 2017).</p>
<p>A similar system has been found in some other desert lizards elsewhere, such as the horned lizards of North America, which is an example of similar structure arising in similar environments (Sherbrooke et al. 2007).</p>`},
{h:'Diet and feeding',html:`
<p>Thorny devils are obligate <span class="key">myrmecophages</span>, eating small ants, especially species of <i>Iridomyrmex</i> and related genera. They stand next to ant trails and pick off ants one at a time with a sticky tongue, eating many hundreds to thousands in a day. Because ants are small, of modest energy content and contain indigestible chitin, a large stomach and slow, sit-and-wait foraging are needed, which suit a low metabolic rate.</p>`},
{h:'Defence',html:`
<p>The body is covered with conical spines, making it difficult to swallow. Cryptic colouring of reddish browns, ochres and creams breaks up the outline on sand and gravel. The lizard can change colour, becoming paler when warm and active and darker when cool or alarmed.</p>
<p>On the nape there is a spiny <span class="key">"false head"</span>, a knob of fat-filled tissue. When threatened, the thorny devil tucks its real head between its forelegs, leaving the false head exposed to a predator. It can also inflate its body with air to make it harder to swallow and more difficult to pull from a crevice. Its slow, jerky walk, rocking back and forth, may help with camouflage by imitating moving leaves.</p>`},
{h:'Thermal biology',html:`
<p>As an ectotherm, the thorny devil regulates body temperature by behaviour. It is active mainly in the cooler months (spring and autumn) and at milder times of day. It basks to warm up and retreats into burrows or under vegetation when hot. In midsummer and midwinter it is largely inactive in burrows.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Reproduction and life history',html:`
<p>Mating occurs in late winter to spring. Females lay about 3–10 eggs in a nesting burrow about 30 cm deep in spring to early summer, and refill the burrow. Incubation takes about 3–4 months, and hatchlings must dig their way to the surface. Thorny devils mature in about 3–5 years and can live for well over a decade.</p>`},
{h:'Conservation',html:`
<p>The species is widespread and listed as Least Concern. Local threats include road mortality (they bask on warm roads), predation by introduced cats and foxes, and altered fire regimes.</p>`}
],
adaptations:[
{type:'Structural',title:'Capillary skin channels',text:'Semi-tubular channels between scales draw water from any wet surface to the mouth.'},
{type:'Behavioural',title:'Sand shovelling and drinking',text:'Shovelling damp sand onto the back and making gulping movements pull water in.'},
{type:'Structural',title:'Spines and false head',text:'Conical spines and a fatty nape knob deter and misdirect predators.'},
{type:'Physiological',title:'Colour change',text:'Pale or dark shifts assist with heat balance and camouflage.'},
{type:'Behavioural',title:'Sit-and-wait ant feeding',text:'Picking ants from trails at low energetic cost.'},
{type:'Behavioural',title:'Seasonal and daily timing',text:'Activity is concentrated in mild seasons and times of day.'},
{type:'Behavioural',title:'Body inflation',text:'Gulping air makes the lizard larger and harder to swallow.'}
],
diagrams:[
{id:'skin',title:'Water transport through the thorny devil\'s skin',cap:'Section through overlapping scales. Narrow channels between scales hold water by capillarity. Water fills the network and moves toward the mouth, where gulping movements draw it in. After Comanns et al. (2016, 2017).',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Thorny devil skin water channels"><defs><marker id="ta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac2)"/></marker></defs>
${[0,1,2,3,4,5].map(i=>{const x=40+i*90;return `<path class="ocf" d="M${x},170 C${x+20},110 ${x+60},100 ${x+100},150 L${x+95},175 Z"/><path class="oc" d="M${x+50},118 L${x+58},70 L${x+68},116"/>`}).join('')}
${[0,1,2,3,4].map(i=>{const x=135+i*90;return `<path d="M${x},176 q4,-18 8,0" fill="rgba(127,184,255,.55)" stroke="var(--ac2)"/>`}).join('')}
<rect x="30" y="178" width="560" height="22" fill="rgba(127,184,255,.18)"/><path class="bl" d="M60,190 L560,190" marker-end="url(#ta)"/>
<text x="210" y="222" class="b">Water flows along channels toward the mouth</text>
<text x="120" y="40" class="o">Spines</text><text x="300" y="40" class="s">Overlapping scales</text>
<text x="60" y="260" class="h">Sources</text><text x="60" y="280" class="s">damp sand, rain, dew; not humid air alone</text>
<text x="400" y="260" class="h">Uptake</text><text x="400" y="280" class="s">jaw "gulping" movements</text>
</svg>`}
],
terms:[
['Capillarity','Movement of liquid in narrow spaces driven by surface tension and adhesion to the walls.'],
['Moisture harvesting','Collecting water from the environment through specialised body surfaces.'],
['False head','A head-like structure that draws attacks away from the true head.'],
['Ectotherm','An animal whose body temperature depends mainly on external heat sources.'],
['Obligate myrmecophage','An animal that feeds almost entirely on ants.']
],
quiz:[
{q:'How does water travel to the thorny devil\'s mouth?',o:['Through its blood vessels','Along capillary channels between scales','By licking its spines','Through its eyes'],a:1,e:'Channels between scales transport water by capillarity toward the mouth.'},
{q:'Which source of water could thorny devils NOT use effectively in experiments?',o:['Damp sand','Standing water','Humid air alone','Rain'],a:2,e:'Condensation from humid air alone was insufficient to fill the channels and reach the mouth.'},
{q:'What is the function of the "false head"?',o:['Fat-free temperature sensor','Decoy that diverts predator attacks from the real head','Water store','Ant lure'],a:1,e:'The real head is tucked down, leaving the spiny knob exposed.'},
{q:'What do thorny devils eat?',o:['Seeds','Termites only','Small ants','Beetles and spiders'],a:2,e:'They are ant specialists.'}
],
refs:[
'Comanns, P., Withers, P.C., Esser, F.J. &amp; Baumgartner, W. (2016). Cutaneous water collection by a moisture-harvesting lizard, the thorny devil (<i>Moloch horridus</i>). <i>Journal of Experimental Biology</i> 219: 3473–3479.',
'Comanns, P. et al. (2017). Adsorption and movement of water by skin of the Australian thorny devil (Agamidae: <i>Moloch horridus</i>). <i>Royal Society Open Science</i> 4: 170591.',
'Sherbrooke, W.C., Scardino, A.J., de Nys, R. &amp; Schwarzkopf, L. (2007). Functional morphology of scale hinges used to transport water: convergent drinking adaptations in desert lizards (<i>Moloch horridus</i> and <i>Phrynosoma cornutum</i>). <i>Zoomorphology</i> 126: 89–102.',
'Pianka, E.R. &amp; Pianka, H.D. (1970). The ecology of <i>Moloch horridus</i> (Lacertilia: Agamidae) in Western Australia. <i>Copeia</i> 1970: 90–103.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Moloch%20horridus">Atlas of Living Australia</a>.'
]
});
