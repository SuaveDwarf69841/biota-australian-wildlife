SPECIES.push({
id:'leadbeaters-possum',name:'Leadbeater\'s possum',sci:'Gymnobelideus leadbeateri',group:'Marsupials',family:'Petauridae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A tiny, fast possum of Victoria\'s mountain ash forests that lives in family groups inside old tree hollows.',
summary:'Leadbeater\'s possum is a small, very active possum found mainly in the mountain ash forests of Victoria\'s Central Highlands, and is Victoria\'s faunal emblem. It nests in hollows of large old trees and feeds on plant exudates and insects. Lindenmayer and Meggs (1996) radio-tracked possums at Cambarville and found that most animals used two or more den trees, often more than 50 m apart. Loss of old hollow-bearing trees through fire and logging is the main threat.',
stats:[['Mass','~100–165 g'],['Group size','Family colonies'],['Diet','Gum, sap, manna, insects'],['Den','Hollows in old trees']],
range:[[[145.3,-37.3],[146.6,-37.3],[146.6,-38.0],[145.3,-38.0]]],
points:[[145.9,-37.55,'Cambarville']],
sections:[
{h:'Life in tree hollows',figs:['dens'],html:`
<p>Leadbeater's possums sleep by day in nests of shredded bark inside hollows of large old mountain ash trees, which take well over a century to form. Lindenmayer &amp; Meggs (1996) followed 14 radio-collared possums and found they used 11 different hollow-bearing trees on a 10 ha site, with most animals switching between two or more trees. Switching dens may reduce parasites or predation risk, which means each colony needs several suitable old trees nearby.</p>`},
{h:'Fast feeding at night',figs:['diet'],html:`
<p>The diet is a mix of <span class="key">plant exudates</span>, such as wattle gum, eucalypt sap and manna, and arthropods found under bark. Exudates give quick sugar energy, while insects provide protein. The possum moves rapidly along branches and leaps between trees, covering its territory quickly each night.</p>`},
{h:'Family colonies',html:`
<p>Colonies usually include one breeding pair and their young, and defend a territory around their nest trees. Living together helps keep the nest warm on cold mountain nights. Because colonies depend on old trees and a dense understorey of wattles, fire and logging that remove old trees and simplify the forest can leave possums without dens or food.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Den switching',text:'Uses several hollow trees in turn.'},
{type:'Behavioural',title:'Communal nesting',text:'Family groups share a warm nest.'},
{type:'Physiological',title:'Exudate diet',text:'Gum and sap supply quick energy.'},
{type:'Behavioural',title:'Insect foraging',text:'Protein from bark-dwelling arthropods.'},
{type:'Structural',title:'Light, agile body',text:'Fast movement and leaps between trees.'},
{type:'Behavioural',title:'Territory defence',text:'Colonies defend nest trees and food.'}
],
diagrams:[
{id:'dens',title:'One colony, several den trees',cap:'Radio-tracked possums used several hollow-bearing trees, often more than 50 m apart. After Lindenmayer &amp; Meggs (1996). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Den tree use">
<defs><marker id="lbp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="80" y="40" width="26" height="130" class="ocf"/><rect x="290" y="30" width="26" height="140" class="ocf"/><rect x="490" y="50" width="26" height="120" class="ocf"/>
<circle cx="93" cy="70" r="7" class="acf"/><circle cx="303" cy="60" r="7" class="acf"/><circle cx="503" cy="80" r="7" class="acf"/>
<path class="ac" d="M110,80 Q200,20 286,64" marker-end="url(#lbp)"/><path class="ac" d="M320,64 Q400,20 486,82" marker-end="url(#lbp)"/>
<text x="200" y="110" class="s" text-anchor="middle">&gt;50 m</text><text x="400" y="110" class="s" text-anchor="middle">&gt;50 m</text>
<text x="300" y="192" class="o" text-anchor="middle">Old hollow-bearing mountain ash</text>
</svg>`},
{id:'diet',title:'Energy and protein from different foods',cap:'Exudates supply sugars for energy; arthropods supply protein. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Diet sources">
<defs><marker id="lbq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="20" width="190" height="50" rx="10" class="acf"/><text x="115" y="50" class="a" text-anchor="middle">Gum, sap, manna</text>
<rect x="20" y="100" width="190" height="50" rx="10" class="ocf"/><text x="115" y="130" class="o" text-anchor="middle">Arthropods</text>
<rect x="390" y="60" width="190" height="50" rx="10" class="blf"/><text x="485" y="90" class="b" text-anchor="middle">Possum</text>
<path class="ac" d="M212,45 L386,78" marker-end="url(#lbq)"/><path class="ac" d="M212,125 L386,92" marker-end="url(#lbq)"/>
<text x="300" y="40" class="s" text-anchor="middle">Energy</text><text x="300" y="140" class="s" text-anchor="middle">Protein</text>
</svg>`}
],
terms:[],
quiz:[
{q:'How many den trees did 14 possums use in Lindenmayer & Meggs (1996)?',o:['1','11','50','100'],a:1,e:'Most animals used two or more.'},
{q:'What supplies quick energy in the diet?',o:['Leaves','Plant exudates such as gum and sap','Seeds','Fungi'],a:1,e:'Insects supply protein.'},
{q:'What is the main threat?',o:['Cane toads','Loss of old hollow-bearing trees','Drought only','Road traffic'],a:1,e:'Fire and logging remove old trees.'}
],
refs:[
'Lindenmayer, D.B. &amp; Meggs, R.A. (1996). Use of den trees by Leadbeater\'s possum (<i>Gymnobelideus leadbeateri</i>). <i>Australian Journal of Zoology</i> 44: 625–638.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
