SPECIES.push({
id:'sawfish',name:'Largetooth sawfish',sci:'Pristis pristis',group:'Fish',family:'Pristidae',
iucn:'Critically Endangered',epbc:'Vulnerable',
tagline:'A ray with a toothed saw that senses hidden prey electrically and slashes like a sword.',
summary:'Sawfishes are large rays with a long, flat snout, the rostrum, edged with tooth-like structures. Northern Australia is one of the last strongholds for the largetooth sawfish, which can exceed 6 m. Young sawfish grow up far upstream in rivers such as the Fitzroy in Western Australia, then move to estuaries and coastal waters as adults. Research by Wueringer and colleagues showed that the saw is both a sensory organ and a weapon.',
stats:[['Length','up to ~6–7 m'],['Rostrum','~1/4 of body length'],['Nursery','freshwater rivers'],['Main threat','entanglement in nets']],
range:[],
points:[[123.6,-17.8,'Fitzroy River (WA)'],[130.5,-13.7,'Daly River (NT)'],[141.6,-15.5,'Gulf of Carpentaria rivers']],
sections:[
{h:'A saw that senses',figs:['saw'],html:`
<p>The rostrum is covered with thousands of electroreceptors, the <span class="key">ampullae of Lorenzini</span>, especially on its underside. Wueringer et al. (2012) showed that sawfish respond to weak electric fields like those produced by hidden prey, including fields in open water, not only on the bottom. Pores of the <span class="key">lateral line</span> on the saw also detect water movement. The saw thus extends the sensory range of the fish far in front of its mouth.</p>`},
{h:'A saw that strikes',figs:['strike'],html:`
<p>In the same study, sawfish swiped the saw rapidly from side to side to impale or stun fish on the rostral teeth, then pinned prey against the bottom before turning to swallow it. Strikes were strong enough to cut dead fish in half. The saw was previously thought to be mainly a rake for digging in sand. The rostral "teeth" are modified scales, not true teeth, and are not replaced if lost.</p>`},
{h:'Growing up in rivers',html:`
<p>Largetooth sawfish give birth to live young in estuaries. Juveniles swim far upstream into fresh water, where they spend their first years in deep river pools with fewer large predators. Moving between fresh and salt water requires strong <span class="key">osmoregulation</span>. Adults return to coastal and marine habitats.</p>
<p>The saw is easily tangled in fishing nets, which is the main reason sawfish have declined worldwide.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Toothed rostrum',text:'A saw edged with modified scales.'},
{type:'Physiological',title:'Electroreceptive saw',text:'Ampullae of Lorenzini detect prey fields.'},
{type:'Behavioural',title:'Side-to-side strikes',text:'Impale or stun prey with the saw.'},
{type:'Structural',title:'Lateral line on rostrum',text:'Detects water movement ahead of the mouth.'},
{type:'Physiological',title:'Osmoregulation',text:'Lives in fresh, brackish and salt water.'},
{type:'Behavioural',title:'River nurseries',text:'Juveniles grow up far upstream.'}
],
diagrams:[
{id:'saw',title:'Sensors on the saw',cap:'Thousands of electroreceptors and lateral line pores cover the rostrum, extending the sawfish\'s senses far ahead of its mouth. After Wueringer et al. (2012). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Sawfish rostrum sensors">
<path class="lnf" d="M40,100 L300,95 L300,125 L40,120 Z"/>
${Array.from({length:12},(_,i)=>`<path class="oc" d="M${50+i*21},98 l4,-10 l4,10 M${50+i*21},122 l4,10 l4,-10"/>`).join('')}
${Array.from({length:30},(_,i)=>`<circle cx="${55+(i%15)*16}" cy="${105+Math.floor(i/15)*10}" r="2" fill="var(--ac)"/>`).join('')}
<path class="blf" d="M300,80 Q400,40 520,90 Q560,110 520,130 Q400,180 300,140 Z"/>
<text x="170" y="60" class="o" text-anchor="middle">Rostral teeth (modified scales)</text>
<text x="170" y="170" class="a" text-anchor="middle">Electroreceptor pores</text>
<text x="420" y="115" class="b" text-anchor="middle">Body</text>
</svg>`},
{id:'strike',title:'Hunting sequence',cap:'Detect prey with electroreceptors, strike with rapid side-to-side swipes, pin prey to the bottom, then swallow. After Wueringer et al. (2012). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Sawfish hunting sequence">
<defs><marker id="sfa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="10" y="70" width="130" height="56" rx="10" class="acf"/><text x="75" y="103" class="a" text-anchor="middle">Detect</text>
<rect x="160" y="70" width="130" height="56" rx="10" class="ocf"/><text x="225" y="103" class="o" text-anchor="middle">Swipe saw</text>
<rect x="310" y="70" width="130" height="56" rx="10" class="blf"/><text x="375" y="103" class="b" text-anchor="middle">Pin to bottom</text>
<rect x="460" y="70" width="130" height="56" rx="10" class="lnf"/><text x="525" y="103" class="s" text-anchor="middle">Swallow</text>
<path class="ac" d="M142,98 L156,98" marker-end="url(#sfa)"/><path class="ac" d="M292,98 L306,98" marker-end="url(#sfa)"/><path class="ac" d="M442,98 L456,98" marker-end="url(#sfa)"/>
</svg>`}
],
terms:[
['Osmoregulation','Control of water and salt balance in the body.']
],
quiz:[
{q:'What did Wueringer et al. (2012) show about the saw?',o:['It is only for digging','It senses prey and strikes them','It is used for display only','It stores fat'],a:1,e:'Both a sensory organ and a weapon.'},
{q:'What are rostral "teeth"?',o:['True teeth','Modified scales','Bone spikes','Cartilage rods'],a:1,e:'They are not replaced if lost.'},
{q:'Where do young largetooth sawfish grow up?',o:['Deep ocean','Freshwater rivers','Coral reefs','Mangrove trees'],a:1,e:'Such as the Fitzroy River.'}
],
refs:[
'Wueringer, B.E., Squire, L., Kajiura, S.M., Hart, N.S. &amp; Collin, S.P. (2012). The function of the sawfish\'s saw. <i>Current Biology</i> 22: R150–R151.',
'Last, P.R. &amp; Stevens, J.D. (2009). <i>Sharks and Rays of Australia</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
