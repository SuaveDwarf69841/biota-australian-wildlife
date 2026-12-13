SPECIES.push({
id:'cunninghams-skink',name:'Cunningham\'s skink',sci:'Egernia cunninghami',group:'Reptiles',family:'Scincidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A spiny rock lizard that lives in family groups and wedges itself into cracks when threatened.',
summary:'Cunningham\'s skink is a large, spiny skink of rocky outcrops in south-eastern Australia. It lives in groups that share crevices, often made up of an adult pair and their young from several years. Stow and Sunnucks (2004) used genetics to show that adults stay with the same partner and the same rock outcrop for years, unusual faithfulness for a lizard. When threatened it retreats into a crack and puffs up, jamming itself in place with its keeled, spiny scales.',
stats:[['Length','up to ~40 cm'],['Social life','Family groups'],['Birth','Live young'],['Habitat','Rock outcrops and crevices']],
range:[],
points:[[151.5,-28.5,'SE Qld border'],[149.5,-33.5,'NSW tablelands'],[145.5,-37.0,'Victoria'],[138.8,-35.0,'Mt Lofty Ranges, SA']],
sections:[
{h:'Living as a family',figs:['group'],html:`
<p>Groups of Cunningham's skinks share a rocky retreat and bask together. Stow and Sunnucks (2004) found that the same adult male and female often stayed together across several breeding seasons and remained on the same outcrop. Young born to the pair stay in the group for a time before leaving. This long-term <span class="key">site fidelity</span> means each outcrop holds a stable social group.</p>`},
{h:'Jammed in tight',figs:['wedge'],html:`
<p>The skink's scales are keeled and end in sharp points, especially on the tail. When a predator approaches, it darts into a crevice, inflates its body and presses its spines against the rock. This makes it very hard to pull out. The spiny tail also blocks the crevice entrance behind it.</p>`},
{h:'Live-born young',html:`
<p>Females give birth to live young rather than laying eggs. Births happen in late summer, and the newborns are well developed and able to feed on insects and plants right away. Group living means young skinks share a safe home crevice while they grow. Groups also defecate at shared scat piles near their retreat, which may help mark their home.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Family groups',text:'Pairs and young share a crevice.'},
{type:'Behavioural',title:'Site fidelity',text:'Stays on one outcrop for years.'},
{type:'Structural',title:'Spiny scales',text:'Wedge the body into cracks.'},
{type:'Behavioural',title:'Body inflation',text:'Puffs up to lock in place.'},
{type:'Physiological',title:'Live birth',text:'Well-developed newborns.'},
{type:'Behavioural',title:'Shared scat piles',text:'Communal toilet sites.'}
],
diagrams:[
{id:'group',title:'One outcrop, one family',cap:'An adult pair and young from several years share the same crevices. After Stow &amp; Sunnucks (2004). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Family group on an outcrop">
<path class="ocf" d="M80,180 L160,80 L260,60 L380,70 L480,100 L540,180 Z"/>
<path class="ln" d="M250,90 L270,160 M360,95 L350,165"/>
<text x="300" y="40" class="o" text-anchor="middle">Rock outcrop</text>
<text x="150" y="160" class="a" text-anchor="middle">Adult pair</text>
<text x="450" y="160" class="a" text-anchor="middle">Young of several years</text>
</svg>`},
{id:'wedge',title:'Locking into a crack',cap:'The skink inflates its body and presses spiny scales against the rock. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Wedging into a crevice">
<defs><marker id="cks" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Threat</text><text x="100" y="102" class="s" text-anchor="middle">predator nears</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Into a crevice</text><text x="300" y="102" class="s" text-anchor="middle">body inflates</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Locked in</text><text x="500" y="102" class="s" text-anchor="middle">spines grip rock</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#cks)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#cks)"/>
</svg>`}
],
terms:[
['Site fidelity','The tendency of an animal to stay in, or return to, the same place over long periods.']
],
quiz:[
{q:'How do Cunningham\'s skinks escape predators?',o:['By running into water','By wedging into crevices with spiny scales','By dropping from trees','By playing dead'],a:1,e:'They puff up and lock in.'},
{q:'What did Stow and Sunnucks (2004) find?',o:['Skinks move every week','Pairs and sites stay the same for years','Skinks live alone','Males raise young alone'],a:1,e:'High mate and site fidelity.'},
{q:'How are young Cunningham\'s skinks born?',o:['From eggs in sand','As live young','In water','In ant nests'],a:1,e:'They are live-bearing.'}
],
refs:[
'Stow, A.J. &amp; Sunnucks, P. (2004). High mate and site fidelity in Cunningham\'s skinks (<i>Egernia cunninghami</i>) in natural and fragmented habitat. <i>Molecular Ecology</i> 13: 419–430.'
]
});
