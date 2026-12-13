SPECIES.push({
id:'great-desert-skink',name:'Great desert skink (tjakura)',sci:'Liopholis kintorei',group:'Reptiles',family:'Scincidae',
iucn:'Vulnerable',epbc:'Vulnerable',
tagline:'A desert lizard whose families dig and share a home for years, complete with a toilet.',
summary:'The great desert skink, known as tjakura to Anangu, lives in sandy spinifex country of central Australia. Families live together in large burrow systems with many entrances. McAlpin, Duckett and Stow (2011) used genetics and burrow surveys to show that family members, including young from different years, cooperate to dig and maintain these burrows, which may be used for several years. Family members also use shared latrine sites near the entrances.',
stats:[['Length','up to ~44 cm'],['Burrow','Several metres across, many entrances'],['Group','Family of parents and young'],['Habitat','Sandy spinifex plains']],
range:[],
points:[[131.0,-25.3,'Uluru region'],[129.5,-20.5,'Tanami Desert'],[124.0,-23.0,'Great Sandy Desert']],
sections:[
{h:'A family home',figs:['burrow'],html:`
<p>Great desert skink burrows are large tunnel systems, often several metres across, with many entrances. McAlpin et al. (2011) found that each system usually held a breeding pair and young from one or more litters. Genetic tests showed the residents were family members, and juveniles helped dig and extend the tunnels. Shared building effort means a burrow can last for years, giving shelter from heat, cold and predators.</p>`},
{h:'Shared toilets',figs:['latrine'],html:`
<p>Families deposit their droppings at communal latrines near burrow entrances. These piles make occupied burrows easy for researchers and Aboriginal trackers to find, and may also signal ownership to other skinks. Using a fixed latrine keeps the inside of the burrow clean.</p>`},
{h:'Desert living',html:`
<p>Tjakura are active mainly at dusk and into the night in summer, and shelter underground during the hottest part of the day. They eat insects such as termites and beetles, as well as some plant material. Changed fire patterns and predation by foxes and cats threaten populations, and Aboriginal ranger groups now monitor burrows and manage fire to protect them.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Family groups',text:'Parents and young live together.'},
{type:'Behavioural',title:'Cooperative digging',text:'Family members build tunnels.'},
{type:'Behavioural',title:'Long-term burrows',text:'Used for several years.'},
{type:'Behavioural',title:'Communal latrines',text:'Shared toilet sites at entrances.'},
{type:'Behavioural',title:'Crepuscular activity',text:'Active at dusk in hot weather.'},
{type:'Structural',title:'Digging limbs',text:'Strong legs for sandy soil.'}
],
diagrams:[
{id:'burrow',title:'A tjakura burrow system',cap:'Many entrances connect to shared tunnels used by a family. After McAlpin et al. (2011). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Great desert skink burrow">
<defs><marker id="gds" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<path class="ln" d="M20,50 L580,50"/><text x="30" y="40" class="s">Sand surface</text>
<path class="ac" d="M100,50 Q130,120 200,130 L400,130 Q470,120 500,50" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<path class="ac" d="M230,50 L240,128 M370,50 L360,128" fill="none" stroke-width="10" stroke-opacity="0.35"/>
<circle cx="140" cy="38" r="8" class="ocf"/><text x="140" y="25" class="o" text-anchor="middle">Latrine</text>
<text x="300" y="165" class="a" text-anchor="middle">Shared tunnels, many entrances</text>
<text x="300" y="185" class="s" text-anchor="middle">Parents + young of several litters</text>
</svg>`},
{id:'latrine',title:'What latrines are for',cap:'Latrines at entrances keep the burrow clean and mark an occupied home. Conceptual.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Latrine functions">
<rect x="30" y="30" width="250" height="120" rx="14" class="acf"/>
<text x="155" y="65" class="a" text-anchor="middle">Hygiene</text>
<text x="155" y="100" class="s" text-anchor="middle">burrow stays clean</text>
<rect x="320" y="30" width="250" height="120" rx="14" class="ocf"/>
<text x="445" y="65" class="o" text-anchor="middle">Signal</text>
<text x="445" y="100" class="s" text-anchor="middle">marks an occupied home</text>
</svg>`}
],
terms:[
['Latrine','A site an animal or group uses repeatedly for droppings, often also acting as a scent signal.']
],
quiz:[
{q:'Who digs a great desert skink burrow?',o:['A single adult','Family members together','Other species','Nobody: they use cracks'],a:1,e:'McAlpin et al. (2011).'},
{q:'Where do tjakura put their droppings?',o:['Anywhere','At shared latrines near entrances','Deep inside the burrow','In water'],a:1,e:'Shared toilets.'},
{q:'How long can a burrow system be used?',o:['One night','Several years','One hour','Never reused'],a:1,e:'A long-term home.'}
],
refs:[
'McAlpin, S., Duckett, P. &amp; Stow, A. (2011). Lizards cooperatively tunnel to construct a long-term home for family members. <i>PLoS ONE</i> 6: e19041.'
]
});
