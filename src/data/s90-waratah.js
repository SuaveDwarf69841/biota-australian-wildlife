SPECIES.push({
id:'waratah',name:'Waratah',sci:'Telopea speciosissima',group:'Plants',family:'Proteaceae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'A blazing red flower head built for honeyeaters, on a shrub that resprouts after bushfire.',
summary:'The waratah is a shrub of the sandstone country around Sydney and the state flower of New South Wales. Each spring it carries a large dome of red flowers surrounded by red bracts. The flowers produce copious nectar and are pollinated mainly by honeyeaters and other birds. After fire, waratahs resprout from a woody base. Whelan and Denham (2009) investigated why fruits form mostly at the top of the flower head.',
stats:[['Height','~2–4 m'],['Flower head','~10–15 cm across'],['Pollinators','mainly honeyeaters'],['Fire response','resprouts from lignotuber']],
range:[[[150.0,-32.6],[151.5,-32.8],[151.4,-34.2],[150.7,-35.4],[150.2,-35.2],[150.2,-33.8]]],
sections:[
{h:'Built for birds',figs:['head'],html:`
<p>Waratah flowers show classic <span class="key">bird pollination</span> features: bright red colour, which birds see well but many insects do not, robust structure that supports perching birds, and large amounts of dilute nectar. Each flower\'s style carries pollen on a platform near its tip, called a <span class="key">pollen presenter</span>, so a bird probing for nectar gets pollen dusted onto its forehead and carries it to the next plant.</p>`},
{h:'Fruit at the top',figs:['fruit'],html:`
<p>Whelan &amp; Denham (2009) studied why waratah fruits are concentrated at the top of each flower head. Hand-pollination did not increase fruit set, so fruit set was not generally limited by pollen. In <i>T. speciosissima</i> the top flowers open last, so being first did not explain their success. The authors concluded that some other process, possibly resource allocation within the inflorescence, limits fruit to the uppermost flowers.</p>`},
{h:'Rising from the ashes',html:`
<p>Waratahs grow from a <span class="key">lignotuber</span>, a woody swelling at the stem base packed with buds and stored reserves. After fire kills the stems, new shoots grow from the lignotuber, and plants often flower strongly in the years after a burn, when competition is reduced and light is abundant.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Red flower heads',text:'Highly visible to birds.'},
{type:'Physiological',title:'Copious nectar',text:'Rewards honeyeater visits.'},
{type:'Structural',title:'Pollen presenters',text:'Place pollen on visiting birds.'},
{type:'Structural',title:'Sturdy inflorescence',text:'Supports perching birds.'},
{type:'Structural',title:'Lignotuber',text:'Resprouts after fire.'},
{type:'Physiological',title:'Post-fire flowering',text:'Flowers strongly after a burn.'}
],
diagrams:[
{id:'head',title:'How a honeyeater pollinates a waratah',cap:'Probing for nectar, a honeyeater brushes against pollen presenters at the style tips and carries pollen to other flower heads. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Bird pollination of waratah">
<ellipse cx="250" cy="120" rx="90" ry="70" class="ocf"/>
${Array.from({length:12},(_,i)=>{const a=-Math.PI*0.9+i*Math.PI*0.15;return `<path class="oc" d="M250,120 L${250+Math.cos(a)*105},${120+Math.sin(a)*90}"/><circle cx="${250+Math.cos(a)*105}" cy="${120+Math.sin(a)*90}" r="4" fill="#ffd84a"/>`}).join('')}
<path class="lnf" d="M420,70 Q470,50 510,70 Q520,90 490,100 L440,95 Z"/><path class="ln" d="M420,80 L360,85" stroke-width="3"/>
<text x="470" y="130" class="s" text-anchor="middle">Honeyeater</text>
<text x="90" y="30" class="a">Pollen presenters</text>
<text x="250" y="225" class="o" text-anchor="middle">Red bracts and flowers</text>
</svg>`},
{id:'fruit',title:'Where fruits form',cap:'In waratah flower heads most fruits develop from the topmost flowers, even though these open last in T. speciosissima. After Whelan &amp; Denham (2009). Schematic.',
svg:`<svg viewBox="0 0 600 230" role="img" aria-label="Fruit position on inflorescence">
<path class="ln" d="M300,210 L300,30"/>
${Array.from({length:8},(_,i)=>`<ellipse cx="${i%2?330:270}" cy="${50+i*20}" rx="14" ry="8" class="${i<3?'acf':'lnf'}"/>`).join('')}
<text x="360" y="70" class="a">Top: most fruits</text>
<text x="360" y="180" class="s">Lower: few fruits</text>
</svg>`}
],
terms:[
['Bird pollination','Pollination carried out by birds, usually associated with red, robust, nectar-rich flowers.'],
['Pollen presenter','The tip of the style that holds the plant\'s own pollen for collection by visitors.']
],
quiz:[
{q:'Which animals mainly pollinate waratahs?',o:['Bees','Honeyeaters','Moths','Wind'],a:1,e:'Classic bird-pollinated flowers.'},
{q:'Did hand pollination increase fruit set?',o:['Yes, greatly','No','Only at the base','Only after fire'],a:1,e:'Whelan & Denham (2009).'},
{q:'How do waratahs recover after fire?',o:['Seeds only','Resprout from a lignotuber','They die','Root suckers from neighbours'],a:1,e:'Woody base with buds.'}
],
refs:[
'Whelan, R.J. &amp; Denham, A. (2009). Causes of spatial patterns of fruit set in waratah: temporal vs. spatial interactions between flowers on an inflorescence. <i>Austral Ecology</i> 34: 24–34.'
]
});
