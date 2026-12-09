SPECIES.push({
id:'magnificent-spider',name:'Magnificent spider',sci:'Ordgarius magnificus',group:'Spiders',family:'Araneidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A bolas spider that fishes for moths with a single sticky blob on a line, using fake moth perfume as bait.',
summary:'The magnificent spider is an Australian bolas spider. Instead of spinning a web, the female hangs from a silk line at night and dangles a thread with a sticky droplet at its end, the bolas. Bolas spiders release chemicals that imitate the sex pheromone of female moths. Male moths fly in searching for a mate, and the spider swings the bolas to snag them. This chemical trick was first shown in an American bolas spider by Eberhard (1977) and is reviewed by Yeargan (1994).',
stats:[['Female body','about 1.5 cm'],['Hunting','Night, with a bolas'],['Prey','Male moths'],['Egg sacs','Spindle-shaped, hung in foliage']],
range:[],
points:[[152.9,-27.5,'SE Queensland'],[151.0,-33.4,'NSW coast']],
sections:[
{h:'Fishing with a bolas',figs:['bolas'],html:`
<p>At dusk the female builds a simple horizontal line between twigs and hangs below it. She then draws out a short thread with a large, very sticky droplet at the end. When a moth comes close, she swings or whirls the bolas toward it. The glue holds the moth's scales, and the spider reels it in. A single line and blob replace an entire orb web.</p>`},
{h:'Perfume as bait',figs:['lure'],html:`
<p>Bolas spiders practise <span class="key">aggressive chemical mimicry</span>. Eberhard (1977) showed that an American bolas spider caught only male moths of particular species, which were drawn in by a scent copying their females' sex <span class="key">pheromone</span>. Yeargan (1994) reviewed later work showing that bolas spiders can target different moth species at different times of night. Australian bolas spiders such as <i>Ordgarius</i> hunt in the same way.</p>`},
{h:'Hidden by day',html:`
<p>By day the spider sits still among leaves, its knobbly, pale abdomen helping it pass as a bud or a bird dropping. Females make several large, spindle-shaped egg sacs that hang among foliage like small seed pods.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Bolas hunting',text:'Swings a sticky blob on a line.'},
{type:'Physiological',title:'Pheromone mimicry',text:'Scent copies female moths.'},
{type:'Structural',title:'Super-sticky glue',text:'Holds through moth scales.'},
{type:'Behavioural',title:'No web',text:'Saves silk and energy.'},
{type:'Structural',title:'Knobbly abdomen',text:'Camouflage among leaves.'},
{type:'Behavioural',title:'Night hunting',text:'Active when moths fly.'}
],
diagrams:[
{id:'bolas',title:'A bolas line',cap:'The spider hangs below a horizontal line and swings a single sticky droplet at approaching moths. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Bolas spider hunting">
<path class="ln" d="M60,30 L540,30"/><text x="70" y="22" class="s">Support line</text>
<path class="ln" d="M300,30 L300,80"/><ellipse cx="300" cy="92" rx="16" ry="12" class="ocf"/>
<path class="ac" d="M300,104 Q330,150 360,180" fill="none"/><circle cx="364" cy="184" r="9" class="acf"/>
<text x="210" y="96" class="o" text-anchor="end">Spider</text>
<text x="384" y="190" class="a">Sticky droplet (bolas)</text>
<text x="470" y="110" class="b" text-anchor="middle">Male moth</text>
<ellipse cx="470" cy="130" rx="16" ry="7" class="blf"/>
</svg>`},
{id:'lure',title:'A chemical lure',cap:'The spider releases a scent that imitates a female moth\'s sex pheromone, drawing males into range. After Eberhard (1977) and Yeargan (1994). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Pheromone mimicry">
<defs><marker id="bol" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Spider scent</text><text x="100" y="102" class="s" text-anchor="middle">copies female moth</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Male moth</text><text x="300" y="102" class="s" text-anchor="middle">flies upwind</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Bolas strike</text><text x="500" y="102" class="s" text-anchor="middle">moth caught</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#bol)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#bol)"/>
</svg>`}
],
terms:[
['Aggressive chemical mimicry','When a predator releases a chemical copying a signal its prey responds to, luring the prey in.'],
['Pheromone','A chemical signal released by an animal that changes the behaviour of others of its species.']
],
quiz:[
{q:'What does a bolas spider use instead of a web?',o:['A net held in its legs','A single sticky droplet on a line','A trapdoor','Nothing: it chases prey'],a:1,e:'The droplet is the bolas.'},
{q:'Why do male moths approach bolas spiders?',o:['They are attracted to light','The spider smells like a female moth','They want to eat the spider','By accident only'],a:1,e:'Eberhard (1977).'},
{q:'When do magnificent spiders hunt?',o:['Midday','At night','Only in winter','Underwater'],a:1,e:'When moths are flying.'}
],
refs:[
'Eberhard, W.G. (1977). Aggressive chemical mimicry by a bolas spider. <i>Science</i> 198: 1173–1175.',
'Yeargan, K.V. (1994). Biology of bolas spiders. <i>Annual Review of Entomology</i> 39: 81–99.'
]
});
