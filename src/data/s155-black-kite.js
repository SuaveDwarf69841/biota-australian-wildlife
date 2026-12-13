SPECIES.push({
id:'black-kite',name:'Black kite (firehawk)',sci:'Milvus migrans',group:'Birds',family:'Accipitridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bird of prey that gathers at bushfires, and is reported to carry burning sticks to start new ones.',
summary:'Black kites are common raptors across much of Australia, especially the north. They flock to bushfires to catch insects, lizards and small mammals fleeing the flames. Bonta et al. (2017) brought together Aboriginal knowledge and eyewitness accounts showing that black kites, whistling kites and brown falcons in northern Australia sometimes pick up burning sticks and drop them in unburnt grass, spreading fire to flush out more prey. These birds are known in English as firehawks.',
stats:[['Length','about 50–55 cm'],['Tail','Long, slightly forked'],['Diet','Insects, small animals, carrion'],['Fire link','Gathers at fire fronts']],
range:[],
points:[[126.5,-17.5,'Kimberley'],[132.0,-14.5,'Top End'],[142.5,-17.5,'Gulf and Cape York']],
sections:[
{h:'Following the flames',figs:['front'],html:`
<p>Fire fronts drive many small animals into the open. Black kites gather in large numbers above fires, swooping on insects in the smoke and catching lizards, frogs and rodents fleeing the flames. They also search freshly burnt ground for animals killed or exposed by the fire. This habit of using fire as a hunting aid is shared with other raptors in northern Australia.</p>`},
{h:'Spreading the fire',figs:['carry'],html:`
<p>Bonta et al. (2017) compiled reports from Aboriginal rangers, landholders and researchers describing kites and falcons picking up smouldering sticks in their beaks or talons and dropping them in unburnt patches, sometimes starting new spot fires. This knowledge is long held in Aboriginal tradition. The authors argued that fire managers should take these "firehawks" into account when planning firebreaks.</p>`},
{h:'Flexible scavengers',html:`
<p>Black kites are adaptable. Away from fires they patrol roads, rubbish tips and stockyards for scraps and carrion, often in noisy flocks. Their long, forked tail lets them twist and steer sharply at low speed, which suits snatching prey and scraps in mid-air.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Fire foraging',text:'Hunts animals fleeing flames.'},
{type:'Behavioural',title:'Fire spreading',text:'Reported carrying burning sticks.'},
{type:'Structural',title:'Forked tail',text:'Sharp, slow-speed steering.'},
{type:'Behavioural',title:'Flocking',text:'Gathers in large groups.'},
{type:'Behavioural',title:'Scavenging',text:'Uses carrion and scraps.'},
{type:'Structural',title:'Hooked beak and talons',text:'Grip and tear prey.'}
],
diagrams:[
{id:'front',title:'Hunting at a fire front',cap:'Animals flee ahead of the flames and kites hunt them from above. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Kites at a fire front">
<path class="ln" d="M20,170 L580,170"/>
<path class="ocf" d="M60,170 L80,120 L100,150 L120,100 L140,150 L160,115 L180,170 Z"/>
<text x="120" y="190" class="o" text-anchor="middle">Fire front</text>
<ellipse cx="300" cy="162" rx="12" ry="6" class="blf"/><ellipse cx="350" cy="164" rx="10" ry="5" class="blf"/>
<text x="330" y="140" class="b" text-anchor="middle">Fleeing animals</text>
<path class="ac" d="M260,50 l20,10 l20,-10" fill="none"/><path class="ac" d="M330,40 l20,10 l20,-10" fill="none"/>
<text x="420" y="55" class="a">Kites circling</text>
</svg>`},
{id:'carry',title:'Moving fire',cap:'Reported sequence: a kite picks up a burning stick, drops it in unburnt grass, and hunts animals flushed by the new fire. After Bonta et al. (2017). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Fire spreading by kites">
<defs><marker id="fhk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Picks up stick</text><text x="100" y="102" class="s" text-anchor="middle">still burning</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Drops it</text><text x="300" y="102" class="s" text-anchor="middle">in unburnt grass</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">New fire</text><text x="500" y="102" class="s" text-anchor="middle">more prey flushed</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#fhk)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#fhk)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'Why do black kites gather at bushfires?',o:['To keep warm','To catch animals fleeing the flames','To nest','To drink'],a:1,e:'Fire flushes out prey.'},
{q:'What did Bonta et al. (2017) report about firehawks?',o:['They put out fires','They carry burning sticks to spread fire','They avoid fire','They build nests from ash'],a:1,e:'Drawn from Aboriginal knowledge and eyewitnesses.'},
{q:'What does the black kite\'s forked tail help with?',o:['Swimming','Steering sharply at low speed','Digging','Display only'],a:1,e:'Useful for snatching prey.'}
],
refs:[
'Bonta, M., Gosford, R., Eussen, D., Ferguson, N., Loveless, E. &amp; Witwer, M. (2017). Intentional fire-spreading by "firehawk" raptors in northern Australia. <i>Journal of Ethnobiology</i> 37: 700–718.'
]
});
