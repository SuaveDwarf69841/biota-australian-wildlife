SPECIES.push({
id:'australian-bustard',name:'Australian bustard',sci:'Ardeotis australis',group:'Birds',family:'Otididae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'One of Australia\'s heaviest flying birds, a grassland wanderer whose males boom from inflated throat pouches.',
summary:'The Australian bustard is a large, long-legged bird of open grasslands and savannas, with males weighing up to about 8 kg. It walks slowly through grass eating seeds, fruit, insects and small vertebrates, and flies strongly when needed. Ziembicki and Woinarski (2007) used landholder surveys and satellite data to map where bustards live and how they move: they are resident in northern savannas and irregular visitors in the south.',
stats:[['Male mass','up to ~8 kg'],['Height','~1 m'],['Diet','omnivorous'],['Display','inflated throat sac']],
range:[[[114,-22],[118,-20],[123,-17],[129,-14],[135,-12.5],[141,-12.5],[145,-15],[147.5,-19],[150.5,-24],[151,-28],[148.5,-31],[144,-33],[139,-32],[134,-30],[128,-29],[122,-29],[116,-27]]],
sections:[
{h:'Living on the move',figs:['move'],html:`
<p>Ziembicki &amp; Woinarski (2007) combined mail surveys of landholders with rainfall and vegetation greenness data. Bustards were most abundant in northern savannas, parts of the Pilbara and cleared lands of the Brigalow Belt in Queensland, with permanent populations in the north and mainly short, irregular visits in the south. Seasonal patterns were clearer where seasons were predictable. Movements seemed largely <span class="key">nomadic</span> within regions rather than across the continent.</p>
<p>Landholders linked bustard arrivals with fire, grasshopper outbreaks and crops, all of which create sudden food supplies.</p>`},
{h:'Booming males',figs:['display'],html:`
<p>In the breeding season, a male inflates a large throat sac that hangs nearly to the ground, raises his tail and struts while giving deep booming calls. Males display at traditional sites, and females visit to choose mates. The inflated <span class="key">gular pouch</span> makes the male look bigger and amplifies his call over open country.</p>`},
{h:'Built for open country',html:`
<p>Bustards are ground birds with long legs for walking, three forward-facing toes and no hind toe, which suits running on open ground. Cryptic grey-brown plumage hides them when they crouch, and a single egg is laid on bare ground with no nest.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Nomadic movement',text:'Tracks fire, rain and insect outbreaks.'},
{type:'Behavioural',title:'Booming display',text:'Males strut and call at display sites.'},
{type:'Structural',title:'Inflatable throat sac',text:'Enlarges appearance and amplifies calls.'},
{type:'Structural',title:'Long legs, no hind toe',text:'Efficient walking in open country.'},
{type:'Structural',title:'Cryptic plumage',text:'Hides crouching birds.'},
{type:'Behavioural',title:'Omnivorous diet',text:'Takes seeds, fruit, insects and small animals.'}
],
diagrams:[
{id:'move',title:'Resident north, visitors south',cap:'Bustards are resident in northern savannas and occur mainly as irregular visitors in the south, moving within regions in response to food. After Ziembicki &amp; Woinarski (2007). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Bustard residency pattern">
<rect x="20" y="30" width="560" height="70" rx="12" class="acf"/><text x="300" y="70" class="a" text-anchor="middle">Northern savannas: permanent populations</text>
<rect x="20" y="120" width="560" height="70" rx="12" class="lnf"/><text x="300" y="160" class="s" text-anchor="middle">Southern Australia: short, irregular visits</text>
</svg>`},
{id:'display',title:'The male\'s display',cap:'The male inflates a throat sac that hangs toward the ground, raises his tail and booms. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Bustard display">
<path class="ln" d="M40,215 L560,215"/>
<ellipse cx="300" cy="110" rx="90" ry="45" class="lnf"/>
<path class="lnf" d="M390,100 L480,40 L470,110 Z"/>
<path class="ln" d="M280,155 L270,215 M320,155 L330,215" stroke-width="3"/>
<path class="ln" d="M220,95 L200,40" stroke-width="5"/><circle cx="198" cy="35" r="10" class="lnf"/>
<path class="ocf" d="M205,60 Q170,120 205,190 Q240,120 210,60 Z"/>
<text x="120" y="140" class="o" text-anchor="middle">Throat sac</text>
<text x="500" y="35" class="s" text-anchor="middle">Raised tail</text>
</svg>`}
],
terms:[],
quiz:[
{q:'Where are bustards resident year-round?',o:['Tasmania','Northern savannas','Southern coasts','Alpine areas'],a:1,e:'Ziembicki & Woinarski (2007).'},
{q:'What does the male inflate when displaying?',o:['Air sacs in wings','A throat sac','Its crest','Its tail'],a:1,e:'The gular pouch.'},
{q:'What attracts bustards to an area?',o:['Snow','Fire, grasshoppers and crops','Tall forest','Coral reefs'],a:1,e:'Sudden food supplies.'}
],
refs:[
'Ziembicki, M. &amp; Woinarski, J.C.Z. (2007). Monitoring continental movement patterns of the Australian Bustard <i>Ardeotis australis</i> through community-based surveys and remote sensing. <i>Pacific Conservation Biology</i> 13: 128–142.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1993). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 2. Oxford University Press, Melbourne.'
]
});
