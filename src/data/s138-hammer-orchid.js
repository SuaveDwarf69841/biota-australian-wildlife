SPECIES.push({
id:'hammer-orchid',name:'King-in-his-carriage hammer orchid',sci:'Drakaea glyptodon',group:'Plants',family:'Orchidaceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'An orchid that fakes a female wasp, then swings the fooled male into its pollen.',
summary:'Hammer orchids of south-western Australia have a hinged lip (labellum) shaped and scented like a flightless female thynnid wasp. Male wasps try to grab the "female" and fly off with her. The hinge swings the male upside down against the flower\'s column, where pollen sticks to his back. Peakall (1990) studied this sexual deception in Drakaea glyptodon and its wasp pollinator Zaspilothynnus trilobatus. The orchid offers no nectar reward at all.',
stats:[['Height','about 15–30 cm'],['Leaf','Single ground-hugging leaf'],['Pollinator','Male thynnid wasp'],['Reward','None (deception)']],
range:[],
points:[[115.9,-32.0,'Perth region'],[117.9,-35.0,'Albany']],
sections:[
{h:'Fake females',figs:['hinge'],html:`
<p>In thynnid wasps, wingless females climb a plant and release a scent to call males, which carry them off to mate. The hammer orchid copies this with <span class="key">sexual deception</span>. Its labellum looks like a female wasp sitting on a stem and releases a scent that males find attractive. Peakall (1990) showed that males of the pollinating wasp responded to the orchid much as they did to real females.</p>`},
{h:'The hammer swing',html:`
<p>The labellum sits on a flexible hinge. When a male grabs it and tries to fly off, his own pull swings him up and over onto the column. There he touches the sticky pollen masses, or <span class="key">pollinia</span>, which glue to his body. If he is fooled again by another flower, the pollinia are pressed onto its stigma, pollinating it.</p>`},
{h:'Scent is the key',html:`
<p>Sexually deceptive orchids depend on chemistry. Schiestl et al. (2003) identified the compound that a related Australian orchid, <i>Chiloglottis trapeziformis</i>, uses to copy its wasp pollinator\'s sex pheromone. Each deceptive orchid usually attracts just one or a few wasp species, so pollen moves mostly between flowers of the same orchid.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Wasp-shaped labellum',text:'Looks like a female wasp.'},
{type:'Physiological',title:'Sex-pheromone mimic',text:'Scent attracts male wasps.'},
{type:'Structural',title:'Hinged lip',text:'Swings the wasp onto the column.'},
{type:'Structural',title:'Pollinia',text:'Pollen packaged in sticky masses.'},
{type:'Physiological',title:'No nectar',text:'Pollination without a reward.'},
{type:'Structural',title:'Single leaf',text:'Small, ground-hugging leaf.'}
],
diagrams:[
{id:'hinge',title:'How the hammer works',cap:'A male wasp grabs the fake female, the hinge swings him onto the column, and pollinia stick to his back. After Peakall (1990). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Hammer orchid pollination">
<path class="ln" d="M300,210 L300,40"/>
<rect x="280" y="30" width="40" height="40" rx="8" class="acf"/>
<text x="270" y="55" class="a" text-anchor="end">Column with pollinia</text>
<path class="ln" d="M300,110 L380,110"/><circle cx="300" cy="110" r="6" class="blf"/>
<text x="230" y="115" class="b" text-anchor="end">Hinge</text>
<ellipse cx="410" cy="110" rx="34" ry="14" class="ocf"/>
<text x="410" y="145" class="o" text-anchor="middle">Fake female (labellum)</text>
<path class="ac" d="M440,90 Q420,40 330,50" fill="none" stroke-dasharray="6 5"/>
<text x="470" y="75" class="s">Male pulls, swings up</text>
</svg>`}
],
terms:[
['Sexual deception','A pollination strategy in which a flower mimics a female insect to attract males.'],
['Pollinia','Pollen grains packed together into masses that are carried as a unit, typical of orchids.']
],
quiz:[
{q:'What does the hammer orchid offer its pollinator?',o:['Nectar','Pollen to eat','Nothing: it deceives the wasp','A place to lay eggs'],a:2,e:'Pollination by sexual deception.'},
{q:'What swings the male wasp onto the column?',o:['Wind','A hinge in the labellum','The female wasp','Rain drops'],a:1,e:'Peakall (1990).'},
{q:'What carries the orchid\'s pollen?',o:['Loose dust','Pollinia stuck to the wasp','Bird feathers','Water'],a:1,e:'Pollen travels in sticky masses.'}
],
refs:[
'Peakall, R. (1990). Responses of male <i>Zaspilothynnus trilobatus</i> Turner wasps to females and the sexually deceptive orchid it pollinates. <i>Functional Ecology</i> 4: 159–167.',
'Schiestl, F.P., Peakall, R., Mant, J.G., Ibarra, F., Schulz, C., Franke, S. &amp; Francke, W. (2003). The chemistry of sexual deception in an orchid–wasp pollination system. <i>Science</i> 302: 437–438.'
]
});
