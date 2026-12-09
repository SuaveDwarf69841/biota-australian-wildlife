SPECIES.push({
id:'corroboree-frog',name:'Southern corroboree frog',sci:'Pseudophryne corroboree',group:'Amphibians',family:'Myobatrachidae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'A yellow-and-black alpine frog that makes its own poison and is being kept alive by captive breeding.',
summary:'The southern corroboree frog lives only in sphagnum bogs of Kosciuszko National Park in the Snowy Mountains. Its bold yellow and black stripes warn predators that its skin is toxic. Smith et al. (2002) showed that frogs of its genus, Pseudophryne, make their own skin alkaloids called pseudophrynamines, the first evidence that any frog can synthesise rather than only collect such toxins. The species has been driven close to extinction in the wild by chytrid fungus.',
stats:[['Length','~2.5–3 cm'],['Habitat','Alpine sphagnum bogs'],['Toxins','Self-made pseudophrynamines'],['Main threat','Chytrid fungus']],
range:[[[148.2,-35.6],[148.7,-35.6],[148.7,-36.3],[148.2,-36.3]]],
points:[[148.4,-35.95,'Kosciuszko NP']],
sections:[
{h:'Making its own poison',figs:['toxins'],html:`
<p>Many poisonous frogs get their skin alkaloids from the ants and mites they eat. Smith et al. (2002) compared wild and captive-raised <i>Pseudophryne</i> frogs. Captive frogs fed toxin-free food lacked the diet-derived pumiliotoxins but still had pseudophrynamines, in even greater amounts. When fed pumiliotoxins, frogs stored them in their skin. This showed that the frogs make pseudophrynamines themselves while also collecting dietary toxins.</p>`},
{h:'Warning colours',figs:['colour'],html:`
<p>The bright yellow and black stripes are a classic example of <span class="key">aposematism</span>. A predator that tastes a toxic frog learns to associate the pattern with a bad experience and avoids similar frogs. When threatened, the frog may also arch its back to show its patterned belly.</p>`},
{h:'Alpine breeding and decline',html:`
<p>Males call from nests in moist sphagnum in summer, and eggs are laid on land. The embryos develop but wait inside the egg through autumn, hatching when snowmelt or rain floods the nest. Since the 1980s chytrid fungus, which disrupts the skin's water and salt balance, has caused severe declines. Zoos now run <span class="key">captive breeding</span> and release eggs into protected enclosures in the mountains.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Toxin synthesis',text:'Makes its own pseudophrynamines.'},
{type:'Physiological',title:'Toxin sequestration',text:'Also stores dietary pumiliotoxins.'},
{type:'Structural',title:'Warning stripes',text:'Yellow and black advertise toxicity.'},
{type:'Behavioural',title:'Terrestrial nests',text:'Eggs laid in moist moss.'},
{type:'Physiological',title:'Delayed hatching',text:'Embryos wait for flooding.'},
{type:'Behavioural',title:'Defensive posture',text:'Arches to show belly pattern.'}
],
diagrams:[
{id:'toxins',title:'Made or collected',cap:'Captive frogs without dietary toxins still had pseudophrynamines but lacked pumiliotoxins. After Smith et al. (2002). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Toxin sources in wild and captive frogs">
<rect x="40" y="40" width="230" height="110" rx="10" class="ocf"/><text x="155" y="68" class="o" text-anchor="middle">Wild frogs</text><text x="155" y="96" class="s" text-anchor="middle">pumiliotoxins: high</text><text x="155" y="120" class="s" text-anchor="middle">pseudophrynamines: low</text>
<rect x="330" y="40" width="230" height="110" rx="10" class="acf"/><text x="445" y="68" class="a" text-anchor="middle">Captive-raised</text><text x="445" y="96" class="s" text-anchor="middle">pumiliotoxins: none</text><text x="445" y="120" class="s" text-anchor="middle">pseudophrynamines: higher</text>
<text x="300" y="185" class="s" text-anchor="middle">Pseudophrynamines are made by the frog itself</text>
</svg>`},
{id:'colour',title:'How warning colours work',cap:'Predators learn to link a bold pattern with a bad taste and avoid it afterwards. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Aposematic learning">
<defs><marker id="cbf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="60" rx="10" class="ocf"/><text x="100" y="85" class="o" text-anchor="middle">Bold pattern</text>
<rect x="220" y="50" width="160" height="60" rx="10" class="blf"/><text x="300" y="85" class="b" text-anchor="middle">Bad taste</text>
<rect x="420" y="50" width="160" height="60" rx="10" class="acf"/><text x="500" y="85" class="a" text-anchor="middle">Predator avoids</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#cbf)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#cbf)"/>
</svg>`}
],
terms:[
['Pseudophrynamines','Alkaloid toxins found in the skin of Pseudophryne frogs, made by the frogs themselves.']
],
quiz:[
{q:'What did Smith et al. (2002) show?',o:['Frogs get all toxins from diet','Pseudophryne frogs make their own pseudophrynamines','Frogs are not toxic','Toxins come from bacteria only'],a:1,e:'The first evidence of toxin synthesis in frogs.'},
{q:'What do the yellow and black stripes signal?',o:['Camouflage','Toxicity','Age','Sex'],a:1,e:'Aposematism.'},
{q:'What has caused the frog\'s decline?',o:['Cane toads','Chytrid fungus','Fishing','Salinity'],a:1,e:'Captive breeding now supports the species.'}
],
refs:[
'Smith, B.P., Tyler, M.J., Kaneko, T., Garraffo, H.M., Spande, T.F. &amp; Daly, J.W. (2002). Evidence for biosynthesis of pseudophrynamine alkaloids by an Australian myobatrachid frog (<i>Pseudophryne</i>) and for sequestration of dietary pumiliotoxins. <i>Journal of Natural Products</i> 65: 439–447.',
'Anstis, M. (2013). <i>Tadpoles and Frogs of Australia</i>. New Holland, Sydney.'
]
});
