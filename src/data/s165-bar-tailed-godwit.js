SPECIES.push({
id:'bar-tailed-godwit',name:'Bar-tailed godwit',sci:'Limosa lapponica',group:'Birds',family:'Scolopacidae',
iucn:'Near Threatened',epbc:'Varies by subspecies',
tagline:'A shorebird that flies non-stop from Alaska across the Pacific for over a week without eating or resting.',
summary:'Bar-tailed godwits spend the southern summer on mudflats around Australia and New Zealand and breed in the Arctic. Gill et al. (2009) fitted satellite tags to godwits in Alaska and found they fly south across the Pacific Ocean in a single non-stop flight of more than 10,000 km, lasting around 8 days, the longest non-stop flight then known for any bird. Battley et al. (2012) tracked the return journey, which includes refuelling stops on Yellow Sea mudflats in East Asia.',
stats:[['Length','about 40 cm'],['Longest flight','over 11,000 km non-stop'],['Flight time','about 8 days'],['Habitat','Coastal mudflats']],
range:[],
points:[[153.3,-27.4,'Moreton Bay'],[122.2,-18.0,'Roebuck Bay'],[145.0,-38.2,'Western Port']],
sections:[
{h:'The longest flight',figs:['route'],html:`
<p>Godwits that breed in Alaska head south in autumn on a single flight across the open Pacific. Gill et al. (2009) recorded one female flying over 11,000 km to New Zealand without landing. There is nowhere to stop, so the birds must carry all the fuel they need. This is migration at the extreme limit of what a bird's body can do.</p>`},
{h:'Packing the fuel tank',figs:['fuel'],html:`
<p>Before departure, godwits feed heavily on worms and shellfish until fat makes up a large share of their body mass. At the same time, organs not needed in flight, such as the gizzard and intestine, shrink, saving weight. Flight muscles and heart enlarge. After arriving, the digestive organs regrow so the bird can feed again.</p>`},
{h:'Mudflats matter',html:`
<p>In Australia, the eastern subspecies is listed as Vulnerable and the north-western subspecies as Critically Endangered. On the way north to breed, godwits stop to refuel on tidal mudflats around the Yellow Sea (Battley et al. 2012). Loss of these mudflats to land reclamation means birds may not be able to fatten enough to complete the journey. In Australia, godwits need undisturbed roosting and feeding areas such as Moreton Bay and Roebuck Bay to rebuild their reserves.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Huge fat load',text:'Fuel for non-stop flight.'},
{type:'Physiological',title:'Organ shrinkage',text:'Gut shrinks before departure.'},
{type:'Structural',title:'Long, pointed wings',text:'Efficient long-distance flight.'},
{type:'Behavioural',title:'Wind selection',text:'Departs on helpful winds.'},
{type:'Structural',title:'Long, upturned bill',text:'Probes mud for worms.'},
{type:'Behavioural',title:'Stopover feeding',text:'Refuels on the way north.'}
],
diagrams:[
{id:'route',title:'A yearly loop',cap:'South across the Pacific in one flight; north via Yellow Sea stopovers. After Gill et al. (2009) and Battley et al. (2012). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Godwit migration loop">
<defs><marker id="btg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="420" y="20" width="150" height="40" rx="8" class="blf"/><text x="495" y="45" class="b" text-anchor="middle">Alaska (breed)</text>
<rect x="30" y="80" width="150" height="40" rx="8" class="ocf"/><text x="105" y="105" class="o" text-anchor="middle">Yellow Sea stop</text>
<rect x="240" y="150" width="200" height="40" rx="8" class="acf"/><text x="340" y="175" class="a" text-anchor="middle">Australia / NZ</text>
<path class="ac" d="M520,62 Q520,140 442,165" fill="none" marker-end="url(#btg)"/>
<text x="540" y="120" class="a">non-stop</text>
<path class="ln" d="M240,165 Q120,150 105,122" fill="none" marker-end="url(#btg)"/>
<path class="ln" d="M180,92 Q330,40 418,40" fill="none" marker-end="url(#btg)"/>
</svg>`},
{id:'fuel',title:'Getting ready to fly',cap:'Fat stores rise and digestive organs shrink before the long flight. Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Pre-flight changes">
<rect x="30" y="30" width="250" height="110" rx="14" class="acf"/>
<text x="155" y="65" class="a" text-anchor="middle">Increases</text>
<text x="155" y="95" class="s" text-anchor="middle">fat, flight muscle, heart</text>
<rect x="320" y="30" width="250" height="110" rx="14" class="ocf"/>
<text x="445" y="65" class="o" text-anchor="middle">Decreases</text>
<text x="445" y="95" class="s" text-anchor="middle">gizzard, intestine, liver</text>
</svg>`}
],
terms:[],
quiz:[
{q:'How did bar-tailed godwits fly south from Alaska in Gill et al. (2009)?',o:['In short hops along coasts','Non-stop across the Pacific','By following ships','They did not migrate'],a:1,e:'More than 10,000 km in one flight.'},
{q:'What happens to a godwit\'s gut before the flight?',o:['It grows','It shrinks to save weight','It disappears permanently','No change'],a:1,e:'It regrows after arrival.'},
{q:'Where do godwits refuel on the way north?',o:['Antarctica','Yellow Sea mudflats','The Sahara','Hawaii only'],a:1,e:'Battley et al. (2012).'}
],
refs:[
'Gill, R.E., Tibbitts, T.L., Douglas, D.C., Handel, C.M., Mulcahy, D.M., Gottschalck, J.C., Warnock, N., McCaffery, B.J., Battley, P.F. &amp; Piersma, T. (2009). Extreme endurance flights by landbirds crossing the Pacific Ocean: ecological corridor rather than barrier? <i>Proceedings of the Royal Society B</i> 276: 447–457.',
'Battley, P.F., Warnock, N., Tibbitts, T.L., Gill, R.E., Piersma, T., Hassell, C.J., Douglas, D.C., Mulcahy, D.M., Gartrell, B.D., Schuckard, R., Melville, D.S. &amp; Riegen, A.C. (2012). Contrasting extreme long-distance migration patterns in bar-tailed godwits <i>Limosa lapponica</i>. <i>Journal of Avian Biology</i> 43: 21–32.'
]
});
