SPECIES.push({
id:'port-jackson-shark',name:'Port Jackson shark',sci:'Heterodontus portusjacksoni',group:'Sharks',family:'Heterodontidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bottom-dwelling shark with crushing teeth that lays corkscrew-shaped eggs in rocky crevices.',
summary:'The Port Jackson shark lives on rocky reefs, sand and seagrass around southern Australia, from southern Queensland to Western Australia. It is a slow-moving horn shark with a blunt head, a spine in front of each dorsal fin and harness-like dark markings. It feeds at night on sea urchins, crabs, molluscs and other hard-shelled prey, crushing them with flat back teeth. Each winter adults return to inshore breeding reefs, where females lay spiral egg capsules.',
stats:[['Length','up to ~1.65 m'],['Breeding','winter, inshore reefs'],['Eggs','spiral (auger) capsules'],['Incubation','~10–11 months']],
range:[],
points:[[151.45,-33.45,'Terrigal (NSW)'],[144.9,-38.2,'Port Phillip'],[137.8,-35.2,'Gulf St Vincent'],[117.9,-35.05,'Albany'],[147.8,-42.9,'Tasmania']],
sections:[
{h:'Two kinds of teeth',figs:['teeth'],html:`
<p>Port Jackson sharks have <span class="key">heterodont dentition</span>: different tooth shapes in different parts of the jaw. Small, pointed front teeth grip prey, while broad, flat rear teeth form crushing plates. Together with powerful jaw muscles, they let the shark crack sea urchins and crabs that most sharks cannot eat.</p>
<p>The shark can also pump water over its gills while resting on the bottom by muscular pumping of the mouth and gill chambers, so it does not need to keep swimming to breathe. This <span class="key">buccal pumping</span> suits a life spent sitting in caves by day.</p>`},
{h:'Screw-shaped eggs',figs:['egg'],html:`
<p>Females lay pairs of tough, dark egg capsules with two spiral flanges. They wedge them into rock crevices, sometimes picking them up in the mouth to screw them in. The spiral shape grips the rock, protecting the embryo through about 10–11 months of development. Each embryo lives on its yolk sac during this time, an example of <span class="key">oviparity</span>.</p>
<p>Even so, Powter &amp; Gladstone (2008) found annual embryonic mortality of about 0.78–0.90 at New South Wales sites, almost entirely due to predation on the capsules. Because the species is slow to mature and lays few eggs, such losses matter for conservation.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Returning to the same reef',html:`
<p>Tagging studies show that many Port Jackson sharks return to the same breeding reefs year after year, migrating hundreds of kilometres along the coast between seasons. Dorsal fin spines deter predators that try to swallow them.</p>`}
],
adaptations:[
{type:'Structural',title:'Crushing rear teeth',text:'Flat plates crack shells and urchin tests.'},
{type:'Structural',title:'Gripping front teeth',text:'Pointed teeth hold prey.'},
{type:'Physiological',title:'Buccal pumping',text:'Breathes while resting on the bottom.'},
{type:'Structural',title:'Spiral egg capsules',text:'Wedged securely in rock crevices.'},
{type:'Structural',title:'Dorsal fin spines',text:'Deter predators.'},
{type:'Behavioural',title:'Breeding-site fidelity',text:'Returns to the same reefs each winter.'}
],
diagrams:[
{id:'teeth',title:'Gripping and crushing teeth',cap:'Pointed front teeth grip prey; broad, flat rear teeth form crushing plates. Schematic jaw.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Heterodont dentition">
<path class="ln" d="M80,120 Q300,20 520,120"/>
${Array.from({length:6},(_,i)=>`<path class="acf" d="M${230+i*25},${70-(i>1&&i<4?8:0)} l8,18 l8,-18 z"/>`).join('')}
${Array.from({length:5},(_,i)=>`<rect x="${100+i*22}" y="${110-i*12}" width="20" height="10" rx="3" class="ocf"/><rect x="${400+i*22}" y="${62+i*12}" width="20" height="10" rx="3" class="ocf"/>`).join('')}
<text x="300" y="40" class="a" text-anchor="middle">Pointed front teeth</text>
<text x="150" y="160" class="o" text-anchor="middle">Crushing plates</text><text x="450" y="160" class="o" text-anchor="middle">Crushing plates</text>
<text x="300" y="195" class="s" text-anchor="middle">Upper jaw, viewed from below</text>
</svg>`},
{id:'egg',title:'The spiral egg capsule',cap:'Two spiral flanges let the capsule be screwed into a crevice, where it grips the rock for about 10–11 months. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Spiral egg capsule">
<path class="lnf" d="M300,30 L420,20 L560,60 L560,190 L300,190 Z"/>
<text x="480" y="130" class="s" text-anchor="middle">Rock crevice</text>
<path class="ocf" d="M60,110 Q120,80 200,105 Q260,115 330,110 Q260,105 200,115 Q120,140 60,110 Z"/>
${[0,1,2,3,4,5].map(i=>`<path class="oc" d="M${80+i*40},${90+(i%2)*4} q15,20 30,40"/>`).join('')}
<text x="150" y="170" class="o" text-anchor="middle">Spiral flanges</text>
<text x="150" y="60" class="s" text-anchor="middle">Embryo with yolk inside</text>
</svg>`}
],
terms:[
['Heterodont dentition','Having teeth of different shapes in different parts of the jaw, suited to different tasks.'],
['Buccal pumping','Moving water over the gills by expanding and contracting the mouth and throat, allowing breathing at rest.'],
['Oviparity','Reproduction by laying eggs that develop outside the mother\'s body.']
],
quiz:[
{q:'What are the flat rear teeth used for?',o:['Cutting fish','Crushing hard-shelled prey','Filter feeding','Display'],a:1,e:'Sea urchins, crabs and molluscs.'},
{q:'Why are the egg capsules spiral?',o:['To float','To screw into crevices','To attract males','To store water'],a:1,e:'The flanges grip rock.'},
{q:'What caused most embryo deaths in Powter & Gladstone (2008)?',o:['Cold water','Predation on capsules','Disease','Storms'],a:1,e:'About 99% of mortality.'}
],
refs:[
'Powter, D.M. &amp; Gladstone, W. (2008). Embryonic mortality and predation on egg capsules of the Port Jackson shark <i>Heterodontus portusjacksoni</i> (Meyer). <i>Journal of Fish Biology</i> 72: 573–584.',
'Last, P.R. &amp; Stevens, J.D. (2009). <i>Sharks and Rays of Australia</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
