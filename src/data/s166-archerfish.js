SPECIES.push({
id:'archerfish',name:'Seven-spot archerfish',sci:'Toxotes chatareus',group:'Fish',family:'Toxotidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A fish that shoots insects off leaves with a jet of water, correcting for the bending of light.',
summary:'Archerfish live in rivers, billabongs and mangrove creeks of northern Australia. They hunt insects sitting on leaves above the water by spitting a precise jet of water that knocks them down. To aim, they must see through the water surface, which bends light. Schuster et al. (2004) showed that archerfish learn to judge the true size of targets seen from different angles. Rossel et al. (2002) found that, as soon as prey is hit, the fish predict where it will land and race there.',
stats:[['Length','up to ~40 cm'],['Range of shot','up to about 2 m or more'],['Prey','Insects and spiders above water'],['Habitat','Rivers, billabongs, mangroves']],
range:[],
points:[[131.0,-13.5,'Top End'],[126.0,-16.0,'Kimberley'],[141.8,-16.5,'Gulf country']],
sections:[
{h:'A water pistol mouth',figs:['shot'],html:`
<p>The archerfish presses its tongue against a groove in the roof of its mouth, forming a narrow tube. Snapping its gill covers shut forces water through the tube in a fast jet. The jet is shaped so its tail catches up with its front, hitting the prey as a single strong blob. Insects knocked from leaves fall into the water where the fish can eat them.</p>`},
{h:'Aiming through the surface',figs:['refraction'],html:`
<p>Light bends as it passes from air into water, a process called <span class="key">refraction</span>, so things above the surface are not where they appear. Archerfish usually line up nearly under their target to reduce this error, but they can shoot from many angles. Schuster et al. (2004) trained fish and found they could judge a target's absolute size regardless of viewing angle, showing they learn to correct for the distortion.</p>`},
{h:'Racing to the landing spot',html:`
<p>Other fish quickly gather when prey falls. Rossel et al. (2002) found that within a split second of the prey being hit, the archerfish turns and swims to the exact spot where it will land, using the prey's initial speed and direction. Being first to the landing point beats competitors to the meal.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Mouth groove',text:'Tongue and palate form a tube.'},
{type:'Behavioural',title:'Water jet',text:'Knocks insects off leaves.'},
{type:'Behavioural',title:'Refraction correction',text:'Learns true size and position.'},
{type:'Behavioural',title:'Landing prediction',text:'Races to where prey will fall.'},
{type:'Structural',title:'Eyes near the top',text:'Good view above the surface.'},
{type:'Behavioural',title:'Surface patrol',text:'Hunts near overhanging plants.'}
],
diagrams:[
{id:'shot',title:'Shooting a jet',cap:'The archerfish forms a tube with its tongue and palate and fires water at prey above. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Archerfish shot">
<path class="ln" d="M20,120 L580,120"/><text x="30" y="112" class="s">Water surface</text>
<ellipse cx="200" cy="160" rx="70" ry="22" class="blf"/><text x="200" y="165" class="b" text-anchor="middle">Archerfish</text>
<path class="ac" d="M260,150 L400,45" fill="none" stroke-width="3" stroke-dasharray="3 4"/>
<path class="ln" d="M340,40 L520,40"/><ellipse cx="410" cy="36" rx="12" ry="6" class="ocf"/>
<text x="440" y="30" class="o">Insect on leaf</text>
<text x="350" y="100" class="a">Water jet</text>
</svg>`},
{id:'refraction',title:'Light bends at the surface',cap:'The target appears in a different place from where it is, so the fish must correct its aim. After Schuster et al. (2004). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Refraction">
<path class="ln" d="M20,110 L580,110"/>
<circle cx="200" cy="170" r="10" class="blf"/><text x="200" y="195" class="b" text-anchor="middle">Eye</text>
<path class="ac" d="M200,170 L280,110 L360,30" fill="none"/>
<path class="ln" d="M280,110 L400,30" stroke-dasharray="5 5"/>
<circle cx="360" cy="30" r="8" class="ocf"/><text x="345" y="22" class="o" text-anchor="end">Real</text>
<circle cx="400" cy="30" r="8" class="acf"/><text x="415" y="34" class="a">Apparent</text>
</svg>`}
],
terms:[
['Refraction','The bending of light as it passes between materials such as air and water.']
],
quiz:[
{q:'How does an archerfish catch insects above the water?',o:['By jumping only','By shooting a jet of water','With a sticky tongue','By waiting for wind'],a:1,e:'It knocks them down.'},
{q:'Why must archerfish correct their aim?',o:['Light bends at the water surface','The water is always muddy','Insects are invisible','They are colour-blind'],a:0,e:'Refraction.'},
{q:'What did Rossel et al. (2002) find?',o:['Fish wait for prey to sink','Fish predict where prey will land and race there','Fish only eat fish','Fish shoot randomly'],a:1,e:'They beat competitors.'}
],
refs:[
'Schuster, S., Rossel, S., Schmidtmann, A., Jäger, I. &amp; Poralla, J. (2004). Archer fish learn to compensate for complex optical distortions to determine the absolute size of their aerial prey. <i>Current Biology</i> 14: 1565–1568.',
'Rossel, S., Corlija, J. &amp; Schuster, S. (2002). Predicting three-dimensional target motion: how archer fish determine where to catch their dislodged prey. <i>Journal of Experimental Biology</i> 205: 3321–3326.'
]
});
