SPECIES.push({
id:'saltbush',name:'Old man saltbush',sci:'Atriplex nummularia',group:'Plants',family:'Amaranthaceae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A silvery shrub of the inland that grows in salty soils by dumping salt into tiny balloons on its leaves.',
summary:'Old man saltbush is a large, grey-green shrub of the semi-arid inland, growing on plains and floodplains with saline or alkaline soils. It is a halophyte, a plant that tolerates salt levels that would kill most crops. Its leaves are covered with tiny epidermal bladder cells, balloon-like hairs that store salt away from the working leaf tissue. Saltbush is valued as drought fodder and for revegetating salt-affected farmland.',
stats:[['Height','up to ~3 m'],['Leaves','silvery, covered in bladder cells'],['Photosynthesis','C4'],['Soils','saline, alkaline, clay']],
range:[[[138.5,-27],[143,-26],[147.5,-27.5],[148.5,-31],[146.5,-34.5],[143.5,-35.5],[140,-34.5],[137.5,-33],[135,-31],[134,-28.5]],[[116.5,-26],[121,-27],[123,-30.5],[120,-32.5],[117,-31.5]]],
sections:[
{h:'Salt balloons on the leaves',figs:['bladder'],html:`
<p><span class="key">Halophytes</span> must cope with high sodium in soil water. Saltbush moves excess salt into <span class="key">epidermal bladder cells</span>, tiny swollen hairs on the leaf surface. Kiani-Pouya et al. (2017) showed in quinoa and <i>Atriplex</i> that gently brushing these cells off made plants sensitive to salt. The bladders act as a salt dump that stores sodium outside the leaf\'s photosynthetic cells, help those cells retain potassium, and store small organic molecules that balance water pressure.</p>
<p>When old bladders burst or fall off, the stored salt is shed with them. The dense layer of bladders also reflects light, giving leaves their silvery look and reducing heat load.</p>`},
{h:'Saving water in heat',html:`
<p>Saltbush uses <span class="key">C4 photosynthesis</span>, concentrating carbon dioxide inside the leaf so that stomata can stay more closed in hot, dry weather. This improves water-use efficiency, important in the inland where rainfall is low and unreliable.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Useful to people',html:`
<p>Because it grows where crops fail, saltbush is planted on salt-affected land to lower water tables and provide grazing during droughts. Aboriginal people ate the seeds and leaves. Its high salt content means livestock eating it need extra fresh water.</p>`}
],
adaptations:[
{type:'Structural',title:'Epidermal bladder cells',text:'Store salt outside the photosynthetic tissue.'},
{type:'Physiological',title:'Salt sequestration',text:'Moves sodium away from working cells.'},
{type:'Physiological',title:'Potassium retention',text:'Keeps ion balance in leaf cells.'},
{type:'Structural',title:'Silvery, reflective leaves',text:'Reduce heat load.'},
{type:'Physiological',title:'C4 photosynthesis',text:'High water-use efficiency.'},
{type:'Structural',title:'Deep roots',text:'Reach water in dry inland soils.'}
],
diagrams:[
{id:'bladder',title:'Salt bladders on a saltbush leaf',cap:'Salt is moved from the leaf into balloon-like bladder cells on the surface, keeping it away from photosynthetic cells. After Kiani-Pouya et al. (2017). Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Epidermal bladder cells">
<defs><marker id="sbb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="40" y="130" width="520" height="70" class="acf"/>
${Array.from({length:8},(_,i)=>`<path class="ln" d="M${80+i*62},130 L${80+i*62},112"/><circle cx="${80+i*62}" cy="88" r="24" class="lnf"/>${Array.from({length:4},(_,k)=>`<circle cx="${72+i*62+(k%2)*14}" cy="${82+Math.floor(k/2)*12}" r="2.5" fill="#fff"/>`).join('')}`).join('')}
<path class="ac" d="M300,190 L300,140" marker-end="url(#sbb)"/>
<text x="200" y="172" class="a" text-anchor="middle">Photosynthetic cells</text>
<text x="300" y="40" class="s" text-anchor="middle">Bladder cells filled with salt</text>
<text x="300" y="218" class="s" text-anchor="middle">Na+ moved out of working tissue</text>
</svg>`}
],
terms:[
['Halophytes','Plants adapted to grow in salty soils or water.'],
['Epidermal bladder cells','Balloon-like modified hairs on leaf surfaces that store salt and other substances.']
],
quiz:[
{q:'Where does saltbush store excess salt?',o:['In roots only','In epidermal bladder cells on the leaves','In flowers','It excludes all salt'],a:1,e:'Kiani-Pouya et al. (2017).'},
{q:'What happened when bladder cells were brushed off?',o:['Plants grew faster','Plants became salt-sensitive','Nothing','Leaves turned red'],a:1,e:'Bladders are needed for salt tolerance.'},
{q:'What is a halophyte?',o:['A water plant','A plant adapted to salty soils','A plant without leaves','A parasitic plant'],a:1,e:'Saltbush is a classic example.'}
],
refs:[
'Kiani-Pouya, A., Roessner, U., Jayasinghe, N.S., Lutz, A., Rupasinghe, T., Bazihizina, N., Bohm, J., Alharbi, S., Hedrich, R. &amp; Shabala, S. (2017). Epidermal bladder cells confer salinity stress tolerance in the halophyte quinoa and <i>Atriplex</i> species. <i>Plant, Cell &amp; Environment</i> 40: 1900–1915.',
'Flowers, T.J. &amp; Colmer, T.D. (2008). Salinity tolerance in halophytes. <i>New Phytologist</i> 179: 945–963.'
]
});
