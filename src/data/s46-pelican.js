SPECIES.push({
id:'pelican',name:'Australian pelican',sci:'Pelecanus conspicillatus',group:'Birds',family:'Pelecanidae',
iucn:'Least Concern',epbc:'Listed marine',
tagline:'A huge-billed waterbird that scoops fish in a stretchy pouch and roams the continent to breed on desert lakes after floods.',
summary:'The Australian pelican is a large waterbird found on coasts, rivers and lakes throughout Australia. It has the longest bill of any bird, with a large, expandable throat pouch. Pelicans soar efficiently over long distances, and when floods fill inland salt lakes such as Kati Thanda–Lake Eyre, tens of thousands may gather to breed.',
stats:[['Wingspan','~2.3–2.6 m'],['Bill length','up to ~50 cm'],['Mass','~4–8 kg'],['Recorded movement','up to ~3200 km']],
range:[[[113.5,-22],[114.5,-26],[115,-31.5],[115.3,-34.3],[118,-35],[123,-33.8],[129,-31.6],[134,-32.6],[138,-35.5],[140.5,-38],[144,-38.4],[146.5,-39],[150,-37.4],[151,-33.6],[153.5,-28.5],[153,-25],[150.5,-22],[147,-19],[145.4,-15],[143.5,-10.8],[141.6,-12.6],[141.3,-17],[139,-17.4],[136,-15],[136.8,-12],[132,-11.3],[129.5,-14.7],[126.5,-14],[122.5,-17],[120,-19.8],[117,-20.6]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'A bill built as a scoop',figs:['pouch'],html:`
<p>The pelican\'s lower jaw consists of two thin, flexible bones that bow outward when the bill opens, stretching the elastic skin <span class="key">gular pouch</span> between them into a large scoop. A pelican plunges its bill into the water, traps fish along with several litres of water, then closes the bill and tilts its head to drain the water out of the sides before swallowing the fish. The pouch is a net, not a storage bag.</p>
<p>Pelicans often feed cooperatively, swimming in a line or a horseshoe to herd fish into shallow water, then dipping their bills together. This <span class="key">cooperative foraging</span> raises the catch per bird.</p>`},
{h:'Soaring across the continent',html:`
<p>With a wingspan of up to about 2.6 m and a light skeleton containing many air spaces (<span class="key">pneumatised bones</span>), pelicans can soar on thermals for hours with little flapping, climbing to thousands of metres. Johnston, Waterman and Manning (2015) analysed recoveries of more than 14 000 pelicans banded in South Australia and found movements of up to about 3200 km, with young birds crossing the species\' whole range within a year of fledging.</p>`},
{h:'Boom and bust breeding',figs:['boom'],html:`
<p>Much of inland Australia is dry for years at a time. When rare floods fill ephemeral lakes, fish and invertebrates multiply rapidly. Pelicans respond with <span class="key">opportunistic breeding</span>: large colonies form on islands in these lakes and breed while food lasts. As the water evaporates and becomes saltier, fish die and colonies can fail or be abandoned. This "boom and bust" strategy suits an unpredictable environment where breeding in fixed seasons would often fail.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Keeping cool and staying salty',html:`
<p>On hot days, pelicans flutter the thin, well-supplied skin of the pouch (<span class="key">gular fluttering</span>) to lose heat by evaporation. Like many seabirds they have <span class="key">salt glands</span> above the eyes that excrete excess salt, letting them feed and drink in salty coastal and inland waters.</p>`}
],
adaptations:[
{type:'Structural',title:'Expandable gular pouch',text:'Scoops fish and water; water is drained before swallowing.'},
{type:'Structural',title:'Flexible lower jaw',text:'Thin jaw bones bow outward to open the pouch.'},
{type:'Behavioural',title:'Cooperative fishing',text:'Groups herd fish into shallows.'},
{type:'Structural',title:'Pneumatised skeleton and long wings',text:'Allow energy-efficient soaring.'},
{type:'Behavioural',title:'Opportunistic breeding',text:'Breeds on inland lakes after rare floods.'},
{type:'Physiological',title:'Salt glands and gular fluttering',text:'Remove excess salt and shed heat.'}
],
diagrams:[
{id:'pouch',title:'How the pouch works',cap:'1: The bill plunges and the flexible lower jaw bows open, stretching the pouch. 2: Fish and water are trapped. 3: The bill closes and tilts to drain water, then fish are swallowed. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Pelican pouch feeding">
${[0,1,2].map(i=>`<g transform="translate(${30+i*190},40)"><path d="M10,40 L160,${i==2?20:40}" stroke="#ffa24a" stroke-width="6" stroke-linecap="round"/><path d="M10,46 Q85,${i==0?120:i==1?140:70} 160,${i==2?26:46}" class="ocf"/>${i==1?'<ellipse cx="80" cy="90" rx="16" ry="6" class="blf"/><ellipse cx="110" cy="82" rx="12" ry="5" class="blf"/>':''}${i==2?'<path d="M60,74 l-6,18 M90,70 l-4,18" stroke="#7fb8ff" stroke-width="2"/>':''}</g>`).join('')}
<text x="115" y="200" class="s" text-anchor="middle">1. Plunge, pouch opens</text><text x="305" y="200" class="s" text-anchor="middle">2. Fish trapped</text><text x="495" y="200" class="s" text-anchor="middle">3. Drain, then swallow</text>
</svg>`},
{id:'boom',title:'Boom and bust breeding on an inland lake',cap:'Floods fill the lake, fish multiply, pelicans arrive and breed. As the lake dries and turns salty, fish die and the colony disperses. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Boom and bust cycle">
<path d="M40,170 C120,170 140,50 240,50 C340,50 380,120 460,170 L560,170" class="ac" fill="none" stroke-width="3"/>
<text x="80" y="200" class="b">Flood fills lake</text><text x="240" y="36" class="a" text-anchor="middle">Fish boom, pelicans breed</text>
<text x="470" y="140" class="o">Lake dries,</text><text x="470" y="158" class="o">colony disperses</text>
<line class="ln" x1="40" y1="180" x2="560" y2="180"/>
</svg>`}
],
terms:[
['Gular pouch','An expandable skin pouch in the throat, between the lower jaw bones.'],
['Cooperative foraging','Individuals hunting together in a coordinated way.'],
['Pneumatised bones','Bones with internal air spaces connected to the respiratory system, reducing weight.'],
['Opportunistic breeding','Breeding whenever conditions become suitable rather than in a fixed season.'],
['Gular fluttering','Rapid vibration of the throat skin to increase evaporative heat loss.'],
['Salt glands','Glands that excrete concentrated salt solution, allowing animals to drink salty water.']
],
quiz:[
{q:'What is the pelican\'s pouch used for?',o:['Storing fish for days','Scooping fish and water like a net','Breathing','Display only'],a:1,e:'Water is drained before swallowing.'},
{q:'How far have banded Australian pelicans been recorded moving?',o:['About 30 km','About 300 km','Up to about 3200 km','They do not move'],a:2,e:'Johnston et al. (2015).'},
{q:'When do pelicans breed on inland lakes?',o:['Every spring','After floods fill the lakes','Only in drought','Never'],a:1,e:'Opportunistic, boom-and-bust breeding.'},
{q:'How do pelicans cope with salty water?',o:['They cannot','Salt glands excrete excess salt','They filter it through feathers','They avoid drinking'],a:1,e:'Salt glands above the eyes.'}
],
refs:[
'Johnston, G.R., Waterman, M.H. &amp; Manning, C.E. (2015). Movement and mortality of Australian pelicans (<i>Pelecanus conspicillatus</i>) banded at inland and coastal breeding sites in South Australia. <i>Pacific Conservation Biology</i> 21: 271–276.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1990). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 1: Ratites to Ducks. Oxford University Press.'
]
});
