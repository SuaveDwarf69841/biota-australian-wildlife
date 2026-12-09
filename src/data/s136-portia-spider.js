SPECIES.push({
id:'portia-spider',name:'Portia jumping spider',sci:'Portia fimbriata',group:'Spiders',family:'Salticidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A tiny spider that hunts other spiders by faking signals in their webs and planning detours.',
summary:'Portia fimbriata is a small jumping spider found in the rainforests of north Queensland and elsewhere in the tropics. It looks like a scrap of leaf litter, yet it is a specialist hunter of other spiders. Jackson and colleagues found that Portia invades webs and plucks the silk to imitate trapped insects or courting males, luring the resident spider within reach. It can also plan long detours to reach prey it cannot see on the way.',
stats:[['Body length','about 5–10 mm'],['Diet','Mainly other spiders'],['Vision','Very sharp principal eyes'],['Habitat','Rainforest, Wet Tropics']],
range:[],
points:[[145.8,-16.9,'Wet Tropics, Qld']],
sections:[
{h:'Faking signals in a web',figs:['pluck'],html:`
<p>Web-building spiders read vibrations in their silk to tell prey from danger. Portia exploits this with <span class="key">aggressive mimicry</span>: it plucks and taps the web to produce signals the resident spider treats as prey or a mate. Jackson and Wilcox (1998) described how Portia tries different signals and keeps using the ones that draw the spider closer, adjusting to each kind of victim.</p>`},
{h:'Planning a detour',figs:['detour'],html:`
<p>Portia often approaches prey by an indirect route, climbing away from the target and losing sight of it for a time before arriving from above. Jackson and Pollard (1996) reviewed experiments showing that Portia scans a scene with its <span class="key">principal eyes</span>, chooses a route, and follows it even when the prey is out of view. For an animal with a brain far smaller than a pinhead, this is remarkable route planning.</p>`},
{h:'Hiding in plain sight',html:`
<p>Portia's body is fringed with tufts of hair and coloured like dead leaves, and it moves slowly and jerkily when it walks. These traits make it hard to recognise as a spider. That helps it get close to dangerous prey, which may themselves be predators of jumping spiders.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Web plucking',text:'Fakes prey or mate signals.'},
{type:'Behavioural',title:'Trial-and-error signals',text:'Keeps signals that work.'},
{type:'Behavioural',title:'Detours',text:'Plans routes to unseen prey.'},
{type:'Structural',title:'Principal eyes',text:'High-resolution vision.'},
{type:'Structural',title:'Leaf-litter disguise',text:'Hairy, tufted, cryptic body.'},
{type:'Behavioural',title:'Choppy walk',text:'Slow movement that hides its outline.'}
],
diagrams:[
{id:'pluck',title:'Luring by aggressive mimicry',cap:'Portia plucks the web, the resident spider reads the signal as prey, and approaches. After Jackson &amp; Wilcox (1998). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Aggressive mimicry sequence">
<defs><marker id="ptj" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Portia plucks</text><text x="100" y="102" class="s" text-anchor="middle">fake vibrations</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Web owner</text><text x="300" y="102" class="s" text-anchor="middle">reads "prey"</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Approaches</text><text x="500" y="102" class="s" text-anchor="middle">into striking range</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#ptj)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#ptj)"/>
</svg>`},
{id:'detour',title:'A detour route',cap:'Portia leaves the direct line, loses sight of the prey, and arrives from above. After Jackson &amp; Pollard (1996). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Detour route">
<defs><marker id="ptk" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<circle cx="80" cy="170" r="12" class="ocf"/><text x="80" y="205" class="o" text-anchor="middle">Portia</text>
<circle cx="500" cy="150" r="12" class="blf"/><text x="500" y="185" class="b" text-anchor="middle">Prey</text>
<path class="ln" d="M100,170 L480,152" stroke-dasharray="6 6"/><text x="290" y="185" class="s" text-anchor="middle">direct path blocked</text>
<path class="ac" d="M85,155 Q120,40 300,40 Q470,40 498,132" fill="none" marker-end="url(#ptk)"/>
<text x="300" y="30" class="a" text-anchor="middle">Prey out of sight on the way</text>
</svg>`}
],
terms:[
['Aggressive mimicry','When a predator imitates a signal its prey responds to, to lure the prey closer.']
],
quiz:[
{q:'What does Portia mainly eat?',o:['Leaves','Other spiders','Nectar','Fish'],a:1,e:'It is a specialist spider hunter.'},
{q:'How does Portia lure web-building spiders?',o:['With a sticky lure','By plucking the web to fake signals','By spinning its own web','By chemical scent only'],a:1,e:'Aggressive mimicry.'},
{q:'What is unusual about Portia\'s detours?',o:['It never takes them','It keeps going even when prey is out of sight','It only walks in straight lines','It jumps randomly'],a:1,e:'Jackson &amp; Pollard (1996).'}
],
refs:[
'Jackson, R.R. &amp; Wilcox, R.S. (1998). Spider-eating spiders. <i>American Scientist</i> 86: 350–357.',
'Jackson, R.R. &amp; Pollard, S.D. (1996). Predatory behavior of jumping spiders. <i>Annual Review of Entomology</i> 41: 287–308.'
]
});
