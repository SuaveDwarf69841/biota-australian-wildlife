SPECIES.push({
id:'green-turtle',name:'Green sea turtle',sci:'Chelonia mydas',group:'Reptiles',family:'Cheloniidae',
iucn:'Endangered',epbc:'Vulnerable',
tagline:'A seagrass-grazing turtle whose nests decide the sex of its hatchlings by sand temperature.',
summary:'Green turtles live in tropical and subtropical seas worldwide, and Australia hosts some of the largest breeding populations, including Raine Island on the northern Great Barrier Reef. Adults graze seagrass and algae, migrate hundreds to thousands of kilometres between feeding and nesting areas, and return to nest on beaches in the region where they hatched. The temperature of the sand determines the sex of the hatchlings, which makes the species highly sensitive to warming.',
stats:[['Shell length','up to ~1.2 m'],['Mass','up to ~200 kg'],['Adult diet','seagrass and algae'],['Clutch','~100 eggs']],
range:[],
points:[[144.04,-11.6,'Raine Island'],[151.9,-23.44,'Heron Island'],[122.1,-16.85,'Lacepede Islands'],[113.7,-22.6,'Ningaloo']],
sections:[
{h:'Sand temperature sets sex',figs:['tsd'],html:`
<p>Green turtles have <span class="key">temperature-dependent sex determination</span>. Eggs incubated below the <span class="key">pivotal temperature</span> (around 29 °C) produce mostly males, and those above it produce mostly females. Temperature acts during a sensitive window in the middle third of incubation.</p>
<p>Jensen et al. (2018) used hormone and genetic methods to sex turtles foraging in the northern and southern Great Barrier Reef. Turtles from the cooler southern beaches had a moderate female bias, but over 99% of juvenile turtles from the warm northern beaches were female. Continued warming could leave some populations with too few males.</p>`},
{h:'Grazing the seagrass meadows',html:`
<p>Young green turtles drift in the open ocean and eat a mixed diet. As they grow, they settle in coastal waters and become <span class="key">herbivores</span>, grazing seagrass and algae. Their serrated jaw edges cut tough leaves, and microbes in the long hindgut ferment plant material. By cropping seagrass repeatedly, turtles keep meadows young and productive.</p>`},
{h:'Long-distance navigators',figs:['migrate'],html:`
<p>Adult females return every few years to nest in the region where they hatched, a behaviour called <span class="key">natal homing</span>. Experiments with other sea turtles indicate they use the Earth\'s magnetic field as a map. Females haul up beaches at night, dig a deep egg chamber with their hind flippers, lay about 100 eggs and return to the sea. Hatchlings emerge at night and orient toward the brighter sea horizon.</p>
<p>Like other marine reptiles, green turtles remove excess salt using <span class="key">salt glands</span> near the eyes, which is why nesting turtles seem to cry.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Temperature-dependent sex',text:'Nest temperature sets hatchling sex.'},
{type:'Structural',title:'Serrated jaws',text:'Cut seagrass and algae.'},
{type:'Physiological',title:'Hindgut fermentation',text:'Microbes digest plant cell walls.'},
{type:'Behavioural',title:'Natal homing',text:'Females return to their home region to nest.'},
{type:'Physiological',title:'Salt glands',text:'Excrete excess salt near the eyes.'},
{type:'Structural',title:'Flipper limbs',text:'Long front flippers for efficient long-distance swimming.'}
],
diagrams:[
{id:'tsd',title:'Nest temperature and hatchling sex',cap:'Below the pivotal temperature (about 29 °C) mostly males hatch; above it mostly females. Schematic sigmoid curve.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Temperature-dependent sex determination">
<path class="ln" d="M90,30 L90,190 L560,190"/>
<text x="40" y="110" class="s" text-anchor="middle" transform="rotate(-90 40 110)">Proportion female</text>
<path class="ac" d="M100,180 C280,180 260,40 520,40" stroke-width="3"/>
<path class="ln" d="M300,30 L300,190" stroke-dasharray="4 4"/>
<text x="300" y="212" class="s" text-anchor="middle">Pivotal ~29 °C</text>
<text x="150" y="160" class="b" text-anchor="middle">Mostly male</text>
<text x="460" y="70" class="o" text-anchor="middle">Mostly female</text>
<text x="110" y="212" class="s">Cooler</text><text x="520" y="212" class="s" text-anchor="end">Warmer</text>
</svg>`},
{id:'migrate',title:'Feeding grounds to nesting beach',cap:'Adults feed on seagrass meadows, migrate to breed near their natal beach, nest, and return. Hatchlings drift offshore for years before settling in coastal feeding grounds. Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Green turtle life cycle">
<defs><marker id="gtm" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="170" height="54" rx="10" class="acf"/><text x="105" y="62" class="a" text-anchor="middle">Seagrass feeding</text>
<rect x="410" y="30" width="170" height="54" rx="10" class="ocf"/><text x="495" y="62" class="o" text-anchor="middle">Nesting beach</text>
<rect x="215" y="150" width="170" height="54" rx="10" class="blf"/><text x="300" y="182" class="b" text-anchor="middle">Open-ocean juveniles</text>
<path class="ac" d="M192,50 L406,50" marker-end="url(#gtm)"/><text x="300" y="40" class="s" text-anchor="middle">Breeding migration</text>
<path class="ac" d="M406,66 L192,66" marker-end="url(#gtm)"/>
<path class="ac" d="M480,86 L380,148" marker-end="url(#gtm)"/><path class="ac" d="M220,148 L120,86" marker-end="url(#gtm)"/>
<text x="470" y="130" class="s">Hatchlings</text>
</svg>`}
],
terms:[
['Temperature-dependent sex determination','A system in which the incubation temperature of an egg determines the sex of the offspring.'],
['Pivotal temperature','The constant incubation temperature that produces an equal ratio of male and female hatchlings.'],
['Herbivores','Animals that feed mainly on plants or algae.'],
['Natal homing','Returning to breed in the place or region where an animal was born or hatched.']
],
quiz:[
{q:'Warm nests produce mostly',o:['Males','Females','Equal sexes','No hatchlings'],a:1,e:'Above the pivotal temperature.'},
{q:'What did Jensen et al. (2018) find for northern GBR juveniles?',o:['Mostly male','Over 99% female','50:50','No juveniles'],a:1,e:'Linked to warm nesting beaches.'},
{q:'What do adult green turtles mainly eat?',o:['Jellyfish','Seagrass and algae','Fish','Sponges'],a:1,e:'They are herbivores as adults.'},
{q:'Why do nesting turtles appear to cry?',o:['Pain','Salt glands excrete salt','Sand in eyes only','Cooling'],a:1,e:'Salt glands near the eyes.'}
],
refs:[
'Jensen, M.P., Allen, C.D., Eguchi, T. et al. (2018). Environmental warming and feminization of one of the largest sea turtle populations in the world. <i>Current Biology</i> 28: 154–159.',
'Limpus, C.J. (2008). <i>A Biological Review of Australian Marine Turtles. 2. Green Turtle Chelonia mydas</i>. Queensland Environmental Protection Agency, Brisbane.'
]
});
