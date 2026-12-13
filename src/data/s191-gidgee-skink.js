SPECIES.push({
id:'gidgee-skink',name:'Gidgee skink',sci:'Egernia stokesii',group:'Reptiles',family:'Scincidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A spiny-tailed lizard that lives in family groups, sharing a rock crevice for years.',
summary:'The gidgee skink is a stocky, spiny lizard of the rocky outcrops and dry woodlands of inland Australia. Unusually for a reptile, it lives in stable groups that share the same rock crevice or log for years. Gardner and colleagues (2001) used genetic tests to show that these groups are mostly families: parents living with offspring from several years. Group members also share the job of watching for danger, a benefit of living together.',
stats:[['Length','up to about 27 cm'],['Social life','Stable family groups'],['Young','Born live'],['Shelter','Rock crevices, logs']],
range:[],
points:[[120.5,-28.5,'Mid-west WA'],[134.5,-29.5,'Central SA'],[143.0,-31.0,'Western NSW']],
sections:[
{h:'A lizard family',figs:['family'],html:`
<p>Most lizards live alone, but gidgee skinks live in groups of a few to more than a dozen. Gardner and colleagues (2001) compared the DNA of group members and found that most groups were made up of an adult pair and their young from several years. Duffield and Bull (2002) followed marked lizards and showed that the same individuals stayed together in the same crevice over years, making these some of the most stable social groups known in reptiles.</p>`},
{h:'Safety in numbers',figs:['watch'],html:`
<p>Living together brings shared <span class="key">vigilance</span>: with several pairs of eyes, a predator is more likely to be spotted early. Studies of gidgee skinks found that individuals in groups were quick to react to danger, so each lizard could spend more time basking and feeding. Young skinks also gain from sheltering with their parents rather than facing the world alone.</p>`},
{h:'Spines and a wedge',html:`
<p>When threatened, a gidgee skink retreats into a narrow crevice and inflates its body, wedging itself in place. The rough, spiny scales on its short, thick tail face outwards, making it very hard for a predator to pull it out. Females are <span class="key">viviparous</span>, giving birth to live young that join the family group.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Family groups',text:'Parents live with offspring.'},
{type:'Behavioural',title:'Shared vigilance',text:'Group spots danger sooner.'},
{type:'Behavioural',title:'Site fidelity',text:'Same crevice for years.'},
{type:'Structural',title:'Spiny tail',text:'Blocks crevice entrance.'},
{type:'Behavioural',title:'Wedging defence',text:'Inflates body in a crack.'},
{type:'Physiological',title:'Live birth',text:'Young join the group.'}
],
diagrams:[
{id:'family',title:'Who lives in a crevice',cap:'A typical group is an adult pair plus young from several years. Conceptual, after Gardner et al. (2001).',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Gidgee skink family group">
<rect x="40" y="30" width="520" height="120" rx="20" class="lnf"/>
<ellipse cx="130" cy="90" rx="50" ry="22" class="ocf"/><ellipse cx="250" cy="90" rx="50" ry="22" class="ocf"/>
<ellipse cx="350" cy="95" rx="30" ry="14" class="acf"/><ellipse cx="420" cy="95" rx="25" ry="12" class="acf"/><ellipse cx="485" cy="95" rx="20" ry="10" class="acf"/>
<text x="190" y="140" class="o" text-anchor="middle">Adult pair</text>
<text x="420" y="140" class="a" text-anchor="middle">Young of several years</text>
<text x="300" y="22" class="s" text-anchor="middle">Shared rock crevice</text>
</svg>`},
{id:'watch',title:'More eyes, earlier warning',cap:'In a group, a predator is more likely to be spotted early, so each lizard can spend less time watching. Illustrative.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Group vigilance benefit">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="100" width="100" height="70" rx="6" class="ocf"/>
<rect x="350" y="40" width="100" height="130" rx="6" class="acf"/>
<text x="220" y="90" class="o" text-anchor="middle">Alone</text>
<text x="400" y="30" class="a" text-anchor="middle">In a group</text>
<text x="310" y="192" class="s" text-anchor="middle">Chance of early detection</text>
</svg>`}
],
terms:[
['Family group','A social group made up of parents and their offspring living together.']
],
quiz:[
{q:'What did genetic tests show about gidgee skink groups?',o:['They are random strangers','They are mostly families','They are all males','They are all one age'],a:1,e:'Gardner et al. (2001).'},
{q:'How does a threatened gidgee skink defend itself?',o:['Sprays venom','Wedges into a crevice and inflates','Drops into water','Glides away'],a:1,e:'Its spiny tail blocks the entrance.'},
{q:'What is one benefit of living in a group?',o:['Less food','Shared vigilance against predators','Faster swimming','Larger eggs'],a:1,e:'More eyes watching.'}
],
refs:[
'Gardner, M.G., Bull, C.M., Cooper, S.J.B. &amp; Duffield, G.A. (2001). Genetic evidence for a family structure in stable social aggregations of the Australian lizard <i>Egernia stokesii</i>. <i>Molecular Ecology</i> 10.',
'Duffield, G.A. &amp; Bull, C.M. (2002). Stable social aggregations in an Australian lizard, <i>Egernia stokesii</i>. <i>Naturwissenschaften</i> 89.'
]
});
