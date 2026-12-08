SPECIES.push({
id:'tawny-frogmouth',name:'Tawny frogmouth',sci:'Podargus strigoides',group:'Birds',family:'Podargidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A night bird that freezes into a broken branch by day and drops its body temperature on cold winter nights.',
summary:'The tawny frogmouth is a widespread nocturnal bird found across almost all of Australia, in forests, woodlands and suburbs. Often mistaken for an owl, it is not closely related to owls. It catches prey with a huge, wide beak rather than with its feet, is a master of camouflage, and is one of the few birds known to use torpor.',
stats:[['Length','~35–50 cm'],['Mass','~300–600 g'],['Clutch','2–3 eggs'],['Torpor Tb','down to ~29 °C']],
range:[[[113.5,-22],[114.5,-26],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.3,-17],[139,-17.4],[136,-15],[136.8,-12],[132,-11.3],[129.5,-14.7],[126.5,-14],[122.5,-17],[120,-19.8],[117,-20.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'Hiding in plain sight',figs:['pose'],html:`
<p>By day, frogmouths roost on branches in the open. When disturbed, they adopt a <span class="key">cryptic posture</span>: they stretch upward, point the beak to the sky, flatten their feathers, narrow their eyes to slits and stay perfectly still. Mottled grey and brown plumage streaked like bark completes the disguise, so the bird looks like a broken branch stub. This is another example of <span class="key">masquerade</span>.</p>`},
{h:'A wide-mouthed hunter',html:`
<p>Frogmouths are sit-and-wait predators. They perch low and watch for insects, spiders, worms, snails, frogs and small mammals on the ground, then drop down and seize them with the broad, hooked beak. Unlike owls, they do not catch prey with their feet, which are relatively weak. Bristle-like feathers around the beak may protect the eyes and help sense prey.</p>`},
{h:'Torpor in a large bird',figs:['torpor'],html:`
<p>Torpor is common in small mammals and some small birds, but was thought unusual in birds as large as 500 g. Körtner, Brigham and Geiser (2000) used temperature transmitters on free-living tawny frogmouths in winter in the New England Tablelands of New South Wales. On cold nights, birds often allowed body temperature to fall from a normal 38–40 °C to as low as about 29 °C, in bouts lasting about seven hours at night, followed by shorter bouts around dawn. The birds often rewarmed partly by basking in the morning sun.</p>
<p>Because insects are scarce on cold winter nights, lowering metabolic rate saves substantial energy. The study changed views on how widespread <span class="key">daily torpor</span> is among birds.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding',html:`
<p>Frogmouth pairs often stay together for years and defend a territory. They build a flimsy platform of sticks in a tree fork and both parents share incubation and care of the chicks; males often incubate by day.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Cryptic branch posture',text:'Stretches, points beak up and freezes to resemble a broken branch.'},
{type:'Structural',title:'Bark-patterned plumage',text:'Mottled grey and brown feathers blend with tree bark.'},
{type:'Structural',title:'Wide, hooked beak',text:'Seizes ground prey in a pounce.'},
{type:'Physiological',title:'Daily torpor',text:'Body temperature drops to about 29 °C on cold winter nights.'},
{type:'Behavioural',title:'Sun basking',text:'Uses the morning sun to help rewarm after torpor.'},
{type:'Behavioural',title:'Sit-and-wait hunting',text:'Watches from a low perch and drops onto prey.'}
],
diagrams:[
{id:'pose',title:'Resting versus cryptic posture',cap:'Left: relaxed roosting posture. Right: when alarmed, the frogmouth stretches upward with its beak pointing skyward and freezes, resembling a broken branch. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Frogmouth cryptic posture">
<line class="ln" x1="40" y1="210" x2="260" y2="210" stroke-width="8"/><line class="ln" x1="340" y1="210" x2="560" y2="210" stroke-width="8"/>
<ellipse cx="150" cy="160" rx="42" ry="48" class="ocf"/><circle cx="150" cy="108" r="28" class="ocf"/><path d="M178,112 L196,118 L178,124 Z" class="lnf"/>
<path d="M450,206 C420,160 430,80 445,40 L455,40 C470,80 480,160 450,206 Z" class="ocf"/><path d="M445,40 L450,18 L455,40 Z" class="lnf"/>
<line x1="440" y1="66" x2="448" y2="66" stroke="#fff" stroke-width="1.5"/>
<text x="150" y="240" class="s" text-anchor="middle">Relaxed roost</text><text x="450" y="240" class="o" text-anchor="middle">Alarmed: "broken branch"</text>
<text x="490" y="60" class="s">eyes narrowed</text><text x="490" y="30" class="s">beak skyward</text>
</svg>`},
{id:'torpor',title:'A winter night in torpor',cap:'Body temperature of a free-living tawny frogmouth on a cold winter night (schematic): a long night bout of torpor and a shorter dawn bout, with passive rewarming in the sun. Based on Körtner et al. (2000).',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Frogmouth torpor curve">
<line class="ln" x1="60" y1="210" x2="560" y2="210"/><line class="ln" x1="60" y1="30" x2="60" y2="210"/>
<path d="M60,60 L120,62 C150,70 170,160 200,165 L330,168 C350,165 360,70 380,66 L400,66 C420,72 430,130 450,132 L480,130 C500,120 510,70 530,62 L560,60" class="ac" fill="none" stroke-width="3"/>
<text x="70" y="50" class="a">~38 °C</text><text x="265" y="190" class="o" text-anchor="middle">Night torpor ~7 h, ~29 °C</text>
<text x="465" y="152" class="o" text-anchor="middle">Dawn bout</text>
<text x="60" y="234" class="s">Dusk</text><text x="380" y="234" class="s" text-anchor="middle">Dawn</text><text x="560" y="234" class="s" text-anchor="end">Midday</text>
</svg>`}
],
terms:[
['Cryptic posture','A body position that enhances camouflage.'],
['Daily torpor','Torpor lasting less than a day, usually a few hours, with daily foraging in between.']
],
quiz:[
{q:'How does a frogmouth avoid detection by day?',o:['Hides in a burrow','Freezes in a branch-like posture','Flies away','Changes colour'],a:1,e:'Cryptic posture and masquerade.'},
{q:'How does a frogmouth catch prey?',o:['With its talons','With its wide beak after dropping from a perch','By hawking insects at height','By filter feeding'],a:1,e:'Unlike owls, it does not use its feet.'},
{q:'How low did frogmouth body temperature fall during winter torpor?',o:['~10 °C','~20 °C','~29 °C','~36 °C'],a:2,e:'Körtner et al. (2000).'},
{q:'Why was this torpor study important?',o:['Torpor was thought unusual in birds this large','It found frogmouths hibernate for months','It showed frogmouths migrate','It showed they are owls'],a:0,e:'It showed daily torpor in a ~500 g bird.'}
],
refs:[
'Körtner, G., Brigham, R.M. &amp; Geiser, F. (2000). Winter torpor in a large bird. <i>Nature</i> 407: 318.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4: Parrots to Dollarbird. Oxford University Press.'
]
});
