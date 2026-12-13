SPECIES.push({
id:'wolf-spider',name:'Garden wolf spider',sci:'Tasmanicosa godeffroyi',group:'Spiders',family:'Lycosidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A night hunter with glowing eyes whose babies ride around on her back.',
summary:'The garden wolf spider is one of Australia\'s largest and most familiar wolf spiders, found in gardens, grasslands and woodlands across southern and eastern Australia. It builds no web to catch prey. Instead it waits at the mouth of its burrow or roams at night, using large eyes that shine green when torchlight hits them. Females carry their silk egg sac on their spinnerets and then carry the hatched spiderlings on their back. Framenau and Baehr (2016) revised the genus and described how these spiders are identified.',
stats:[['Body length','up to about 3 cm'],['Web','None, hunts from a burrow'],['Eyes','8, in three rows'],['Activity','Mostly at night']],
range:[],
points:[[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne'],[138.6,-34.9,'Adelaide'],[115.9,-31.9,'Perth'],[147.3,-42.9,'Hobart']],
sections:[
{h:'Eyes that shine',figs:['eyes'],html:`
<p>Wolf spiders have eight eyes in three rows. Two of the largest face forward and upward from the top of the head. Behind the retina of these eyes lies a reflective layer, the <span class="key">tapetum lucidum</span>, which bounces light back through the light-sensitive cells for a second chance to be detected (Foelix 2011). This helps the spider see in dim light, and it is why wolf spider eyes glow like tiny green jewels in a torch beam at night.</p>`},
{h:'Hunting without a web',html:`
<p>Instead of spinning a snare, the garden wolf spider digs a silk-lined burrow and waits at the entrance, often with its front legs resting on the rim. It is a <span class="key">sit-and-wait predator</span> that also roams on warm nights. Fine sensory hairs on the legs pick up <span class="key">substrate-borne vibration</span> from passing insects, and the spider rushes out to grab them.</p>`},
{h:'A mother\'s taxi',figs:['ride'],html:`
<p>The female wraps her eggs in a round silk egg sac and carries it attached to her <span class="key">spinnerets</span>, even dragging it in and out of the burrow to warm it in the sun. When the spiderlings hatch they climb onto her abdomen and cling there in a living cluster. This <span class="key">maternal transport</span> keeps the tiny young protected and close to their mother until they are ready to disperse (Foelix 2011).</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Tapetum lucidum',text:'Reflective layer boosts night vision.'},
{type:'Structural',title:'Large forward eyes',text:'Spot prey and threats in dim light.'},
{type:'Behavioural',title:'Burrow ambush',text:'Waits at a silk-lined burrow.'},
{type:'Structural',title:'Sensory leg hairs',text:'Detect vibrations from prey.'},
{type:'Behavioural',title:'Egg sac carrying',text:'Sac held on the spinnerets.'},
{type:'Behavioural',title:'Spiderling transport',text:'Young ride on the mother.'}
],
diagrams:[
{id:'eyes',title:'Why the eyes shine',cap:'Light passing through the retina is reflected by the tapetum lucidum, giving photoreceptors a second chance to catch it. Some of that light escapes back out as eyeshine. Schematic, after Foelix (2011).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Tapetum lucidum reflecting light">
<defs><marker id="wsp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<ellipse cx="300" cy="100" rx="70" ry="60" class="blf"/>
<rect x="340" y="50" width="22" height="100" rx="6" class="acf"/>
<rect x="364" y="50" width="12" height="100" rx="4" class="ocf"/>
<path class="ac" d="M60,80 L330,80" marker-end="url(#wsp)"/>
<path class="ac" d="M330,120 L80,120" marker-end="url(#wsp)"/>
<text x="150" y="70" class="s" text-anchor="middle">Torchlight in</text>
<text x="150" y="145" class="s" text-anchor="middle">Eyeshine out</text>
<text x="300" y="105" class="b" text-anchor="middle">Lens</text>
<text x="470" y="80" class="a" text-anchor="middle">Retina</text>
<text x="470" y="130" class="o" text-anchor="middle">Tapetum</text>
</svg>`},
{id:'ride',title:'From egg sac to piggyback',cap:'The female carries her egg sac on her spinnerets, then carries the hatched spiderlings on her abdomen until they disperse. Conceptual sequence.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Wolf spider maternal care sequence">
<defs><marker id="wsq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Egg sac on</text><text x="100" y="97" class="b" text-anchor="middle">spinnerets</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="acf"/><text x="300" y="75" class="a" text-anchor="middle">Spiderlings</text><text x="300" y="97" class="a" text-anchor="middle">ride on back</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="ocf"/><text x="500" y="75" class="o" text-anchor="middle">Young</text><text x="500" y="97" class="o" text-anchor="middle">disperse</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#wsq)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#wsq)"/>
</svg>`}
],
terms:[
['Tapetum lucidum','A reflective layer behind the retina that sends light back through the photoreceptors, improving vision in dim light and causing eyeshine.'],
['Maternal transport','Carrying of young on the mother\'s body, such as wolf spiderlings riding on the female\'s abdomen.']
],
quiz:[
{q:'Why do wolf spider eyes glow in torchlight?',o:['They produce their own light','A reflective tapetum bounces light back out','They are wet','They contain fluorescent pigment'],a:1,e:'The tapetum lucidum reflects light.'},
{q:'How does the garden wolf spider catch prey?',o:['With a sticky orb web','By ambushing from a burrow or roaming','By spitting silk','By filter feeding'],a:1,e:'It builds no capture web.'},
{q:'Where do newly hatched spiderlings travel?',o:['In the burrow only','On their mother\'s abdomen','On the wind immediately','Inside the egg sac for a year'],a:1,e:'Maternal transport.'}
],
refs:[
'Framenau, V.W. &amp; Baehr, B.C. (2016). Revision of the Australian Union-Jack wolf spiders, genus <i>Tasmanicosa</i> (Araneae, Lycosidae, Lycosinae). <i>Zootaxa</i> 4213: 1–82.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press, New York.'
]
});
