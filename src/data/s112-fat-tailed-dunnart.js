SPECIES.push({
id:'fat-tailed-dunnart',name:'Fat-tailed dunnart',sci:'Sminthopsis crassicaudata',group:'Marsupials',family:'Dasyuridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A mouse-sized marsupial hunter that stores fat in its tail and drops its body temperature to survive cold nights.',
summary:'The fat-tailed dunnart is a tiny carnivorous marsupial of open grasslands, saltbush and farmland across southern and central Australia. It eats insects and spiders, stores fat in a carrot-shaped tail, and often enters torpor. Geiser and Baudinette (1987) found that this species enters torpor more readily in winter, when torpid body temperature and oxygen use fall lower than in summer.',
stats:[['Mass','~10–20 g'],['Diet','Insects, spiders'],['Fat store','Swollen tail'],['Energy saving','Daily torpor']],
range:[[[115,-27],[121,-28],[128,-26],[135,-24],[142,-23],[147,-27],[148,-33],[145,-37],[140,-37.5],[136,-34],[131,-31.5],[124,-32.5],[118,-33.5],[115,-31]]],
sections:[
{h:'Switching off to save energy',figs:['torpor'],html:`
<p>A 15 g animal loses heat fast and burns energy quickly. Fat-tailed dunnarts use <span class="key">daily torpor</span>, letting body temperature and metabolism fall for a few hours, usually in the early morning. Geiser &amp; Baudinette (1987) found that this species entered torpor more readily, for longer and at lower body temperatures than a larger dasyurid, and that torpor was deeper in winter than in summer.</p>`},
{h:'A fuel tank in the tail',figs:['tail'],html:`
<p>When food is plentiful, dunnarts store fat in the base of the tail, which becomes thick and carrot-shaped. When insects are scarce, the tail slims as the fat is used. Tail thickness therefore gives a quick visual measure of body condition, and together with torpor helps the animal survive cold or lean periods.</p>`},
{h:'A tiny predator',html:`
<p>Dunnarts are fierce nocturnal hunters of beetles, crickets, spiders and other invertebrates, sometimes tackling prey nearly their own size. They shelter by day in soil cracks, under logs or in grass tussocks, and their large ears and eyes help them find prey at night.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Daily torpor',text:'Lowers metabolism for hours to save energy.'},
{type:'Physiological',title:'Seasonal torpor depth',text:'Deeper torpor in winter.'},
{type:'Structural',title:'Fat-storing tail',text:'Energy reserve for lean times.'},
{type:'Behavioural',title:'Night hunting',text:'Catches insects and spiders.'},
{type:'Behavioural',title:'Crack shelters',text:'Uses soil cracks and logs by day.'},
{type:'Structural',title:'Large ears and eyes',text:'Detect prey at night.'}
],
diagrams:[
{id:'torpor',title:'A night with a torpor bout',cap:'Body temperature drops during a torpor bout in the early morning, then rises again with active rewarming. After Geiser &amp; Baudinette (1987). Schematic.',
svg:`<svg viewBox="0 0 600 210" role="img" aria-label="Torpor body temperature">
<path class="ln" d="M70,20 L70,170 L570,170"/><text x="74" y="16" class="s">Body temperature</text><text x="560" y="192" class="s" text-anchor="end">Time</text>
<path class="ac" d="M70,50 L220,50 Q260,50 290,130 L380,135 Q410,135 430,50 L570,50" stroke-width="3" fill="none"/>
<text x="335" y="158" class="o" text-anchor="middle">Torpor</text><text x="140" y="40" class="a" text-anchor="middle">Active</text>
</svg>`},
{id:'tail',title:'Tail as a fat gauge',cap:'A thick tail shows good fat reserves; a thin tail shows reserves have been used. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Tail fat stores">
<ellipse cx="110" cy="80" rx="60" ry="30" class="ocf"/><path class="acf" d="M168,70 Q230,62 270,80 Q230,98 168,90 Z"/>
<text x="160" y="140" class="a" text-anchor="middle">Well fed: thick tail</text>
<ellipse cx="390" cy="80" rx="60" ry="30" class="ocf"/><path class="acf" d="M448,76 Q510,76 560,80 Q510,84 448,84 Z"/>
<text x="460" y="140" class="a" text-anchor="middle">Lean: thin tail</text>
</svg>`}
],
terms:[],
quiz:[
{q:'When is torpor deepest in this species?',o:['Summer','Winter','Never','Only when breeding'],a:1,e:'Geiser & Baudinette (1987).'},
{q:'Where does the dunnart store fat?',o:['Pouch','Tail','Ears','Liver only'],a:1,e:'The tail thickens when fed well.'},
{q:'What do fat-tailed dunnarts eat?',o:['Seeds','Insects and spiders','Leaves','Nectar'],a:1,e:'They are small carnivores.'}
],
refs:[
'Geiser, F. &amp; Baudinette, R.V. (1987). Seasonality of torpor and thermoregulation in three dasyurid marsupials. <i>Journal of Comparative Physiology B</i> 157: 335–344.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
