SPECIES.push({
id:'triggerplant',name:'Triggerplants',sci:'Stylidium spp.',group:'Plants',family:'Stylidiaceae',
iucn:'Varies by species',epbc:'Varies by species',
tagline:'Flowers with a spring-loaded arm that whacks visiting insects with pollen in a split second.',
summary:'Triggerplants are small Australian herbs, with the greatest variety in south-western Western Australia. Each flower has a column, formed by the fused male and female parts, held bent back like a cocked arm. When an insect probes for nectar and touches the sensitive base of the column, it snaps over in a fraction of a second and strikes the insect, dabbing on or picking up pollen. Findlay and Findlay (1975) studied the anatomy behind this movement, which relies on rapid changes of water pressure in cells at the column\'s hinge.',
stats:[['Species','Over 300, mostly in Australia'],['Column','Fused stamens and style'],['Trigger time','A fraction of a second'],['Reset','Within minutes']],
range:[],
points:[[116.5,-32.5,'South-west WA'],[149.0,-35.5,'South-east Australia']],
sections:[
{h:'A cocked arm',figs:['trigger'],html:`
<p>In most flowers, pollen and stigma sit still. In a triggerplant they share one moving column that rests bent back away from the flower's centre. A touch at its sensitive base sets off a rapid swing that slaps the tip of the column onto the visiting insect, usually on its back or head. The insect carries the pollen to the next flower, where the column, now with a receptive stigma, picks it up.</p>`},
{h:'How it moves',figs:['reset'],html:`
<p>Findlay and Findlay (1975) described cells at the base of the column that change shape quickly when stimulated, through movement of water in and out of cells. This is a form of <span class="key">thigmonasty</span>, a plant movement triggered by touch. After firing, the column slowly returns to its cocked position over several minutes, ready to strike again.</p>`},
{h:'Male first, then female',html:`
<p>Early in a flower's life, the column tip carries pollen. Later, after the pollen has gone, the stigma at the tip becomes receptive. This separation in time helps reduce self-pollination, so pollen tends to move between different flowers and plants.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Moving column',text:'Fused pollen and stigma arm.'},
{type:'Physiological',title:'Touch-triggered motion',text:'Snaps over in a split second.'},
{type:'Physiological',title:'Water-pressure hinge',text:'Cells change shape fast.'},
{type:'Physiological',title:'Reset',text:'Re-cocks within minutes.'},
{type:'Physiological',title:'Male then female',text:'Pollen first, stigma later.'},
{type:'Structural',title:'Nectar reward',text:'Draws insects into position.'}
],
diagrams:[
{id:'trigger',title:'The column strike',cap:'The column rests cocked back; a touch at its base swings it over onto the insect. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Triggerplant column movement">
<circle cx="300" cy="140" r="40" class="ocf"/>
<text x="300" y="195" class="o" text-anchor="middle">Flower centre (nectar)</text>
<path class="ln" d="M300,140 Q360,90 420,60" fill="none" stroke-width="3"/>
<text x="430" y="55" class="s">Cocked column</text>
<path class="ac" d="M300,140 Q250,80 230,60" fill="none" stroke-width="3" stroke-dasharray="6 5"/>
<text x="220" y="50" class="a" text-anchor="end">Fired column</text>
<ellipse cx="260" cy="110" rx="18" ry="8" class="blf"/>
<text x="140" y="120" class="b" text-anchor="middle">Insect</text>
</svg>`},
{id:'reset',title:'Fire and reset',cap:'Touch fires the column in a fraction of a second; water moves back and it re-cocks within minutes. After Findlay &amp; Findlay (1975). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Fire and reset cycle">
<defs><marker id="trg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="blf"/><text x="100" y="80" class="b" text-anchor="middle">Touch</text><text x="100" y="102" class="s" text-anchor="middle">at column base</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="ocf"/><text x="300" y="80" class="o" text-anchor="middle">Fires</text><text x="300" y="102" class="s" text-anchor="middle">split second</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Resets</text><text x="500" y="102" class="s" text-anchor="middle">within minutes</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#trg)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#trg)"/>
</svg>`}
],
terms:[
['Thigmonasty','A plant movement in response to touch that does not depend on the direction of the touch.']
],
quiz:[
{q:'What is a triggerplant\'s column?',o:['A leaf','Fused male and female flower parts','A root','A thorn'],a:1,e:'It moves when touched.'},
{q:'What makes the column swing?',o:['Muscles','Rapid water movement in hinge cells','Wind','Gravity'],a:1,e:'Findlay &amp; Findlay (1975).'},
{q:'What happens after the column fires?',o:['The flower dies','It resets within minutes','It falls off','It fires forever'],a:1,e:'Ready for the next visitor.'}
],
refs:[
'Findlay, G.P. &amp; Findlay, N. (1975). Anatomy and movement of the column in <i>Stylidium</i>. <i>Australian Journal of Plant Physiology</i> 2: 597–621.'
]
});
