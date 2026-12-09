SPECIES.push({
id:'southern-hairy-nosed-wombat',name:'Southern hairy-nosed wombat',sci:'Lasiorhinus latifrons',group:'Marsupials',family:'Vombatidae',
iucn:'Near Threatened',epbc:'Not listed',
tagline:'A semi-arid wombat that lives in huge shared warrens, staying cool underground through scorching days.',
summary:'The southern hairy-nosed wombat lives in semi-arid country of South Australia and the far south-east of Western Australia. It has silky fur, a broad, hairy nose and pointed ears. It digs large, interconnected warrens shared by several wombats. Shimmin, Skinner and Baudinette (2002) mapped warrens and measured conditions inside, finding them far cooler, more humid and more stable than the outside air. This lets wombats rest through hot days and save water and energy.',
stats:[['Mass','about 20–32 kg'],['Diet','Native grasses'],['Activity','Mostly nocturnal'],['Shelter','Shared warrens']],
range:[],
points:[[127.5,-31.2,'Nullarbor'],[135.5,-32.0,'Eyre Peninsula'],[140.0,-35.3,'Murraylands, SA']],
sections:[
{h:'Life underground',figs:['warren'],html:`
<p>Warrens are networks of tunnels with several entrances, sometimes forming large complexes. Shimmin et al. (2002) found that temperatures deep in the burrows stayed moderate and stable even when air temperatures outside swung widely, and humidity remained high. Resting in this <span class="key">microclimate</span> by day reduces the water and energy a wombat must spend to keep cool.</p>`},
{h:'Built to dig',figs:['dig'],html:`
<p>Wombats are powerful <span class="key">fossorial</span> mammals. They dig with strong forelimbs and broad claws, pushing soil backwards with all four feet. Like other wombats, females have a backward-facing pouch, so soil is not thrown into it while digging. Their front teeth grow continuously, like a rodent's, wearing down as they crop tough grass.</p>`},
{h:'Saving energy and water',html:`
<p>Hairy-nosed wombats have a low metabolic rate and a slow digestive system that extracts a lot from poor-quality grasses. During droughts they reduce activity and stay underground longer. These traits suit a semi-arid environment where food and water can be scarce for months.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Warren living',text:'Shelters in shared burrow systems.'},
{type:'Structural',title:'Digging limbs',text:'Strong forelimbs and broad claws.'},
{type:'Structural',title:'Backward pouch',text:'Keeps soil out while digging.'},
{type:'Structural',title:'Ever-growing teeth',text:'Cope with tough grass.'},
{type:'Physiological',title:'Low metabolism',text:'Saves energy and water.'},
{type:'Behavioural',title:'Nocturnal',text:'Feeds in the cool of night.'}
],
diagrams:[
{id:'warren',title:'Inside versus outside',cap:'Deep in the warren, temperature is buffered and humidity stays high, compared with the surface. After Shimmin et al. (2002). Conceptual.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Warren microclimate">
<path class="ln" d="M20,60 L580,60"/><text x="30" y="50" class="s">Surface: hot days, cold nights, dry</text>
<path class="ac" d="M120,60 Q160,110 260,120 L420,120 Q480,125 520,60" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<ellipse cx="340" cy="130" rx="60" ry="22" class="blf"/>
<text x="340" y="135" class="b" text-anchor="middle">Chamber</text>
<text x="340" y="180" class="a" text-anchor="middle">Stable temperature, humid</text>
</svg>`},
{id:'dig',title:'Digging and the backward pouch',cap:'Soil is pushed backwards while the rear-opening pouch stays closed to debris. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Wombat digging">
<defs><marker id="hnw" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<ellipse cx="300" cy="90" rx="120" ry="45" class="ocf"/>
<text x="300" y="95" class="o" text-anchor="middle">Wombat</text>
<text x="450" y="70" class="s">Digs here</text>
<path class="ac" d="M178,90 L80,90" marker-end="url(#hnw)"/><text x="80" y="125" class="a">Soil out</text>
<text x="300" y="160" class="b" text-anchor="middle">Pouch opens backwards</text>
</svg>`}
],
terms:[
['Microclimate','The local climate of a small area, such as inside a burrow, which can differ greatly from the surrounding air.']
],
quiz:[
{q:'Why do southern hairy-nosed wombats rest in warrens by day?',o:['To find food','The warren is cooler, more humid and stable','To avoid rain','To hibernate all year'],a:1,e:'Shimmin et al. (2002).'},
{q:'Why does a wombat pouch open backwards?',o:['To help it swim','To keep soil out while digging','For warmth','It does not have a pouch'],a:1,e:'A digging adaptation.'},
{q:'What do these wombats mainly eat?',o:['Insects','Native grasses','Fish','Fruit'],a:1,e:'Tough grasses, cropped by ever-growing teeth.'}
],
refs:[
'Shimmin, G.A., Skinner, J. &amp; Baudinette, R.V. (2002). The warren architecture and environment of the southern hairy-nosed wombat (<i>Lasiorhinus latifrons</i>). <i>Journal of Zoology</i> 258: 469–477.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
