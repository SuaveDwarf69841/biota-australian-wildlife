SPECIES.push({
id:'underground-orchid',name:'Western underground orchid',sci:'Rhizanthella gardneri',group:'Plants',family:'Orchidaceae',
iucn:'Critically Endangered',epbc:'Critically Endangered',
tagline:'An orchid that lives and even flowers entirely underground, fed by a fungus linked to a shrub.',
summary:'The western underground orchid lives its whole life below the soil surface in the Western Australian wheatbelt. It has no green leaves and cannot photosynthesise. Its flower head, a cup of small reddish-purple flowers, opens just beneath the soil or leaf litter, often causing a small crack in the ground. Bougoure et al. (2010) traced labelled carbon and nitrogen and showed the orchid gets its food from a fungus that also connects to the roots of broom honey myrtle shrubs, so it is effectively fed by the shrub through the fungus.',
stats:[['Size','Flower head about 1.5 cm across'],['Leaves','None green'],['Food','Via fungus from shrubs'],['Known plants','Very few, wheatbelt WA']],
range:[],
points:[[117.9,-32.3,'Central wheatbelt, WA']],
sections:[
{h:'Life without light',figs:['web'],html:`
<p>Plants that cannot photosynthesise and instead take food from fungi are called <span class="key">mycoheterotrophs</span>. The underground orchid's fleshy stem is connected to fungal threads in the soil. Bougoure et al. (2010) fed labelled carbon to broom honey myrtle (<i>Melaleuca uncinata</i>) shrubs and found it turned up in the orchid, carried there by the shared fungus. Nitrogen moved the same way.</p>`},
{h:'Flowering in the dark',figs:['flower'],html:`
<p>The flower head forms just under the surface in late autumn and winter. It is surrounded by pale bracts and holds up to about a hundred tiny flowers with a sweet scent. Small insects that live in the soil and litter, such as flies and termites, have been suggested as pollinators. Seeds develop in fleshy fruits that may be eaten and spread by small animals.</p>`},
{h:'One of the rarest plants',html:`
<p>Because it depends on both a particular fungus and broom honey myrtle, the orchid can only survive where both are present in undisturbed bushland. Clearing for farming has removed most of this habitat, and very few plants are known. Searching for it is slow work, as it is usually found only by carefully scraping back litter where cracks appear.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Mycoheterotrophy',text:'Gets food through a fungus.'},
{type:'Structural',title:'No green leaves',text:'Does not photosynthesise.'},
{type:'Structural',title:'Underground flowers',text:'Flowers just below the soil.'},
{type:'Physiological',title:'Scented flowers',text:'Attract soil-dwelling insects.'},
{type:'Structural',title:'Fleshy fruit',text:'May be eaten and spread by animals.'},
{type:'Physiological',title:'Shared fungal network',text:'Linked to broom honey myrtle.'}
],
diagrams:[
{id:'web',title:'Fed through a fungus',cap:'Carbon made by the shrub moves through a shared fungus into the orchid. After Bougoure et al. (2010). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Fungal link from shrub to orchid">
<defs><marker id="ugo" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,70 L580,70"/><text x="570" y="62" class="s" text-anchor="end">Soil surface</text>
<rect x="60" y="10" width="140" height="45" rx="10" class="acf"/><text x="130" y="38" class="a" text-anchor="middle">Broom shrub</text>
<path class="ln" d="M130,55 L130,130"/>
<rect x="230" y="120" width="160" height="45" rx="10" class="blf"/><text x="310" y="148" class="b" text-anchor="middle">Shared fungus</text>
<rect x="430" y="90" width="140" height="45" rx="10" class="ocf"/><text x="500" y="118" class="o" text-anchor="middle">Orchid</text>
<path class="ac" d="M135,135 L226,142" marker-end="url(#ugo)"/><path class="ac" d="M392,140 L428,122" marker-end="url(#ugo)"/>
</svg>`},
{id:'flower',title:'A buried flower head',cap:'Tiny flowers in a cup of bracts open just beneath the soil or litter. Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Underground flower head">
<path class="ln" d="M20,50 L580,50"/><text x="30" y="40" class="s">Leaf litter and soil</text>
<path class="ocf" d="M240,70 Q300,150 360,70 Z"/>
<circle cx="285" cy="85" r="7" class="acf"/><circle cx="300" cy="80" r="7" class="acf"/><circle cx="315" cy="85" r="7" class="acf"/><circle cx="300" cy="95" r="7" class="acf"/>
<path class="ln" d="M300,120 L300,170"/>
<text x="380" y="90" class="a">Tiny flowers</text>
<text x="380" y="120" class="o">Bract cup</text>
</svg>`}
],
terms:[
['Mycoheterotrophs','Plants that get their food from fungi rather than by photosynthesis.']
],
quiz:[
{q:'Where does the underground orchid flower?',o:['On tall stems','Just beneath the soil surface','In tree tops','Underwater'],a:1,e:'It lives entirely underground.'},
{q:'Where does the orchid get its food?',o:['Photosynthesis','From a fungus linked to shrubs','From insects it traps','From rainwater only'],a:1,e:'Bougoure et al. (2010).'},
{q:'Which shrub is linked to the orchid through the fungus?',o:['Saltbush','Broom honey myrtle','Banksia','Spinifex'],a:1,e:'<i>Melaleuca uncinata</i>.'}
],
refs:[
'Bougoure, J., Brundrett, M., Brown, A. &amp; Grierson, P.F. (2010). Carbon and nitrogen supply to the underground orchid, <i>Rhizanthella gardneri</i>. <i>New Phytologist</i> 186: 947–956.'
]
});
