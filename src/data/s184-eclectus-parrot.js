SPECIES.push({
id:'eclectus-parrot',name:'Eclectus parrot',sci:'Eclectus roratus',group:'Birds',family:'Psittaculidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A parrot where the female is the flashy one: bright red and blue, while the male is green.',
summary:'In Australia the eclectus parrot lives only in the rainforests of Cape York. Males and females look so different that early naturalists thought they were separate species: males are bright green, while females are crimson and violet-blue. In most birds the male is the colourful sex. Heinsohn, Legge and Endler (2005) studied wild eclectus and found that the female\'s colours help her advertise ownership of rare nest hollows, while the male\'s green keeps him hidden from predators as he forages and flies back and forth to feed her.',
stats:[['Length','about 40–45 cm'],['Female','Red and violet-blue'],['Male','Bright green'],['Range','Cape York rainforest']],
range:[],
points:[[143.3,-12.8,'Iron Range'],[142.6,-14.6,'McIlwraith Range']],
sections:[
{h:'Colours turned around',figs:['sexes'],html:`
<p>Eclectus show extreme <span class="key">sexual dimorphism</span> in colour, but in reverse. Heinsohn and colleagues (2005) measured the plumage with a spectrometer and modelled how it appears to a bird's eye. The female's red and blue stand out strongly against rainforest leaves, while the male's green blends in, especially when seen from a distance.</p>`},
{h:'Females compete for hollows',figs:['roles'],html:`
<p>Good nest hollows high in rainforest trees are scarce. Females spend most of the year at or near a hollow, guarding it from rival females, and may hold one for many years. A conspicuous colour helps a female signal that a hollow is taken. The female rarely forages for herself during breeding; she depends on males to bring food (Heinsohn et al. 2005).</p>`},
{h:'Males stay hidden',html:`
<p>Males travel long distances through the canopy to find fruit and seeds, then return to feed females and chicks. Green plumage gives them <span class="key">crypsis</span> against foliage, reducing the risk from hawks during these long, frequent trips. Several males may feed the same female, which is part of why females can afford to stay at the nest.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Bright female plumage',text:'Advertises hollow ownership.'},
{type:'Structural',title:'Green male plumage',text:'Camouflage while foraging.'},
{type:'Behavioural',title:'Hollow guarding',text:'Females hold sites for years.'},
{type:'Behavioural',title:'Male provisioning',text:'Males feed the female.'},
{type:'Structural',title:'Strong bill',text:'Opens fruit and seeds.'},
{type:'Behavioural',title:'Long foraging flights',text:'Males cover wide areas.'}
],
diagrams:[
{id:'sexes',title:'Who is colourful',cap:'In eclectus the female is the conspicuous sex and the male is camouflaged green, the reverse of most birds. Conceptual, after Heinsohn et al. (2005).',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Female versus male eclectus colours">
<rect x="40" y="40" width="230" height="100" rx="16" class="ocf"/>
<text x="155" y="80" class="o" text-anchor="middle">Female</text>
<text x="155" y="105" class="s" text-anchor="middle">red and violet-blue</text>
<rect x="330" y="40" width="230" height="100" rx="16" class="acf"/>
<text x="445" y="80" class="a" text-anchor="middle">Male</text>
<text x="445" y="105" class="s" text-anchor="middle">leaf green</text>
<text x="300" y="168" class="s" text-anchor="middle">Usually males are brighter; here it is reversed</text>
</svg>`},
{id:'roles',title:'Different jobs, different colours',cap:'Females guard scarce hollows and benefit from being seen; males forage widely and benefit from being hidden. After Heinsohn et al. (2005).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Eclectus roles">
<defs><marker id="ecl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="40" width="200" height="80" rx="14" class="acf"/><text x="130" y="75" class="a" text-anchor="middle">Male forages,</text><text x="130" y="97" class="a" text-anchor="middle">stays hidden</text>
<rect x="370" y="40" width="200" height="80" rx="14" class="ocf"/><text x="470" y="75" class="o" text-anchor="middle">Female guards</text><text x="470" y="97" class="o" text-anchor="middle">the hollow</text>
<path class="ac" d="M232,80 L366,80" marker-end="url(#ecl)"/>
<text x="300" y="70" class="s" text-anchor="middle">brings food</text>
</svg>`}
],
terms:[
['Reversed sexual dichromatism','A colour difference between the sexes in which the female, not the male, is the more brightly coloured.']
],
quiz:[
{q:'Which eclectus sex is bright red and blue?',o:['Male','Female','Both','Neither'],a:1,e:'The reverse of most birds.'},
{q:'Why might bright colours help females?',o:['To find fruit','To advertise ownership of scarce nest hollows','To attract insects','To keep warm'],a:1,e:'Heinsohn et al. (2005).'},
{q:'Why are males green?',o:['To match the female','For camouflage while foraging','Because of their diet only','To scare rivals'],a:1,e:'They make long trips through the canopy.'}
],
refs:[
'Heinsohn, R., Legge, S. &amp; Endler, J.A. (2005). Extreme reversed sexual dichromatism in a bird without sex role reversal. <i>Science</i> 309: 617–619.'
]
});
