SPECIES.push({
id:'eastern-brown-snake',name:'Eastern brown snake',sci:'Pseudonaja textilis',group:'Reptiles',family:'Elapidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A fast, alert elapid whose venom hijacks the blood-clotting system, and the leading cause of snakebite deaths in Australia.',
summary:'The eastern brown snake is a slender, fast-moving venomous snake of eastern Australia, common in farmland and on the edges of towns, where it hunts mice and rats. Its venom contains a powerful prothrombin activator that triggers runaway clotting in prey and people. Brown snakes cause most of Australia\'s snakebite deaths, but deaths are rare overall thanks to first aid and antivenom.',
stats:[['Length','usually ~1.5 m, up to ~2 m'],['Prey','mainly rodents'],['Clutch','~10–35 eggs'],['Venom','procoagulant + neurotoxins']],
range:[[[142.5,-10.8],[145.3,-15],[146.3,-19],[149.5,-21.8],[153.2,-25.3],[153.6,-28.5],[152.5,-32.5],[150.5,-35.5],[149.9,-37.5],[147.5,-37.9],[145,-38.4],[141,-38.1],[139.5,-36],[137.8,-35.2],[137.5,-33],[136.5,-31],[138,-28],[139,-24],[136,-19.5],[133,-14],[131.5,-12],[133,-11.8],[136,-12],[136.5,-15.5],[140,-17.4],[141.6,-12.6]]],
sections:[
{h:'Venom that clots blood',figs:['clot'],html:`
<p>Normal blood clotting is a cascade of enzymes. Near the end, an enzyme complex made of <span class="key">factor Xa</span> and its partner factor Va converts the inactive protein <span class="key">prothrombin</span> into the active enzyme thrombin, which turns soluble fibrinogen into a fibrin clot.</p>
<p>Brown snake venom contains <span class="key">pseutarin C</span>, a large prothrombin activator. Rao and Kini (2002) showed that it is made of two subunits that closely resemble mammalian factor Xa and factor Va, so the venom carries a ready-made version of the body\'s own prothrombin-activating complex. Injected into the blood, it converts prothrombin to thrombin rapidly, consuming clotting factors. In a mouse this can cause sudden collapse; in people it leads to <span class="key">venom-induced consumption coagulopathy</span> (VICC): once the clotting factors are used up, the blood no longer clots and bleeding becomes a risk.</p>`},
{h:'What happens in human bites',html:`
<p>The Australian Snakebite Project studied 149 confirmed brown snake bites (Allen et al. 2012). Every envenomed patient developed VICC, but neurotoxic paralysis was rare and mild, even though brown snake venom contains neurotoxins that are potent in laboratory tests. About a quarter of envenomed patients had an early collapse, and the few deaths mostly followed early cardiac arrest. One vial of antivenom appeared to be enough.</p>
<p>First aid is the <span class="key">pressure immobilisation bandage</span>: a firm bandage over the whole limb and a splint to keep it still. Venom spreads mainly through the lymphatic system, which is moved by muscle activity; compression and immobility slow its spread until the patient reaches hospital.</p>`},
{h:'An active, alert hunter',html:`
<p>Brown snakes are active by day, especially in warm weather, and hunt by actively searching rather than ambushing. They use sight and a flicking tongue to find rodents in burrows and grass. When threatened they rear up in an S-shaped posture with the mouth open and may strike repeatedly. Their prey of introduced house mice and rats is abundant on farmland, which is one reason brown snakes thrive near people.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Prothrombin activator venom',text:'Pseutarin C mimics the factor Xa–Va complex and causes rapid clotting.'},
{type:'Structural',title:'Front fangs',text:'Short, fixed hollow fangs at the front of the jaw inject venom.'},
{type:'Behavioural',title:'Active foraging',text:'Searches for rodents by day.'},
{type:'Behavioural',title:'Defensive S-posture',text:'Rears up and strikes when cornered.'},
{type:'Structural',title:'Slender, fast body',text:'Allows rapid movement and escape.'},
{type:'Physiological',title:'Rapid prey subjugation',text:'Venom acts quickly on small mammals.'}
],
diagrams:[
{id:'clot',title:'How brown snake venom hijacks clotting',cap:'Normally, the factor Xa–Va complex activates prothrombin at the end of a regulated cascade. Pseutarin C contains subunits resembling Xa and Va, so it activates prothrombin directly and massively, using up clotting factors. Based on Rao and Kini (2002). Schematic.',
svg:`<svg viewBox="0 0 600 270" role="img" aria-label="Venom and clotting cascade">
<defs><marker id="bsa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="170" height="44" rx="10" class="lnf"/><text x="105" y="57" class="s" text-anchor="middle">Regulated cascade</text>
<rect x="20" y="110" width="170" height="44" rx="10" class="blf"/><text x="105" y="137" class="b" text-anchor="middle">Factor Xa + Va</text>
<rect x="380" y="30" width="200" height="44" rx="10" class="ocf"/><text x="480" y="57" class="o" text-anchor="middle">Venom pseutarin C</text>
<rect x="215" y="180" width="170" height="44" rx="10" class="acf"/><text x="300" y="207" class="a" text-anchor="middle">Prothrombin → thrombin</text>
<path class="ac" d="M105,76 L105,106" marker-end="url(#bsa)"/><path class="ac" d="M150,156 L250,178" marker-end="url(#bsa)"/>
<path class="ac" d="M470,76 L350,176" marker-end="url(#bsa)" stroke-width="4"/>
<text x="460" y="130" class="o">direct, massive</text><text x="460" y="148" class="o">activation</text>
<text x="300" y="252" class="s" text-anchor="middle">Clotting factors used up: blood stops clotting (VICC)</text>
</svg>`}
],
terms:[
['Factor Xa','An activated clotting enzyme that, with factor Va, converts prothrombin to thrombin.'],
['Prothrombin','An inactive blood protein that is converted into the clotting enzyme thrombin.'],
['Pseutarin C','A prothrombin activator in brown snake venom made of subunits resembling factors Xa and Va.'],
['Venom-induced consumption coagulopathy','Loss of the blood\'s ability to clot after venom has used up clotting factors; VICC.'],
['Pressure immobilisation bandage','First aid for Australian snakebite: a firm bandage over the whole limb plus a splint to slow lymphatic spread of venom.']
],
quiz:[
{q:'What does pseutarin C resemble?',o:['Insulin','The factor Xa–Va complex','Haemoglobin','Acetylcholine'],a:1,e:'Rao & Kini (2002).'},
{q:'What is VICC?',o:['Paralysis','Loss of clotting after factors are used up','Muscle damage','Kidney failure only'],a:1,e:'It occurred in every envenomed patient in ASP-14.'},
{q:'Why does pressure immobilisation work?',o:['It neutralises venom','It slows lymphatic spread of venom','It cools the bite','It removes venom'],a:1,e:'Lymph moves with muscle activity.'},
{q:'In human brown snake bites, neurotoxic paralysis is:',o:['Common and severe','Rare and mild','The main cause of death','Always present'],a:1,e:'Allen et al. (2012).'}
],
refs:[
'Rao, V.S. &amp; Kini, R.M. (2002). Pseutarin C, a prothrombin activator from <i>Pseudonaja textilis</i> venom: its structural and functional similarity to mammalian coagulation factor Xa-Va complex. <i>Thrombosis and Haemostasis</i> 88: 611–619.',
'Allen, G.E., Brown, S.G.A., Buckley, N.A., O\'Leary, M.A., Page, C.B., Currie, B.J., White, J. &amp; Isbister, G.K. (2012). Clinical effects and antivenom dosing in brown snake (<i>Pseudonaja</i> spp.) envenoming: Australian Snakebite Project (ASP-14). <i>PLoS ONE</i> 7: e53188.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.'
]
});
