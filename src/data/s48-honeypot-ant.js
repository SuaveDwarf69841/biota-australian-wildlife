SPECIES.push({
id:'honeypot-ant',name:'Honeypot ant',sci:'Camponotus inflatus',group:'Insects',family:'Formicidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Desert ants in which some workers become living storage jars, swollen with honey to feed the colony through drought.',
summary:'Honeypot ants live in the arid and semi-arid interior of Australia. Deep underground, special workers called repletes hang from the ceilings of nest chambers with abdomens swollen into golden spheres of stored food. The honey has long been a valued food and medicine for Aboriginal people, and research has found it has unusual antimicrobial activity.',
stats:[['Replete size','abdomen ~grape-sized'],['Nest depth','often 1–2 m'],['Habitat','mulga woodland, desert'],['Food source','plant sugars, honeydew']],
range:[[[116,-22.5],[121,-22.5],[126,-20.5],[131,-19.5],[136,-20],[140,-22],[142.5,-25.5],[144,-29],[143,-32],[139,-32],[135.5,-30.5],[131,-29.5],[126,-29.5],[121,-29.5],[117,-28],[115.5,-25]]],
sections:[
{h:'Living storage jars',figs:['replete'],html:`
<p>Food in the desert arrives in pulses: plants produce nectar and aphids and scale insects produce sugary <span class="key">honeydew</span> mainly after rain. Honeypot ant colonies store this surplus inside the bodies of special workers called <span class="key">repletes</span>. Foraging workers bring sugary liquid back to the nest and pass it mouth-to-mouth (<span class="key">trophallaxis</span>) to repletes, which keep accepting it until their abdomens swell to many times their normal size.</p>
<p>This is possible because the insect abdomen is built of hard plates (sclerites) joined by folded, stretchy <span class="key">intersegmental membranes</span>. In repletes these membranes unfold and stretch enormously, and the crop, a storage sac in the gut, expands to fill most of the abdomen. The hard plates end up as small dark bands on a translucent golden sphere.</p>`},
{h:'A colony pantry',html:`
<p>Repletes are too heavy to walk and hang motionless from the roofs of deep, cool nest chambers, often a metre or more underground, where temperature and humidity stay stable and evaporation is low. When food runs short, hungry workers stroke a replete, which regurgitates droplets of stored food. This shared store lets the colony survive long dry periods, an example of <span class="key">division of labour</span> in a eusocial insect.</p>`},
{h:'Antimicrobial honey',html:`
<p>Dong and colleagues (2023) tested honey from <i>C. inflatus</i> repletes collected with local Indigenous guides near Kurnalpi in the Goldfields of Western Australia. It strongly inhibited the bacterium <i>Staphylococcus aureus</i> and fungi such as <i>Aspergillus</i> and <i>Cryptococcus</i>, but had little effect on several other bacteria. Its activity profile differed from manuka honey, and it produced very little hydrogen peroxide, suggesting other compounds, possibly from microbes in the honey, are involved. This supports traditional Aboriginal medicinal use of the honey.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Stretchable abdomen',text:'Intersegmental membranes unfold so repletes swell enormously.'},
{type:'Structural',title:'Expandable crop',text:'Stores liquid food for the colony.'},
{type:'Behavioural',title:'Trophallaxis',text:'Liquid food is passed mouth-to-mouth between ants.'},
{type:'Behavioural',title:'Replete caste',text:'Specialised workers act as living food stores.'},
{type:'Behavioural',title:'Deep, cool nests',text:'Reduce heat stress and evaporation.'},
{type:'Physiological',title:'Antimicrobial stored honey',text:'Resists spoilage by bacteria and fungi.'}
],
diagrams:[
{id:'replete',title:'Normal worker versus replete',cap:'In a replete, the crop fills with food and the stretchy membranes between the hard abdominal plates unfold, so the plates become narrow dark bands on a swollen, translucent abdomen. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Replete comparison">
<g transform="translate(130,140)"><ellipse cx="-40" cy="0" rx="14" ry="12" class="lnf"/><ellipse cx="-12" cy="0" rx="16" ry="10" class="lnf"/><ellipse cx="26" cy="0" rx="26" ry="18" class="ocf"/>
${[14,26,38].map(x=>`<line x1="${x}" y1="-16" x2="${x}" y2="16" stroke="#2a1606" stroke-width="3"/>`).join('')}</g>
<g transform="translate(400,140)"><ellipse cx="-90" cy="0" rx="14" ry="12" class="lnf"/><ellipse cx="-62" cy="0" rx="16" ry="10" class="lnf"/><circle cx="20" cy="0" r="76" fill="rgba(255,190,90,.5)" stroke="#ffa24a"/>
${[-30,0,30,60].map(x=>`<line x1="${x}" y1="-12" x2="${x}" y2="12" stroke="#2a1606" stroke-width="4"/>`).join('')}</g>
<text x="130" y="200" class="s" text-anchor="middle">Normal worker</text><text x="420" y="242" class="o" text-anchor="middle">Replete: crop full of honey</text>
<text x="20" y="40" class="s">Hard plates joined by folded membranes</text>
</svg>`}
],
terms:[
['Honeydew','Sugary liquid excreted by sap-feeding insects such as aphids and scale insects.'],
['Repletes','Worker ants whose abdomens swell with stored liquid food for the colony.'],
['Trophallaxis','Transfer of liquid food between individuals, mouth-to-mouth or from the gut.'],
['Intersegmental membranes','Flexible membranes connecting the hard plates of an insect\'s exoskeleton.'],
['Division of labour','Specialisation of different individuals or castes for different tasks within a colony.']
],
quiz:[
{q:'What are repletes?',o:['Queens','Workers that store food in swollen abdomens','Males','Soldier ants'],a:1,e:'Living storage jars.'},
{q:'What allows the replete abdomen to swell?',o:['Growing new plates','Stretchy intersegmental membranes','Air sacs','Fat bodies'],a:1,e:'The hard plates become separated bands.'},
{q:'What is trophallaxis?',o:['Mouth-to-mouth food sharing','A type of sting','Nest digging','Moulting'],a:0,e:'Used to fill and empty repletes.'},
{q:'What did Dong et al. (2023) find about honeypot ant honey?',o:['It is toxic','It has unusual antimicrobial activity','It is pure sucrose','It contains no sugar'],a:1,e:'Active against S. aureus and some fungi.'}
],
refs:[
'Dong, A.Z., Cokcetin, N., Carter, D.A. &amp; Fernandes, K.E. (2023). Unique antimicrobial activity in honey from the Australian honeypot ant (<i>Camponotus inflatus</i>). <i>PeerJ</i> 11: e15645.',
'Shattuck, S.O. (1999). <i>Australian Ants: Their Biology and Identification</i>. CSIRO Publishing.'
]
});
