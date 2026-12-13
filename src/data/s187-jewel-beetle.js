SPECIES.push({
id:'jewel-beetle',name:'Giant jewel beetle',sci:'Julodimorpha bakewelli',group:'Insects',family:'Buprestidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A beetle so keen to find a mate that males famously tried to court discarded beer bottles.',
summary:'The giant jewel beetle is a large, glossy orange-brown beetle of dry country in Western and South Australia. Females are bigger than males and cannot fly well, so flying males search the ground for them. Gwynne and Rentz (1983) noticed males clinging to discarded brown beer bottles, called stubbies, and trying to mate with them. The glossy brown glass, with a row of bumps near the base, looked to a male like an extra-large, extra-shiny female. Their short paper later won an Ig Nobel Prize.',
stats:[['Length','up to about 4–5 cm'],['Colour','Glossy orange-brown'],['Males','Fly in search of females'],['Range','Southern WA and SA']],
range:[],
points:[[114.9,-29.3,'Dongara'],[116.0,-31.9,'Perth region'],[135.8,-33.8,'Eyre Peninsula']],
sections:[
{h:'Searching by sight',figs:['cues'],html:`
<p>Male jewel beetles find females mainly by sight, flying low over the ground and looking for the right size, colour and shine. A female's wing covers are glossy, brown and covered with small dimples that reflect light. These are the cues a male's eyes are tuned to recognise.</p>`},
{h:'The bottle that was too good',figs:['bigger'],html:`
<p>Gwynne and Rentz (1983) found males mounting brown stubbies along roadsides near Dongara, WA. The bottles were the right colour, very glossy, and had a band of raised dots that looked like a female's dimpled surface, only bigger and shinier. Many insects respond more strongly to an exaggerated version of a natural signal than to the real thing; this is called a <span class="key">supernormal stimulus</span>. Males sometimes refused to leave the bottles and were attacked by ants while stuck in place.</p>`},
{h:'Big females, flying males',html:`
<p>As in many beetles, there is <span class="key">sexual dimorphism</span> in size: females are larger, with heavy bodies full of eggs, and fly little. Males are smaller and fly well. Larvae bore into the roots of trees and shrubs, and adults emerge in spring and early summer to mate.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Visual mate search',text:'Males scan the ground.'},
{type:'Structural',title:'Glossy wing covers',text:'Shine signals to males.'},
{type:'Structural',title:'Dimpled surface',text:'Bumps catch the light.'},
{type:'Structural',title:'Large females',text:'Carry many eggs.'},
{type:'Behavioural',title:'Flying males',text:'Cover large areas.'},
{type:'Behavioural',title:'Root-boring larvae',text:'Feed inside roots.'}
],
diagrams:[
{id:'cues',title:'What a male looks for',cap:'Brown colour, strong shine and a dimpled surface identify a female. Conceptual, after Gwynne &amp; Rentz (1983).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Visual cues used by male jewel beetles">
<rect x="20" y="40" width="170" height="80" rx="14" class="ocf"/><text x="105" y="85" class="o" text-anchor="middle">Brown colour</text>
<rect x="215" y="40" width="170" height="80" rx="14" class="acf"/><text x="300" y="85" class="a" text-anchor="middle">Glossy shine</text>
<rect x="410" y="40" width="170" height="80" rx="14" class="blf"/><text x="495" y="85" class="b" text-anchor="middle">Dimpled surface</text>
<text x="300" y="150" class="s" text-anchor="middle">All three together say: female</text>
</svg>`},
{id:'bigger',title:'A supernormal stimulus',cap:'A brown stubby is bigger and shinier than a real female, so it triggers an even stronger response. Response strength is illustrative.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Male response to female versus bottle">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="90" width="100" height="80" rx="6" class="ocf"/>
<rect x="350" y="35" width="100" height="135" rx="6" class="acf"/>
<text x="220" y="80" class="o" text-anchor="middle">Real female</text>
<text x="400" y="25" class="a" text-anchor="middle">Beer bottle</text>
<text x="310" y="192" class="s" text-anchor="middle">Male response</text>
</svg>`}
],
terms:[
['Supernormal stimulus','An exaggerated version of a natural signal that triggers a stronger response than the real thing.']
],
quiz:[
{q:'What did male jewel beetles try to mate with?',o:['Leaves','Brown beer bottles','Rocks','Other males only'],a:1,e:'Gwynne &amp; Rentz (1983).'},
{q:'Why were the bottles so attractive?',o:['They smelled of females','They were brown, glossy and dimpled, but bigger','They were warm','They made sounds'],a:1,e:'A supernormal stimulus.'},
{q:'How do males mainly find females?',o:['By sight while flying','By sound','By taste','By vibrations'],a:0,e:'They scan the ground.'}
],
refs:[
'Gwynne, D.T. &amp; Rentz, D.C.F. (1983). Beetles on the bottle: male buprestids mistake stubbies for females (Coleoptera). <i>Journal of the Australian Entomological Society</i> 22: 79–80.'
]
});
