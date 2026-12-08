SPECIES.push({
id:'river-red-gum',name:'River red gum',sci:'Eucalyptus camaldulensis',group:'Plants',family:'Myrtaceae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The great tree of inland rivers, built to survive floods, droughts and waterlogged soil.',
summary:'River red gums line rivers and floodplains across most of mainland Australia, including the Murray–Darling Basin. They need periodic flooding to regenerate, yet can survive long dry spells by drawing on groundwater. Glasshouse experiments by Akilan et al. (1997) showed that river red gums tolerate months of waterlogging by fresh water with no loss of growth, helped by new roots that form at the soil surface.',
stats:[['Height','up to ~45 m'],['Age','several hundred years'],['Seed','tiny, ~1 mm'],['Key need','periodic flooding']],
range:[[[116,-21],[125,-18],[135,-15],[142,-16],[148,-22],[151,-28],[148,-36],[141,-38],[136,-34],[130,-31],[122,-30],[115,-27]]],
sections:[
{h:'Living with floods',figs:['roots'],html:`
<p>Floodwater cuts off oxygen to roots. Akilan et al. (1997) kept young clonal river red gums waterlogged with fresh water for 16 weeks. Growth, leaf gas exchange and stomatal conductance were unaffected, and the trees produced <span class="key">adventitious roots</span> at the soil surface, where oxygen is available. These roots let the tree keep taking up water and nutrients while deeper roots are submerged.</p>`},
{h:'Flood-timed regeneration',figs:['cycle'],html:`
<p>River red gums shed huge numbers of tiny seeds. Seedlings establish best on damp, bare mud left as floodwaters recede, so successful recruitment is closely tied to flood timing (Roberts &amp; Marston 2011). Too much flooding drowns seedlings, while too little leaves the soil too dry, so river regulation that changes flood timing can stop regeneration.</p>`},
{h:'Surviving the dry',html:`
<p>Between floods, mature trees can draw water from shallow groundwater and the river bank. In long droughts they shed leaves and even branches, reducing water loss. This is why river red gums can persist for centuries along rivers that flow only some of the time, although rising salinity and lowered water tables can kill stands.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Adventitious roots',text:'Form at the surface during waterlogging.'},
{type:'Physiological',title:'Waterlogging tolerance',text:'Growth continues in flooded soil.'},
{type:'Physiological',title:'Groundwater use',text:'Deep roots tap water between floods.'},
{type:'Behavioural',title:'Mass seed release',text:'Huge numbers of tiny seeds.'},
{type:'Physiological',title:'Drought shedding',text:'Drops leaves and branches in drought.'},
{type:'Structural',title:'Long life',text:'Lives for centuries between rare floods.'}
],
diagrams:[
{id:'roots',title:'New roots at the surface',cap:'During waterlogging, adventitious roots grow near the soil surface where oxygen is available. After Akilan et al. (1997). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Adventitious roots">
<rect x="20" y="90" width="560" height="110" class="blf"/><text x="560" y="190" class="b" text-anchor="end">Waterlogged soil</text>
<rect x="285" y="20" width="30" height="110" class="ocf"/>
<path class="ac" d="M285,95 L220,100 M285,100 L230,112 M315,95 L380,100 M315,100 L370,112" stroke-width="2"/>
<path class="ln" d="M300,130 L300,190 M300,150 L260,180 M300,150 L340,180"/>
<text x="120" y="80" class="a">Adventitious roots</text>
</svg>`},
{id:'cycle',title:'Regeneration needs the right flood',cap:'A flood followed by drying exposes damp mud where seeds germinate; too much or too little water fails. After Roberts &amp; Marston (2011). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Flood and germination cycle">
<defs><marker id="rrg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="54" rx="10" class="blf"/><text x="100" y="82" class="b" text-anchor="middle">Flood</text>
<rect x="220" y="50" width="160" height="54" rx="10" class="ocf"/><text x="300" y="82" class="o" text-anchor="middle">Receding, damp mud</text>
<rect x="420" y="50" width="160" height="54" rx="10" class="acf"/><text x="500" y="82" class="a" text-anchor="middle">Seedlings</text>
<path class="ac" d="M182,77 L216,77" marker-end="url(#rrg)"/><path class="ac" d="M382,77 L416,77" marker-end="url(#rrg)"/>
</svg>`}
],
terms:[
['Adventitious roots','Roots that grow from stems or other unusual places rather than from the main root system.']
],
quiz:[
{q:'What did Akilan et al. (1997) find in waterlogged red gums?',o:['They died within weeks','Growth was unaffected and surface roots formed','Leaves turned red','Seeds sprouted'],a:1,e:'Adventitious roots helped.'},
{q:'Where do seedlings establish best?',o:['Under deep water','On damp mud after floods recede','On dry sand dunes','In rock crevices'],a:1,e:'Roberts & Marston (2011).'},
{q:'How do mature trees survive drought?',o:['Groundwater and shedding leaves','Storing water in bark','Dormant seeds only','Floating'],a:0,e:'They tap groundwater and reduce leaf area.'}
],
refs:[
'Akilan, K., Farrell, R.C.C., Bell, D.T. &amp; Marshall, J.K. (1997). Responses of clonal river red gum (<i>Eucalyptus camaldulensis</i>) to waterlogging by fresh and salt water. <i>Australian Journal of Experimental Agriculture</i> 37: 243–248.',
'Roberts, J. &amp; Marston, F. (2011). <i>Water Regime for Wetland and Floodplain Plants: A Source Book for the Murray–Darling Basin</i>. National Water Commission, Canberra.'
]
});
