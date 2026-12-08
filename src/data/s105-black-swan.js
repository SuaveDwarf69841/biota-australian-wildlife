SPECIES.push({
id:'black-swan',name:'Black swan',sci:'Cygnus atratus',group:'Birds',family:'Anatidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A black swan with curly wing feathers that signal status, and a talent for breeding whenever water appears.',
summary:'Black swans live on lakes, swamps, estuaries and flooded inland wetlands across southern and eastern Australia. They can breed at almost any time of year when water levels and food are suitable, and move long distances to newly filled wetlands. Both sexes grow curled ornamental feathers on their wings. Kraaijeveld et al. (2004) found that birds with more curled feathers won more contests and held better feeding areas for their cygnets.',
stats:[['Wingspan','~1.6–2 m'],['Mass','~4–9 kg'],['Clutch','~4–7 eggs'],['Diet','Water plants and algae']],
range:[[[114.5,-28],[118,-30],[119.5,-33.5],[117.5,-35],[115,-34.5]],[[138,-31],[146,-27],[151,-27],[153,-29],[150,-37],[146,-39],[141,-38.5],[137,-35]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[145.5,-43.4]]],
sections:[
{h:'Curly feathers as a badge',figs:['curl'],html:`
<p>Black swans of both sexes grow curled feathers on the folded wing. Kraaijeveld et al. (2004) found that the number of curled feathers rises until birds mature at about two years, and that partners tend to have similar numbers. Birds with more curled feathers won more contests against rivals of the same sex, and highly ornamented pairs held favoured feeding areas longer, with better cygnet survival. The feathers therefore act as a signal of <span class="key">social dominance</span> in both sexes.</p>`},
{h:'Breeding when the water comes',figs:['breed'],html:`
<p>Australian wetlands fill and dry unpredictably. Black swans practise <span class="key">opportunistic breeding</span>: they can nest in any month when water and food are available, and are often <span class="key">nomadic</span>, flying at night to newly flooded inland lakes (Marchant &amp; Higgins 1990). Both parents incubate and guard the cygnets.</p>`},
{h:'Feeding with a long neck',html:`
<p>A neck longer than that of most waterbirds lets black swans upend and reach water plants up to about a metre below the surface. Like other waterfowl, they replace all their flight feathers at once during moult and cannot fly for several weeks, so they gather on large, safe waters while the new feathers grow.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Curled wing feathers',text:'Signal dominance in both sexes.'},
{type:'Behavioural',title:'Opportunistic breeding',text:'Nests whenever conditions suit.'},
{type:'Behavioural',title:'Nomadic movements',text:'Flies to newly filled wetlands.'},
{type:'Structural',title:'Long neck',text:'Reaches deep water plants.'},
{type:'Behavioural',title:'Shared parenting',text:'Both parents incubate and guard.'},
{type:'Physiological',title:'Simultaneous moult',text:'All flight feathers replaced at once.'}
],
diagrams:[
{id:'curl',title:'More curled feathers, more wins',cap:'Birds with more curled wing feathers won more dominance contests and held better cygnet feeding areas. After Kraaijeveld et al. (2004). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Ornament and dominance">
<defs><marker id="bsw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="60" width="160" height="54" rx="10" class="ocf"/><text x="100" y="92" class="o" text-anchor="middle">More curled feathers</text>
<rect x="220" y="60" width="160" height="54" rx="10" class="acf"/><text x="300" y="92" class="a" text-anchor="middle">Win more contests</text>
<rect x="420" y="60" width="160" height="54" rx="10" class="blf"/><text x="500" y="92" class="b" text-anchor="middle">Better cygnet survival</text>
<path class="ac" d="M182,87 L216,87" marker-end="url(#bsw)"/><path class="ac" d="M382,87 L416,87" marker-end="url(#bsw)"/>
</svg>`},
{id:'breed',title:'Breeding follows water, not the calendar',cap:'Where wetlands fill unpredictably, swans move in and nest whenever water and food allow. After Marchant &amp; Higgins (1990). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Water level and breeding">
<path class="ln" d="M60,160 L570,160"/><text x="60" y="185" class="s">Time</text>
<path class="ac" d="M60,150 Q120,150 150,90 Q180,60 220,140 Q300,155 360,150 Q400,70 440,60 Q490,70 520,150 L570,150" stroke-width="3" fill="none"/>
<text x="70" y="40" class="a">Water level</text>
<rect x="160" y="96" width="40" height="20" class="ocf"/><rect x="420" y="80" width="60" height="20" class="ocf"/>
<text x="460" y="40" class="o" text-anchor="middle">Nesting</text>
</svg>`}
],
terms:[
['Social dominance','A consistent advantage of some individuals over others in contests for resources such as food or space.']
],
quiz:[
{q:'What do curled wing feathers signal?',o:['Age only','Social dominance','Sickness','Moult'],a:1,e:'Kraaijeveld et al. (2004).'},
{q:'When do black swans breed?',o:['Only spring','Whenever water and food allow','Only winter','Every second year'],a:1,e:'Opportunistic breeding.'},
{q:'Why can moulting swans not fly?',o:['They lose all flight feathers at once','Their wings shrink','They are too heavy','They hibernate'],a:0,e:'A simultaneous moult.'}
],
refs:[
'Kraaijeveld, K., Gregurke, J., Hall, C., Komdeur, J. &amp; Mulder, R.A. (2004). Mutual ornamentation, sexual selection, and social dominance in the black swan. <i>Behavioral Ecology</i> 15: 380–389.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1990). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, vol. 1. Oxford University Press, Melbourne.'
]
});
