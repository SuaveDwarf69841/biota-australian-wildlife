SPECIES.push({
id:'blue-groper',name:'Eastern blue groper',sci:'Achoerodus viridis',group:'Fish',family:'Labridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A big, friendly reef wrasse that starts life as a female and may later become a bright blue male.',
summary:'The eastern blue groper is a large wrasse of rocky reefs along the coast of New South Wales and southern Queensland, and is the state fish of New South Wales. It is a protogynous hermaphrodite: fish mature first as females, and some later change sex to become large blue males. Gillanders (1995) confirmed this pattern from the gonads of fish of different sizes and colours. Powerful jaws and throat teeth let it crush crabs, urchins and shellfish.',
stats:[['Maximum length','~1.2 m'],['Colour as female','Green to brown'],['Colour as male','Cobalt blue'],['Juvenile habitat','Seagrass and estuaries']],
range:[],
points:[[153.4,-27.4,'Moreton Bay'],[151.3,-33.9,'Sydney'],[146.4,-39.1,'Wilsons Prom']],
sections:[
{h:'Female first, male later',figs:['life'],html:`
<p>Blue groper show <span class="key">protogyny</span>, a form of <span class="key">sequential hermaphroditism</span>. Gillanders (1995) examined the gonads of fish across a range of sizes and colours. Small green and brown fish were females, many large blue fish were males, and some fish had gonads in transition. Changing sex late makes sense for this species because a large male can defend a territory and mate with several females, so large size pays off more for males than for females.</p>`},
{h:'Nursery in the seagrass',html:`
<p>Gillanders &amp; Kingsford (1998) found that young groper settle into seagrass beds and shallow estuaries, then move to rocky reefs as they grow. Seagrass gives small fish cover from predators and plenty of small crustaceans to eat. This shift from nursery to reef means that healthy estuaries are important for the adult population on the coast.</p>`},
{h:'A shell-crushing throat',figs:['jaws'],html:`
<p>Like other wrasses, groper have two sets of jaws. Strong front teeth grab and pull prey from rock, and a second set of <span class="key">pharyngeal jaws</span> in the throat crushes hard shells. This lets groper feed on crabs, sea urchins, mussels and snails that many other fish cannot break open.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Sex change',text:'Females can become males later in life.'},
{type:'Structural',title:'Pharyngeal jaws',text:'Throat teeth crush hard shells.'},
{type:'Structural',title:'Strong front teeth',text:'Pull prey off rock.'},
{type:'Behavioural',title:'Seagrass nursery',text:'Juveniles hide and feed in seagrass.'},
{type:'Behavioural',title:'Territorial males',text:'Large males defend reef areas.'},
{type:'Structural',title:'Colour change',text:'Colour signals sex and stage.'}
],
diagrams:[
{id:'life',title:'From green female to blue male',cap:'Young fish settle in seagrass, mature as females on the reef, and some later change into blue males. After Gillanders (1995) and Gillanders &amp; Kingsford (1998). Schematic.',
svg:`<svg viewBox="0 0 600 160" role="img" aria-label="Blue groper life stages">
<defs><marker id="bgr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="150" height="54" rx="10" class="acf"/><text x="95" y="74" class="a" text-anchor="middle">Juvenile</text><text x="95" y="92" class="s" text-anchor="middle">seagrass</text>
<rect x="225" y="50" width="150" height="54" rx="10" class="ocf"/><text x="300" y="74" class="o" text-anchor="middle">Female</text><text x="300" y="92" class="s" text-anchor="middle">green-brown</text>
<rect x="430" y="50" width="150" height="54" rx="10" class="blf"/><text x="505" y="74" class="b" text-anchor="middle">Male</text><text x="505" y="92" class="s" text-anchor="middle">blue</text>
<path class="ac" d="M172,77 L221,77" marker-end="url(#bgr)"/><path class="ac" d="M377,77 L426,77" marker-end="url(#bgr)"/>
<text x="403" y="132" class="s" text-anchor="middle">Sex change</text>
</svg>`},
{id:'jaws',title:'Two sets of jaws',cap:'Front teeth grasp prey, then pharyngeal jaws in the throat crush shells before swallowing. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Oral and pharyngeal jaws">
<path class="ln" d="M80,100 Q200,30 380,50 Q520,70 560,100 Q520,135 380,150 Q200,170 80,100 Z"/>
<circle cx="140" cy="100" r="16" class="ocf"/><text x="140" y="188" class="o" text-anchor="middle">Front jaws</text>
<rect x="250" y="82" width="70" height="36" rx="8" class="acf"/><text x="285" y="188" class="a" text-anchor="middle">Pharyngeal jaws</text>
<text x="420" y="104" class="s">Gut</text>
</svg>`}
],
terms:[
['Protogyny','Sex change in which an individual first matures as a female and may later become a male.'],
['Sequential hermaphroditism','Functioning as one sex first and changing to the other sex later in life.'],
['Pharyngeal jaws','A second set of tooth-bearing jaws in the throat of some fishes, used to crush or process food.']
],
quiz:[
{q:'What does protogyny mean for blue groper?',o:['Males become females','Females can later become males','Both sexes at once','No sex change'],a:1,e:'Gillanders (1995).'},
{q:'Where do young groper live?',o:['Open ocean','Seagrass and estuaries','Deep trenches','Rivers inland'],a:1,e:'Gillanders & Kingsford (1998).'},
{q:'What do pharyngeal jaws do?',o:['Filter plankton','Crush hard prey in the throat','Produce sound','Store food'],a:1,e:'They break shells.'}
],
refs:[
'Gillanders, B.M. (1995). Reproductive biology of the protogynous hermaphrodite <i>Achoerodus viridis</i> (Labridae) from south-eastern Australia. <i>Marine and Freshwater Research</i> 46: 999–1008.',
'Gillanders, B.M. &amp; Kingsford, M.J. (1998). Influence of habitat on abundance and size structure of a large temperate-reef fish, <i>Achoerodus viridis</i> (Pisces: Labridae). <i>Marine Biology</i> 132: 503–514.'
]
});
