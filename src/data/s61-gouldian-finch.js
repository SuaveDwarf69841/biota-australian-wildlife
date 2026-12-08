SPECIES.push({
id:'gouldian-finch',name:'Gouldian finch',sci:'Chloebia gouldiae (syn. Erythrura gouldiae)',group:'Birds',family:'Estrildidae',
iucn:'Near Threatened',epbc:'Endangered',
tagline:'A rainbow-coloured finch of the tropical savanna where a bird\'s head colour sets its place in the pecking order.',
summary:'Gouldian finches live in the tropical savanna woodlands of northern Australia. Adults have green backs, purple chests and yellow bellies, and their heads come in genetically fixed colour morphs: black, red and, rarely, yellow. Work by Pryke and Griffith showed that red-headed birds are more aggressive and dominant, while black-headed birds are less stressed and more common. The species nests in tree hollows and depends on a seasonal supply of grass seed.',
stats:[['Length','~13–14 cm'],['Head morphs','black, red, yellow'],['Nest','tree hollows'],['Diet','grass seeds']],
range:[[[121.5,-17.2],[124,-15.5],[127,-14.5],[129.5,-15],[131,-13],[134,-12.8],[136,-14.5],[138,-16.5],[141.5,-17],[143.5,-16],[144,-18],[141,-19.5],[136,-19],[132,-18.5],[128,-18.5],[124,-18.8]]],
sections:[
{h:'Heads that signal status',figs:['morphs'],html:`
<p>The Gouldian finch shows <span class="key">colour polymorphism</span>: several distinct, inherited head colours coexist within the same population. Black is most common, red less so, and yellow is rare. Pryke &amp; Griffith (2006) found that red-headed birds win most contests over food and perches, regardless of body size. When black-headed birds were painted red they became more dominant, showing the red head itself works as a <span class="key">status signal</span>.</p>
<p>Being dominant has costs. Red-headed birds have higher stress hormone levels and their aggression can reduce time spent caring for young. Different costs and benefits help explain why more than one morph persists.</p>`},
{h:'Glowing mouths in dark hollows',figs:['gape'],html:`
<p>Unusually for a finch, Gouldians nest in tree hollows and termite mounds. Inside, it is very dark. Nestlings have bright, light-reflecting <span class="key">gape tubercles</span> at the corners of the mouth and patterned mouth markings. These help parents locate and feed the begging chicks in the dark.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'A seed-dependent savanna bird',html:`
<p>The finches feed on seeds of native grasses, especially sorghum, which ripen at different times through the year. The hardest period is the early wet season, when old seed has germinated and new seed is not yet ripe. Changed fire regimes and grazing that reduce grass seed supply are major threats, along with the loss of nesting hollows.</p>`}
],
adaptations:[
{type:'Structural',title:'Red head as status signal',text:'Red-headed birds are dominant in contests.'},
{type:'Physiological',title:'Morph-linked stress levels',text:'Black-headed birds are less stressed than red.'},
{type:'Structural',title:'Reflective gape tubercles',text:'Help parents feed nestlings in dark hollows.'},
{type:'Behavioural',title:'Hollow nesting',text:'Uses tree hollows and termite mounds for nests.'},
{type:'Behavioural',title:'Tracking seed supply',text:'Moves locally to follow ripening grass seed.'}
],
diagrams:[
{id:'morphs',title:'Head morphs and dominance',cap:'Approximate wild frequencies of head morphs and their relative dominance in contests. Red birds are rarer but dominant. After Pryke &amp; Griffith (2006). Schematic, not exact data.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Head morph frequency and dominance">
<path class="ln" d="M80,30 L80,190 L560,190"/>
<rect x="120" y="60" width="60" height="130" class="lnf"/><rect x="190" y="150" width="60" height="40" class="ocf"/>
<rect x="280" y="120" width="60" height="70" class="ocf"/><rect x="350" y="50" width="60" height="140" class="ocf"/>
<rect x="440" y="180" width="60" height="10" class="acf"/>
<text x="185" y="215" class="s" text-anchor="middle">Black</text><text x="315" y="215" class="o" text-anchor="middle">Red</text><text x="470" y="215" class="a" text-anchor="middle">Yellow (rare)</text>
<text x="150" y="52" class="s" text-anchor="middle">Frequency</text><text x="220" y="142" class="s" text-anchor="middle">Dominance</text>
<text x="310" y="112" class="s" text-anchor="middle">Freq.</text><text x="380" y="42" class="s" text-anchor="middle">Dominance</text>
</svg>`},
{id:'gape',title:'A nestling\'s mouth markings',cap:'Reflective tubercles at the corners of the gape and dark spots on the palate make the begging mouth visible to parents in a dark hollow. Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Nestling gape markings">
<rect x="20" y="20" width="560" height="180" rx="16" fill="#05080d"/>
<path class="ocf" d="M200,110 Q300,30 400,110 Q300,190 200,110 Z"/>
<circle cx="198" cy="110" r="12" fill="#9ef" opacity=".9"/><circle cx="402" cy="110" r="12" fill="#9ef" opacity=".9"/>
<circle cx="280" cy="85" r="6" fill="#000"/><circle cx="320" cy="85" r="6" fill="#000"/><circle cx="300" cy="130" r="6" fill="#000"/>
<path class="ln" d="M402,110 L470,62"/><text x="470" y="52" class="b" text-anchor="middle">Reflective tubercles</text>
<path class="ln" d="M300,130 L300,175"/><text x="300" y="190" class="s" text-anchor="middle">Palate spots</text>
</svg>`}
],
terms:[
['Colour polymorphism','The presence of two or more distinct, inherited colour forms within one population.'],
['Status signal','A visible trait that advertises an individual\'s dominance or fighting ability.'],
['Gape tubercles','Swellings at the corners of a nestling bird\'s mouth, in some species reflective, that help parents target food.']
],
quiz:[
{q:'Which head morph is dominant in contests?',o:['Black','Red','Yellow','None'],a:1,e:'Pryke & Griffith (2006).'},
{q:'What happened when black-headed birds were painted red?',o:['They were attacked more','They became more dominant','Nothing changed','They stopped feeding'],a:1,e:'The colour itself signals status.'},
{q:'Why do Gouldian nestlings have reflective gape tubercles?',o:['Attract mates','Help parents feed them in dark hollows','Scare predators','Regulate temperature'],a:1,e:'Hollows are dark inside.'},
{q:'When is food shortest for Gouldian finches?',o:['Late dry season','Early wet season','Mid-winter','Never'],a:1,e:'Old seed has germinated; new seed is not yet ripe.'}
],
refs:[
'Pryke, S.R. &amp; Griffith, S.C. (2006). Red dominates black: agonistic signalling among head morphs in the colour polymorphic Gouldian finch. <i>Proceedings of the Royal Society B</i> 273: 949–957.',
'Department of Climate Change, Energy, the Environment and Water. <i>Erythrura gouldiae</i> — Species Profile and Threats Database (SPRAT).'
]
});
