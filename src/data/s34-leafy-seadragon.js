SPECIES.push({
id:'leafy-seadragon',name:'Leafy seadragon',sci:'Phycodurus eques',group:'Fish',family:'Syngnathidae',
iucn:'Least Concern',epbc:'Listed marine',
tagline:'A drifting fish disguised as seaweed, where the father carries the eggs on his tail.',
summary:'The leafy seadragon is a relative of seahorses and pipefishes found only in the cool waters of southern Australia, from South Australia to the south of Western Australia. Leaf-like skin appendages make it look like floating kelp. It feeds by sucking tiny crustaceans into a long snout, and, as in all syngnathids, the male cares for the eggs.',
stats:[['Length','up to ~35 cm'],['Eggs per brood','~250–300'],['Brooding','~6–8 weeks'],['Home range','~35–80 m']],
range:[[[115.6,-31.3],[115.3,-33.6],[115,-34.4],[118,-35.2],[121,-34],[124,-33.9],[129,-31.7],[134,-32.6],[136,-35.4],[137.7,-36],[138.7,-35.6],[138.2,-34.6],[136.6,-35],[135,-34.3],[131,-31.9],[126,-33.3],[121.5,-33.6],[118,-34.6],[115.8,-33.2],[115.8,-31.6]]],
sections:[
{h:'Camouflage as seaweed',figs:['camo'],html:`
<p>The body is encased in rings of bony plates, from which grow leaf-like skin <span class="key">appendages</span>. These are not used for swimming; they break up the outline of the fish so it resembles drifting kelp or seagrass. The seadragon also sways with the water, an example of <span class="key">masquerade</span>, where an animal resembles an inedible object rather than simply matching its background.</p>
<p>It moves slowly using small, almost transparent pectoral fins on the neck and a dorsal fin along the back, which beat rapidly and are hard to see. The tail is not prehensile, unlike that of a seahorse.</p>`},
{h:'Suction feeding',html:`
<p>Leafy seadragons eat mysids (tiny shrimp-like crustaceans) and other small animals. They have no teeth and no stomach. A rapid upward flick of the head and expansion of the mouth cavity creates a sudden drop in pressure, sucking prey into the long, tubular snout, a mechanism called <span class="key">pivot feeding</span>. Because they digest inefficiently, they must eat many small prey every day.</p>`},
{h:'Fathers carry the eggs',figs:['brood'],html:`
<p>In syngnathids, the male carries the fertilised eggs, a form of <span class="key">male pregnancy</span>. In seahorses the eggs go into an enclosed pouch, but in seadragons the female transfers around 250–300 eggs onto a spongy, blood-rich <span class="key">brood patch</span> on the underside of the male\'s tail, where they become partly embedded in cup-like pits. The male carries them for about six to eight weeks, then the young hatch over several days, already looking like miniature adults.</p>
<p>Connolly and colleagues (2002) identified individual seadragons from their facial markings and found that they stayed within small home ranges of about 35–82 m for months, showing strong <span class="key">site fidelity</span>.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Conservation',html:`
<p>Leafy seadragons are protected in South Australia and Western Australia and listed as marine species under the EPBC Act. Their slow movement, small home ranges and low numbers of young make them sensitive to habitat loss and to collection. They depend on healthy kelp and seagrass reefs, which are affected by pollution and marine heatwaves.</p>`}
],
adaptations:[
{type:'Structural',title:'Leaf-like appendages',text:'Skin outgrowths mimic seaweed and break up the outline.'},
{type:'Behavioural',title:'Swaying masquerade',text:'Drifts and sways like kelp in the swell.'},
{type:'Structural',title:'Bony armour rings',text:'Protect the slender body.'},
{type:'Structural',title:'Tubular snout',text:'Pivot feeding sucks in small crustaceans.'},
{type:'Structural',title:'Male brood patch',text:'Blood-rich skin under the tail holds and supports the eggs.'},
{type:'Behavioural',title:'Site fidelity',text:'Individuals stay in small home ranges for months.'}
],
diagrams:[
{id:'camo',title:'Camouflage as seaweed',cap:'Leaf-like appendages on the head, body and tail resemble kelp fronds. The small fins that actually propel the fish are nearly transparent. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Leafy seadragon camouflage">
<path d="M70,120 L130,112 Q200,90 260,120 Q330,150 400,140 Q470,130 520,170" fill="none" stroke="#ffa24a" stroke-width="10" stroke-linecap="round"/>
${[[150,105,-1],[200,100,-1],[240,112,-1],[200,130,1],[300,140,1],[360,140,-1],[420,138,1],[470,140,-1],[500,160,1]].map(([x,y,s])=>`<path d="M${x},${y} q${-10},${s*30} ${10},${s*48} q10,${-s*20} ${-10},${-s*48}" class="ocf"/>`).join('')}
<ellipse cx="270" cy="114" rx="8" ry="4" fill="none" stroke="#7fb8ff"/>
<text x="40" y="210" class="o">Leaf-like appendages</text><text x="40" y="228" class="s">not used for swimming</text>
<text x="300" y="60" class="b">Near-transparent fins</text><path class="ac" d="M320,66 L274,108" stroke="#7fb8ff"/>
<text x="560" y="226" class="s" text-anchor="end">Tail</text><text x="60" y="100" class="s">Snout</text>
</svg>`},
{id:'brood',title:'The male\'s brood patch',cap:'Eggs from the female are embedded in a spongy brood patch on the underside of the male\'s tail, where they are oxygenated and protected until they hatch about six to eight weeks later. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Brood patch diagram">
<path d="M40,80 Q300,60 560,110" fill="none" stroke="#ffa24a" stroke-width="18" stroke-linecap="round"/>
${Array.from({length:16},(_,i)=>`<circle cx="${170+i*20}" cy="${92+i*1.6}" r="8" fill="rgba(255,162,74,.55)" stroke="#ffd29a"/>`).join('')}
<text x="320" y="150" class="o" text-anchor="middle">~250–300 eggs embedded in the brood patch</text>
<text x="40" y="40" class="s">Male\'s tail (side view)</text>
<text x="320" y="190" class="s" text-anchor="middle">Young hatch as miniature adults</text>
</svg>`}
],
terms:[
['Appendages','Projecting parts of the body; in seadragons, leaf-like skin outgrowths.'],
['Masquerade','Camouflage by resembling a specific inedible object, such as a leaf, twig or seaweed.'],
['Pivot feeding','Rapid upward head rotation that brings a tubular snout to prey and sucks it in.'],
['Male pregnancy','Carrying and nourishing fertilised eggs in or on the male\'s body until hatching.'],
['Brood patch','In seadragons, a spongy, blood-rich area of skin under the male\'s tail that holds the eggs.'],
['Site fidelity','The tendency of an animal to stay in, or return to, the same area.']
],
quiz:[
{q:'What are the leaf-like appendages mainly for?',o:['Swimming','Camouflage as seaweed','Feeding','Breathing'],a:1,e:'They are masquerade, not propulsion.'},
{q:'Where are seadragon eggs carried?',o:['In the female\'s mouth','In a closed pouch','On a brood patch under the male\'s tail','Buried in sand'],a:2,e:'Unlike seahorses, seadragons have an open brood patch.'},
{q:'How does a seadragon catch prey?',o:['With teeth','By pivot (suction) feeding through its snout','With a sticky tongue','By filter feeding'],a:1,e:'A quick head flick sucks prey into the snout.'},
{q:'What did tracking show about seadragon movement?',o:['They migrate thousands of km','They stay in small home ranges','They move daily between bays','They never move'],a:1,e:'About 35–82 m (Connolly et al. 2002).'}
],
refs:[
'Connolly, R.M., Melville, A.J. &amp; Keesing, J.K. (2002). Abundance, movement and individual identification of leafy seadragons, <i>Phycodurus eques</i> (Pisces: Syngnathidae). <i>Marine and Freshwater Research</i> 53: 777–780.',
'Kuiter, R.H. (2000). <i>Seahorses, Pipefishes and Their Relatives</i>. TMC Publishing.',
'Bray, D.J. Leafy Seadragon, <i>Phycodurus eques</i>. In <i>Fishes of Australia</i>, Museums Victoria.',
'Pollom, R. (2017). <i>Phycodurus eques</i>. The IUCN Red List of Threatened Species.'
]
});
