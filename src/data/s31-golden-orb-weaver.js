SPECIES.push({
id:'golden-orb-weaver',name:'Golden orb-weavers',sci:'Trichonephila (e.g. T. plumipes, T. edulis)',group:'Spiders',family:'Araneidae (Nephilinae)',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'Builders of huge, golden, semi-permanent webs from some of the toughest silk in nature, with tiny males that risk being eaten.',
summary:'Golden orb-weavers are large, long-legged spiders that build big, strong orb webs with a golden tint, often a metre or more across, in forests, woodlands and gardens. Females are many times larger than males. They are widespread in Australia and are harmless to people. Their silk and their mating systems are classic subjects in spider biology.',
stats:[['Female body','~2.5–4 cm'],['Male body','~0.5 cm'],['Web','often ~1 m across'],['Silk colour','golden yellow']],
range:[[[113.6,-22],[114.5,-26],[115,-31.5],[115.3,-34.3],[118,-35],[121,-33.9],[116.7,-31.5],[116.5,-28.5],[117,-21],[121,-19.8],[124,-16.4],[128,-14.8],[130.4,-12],[136.6,-12],[135.8,-15],[139.5,-17.4],[141.5,-12.6],[142.5,-10.7],[145.3,-15],[146.3,-19],[149.5,-21.8],[153.2,-25.3],[153.6,-28.5],[152.5,-32.5],[150.5,-35.5],[149.9,-37.5],[147.5,-37.9],[145,-38.4],[143.8,-37.6],[146.5,-36.8],[148.6,-34.5],[149.3,-30],[148.5,-26],[146,-22],[143,-19.5],[140,-19.8],[136,-17.5],[131,-17.5],[126,-18.5],[121.5,-21.5],[117.5,-23],[115,-23.5]]],
sections:[
{h:'An engineered trap',figs:['web'],html:`
<p>An orb web is built from several different silks, each made by a different set of <span class="key">silk glands</span> and spun through spigots on the <span class="key">spinnerets</span>. The frame and radial threads, and the dragline the spider hangs from, are <span class="key">major ampullate silk</span>: very strong and tough. The capture spiral is a stretchy flagelliform silk coated with sticky, glue-like droplets from the aggregate glands. Strong radials absorb the impact of a flying insect; the elastic, sticky spiral holds it.</p>
<p>Spider silk starts as a liquid protein solution (dope) stored in the gland. As it flows down a narrowing, tapering duct, water is removed, the pH falls and the protein molecules are aligned and drawn into a solid fibre, a process Vollrath and Knight (2001) compared to industrial liquid-crystal spinning. The result can absorb more energy before breaking than steel or Kevlar of the same weight.</p>
<p>Golden orb-weavers usually leave their webs up for long periods, repairing rather than rebuilding them, and the web often has an extra barrier network of threads on one or both sides that may protect against birds and other predators. The golden colour comes from pigments in the silk and may attract insects in sunlit patches or camouflage the web in shade.</p>`},
{h:'Giant females, tiny males',figs:['dimorphism'],html:`
<p>Golden orb-weavers show extreme <span class="key">sexual size dimorphism</span>: females can weigh well over 100 times as much as males. Several males often wait on a female\'s web. Because males are so small, the female often ignores them, and they can approach to mate while she is feeding.</p>
<p>Some females kill and eat a male during or after mating, a behaviour called <span class="key">sexual cannibalism</span>. In <i>T. plumipes</i>, Elgar and Fahey (1996) found that cannibalism was frequent and that smaller males were more likely to survive mating. Males often break off parts of their copulatory organs (palps) inside the female, which can act as a <span class="key">mating plug</span> that reduces the success of later rivals.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Venom and life cycle',html:`
<p>Golden orb-weavers use venom to subdue insects caught in the web, sometimes wrapping them in silk first. Bites to people are rare and cause only mild local pain. In southern Australia, females mature in late summer and autumn, lay eggs in silk-covered sacs and die with the onset of winter; the spiderlings hatch in spring.</p>`}
],
adaptations:[
{type:'Structural',title:'Multiple silk glands',text:'Different glands produce frame, capture and wrapping silks with different properties.'},
{type:'Physiological',title:'Controlled silk spinning',text:'Water removal and pH change in the duct turn liquid protein into a tough fibre.'},
{type:'Structural',title:'Large, durable orb web',text:'A strong, semi-permanent trap with protective barrier threads.'},
{type:'Behavioural',title:'Web repair',text:'Repairing rather than replacing the web saves silk protein and energy.'},
{type:'Structural',title:'Tiny males',text:'Small size lets males approach females with less risk of being noticed.'},
{type:'Behavioural',title:'Mating plugs',text:'Broken palps left in the female reduce sperm competition.'}
],
diagrams:[
{id:'web',title:'Different silks in an orb web',cap:'Strong major ampullate silk forms the frame, radii and dragline. A stretchy, sticky capture spiral holds prey. Schematic.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Orb web silk types">
<g transform="translate(190,150)">
<polygon points="-140,-120 140,-130 150,120 -150,125" fill="none" stroke="var(--oc)" stroke-width="2.5"/>
${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return `<line x1="0" y1="0" x2="${(Math.cos(a)*125).toFixed(1)}" y2="${(Math.sin(a)*115).toFixed(1)}" stroke="var(--oc)" stroke-width="1.5"/>`}).join('')}
${[30,50,70,90,108].map(r=>`<ellipse cx="0" cy="0" rx="${r}" ry="${r*0.92}" fill="none" stroke="#3ef0c8" stroke-dasharray="1 4" stroke-width="2.5"/>`).join('')}
<circle r="10" class="lnf"/></g>
<text x="370" y="60" class="o">Frame and radii</text><text x="370" y="78" class="s">major ampullate silk: strong</text>
<text x="370" y="130" class="a">Capture spiral</text><text x="370" y="148" class="s">flagelliform silk + glue droplets</text>
<text x="370" y="200" class="h">Hub</text><text x="370" y="218" class="s">spider rests here</text>
</svg>`},
{id:'dimorphism',title:'Sexual size dimorphism',cap:'Female and male golden orb-weavers drawn to the same scale. The male is a tiny fraction of the female\'s mass. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Female and male size comparison">
<g transform="translate(200,130)"><ellipse cx="0" cy="30" rx="34" ry="56" class="ocf"/><ellipse cx="0" cy="-40" rx="20" ry="18" class="lnf"/>
${[-1,1].map(s=>[[-50,-110],[-30,-60],[10,-30],[40,10]].map(([y1,y2],i)=>`<path class="ln" d="M${s*14},${-40+i*8} L${s*(60+i*10)},${y1} L${s*(80+i*20)},${y2+i*30}"/>`).join('')).join('')}</g>
<g transform="translate(420,150)"><ellipse cx="0" cy="4" rx="5" ry="8" class="blf"/><ellipse cx="0" cy="-8" rx="4" ry="4" class="lnf"/>
${[-1,1].map(s=>`<path class="ln" d="M${s*3},-8 L${s*12},-16 L${s*16},-4"/><path class="ln" d="M${s*3},-4 L${s*12},4 L${s*16},14"/>`).join('')}</g>
<text x="200" y="250" class="o" text-anchor="middle">Female</text><text x="420" y="250" class="b" text-anchor="middle">Male</text>
<text x="420" y="110" class="s" text-anchor="middle">same scale</text>
</svg>`}
],
terms:[
['Silk glands','Abdominal glands that produce liquid silk protein; spiders have several types for different silks.'],
['Spinnerets','Finger-like organs at the tip of a spider\'s abdomen bearing the spigots through which silk emerges.'],
['Major ampullate silk','The strong, tough silk used for draglines and web frames and radii.'],
['Sexual size dimorphism','A difference in body size between males and females of the same species.'],
['Sexual cannibalism','A female killing and eating a male before, during or after mating.'],
['Mating plug','Material left in the female\'s genital opening after mating that hinders later males.']
],
quiz:[
{q:'Which silk forms the strong frame and radii of an orb web?',o:['Flagelliform silk','Major ampullate silk','Aggregate glue','Wrapping silk'],a:1,e:'Major ampullate silk is strong and tough.'},
{q:'How does liquid silk become a solid fibre?',o:['Exposure to air only','Water removal, pH drop and molecular alignment in the duct','Heating','Chewing'],a:1,e:'Controlled processing in the tapering duct (Vollrath & Knight 2001).'},
{q:'In T. plumipes, which males were more likely to survive mating?',o:['Larger males','Smaller males','Older males','Males without palps'],a:1,e:'Elgar & Fahey (1996).'},
{q:'What is a mating plug?',o:['A web repair','Material left in the female that hinders rival males','A silk egg sac','A type of venom'],a:1,e:'Broken male palps can act as plugs.'}
],
refs:[
'Vollrath, F. &amp; Knight, D.P. (2001). Liquid crystalline spinning of spider silk. <i>Nature</i> 410: 541–548.',
'Elgar, M.A. &amp; Fahey, B.F. (1996). Sexual cannibalism, competition, and size dimorphism in the orb-weaving spider <i>Nephila plumipes</i> Latreille (Araneae: Araneoidea). <i>Behavioral Ecology</i> 7: 195–198.',
'Foelix, R.F. (2011). <i>Biology of Spiders</i>, 3rd edn. Oxford University Press.',
'Australian Museum. Golden orb-weaving spiders, <i>Trichonephila</i> species (fact sheet).'
]
});
