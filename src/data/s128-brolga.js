SPECIES.push({
id:'brolga',name:'Brolga',sci:'Grus rubicunda',group:'Birds',family:'Gruidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tall grey crane famous for its dancing, with salt glands that let it drink brackish water.',
summary:'Brolgas are large grey cranes of wetlands across northern and eastern Australia. Pairs perform spectacular dances of bowing, leaping and calling. Brolgas often feed in brackish and saline wetlands, and Hughes and Blackman (1973) made the first report of salt-gland secretion in any crane, showing that brolgas can excrete excess salt through glands near the eyes.',
stats:[['Height','~0.7–1.3 m'],['Wingspan','~1.7–2.4 m'],['Diet','Tubers, plants, insects'],['Salt gland Na+','~300 mEq/L']],
range:[[[122.5,-17],[125,-14.5],[129,-14.5],[131,-12],[136,-12.5],[136,-16],[140,-17.5],[142,-11],[144,-14],[146,-18],[149,-21.5],[148.5,-25],[146,-25],[143,-22],[139,-20.5],[134,-19],[128,-18.5],[124,-19]],[[140.5,-36.5],[143.5,-36],[145,-37.5],[142,-38.3],[140.5,-37.8]]],
sections:[
{h:'Getting rid of salt',figs:['salt'],html:`
<p>Drinking brackish water or eating salty plants loads the body with sodium. Many seabirds excrete it through <span class="key">salt glands</span> above the eyes. Hughes &amp; Blackman (1973) showed that brolgas also have working salt glands, producing a secretion with about 300 mEq/L of sodium, the first record for any crane. This lets brolgas use coastal saltmarsh and inland saline swamps, especially in the dry season.</p>`},
{h:'Dancing pairs',figs:['dance'],html:`
<p>Brolga dances include bowing, wing-spreading, leaping into the air and loud trumpeting calls. Pairs dance together and call in a coordinated duet, which helps form and maintain long-lasting pair bonds. Dancing is also seen outside the breeding season and in groups, where it may reduce tension or synchronise behaviour.</p>`},
{h:'Digging for tubers',html:`
<p>Brolgas use their long, strong bills to dig in mud for the tubers of sedges such as <i>Eleocharis</i>, and also eat insects, frogs and grain. In northern Australia large flocks gather on remaining wetlands in the dry season and spread out to breed when the wet season floods the plains.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Salt glands',text:'Excrete excess salt.'},
{type:'Behavioural',title:'Pair dancing',text:'Builds and maintains pair bonds.'},
{type:'Behavioural',title:'Unison calling',text:'Pairs call together.'},
{type:'Structural',title:'Digging bill',text:'Extracts sedge tubers from mud.'},
{type:'Structural',title:'Long legs',text:'Wading in shallow wetlands.'},
{type:'Behavioural',title:'Seasonal flocking',text:'Gathers on dry-season refuges.'}
],
diagrams:[
{id:'salt',title:'Salt in, salt out',cap:'Salt taken in with water and food is excreted through salt glands near the eyes. After Hughes &amp; Blackman (1973). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Salt balance">
<defs><marker id="brg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="60" width="160" height="60" rx="10" class="blf"/><text x="100" y="95" class="b" text-anchor="middle">Brackish water</text>
<rect x="220" y="60" width="160" height="60" rx="10" class="ocf"/><text x="300" y="95" class="o" text-anchor="middle">Blood sodium rises</text>
<rect x="420" y="60" width="160" height="60" rx="10" class="acf"/><text x="500" y="88" class="a" text-anchor="middle">Salt glands</text><text x="500" y="108" class="s" text-anchor="middle">~300 mEq/L Na+</text>
<path class="ac" d="M182,90 L216,90" marker-end="url(#brg)"/><path class="ac" d="M382,90 L416,90" marker-end="url(#brg)"/>
</svg>`},
{id:'dance',title:'Elements of the dance',cap:'Typical components of brolga dancing. Schematic.',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Dance elements">
<rect x="20" y="50" width="130" height="50" rx="10" class="acf"/><text x="85" y="80" class="a" text-anchor="middle">Bowing</text>
<rect x="165" y="50" width="130" height="50" rx="10" class="acf"/><text x="230" y="80" class="a" text-anchor="middle">Wing spread</text>
<rect x="310" y="50" width="130" height="50" rx="10" class="acf"/><text x="375" y="80" class="a" text-anchor="middle">Leaping</text>
<rect x="455" y="50" width="125" height="50" rx="10" class="ocf"/><text x="517" y="80" class="o" text-anchor="middle">Duet calls</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What did Hughes & Blackman (1973) find in brolgas?',o:['Venom','Working salt glands','Gills','Hibernation'],a:1,e:'First record in a crane.'},
{q:'What is the main role of pair dancing?',o:['Hunting','Forming and keeping pair bonds','Cooling','Finding water'],a:1,e:'Pairs also call in duet.'},
{q:'What do brolgas dig for?',o:['Worms only','Sedge tubers','Ant eggs','Shellfish only'],a:1,e:'With their strong bills.'}
],
refs:[
'Hughes, M.R. &amp; Blackman, J.G. (1973). Cation content of salt gland secretion and tears in the brolga, <i>Grus rubicundus</i> (Perry) (Aves: Gruidae). <i>Australian Journal of Zoology</i> 21: 515–518.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1993). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, vol. 2. Oxford University Press, Melbourne.'
]
});
