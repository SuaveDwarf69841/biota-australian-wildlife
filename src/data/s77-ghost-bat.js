SPECIES.push({
id:'ghost-bat',name:'Ghost bat',sci:'Macroderma gigas',group:'Placental mammals',family:'Megadermatidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'Australia\'s only carnivorous bat, a pale night hunter that ambushes frogs, birds and even other bats.',
summary:'The ghost bat is Australia\'s largest microbat, with a wingspan of up to about 60 cm, pale grey fur, huge ears joined at the base and large eyes. It lives in caves and old mines across northern Australia, from the Pilbara to Queensland. Unlike most microbats, it eats vertebrates as well as large insects, hunting from perches and carrying prey back to feeding roosts. Colonies depend on a small number of suitable warm, humid caves.',
stats:[['Wingspan','up to ~60 cm'],['Mass','~75–165 g'],['Diet','vertebrates and large insects'],['Foraging area','~60 ha per bat']],
range:[[[116.5,-20.5],[119.5,-20.3],[120,-22.5],[117,-23]],[[124,-16.5],[126,-14.5],[128.5,-15],[128,-17.5],[125,-18]],[[130.5,-12.3],[134,-12],[135,-13.5],[132.5,-15],[130.5,-14]],[[139,-18.5],[140.5,-17.5],[141,-20],[139.3,-21]],[[143.8,-14],[145.3,-15.5],[146.2,-19],[148.5,-21.5],[147.5,-22.5],[145,-19],[143.6,-16]]],
sections:[
{h:'Sit-and-wait hunting',figs:['forage'],html:`
<p>Tidemann et al. (1985) radio-tracked ghost bats in the Northern Territory. Foraging areas were centred about 1.9 km from the day roost and averaged 61 ha, and individuals reused the same area night after night. Bats hunted mostly from vantage points, making short sallies to catch prey, especially ground-dwelling insects, then moved to a new perch about every 15 minutes, on average about 360 m away. This <span class="key">perch hunting</span> saves energy compared with continuous flight.</p>`},
{h:'Eyes, ears and echoes',figs:['senses'],html:`
<p>Ghost bats use <span class="key">echolocation</span>, producing calls through the nose that are focused by a prominent nose-leaf, and listening with enormous ears. But they also have large eyes and good night vision, and they can detect prey by the faint sounds it makes, a form of <span class="key">passive listening</span>. Combining senses lets them find frogs, geckos and rodents on the ground and birds or bats in flight.</p>
<p>Prey is killed with strong bites and wrapped in the wings, then carried to a feeding roost, where discarded remains build up beneath.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Dependent on special caves',html:`
<p>Ghost bats need maternity caves that are warm and humid, which reduces energy and water loss for mothers and young. Such caves are rare, so damage from mining or disturbance can remove whole colonies. Barbed-wire fences also kill ghost bats, which fly low while hunting.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Perch hunting',text:'Waits on vantage points and sallies at prey.'},
{type:'Structural',title:'Large ears and nose-leaf',text:'Focus and receive echolocation calls.'},
{type:'Structural',title:'Large eyes',text:'Good night vision for hunting.'},
{type:'Behavioural',title:'Passive listening',text:'Hears sounds made by prey.'},
{type:'Behavioural',title:'Feeding roosts',text:'Carries prey to a safe place to eat.'},
{type:'Behavioural',title:'Warm, humid maternity caves',text:'Reduce energy and water loss for young.'}
],
diagrams:[
{id:'forage',title:'A night of perch hunting',cap:'Bats commute about 1.9 km to a foraging area, hunt from a perch with short sallies, and move to a new perch about every 15 minutes. After Tidemann et al. (1985). Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Ghost bat foraging">
<defs><marker id="gba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="80" width="110" height="56" rx="10" class="lnf"/><text x="75" y="113" class="s" text-anchor="middle">Day roost</text>
<path class="ac" d="M132,108 L240,108" marker-end="url(#gba)"/><text x="186" y="96" class="s" text-anchor="middle">~1.9 km</text>
<ellipse cx="410" cy="110" rx="160" ry="80" class="acf"/>
${[[320,80],[400,140],[480,90]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="var(--oc)"/>`).join('')}
<path class="ac" d="M327,84 L393,136 M407,136 L473,94" marker-end="url(#gba)" stroke-dasharray="4 4"/>
<text x="410" y="55" class="a" text-anchor="middle">Foraging area ~61 ha</text>
<text x="410" y="215" class="o" text-anchor="middle">Perches, ~360 m apart</text>
</svg>`},
{id:'senses',title:'Three senses for hunting',cap:'Ghost bats combine echolocation, vision and passive listening to locate prey. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Ghost bat senses">
<circle cx="300" cy="110" r="45" class="lnf"/><text x="300" y="115" class="s" text-anchor="middle">Ghost bat</text>
<rect x="20" y="30" width="170" height="50" rx="10" class="acf"/><text x="105" y="60" class="a" text-anchor="middle">Echolocation</text>
<rect x="410" y="30" width="170" height="50" rx="10" class="blf"/><text x="495" y="60" class="b" text-anchor="middle">Large eyes</text>
<rect x="215" y="170" width="170" height="40" rx="10" class="ocf"/><text x="300" y="195" class="o" text-anchor="middle">Passive listening</text>
<path class="ln" d="M190,60 L262,92 M410,60 L338,92 M300,155 L300,170"/>
</svg>`}
],
terms:[
['Perch hunting','A foraging strategy of waiting on a vantage point and making short flights to catch prey.'],
['Echolocation','Locating objects by emitting sounds and interpreting the returning echoes.'],
['Passive listening','Locating prey by the sounds it makes rather than by echoes of the predator\'s own calls.']
],
quiz:[
{q:'How far from the roost were ghost bat foraging areas centred?',o:['~100 m','~1.9 km','~20 km','~100 km'],a:1,e:'Tidemann et al. (1985).'},
{q:'What makes the ghost bat unusual among Australian bats?',o:['It eats nectar','It is carnivorous','It cannot fly','It hibernates'],a:1,e:'It eats vertebrates.'},
{q:'Why do ghost bats need warm, humid maternity caves?',o:['To find food','To reduce energy and water loss','To avoid light','To echo better'],a:1,e:'Such caves are rare.'}
],
refs:[
'Tidemann, C.R., Priddel, D.M., Nelson, J.E. &amp; Pettigrew, J.D. (1985). Foraging behaviour of the Australian ghost bat, <i>Macroderma gigas</i> (Microchiroptera: Megadermatidae). <i>Australian Journal of Zoology</i> 33: 705–713.',
'Churchill, S. (2008). <i>Australian Bats</i>, 2nd edn. Allen &amp; Unwin, Sydney.'
]
});
