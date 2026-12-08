SPECIES.push({
id:'perentie',name:'Perentie',sci:'Varanus giganteus',group:'Reptiles',family:'Varanidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'Australia\'s largest lizard, a desert goanna that hunts far and wide with a flicking forked tongue.',
summary:'The perentie lives in rocky ranges and sandy deserts of central and western Australia and can exceed 2 m in length. Like other goannas it is an active forager that covers large distances, tracks prey by scent with a forked tongue, and can sustain activity better than many other lizards. Studies of Australian varanids show that several species have high maximum oxygen use compared with typical lizards, although this varies among species (Christian &amp; Conley 1994).',
stats:[['Length','up to ~2–2.5 m'],['Mass','up to ~15–20 kg'],['Diet','Reptiles, mammals, birds, carrion'],['Habitat','Rocky ranges, deserts']],
range:[[[115,-22],[121,-20],[128,-20],[134,-21],[138,-24],[136,-28],[131,-29],[124,-28],[118,-27]]],
sections:[
{h:'An active hunter',figs:['vo2'],html:`
<p>Most lizards sit and wait, but goannas roam widely to find prey. Christian &amp; Conley (1994) compared four Australian varanids with a skink. Resting metabolism was similar, but maximum oxygen use was highest in several goannas and lowest in the skink, showing greater <span class="key">aerobic capacity</span> in some varanids. They also found that varanids differ a lot among themselves, so not every goanna is equally athletic.</p>`},
{h:'Breathing while running',figs:['gular'],html:`
<p>Lizards bend their bodies sideways when running, which can squeeze the lungs and interfere with breathing. Owerkowicz et al. (1999) showed that monitor lizards use <span class="key">gular pumping</span>, pushing extra air into the lungs with the throat, so they keep ventilating during activity. This helps explain how goannas can keep moving for longer than many lizards.</p>`},
{h:'Smelling with the tongue',html:`
<p>The deeply forked tongue collects scent particles from the air and ground and carries them to the <span class="key">vomeronasal organ</span> in the roof of the mouth. Comparing the strength of scent on each tine helps the lizard follow a trail. Perenties also shelter in burrows and rock crevices to avoid the hottest part of the day and the cold of desert nights.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'High aerobic capacity',text:'Sustains long periods of activity.'},
{type:'Physiological',title:'Gular pumping',text:'Throat pumps air during activity.'},
{type:'Structural',title:'Forked tongue',text:'Samples scent from two points.'},
{type:'Behavioural',title:'Wide foraging',text:'Covers large areas to find prey.'},
{type:'Behavioural',title:'Shelter use',text:'Burrows and crevices avoid extremes.'},
{type:'Structural',title:'Large size',text:'Can tackle large prey.'}
],
diagrams:[
{id:'vo2',title:'Resting versus maximum oxygen use',cap:'Resting rates were similar, but several goannas reached higher maximum oxygen use than a skink. After Christian &amp; Conley (1994). Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Metabolic comparison">
<path class="ln" d="M110,30 L110,180 L560,180"/>
<rect x="150" y="160" width="60" height="20" class="blf"/><rect x="215" y="60" width="60" height="120" class="acf"/>
<rect x="380" y="160" width="60" height="20" class="blf"/><rect x="445" y="120" width="60" height="60" class="ocf"/>
<text x="213" y="200" class="s" text-anchor="middle">Goanna</text><text x="443" y="200" class="s" text-anchor="middle">Skink</text>
<text x="245" y="52" class="a" text-anchor="middle">Max</text><text x="475" y="112" class="o" text-anchor="middle">Max</text>
<text x="180" y="152" class="b" text-anchor="middle">Rest</text><text x="410" y="152" class="b" text-anchor="middle">Rest</text>
</svg>`},
{id:'gular',title:'A throat pump for the lungs',cap:'During activity, the throat (gular) region pumps air into the lungs, adding to normal rib breathing. After Owerkowicz et al. (1999). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Gular pumping">
<defs><marker id="prt" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="40" y="70" width="140" height="54" rx="10" class="ocf"/><text x="110" y="102" class="o" text-anchor="middle">Throat pump</text>
<rect x="330" y="50" width="220" height="94" rx="40" class="acf"/><text x="440" y="102" class="a" text-anchor="middle">Lungs</text>
<path class="ac" d="M184,97 L324,97" marker-end="url(#prt)"/><text x="254" y="85" class="s" text-anchor="middle">Air</text>
</svg>`}
],
terms:[],
quiz:[
{q:'What did Christian & Conley (1994) find?',o:['All lizards are equal','Some goannas have higher maximum oxygen use','Goannas cannot run','Skinks are fastest'],a:1,e:'But varanids vary.'},
{q:'What does gular pumping do?',o:['Cools the eyes','Pushes extra air into the lungs','Produces venom','Stores fat'],a:1,e:'Owerkowicz et al. (1999).'},
{q:'What is the forked tongue used for?',o:['Tasting food only','Collecting scent to follow trails','Cooling','Drinking'],a:1,e:'It feeds the vomeronasal organ.'}
],
refs:[
'Christian, K.A. &amp; Conley, K.E. (1994). Activity and resting metabolism of varanid lizards compared with \'typical\' lizards. <i>Australian Journal of Zoology</i> 42: 185–193.',
'Owerkowicz, T., Farmer, C.G., Hicks, J.W. &amp; Brainerd, E.L. (1999). Contribution of gular pumping to lung ventilation in monitor lizards. <i>Science</i> 284: 1661–1663.',
'King, D. &amp; Green, B. (1999). <i>Goannas: The Biology of Varanid Lizards</i>, 2nd edn. UNSW Press, Sydney.'
]
});
