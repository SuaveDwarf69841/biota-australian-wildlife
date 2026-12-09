SPECIES.push({
id:'freshwater-crocodile',name:'Freshwater crocodile',sci:'Crocodylus johnstoni',group:'Reptiles',family:'Crocodylidae',
iucn:'Least Concern',epbc:'Listed marine species',
tagline:'A slender-snouted croc of northern rivers that can gallop on land.',
summary:'The freshwater crocodile lives in rivers, billabongs and gorges across northern Australia. It is smaller than the saltwater crocodile and has a narrow snout lined with sharp teeth, suited to catching fish, frogs and insects with a sideways snap. Webb and Gans (1982) showed that freshwater crocodiles commonly gallop on land, a bounding gait in which both hind legs push off together.',
stats:[['Male length','~2–3 m'],['Snout','Long and narrow'],['Diet','Fish, frogs, insects'],['Land gait','Walk or gallop']],
range:[[[122.5,-17],[125,-15],[129,-14.8],[131,-12.5],[136,-12.5],[136,-16],[139.5,-17.5],[141.5,-15],[142.5,-17],[141,-19.5],[137,-19.5],[133,-17.5],[128,-18],[124,-19]]],
sections:[
{h:'Galloping on land',figs:['gallop'],html:`
<p>Webb &amp; Gans (1982) filmed freshwater crocodiles released after capture and found they commonly broke into a gallop, bounding with the hind legs pushing off together and the front legs landing first. Galloping lets a crocodile move quickly overland and over rocks and logs, which suits a species that crosses between pools in rocky gorges during the dry season. Smaller crocodiles galloped more often than large ones.</p>`},
{h:'A snout for fish',figs:['snout'],html:`
<p>The long, narrow snout has little water resistance, so it can be swept sideways quickly to snap at fish. Interlocking needle-like teeth grip slippery prey. In contrast, the broad snout of the saltwater crocodile resists the stresses of seizing and twisting large prey. Freshwater crocodiles often wait in shallow water, facing upstream, and snap at fish carried by the current.</p>`},
{h:'Surviving the dry',html:`
<p>When rivers shrink to isolated pools in the dry season, crocodiles may move overland or shelter in burrows and under banks. Like other crocodiles they show <span class="key">temperature-dependent sex determination</span>, with nest temperature in sandbanks deciding hatchling sex.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Galloping',text:'Fast bounding gait on land.'},
{type:'Structural',title:'Narrow snout',text:'Fast sideways snaps at fish.'},
{type:'Structural',title:'Needle-like teeth',text:'Grip slippery prey.'},
{type:'Behavioural',title:'Current ambush',text:'Waits for fish in flowing water.'},
{type:'Behavioural',title:'Dry-season shelter',text:'Uses burrows and moves between pools.'},
{type:'Physiological',title:'Temperature-set sex',text:'Nest temperature decides sex.'}
],
diagrams:[
{id:'gallop',title:'Walking versus galloping',cap:'In a gallop the hind legs push off together and the body bounds forward. After Webb &amp; Gans (1982). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Crocodile gaits">
<path class="ln" d="M20,150 L580,150"/>
<path class="ocf" d="M40,120 L240,115 L260,125 L240,135 L40,130 Z"/><path class="ln" d="M80,130 L75,150 M120,130 L125,150 M180,132 L175,150 M220,132 L225,150"/>
<text x="150" y="176" class="o" text-anchor="middle">High walk</text>
<path class="acf" d="M340,100 L520,70 L545,78 L525,90 L345,112 Z"/><path class="ln" d="M370,110 L352,148 M380,110 L364,148 M490,82 L520,112"/>
<text x="450" y="176" class="a" text-anchor="middle">Gallop: hind legs together</text>
</svg>`},
{id:'snout',title:'Snout shape and diet',cap:'A narrow snout moves quickly through water for fish; a broad snout resists forces from large prey. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Snout comparison">
<path class="acf" d="M40,70 L260,80 L260,90 L40,100 Z"/><text x="150" y="130" class="a" text-anchor="middle">Freshwater: narrow, fish</text>
<path class="ocf" d="M330,55 L540,70 L540,100 L330,115 Z"/><text x="435" y="145" class="o" text-anchor="middle">Saltwater: broad, large prey</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What gait did Webb & Gans (1982) describe?',o:['Swimming only','Galloping on land','Climbing','Gliding'],a:1,e:'Hind legs push off together.'},
{q:'Why is the snout narrow?',o:['To dig','Fast sideways snaps at fish','To breathe','To attract mates'],a:1,e:'Low water resistance.'},
{q:'What decides hatchling sex?',o:['Chromosomes','Nest temperature','Diet','Day length'],a:1,e:'Temperature-dependent sex determination.'}
],
refs:[
'Webb, G.J.W. &amp; Gans, C. (1982). Galloping in <i>Crocodylus johnstoni</i>: a reflection of terrestrial activity? <i>Records of the Australian Museum</i> 34: 607–618.',
'Webb, G. &amp; Manolis, C. (1989). <i>Crocodiles of Australia</i>. Reed Books, Sydney.'
]
});
