SPECIES.push({
id:'bynoes-gecko',name:'Bynoe\'s gecko',sci:'Heteronotia binoei',group:'Reptiles',family:'Gekkonidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A small, common gecko with all-female populations that reproduce without males.',
summary:'Bynoe\'s gecko is one of Australia\'s most widespread lizards, found across most of the mainland under rocks, logs and bark. It is small, brown and speckled. Some populations include both males and females, but Moritz (1983) discovered that others in inland Australia are made up entirely of females. These females lay eggs that develop without fertilisation, producing daughters that are genetic copies of their mother. This is parthenogenesis.',
stats:[['Length','about 10 cm including tail'],['Reproduction','Sexual or all-female, by population'],['Clutch','Usually 2 eggs'],['Habitat','Under rocks, logs and bark']],
range:[],
points:[[120.5,-24.0,'WA inland'],[133.9,-23.7,'Central Australia'],[131.0,-14.0,'Top End'],[146.0,-27.5,'Inland Qld'],[142.0,-32.5,'Western NSW']],
sections:[
{h:'Daughters without fathers',figs:['repro'],html:`
<p>Moritz (1983) examined the chromosomes of Bynoe's geckos from across Australia. Most populations had two sets of chromosomes and both sexes. But some inland populations had three sets of chromosomes and contained only females. These females reproduce by <span class="key">parthenogenesis</span>: each egg develops into a daughter without being fertilised, so the young are clones of their mother.</p>`},
{h:'Why go all-female?',figs:['growth'],html:`
<p>In an all-female population, every individual can lay eggs, so numbers can grow faster than in a population where half are males. This can help in harsh inland habitats where colonising new areas quickly is useful. The trade-off is that clones are genetically very similar, so a disease or change that harms one may harm them all.</p>`},
{h:'A night-time hunter',html:`
<p>Like most geckos, Bynoe's gecko is active at night, hunting small insects and spiders. By day it hides in cool, humid shelters. It can drop its tail to escape predators, and the tail regrows. Its small size and broad habitat use help explain why it is found almost everywhere on the mainland.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Parthenogenesis',text:'Some populations all-female.'},
{type:'Physiological',title:'Clonal daughters',text:'Copies of their mother.'},
{type:'Behavioural',title:'Nocturnal hunting',text:'Eats small insects at night.'},
{type:'Behavioural',title:'Daytime shelter',text:'Hides under rocks and logs.'},
{type:'Structural',title:'Dropping tail',text:'Escapes predators.'},
{type:'Structural',title:'Speckled camouflage',text:'Blends with soil and bark.'}
],
diagrams:[
{id:'repro',title:'Two ways to reproduce',cap:'Sexual populations have males and females; parthenogenetic populations are all female and produce clonal daughters. After Moritz (1983). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Sexual versus parthenogenetic reproduction">
<rect x="30" y="30" width="250" height="120" rx="14" class="blf"/>
<text x="155" y="65" class="b" text-anchor="middle">Sexual populations</text>
<text x="155" y="95" class="s" text-anchor="middle">males + females</text>
<text x="155" y="118" class="s" text-anchor="middle">2 chromosome sets</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="445" y="65" class="a" text-anchor="middle">All-female populations</text>
<text x="445" y="95" class="s" text-anchor="middle">daughters are clones</text>
<text x="445" y="118" class="s" text-anchor="middle">3 chromosome sets</text>
</svg>`},
{id:'growth',title:'Faster growth with all females',cap:'If every individual lays eggs, a population can grow faster than one that is half males. Conceptual.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Population growth comparison">
<path class="ln" d="M80,170 L560,170 M80,170 L80,30"/>
<path class="ac" d="M80,165 Q330,150 540,40" fill="none" stroke-width="3"/>
<path class="ac" d="M80,165 Q330,160 540,110" fill="none" stroke-dasharray="6 5"/>
<text x="460" y="35" class="a" text-anchor="end">All-female</text>
<text x="540" y="138" class="s" text-anchor="end">Half males</text>
<text x="320" y="192" class="s" text-anchor="middle">Generations</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What did Moritz (1983) find in some inland Bynoe\'s gecko populations?',o:['Only males','Only females that reproduce without mating','No eggs','Two heads'],a:1,e:'Parthenogenesis.'},
{q:'How are daughters of a parthenogenetic female related to her?',o:['Unrelated','Genetic clones','Half-siblings','Cousins'],a:1,e:'No father involved.'},
{q:'When is Bynoe\'s gecko active?',o:['Midday','At night','Only in winter','Never'],a:1,e:'A nocturnal insect hunter.'}
],
refs:[
'Moritz, C. (1983). Parthenogenesis in the endemic Australian lizard <i>Heteronotia binoei</i> (Gekkonidae). <i>Science</i> 220: 735–737.'
]
});
