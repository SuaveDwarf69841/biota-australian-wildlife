SPECIES.push({
id:'orange-clownfish',name:'Orange clownfish',sci:'Amphiprion percula',group:'Fish',family:'Pomacentridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A reef fish that lives safely among stinging tentacles and can change from male to female.',
summary:'The orange clownfish lives on the northern Great Barrier Reef, sheltering among the stinging tentacles of large sea anemones. A protective mucus coat stops the anemone from stinging it. Each anemone hosts a small group: one breeding female, the largest fish, one breeding male, and several smaller non-breeders. If the female dies, the male changes sex to replace her. Fricke and Fricke (1977) described this social sex change, and Buston (2003) showed that non-breeders keep their growth in check so they never challenge the fish above them.',
stats:[['Length','up to about 11 cm'],['Home','A single host anemone'],['Sex','Male first, then female'],['Group','One pair plus non-breeders']],
range:[],
points:[[145.8,-16.9,'Cairns reefs'],[146.8,-19.3,'Townsville reefs'],[150.5,-22.5,'Swain Reefs']],
sections:[
{h:'Living with an anemone',figs:['host'],html:`
<p>Sea anemones catch food with tentacles armed with <span class="key">nematocyst</span> stinging cells. The clownfish is protected by a special mucus layer on its skin that does not trigger the stings. The partnership is a <span class="key">mutualism</span>: the fish gets a safe home, while the anemone may gain nutrients from the fish\'s waste and protection from some anemone-eating fish.</p>`},
{h:'From male to female',figs:['rank'],html:`
<p>Clownfish are <span class="key">protandry</span> specialists: they mature as males and can later become female. In each group only the largest fish is female and the next largest is the breeding male. Fricke and Fricke (1977) found that when the female is removed, the male changes sex and becomes the new female, and the largest non-breeder becomes the new breeding male.</p>`},
{h:'Waiting in line',html:`
<p>Buston (2003) measured clownfish in their groups and found that each fish is a consistent size below the one ranked above it. Non-breeders appear to slow their own growth to keep this gap, which may stop the dominant fish from evicting them. This <span class="key">size hierarchy</span> lets fish queue peacefully for the chance to breed.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Protective mucus',text:'Stops anemone stings.'},
{type:'Behavioural',title:'Anemone partnership',text:'Shares a home with its host.'},
{type:'Physiological',title:'Sex change',text:'Male can become female.'},
{type:'Behavioural',title:'Size queue',text:'Fish wait their turn to breed.'},
{type:'Physiological',title:'Growth regulation',text:'Subordinates stay smaller.'},
{type:'Structural',title:'Bold colours',text:'Orange with white bands.'}
],
diagrams:[
{id:'host',title:'A two-way partnership',cap:'The anemone gives shelter; the fish may supply nutrients and defend the anemone. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Clownfish and anemone mutualism">
<defs><marker id="cfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="50" width="200" height="80" rx="14" class="ocf"/><text x="130" y="95" class="o" text-anchor="middle">Clownfish</text>
<rect x="370" y="50" width="200" height="80" rx="14" class="acf"/><text x="470" y="95" class="a" text-anchor="middle">Anemone</text>
<path class="ac" d="M232,75 L366,75" marker-end="url(#cfa)"/><path class="ac" d="M368,110 L234,110" marker-end="url(#cfa)"/>
<text x="300" y="65" class="s" text-anchor="middle">nutrients, defence</text>
<text x="300" y="132" class="s" text-anchor="middle">shelter</text>
</svg>`},
{id:'rank',title:'The group\'s pecking order',cap:'The largest fish is the female, the next is the breeding male, and smaller fish are non-breeders waiting in line. After Fricke &amp; Fricke (1977) and Buston (2003).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Clownfish size hierarchy">
<line x1="60" y1="170" x2="540" y2="170" class="ln"/>
<rect x="90" y="40" width="80" height="130" rx="6" class="ocf"/>
<rect x="210" y="70" width="80" height="100" rx="6" class="acf"/>
<rect x="330" y="100" width="80" height="70" rx="6" class="blf"/>
<rect x="450" y="125" width="80" height="45" rx="6" class="blf"/>
<text x="130" y="30" class="o" text-anchor="middle">Female</text>
<text x="250" y="60" class="a" text-anchor="middle">Male</text>
<text x="430" y="90" class="b" text-anchor="middle">Non-breeders</text>
<text x="300" y="192" class="s" text-anchor="middle">Body size</text>
</svg>`}
],
terms:[
['Size hierarchy','A social ranking in which each individual\'s position depends on its body size.']
],
quiz:[
{q:'What protects clownfish from anemone stings?',o:['Thick scales','A special mucus coat','Speed','Venom'],a:1,e:'The mucus does not trigger nematocysts.'},
{q:'What happens when the group\'s female dies?',o:['The group breaks up','The breeding male becomes female','A new female arrives from far away','The anemone dies'],a:1,e:'Fricke &amp; Fricke (1977).'},
{q:'Why do non-breeders stay a set size smaller?',o:['Lack of food only','To avoid being evicted by the fish above','To hide from sharks','They are a different species'],a:1,e:'Buston (2003).'}
],
refs:[
'Fricke, H. &amp; Fricke, S. (1977). Monogamy and sex change by aggressive dominance in coral reef fish. <i>Nature</i> 266: 830–832.',
'Buston, P. (2003). Social hierarchies: size and growth modification in clownfish. <i>Nature</i> 424: 145–146.'
]
});
