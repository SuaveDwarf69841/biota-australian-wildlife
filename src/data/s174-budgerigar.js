SPECIES.push({
id:'budgerigar',name:'Budgerigar',sci:'Melopsittacus undulatus',group:'Birds',family:'Psittaculidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A desert parrot with glow-in-the-UV feathers that help it win a mate.',
summary:'The wild budgerigar is a small green and yellow parrot of inland Australia, where huge flocks follow rain across the outback to find seeding grasses. Its yellow crown and cheek feathers do something surprising: they absorb invisible ultraviolet light and give it back as yellow fluorescence. Arnold, Owens and Marshall (2002) blocked this glow with sunscreen and found that budgerigars of both sexes preferred partners whose feathers still fluoresced.',
stats:[['Length','about 18 cm'],['Mass','about 30 g'],['Diet','Grass seeds'],['Movement','Nomadic flocks']],
range:[],
points:[[133.9,-23.7,'Alice Springs'],[121.5,-30.7,'Goldfields'],[141.0,-25.5,'Channel Country'],[146.0,-31.8,'Western NSW']],
sections:[
{h:'Glowing crowns',figs:['glow'],html:`
<p>The yellow feathers on a budgerigar\'s forehead and cheeks show <span class="key">fluorescence</span>: they absorb ultraviolet light and re-emit it as longer-wavelength yellow light. Arnold and colleagues (2002) smeared some birds\' feathers with UV-blocking sunscreen, which stopped the glow without changing how the feathers looked to us. In choice trials, birds of both sexes spent more time near partners whose fluorescence was left intact. This points to fluorescence as a signal shaped by <span class="key">sexual selection</span>.</p>`},
{h:'Seeing in ultraviolet',figs:['choice'],html:`
<p>Budgerigars, like many birds, have <span class="key">ultraviolet vision</span>: their eyes contain a cone type sensitive to UV light that humans lack. Patterns invisible to us, such as UV-reflecting cheek patches and fluorescent crowns, are therefore bright and informative to another budgerigar.</p>`},
{h:'Following the rain',html:`
<p>In the arid interior, grasses seed only after rain, and rain is patchy. Budgerigars are <span class="key">nomadic</span>, moving in flocks to wherever rain has fallen. They are <span class="key">opportunistic breeding</span> birds that nest in tree hollows as soon as conditions are good, and can raise several broods in a run of good seasons. As <span class="key">granivore</span> specialists they feed on fallen grass seeds and visit waterholes to drink.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Fluorescent crown',text:'Yellow glow under UV light.'},
{type:'Physiological',title:'UV-sensitive cones',text:'See ultraviolet signals.'},
{type:'Behavioural',title:'Mate choice',text:'Prefer partners that fluoresce.'},
{type:'Behavioural',title:'Nomadic flocking',text:'Follow rain across the interior.'},
{type:'Behavioural',title:'Opportunistic breeding',text:'Nest when seed is plentiful.'},
{type:'Structural',title:'Seed-husking bill',text:'Cracks small grass seeds.'}
],
diagrams:[
{id:'glow',title:'How a feather fluoresces',cap:'Pigments in yellow crown feathers absorb ultraviolet light and re-emit it as yellow light, making the crown glow to a bird\'s eye. Schematic, after Arnold et al. (2002).',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Fluorescent budgerigar feather">
<defs><marker id="bdg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="240" y="50" width="120" height="80" rx="16" class="acf"/>
<text x="300" y="86" class="a" text-anchor="middle">Yellow</text><text x="300" y="108" class="a" text-anchor="middle">feather</text>
<path class="ac" d="M60,90 L234,90" marker-end="url(#bdg)"/>
<path class="ac" d="M366,90 L540,90" marker-end="url(#bdg)"/>
<text x="140" y="75" class="b" text-anchor="middle">UV light in</text>
<text x="455" y="75" class="o" text-anchor="middle">Yellow glow out</text>
<text x="300" y="160" class="s" text-anchor="middle">Sunscreen blocks the UV and stops the glow</text>
</svg>`},
{id:'choice',title:'What the choice trials found',cap:'Birds spent more time beside a partner with intact fluorescence than beside one whose fluorescence was blocked. Bar heights are illustrative, after Arnold et al. (2002).',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Preference for fluorescent partners">
<line x1="120" y1="170" x2="500" y2="170" class="ln"/>
<rect x="170" y="40" width="100" height="130" rx="6" class="acf"/>
<rect x="350" y="100" width="100" height="70" rx="6" class="ocf"/>
<text x="220" y="30" class="a" text-anchor="middle">Glowing</text>
<text x="400" y="90" class="o" text-anchor="middle">Blocked</text>
<text x="310" y="192" class="s" text-anchor="middle">Time spent near partner</text>
</svg>`}
],
terms:[
['Fluorescence','Absorption of light at one wavelength (such as ultraviolet) and re-emission at a longer, visible wavelength.'],
['Ultraviolet vision','The ability to see ultraviolet light, found in many birds, insects and reptiles but not humans.']
],
quiz:[
{q:'What do a budgerigar\'s crown feathers do under UV light?',o:['Turn black','Fluoresce yellow','Reflect only red','Nothing at all'],a:1,e:'Arnold et al. (2002).'},
{q:'How did researchers block the fluorescence?',o:['Painted feathers green','Applied UV-blocking sunscreen','Plucked the feathers','Kept birds in the dark'],a:1,e:'Sunscreen absorbs the UV.'},
{q:'Why are wild budgerigars nomadic?',o:['To escape snow','To follow rain and seeding grasses','To find caves','To follow ships'],a:1,e:'Rain in the interior is patchy.'}
],
refs:[
'Arnold, K.E., Owens, I.P.F. &amp; Marshall, N.J. (2002). Fluorescent signaling in parrots. <i>Science</i> 295: 92.'
]
});
