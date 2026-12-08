SPECIES.push({
id:'weedy-seadragon',name:'Weedy seadragon',sci:'Phyllopteryx taeniolatus',group:'Fish',family:'Syngnathidae',
iucn:'Least Concern',epbc:'Listed marine species',
tagline:'A slow-swimming relative of seahorses that hides among kelp and whose males carry the eggs.',
summary:'The weedy seadragon, also called the common seadragon, lives on rocky reefs, kelp and seagrass along southern Australia from Western Australia to New South Wales and Tasmania. It has a long tubular snout, leafy skin flaps and bright red, yellow and purple markings dotted with blue. Like seahorses, males carry the eggs. Sanchez-Camara and Booth (2004) tagged 92 seadragons near Sydney and found that they stay in small home ranges.',
stats:[['Length','up to ~45 cm'],['Swimming','slow, using small fins'],['Diet','mysid shrimps, small crustaceans'],['Egg care','male carries eggs under tail']],
range:[],
points:[[151.25,-34.0,'Sydney'],[147.3,-43.1,'Tasmania'],[144.8,-38.3,'Port Phillip Heads'],[138.5,-35.6,'Fleurieu Peninsula'],[115.7,-32.4,'Rottnest–Perth']],
sections:[
{h:'Hiding in the weed',figs:['crypsis'],html:`
<p>Weedy seadragons drift slowly among kelp and seaweed. Leaf-like skin flaps and mottled colours make them resemble floating algae, a type of camouflage called <span class="key">masquerade</span>. Their bony body rings provide armour, and the body is held rigid while small, almost transparent dorsal and pectoral fins provide gentle propulsion.</p>`},
{h:'Suction from a tube',html:`
<p>The long, toothless snout works like a pipette. The seadragon creeps close to small shrimps, then rapidly expands its head and snout cavity, sucking prey in from a short distance. This is the same <span class="key">pivot feeding</span> used by seahorses and pipefish, in which a quick upward flick of the head brings the mouth to the prey.</p>`},
{h:'Fathers carry the eggs',figs:['brood'],html:`
<p>The female transfers about 100–250 bright pink eggs onto a spongy <span class="key">brood patch</span> under the male\'s tail, where each egg sits in a small cup of tissue. The male carries them for about a month until they hatch. This <span class="key">male pregnancy</span> protects eggs from predators while the female produces more eggs.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Homebodies',html:`
<p>Sanchez-Camara &amp; Booth (2004) marked 92 individuals with fluorescent tags and followed them for a year. Seadragons used small home ranges and showed strong <span class="key">site fidelity</span>, and movement patterns did not differ between males and females. Staying in one area means local habitat damage can affect a population directly.</p>`}
],
adaptations:[
{type:'Structural',title:'Leafy appendages',text:'Resemble seaweed for camouflage.'},
{type:'Structural',title:'Bony body rings',text:'Armour against predators.'},
{type:'Structural',title:'Tubular snout',text:'Sucks in small prey.'},
{type:'Behavioural',title:'Pivot feeding',text:'Quick head flick and suction.'},
{type:'Physiological',title:'Male pregnancy',text:'Males carry eggs on a brood patch.'},
{type:'Behavioural',title:'Site fidelity',text:'Stays in small home ranges.'}
],
diagrams:[
{id:'crypsis',title:'Masquerade among the kelp',cap:'Leaf-like flaps and mottled colour make the seadragon resemble drifting algae. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Seadragon among kelp">
${[80,150,450,520].map(x=>`<path class="ac" d="M${x},210 Q${x-20},140 ${x+10},80 Q${x+30},40 ${x},20" stroke-width="5"/>`).join('')}
<path class="ocf" d="M200,110 L380,100 Q400,100 405,108 L440,104 L405,116 Q400,120 380,118 L200,120 Z"/>
${[230,270,310,350].map(x=>`<path class="ocf" d="M${x},104 l-6,-22 l14,8 z M${x},118 l-6,22 l14,-8 z"/>`).join('')}
<text x="300" y="170" class="o" text-anchor="middle">Leaf-like skin flaps</text>
<text x="480" y="98" class="s">Snout</text>
</svg>`},
{id:'brood',title:'Eggs on the male\'s tail',cap:'The female deposits eggs onto the male\'s brood patch, where they are carried for about a month until hatching. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Male brood patch">
<path class="lnf" d="M60,90 L460,80 Q500,80 520,88 L520,100 Q500,108 460,106 L60,104 Z"/>
${Array.from({length:14},(_,i)=>`<circle cx="${90+i*14}" cy="${112+(i%2)*6}" r="6" fill="#f08aa8"/>`).join('')}
<text x="185" y="150" class="o" text-anchor="middle">Eggs in brood patch</text>
<text x="490" y="70" class="s" text-anchor="middle">Head</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Which parent carries weedy seadragon eggs?',o:['Female','Male','Both alternately','Neither'],a:1,e:'On a brood patch under the tail.'},
{q:'How many seadragons did Sanchez-Camara & Booth (2004) tag?',o:['12','92','920','2'],a:1,e:'Followed for a year.'},
{q:'What camouflage strategy do weedy seadragons use?',o:['Countershading','Masquerade as seaweed','Warning colours','Transparency'],a:1,e:'Leaf-like flaps.'}
],
refs:[
'Sanchez-Camara, J. &amp; Booth, D.J. (2004). Movement, home range and site fidelity of the weedy seadragon <i>Phyllopteryx taeniolatus</i> (Teleostei: Syngnathidae). <i>Environmental Biology of Fishes</i> 70: 31–41.',
'Bray, D.J. Common Seadragon, <i>Phyllopteryx taeniolatus</i>. In: <i>Fishes of Australia</i>. Museums Victoria.'
]
});
