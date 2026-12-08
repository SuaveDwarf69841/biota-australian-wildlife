SPECIES.push({
id:'lace-monitor',name:'Lace monitor (goanna)',sci:'Varanus varius',group:'Reptiles',family:'Varanidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A two-metre tree-climbing goanna with a forked tongue that smells in stereo and a throat pump that boosts its breathing.',
summary:'The lace monitor is one of Australia\'s largest lizards, found in forests and woodlands of eastern Australia. "Goanna" is the Australian name for monitor lizards (genus Varanus). Lace monitors are active, wide-ranging predators and scavengers that climb trees to raid nests. Unusually for lizards, monitors have high aerobic capacity, which supports long foraging walks.',
stats:[['Length','up to ~2 m'],['Mass','up to ~14 kg'],['Clutch','~6–12 eggs'],['Nest site','often a termite mound']],
range:[[[142.5,-10.8],[145.3,-15],[146.3,-19],[149.5,-21.8],[153.2,-25.3],[153.6,-28.5],[152.5,-32.5],[150.5,-35.5],[149.9,-37.5],[147.5,-37.9],[145,-38.4],[142,-38],[140.9,-36.5],[142.5,-35],[145,-33],[146.5,-30],[146.5,-26],[145,-22],[143.5,-17],[142,-13]]],
sections:[
{h:'Smelling with a forked tongue',figs:['tongue'],html:`
<p>Monitors flick a long, deeply forked tongue in and out. The tongue picks up chemical particles from the air and ground and delivers them to the <span class="key">vomeronasal organ</span> (Jacobson\'s organ) in the roof of the mouth. Because each tip samples a slightly different place, comparing left and right signals can tell the lizard which side a scent trail is stronger on, a form of <span class="key">tropotaxis</span> ("smelling in stereo"). This lets a goanna follow a trail to carrion, eggs or prey over long distances.</p>`},
{h:'Breathing while running',figs:['gular'],html:`
<p>Most lizards use the same rib muscles for breathing and for bending the body side to side when they run, so they cannot breathe well while running (<span class="key">Carrier\'s constraint</span>). Monitors get around this with <span class="key">gular pumping</span>: they use the throat (gular) region as a pump, pushing extra air into the lungs. Owerkowicz and colleagues (1999) showed that when gular pumping was prevented, savannah monitors running on a treadmill breathed much less effectively, so the gular pump supplies much of the air during locomotion.</p>
<p>Combined with a relatively large heart and partly divided ventricle that keeps high pressure in the body circulation, this gives monitors unusually high <span class="key">aerobic capacity</span> for a lizard.</p>`},
{h:'A climbing predator and scavenger',html:`
<p>Lace monitors have strong limbs, long curved claws and a long tail, and they climb trees readily to raid bird nests and possum dens. Their diet includes insects, reptiles, birds and eggs, mammals and carrion, especially road-killed animals (Guarino 2001). Serrated, backward-curved teeth slice flesh, and the skull and jaws are loosely jointed so large pieces can be swallowed. Monitors have oral glands that secrete toxic proteins; their role in subduing prey is still debated.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Eggs in a termite mound',html:`
<p>Female lace monitors often dig into a termite mound and lay their eggs inside. The termites repair the hole, sealing the eggs into a chamber with stable, warm temperature and humidity, protected from predators. The young may take many months to hatch and dig their way out, sometimes helped by the female returning to open the mound.</p>`}
],
adaptations:[
{type:'Structural',title:'Forked tongue',text:'Two tips sample scents on each side for trail following.'},
{type:'Structural',title:'Vomeronasal organ',text:'Analyses chemicals delivered by the tongue.'},
{type:'Physiological',title:'Gular pumping',text:'The throat pumps air into the lungs during running.'},
{type:'Physiological',title:'High aerobic capacity',text:'Supports long, active foraging.'},
{type:'Structural',title:'Climbing claws and serrated teeth',text:'Climb trees to raid nests and slice prey.'},
{type:'Behavioural',title:'Termite-mound nesting',text:'Eggs incubate in a stable, protected chamber sealed by termites.'}
],
diagrams:[
{id:'tongue',title:'Smelling in stereo',cap:'Each tongue tip samples air on one side. The vomeronasal organ compares left and right, so the lizard turns toward the stronger signal. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Forked tongue scent tracking">
<path d="M60,130 L200,110 L250,130 L200,150 Z" class="lnf"/>
<path class="oc" d="M250,130 L330,130 L380,100 M330,130 L380,160" stroke-width="3"/>
<circle cx="386" cy="96" r="6" class="ocf"/><circle cx="386" cy="164" r="6" class="ocf"/>
${[0,1,2,3,4,5].map(i=>`<circle cx="${430+i*18}" cy="${70+i*3}" r="${10-i}" fill="rgba(62,240,200,${.5-i*.06})"/>`).join('')}
<text x="430" y="40" class="a">Strong scent (left)</text><text x="430" y="200" class="s">Weak scent (right)</text>
<ellipse cx="210" cy="130" rx="16" ry="9" class="acf"/>
<text x="130" y="200" class="a" text-anchor="middle">Vomeronasal organ</text><path class="ac" d="M150,188 L206,140"/>
<text x="60" y="240" class="s">Lizard turns toward the stronger side</text>
</svg>`},
{id:'gular',title:'Two ways to fill the lungs',cap:'Rib (costal) breathing works at rest but is compromised during side-to-side running. A gular pump in the throat pushes additional air into the lungs. After Owerkowicz et al. (1999).',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Gular pumping diagram">
<defs><marker id="lma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="40" y="90" width="140" height="60" rx="16" class="ocf"/><text x="110" y="125" class="o" text-anchor="middle">Gular pump</text>
<rect x="330" y="70" width="230" height="100" rx="30" class="acf"/><text x="445" y="125" class="a" text-anchor="middle">Lungs</text>
<path class="ac" d="M182,120 L326,120" marker-end="url(#lma)"/>
<text x="255" y="108" class="s" text-anchor="middle">air pushed in</text>
<text x="445" y="200" class="s" text-anchor="middle">Rib muscles busy bending body</text>
<text x="445" y="218" class="s" text-anchor="middle">when running</text>
<text x="110" y="200" class="o" text-anchor="middle">Throat floor</text>
<text x="110" y="218" class="s" text-anchor="middle">lowers then raises</text>
</svg>`}
],
terms:[
['Vomeronasal organ','A chemical-sensing organ in the roof of the mouth of many reptiles and mammals; also called Jacobson\'s organ.'],
['Tropotaxis','Orienting by comparing a stimulus received simultaneously by paired sense organs on the left and right.'],
['Carrier\'s constraint','The conflict in lizards between using the trunk muscles for breathing and for bending the body during running.'],
['Gular pumping','Using the throat region as a pump to push air into the lungs.'],
['Aerobic capacity','The maximum rate at which an animal can use oxygen to produce energy.']
],
quiz:[
{q:'What does the forked tongue deliver scent particles to?',o:['The nostrils','The vomeronasal organ','The ears','The lungs'],a:1,e:'Also called Jacobson\'s organ.'},
{q:'What problem does gular pumping solve?',o:['Overheating','Breathing while running','Swallowing large prey','Drinking'],a:1,e:'It overcomes Carrier\'s constraint (Owerkowicz et al. 1999).'},
{q:'Where do lace monitors often lay their eggs?',o:['In water','In termite mounds','In tree hollows only','On sand dunes'],a:1,e:'Termites seal the eggs in a stable chamber.'},
{q:'How can a forked tongue tell direction?',o:['It hears sound','It compares scent on left and right tips','It feels heat','It sees light'],a:1,e:'Tropotaxis or "stereo smell".'}
],
refs:[
'Owerkowicz, T., Farmer, C.G., Hicks, J.W. &amp; Brainerd, E.L. (1999). Contribution of gular pumping to lung ventilation in monitor lizards. <i>Science</i> 284: 1661–1663.',
'Guarino, F. (2001). Diet of a large carnivorous lizard, <i>Varanus varius</i>. <i>Wildlife Research</i> 28: 627–630.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.',
'NSW National Parks and Wildlife Service. Lace monitor (fact sheet).'
]
});
