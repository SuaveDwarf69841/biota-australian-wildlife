SPECIES.push({
id:'flatback-turtle',name:'Flatback turtle',sci:'Natator depressus',group:'Reptiles',family:'Cheloniidae',
iucn:'Data Deficient',epbc:'Vulnerable',
tagline:'The only sea turtle that nests only in Australia and never heads out to the open ocean.',
summary:'Flatback turtles have a low, smooth shell with upturned edges and nest only on Australian beaches, from Western Australia to Queensland. Unlike other sea turtles, their hatchlings do not drift into the open ocean. Walker and Parmenter (1990) showed that young flatbacks stay in shallow waters over the continental shelf. Flatbacks lay fewer but larger eggs, producing large hatchlings that are harder for predators to swallow.',
stats:[['Shell length (adult)','~0.9–1 m'],['Eggs per clutch','~50'],['Nesting','Australia only'],['Juvenile habitat','Continental shelf']],
range:[],
points:[[115.4,-20.8,'Barrow Island'],[128.4,-14.8,'Cape Domett'],[141.9,-10.9,'Crab Island'],[151.2,-23.6,'Curtis Island']],
sections:[
{h:'No open-ocean stage',figs:['life'],html:`
<p>Most sea turtle hatchlings swim offshore and spend years drifting in ocean currents. Walker &amp; Parmenter (1990) reviewed records of young flatbacks and found they were taken in shallow coastal waters, not the open ocean. Flatbacks therefore lack the <span class="key">oceanic phase</span> seen in other species. Staying on the shelf keeps young turtles close to soft-bottom feeding grounds of sea cucumbers, soft corals and jellyfish.</p>`},
{h:'Fewer, bigger eggs',figs:['eggs'],html:`
<p>Flatbacks lay around 50 eggs per clutch, about half as many as green or loggerhead turtles, but each egg is larger. The large hatchlings that emerge may be too big for many predatory fish and seabirds to swallow, which helps them survive in coastal waters where predators are common. This is a trade-off between the number and size of offspring.</p>`},
{h:'Returning home to nest',html:`
<p>Like other sea turtles, flatbacks show <span class="key">natal homing</span>, returning to nest in the region where they hatched. Nest temperature also decides hatchling sex through <span class="key">temperature-dependent sex determination</span>, so warmer sand produces more females.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Shelf-bound young',text:'No open-ocean drifting stage.'},
{type:'Physiological',title:'Large eggs',text:'Fewer but larger eggs per clutch.'},
{type:'Structural',title:'Large hatchlings',text:'Harder for predators to swallow.'},
{type:'Behavioural',title:'Natal homing',text:'Returns to its home region to nest.'},
{type:'Structural',title:'Flat, smooth shell',text:'Low profile with upturned edges.'},
{type:'Physiological',title:'Temperature-set sex',text:'Sand temperature sets hatchling sex.'}
],
diagrams:[
{id:'life',title:'Where young turtles grow up',cap:'Hatchlings of most sea turtles drift offshore, but young flatbacks stay on the continental shelf. After Walker &amp; Parmenter (1990). Schematic.',
svg:`<svg viewBox="0 0 600 210" role="img" aria-label="Flatback and other turtle juvenile habitats">
<defs><marker id="fbt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker><marker id="fbo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--oc)"/></marker></defs>
<rect x="20" y="70" width="90" height="100" class="ocf"/><text x="65" y="190" class="o" text-anchor="middle">Beach</text>
<path class="ln" d="M110,120 L320,120 L380,180 L580,180"/>
<text x="215" y="140" class="s" text-anchor="middle">Continental shelf</text><text x="480" y="170" class="s" text-anchor="middle">Open ocean</text>
<path class="ac" d="M115,95 L270,95" marker-end="url(#fbt)"/><text x="190" y="85" class="a" text-anchor="middle">Flatback</text>
<path d="M115,55 L540,55" stroke="var(--oc)" stroke-width="2" fill="none" marker-end="url(#fbo)"/><text x="330" y="45" class="o" text-anchor="middle">Other sea turtles</text>
</svg>`},
{id:'eggs',title:'Clutch size trade-off',cap:'Flatbacks lay about half as many eggs as many other sea turtles, but larger ones. Approximate values; schematic.',
svg:`<svg viewBox="0 0 600 210" role="img" aria-label="Clutch size comparison">
<path class="ln" d="M110,30 L110,170 L560,170"/>
<rect x="160" y="105" width="110" height="65" class="acf"/><rect x="380" y="40" width="110" height="130" class="ocf"/>
<text x="215" y="97" class="a" text-anchor="middle">~50 large eggs</text><text x="435" y="32" class="o" text-anchor="middle">~100+ smaller eggs</text>
<text x="215" y="190" class="s" text-anchor="middle">Flatback</text><text x="435" y="190" class="s" text-anchor="middle">Green or loggerhead</text>
</svg>`}
],
terms:[
['Oceanic phase','The years many young sea turtles spend drifting in the open ocean before moving to coastal feeding grounds.']
],
quiz:[
{q:'What is unusual about young flatbacks?',o:['They live in rivers','They skip the open-ocean phase','They live on land','They hibernate'],a:1,e:'Walker & Parmenter (1990).'},
{q:'How many eggs per flatback clutch?',o:['~5','~50','~500','~5000'],a:1,e:'Fewer but larger eggs.'},
{q:'Where do flatbacks nest?',o:['Worldwide','Only in Australia','Only in Indonesia','Only on islands in the Pacific'],a:1,e:'They are an Australian endemic breeder.'}
],
refs:[
'Walker, T.A. &amp; Parmenter, C.J. (1990). Absence of a pelagic phase in the life cycle of the flatback turtle, <i>Natator depressa</i> (Garman). <i>Journal of Biogeography</i> 17: 275–278.',
'Limpus, C.J. (2007). <i>A Biological Review of Australian Marine Turtle Species. 5. Flatback Turtle, Natator depressus</i>. Queensland Environmental Protection Agency, Brisbane.'
]
});
