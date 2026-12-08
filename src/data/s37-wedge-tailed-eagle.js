SPECIES.push({
id:'wedge-tailed-eagle',name:'Wedge-tailed eagle',sci:'Aquila audax',group:'Birds',family:'Accipitridae',
iucn:'Least Concern',epbc:'Endangered (Tasmanian subspecies)',
tagline:'Australia\'s largest bird of prey, with some of the sharpest eyes ever measured and wings built for soaring.',
summary:'The wedge-tailed eagle is found across mainland Australia, Tasmania and southern New Guinea. With a wingspan of up to about 2.3 m and a long, diamond-shaped tail, it soars for hours on rising air while searching for prey and carrion. It hunts rabbits, wallabies, birds and reptiles, and pairs may cooperate. Its vision is the most studied of any eagle.',
stats:[['Wingspan','up to ~2.3 m'],['Mass','~3–5 kg (females larger)'],['Clutch','usually 2 eggs'],['Visual acuity','~2× human or more']],
range:[[[113.5,-22],[114.5,-26],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.3,-17],[139,-17.4],[136,-15],[136.8,-12],[132,-11.3],[129.5,-14.7],[126.5,-14],[122.5,-17],[120,-19.8],[117,-20.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Exceptional eyesight',figs:['eye'],html:`
<p>Reymond (1985) trained wedge-tailed eagles to choose between patterns of fine stripes and measured their <span class="key">visual acuity</span>, combined with optical and anatomical study of the eye. The eagles resolved much finer detail than humans, at least about twice as fine, among the highest acuity measured in any animal.</p>
<p>Several features explain this. The eye is very large relative to the head, giving a long focal length and a large image on the retina. In the <span class="key">fovea</span>, a pit in the retina, cone photoreceptors are packed extremely densely. The central fovea of eagles is deep and steep-sided, which may magnify the image locally. Eagles also have a second, shallower temporal fovea used for looking forward with both eyes, so they have two areas of sharp vision in each eye.</p>`},
{h:'Built for soaring',figs:['soar'],html:`
<p>Wedge-tails spend much of the day soaring with little flapping. They use <span class="key">thermals</span>, columns of warm rising air, circling to gain height and then gliding across country. Long, broad wings with a large area for the bird\'s weight (low <span class="key">wing loading</span>) let them climb in weak thermals and fly slowly. The primary feathers at the wingtip separate into "fingers" (<span class="key">slotted wingtips</span>), which reduces drag from wingtip vortices and improves control at low speed. The long, wedge-shaped tail aids steering and lift.</p>`},
{h:'Hunting and feeding',html:`
<p>Eagles kill with their feet. Strong, curved <span class="key">talons</span> grip and pierce prey; the hooked beak tears flesh. Wedge-tails take live prey up to the size of young kangaroos and also eat carrion, including road kills, which exposes them to collisions with vehicles. Pairs and family groups sometimes hunt cooperatively, with one bird flushing prey towards another.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding and conservation',html:`
<p>Pairs build large stick nests high in trees and may use the same nest for many years, adding to it each time. Usually two eggs are laid, but often only one chick survives. The Tasmanian subspecies is listed as Endangered because of nest disturbance from forestry, collisions with wind turbines and power lines, and persecution.</p>`}
],
adaptations:[
{type:'Structural',title:'Large eyes with deep fovea',text:'Densely packed cones give very high visual acuity.'},
{type:'Structural',title:'Two foveae per eye',text:'Separate areas for sideways and forward sharp vision.'},
{type:'Structural',title:'Low wing loading',text:'Large wings allow soaring in weak thermals.'},
{type:'Structural',title:'Slotted wingtips',text:'Separated primaries reduce drag and improve low-speed control.'},
{type:'Behavioural',title:'Thermal soaring',text:'Gains height without flapping, saving energy.'},
{type:'Structural',title:'Talons and hooked beak',text:'Grip, kill and dismember prey.'}
],
diagrams:[
{id:'eye',title:'Inside an eagle\'s eye',cap:'A large eye with a deep central fovea and a shallow temporal fovea. Cone density is greatest in the foveae. Schematic cross-section, not to scale.',
svg:`<svg viewBox="0 0 600 270" role="img" aria-label="Eagle eye diagram">
<circle cx="260" cy="135" r="110" class="lnf"/>
<ellipse cx="160" cy="135" rx="18" ry="40" class="blf"/>
<path d="M370,135 m0,-30 q-14,30 0,60" fill="none" stroke="#ffa24a" stroke-width="3"/>
<path d="M340,212 q8,-10 16,0" fill="none" stroke="#3ef0c8" stroke-width="3"/>
<line class="dim" x1="178" y1="135" x2="362" y2="135"/>
<text x="90" y="60" class="b">Lens</text><path class="ac" d="M110,66 L156,104" stroke="#7fb8ff"/>
<text x="400" y="110" class="o">Deep central fovea</text><text x="400" y="128" class="s">highest cone density</text>
<text x="380" y="236" class="a">Shallow temporal fovea</text><text x="380" y="254" class="s">forward, binocular view</text>
</svg>`},
{id:'soar',title:'Thermal soaring',cap:'The eagle circles inside a thermal to gain height, then glides to the next thermal, covering long distances with little flapping. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Thermal soaring">
<rect x="0" y="230" width="600" height="30" class="dim"/>
${[100,400].map(x=>`<path d="M${x-30},228 C${x-40},160 ${x+40},100 ${x+10},30" fill="none" stroke="#ffa24a" stroke-dasharray="4 4"/><path d="M${x+30},228 C${x+40},160 ${x-30},100 ${x-10},30" fill="none" stroke="#ffa24a" stroke-dasharray="4 4"/>`).join('')}
<path d="M100,200 c40,-10 40,-30 0,-30 c-40,0 -40,-20 0,-30 c40,-10 40,-30 0,-30 c-30,0 -30,-20 0,-30" class="ac" fill="none"/>
<path d="M100,80 L400,200" class="ac" fill="none" stroke-dasharray="7 5"/>
<text x="20" y="252" class="o">Warm ground</text><text x="150" y="40" class="o">Thermal: rising warm air</text>
<text x="250" y="120" class="a">Glide to next thermal</text>
</svg>`}
],
terms:[
['Visual acuity','The ability to resolve fine detail, often measured as the finest stripe pattern that can be distinguished.'],
['Fovea','A pit in the retina with tightly packed cone photoreceptors, giving the sharpest vision.'],
['Thermals','Columns of rising warm air over sun-heated ground.'],
['Wing loading','Body weight divided by wing area; low wing loading allows slow flight and soaring.'],
['Slotted wingtips','Separated primary feathers at the wingtip that reduce induced drag.'],
['Talons','The strong, curved claws of birds of prey.']
],
quiz:[
{q:'What gives eagles their high visual acuity?',o:['Small eyes','Large eyes and densely packed cones in a deep fovea','Many rods','A third eye'],a:1,e:'Reymond (1985).'},
{q:'How many foveae does an eagle have in each eye?',o:['None','One','Two','Four'],a:2,e:'A deep central fovea and a shallow temporal fovea.'},
{q:'What allows eagles to soar in weak thermals?',o:['High wing loading','Low wing loading','Short wings','Heavy bones'],a:1,e:'Large wing area relative to weight.'},
{q:'Which subspecies is listed as Endangered?',o:['Western Australian','Tasmanian','Northern Territory','Queensland'],a:1,e:'Aquila audax fleayi.'}
],
refs:[
'Reymond, L. (1985). Spatial visual acuity of the eagle <i>Aquila audax</i>: a behavioural, optical and anatomical investigation. <i>Vision Research</i> 25: 1477–1491.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1993). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 2: Raptors to Lapwings. Oxford University Press.',
'Department of Climate Change, Energy, the Environment and Water. <i>Aquila audax fleayi</i> in the Species Profile and Threats Database (SPRAT).'
]
});
