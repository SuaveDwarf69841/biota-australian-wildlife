SPECIES.push({
id:'fitzroy-river-turtle',name:'Fitzroy River turtle',sci:'Rheodytes leukops',group:'Reptiles',family:'Chelidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A river turtle that takes much of its oxygen through its cloaca, letting it stay underwater for hours.',
summary:'The Fitzroy River turtle lives only in the Fitzroy River system of central Queensland. It is famous for breathing through its rear end: two sacs off the cloaca, the cloacal bursae, are lined with finger-like papillae rich in blood vessels. Water pumped in and out of these sacs lets the turtle absorb oxygen while submerged. Priest and Franklin (2002) and Gordos and Franklin (2002) showed that this aquatic breathing lets it make very long dives in well-oxygenated, flowing water.',
stats:[['Shell length','up to ~25 cm'],['Breathing','Lungs and cloacal bursae'],['Habitat','Fast-flowing riffles'],['Range','Fitzroy River basin only']],
range:[],
points:[[150.5,-23.4,'Fitzroy River basin, Qld']],
sections:[
{h:'Breathing underwater',figs:['bursae'],html:`
<p>Most turtles must surface to breathe air. The Fitzroy River turtle can also take oxygen from water using its <span class="key">cloacal bursae</span>. It pumps water in and out of these sacs, and oxygen passes across the thin, folded lining into the blood. Animals that use both air and water to breathe are called <span class="key">bimodal breathers</span>.</p>`},
{h:'Long dives',figs:['dive'],html:`
<p>Priest and Franklin (2002) found that how long the turtle stayed underwater depended on water temperature and oxygen: in warm, poorly oxygenated water it surfaced more often. In the wild, Gordos and Franklin (2002) tracked turtles and found they could stay submerged for long periods, far longer than the co-occurring Murray turtle. Staying down saves energy and reduces exposure to predators at the surface.</p>`},
{h:'A river specialist under pressure',html:`
<p>The turtle favours shallow riffles where fast-flowing water is rich in oxygen. Dams and weirs slow the flow and can reduce oxygen, while nests on sandbanks are often dug up by foxes, pigs and goannas. These pressures are why it is listed as Vulnerable under the EPBC Act.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Cloacal bursae',text:'Sacs lined with blood-rich papillae.'},
{type:'Physiological',title:'Aquatic breathing',text:'Takes oxygen from water.'},
{type:'Behavioural',title:'Long dives',text:'Stays submerged for long periods.'},
{type:'Behavioural',title:'Riffle dwelling',text:'Lives in oxygen-rich flowing water.'},
{type:'Behavioural',title:'Bursal pumping',text:'Pumps water in and out of the cloaca.'},
{type:'Physiological',title:'Bimodal breathing',text:'Uses both lungs and bursae.'}
],
diagrams:[
{id:'bursae',title:'Two ways to get oxygen',cap:'Air enters the lungs at the surface; underwater, water pumped through the cloacal bursae supplies oxygen. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Bimodal breathing">
<defs><marker id="frt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<ellipse cx="300" cy="110" rx="140" ry="55" class="ocf"/>
<text x="300" y="115" class="o" text-anchor="middle">Turtle</text>
<rect x="30" y="20" width="130" height="50" rx="10" class="blf"/><text x="95" y="50" class="b" text-anchor="middle">Lungs: air</text>
<rect x="440" y="140" width="140" height="50" rx="10" class="acf"/><text x="510" y="170" class="a" text-anchor="middle">Bursae: water</text>
<path class="ac" d="M162,50 L210,80" marker-end="url(#frt)"/>
<path class="ac" d="M438,160 L420,140" marker-end="url(#frt)"/>
</svg>`},
{id:'dive',title:'Dive time and conditions',cap:'Dives are longer in cool, well-oxygenated water and shorter in warm, low-oxygen water. After Priest &amp; Franklin (2002). Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Dive duration and conditions">
<rect x="30" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="155" y="65" class="a" text-anchor="middle">Cool, oxygen-rich</text>
<text x="155" y="100" class="s" text-anchor="middle">long dives</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="445" y="65" class="o" text-anchor="middle">Warm, low oxygen</text>
<text x="445" y="100" class="s" text-anchor="middle">more surfacing</text>
</svg>`}
],
terms:[
['Cloacal bursae','Paired sacs opening off the cloaca of some turtles, used for taking oxygen from water.'],
['Bimodal breathers','Animals that take oxygen from both air and water.']
],
quiz:[
{q:'Where does the Fitzroy River turtle take up oxygen underwater?',o:['Its gills','Its cloacal bursae','Its eyes','Its shell'],a:1,e:'Sacs off the cloaca.'},
{q:'What shortens the turtle\'s dives?',o:['Cold, oxygen-rich water','Warm, low-oxygen water','Moonlight','Deep water only'],a:1,e:'Priest &amp; Franklin (2002).'},
{q:'Which habitat does the turtle favour?',o:['Still dams','Fast-flowing riffles','The open ocean','Dry sandbanks'],a:1,e:'Flowing water carries more oxygen.'}
],
refs:[
'Priest, T.E. &amp; Franklin, C.E. (2002). Effect of water temperature and oxygen levels on the diving behavior of two freshwater turtles: <i>Rheodytes leukops</i> and <i>Emydura macquarii</i>. <i>Journal of Herpetology</i> 36: 555–561.',
'Gordos, M.A. &amp; Franklin, C.E. (2002). Diving behaviour of two Australian bimodally respiring turtles, <i>Rheodytes leukops</i> and <i>Emydura macquarii</i>, in a natural setting. <i>Journal of Zoology</i> 258: 335–342.'
]
});
