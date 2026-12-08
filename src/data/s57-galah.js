SPECIES.push({
id:'galah',name:'Galah',sci:'Eolophus roseicapillus',group:'Birds',family:'Cacatuidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A pink-and-grey cockatoo that turned the farming of inland Australia into an expanding empire.',
summary:'Galahs are medium-sized cockatoos found across almost all of mainland Australia. They feed mostly on the ground on seeds of grasses and herbs, nest in tree hollows, and form long-term pair bonds. Ian Rowley\'s long-term study in the Western Australian wheatbelt showed how their breeding, flocking and juvenile crèches fit a landscape of seasonal grain and scarce water. Clearing for wheat and the spread of stock watering points let galahs expand into regions where they were once rare.',
stats:[['Length','~35 cm'],['Mass','~270–400 g'],['Clutch','usually 3–5 eggs'],['Diet','seeds, mostly from the ground']],
range:[[[114,-22],[118,-20],[123,-17],[129,-15],[135,-14.5],[141,-16.5],[145,-15],[147.5,-19],[150.5,-24],[152.5,-28.5],[151.5,-33],[149.5,-37],[146,-38.8],[141,-38.3],[138,-35],[134,-32.8],[128,-31.8],[124,-33.8],[117.5,-35.2],[115,-33.8],[114.5,-28]]],
sections:[
{h:'Living off seeds in an open land',figs:['day'],html:`
<p>The galah is a <span class="key">granivore</span>: it eats seeds, mostly picked up from the ground in open country. Seeds are rich in energy but are scattered and seasonal, so flocks travel each day between roost trees, feeding grounds and water. A seed diet is dry, so galahs must drink daily, usually at dawn and late afternoon. They avoid the heat of the middle of the day by resting in shade.</p>
<p>Their strong, hooked bill cracks hard seed coats, and a muscular tongue rotates the seed while the husk is stripped away. This <span class="key">seed husking</span> means only the energy-rich kernel is swallowed.</p>`},
{h:'Pairs, hollows and crèches',figs:['creche'],html:`
<p>Rowley (1990) found that galahs usually pair for life and both parents incubate and feed the young. Pairs nest in tree hollows and line them with fresh eucalypt leaves. They strip bark around the hollow entrance, which may make it harder for goannas and other climbing predators to get in.</p>
<p>Once fledged, young galahs gather in a <span class="key">crèche</span>, a group of juveniles left in a tree near feeding grounds while parents forage. Parents return and find their own young by voice. After a few weeks the juveniles join wandering flocks of young birds.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Winners of land clearing',html:`
<p>Before European farming, galahs were mainly birds of the inland. Grain crops, spilled seed and farm dams provided food and water where little had existed, and galahs spread towards the coasts. They are one of the native species that have benefited from agriculture, which is why they are sometimes treated as crop pests.</p>`}
],
adaptations:[
{type:'Structural',title:'Seed-cracking bill',text:'A strong hooked bill and muscular tongue husk hard seeds.'},
{type:'Behavioural',title:'Daily water trips',text:'Drinking at dawn and dusk offsets a dry seed diet.'},
{type:'Behavioural',title:'Midday rest',text:'Resting in shade avoids the hottest part of the day.'},
{type:'Behavioural',title:'Bark stripping at hollows',text:'May deter climbing predators from nest hollows.'},
{type:'Behavioural',title:'Juvenile crèches',text:'Young are left together while parents forage.'},
{type:'Behavioural',title:'Long-term pair bonds',text:'Both parents share incubation and feeding.'}
],
diagrams:[
{id:'day',title:'A galah day in the wheatbelt',cap:'Flocks drink and feed in the cool morning, rest in shade through midday heat, and feed and drink again in the afternoon before returning to roost. After Rowley (1990). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Daily activity of galahs">
<defs><marker id="gla" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M40,170 L560,170"/>
${['Dawn','Morning','Midday','Afternoon','Dusk'].map((t,i)=>`<text x="${60+i*120}" y="195" class="s" text-anchor="middle">${t}</text>`).join('')}
<rect x="20" y="60" width="80" height="44" rx="8" class="blf"/><text x="60" y="87" class="b" text-anchor="middle">Drink</text>
<rect x="130" y="60" width="100" height="44" rx="8" class="acf"/><text x="180" y="87" class="a" text-anchor="middle">Feed</text>
<rect x="250" y="60" width="100" height="44" rx="8" class="lnf"/><text x="300" y="87" class="s" text-anchor="middle">Shade rest</text>
<rect x="370" y="60" width="100" height="44" rx="8" class="acf"/><text x="420" y="87" class="a" text-anchor="middle">Feed</text>
<rect x="490" y="60" width="90" height="44" rx="8" class="blf"/><text x="535" y="87" class="b" text-anchor="middle">Drink</text>
<path class="o" d="M300,150 Q300,120 300,112" /><text x="300" y="140" class="o" text-anchor="middle">Hottest</text>
<path class="ac" d="M535,52 Q300,24 60,52" marker-end="url(#gla)"/><text x="300" y="24" class="a" text-anchor="middle">Return to roost, out again next dawn</text>
</svg>`},
{id:'creche',title:'From nest hollow to crèche',cap:'Nestlings are raised in a leaf-lined hollow; fledglings wait in a crèche tree while parents forage, then join juvenile flocks. After Rowley (1990). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Galah breeding sequence">
<defs><marker id="glb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="160" height="70" rx="10" class="ocf"/><text x="100" y="100" class="o" text-anchor="middle">Hollow nest</text><text x="100" y="122" class="s" text-anchor="middle">eucalypt leaf lining</text>
<rect x="220" y="70" width="160" height="70" rx="10" class="acf"/><text x="300" y="100" class="a" text-anchor="middle">Crèche tree</text><text x="300" y="122" class="s" text-anchor="middle">parents find young by call</text>
<rect x="420" y="70" width="160" height="70" rx="10" class="blf"/><text x="500" y="100" class="b" text-anchor="middle">Juvenile flock</text><text x="500" y="122" class="s" text-anchor="middle">wanders widely</text>
<path class="ac" d="M182,105 L216,105" marker-end="url(#glb)"/><path class="ac" d="M382,105 L416,105" marker-end="url(#glb)"/>
<text x="300" y="185" class="s" text-anchor="middle">Both parents incubate and feed the young</text>
</svg>`}
],
terms:[
['Granivore','An animal that feeds mainly on seeds.'],
['Seed husking','Removing the hard outer coat of a seed before swallowing the kernel.'],
['Crèche','A group of young animals gathered together, often guarded or left while parents forage.']
],
quiz:[
{q:'Why must galahs drink every day?',o:['They eat nectar','Their seed diet is dry','They cannot store fat','They lack kidneys'],a:1,e:'Dry seeds supply little water.'},
{q:'What is a crèche?',o:['A nest lining','A group of fledglings waiting together','A roost tree for adults','A type of call'],a:1,e:'Parents return to feed their own young.'},
{q:'How did farming affect galahs?',o:['It caused declines everywhere','Grain and dams let them expand','It had no effect','It forced them offshore'],a:1,e:'A native species that benefited from clearing.'}
],
refs:[
'Rowley, I. (1990). <i>Behavioural Ecology of the Galah, Eolophus roseicapillus, in the Wheatbelt of Western Australia</i>. Surrey Beatty &amp; Sons, Chipping Norton, with CSIRO.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4. Oxford University Press, Melbourne.'
]
});
