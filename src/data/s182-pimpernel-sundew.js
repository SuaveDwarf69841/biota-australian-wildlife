SPECIES.push({
id:'pimpernel-sundew',name:'Pimpernel sundew',sci:'Drosera glanduligera',group:'Plants',family:'Droseraceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A tiny carnivorous plant that catapults insects onto its sticky leaves.',
summary:'The pimpernel sundew is a small annual sundew of southern Australia, forming a rosette only a few centimetres wide. Like other sundews it traps insects with sticky, glistening tentacles. But around the edge of each leaf it also has special snap-tentacles. Poppinga and colleagues (2012) filmed these with a high-speed camera and found that when an insect touches one, it flicks inward in less than a tenth of a second, catapulting the prey into the sticky centre of the leaf.',
stats:[['Width','a few cm'],['Life cycle','Annual'],['Traps','Sticky and snap tentacles'],['Prey','Small walking insects']],
range:[],
points:[[116.0,-32.0,'South-west WA'],[138.6,-34.9,'Adelaide Hills'],[145.0,-37.5,'Victoria'],[147.0,-42.0,'Tasmania']],
sections:[
{h:'A catapult trap',figs:['snap'],html:`
<p>The pimpernel sundew is a <span class="key">carnivorous plant</span> with two kinds of tentacles. Outer <span class="key">snap-tentacle</span>s lie flat around the leaf edge, pointing outward. When a small insect such as a springtail walks across one, the tentacle bends inward very quickly. Poppinga and colleagues (2012) recorded the movement taking less than a tenth of a second, throwing the insect onto the sticky glue tentacles at the centre.</p>`},
{h:'Glue and digestion',figs:['steps'],html:`
<p>The inner tentacles end in glands covered with sticky mucilage. Once the prey is stuck, these tentacles slowly bend over it, a touch response called <span class="key">thigmonasty</span>, carrying it to the leaf centre. Digestive enzymes then break down the insect so the plant can absorb its nitrogen and phosphorus, nutrients that are scarce in the poor sandy soils where it grows.</p>`},
{h:'Fast but one-use',html:`
<p>Each snap-tentacle can fire only once and does not reset. Poppinga and colleagues (2012) suggested this works because the plant is an annual with a short life: many tentacles, each used once, are enough to catch plenty of prey in a single growing season.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Snap-tentacles',text:'Catapult prey inward.'},
{type:'Physiological',title:'Rapid bending',text:'Fires in under 0.1 s.'},
{type:'Structural',title:'Glue tentacles',text:'Sticky mucilage holds prey.'},
{type:'Physiological',title:'Digestive enzymes',text:'Release nutrients from prey.'},
{type:'Physiological',title:'Touch response',text:'Tentacles bend over prey.'},
{type:'Behavioural',title:'Annual life cycle',text:'Grows fast in the wet season.'}
],
diagrams:[
{id:'snap',title:'Two kinds of tentacles',cap:'Snap-tentacles at the leaf edge flick inward and throw prey onto the sticky glue tentacles in the centre. Schematic, after Poppinga et al. (2012).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Sundew snap and glue tentacles">
<defs><marker id="snd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<ellipse cx="300" cy="110" rx="120" ry="50" class="blf"/>
<circle cx="270" cy="105" r="6" class="acf"/><circle cx="300" cy="100" r="6" class="acf"/><circle cx="330" cy="105" r="6" class="acf"/><circle cx="300" cy="125" r="6" class="acf"/>
<path class="ln" d="M180,110 L120,110 M420,110 L480,110"/>
<path class="ac" d="M130,95 Q200,40 262,95" marker-end="url(#snd)"/>
<text x="300" y="185" class="a" text-anchor="middle">Glue tentacles (centre)</text>
<text x="100" y="140" class="o" text-anchor="middle">Snap-tentacle</text>
<text x="500" y="140" class="o" text-anchor="middle">Snap-tentacle</text>
</svg>`},
{id:'steps',title:'From catch to meal',cap:'Snap, stick, then slow bending and digestion. Conceptual sequence.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Sundew capture sequence">
<defs><marker id="sne" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="ocf"/><text x="100" y="75" class="o" text-anchor="middle">Snap-tentacle</text><text x="100" y="97" class="o" text-anchor="middle">flicks prey</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="acf"/><text x="300" y="75" class="a" text-anchor="middle">Prey stuck</text><text x="300" y="97" class="a" text-anchor="middle">in glue</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="blf"/><text x="500" y="75" class="b" text-anchor="middle">Tentacles bend,</text><text x="500" y="97" class="b" text-anchor="middle">digest prey</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#sne)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#sne)"/>
</svg>`}
],
terms:[
['Snap-tentacle','A fast-moving, non-sticky tentacle at the edge of some sundew leaves that flicks prey onto the sticky trap.']
],
quiz:[
{q:'What do snap-tentacles do?',o:['Produce nectar','Catapult prey onto sticky tentacles','Absorb water','Attract pollinators'],a:1,e:'Poppinga et al. (2012).'},
{q:'How fast is the snap?',o:['About a day','About an hour','Less than a tenth of a second','About a minute'],a:2,e:'Recorded with high-speed video.'},
{q:'Why do sundews catch insects?',o:['For water','For nitrogen and phosphorus missing from poor soils','For sugar','For shade'],a:1,e:'Prey supplies scarce nutrients.'}
],
refs:[
'Poppinga, S., Hartmeyer, S.R.H., Seidel, R., Masselter, T., Hartmeyer, I. &amp; Speck, T. (2012). Catapulting tentacles in a sticky carnivorous plant. <i>PLoS ONE</i> 7: e45735.'
]
});
