SPECIES.push({
id:'shearwater',name:'Short-tailed shearwater (muttonbird)',sci:'Ardenna tenuirostris',group:'Birds',family:'Procellariidae',
iucn:'Least Concern',epbc:'Listed migratory and marine',
tagline:'A seabird that nests in burrows on southern Australian islands and flies a loop around the Pacific every year.',
summary:'Short-tailed shearwaters breed in huge colonies on islands and headlands of south-eastern Australia, especially Tasmania and Bass Strait, where they nest in burrows. After breeding they migrate to the North Pacific, as far as Japan and the Bering Sea, and return each spring with remarkable punctuality. They are among Australia\'s most abundant seabirds and have been harvested as "muttonbirds" by Tasmanian Aboriginal people for thousands of years.',
stats:[['Length','~40–45 cm'],['Mass','~0.5–0.8 kg'],['Clutch','one egg'],['Return','late September']],
range:[[[136.5,-35.8],[138.5,-35.9],[140.5,-38.2],[144,-38.6],[146.5,-39.2],[148.6,-37.8],[150.2,-36.8],[151,-33.8],[152.6,-32],[152.8,-31.6],[151.3,-33.4],[150,-36],[148.2,-37.6],[146,-38.8],[143.5,-38.4],[140.7,-37.9],[138.8,-35.6],[136.8,-35.3]],[[144.6,-40.7],[148.3,-40.8],[148.3,-43.3],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'An ocean-wide loop',figs:['route'],html:`
<p>Carey, Phillips, Silk and Shaffer (2014) attached small light-level <span class="key">geolocators</span> to shearwaters breeding on Great Dog Island, Tasmania. After breeding, birds first flew south of the Antarctic Polar Front to a previously unknown stopover area for several weeks, then travelled rapidly north through the western Pacific to waters off Japan. Many spent the northern summer there or further north in the Bering Sea, then returned south through the central Pacific, completing a loop.</p>
<p>This <span class="key">trans-equatorial migration</span> lets the birds exploit the productive summer seas of both hemispheres. They time their movements to follow seasonal blooms of krill, fish and squid.</p>`},
{h:'Built for the open ocean',html:`
<p>Shearwaters are <span class="key">tubenoses</span> (order Procellariiformes). Their nostrils sit in tubes on the bill, connected to a well-developed sense of smell that helps them find food over featureless ocean by detecting compounds such as dimethyl sulphide released when plankton are grazed. Long, narrow wings allow <span class="key">dynamic soaring</span>, gaining energy from the change in wind speed close to the waves, so they can travel huge distances cheaply. Salt glands remove excess salt from food and seawater.</p>
<p>They also dive, using their wings to "fly" underwater to depths of tens of metres to catch krill and small fish.</p>`},
{h:'Burrows, one egg and stomach oil',figs:['oil'],html:`
<p>Pairs return to the same burrow year after year. Each female lays a single egg, and most eggs in a colony are laid within a few days of each other in late November, an exceptionally synchronised timetable. Parents take turns incubating and making long foraging trips, sometimes to Antarctic waters.</p>
<p>Shearwaters convert much of their catch into energy-dense <span class="key">stomach oil</span> in the proventriculus. Feeding chicks on concentrated oil allows parents to carry more energy over long distances. Chicks become very fat, heavier than their parents, before being left in the burrow; they then fledge alone and migrate without the adults. Stomach oil can also be spat at intruders in defence.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Trans-equatorial loop migration',text:'Exploits summer productivity in both hemispheres.'},
{type:'Structural',title:'Tubular nostrils',text:'Linked to a keen sense of smell for finding food at sea.'},
{type:'Structural',title:'Long, narrow wings',text:'Allow dynamic soaring over waves.'},
{type:'Physiological',title:'Stomach oil',text:'Energy-dense food for chicks and a defensive spray.'},
{type:'Behavioural',title:'Synchronised breeding',text:'Eggs laid within days of each other each year.'},
{type:'Physiological',title:'Salt glands',text:'Excrete excess salt.'}
],
diagrams:[
{id:'route',title:'Migration loop (schematic)',cap:'From Tasmania, birds go south to Antarctic waters, then north through the western Pacific to Japan and the Bering Sea, and return south through the central Pacific. After Carey et al. (2014). Schematic, not a map.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Shearwater migration loop">
<defs><marker id="swa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<line class="dim" x1="20" y1="140" x2="580" y2="140"/><text x="574" y="132" class="s" text-anchor="end">Equator</text>
<circle cx="140" cy="220" r="8" class="ocf"/><text x="40" y="224" class="o">Tasmania</text>
<path class="ac" fill="none" d="M146,226 C180,270 240,268 250,250" marker-end="url(#swa)"/>
<path class="ac" fill="none" d="M250,246 C200,200 150,120 200,50" marker-end="url(#swa)"/>
<path class="ac" fill="none" d="M206,46 C280,20 360,20 400,40" marker-end="url(#swa)"/>
<path class="ac" fill="none" d="M404,46 C460,120 380,200 160,218" marker-end="url(#swa)"/>
<text x="258" y="262" class="s">Antarctic stopover</text><text x="100" y="40" class="a">Japan</text><text x="410" y="34" class="a">Bering Sea</text>
<text x="430" y="170" class="s">central Pacific return</text>
</svg>`},
{id:'oil',title:'Stomach oil: concentrated energy',cap:'Prey is partly digested into a lipid-rich oil in the proventriculus. By mass, oil carries far more energy than fresh prey, so parents deliver more energy per trip. Illustrative comparison.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Stomach oil energy density">
<line class="ln" x1="80" y1="180" x2="560" y2="180"/>
<rect x="150" y="130" width="100" height="50" rx="8" class="blf"/><text x="200" y="204" class="b" text-anchor="middle">Fresh prey</text>
<rect x="360" y="40" width="100" height="140" rx="8" class="ocf"/><text x="410" y="204" class="o" text-anchor="middle">Stomach oil</text>
<text x="320" y="24" class="h" text-anchor="middle">Energy per gram (illustrative)</text>
</svg>`}
],
terms:[
['Geolocators','Small devices that record light levels over time, from which an animal\'s approximate position can be calculated.'],
['Trans-equatorial migration','Migration that crosses the equator between breeding and non-breeding areas.'],
['Tubenoses','Seabirds of the order Procellariiformes, with tubular nostrils on the bill.'],
['Dynamic soaring','Flight that extracts energy from differences in wind speed at different heights, such as close to waves.'],
['Stomach oil','An energy-rich oil made from partly digested prey in the stomach of tubenose seabirds.']
],
quiz:[
{q:'Where do short-tailed shearwaters spend the northern summer?',o:['Antarctica','Off Japan and in the Bering Sea','Indian Ocean','Mediterranean'],a:1,e:'Carey et al. (2014).'},
{q:'What is stomach oil used for?',o:['Waterproofing only','Energy-dense chick food and defence','Buoyancy','Navigation'],a:1,e:'It concentrates energy for long foraging trips.'},
{q:'How do tubenoses find food over open ocean?',o:['Echolocation','A keen sense of smell','Electroreception','Following ships only'],a:1,e:'They detect odours such as dimethyl sulphide.'},
{q:'How many eggs does a shearwater lay each year?',o:['One','Two','Four','Six'],a:0,e:'A single egg in a burrow.'}
],
refs:[
'Carey, M.J., Phillips, R.A., Silk, J.R.D. &amp; Shaffer, S.A. (2014). Trans-equatorial migration of Short-tailed Shearwaters revealed by geolocators. <i>Emu</i> 114: 352–359.',
'Marchant, S. &amp; Higgins, P.J. (eds) (1990). <i>Handbook of Australian, New Zealand and Antarctic Birds</i>, Vol. 1: Ratites to Ducks. Oxford University Press.'
]
});
