SPECIES.push({
id:'peacock-spider',name:'Peacock spiders',sci:'Maratus spp. (e.g. Maratus volans)',group:'Spiders',family:'Salticidae',
iucn:'Not assessed',epbc:'Not listed',
tagline:'Millimetre-sized jumping spiders with camera-like eyes, structural colour and a dance to match.',
summary:'Peacock spiders are tiny jumping spiders, mostly 3–6 mm long, found mainly in southern Australia. Males court females with a fan-like abdominal flap covered in brilliantly coloured scales, waving their legs and vibrating the ground. They show how vision, colour physics and sexual selection fit together in a very small body.',
stats:[['Body length','~3–6 mm'],['Described species','100+'],['Main eyes','2 large, telephoto-like'],['Courtship signals','visual + vibratory']],
range:[[[113.5,-25],[122,-29],[130,-30.5],[140,-28],[150,-26],[153.6,-26],[153.4,-29],[150,-37.5],[141,-38.7],[134,-33],[124,-33.8],[115,-35.5]],[[143.5,-39.5],[149,-39.5],[149,-44],[143.5,-44]]],
sections:[
{h:'Eyes built for detail',figs:['eye'],html:`
<p>Like all jumping spiders (Salticidae), peacock spiders have eight eyes, arranged to give almost 360° coverage. The two large forward-facing <span class="key">principal eyes</span> (anterior median eyes) are specialised for detailed vision. Each has a long eye tube: a corneal lens at the front and, deep inside, a small second lens and a layered retina. This gives a <b>telephoto</b> arrangement with high magnification and high <span class="key">spatial acuity</span> for an animal of its size, so a female can see the detail of a male\'s fan pattern.</p>
<p>The principal-eye retinas are narrow and boomerang-shaped, so the field of high-acuity view is small. Muscles attached to the eye tubes move the retinas behind the stationary lenses, scanning an object. The <b>secondary eyes</b> (anterior lateral, posterior median and posterior lateral) detect motion across a wide field and trigger the spider to turn and point its principal eyes at whatever moved.</p>
<p>The layered retina also helps judge distance: Nagata et al. (2012) showed that jumping spiders use <span class="key">image defocus</span> between retinal layers to estimate how far to jump. Peacock spiders also see colour, including red in at least some species, matching the reds and oranges in male fans.</p>`},
{h:'How the colours are made',figs:['scales'],html:`
<p>Male colours come from modified hairs called <span class="key">scales</span>. Two kinds of colour mechanism combine:</p>
<ul><li><b>Pigment colours</b> (reds, oranges, yellows, creams) come from pigments that absorb some wavelengths of light.</li>
<li><b>Structural colours</b> (blues, violets, iridescence) come from nanostructures that interfere with light. In <i>Maratus robinsoni</i> and <i>M. chrysomelas</i>, each scale is shaped like a tiny airfoil with a fine ridged surface that acts as a <span class="key">diffraction grating</span> on a curved surface, splitting white light into a rainbow that changes with angle (Hsiung et al. 2017).</li></ul>
<p>Many species also have patches of <b>"super black"</b>, reflecting less than about 0.5% of light. McCoy et al. (2019) found that these scales are covered with dense microscopic bumps (microlens arrays) that bend light into the scale where it is absorbed by pigment. Super black next to bright colour makes the colours look even brighter and more saturated to the viewer, much as a black background does in a painting.</p>`},
{h:'Courtship display',html:`
<p>When a male finds a female, he raises his third pair of legs (often with contrasting tufts of black and white hairs) and lifts and spreads the <span class="key">opisthosomal fan</span>, a flap of the abdomen edged with flaps that unfold sideways. He then dances: side-to-side shuffles, fan waving and leg waving. At the same time he produces <span class="key">substrate-borne vibrations</span> (rumbles and grinds) by moving his abdomen, which the female detects through her legs. In <i>M. volans</i>, both visual and vibratory components influence the female\'s response (Girard et al. 2011).</p>
<p>Courtship is risky, because females may attack or eat unwanted males. Females are generally drab brown, a common pattern when females choose among males and male ornaments are favoured by <span class="key">sexual selection</span>.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Hunting and silk',html:`
<p>Jumping spiders do not build capture webs. They stalk prey visually and leap onto it, attached by a silk safety line (dragline). They can jump many times their body length by rapidly raising blood (haemolymph) pressure in the legs, extending them hydraulically, because spiders lack extensor muscles at some leg joints. Peacock spiders live in leaf litter, low vegetation and heath, mostly in temperate southern Australia.</p>`},
{h:'Discovery and conservation',html:`
<p>More than 100 species of <i>Maratus</i> have been described, many in the last 15 years, partly through work by Jürgen Otto and David Hill, whose videos made peacock spiders famous. Most species have small ranges, some in single patches of heath, so habitat clearing and fire can threaten them, although few have been formally assessed.</p>`}
],
adaptations:[
{type:'Structural',title:'Telephoto principal eyes',text:'Long eye tubes with two lenses give high acuity in a tiny head.'},
{type:'Structural',title:'Layered retina',text:'Image defocus between layers is used to judge jumping distance.'},
{type:'Structural',title:'Diffraction-grating scales',text:'Ridged, curved scales produce iridescent rainbow colours.'},
{type:'Structural',title:'Super black microlenses',text:'Bumpy scales trap light, making adjacent colours look brighter.'},
{type:'Behavioural',title:'Multimodal courtship dance',text:'Fan display, leg waving and substrate vibrations combined.'},
{type:'Physiological',title:'Hydraulic leg extension',text:'Haemolymph pressure extends legs for jumping.'},
{type:'Behavioural',title:'Dragline safety line',text:'Silk tether during jumps prevents falls.'}
],
diagrams:[
{id:'eye',title:'A jumping spider\'s principal eye',cap:'Schematic side view. A large corneal lens and a small second lens deep in the eye tube create a telephoto system. The layered retina is moved by muscles to scan. Secondary eyes detect motion and direct the principal eyes.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Jumping spider principal eye diagram">
<path class="lnf" d="M70,130 C70,70 110,50 150,60 L470,105 L470,155 L150,200 C110,210 70,190 70,130Z"/>
<path class="acf" d="M70,130 C70,75 100,60 120,62 C110,90 110,170 120,198 C100,200 70,185 70,130Z"/><text x="40" y="40" class="a">Corneal lens</text>
<ellipse class="acf" cx="400" cy="130" rx="10" ry="18"/><text x="360" y="80" class="a">Second lens</text>
${[0,1,2,3].map(i=>`<path d="M${440+i*8},108 L${440+i*8},152" stroke="${['#ff6b7a','#ffa24a','#3ef0c8','#7fb8ff'][i]}" stroke-width="5"/>`).join('')}
<text x="490" y="120" class="h">Layered</text><text x="490" y="138" class="h">retina</text>
<path class="dim" d="M80,100 L400,125 L450,130 M80,160 L400,135 L450,130"/>
<path class="oc" d="M300,200 L330,170" stroke-width="2"/><path class="oc" d="M320,215 L345,175" stroke-width="2"/><text x="250" y="240" class="o">Muscles move the eye tube to scan</text>
</svg>`},
{id:'scales',title:'Three kinds of colour on a male\'s fan',cap:'Pigment scales absorb some wavelengths; ridged structural scales diffract light into iridescent colours; super-black scales use microlens bumps to trap light. Based on Hsiung et al. (2017) and McCoy et al. (2019). Schematic, not to scale.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Peacock spider scale types">
<g transform="translate(20,40)"><text x="0" y="0" class="h">Pigment</text><ellipse cx="80" cy="80" rx="70" ry="22" fill="rgba(255,162,74,.5)" stroke="var(--oc)"/>
<path d="M30,14 L60,70" stroke="#fff"/><path d="M110,70 L140,14" stroke="var(--oc)" stroke-width="2"/><text x="0" y="150" class="s">Absorbs some colours,</text><text x="0" y="168" class="s">reflects red/orange</text></g>
<g transform="translate(220,40)"><text x="0" y="0" class="h">Structural (grating)</text><path d="M10,90 C60,50 120,50 170,90" fill="rgba(127,184,255,.15)" stroke="var(--ac2)"/>
${Array.from({length:14},(_,i)=>`<line x1="${22+i*11}" y1="${78-Math.sin(i/13*Math.PI)*25}" x2="${22+i*11}" y2="${70-Math.sin(i/13*Math.PI)*25}" stroke="var(--ac2)"/>`).join('')}
${['#ff6b7a','#ffa24a','#f5e663','#3ef0c8','#7fb8ff','#b38cff'].map((c,i)=>`<line x1="90" y1="45" x2="${30+i*24}" y2="14" stroke="${c}" stroke-width="2"/>`).join('')}
<text x="0" y="150" class="s">Ridges diffract light:</text><text x="0" y="168" class="s">rainbow changes with angle</text></g>
<g transform="translate(430,40)"><text x="0" y="0" class="h">Super black</text><rect x="10" y="70" width="140" height="30" fill="#050505" stroke="#555"/>
${Array.from({length:9},(_,i)=>`<circle cx="${18+i*16}" cy="70" r="8" fill="#0a0a0a" stroke="#444"/>`).join('')}
<path d="M40,14 L50,85" stroke="#fff"/><path d="M90,14 L82,85" stroke="#fff"/><text x="0" y="150" class="s">Microlenses trap light;</text><text x="0" y="168" class="s">reflects &lt;0.5%</text></g>
</svg>`}
],
terms:[
['Principal eyes','The large anterior median eyes of jumping spiders, specialised for high-acuity vision.'],
['Spatial acuity','The ability to resolve fine detail, often measured as the smallest angle between two points that can be told apart.'],
['Structural colour','Colour produced by the interaction of light with nanoscale structures, rather than pigments.'],
['Diffraction grating','A surface with regularly spaced ridges that splits light into its component wavelengths.'],
['Super black','A surface reflecting less than about 0.5% of incident light.'],
['Opisthosomal fan','The colourful, extendable abdominal flap displayed by male peacock spiders.'],
['Substrate-borne vibration','A signal transmitted through the ground or plant surface rather than through air.'],
['Sexual selection','Selection arising from competition for mates or from mate choice, often producing ornaments in one sex.']
],
quiz:[
{q:'What produces the iridescent rainbow colours of some peacock spiders?',o:['Red pigment','Ridged scales acting as diffraction gratings','Bioluminescence','Fluorescent proteins'],a:1,e:'Hsiung et al. (2017) showed curved, ridged scales diffract light.'},
{q:'What is the function of super-black patches next to bright colours?',o:['Camouflage','They make adjacent colours appear brighter','Heat absorption only','Attracting prey'],a:1,e:'Very low reflectance enhances the apparent brightness of neighbouring colour.'},
{q:'How do jumping spiders judge the distance of a jump?',o:['Echolocation','Image defocus between layers of the principal-eye retina','Smell','Antennae'],a:1,e:'Nagata et al. (2012).'},
{q:'Which signal channels does a courting Maratus volans male use?',o:['Visual only','Visual and substrate-borne vibration','Sound in air only','Chemical only'],a:1,e:'Courtship is multimodal.'}
],
refs:[
'Hsiung, B.-K. et al. (2017). Rainbow peacock spiders inspire miniature super-iridescent optics. <i>Nature Communications</i> 8: 2278.',
'McCoy, D.E., McCoy, V.E., Mandsberg, N.K. et al. (2019). Structurally assisted super black in colourful peacock spiders. <i>Proceedings of the Royal Society B</i> 286: 20190589.',
'Girard, M.B., Kasumovic, M.M. &amp; Elias, D.O. (2011). Multi-modal courtship in the peacock spider, <i>Maratus volans</i>. <i>PLoS ONE</i> 6: e25390.',
'Nagata, T. et al. (2012). Depth perception from image defocus in a jumping spider. <i>Science</i> 335: 469–471.',
'Land, M.F. &amp; Nilsson, D.-E. (2012). <i>Animal Eyes</i>, 2nd edn. Oxford University Press.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Maratus">Atlas of Living Australia</a>.'
]
});
