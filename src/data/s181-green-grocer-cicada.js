SPECIES.push({
id:'green-grocer-cicada',name:'Green grocer cicada',sci:'Cyclochila australasiae',group:'Insects',family:'Cicadidae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'One of the loudest insects on Earth, singing with buckling drums on its sides.',
summary:'The green grocer is a large green cicada of south-eastern Australia whose deafening summer chorus is one of the sounds of the Australian bush. Males sing using a pair of ribbed drum-like plates called tymbals on the sides of the abdomen. Young and Bennet-Clark (1995) studied this very species with high-speed recordings and showed how the tymbal ribs buckle one after another, and how the hollow abdomen acts like a resonator to make the song so loud. The young live underground for years, feeding on sap from tree roots.',
stats:[['Wingspan','about 10–13 cm'],['Song','Very loud, made by males'],['Nymphs','Underground for years'],['Diet','Plant sap']],
range:[],
points:[[153.0,-27.5,'Brisbane'],[151.2,-33.9,'Sydney'],[145.0,-37.8,'Melbourne'],[138.6,-34.9,'Adelaide']],
sections:[
{h:'Drums on the sides',figs:['tymbal'],html:`
<p>Each side of a male\'s abdomen carries a <span class="key">tymbal</span>, a stiff membrane strengthened by a row of ribs. A large muscle pulls the tymbal inward. Young and Bennet-Clark (1995) found that as it does, the ribs buckle in turn, each producing a sharp click. Many clicks every second merge into the cicada\'s continuous, buzzing song.</p>`},
{h:'A built-in loudspeaker',figs:['loud'],html:`
<p>The cicada\'s abdomen is mostly a large air sac. Young and Bennet-Clark (1995) showed that this air sac resonates at the same frequency as the song, like the body of a guitar, boosting the sound. Thin eardrums on the abdomen then help radiate it outwards. This is why such a small animal can be heard hundreds of metres away.</p>`},
{h:'Years underground',html:`
<p>After hatching from eggs laid in twigs, nymphs drop to the ground and burrow down to tree roots, where they feed on watery sap for several years. When ready, they dig to the surface, climb a trunk, and the adult splits out of its skin in a final <span class="key">moulting</span>. Adults live only a few weeks, long enough to sing, mate and lay eggs.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Ribbed tymbals',text:'Buckle to make clicks.'},
{type:'Physiological',title:'Fast tymbal muscles',text:'Drive rapid clicking.'},
{type:'Structural',title:'Resonant air sac',text:'Amplifies the song.'},
{type:'Structural',title:'Piercing mouthparts',text:'Sip sap from plants.'},
{type:'Behavioural',title:'Long underground life',text:'Nymphs feed on root sap.'},
{type:'Behavioural',title:'Chorus singing',text:'Males call together.'}
],
diagrams:[
{id:'tymbal',title:'How a tymbal clicks',cap:'Muscle contraction pulls the tymbal inward and its ribs buckle one after another, each buckle making a click. Schematic, after Young &amp; Bennet-Clark (1995).',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Cicada tymbal mechanism">
<defs><marker id="cic" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="80" y="40" width="200" height="110" rx="20" class="blf"/>
<path class="ln" d="M110,55 Q130,95 110,135 M150,55 Q170,95 150,135 M190,55 Q210,95 190,135 M230,55 Q250,95 230,135"/>
<path class="ac" d="M420,95 L290,95" marker-end="url(#cic)"/>
<text x="180" y="30" class="b" text-anchor="middle">Tymbal ribs</text>
<text x="470" y="85" class="a" text-anchor="middle">Muscle pulls</text>
<text x="470" y="107" class="a" text-anchor="middle">inward</text>
<text x="180" y="175" class="o" text-anchor="middle">Each rib buckles: click</text>
</svg>`},
{id:'loud',title:'From click to loud song',cap:'Tymbal clicks set the air sac resonating, and the thin eardrums radiate the sound. Conceptual sequence, after Young &amp; Bennet-Clark (1995).',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Cicada sound pathway">
<defs><marker id="cid" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="40" width="160" height="80" rx="14" class="blf"/><text x="100" y="75" class="b" text-anchor="middle">Tymbal</text><text x="100" y="97" class="b" text-anchor="middle">clicks</text>
<rect x="220" y="40" width="160" height="80" rx="14" class="ocf"/><text x="300" y="75" class="o" text-anchor="middle">Air sac</text><text x="300" y="97" class="o" text-anchor="middle">resonates</text>
<rect x="420" y="40" width="160" height="80" rx="14" class="acf"/><text x="500" y="75" class="a" text-anchor="middle">Eardrums</text><text x="500" y="97" class="a" text-anchor="middle">radiate sound</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#cid)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#cid)"/>
</svg>`}
],
terms:[
['Tymbal','A ribbed, drum-like membrane on the side of a cicada\'s abdomen that clicks when buckled by a muscle, producing sound.']
],
quiz:[
{q:'What structure does a male cicada use to sing?',o:['Wings rubbing together','Tymbals on the abdomen','Its mouth','Its legs'],a:1,e:'Young &amp; Bennet-Clark (1995).'},
{q:'What makes the song so loud?',o:['A resonating air sac in the abdomen','Many cicadas inside one body','Echoes from leaves only','Its antennae'],a:0,e:'The abdomen works like a resonator.'},
{q:'Where do cicada nymphs live?',o:['In flowers','Underground on tree roots','In ponds','In bird nests'],a:1,e:'They feed on root sap for years.'}
],
refs:[
'Young, D. &amp; Bennet-Clark, H.C. (1995). The role of the tymbal in cicada sound production. <i>Journal of Experimental Biology</i> 198: 1001–1019.'
]
});
