SPECIES.push({
id:'spiny-leaf-insect',name:'Spiny leaf insect',sci:'Extatosoma tiaratum',group:'Insects',family:'Phasmatidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A stick insect whose babies look like ants and whose eggs look like seeds that ants carry home.',
summary:'The spiny leaf insect lives in eucalypt forests of eastern Queensland and New South Wales. Adult females are large, spiny and leaf-like, and sway like foliage in the wind. Females flick their eggs to the ground, and each egg carries a knob called a capitulum. Hughes and Westoby (1992) showed that capitula, like the fatty appendages on some seeds, lead ants to carry eggs into their nests, where the eggs suffer less parasitism.',
stats:[['Female length','up to ~20 cm'],['Eggs','Seed-like, with capitulum'],['Hatchlings','Ant-like'],['Reproduction','Sexual or parthenogenetic']],
range:[[[145,-16],[146.5,-18],[148.5,-20.5],[151,-23.5],[153.3,-27],[153.4,-29.5],[152.5,-32.5],[151,-33.8],[150,-32],[150.5,-28],[149,-24],[146.5,-21],[144.8,-18]]],
sections:[
{h:'Eggs dressed as seeds',figs:['eggs'],html:`
<p>Many plants attach a fatty appendage, an <span class="key">elaiosome</span>, to their seeds so that ants carry them home, eat the appendage and leave the seed underground. Hughes &amp; Westoby (1992) found that the knob-like <span class="key">capitulum</span> on many stick insect eggs does the same job. Ants carried eggs to their nests, buried eggs were less often attacked by parasitic wasps, and nymphs could emerge from 6 cm under the soil. Capitula occur only in species that drop eggs onto the litter.</p>`},
{h:'Ant-like babies',figs:['nymph'],html:`
<p>Newly hatched nymphs are small, black and orange and run quickly with their abdomen curled, closely resembling <i>Leptomyrmex</i> ants. This mimicry may help them leave the ant nest unharmed and avoid predators that avoid ants. After moulting, nymphs change colour and become slow-moving leaf mimics that climb into the canopy.</p>`},
{h:'Hiding in plain sight',html:`
<p>Older insects rely on camouflage: leaf-shaped flanges, spines and a gentle swaying movement mimic foliage in the breeze. When disturbed, females raise the abdomen like a scorpion. Females can also reproduce by <span class="key">parthenogenesis</span> when no male is present, producing only female offspring.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Egg capitulum',text:'Lures ants to carry eggs underground.'},
{type:'Behavioural',title:'Ant-like nymphs',text:'Mimic ants after hatching.'},
{type:'Structural',title:'Leaf-like body',text:'Camouflage among foliage.'},
{type:'Behavioural',title:'Swaying',text:'Moves like leaves in the wind.'},
{type:'Behavioural',title:'Scorpion threat display',text:'Raises abdomen when disturbed.'},
{type:'Physiological',title:'Parthenogenesis',text:'Females can reproduce without males.'}
],
diagrams:[
{id:'eggs',title:'From forest floor to ant nest',cap:'Ants carry capitulum-bearing eggs underground, where they are safer from parasitic wasps. After Hughes &amp; Westoby (1992). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Ant dispersal of eggs">
<defs><marker id="sli" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,80 L580,80"/><text x="30" y="70" class="s">Leaf litter</text>
<ellipse cx="120" cy="66" rx="16" ry="11" class="ocf"/><circle cx="136" cy="58" r="5" class="acf"/>
<rect x="380" y="120" width="160" height="56" rx="12" class="blf"/><text x="460" y="153" class="b" text-anchor="middle">Ant nest</text>
<path class="ac" d="M150,70 Q260,90 376,140" marker-end="url(#sli)"/>
<text x="250" y="130" class="a" text-anchor="middle">Ants carry eggs</text>
<text x="150" y="40" class="o" text-anchor="middle">Egg with capitulum</text>
</svg>`},
{id:'nymph',title:'Changing disguise as it grows',cap:'Hatchlings mimic ants; older nymphs and adults mimic leaves. Schematic.',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Life stage disguises">
<defs><marker id="slj" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="40" width="200" height="60" rx="10" class="ocf"/><text x="130" y="76" class="o" text-anchor="middle">Hatchling: ant mimic</text>
<rect x="370" y="40" width="200" height="60" rx="10" class="acf"/><text x="470" y="76" class="a" text-anchor="middle">Adult: leaf mimic</text>
<path class="ac" d="M234,70 L366,70" marker-end="url(#slj)"/><text x="300" y="125" class="s" text-anchor="middle">Moults</text>
</svg>`}
],
terms:[
['Elaiosome','A fatty appendage on a seed that attracts ants, which carry the seed to their nest.'],
['Capitulum','A knob-like cap on some stick insect eggs that attracts ants, much like an elaiosome on a seed.']
],
quiz:[
{q:'What does the egg capitulum do?',o:['Stores water','Attracts ants to carry the egg','Repels birds','Helps it float'],a:1,e:'Hughes & Westoby (1992).'},
{q:'Why are buried eggs better off?',o:['Warmer','Less wasp parasitism','More light','More food'],a:1,e:'Ants bury them in nests.'},
{q:'What do hatchlings resemble?',o:['Leaves','Ants','Twigs','Spiders'],a:1,e:'Later stages mimic leaves.'}
],
refs:[
'Hughes, L. &amp; Westoby, M. (1992). Capitula on stick insect eggs and elaiosomes on seeds: convergent adaptations for burial by ants. <i>Functional Ecology</i> 6: 642–648.',
'Brock, P.D. &amp; Hasenpusch, J.W. (2009). <i>The Complete Field Guide to Stick and Leaf Insects of Australia</i>. CSIRO Publishing, Melbourne.'
]
});
