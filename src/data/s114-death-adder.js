SPECIES.push({
id:'death-adder',name:'Northern death adder',sci:'Acanthophis praelongus',group:'Reptiles',family:'Elapidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A stout venomous ambusher that wriggles a worm-like tail tip to lure lizards within striking range.',
summary:'Death adders are short, thick-bodied elapid snakes that lie buried in leaf litter and wait for prey. They wriggle the pale tip of the tail like a small worm or insect larva. Hagman, Phillips and Shine (2008) filmed captive northern death adders and showed that lure movement was essential to attract lizards, that small lures worked better than large ones, and that adders lured more vigorously for lizards than for frogs.',
stats:[['Length','~40–70 cm'],['Strike','Among the fastest of snakes'],['Prey','Lizards, frogs, small mammals'],['Hunting mode','Ambush with lure']],
range:[[[122.5,-17],[125,-14.5],[129,-14.5],[131,-12],[136,-12],[136,-16],[140,-17.5],[142,-11],[143.5,-13.5],[145.5,-16],[146,-19],[143,-20],[139,-19.5],[134,-18],[128,-17.5],[124,-18.5]]],
sections:[
{h:'A worm on the tail',figs:['lure'],html:`
<p>The death adder hides with its tail tip close to its head and twitches it in small movements. This is <span class="key">caudal luring</span>. Hagman et al. (2008) found that lizards approached moving lures but ignored still ones, and that smaller lures attracted lizards better than large ones. Adders lured more strongly when lizards were present than when frogs were, and lizards were more likely to approach, so luring is mainly a tool for catching lizards.</p>`},
{h:'Built for ambush',figs:['strike'],html:`
<p>As a sit-and-wait predator, the death adder can stay still in leaf litter for days. Its banded, mottled colour blends with litter, and its short, heavy body stores energy for a very fast strike. This <span class="key">ambush predation</span> uses little energy, which suits a snake that may eat only occasionally.</p>`},
{h:'Venom and threats',html:`
<p>Death adders have long front fangs and potent neurotoxic venom that quickly immobilises prey. Because they eat frogs, northern death adders have declined in places where cane toads arrived, as toads are toxic when eaten.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Caudal luring',text:'Wriggles tail tip to attract prey.'},
{type:'Structural',title:'Pale tail tip',text:'Resembles a worm or larva.'},
{type:'Behavioural',title:'Ambush hunting',text:'Waits hidden in leaf litter.'},
{type:'Structural',title:'Camouflage bands',text:'Blends with litter.'},
{type:'Structural',title:'Stout body',text:'Powers a fast strike.'},
{type:'Physiological',title:'Neurotoxic venom',text:'Rapidly immobilises prey.'}
],
diagrams:[
{id:'lure',title:'What makes a good lure',cap:'Lizards approached moving lures, preferred smaller lures, and adders lured more for lizards than for frogs. After Hagman et al. (2008). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Lure effectiveness">
<rect x="20" y="40" width="170" height="60" rx="10" class="acf"/><text x="105" y="76" class="a" text-anchor="middle">Moving lure</text>
<rect x="215" y="40" width="170" height="60" rx="10" class="acf"/><text x="300" y="76" class="a" text-anchor="middle">Small lure</text>
<rect x="410" y="40" width="170" height="60" rx="10" class="acf"/><text x="495" y="76" class="a" text-anchor="middle">Lizard prey</text>
<text x="105" y="130" class="s" text-anchor="middle">still lure ignored</text><text x="300" y="130" class="s" text-anchor="middle">beats large lure</text><text x="495" y="130" class="s" text-anchor="middle">more luring than frogs</text>
</svg>`},
{id:'strike',title:'Lying in wait',cap:'Head and lure tail are held close together so prey drawn to the lure is within striking range. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Ambush posture">
<path class="ln" d="M20,170 L580,170"/>
<path class="ocf" d="M200,150 Q160,100 230,90 Q330,80 360,120 Q380,150 300,155 Q240,160 250,130"/>
<circle cx="372" cy="128" r="10" class="ocf"/>
<path class="ac" d="M196,148 Q186,128 176,144 Q166,160 156,140" stroke-width="3"/>
<text x="176" y="110" class="a" text-anchor="middle">Wriggling tail tip</text>
<text x="420" y="132" class="o">Head</text>
</svg>`}
],
terms:[
['Caudal luring','Moving the tail tip to imitate a small animal, drawing prey close enough to strike.']
],
quiz:[
{q:'What is caudal luring?',o:['Shedding the tail','Wriggling the tail tip to attract prey','Rattling','Using the tail to climb'],a:1,e:'Hagman et al. (2008).'},
{q:'Which lures attracted lizards best?',o:['Large still lures','Small moving lures','Bright red lures','No lure'],a:1,e:'Movement was essential.'},
{q:'Which prey is luring mainly for?',o:['Frogs','Lizards','Birds','Fish'],a:1,e:'Lizards approached more often.'}
],
refs:[
'Hagman, M., Phillips, B.L. &amp; Shine, R. (2008). Tails of enticement: caudal luring by an ambush-foraging snake (<i>Acanthophis praelongus</i>, Elapidae). <i>Functional Ecology</i> 22: 1134–1139.',
'Wilson, S. &amp; Swan, G. (2017). <i>A Complete Guide to Reptiles of Australia</i>, 5th edn. Reed New Holland, Sydney.'
]
});
