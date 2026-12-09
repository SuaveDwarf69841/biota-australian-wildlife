SPECIES.push({
id:'noisy-miner',name:'Noisy miner',sci:'Manorina melanocephala',group:'Birds',family:'Meliphagidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A native honeyeater whose gangs drive almost every other small bird out of their patch.',
summary:'The noisy miner is a loud, grey honeyeater of eastern Australia that lives in large, cooperative colonies. Colony members gang up to chase away other small birds, even those far bigger than themselves. Maron et al. (2013) combined results from many studies and found that where noisy miners are abundant, the number and variety of small woodland birds fall sharply. Because of this, aggressive exclusion of birds by noisy miners is listed as a key threatening process under national law.',
stats:[['Length','about 26 cm'],['Social life','Large colonies'],['Habitat','Open woodland and edges'],['Diet','Nectar, insects, sap-sucker lerps']],
range:[],
points:[[152.0,-27.0,'SE Queensland'],[149.0,-33.0,'Central NSW'],[145.0,-37.5,'Victoria'],[147.3,-42.0,'Tasmania']],
sections:[
{h:'A gang that rules the trees',figs:['mob'],html:`
<p>Noisy miners live in colonies that defend a shared territory. When another bird arrives, an alarm call brings many miners together to chase, peck and harass the intruder until it leaves. This group attack is called <span class="key">mobbing</span>. Maron et al. (2013) found that small insect-eating birds are especially affected, so whole patches of woodland can end up with few bird species apart from miners.</p>`},
{h:'Edges and open woodland',figs:['edge'],html:`
<p>Noisy miners thrive where woodland has been thinned or broken into small patches with long edges and little understorey. These conditions suit their open-country foraging and make it easy to see and attack intruders. Dense shrubs give small birds places to hide, so restoring understorey and larger patches can reduce miner dominance.</p>`},
{h:'Helpers at the nest',html:`
<p>Noisy miners use <span class="key">cooperative breeding</span>. Many adult males help feed nestlings that are not their own, so a single nest may be fed by many helpers. This large, cooperative workforce helps colonies grow quickly and hold territories against other birds.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Colony mobbing',text:'Groups drive out other birds.'},
{type:'Behavioural',title:'Alarm calls',text:'Rally colony members fast.'},
{type:'Behavioural',title:'Cooperative breeding',text:'Helpers feed nestlings.'},
{type:'Behavioural',title:'Edge specialist',text:'Thrives in open, fragmented woodland.'},
{type:'Behavioural',title:'Broad diet',text:'Nectar, insects and lerps.'},
{type:'Behavioural',title:'Shared territory',text:'Colonies hold large areas.'}
],
diagrams:[
{id:'mob',title:'How a mob forms',cap:'An intruder triggers alarm calls, colony members gather and attack until it leaves. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Mobbing sequence">
<defs><marker id="nmn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Intruder</text><text x="100" y="102" class="s" text-anchor="middle">small bird arrives</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Alarm calls</text><text x="300" y="102" class="s" text-anchor="middle">miners gather</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Mobbing</text><text x="500" y="102" class="s" text-anchor="middle">intruder leaves</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#nmn)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#nmn)"/>
</svg>`},
{id:'edge',title:'Where miners win',cap:'Small, open patches with long edges favour miners; large patches with dense understorey favour other small birds. After Maron et al. (2013). Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Habitat and miner dominance">
<rect x="30" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="155" y="65" class="o" text-anchor="middle">Open, fragmented</text>
<text x="155" y="100" class="s" text-anchor="middle">many miners, few small birds</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="445" y="65" class="a" text-anchor="middle">Dense understorey</text>
<text x="445" y="100" class="s" text-anchor="middle">fewer miners, more birds</text>
</svg>`}
],
terms:[
['Mobbing','When a group of animals jointly harasses a predator or competitor to drive it away.']
],
quiz:[
{q:'What did Maron et al. (2013) find where noisy miners are common?',o:['More small birds','Far fewer small bird species','No change','More insects only'],a:1,e:'A meta-analysis of many studies.'},
{q:'Which habitat favours noisy miners?',o:['Dense rainforest','Open, fragmented woodland edges','Open ocean','Alpine snowfields'],a:1,e:'Little understorey helps them.'},
{q:'Who feeds noisy miner nestlings?',o:['Only the mother','Many helpers, mostly males','No one','Other species'],a:1,e:'Cooperative breeding.'}
],
refs:[
'Maron, M., Grey, M.J., Catterall, C.P., Major, R.E., Oliver, D.L., Clarke, M.F., Loyn, R.H., Mac Nally, R., Davidson, I. &amp; Thomson, J.R. (2013). Avifaunal disarray due to a single despotic species. <i>Diversity and Distributions</i> 19: 1468–1479.'
]
});
