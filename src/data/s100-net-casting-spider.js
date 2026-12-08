SPECIES.push({
id:'net-casting-spider',name:'Rufous net-casting spider',sci:'Deinopis subrufa',group:'Spiders',family:'Deinopidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A stick-thin night hunter with giant eyes that throws a stretchy silk net over passing prey.',
summary:'Net-casting spiders hang head-down at night holding a small rectangular net between their front four legs. When an insect walks or flies past, the spider stretches the net and sweeps it over the prey. A pair of huge eyes lets them see in very dim light. Blest and Land (1977) showed these eyes have an extremely wide aperture, and Blest (1978) found the light-sensitive membranes are broken down each dawn and rebuilt each dusk.',
stats:[['Body length','~25 mm (female)'],['Large eye diameter','~1.3 mm'],['Active','Night'],['Net size','About stamp-sized, stretches several times']],
range:[[[145,-16],[146.5,-17.5],[149,-21],[152,-24.5],[153.5,-28],[153,-32],[151,-35],[149.5,-37.5],[146,-39],[144,-38],[146,-35],[148,-31],[150,-27],[148,-23],[145.5,-19]]],
sections:[
{h:'Giant eyes for dim light',figs:['eye'],html:`
<p>The two enlarged rear median eyes are among the largest simple eyes of any spider. Blest &amp; Land (1977) measured their optics and found a very low <span class="key">f-number</span> of about 0.58, meaning the lens gathers light far more efficiently than a typical camera lens. This lets a <span class="key">nocturnal</span> hunter detect prey moving against the dark background of the forest floor.</p>`},
{h:'Rebuilt every night',html:`
<p>Blest (1978) found that the light-absorbing membrane in the receptor cells of these eyes is broken down at dawn and rapidly rebuilt at dusk. The spider only needs the eyes at night, and the membrane would be damaged by bright daylight, so making it fresh each evening is an efficient way to keep sensitivity high.</p>`},
{h:'A net held in the hands',figs:['cast'],html:`
<p>The spider builds a small framework of dry silk and spins a rectangle of woolly <span class="key">cribellate silk</span>, which entangles insect bristles and legs without needing glue. It then holds the net with its front legs and waits. For walking prey it lunges down and scoops; for flying insects it flicks the net backwards over its head.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Giant eyes',text:'A very wide aperture for low light.'},
{type:'Physiological',title:'Daily membrane renewal',text:'Receptor membranes rebuilt each dusk.'},
{type:'Structural',title:'Cribellate silk',text:'Woolly silk that snags prey.'},
{type:'Behavioural',title:'Net casting',text:'Prey is scooped from below or caught overhead.'},
{type:'Behavioural',title:'Stick camouflage',text:'Rests by day looking like a twig.'},
{type:'Behavioural',title:'Night hunting',text:'Hunts in near darkness.'}
],
diagrams:[
{id:'eye',title:'More light from a wider lens',cap:'A low f-number means a wide lens relative to its focal length, so more light reaches each receptor. Values after Blest &amp; Land (1977). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Eye aperture comparison">
<circle cx="170" cy="95" r="60" class="acf"/><text x="170" y="100" class="a" text-anchor="middle">f/0.58</text><text x="170" y="180" class="s" text-anchor="middle">Net-casting spider eye</text>
<circle cx="430" cy="95" r="22" class="ocf"/><text x="430" y="135" class="o" text-anchor="middle">f/2</text><text x="430" y="180" class="s" text-anchor="middle">Typical camera lens</text>
</svg>`},
{id:'cast',title:'Two ways to cast',cap:'For walking prey the spider lunges down; for flying insects it sweeps the net backwards. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Net casting">
<defs><marker id="ncs" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M150,20 L150,60"/><rect x="125" y="70" width="50" height="34" class="ocf"/><path class="ac" d="M150,108 L150,170" marker-end="url(#ncs)"/>
<text x="150" y="200" class="s" text-anchor="middle">Lunge down</text>
<path class="ln" d="M450,20 L450,60"/><rect x="425" y="70" width="50" height="34" class="ocf"/><path class="ac" d="M480,80 Q540,40 490,20" marker-end="url(#ncs)"/>
<text x="450" y="200" class="s" text-anchor="middle">Strike backwards</text>
</svg>`}
],
terms:[
['F-number','The ratio of a lens\'s focal length to its aperture diameter; a lower value means a brighter image.'],
['Cribellate silk','Dry, woolly silk combed out from a plate-like spinning organ (the cribellum), which snags prey without glue.']
],
quiz:[
{q:'What did Blest & Land (1977) measure?',o:['Venom yield','Eye optics','Silk strength','Body temperature'],a:1,e:'An f-number of ~0.58.'},
{q:'When are the eye membranes rebuilt?',o:['At dawn','At dusk','Weekly','Never'],a:1,e:'Blest (1978).'},
{q:'How does cribellate silk catch prey?',o:['Glue droplets','Woolly fibres snag prey','Electric charge','Venom'],a:1,e:'It is dry silk.'}
],
refs:[
'Blest, A.D. &amp; Land, M.F. (1977). The physiological optics of <i>Dinopis subrufus</i> L. Koch: a fish-lens in a spider. <i>Proceedings of the Royal Society of London B</i> 196: 197–222.',
'Blest, A.D. (1978). The rapid synthesis and destruction of photoreceptor membrane by a dinopid spider: a daily cycle. <i>Proceedings of the Royal Society of London B</i> 200: 463–483.'
]
});
