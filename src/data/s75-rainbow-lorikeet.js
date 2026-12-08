SPECIES.push({
id:'rainbow-lorikeet',name:'Rainbow lorikeet',sci:'Trichoglossus moluccanus',group:'Birds',family:'Psittaculidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A noisy, rainbow-coloured parrot with a brush on its tongue for mopping up nectar and pollen.',
summary:'Rainbow lorikeets are brilliantly coloured parrots of eastern Australia\'s forests, woodlands and suburbs, and an introduced population lives around Perth. Unlike seed-eating parrots, lorikeets feed mostly on nectar and pollen from flowering eucalypts, banksias, grevilleas and other plants, along with fruit. Their tongue, gut and daily movements are all suited to this liquid, sugary diet, and they are important pollinators.',
stats:[['Length','~25–30 cm'],['Diet','nectar, pollen, fruit'],['Tongue','brush-tipped (papillate)'],['Roosts','communal, sometimes thousands']],
range:[[[142.5,-10.8],[143.8,-14],[145.5,-16.8],[146.5,-19],[149,-21],[150.8,-23],[153.3,-27],[153.6,-29],[152.6,-32.5],[151,-34.5],[150,-37],[147.5,-37.9],[145,-38.4],[141,-38],[138.5,-35],[140.5,-34.5],[145,-36],[148.5,-33],[150.2,-29],[149.5,-25],[147,-21],[145,-17.5],[142.8,-14.5]]],
points:[[115.9,-31.95,'Perth (introduced)']],
sections:[
{h:'A tongue like a brush',figs:['tongue'],html:`
<p>Lorikeets are <span class="key">nectarivores</span>. Richardson &amp; Wooller (1990) compared lorikeets with similar-sized seed-eating parrots. Lorikeet tongues were longer and narrower, with a rougher upper surface and a tip covered in fine projections called papillae. When the bird probes a flower, these brush-like projections soak up nectar and gather pollen grains, which are then scraped off inside the bill.</p>`},
{h:'A gut for liquid food',figs:['gut'],html:`
<p>Seeds need grinding, but nectar and pollen do not. Richardson &amp; Wooller (1990) found lorikeet gizzards were less muscular and intestines shorter than those of seed-eating parrots, and the gizzard openings lay in the same plane, which may let food pass through quickly. Pollen supplies protein, and nectar supplies sugar and water. Fast passage suits a diet that is mostly digested quickly.</p>`},
{h:'Following the flowers',html:`
<p>Eucalypts and other nectar plants flower at different times and places. Lorikeets travel daily from communal roosts to flowering trees, and move regionally to follow blooms. Their loud calls help flocks keep together and find food. By carrying pollen between trees on their head feathers and bills, they act as important <span class="key">pollinators</span>.</p>
<p>In cities, lorikeets thrive on street-tree and garden flowers, and gather in very large evening roosts.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Brush-tipped tongue',text:'Papillae soak up nectar and gather pollen.'},
{type:'Structural',title:'Light gizzard',text:'Little grinding needed for liquid food.'},
{type:'Structural',title:'Short intestine',text:'Fast passage of nectar and pollen.'},
{type:'Behavioural',title:'Nomadic feeding',text:'Tracks flowering across the landscape.'},
{type:'Behavioural',title:'Communal roosting',text:'Large night roosts and noisy flocks.'},
{type:'Behavioural',title:'Pollination',text:'Carries pollen between flowers on feathers and bill.'}
],
diagrams:[
{id:'tongue',title:'Brush-tipped tongue',cap:'The lorikeet tongue tip is covered in fine papillae that mop up nectar and collect pollen. After Richardson &amp; Wooller (1990). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Lorikeet tongue">
<path class="ocf" d="M80,80 Q200,40 300,90 L300,130 Q200,170 80,140 Z"/>
<path class="acf" d="M250,105 Q360,95 430,110 Q360,125 250,115 Z"/>
${Array.from({length:16},(_,i)=>`<path class="ac" d="M${390+(i%4)*12},${100+Math.floor(i/4)*5} l${8},-${6}"/>`).join('')}
<path class="ln" d="M440,105 L500,60"/><text x="500" y="50" class="a" text-anchor="middle">Papillae</text>
<text x="160" y="190" class="o" text-anchor="middle">Bill</text>
<text x="330" y="160" class="s" text-anchor="middle">Long, narrow tongue</text>
</svg>`},
{id:'gut',title:'Lorikeet versus seed-eating parrot gut',cap:'Lorikeets have a weaker gizzard and shorter intestine than seed-eating parrots of similar size. After Richardson &amp; Wooller (1990). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Gut comparison">
<text x="150" y="30" class="a" text-anchor="middle">Lorikeet</text><text x="450" y="30" class="o" text-anchor="middle">Seed-eating parrot</text>
<ellipse cx="150" cy="80" rx="25" ry="18" class="acf"/><path class="ac" d="M150,98 Q120,140 150,160 Q180,180 150,195" stroke-width="3"/>
<ellipse cx="450" cy="80" rx="40" ry="28" class="ocf"/><path class="oc" d="M450,108 Q400,130 450,145 Q500,160 450,170 Q400,180 450,190 Q500,200 450,205" stroke-width="3"/>
<text x="220" y="84" class="s">Light gizzard</text>
<text x="500" y="70" class="s">Muscular</text>
<text x="210" y="160" class="s">Short gut</text><text x="510" y="170" class="s">Longer gut</text>
</svg>`}
],
terms:[
['Nectarivores','Animals that feed mainly on nectar.'],
['Pollinators','Animals that carry pollen between flowers, enabling fertilisation.']
],
quiz:[
{q:'What is special about the lorikeet tongue?',o:['It is forked','It has a brush-like papillate tip','It is very short','It has teeth'],a:1,e:'Richardson & Wooller (1990).'},
{q:'Why is a muscular gizzard less needed?',o:['Nectar and pollen need little grinding','They swallow stones','They eat only seeds','They have teeth'],a:0,e:'Liquid food passes quickly.'},
{q:'How do lorikeets help plants?',o:['Spread seeds only','Pollinate flowers','Fix nitrogen','Prune branches'],a:1,e:'Pollen sticks to feathers and bill.'}
],
refs:[
'Richardson, K.C. &amp; Wooller, R.D. (1990). Adaptations of the alimentary tracts of some Australian lorikeets to a diet of pollen and nectar. <i>Australian Journal of Zoology</i> 38: 581–586.',
'Higgins, P.J. (ed.) (1999). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 4. Oxford University Press, Melbourne.'
]
});
