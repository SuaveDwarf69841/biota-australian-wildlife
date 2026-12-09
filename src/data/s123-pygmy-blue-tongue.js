SPECIES.push({
id:'pygmy-blue-tongue',name:'Pygmy blue-tongue lizard',sci:'Tiliqua adelaidensis',group:'Reptiles',family:'Scincidae',
iucn:'Endangered',epbc:'Endangered',
tagline:'A tiny skink, thought extinct until 1992, that lives its whole life in old spider burrows.',
summary:'The pygmy blue-tongue is the smallest blue-tongue lizard and lives only in native grasslands of the mid-north of South Australia. It was known from a handful of museum specimens and considered possibly extinct until one was found in the stomach of a road-killed brown snake in 1992. It lives in vertical burrows dug by wolf spiders and trapdoor spiders. Milne, Bull and Hutchinson (2003) filmed lizards at their burrows for 31 days and showed how almost everything they do happens at or near the burrow mouth.',
stats:[['Length','~10 cm snout–tail'],['Home','Spider burrows'],['Rediscovered','1992'],['Diet','Insects, some flowers']],
range:[[[138.3,-33.0],[139.3,-33.0],[139.3,-34.3],[138.3,-34.3]]],
points:[[138.93,-33.68,'Burra']],
sections:[
{h:'A home made by spiders',figs:['burrow'],html:`
<p>Pygmy blue-tongues cannot dig their own burrows. Instead they occupy narrow vertical holes made by spiders, about the width of the lizard's body. Milne et al. (2003) found that lizards spent most of the day either deep in the burrow or basking at the entrance with only the head and front of the body exposed. A burrow gives shelter from predators such as brown snakes and birds, and from heat, cold and grass fires.</p>`},
{h:'Basking at the doorway',figs:['day'],html:`
<p>Early in the season, when it was cooler, lizards basked more and more often emerged fully, which fits behavioural <span class="key">thermoregulation</span> by moving between sun and burrow. They fed by short dashes from the burrow to grab passing insects, and in early spring also ate flowers. Later in the season males left their burrows to visit females, and matings were seen at females' burrows.</p>`},
{h:'Why burrows matter for conservation',html:`
<p>Because each lizard depends on an existing spider burrow, populations are limited by the number of suitable burrows. Milne et al. (2003) concluded that conserving the species depends on keeping enough burrows available, and later work has tested artificial burrows made from wooden dowels to support populations in remaining grasslands.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Burrow use',text:'Lives in old spider burrows.'},
{type:'Behavioural',title:'Doorway basking',text:'Warms up with a quick escape route.'},
{type:'Behavioural',title:'Sit-and-wait feeding',text:'Dashes out to catch passing insects.'},
{type:'Structural',title:'Small, slender body',text:'Fits narrow vertical burrows.'},
{type:'Behavioural',title:'Seasonal roaming',text:'Males leave burrows to find mates.'},
{type:'Physiological',title:'Live birth',text:'Gives birth to a few large young.'}
],
diagrams:[
{id:'burrow',title:'Life in a spider burrow',cap:'The lizard rests deep in the burrow or basks at its mouth, ready to drop back inside. After Milne et al. (2003). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Lizard in burrow">
<path class="ln" d="M20,60 L580,60"/><text x="30" y="50" class="s">Grassland surface</text>
<rect x="280" y="60" width="40" height="150" class="ocf"/>
<ellipse cx="300" cy="72" rx="16" ry="12" class="acf"/>
<text x="340" y="80" class="a">Basking at entrance</text>
<ellipse cx="300" cy="180" rx="14" ry="20" class="acf" opacity="0.5"/>
<text x="340" y="185" class="s">Retreat deep inside</text>
</svg>`},
{id:'day',title:'How activity shifts through the season',cap:'Cooler early season: more basking and full emergence. Later: longer trips and mate searching. After Milne et al. (2003). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Seasonal activity">
<defs><marker id="pbt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="30" y="40" width="220" height="70" rx="10" class="acf"/><text x="140" y="70" class="a" text-anchor="middle">Early spring</text><text x="140" y="92" class="s" text-anchor="middle">more basking, flowers eaten</text>
<rect x="350" y="40" width="220" height="70" rx="10" class="ocf"/><text x="460" y="70" class="o" text-anchor="middle">Late spring–summer</text><text x="460" y="92" class="s" text-anchor="middle">males roam, mating</text>
<path class="ac" d="M254,75 L346,75" marker-end="url(#pbt)"/>
</svg>`}
],
terms:[
['Thermoregulation','Keeping body temperature within a suitable range, by physiological or behavioural means.']
],
quiz:[
{q:'Where do pygmy blue-tongues live?',o:['In trees','In old spider burrows','Under rocks only','In rivers'],a:1,e:'They cannot dig their own.'},
{q:'How was the species rediscovered in 1992?',o:['Camera trap','In the stomach of a road-killed snake','Museum drawer','Pitfall trap'],a:1,e:'It had been thought possibly extinct.'},
{q:'What limits populations?',o:['Water','Number of suitable burrows','Light','Salt'],a:1,e:'Milne et al. (2003).'}
],
refs:[
'Milne, T., Bull, C.M. &amp; Hutchinson, M.N. (2003). Use of burrows by the endangered pygmy blue-tongue lizard, <i>Tiliqua adelaidensis</i> (Scincidae). <i>Wildlife Research</i> 30: 523–528.',
'Wilson, S. &amp; Swan, G. (2017). <i>A Complete Guide to Reptiles of Australia</i>, 5th edn. Reed New Holland, Sydney.'
]
});
