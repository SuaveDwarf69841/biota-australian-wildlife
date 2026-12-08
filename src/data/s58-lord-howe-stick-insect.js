SPECIES.push({
id:'lord-howe-stick-insect',name:'Lord Howe Island stick insect',sci:'Dryococelus australis',group:'Insects',family:'Phasmatidae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A hand-sized, flightless "tree lobster" thought extinct for 80 years, found clinging to one shrub on a sea stack.',
summary:'This large, heavy, flightless stick insect once lived on Lord Howe Island, 600 km east of the mainland. Black rats arrived from a shipwreck in 1918, and by the 1920s the insect had vanished from the island. In 2001 a survey team found a tiny population under a single patch of Melaleuca shrubs on Balls Pyramid, a volcanic sea stack 23 km away. A captive breeding programme begun in 2003 has since produced many thousands of insects.',
stats:[['Length','up to ~15 cm'],['Wings','none'],['Active','night'],['Wild population','one shrub patch on Balls Pyramid']],
range:[],
points:[[153.6,-31.5,'Lord Howe Island, ~600 km E ►']],
sections:[
{h:'A heavy, flightless body',figs:['body'],html:`
<p>Most stick insects are slender and many can fly. This species is bulky, wingless and dark, with stout legs; males have greatly thickened hind femora. On an island without ground-dwelling mammal predators, flight and extreme camouflage may have been less important than a large body. Large size can reduce water loss relative to body mass and supports the production of large eggs.</p>
<p>Insects that lose flight on islands are a common pattern. It is an example of how <span class="key">island release from predators</span> can change which traits are useful.</p>`},
{h:'Night feeders, day hiders',figs:['daynight'],html:`
<p>Priddel et al. (2003) found the insects at night feeding on the leaves of <i>Melaleuca howeana</i>, a shrub growing on a small terrace about 65 m above sea level. During the day they sheltered in groups deep in the base of the shrub and in crevices. Being <span class="key">nocturnal</span> and hiding by day reduces exposure to seabirds and to heat and drying on bare rock.</p>`},
{h:'Eggs that can skip the male',html:`
<p>All three insects found in 2001 were female. Females of this species can lay fertile eggs without mating, a form of <span class="key">parthenogenesis</span>, although sexual reproduction is normal when males are present. Parthenogenesis lets a single female found a population, which is useful on an isolated rock.</p>
<p>Eggs are large and are buried in soil or debris, where they take months to hatch. This slow, protected development spreads risk across time.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Saved from one shrub',html:`
<p>The species survived on Balls Pyramid because rats never reached it. A pair collected in 2003 started a <span class="key">captive breeding</span> programme at Melbourne Zoo, and eggs and insects have since been held at several institutions. The long-term aim, now that rodents have been eradicated from Lord Howe Island, is to return the insect to its original home.</p>`}
],
adaptations:[
{type:'Structural',title:'Large, heavy body',text:'Reduces relative water loss and supports large eggs.'},
{type:'Structural',title:'Thickened hind legs (males)',text:'Stout femora, possibly used in grasping and defence.'},
{type:'Behavioural',title:'Nocturnal feeding',text:'Feeds on Melaleuca leaves at night.'},
{type:'Behavioural',title:'Group sheltering by day',text:'Hides deep in shrubs and crevices.'},
{type:'Physiological',title:'Parthenogenesis',text:'Females can produce offspring without mating.'},
{type:'Physiological',title:'Slow egg development',text:'Buried eggs take months to hatch.'}
],
diagrams:[
{id:'body',title:'Body plan compared with a typical stick insect',cap:'A typical slender, winged stick insect (left) versus the bulky, wingless Lord Howe Island stick insect (right). Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Body plan comparison">
<path class="ln" d="M40,110 L260,110" stroke-width="4"/>
<path class="ln" d="M90,110 L60,70 M90,110 L60,150 M150,110 L150,60 M150,110 L150,160 M210,110 L240,70 M210,110 L240,150"/>
<path class="blf" d="M110,108 Q170,60 240,104 Z"/>
<text x="150" y="200" class="b" text-anchor="middle">Slender, winged</text>
<rect x="340" y="95" width="220" height="30" rx="14" class="ocf"/>
<path class="oc" d="M380,110 L350,70 M380,110 L350,150 M450,110 L450,62 M450,110 L450,158" stroke-width="3"/>
<path class="oc" d="M520,110 Q560,60 580,72 M520,110 Q560,160 580,148" stroke-width="7"/>
<text x="450" y="200" class="o" text-anchor="middle">Bulky, wingless</text>
<text x="490" y="40" class="s" text-anchor="middle">Thick hind femora (male)</text>
</svg>`},
{id:'daynight',title:'Daily cycle on Balls Pyramid',cap:'At night insects climb out to feed on Melaleuca howeana leaves; by day they shelter in groups deep in the shrub base. After Priddel et al. (2003). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Day and night behaviour">
<defs><marker id="lhs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="40" width="240" height="130" rx="12" class="blf"/><text x="150" y="70" class="b" text-anchor="middle">Night</text>
<text x="150" y="105" class="s" text-anchor="middle">Climb out onto foliage</text><text x="150" y="130" class="s" text-anchor="middle">Feed on Melaleuca leaves</text>
<rect x="330" y="40" width="240" height="130" rx="12" class="ocf"/><text x="450" y="70" class="o" text-anchor="middle">Day</text>
<text x="450" y="105" class="s" text-anchor="middle">Cluster in shrub base</text><text x="450" y="130" class="s" text-anchor="middle">Out of sun and seabirds</text>
<path class="ac" d="M272,80 L326,80" marker-end="url(#lhs)"/><path class="ac" d="M326,140 L272,140" marker-end="url(#lhs)"/>
<text x="300" y="205" class="s" text-anchor="middle">Terrace ~65 m above sea level</text>
</svg>`}
],
terms:[
['Island release from predators','The loss or reduction of predation pressure on an isolated island, which can change which traits are favoured.'],
['Nocturnal','Active mainly at night.'],
['Parthenogenesis','Reproduction in which offspring develop from unfertilised eggs.'],
['Captive breeding','Breeding a threatened species in zoos or other facilities to build numbers for release.']
],
quiz:[
{q:'What eliminated the stick insect from Lord Howe Island?',o:['Fire','Black rats','Drought','Over-collecting'],a:1,e:'Rats arrived in 1918; the insect was gone by the 1920s.'},
{q:'Where was the species rediscovered in 2001?',o:['Norfolk Island','Balls Pyramid','Tasmania','Christmas Island'],a:1,e:'A sea stack 23 km from Lord Howe.'},
{q:'What lets a lone female start a population?',o:['Metamorphosis','Parthenogenesis','Hibernation','Migration'],a:1,e:'Unfertilised eggs can develop.'},
{q:'What do the insects eat on Balls Pyramid?',o:['Seabird eggs','Melaleuca howeana leaves','Algae','Fungi'],a:1,e:'Priddel et al. (2003).'}
],
refs:[
'Priddel, D., Carlile, N., Humphrey, M. et al. (2003). Rediscovery of the \'extinct\' Lord Howe Island stick-insect (<i>Dryococelus australis</i> (Montrouzier)) (Phasmatodea) and recommendations for its conservation. <i>Biodiversity and Conservation</i> 12: 1391–1403.',
'Department of Climate Change, Energy, the Environment and Water. <i>Dryococelus australis</i> — Species Profile and Threats Database (SPRAT).'
]
});
