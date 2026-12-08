SPECIES.push({
id:'cockatoo',name:'Sulphur-crested cockatoo',sci:'Cacatua galerita',group:'Birds',family:'Cacatuidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A loud, long-lived, big-brained parrot whose Sydney flocks have learned, and spread, the trick of opening wheelie bins.',
summary:'Sulphur-crested cockatoos are large white parrots of eastern and northern Australia, now common in cities. They live in noisy flocks, roost communally, nest in tree hollows and can live for decades. Their strong beaks, dexterous feet and large brains make them flexible foragers, and in Sydney they have developed a socially learned "culture" of opening household rubbish bins.',
stats:[['Length','~45–50 cm'],['Mass','~0.8–1 kg'],['Lifespan','decades; 40+ years'],['Nest','tree hollow']],
range:[[[142.5,-10.8],[145.3,-15],[146.3,-19],[149.5,-21.8],[153.2,-25.3],[153.6,-28.5],[152.5,-32.5],[150.5,-35.5],[149.9,-37.5],[147.5,-37.9],[145,-38.4],[141,-38.1],[139.5,-36],[138.5,-34.8],[140.5,-34],[143,-34.5],[145,-32],[147,-28],[147,-24],[144,-20],[140,-18],[137.7,-16.3],[135.6,-15],[136.6,-11.8],[132.5,-11.3],[130.3,-12.4],[129.6,-14.8],[127.8,-14],[125,-15.2],[124,-17],[127,-18.5],[131,-17],[136,-17.8],[140.6,-17.4],[141.6,-12.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'A beak and foot toolkit',figs:['beak'],html:`
<p>The cockatoo\'s hooked upper beak is powerful enough to crack hard seeds and nuts and to strip bark and chew wood. The lower beak works against it like a chisel, and a thick, muscular tongue manipulates food. Parrots have a hinged upper jaw (<span class="key">cranial kinesis</span>) that increases gape and force.</p>
<p>Parrot feet are <span class="key">zygodactyl</span>: two toes point forward and two backward. This gives a strong, pincer-like grip, and cockatoos routinely hold food up to the beak with one foot, much as we use a hand. Most individuals consistently favour one foot, a form of <span class="key">lateralisation</span>.</p>`},
{h:'A culture of bin opening',figs:['culture'],html:`
<p>Opening a wheelie bin requires a sequence of actions: the bird uses its beak to prise up the lid, walks along the edge to push it open, and then flips it back. Klump and colleagues (2021) combined community science reports with direct observation in Sydney. Bin opening spread from 3 suburbs to 44 within a few years, mainly to neighbouring suburbs, the pattern expected if birds learn by watching others (<span class="key">social learning</span>) rather than each inventing it independently. Birds in different areas used slightly different techniques, so local "styles" formed, a sign of <span class="key">animal culture</span>.</p>`},
{h:'Flocks, sentinels and long lives',html:`
<p>Cockatoos forage in flocks, often on the ground. Some birds perch in trees above the flock and give harsh alarm screeches when a predator appears, a <span class="key">sentinel</span> system that lets the rest feed more safely. Large, long-lived birds with complex social lives tend to have large forebrains relative to body size, and parrots and corvids are among the most cognitively flexible birds studied.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Breeding and hollows',html:`
<p>Pairs nest in hollows in large old trees, especially eucalypts, laying about two eggs. Suitable hollows take a century or more to form, so tree clearing limits breeding sites for cockatoos and many other hollow-dependent animals.</p>`}
],
adaptations:[
{type:'Structural',title:'Powerful hooked beak',text:'Cracks seeds and nuts and strips wood.'},
{type:'Structural',title:'Zygodactyl feet',text:'Two toes forward and two back give a hand-like grip.'},
{type:'Behavioural',title:'Social learning',text:'New foraging skills, such as bin opening, spread through the population.'},
{type:'Behavioural',title:'Sentinel behaviour',text:'Lookouts warn foraging flocks of predators.'},
{type:'Behavioural',title:'Lateralised foot use',text:'Most birds consistently favour one foot for handling food.'},
{type:'Structural',title:'Large forebrain',text:'Supports flexible problem solving.'}
],
diagrams:[
{id:'beak',title:'Zygodactyl foot and hooked beak',cap:'Two toes forward and two back give a pincer grip; the hooked upper beak works against the chisel-like lower beak. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Cockatoo foot and beak">
<path d="M90,70 Q170,40 200,110 Q170,95 150,110 Q130,120 110,110 Z" class="lnf"/><path d="M115,112 Q150,150 180,120 Q160,140 120,128 Z" class="ocf"/>
<text x="210" y="80" class="h">Hooked upper beak</text><text x="210" y="140" class="o">Chisel-like lower beak</text>
<circle cx="440" cy="150" r="14" class="acf"/>
<path class="ln" d="M440,150 L400,100 M440,150 L470,96 M440,150 L405,205 M440,150 L480,206" stroke-width="5"/>
<text x="500" y="100" class="a">2 toes forward</text><text x="500" y="210" class="a">2 toes back</text>
<text x="440" y="246" class="s" text-anchor="middle">Zygodactyl foot</text>
</svg>`},
{id:'culture',title:'Spread of bin opening in Sydney',cap:'Bin opening was first reported in 3 suburbs and spread to 44, mostly to neighbouring suburbs, consistent with social learning. Simplified from Klump et al. (2021). Schematic map, not to scale.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Spread of bin opening">
${Array.from({length:42},(_,i)=>{const c=i%7,r=Math.floor(i/7);const d=Math.hypot(c-3,r-2.5);const cls=d<1.2?'ocf':d<2.4?'acf':d<3.3?'blf':'lnf';return `<rect x="${130+c*50}" y="${20+r*36}" width="44" height="30" rx="6" class="${cls}"/>`}).join('')}
<text x="20" y="60" class="o">Origin</text><text x="20" y="110" class="a">Early spread</text><text x="20" y="160" class="b">Later</text><text x="20" y="210" class="s">Not yet</text>
<text x="480" y="250" class="s" text-anchor="middle">suburbs</text>
</svg>`}
],
terms:[
['Cranial kinesis','Movement between bones of the skull, such as the hinged upper jaw of parrots.'],
['Zygodactyl','Having two toes pointing forward and two backward.'],
['Lateralisation','Consistent preference for using one side of the body or brain for a task.'],
['Social learning','Learning by observing or interacting with other individuals.'],
['Animal culture','Behaviour shared within a group and maintained by social learning, which may differ between groups.'],
['Sentinel','An individual that watches for predators while others feed, and warns them.']
],
quiz:[
{q:'What foot arrangement do cockatoos have?',o:['Three forward, one back','Zygodactyl: two forward, two back','All four forward','Webbed'],a:1,e:'A pincer-like grip.'},
{q:'How did bin opening spread in Sydney?',o:['Each bird invented it independently','Mainly by social learning between neighbouring suburbs','Through genes','It did not spread'],a:1,e:'From 3 to 44 suburbs (Klump et al. 2021).'},
{q:'What is a sentinel in a cockatoo flock?',o:['The oldest bird','A lookout that warns of predators','The leader of migration','A nest guard'],a:1,e:'Sentinels perch above the feeding flock.'},
{q:'Why does tree clearing limit cockatoo breeding?',o:['They nest on the ground','Large hollows take a century or more to form','They eat leaves','They need dead grass'],a:1,e:'Hollows form only in old trees.'}
],
refs:[
'Klump, B.C., Martin, J.M., Wild, S., Hörsch, J.K., Major, R.E. &amp; Aplin, L.M. (2021). Innovation and geographic spread of a complex foraging culture in an urban parrot. <i>Science</i> 373: 456–460.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4: Parrots to Dollarbird. Oxford University Press.',
'Gibbons, P. &amp; Lindenmayer, D. (2002). <i>Tree Hollows and Wildlife Conservation in Australia</i>. CSIRO Publishing.'
]
});
