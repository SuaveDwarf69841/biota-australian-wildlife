SPECIES.push({
id:'reef-corals',name:'Reef-building corals',sci:'Order Scleractinia',group:'Marine invertebrates',family:'Various (e.g. Acroporidae)',
iucn:'Many species threatened',epbc:'Great Barrier Reef: World Heritage Area',
tagline:'Tiny animals farming sunlight-powered algae in their cells, together building the largest living structure on Earth.',
summary:'Reef-building corals are colonial animals related to jellyfish. Each colony is made of thousands of small polyps that lay down a skeleton of calcium carbonate. Inside their cells live symbiotic dinoflagellate algae that photosynthesise and pass most of their sugars to the coral. This partnership lets corals thrive in clear, nutrient-poor tropical water and build reefs such as the Great Barrier Reef and Ningaloo. When water gets too warm, the partnership breaks down and corals bleach.',
stats:[['Polyp size','mm to cm'],['Skeleton','aragonite (CaCO3)'],['Energy from algae','often most of daily needs'],['Great Barrier Reef','~2300 km long']],
range:[],
points:[[146.2,-17.5,'Great Barrier Reef'],[151.5,-23.2,'Southern GBR'],[123.7,-14,'Scott Reef'],[113.7,-22.6,'Ningaloo'],[113.8,-28.7,'Houtman Abrolhos']],
sections:[
{h:'Farmers of light',figs:['polyp'],html:`
<p>A coral polyp is a small sac with a ring of tentacles around a mouth. Within the cells of its inner tissue layer live single-celled algae of the family Symbiodiniaceae, often called <span class="key">zooxanthellae</span>. The algae photosynthesise and pass much of the sugar they make to the coral. In return they receive shelter, carbon dioxide and nutrients from the coral\'s wastes. This <span class="key">mutualism</span> recycles nutrients tightly, which is why reefs can be so productive in clear, nutrient-poor seas.</p>
<p>Corals still feed at night, catching zooplankton with stinging tentacles, which supplies nitrogen and phosphorus.</p>`},
{h:'Building a reef',html:`
<p>Polyps secrete a skeleton of aragonite, a form of calcium carbonate, beneath them. Photosynthesis by the algae speeds up <span class="key">calcification</span>, so corals grow fastest in bright light. Over thousands of years, skeletons accumulate and are cemented by coralline algae to form reef frameworks that support a huge diversity of fish and invertebrates.</p>
<p>Many corals on the Great Barrier Reef reproduce by <span class="key">mass spawning</span>: on a few nights after the late-spring full moon, colonies release bundles of eggs and sperm at the same time. Synchronising spawning raises the chance of fertilisation and swamps egg predators.</p>`},
{h:'Bleaching',figs:['bleach'],html:`
<p>When sea temperatures stay above the usual summer maximum for weeks, the algae\'s photosynthetic machinery is damaged and produces harmful reactive oxygen. The coral expels the algae and turns white: <span class="key">coral bleaching</span>. Bleached corals can recover if temperatures fall quickly, but prolonged heat kills them.</p>
<p>Hughes et al. (2017) mapped bleaching on the Great Barrier Reef in 1998, 2002 and 2016. The pattern of bleaching matched sea temperatures each time. Local protection, such as good water quality or fishing restrictions, gave little resistance to extreme heat, and reefs that had bleached before were not less affected in 2016. Limiting ocean warming is therefore essential for reef survival.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Algal symbiosis',text:'Photosynthetic algae in coral cells supply most energy.'},
{type:'Structural',title:'Aragonite skeleton',text:'A calcium carbonate base that builds reefs.'},
{type:'Physiological',title:'Light-enhanced calcification',text:'Algal photosynthesis speeds skeleton growth.'},
{type:'Structural',title:'Stinging tentacles',text:'Capture zooplankton at night for nutrients.'},
{type:'Behavioural',title:'Mass spawning',text:'Synchronised release of gametes after the spring full moon.'},
{type:'Structural',title:'Colonial growth',text:'Thousands of linked polyps share resources.'}
],
diagrams:[
{id:'polyp',title:'The coral–algae partnership',cap:'Algae inside the coral\'s inner tissue photosynthesise and pass sugars to the polyp; the coral supplies CO2 and nutrients. The polyp sits in a cup of aragonite skeleton. Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Coral polyp and symbiotic algae">
<defs><marker id="crl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="lnf" d="M120,230 L120,170 L280,170 L280,230 Z"/><text x="200" y="250" class="s" text-anchor="middle">Aragonite skeleton</text>
<path class="ocf" d="M140,170 Q130,90 170,80 L230,80 Q270,90 260,170 Z"/>
${[0,1,2,3,4].map(i=>`<path class="oc" d="M${165+i*17},80 Q${150+i*25},40 ${140+i*30},30"/>`).join('')}
${Array.from({length:10},(_,i)=>`<circle cx="${160+(i%5)*20}" cy="${110+Math.floor(i/5)*25}" r="5" class="acf"/>`).join('')}
<path class="ln" d="M260,120 L360,90"/><text x="365" y="94" class="a">Algae in coral cells</text>
<path class="ac" d="M370,140 L470,140" marker-end="url(#crl)"/><text x="420" y="130" class="a" text-anchor="middle">Sugars</text>
<path class="ac" d="M470,170 L370,170" marker-end="url(#crl)"/><text x="420" y="195" class="s" text-anchor="middle">CO2, nutrients</text>
<text x="525" y="145" class="a" text-anchor="middle">Coral</text><text x="325" y="160" class="s" text-anchor="middle">Algae</text>
</svg>`},
{id:'bleach',title:'From healthy to bleached',cap:'Prolonged heat damages the algae; the coral expels them and turns white. If heat stress ends quickly algae can return; if not, the coral dies and is overgrown by turf algae. After Hughes et al. (2017). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Coral bleaching sequence">
<defs><marker id="crb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="60" width="150" height="60" rx="10" class="acf"/><text x="95" y="95" class="a" text-anchor="middle">Healthy</text>
<rect x="225" y="60" width="150" height="60" rx="10" class="lnf"/><text x="300" y="95" class="s" text-anchor="middle">Bleached</text>
<rect x="430" y="20" width="150" height="50" rx="10" class="acf"/><text x="505" y="50" class="a" text-anchor="middle">Recovers</text>
<rect x="430" y="110" width="150" height="50" rx="10" class="ocf"/><text x="505" y="140" class="o" text-anchor="middle">Dies</text>
<path class="ac" d="M172,90 L221,90" marker-end="url(#crb)"/><text x="196" y="80" class="o" text-anchor="middle">Heat</text>
<path class="ac" d="M377,80 L426,50" marker-end="url(#crb)"/><path class="ac" d="M377,100 L426,130" marker-end="url(#crb)"/>
<text x="300" y="195" class="s" text-anchor="middle">Short heat stress: recovery. Prolonged: mortality.</text>
</svg>`}
],
terms:[
['Zooxanthellae','Photosynthetic dinoflagellate algae (Symbiodiniaceae) living inside the cells of corals and some other animals.'],
['Mutualism','A relationship between two species in which both benefit.'],
['Calcification','The deposition of calcium carbonate to build a skeleton or shell.'],
['Mass spawning','Synchronised release of eggs and sperm by many individuals over a few nights.'],
['Coral bleaching','Loss of symbiotic algae from coral tissue, usually caused by heat stress, leaving the coral white.']
],
quiz:[
{q:'What do zooxanthellae give the coral?',o:['Skeleton','Sugars from photosynthesis','Venom','Oxygen only at night'],a:1,e:'Most of the coral\'s energy in bright light.'},
{q:'What mainly caused bleaching patterns in 1998, 2002 and 2016?',o:['Overfishing','Sea temperature','Water quality','Cyclones'],a:1,e:'Hughes et al. (2017).'},
{q:'Why do many corals spawn on the same nights?',o:['To avoid storms','To raise fertilisation and swamp predators','Because of tides only','To feed fish'],a:1,e:'Synchrony improves the odds of eggs meeting sperm.'},
{q:'What is the coral skeleton made of?',o:['Silica','Aragonite','Chitin','Keratin'],a:1,e:'A form of calcium carbonate.'}
],
refs:[
'Hughes, T.P., Kerry, J.T., Álvarez-Noriega, M. et al. (2017). Global warming and recurrent mass bleaching of corals. <i>Nature</i> 543: 373–377.',
'Harrison, P.L., Babcock, R.C., Bull, G.D., Oliver, J.K., Wallace, C.C. &amp; Willis, B.L. (1984). Mass spawning in tropical reef corals. <i>Science</i> 223: 1186–1189.',
'Hutchings, P., Kingsford, M. &amp; Hoegh-Guldberg, O. (eds) (2019). <i>The Great Barrier Reef: Biology, Environment and Management</i>, 2nd edn. CSIRO Publishing, Melbourne.'
]
});
