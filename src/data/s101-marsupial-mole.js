SPECIES.push({
id:'marsupial-mole',name:'Southern marsupial mole (itjaritjari)',sci:'Notoryctes typhlops',group:'Marsupials',family:'Notoryctidae',
iucn:'Least Concern',epbc:'Endangered',
tagline:'A blind, earless, golden marsupial that swims through desert sand.',
summary:'The itjaritjari lives in sand dunes and sandy flats of the central Australian deserts. It has no functional eyes, no external ears, a horny shield over the snout and two huge spade-like claws on each forefoot. Instead of digging permanent tunnels it "swims" through loose sand, which collapses behind it. Its body temperature is low and variable. Little is known about it because it is rarely seen above ground (Benshemesh &amp; Johnson 2003).',
stats:[['Body length','~12–16 cm'],['Mass','~40–70 g'],['Typical depth','~20–100 cm'],['Body temperature','~15–30 °C, variable']],
range:[[[120,-19.5],[124,-19],[129,-19.5],[132,-21],[134,-24],[134,-27.5],[131,-29],[127,-29.5],[123,-28.5],[121,-26],[120.5,-23]]],
sections:[
{h:'Built for sand',figs:['body'],html:`
<p>Almost every feature of the body suits a <span class="key">fossorial</span> life in sand. The eyes are reduced to <span class="key">vestigial</span> pigment under the skin with no lens, and there are no external ears. A keratinised shield protects the snout as it pushes through sand, and the nostrils are small slits. Silky fur slides through sand easily. On each forefoot the third and fourth digits carry enormous flat claws that scoop sand back to the hind feet.</p>`},
{h:'Sand swimming',figs:['tunnel'],html:`
<p>Benshemesh &amp; Johnson (2003) describe how the mole backfills as it moves, so its tunnels collapse behind it rather than forming open burrows. Surveys therefore look for the oval backfilled tunnels in the sides of trenches dug into dunes. Because air spaces close behind it, the mole may breathe air trapped among loose sand grains. The pouch opens backwards, which keeps sand away from the young.</p>`},
{h:'Running cool',html:`
<p>Marsupial moles have a low and variable body temperature that tracks the temperature of the surrounding sand. Pushing through sand is very costly, so keeping body temperature low when resting reduces energy use. Their diet of beetle larvae, ant pupae and other soft invertebrates is found while moving through the sand.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Nose shield',text:'Keratin protects the snout.'},
{type:'Structural',title:'Spade claws',text:'Two huge claws on each forefoot.'},
{type:'Structural',title:'Reduced eyes and ears',text:'No functional eyes or ear flaps.'},
{type:'Structural',title:'Backward pouch',text:'Keeps sand out.'},
{type:'Behavioural',title:'Sand swimming',text:'Tunnels collapse behind it.'},
{type:'Physiological',title:'Variable body temperature',text:'Saves energy while resting.'}
],
diagrams:[
{id:'body',title:'A body shaped for digging',cap:'Key digging features of the marsupial mole. After Benshemesh &amp; Johnson (2003). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Marsupial mole features">
<ellipse cx="300" cy="110" rx="170" ry="55" class="ocf"/>
<path class="acf" d="M130,110 L160,80 L175,110 L160,140 Z"/>
<path class="ln" d="M240,160 L230,190 M255,160 L250,192"/>
<text x="120" y="40" class="a" text-anchor="start">Nose shield</text>
<text x="240" y="210" class="s" text-anchor="middle">Spade claws</text>
<text x="300" y="115" class="o" text-anchor="middle">Silky fur, no eyes or ear flaps</text>
<text x="470" y="40" class="s" text-anchor="end">Backward pouch</text>
</svg>`},
{id:'tunnel',title:'Backfilled tunnels, not burrows',cap:'Sand collapses behind the mole, leaving an oval backfilled tunnel that surveyors can see in trench walls. After Benshemesh &amp; Johnson (2003). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Backfilled tunnel">
<defs><marker id="mm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,40 Q300,10 580,40"/><text x="30" y="58" class="s">Dune surface</text>
<ellipse cx="150" cy="120" rx="40" ry="22" class="ocf"/><ellipse cx="260" cy="125" rx="40" ry="22" class="ocf"/>
<ellipse cx="420" cy="130" rx="45" ry="24" class="acf"/>
<path class="ac" d="M470,130 L540,130" marker-end="url(#mm1)"/>
<text x="205" y="175" class="o" text-anchor="middle">Backfilled sand</text><text x="420" y="175" class="a" text-anchor="middle">Mole</text>
</svg>`}
],
terms:[
['Fossorial','Adapted to digging and living underground.'],
['Vestigial','Reduced in size or function compared with the same structure in related species.']
],
quiz:[
{q:'How do marsupial moles move through sand?',o:['Permanent burrows','Sand swimming with tunnels collapsing behind','Flying','On the surface only'],a:1,e:'Benshemesh & Johnson (2003).'},
{q:'Which digits carry the large claws?',o:['First and second','Third and fourth','All five','None'],a:1,e:'Two huge spade claws.'},
{q:'Why does the pouch open backwards?',o:['Faster birth','Keeps sand out','Better hearing','Cooling'],a:1,e:'Protects the young.'}
],
refs:[
'Benshemesh, J. &amp; Johnson, K. (2003). Biology and conservation of marsupial moles (<i>Notoryctes</i>). In Jones, M., Dickman, C. &amp; Archer, M. (eds), <i>Predators with Pouches</i>, pp. 464–474. CSIRO Publishing, Melbourne.',
'Burbidge, A.A. &amp; Woinarski, J. (2016). <i>Notoryctes typhlops</i>. IUCN Red List of Threatened Species e.T14879A21965004.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
