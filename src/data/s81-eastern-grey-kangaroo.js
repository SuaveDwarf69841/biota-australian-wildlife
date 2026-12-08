SPECIES.push({
id:'eastern-grey-kangaroo',name:'Eastern grey kangaroo',sci:'Macropus giganteus',group:'Marsupials',family:'Macropodidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A grazing kangaroo of eastern woodlands that stays safe by watching from the edge of the mob.',
summary:'The eastern grey kangaroo is a large grazing kangaroo of the woodlands, grasslands and forest edges of eastern Australia and Tasmania. It lives in loose groups called mobs that shift in size and membership through the day. Feeding in open country exposes kangaroos to predators such as dingoes, so they balance eating with scanning for danger. Colagross and Cockburn (1993) showed that a kangaroo\'s vigilance depends on where it stands in the group and how far it is from cover.',
stats:[['Male mass','up to ~65 kg'],['Female mass','~17–40 kg'],['Diet','grasses and forbs'],['Activity','dawn, dusk and night']],
range:[[[142.5,-11],[143.8,-14],[145.5,-16.8],[146.5,-19],[149,-21],[150.8,-23],[153.3,-27],[153.6,-29],[152.6,-32.5],[151,-34.5],[150,-37],[147.5,-37.9],[145,-38.4],[141,-38],[140.8,-35],[143.5,-33],[144.5,-29],[144,-25],[143,-20],[142,-15]],[[144.6,-40.6],[148.3,-40.9],[148.3,-42.2],[147.2,-43.5],[145.2,-42.4]]],
sections:[
{h:'Watching while eating',figs:['vigil'],html:`
<p>Every second spent looking up is a second not spent eating. This trade-off is measured as <span class="key">vigilance</span>, the proportion of time an animal spends scanning for danger. Colagross &amp; Cockburn (1993) found that females with young, kangaroos on the edge of a group and those far from cover were the most vigilant. Group size itself did not directly change vigilance; its effect came through the <span class="key">edge effect</span>, since animals on the outside of a mob are most exposed to attack.</p>`},
{h:'Grazing teeth and gut',html:`
<p>Grasses are tough and abrasive. Kangaroo molars move forward along the jaw through life and are shed at the front as they wear, a pattern called <span class="key">molar progression</span>, so fresh grinding surfaces keep coming into use. A large forestomach houses microbes that ferment grass, and kangaroos can regurgitate and re-chew food.</p>`},
{h:'Efficient hopping',figs:['hop'],html:`
<p>When hopping, the long Achilles tendons stretch on landing and recoil on take-off, storing and returning elastic energy like a spring. Above moderate speeds, hopping faster costs little extra energy, which makes it efficient for travelling between feeding areas.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Adjustable vigilance',text:'Scans more on the group edge and far from cover.'},
{type:'Behavioural',title:'Mob living',text:'Groups share predator detection.'},
{type:'Structural',title:'Molar progression',text:'New molars move forward as old ones wear.'},
{type:'Physiological',title:'Forestomach fermentation',text:'Microbes digest grass.'},
{type:'Structural',title:'Elastic tendons',text:'Store and return energy while hopping.'},
{type:'Behavioural',title:'Crepuscular feeding',text:'Feeds mostly at dawn, dusk and night.'}
],
diagrams:[
{id:'vigil',title:'Who watches most',cap:'Kangaroos on the edge of a mob and those far from cover were more vigilant than those in the centre or near cover. After Colagross &amp; Cockburn (1993). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Vigilance in a kangaroo mob">
<rect x="20" y="30" width="120" height="180" rx="12" class="acf"/><text x="80" y="125" class="a" text-anchor="middle">Cover</text>
<ellipse cx="360" cy="120" rx="170" ry="80" class="lnf"/>
${[[300,110],[340,130],[380,100],[360,150],[410,125]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" class="blf"/>`).join('')}
${[[220,90],[250,180],[480,80],[500,160],[360,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" class="ocf"/>`).join('')}
<text x="360" y="225" class="s" text-anchor="middle">Centre: less vigilant (blue). Edge: more vigilant (orange)</text>
<text x="575" y="24" class="o" text-anchor="end">Far from cover</text>
</svg>`},
{id:'hop',title:'Spring in the step',cap:'On landing the Achilles tendon stretches and stores elastic energy; on take-off it recoils and returns much of that energy. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Elastic energy storage in hopping">
<defs><marker id="egk" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,150 L580,150"/>
<path class="ac" d="M60,150 Q160,30 260,150 Q360,30 460,150" stroke-dasharray="5 5"/>
<rect x="210" y="165" width="100" height="44" rx="8" class="ocf"/><text x="260" y="192" class="o" text-anchor="middle">Store</text>
<rect x="410" y="165" width="100" height="44" rx="8" class="acf"/><text x="460" y="192" class="a" text-anchor="middle">Return</text>
<path class="ac" d="M312,187 L406,187" marker-end="url(#egk)"/>
<text x="300" y="240" class="s" text-anchor="middle">Achilles tendon acts like a spring</text>
</svg>`}
],
terms:[
['Vigilance','The proportion of time an animal spends scanning for predators or threats.'],
['Edge effect','In animal groups, the greater exposure to predators of individuals on the outside of the group.'],
['Molar progression','Forward movement of molars along the jaw through life, with worn teeth shed at the front.']
],
quiz:[
{q:'Which kangaroos were most vigilant?',o:['Those in the centre','Those on the edge and far from cover','Young males only','Sleeping kangaroos'],a:1,e:'Colagross & Cockburn (1993).'},
{q:'Did group size directly affect vigilance?',o:['Yes, strongly','No, only through the edge effect','Only in males','Only at night'],a:1,e:'The effect was indirect.'},
{q:'What is molar progression?',o:['Teeth growing longer','Molars moving forward as front ones are shed','Losing all teeth','Tooth enamel thickening'],a:1,e:'Keeps fresh grinding surfaces.'}
],
refs:[
'Colagross, A.M.L. &amp; Cockburn, A. (1993). Vigilance and grouping in the eastern grey kangaroo, <i>Macropus giganteus</i>. <i>Australian Journal of Zoology</i> 41: 325–334.',
'Dawson, T.J. (2012). <i>Kangaroos</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
