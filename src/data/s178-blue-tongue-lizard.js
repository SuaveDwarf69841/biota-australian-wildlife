SPECIES.push({
id:'blue-tongue-lizard',name:'Common blue-tongue lizard',sci:'Tiliqua scincoides',group:'Reptiles',family:'Scincidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A big, slow skink that flashes an ultraviolet-bright tongue to scare off predators.',
summary:'The common blue-tongue is one of Australia\'s largest and best-known skinks, found from the tropical north to the south-east, including suburban gardens. It is short-legged and slow, so it cannot outrun a predator. Instead, when cornered it puffs up, hisses and suddenly opens its mouth to show a bright blue tongue. Badiane and colleagues (2018) measured the tongue\'s colour and found it strongly reflects ultraviolet light, which many predators can see, making the flash even more startling.',
stats:[['Length','up to about 60 cm'],['Diet','Snails, insects, fruit, flowers'],['Young','Born live'],['Defence','Tongue flash, hiss']],
range:[],
points:[[131.0,-14.5,'Top End'],[153.0,-27.5,'Brisbane'],[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne'],[138.6,-34.9,'Adelaide']],
sections:[
{h:'A startling tongue',figs:['tongue'],html:`
<p>When a predator approaches, the lizard first relies on staying still. If attacked, it turns to face the threat, inflates its body, hisses and gapes, showing a blue tongue against a pink mouth. Badiane and colleagues (2018) found that the tongue reflects strongly in ultraviolet, and that lizards tended to show it at the last moment, as a predator was about to strike. A sudden, high-contrast flash like this is a <span class="key">deimatic display</span>: it startles an attacker and can make it hesitate.</p>`},
{h:'Seen by predators',figs:['uv'],html:`
<p>Many birds of prey and some reptiles have <span class="key">ultraviolet vision</span>. To them the tongue may look even brighter and more contrasting than it does to us. Because the tongue is hidden until the mouth opens, the flash appears suddenly and with maximum contrast (Badiane et al. 2018).</p>`},
{h:'Slow and steady',html:`
<p>Blue-tongues are <span class="key">omnivore</span> generalists, eating snails, beetles, caterpillars, fallen fruit and flowers. Their strong jaws crush snail shells. Females are <span class="key">viviparous</span>, giving birth to litters of live young that can look after themselves from birth.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'UV-reflective tongue',text:'Bright to predators\' eyes.'},
{type:'Behavioural',title:'Last-moment flash',text:'Shown as a predator strikes.'},
{type:'Behavioural',title:'Puff and hiss',text:'Looks bigger and fiercer.'},
{type:'Structural',title:'Crushing jaws',text:'Break snail shells.'},
{type:'Physiological',title:'Live birth',text:'Young born fully formed.'},
{type:'Behavioural',title:'Generalist diet',text:'Eats plants and animals.'}
],
diagrams:[
{id:'tongue',title:'Escalating defence',cap:'The lizard stays still, then puffs and hisses, then flashes its UV-bright tongue at the last moment. Conceptual sequence, after Badiane et al. (2018).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Blue-tongue defence sequence">
<defs><marker id="btl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Freeze</text><text x="100" y="97" class="b" text-anchor="middle">and hide</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Puff up</text><text x="300" y="97" class="o" text-anchor="middle">and hiss</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Flash the</text><text x="500" y="97" class="a" text-anchor="middle">blue tongue</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#btl)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#btl)"/>
</svg>`},
{id:'uv',title:'What a predator sees',cap:'The tongue reflects ultraviolet as well as blue light, so to a UV-sensitive predator it stands out even more against the mouth. Bar heights are illustrative.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Tongue contrast in human and UV vision">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="90" width="100" height="80" rx="6" class="blf"/>
<rect x="350" y="40" width="100" height="130" rx="6" class="acf"/>
<text x="220" y="80" class="b" text-anchor="middle">Human view</text>
<text x="400" y="30" class="a" text-anchor="middle">UV-sensitive view</text>
<text x="310" y="192" class="s" text-anchor="middle">Tongue contrast</text>
</svg>`}
],
terms:[
['Ultraviolet reflectance','The amount of ultraviolet light a surface bounces back; invisible to humans but visible to many birds and reptiles.']
],
quiz:[
{q:'What did Badiane et al. (2018) find about the tongue?',o:['It is poisonous','It strongly reflects ultraviolet light','It glows in the dark','It is used to smell only'],a:1,e:'UV reflectance.'},
{q:'When do blue-tongues usually flash the tongue?',o:['While basking','At the last moment of an attack','When drinking','When sleeping'],a:1,e:'A deimatic display.'},
{q:'How are blue-tongue young born?',o:['From eggs in a nest','Live','In water','In a pouch'],a:1,e:'They are viviparous.'}
],
refs:[
'Badiane, A., Carazo, P., Price-Rees, S.J., Ferrando-Bernal, M. &amp; Whiting, M.J. (2018). Why blue tongue? A potential UV-based deimatic display in a lizard. <i>Behavioral Ecology and Sociobiology</i> 72: 104.'
]
});
