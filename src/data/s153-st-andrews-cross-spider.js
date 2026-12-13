SPECIES.push({
id:'st-andrews-cross-spider',name:'St Andrew\'s cross spider',sci:'Argiope keyserlingi',group:'Spiders',family:'Araneidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'An orb-weaver that sits in a bright silk X, a decoration that glows to insect eyes.',
summary:'The St Andrew\'s cross spider is a striped orb-weaving spider common in gardens and bushland of eastern Australia. The female rests head-down at the centre of her web, legs held in pairs along four zig-zag bands of white silk that form an X. These bands are called web decorations or stabilimenta. They reflect ultraviolet light strongly (Craig and Bernard 1990), and Herberstein (2000) found that webs with decorations caught more prey than webs without.',
stats:[['Female body','about 1.5 cm'],['Male','Much smaller'],['Web','Orb with X-shaped decoration'],['Diet','Flying insects']],
range:[],
points:[[152.9,-27.5,'SE Queensland'],[151.2,-33.8,'Sydney region'],[145.0,-37.8,'Victoria']],
sections:[
{h:'A silk X',figs:['web'],html:`
<p>Each decoration band is a dense zig-zag of white silk. A web may have one, two, three or four arms of the cross, and some have none. The spider sits at the centre with her legs paired up along the arms, so her body and the decoration blend into a single X shape. Silk decorations of this kind are called <span class="key">stabilimenta</span>.</p>`},
{h:'Glowing to insects',figs:['uv'],html:`
<p>Many flying insects are drawn to ultraviolet light, which flowers and open sky reflect. Craig and Bernard (1990) showed that decorations of <i>Argiope</i> reflect ultraviolet light strongly, and suggested this lures insects toward the web. Herberstein (2000) tested this in the field with <i>Argiope keyserlingi</i> and found that decorated webs caught more prey. The decoration may also warn birds not to fly through the web.</p>`},
{h:'Small males',html:`
<p>Males are tiny compared with females. They approach a female's web carefully and pluck the silk to signal before mating. Because females are large and predatory, males risk being eaten, and many mate only once or twice in their short lives.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Web decorations',text:'Zig-zag silk bands in an X.'},
{type:'Structural',title:'UV-reflecting silk',text:'Attracts flying insects.'},
{type:'Behavioural',title:'Leg pairing',text:'Legs held along the decoration.'},
{type:'Behavioural',title:'Orb web',text:'Sticky spiral catches flyers.'},
{type:'Behavioural',title:'Courtship plucking',text:'Males signal on the web.'},
{type:'Structural',title:'Striped body',text:'Bright bands on the abdomen.'}
],
diagrams:[
{id:'web',title:'Spider in a decorated web',cap:'The spider rests at the hub with legs paired along four zig-zag silk bands. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="St Andrew's cross web">
<circle cx="300" cy="110" r="95" class="ln" fill="none"/><circle cx="300" cy="110" r="60" class="ln" fill="none"/>
<path class="ac" d="M240,50 L255,65 L250,70 L265,85 L260,90 L280,100" fill="none"/>
<path class="ac" d="M360,50 L345,65 L350,70 L335,85 L340,90 L320,100" fill="none"/>
<path class="ac" d="M240,170 L255,155 L250,150 L265,135 L260,130 L280,120" fill="none"/>
<path class="ac" d="M360,170 L345,155 L350,150 L335,135 L340,130 L320,120" fill="none"/>
<ellipse cx="300" cy="110" rx="10" ry="16" class="ocf"/>
<text x="420" y="60" class="a">Decoration band</text>
<text x="420" y="115" class="o">Spider at hub</text>
<text x="420" y="170" class="s">Orb web</text>
</svg>`},
{id:'uv',title:'What the decorations do',cap:'Decorations reflect ultraviolet light that attracts insects, and decorated webs caught more prey. After Craig &amp; Bernard (1990) and Herberstein (2000). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Web decorations attract prey">
<defs><marker id="sax" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">UV-bright silk</text><text x="100" y="102" class="s" text-anchor="middle">decoration</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Insects drawn in</text><text x="300" y="102" class="s" text-anchor="middle">like to a flower</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">More prey</text><text x="500" y="102" class="s" text-anchor="middle">caught</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#sax)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#sax)"/>
</svg>`}
],
terms:[
['Stabilimenta','Conspicuous silk decorations that some orb-weaving spiders add to their webs.']
],
quiz:[
{q:'What shape do the St Andrew\'s cross spider\'s decorations usually make?',o:['A circle','An X','A spiral only','A square'],a:1,e:'Up to four zig-zag arms.'},
{q:'What kind of light do the decorations reflect strongly?',o:['Infrared','Ultraviolet','Red only','None'],a:1,e:'Craig &amp; Bernard (1990).'},
{q:'What did Herberstein (2000) find about decorated webs?',o:['They caught less prey','They caught more prey','They were never built','They broke more easily'],a:1,e:'A field test.'}
],
refs:[
'Herberstein, M.E. (2000). Foraging behaviour in orb-web spiders (Araneidae): do web decorations increase prey capture success in <i>Argiope keyserlingi</i> Karsch, 1878? <i>Australian Journal of Zoology</i> 48: 217–223.',
'Craig, C.L. &amp; Bernard, G.D. (1990). Insect attraction to ultraviolet-reflecting spider webs and web decorations. <i>Ecology</i> 71: 616–623.'
]
});
