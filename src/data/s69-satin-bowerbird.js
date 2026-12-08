SPECIES.push({
id:'satin-bowerbird',name:'Satin bowerbird',sci:'Ptilonorhynchus violaceus',group:'Birds',family:'Ptilonorhynchidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A bird that courts with architecture, decorating a stick avenue with blue treasures.',
summary:'Male satin bowerbirds build a bower: two parallel walls of sticks forming an avenue, with a display court decorated with blue and yellow objects such as feathers, flowers, berries and, today, bottle caps and straws. Females visit several bowers, inspect them and watch the male\'s display before choosing a mate. The bower is not a nest; females build nests and raise the young alone. Gerald Borgia\'s experiments made this one of the classic study systems for female choice.',
stats:[['Length','~27–33 cm'],['Adult male colour','glossy blue-black'],['Bower type','avenue'],['Male plumage maturity','~7 years']],
range:[[[145.1,-16.6],[145.7,-16.8],[145.9,-17.6],[145.4,-17.9],[145.0,-17.3]],[[150.5,-24.5],[153.2,-26],[153.6,-28.5],[152.8,-32],[151,-34.5],[150,-37],[147.5,-37.9],[145.5,-38.2],[145.5,-37],[148.5,-35.5],[149.8,-32],[151,-28]]],
sections:[
{h:'A bower is a display stage',figs:['bower'],html:`
<p>The bower is a <span class="key">courtship structure</span>, not a nest. The male weaves two walls of thin sticks into the ground and arranges decorations on a platform at one end. He may paint the inner walls with a mix of chewed plant material and saliva. Satin bowerbirds strongly prefer blue objects, which contrast with the forest floor, along with some yellow items.</p>
<p>Borgia (1985) showed that males with better-built bowers and more decorations achieved more matings. When decorations were experimentally removed, mating success changed, showing that females use decorations as cues. This is a powerful case of <span class="key">sexual selection</span> by female choice.</p>`},
{h:'Display and choice',figs:['choice'],html:`
<p>When a female enters the avenue, the male performs a vigorous display on the court: puffing feathers, buzzing and mimicking calls of other birds while holding a decoration. Females typically visit several bowers before choosing. Experiments with robotic females showed that males adjust display intensity to female responses, toning down when females appear startled.</p>
<p>Males also steal decorations from rivals and sometimes wreck their bowers. Decorations are therefore a costly signal that a male can defend his court.</p>`},
{h:'Delayed plumage',html:`
<p>Young males are green like females and do not acquire glossy blue-black plumage until about seven years of age. Green young males still build practice bowers and visit those of older males. This <span class="key">delayed plumage maturation</span> may reduce aggression from adult males while young birds learn building and display skills.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Bower building',text:'Males construct stick avenues as display stages.'},
{type:'Behavioural',title:'Blue decorations',text:'Collected objects signal male quality to females.'},
{type:'Behavioural',title:'Vocal mimicry in display',text:'Copies calls of other species during courtship.'},
{type:'Behavioural',title:'Adjustable display intensity',text:'Males respond to female signals of alarm.'},
{type:'Structural',title:'Glossy male plumage',text:'Blue-black feathers reflect ultraviolet and blue light.'},
{type:'Physiological',title:'Delayed plumage maturation',text:'Young males stay green for years.'}
],
diagrams:[
{id:'bower',title:'Anatomy of an avenue bower',cap:'Two parallel stick walls form the avenue; the male displays on the decorated court at the entrance while the female watches from inside. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Satin bowerbird bower">
${Array.from({length:10},(_,i)=>`<path class="oc" d="M${200+i*8},180 L${190+i*8},70"/><path class="oc" d="M${200+i*8},180 L${210+i*8},70"/>`).join('')}
<path class="ln" d="M190,180 L290,180" stroke-dasharray="3 3"/>
<ellipse cx="400" cy="185" rx="110" ry="25" class="lnf"/>
${[0,1,2,3,4,5,6].map(i=>`<circle cx="${320+i*26}" cy="${180+(i%2)*10}" r="6" fill="#3d7bff"/>`).join('')}
<circle cx="370" cy="175" r="5" fill="#ffd84a"/>
<text x="240" y="55" class="o" text-anchor="middle">Stick walls (avenue)</text>
<text x="400" y="140" class="b" text-anchor="middle">Decorated court</text>
<text x="240" y="215" class="s" text-anchor="middle">Female watches inside</text>
</svg>`},
{id:'choice',title:'How a female chooses',cap:'Females visit several bowers, judge bower and decorations, then watch displays before mating with one male. After Borgia (1985). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Female choice sequence">
<defs><marker id="sba" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="70" width="160" height="56" rx="10" class="lnf"/><text x="100" y="103" class="s" text-anchor="middle">Visit several bowers</text>
<rect x="220" y="70" width="160" height="56" rx="10" class="blf"/><text x="300" y="103" class="b" text-anchor="middle">Inspect decorations</text>
<rect x="420" y="70" width="160" height="56" rx="10" class="acf"/><text x="500" y="103" class="a" text-anchor="middle">Watch display, mate</text>
<path class="ac" d="M182,98 L216,98" marker-end="url(#sba)"/><path class="ac" d="M382,98 L416,98" marker-end="url(#sba)"/>
<text x="300" y="180" class="s" text-anchor="middle">Female then nests and raises young alone</text>
</svg>`}
],
terms:[
['Courtship structure','Something built by an animal, such as a bower, that is used to attract mates rather than to raise young.'],
['Delayed plumage maturation','Retention of female-like or juvenile plumage by young males for one or more breeding seasons.']
],
quiz:[
{q:'What is a bower used for?',o:['Nesting','Courtship display','Food storage','Roosting'],a:1,e:'Females nest elsewhere.'},
{q:'Which colour do satin bowerbirds prefer for decorations?',o:['Red','Blue','White','Green'],a:1,e:'Blue contrasts with the forest floor.'},
{q:'What did Borgia (1985) find?',o:['Decorations had no effect','Better bowers and more decorations meant more matings','Females chose by song only','Males share bowers'],a:1,e:'A classic case of female choice.'}
],
refs:[
'Borgia, G. (1985). Bower quality, number of decorations and mating success of male satin bowerbirds (<i>Ptilonorhynchus violaceus</i>): an experimental analysis. <i>Animal Behaviour</i> 33: 266–271.',
'Patricelli, G.L., Uy, J.A.C., Walsh, G. &amp; Borgia, G. (2002). Male displays adjusted to female\'s response. <i>Nature</i> 415: 279–280.',
'Frith, C.B. &amp; Frith, D.W. (2004). <i>The Bowerbirds</i>. Oxford University Press, Oxford.'
]
});
