SPECIES.push({
id:'barramundi',name:'Barramundi',sci:'Lates calcarifer',group:'Fish',family:'Latidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A big predatory fish of northern rivers that starts life as a male and later becomes female.',
summary:'Barramundi live in rivers, estuaries and coastal waters across northern Australia. They migrate between fresh and salt water, spawning in estuaries and growing up in rivers and swamps. Most barramundi mature first as males and later change into females. Davis (1982) found that in the Northern Territory males first mature at about 60 cm, and most fish change sex at about 90 cm.',
stats:[['Maximum length','~1.5 m+'],['First maturity (male)','~55–60 cm'],['Sex change','~85–90 cm'],['Habitat','Rivers, estuaries, coast']],
range:[],
points:[[130.8,-12.5,'Darwin'],[140.8,-17.5,'Gulf of Carpentaria'],[150.5,-23.4,'Rockhampton']],
sections:[
{h:'Male first, female later',figs:['sex'],html:`
<p>Barramundi show <span class="key">protandry</span>, a kind of <span class="key">sequential hermaphroditism</span> in which fish mature as males and later become females. Davis (1982) examined fish from the Northern Territory and the Gulf of Carpentaria. Males first matured at around 55–60 cm and most fish changed sex at around 85–90 cm, usually after spawning as males. Since larger females produce many more eggs, it pays for the biggest fish to be female.</p>`},
{h:'Between salt and fresh water',figs:['migrate'],html:`
<p>Adults spawn in estuaries and coastal waters around the start of the wet season. Young fish move into floodplain swamps and rivers, where food is abundant, then return downstream as they mature. Moving between fresh and salt water requires the gills and kidneys to switch from absorbing salts to excreting them, an example of <span class="key">osmoregulation</span>.</p>`},
{h:'An ambush predator',html:`
<p>Barramundi hide near snags and banks and engulf passing fish and crustaceans by rapidly opening a large mouth, sucking prey in. Their eyes reflect light because of a reflective layer behind the retina, helping them hunt in murky water and at night.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Protandry',text:'Males first, females later.'},
{type:'Physiological',title:'Salt balance switching',text:'Moves between fresh and salt water.'},
{type:'Behavioural',title:'Estuary spawning',text:'Spawns near the wet season.'},
{type:'Behavioural',title:'Floodplain nurseries',text:'Young grow in swamps and rivers.'},
{type:'Structural',title:'Large mouth',text:'Sucks in prey rapidly.'},
{type:'Structural',title:'Reflective eyes',text:'Help vision in murky water.'}
],
diagrams:[
{id:'sex',title:'Size at maturity and sex change',cap:'Northern Territory fish first mature as males at ~60 cm and most change to females at ~90 cm. Data from Davis (1982).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Barramundi sex change sizes">
<path class="ln" d="M40,110 L570,110"/>
<path class="ln" d="M40,104 L40,116 M215,104 L215,116 M390,104 L390,116 M565,104 L565,116"/>
<text x="40" y="134" class="s" text-anchor="start">0</text><text x="215" y="134" class="s" text-anchor="middle">60 cm</text><text x="390" y="134" class="s" text-anchor="middle">90 cm</text><text x="565" y="134" class="s" text-anchor="end">120 cm</text>
<rect x="40" y="70" width="175" height="30" class="blf"/><rect x="215" y="70" width="175" height="30" class="acf"/><rect x="390" y="70" width="175" height="30" class="ocf"/>
<text x="127" y="60" class="b" text-anchor="middle">Juvenile</text><text x="302" y="60" class="a" text-anchor="middle">Male</text><text x="477" y="60" class="o" text-anchor="middle">Female</text>
</svg>`},
{id:'migrate',title:'A life between salt and fresh water',cap:'Spawning in estuaries, growth in fresh water, then a return downstream to breed. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Barramundi migration">
<defs><marker id="brm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="200" height="70" rx="10" class="blf"/><text x="120" y="82" class="b" text-anchor="middle">Estuary</text><text x="120" y="104" class="s" text-anchor="middle">spawning</text>
<rect x="380" y="50" width="200" height="70" rx="10" class="acf"/><text x="480" y="82" class="a" text-anchor="middle">Rivers and swamps</text><text x="480" y="104" class="s" text-anchor="middle">growth</text>
<path class="ac" d="M224,70 L376,70" marker-end="url(#brm)"/><path class="ac" d="M376,100 L224,100" marker-end="url(#brm)"/>
<text x="300" y="58" class="s" text-anchor="middle">Young move upstream</text><text x="300" y="130" class="s" text-anchor="middle">Adults return</text>
</svg>`}
],
terms:[
['Protandry','Sex change in which an individual first matures as a male and may later become a female.']
],
quiz:[
{q:'What sex are most young adult barramundi?',o:['Female','Male','Both at once','Neither'],a:1,e:'They are protandrous.'},
{q:'At what size do most change sex in the NT?',o:['~30 cm','~90 cm','~150 cm','Never'],a:1,e:'Davis (1982).'},
{q:'Where do barramundi spawn?',o:['Upper rivers','Estuaries and coast','Lakes only','Open ocean far offshore'],a:1,e:'Young move upstream.'}
],
refs:[
'Davis, T.L.O. (1982). Maturity and sexuality in barramundi, <i>Lates calcarifer</i> (Bloch), in the Northern Territory and south-eastern Gulf of Carpentaria. <i>Australian Journal of Marine and Freshwater Research</i> 33: 529–545.',
'Allen, G.R., Midgley, S.H. &amp; Allen, M. (2002). <i>Field Guide to the Freshwater Fishes of Australia</i>. Western Australian Museum, Perth.'
]
});
