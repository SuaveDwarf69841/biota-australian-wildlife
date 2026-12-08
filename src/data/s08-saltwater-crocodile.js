SPECIES.push({
id:'saltwater-crocodile',name:'Saltwater crocodile',sci:'Crocodylus porosus',group:'Reptiles',family:'Crocodylidae',
iucn:'Least Concern',epbc:'Listed as migratory and marine',
tagline:'Salt glands on the tongue, a heart that can shunt, and sex set by nest temperature.',
summary:'The largest living reptile, found in tidal rivers, estuaries, swamps and coastal seas across northern Australia. It moves between fresh and salt water, can stay submerged for long periods, and has a sensory system tuned to detect tiny ripples.',
stats:[['Adult male length','commonly 4–5 m, occasionally >6 m'],['Adult female length','~2.5–3.5 m'],['Clutch','~40–60 eggs'],['Incubation','~80–90 days']],
range:[[[121.5,-18.5],[123,-16.5],[125,-14],[129,-14.5],[130,-11],[137,-11],[136,-15],[140,-17.5],[141.5,-12],[142.5,-10],[145,-15],[146.5,-19],[149,-21],[151.5,-24],[149.5,-24.8],[145,-20.5],[141,-19.5],[137,-18],[133,-16.2],[129,-16.5],[125,-17.5],[122.5,-19.5]]],
sections:[
{h:'Living in salt water: osmoregulation',figs:['salt'],html:`
<p>Seawater is about three times more concentrated than reptile body fluids, and reptile kidneys cannot make urine more concentrated than plasma. Saltwater crocodiles solve this with <span class="key">lingual salt glands</span>: about 40 compound tubular glands in the tongue that secrete a fluid much saltier than plasma, rich in sodium and chloride (Taplin &amp; Grigg 1981). Glandular secretion is energetically costly because it relies on active transport by Na<sup>+</sup>/K<sup>+</sup>-ATPase.</p>
<p>Other ways crocodiles limit salt and water loss include: keeping the mouth closed underwater with a <span class="key">palatal valve</span> (gular fold) sealing the throat, avoiding drinking seawater (they drink fresh water when available, including rain lying on the surface), low skin permeability, and excreting nitrogen as ammonium bicarbonate and uric acid, which saves water. Juveniles living in hypersaline waters can lose condition, so they often favour freshwater areas upstream.</p>`},
{h:'The crocodile heart and diving',figs:['heart'],html:`
<p>Crocodilians have a four-chambered heart with complete separation of the ventricles, but two aortas leave the heart. The <b>right aorta</b> leaves the left ventricle (as in mammals and birds); the <b>left aorta</b> leaves the right ventricle alongside the pulmonary artery. The two aortas are connected by a small opening, the <span class="key">foramen of Panizza</span>, near their base, and by an anastomosis behind the heart.</p>
<p>At rest in air, pressure in the left ventricle is higher, so blood flows from the right aorta into the left aorta through the foramen, and both aortas carry oxygenated blood. During a dive, a toothed, actively controlled <span class="key">cog-tooth valve</span> in the pulmonary outflow tract closes partly. Resistance to the lungs rises, right-ventricle pressure increases, and deoxygenated blood is diverted into the left aorta (a <span class="key">right-to-left shunt</span>) and on to the gut, bypassing the lungs.</p>
<p>The functions of this shunt are debated. Suggested roles include saving cardiac energy during diving, and sending CO<sub>2</sub>-rich blood to the stomach to support acid secretion after a large meal (Farmer et al. 2008).</p>
<p>Most dives are short (a few to 15 minutes), but resting crocodiles can stay submerged for an hour or more, using oxygen stores in the lungs and blood and lowering heart rate (bradycardia). Long, strenuous struggles cause severe lactic acidosis, from which recovery is slow.</p>`},
{h:'Senses',html:`
<p>The jaws are covered with <span class="key">integumentary sensory organs (ISOs)</span>, also called dome pressure receptors. In saltwater crocodiles and other crocodylids these are also scattered over the body scales. ISOs are extremely sensitive to pressure and vibration and can detect the ripples of an object touching the water surface, even in darkness (Soares 2002). Eyes, ears and nostrils are positioned high on the head so the animal can see, hear and breathe with almost all its body submerged. A transparent third eyelid (nictitating membrane) protects the eye underwater.</p>`},
{h:'Thermoregulation',html:`
<p>As ectotherms, crocodiles regulate body temperature by shuttling between sun and shade, land and water. Basking warms them in the morning; gaping exposes the moist mouth lining for evaporative cooling. Large crocodiles have high <span class="key">thermal inertia</span>: their body temperature changes slowly, which keeps it relatively stable. Because they are ectotherms with low metabolic rates, crocodiles can go months without feeding.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Hunting and movement',html:`
<p>Saltwater crocodiles are ambush predators of fish, crustaceans, birds and mammals. They lunge from the water, grip with conical teeth and very high bite forces, then drown or dismember large prey using the "death roll". Satellite tracking has shown that saltwater crocodiles travel long distances along coasts by riding tidal and surface currents, waiting out unfavourable currents (Campbell et al. 2010). This helps explain their spread across islands of the Indo-Pacific.</p>`},
{h:'Reproduction and sex determination',figs:['tsd'],html:`
<p>Nesting occurs in the wet season. The female builds a mound of vegetation and mud, lays about 40–60 hard-shelled eggs, and guards the nest. Heat from rotting vegetation and the sun incubates the eggs for about 80–90 days. When the young call from within the eggs, the female opens the nest and carries hatchlings to the water in her mouth.</p>
<p>Sex is determined by incubation temperature during a critical period in the middle third of development (<span class="key">temperature-dependent sex determination, TSD</span>). The pattern in <i>C. porosus</i> is female-male-female: cooler and hotter temperatures produce females, while temperatures around about 31–33 °C produce mostly males (Webb et al. 1987; Lang &amp; Andrews 1994). Nest site and position of eggs in the mound thus affect sex ratios.</p>
<p>Egg mortality from flooding is high, and most hatchlings are eaten by fish, birds and other crocodiles.</p>`},
{h:'Conservation',html:`
<p>Hunting for hides nearly wiped out Australian saltwater crocodiles by the 1960s. After legal protection (WA 1970, NT 1971, Qld 1974), populations recovered strongly, an example of conservation success. Management now combines protection, sustainable harvesting of eggs for farms, and removal of problem crocodiles near towns.</p>`}
],
adaptations:[
{type:'Structural',title:'Lingual salt glands',text:'Tongue glands secrete concentrated NaCl, allowing life in salt water.'},
{type:'Structural',title:'Palatal valve',text:'A fold at the back of the mouth seals the throat, so the mouth can open underwater without flooding the airway.'},
{type:'Structural',title:'Dual aortas and cog-tooth valve',text:'Allow a controllable right-to-left shunt that bypasses the lungs.'},
{type:'Structural',title:'Integumentary sensory organs',text:'Dome receptors detect tiny pressure waves and vibrations on the water.'},
{type:'Physiological',title:'Diving bradycardia',text:'Heart rate falls during submersion to conserve oxygen.'},
{type:'Physiological',title:'Temperature-dependent sex determination',text:'Incubation temperature sets offspring sex.'},
{type:'Behavioural',title:'Shuttling and gaping',text:'Behavioural thermoregulation between sun, shade and water.'},
{type:'Behavioural',title:'Current riding',text:'Using tidal currents for low-cost long-distance travel.'}
],
diagrams:[
{id:'salt',title:'Salt balance in an estuarine crocodile',cap:'Salt enters mainly with food and incidental swallowing. The lingual glands excrete concentrated NaCl; the palatal valve and closed mouth limit seawater intake; kidneys conserve water but cannot make hyperosmotic urine.',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Crocodile salt balance diagram"><defs><marker id="ca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--oc)"/></marker><marker id="cb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<path class="lnf" d="M30,150 C60,110 160,105 260,115 L540,125 C560,128 560,140 540,142 L300,150 C200,170 80,190 30,150Z"/>
<path class="lnf" d="M60,160 C140,180 260,175 540,150 L540,160 C300,190 150,200 60,175Z"/>
<path class="acf" d="M300,150 C360,148 430,148 500,150 C430,160 360,162 300,158Z"/>
${[330,360,390,420,450].map(x=>`<circle cx="${x}" cy="154" r="3.2" fill="var(--oc)"/>`).join('')}
<text x="320" y="200" class="o">Lingual salt glands</text><text x="320" y="216" class="s">secrete concentrated NaCl</text>
<path class="oc" d="M390,145 L390,95" marker-end="url(#ca)"/><text x="400" y="90" class="o">Na⁺ Cl⁻ out</text>
<path class="ln" d="M265,118 L265,160" stroke-width="3"/><text x="200" y="98" class="s">Palatal valve seals throat</text>
<path class="ac" d="M70,62 L130,124" marker-end="url(#cb)"/><text x="40" y="50" class="a">Salt in food</text>
<rect x="0" y="230" width="600" height="50" fill="rgba(127,184,255,.12)"/><text x="20" y="258" class="b">Estuary or sea: ~1000 mOsm/kg</text><text x="330" y="258" class="s">Plasma: ~300 mOsm/kg</text>
</svg>`},
{id:'heart',title:'Crocodile heart: two aortas and a shunt',cap:'Schematic. The left aorta arises from the right ventricle. When the cog-tooth valve narrows the pulmonary outflow during a dive, deoxygenated blood is diverted into the left aorta (right-to-left shunt). The foramen of Panizza connects the two aortas at their base.',
svg:`<svg viewBox="0 0 600 340" role="img" aria-label="Crocodile heart diagram"><defs><marker id="cc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac2)"/></marker></defs>
<path class="blf" d="M150,170 C120,220 160,300 240,310 L280,310 L280,170 C240,150 180,150 150,170Z"/><text x="160" y="250" class="b">Right ventricle</text><text x="160" y="266" class="s">(deoxygenated)</text>
<path class="ocf" d="M290,170 L290,310 L330,310 C410,300 450,220 420,170 C390,150 330,150 290,170Z"/><text x="320" y="250" class="o">Left ventricle</text><text x="320" y="266" class="s">(oxygenated)</text>
<path class="bl" d="M200,160 C190,110 160,70 110,50" stroke-width="10" opacity=".7"/><text x="30" y="40" class="b">Pulmonary artery → lungs</text>
<rect x="183" y="120" width="26" height="10" fill="var(--ac)" transform="rotate(-30 196 125)"/><text x="30" y="135" class="a">Cog-tooth valve</text>
<path class="bl" d="M255,160 C255,100 300,70 360,40" stroke-width="10" opacity=".7"/><text x="370" y="38" class="b">Left aorta</text><text x="370" y="54" class="s">(from right ventricle → gut)</text>
<path class="oc" d="M330,160 C330,110 380,90 470,90" stroke-width="10" opacity=".7"/><text x="480" y="94" class="o">Right aorta</text><text x="480" y="110" class="s">(→ head, body)</text>
<circle cx="292" cy="140" r="9" fill="none" stroke="#fff" stroke-width="1.6"/><line class="dim" x1="302" y1="142" x2="470" y2="152"/><text x="476" y="152" class="h">Foramen of</text><text x="476" y="170" class="h">Panizza</text>
<path class="bl" d="M215,222 C232,200 244,186 253,170" marker-end="url(#cc)" stroke-dasharray="5 4"/><text x="20" y="300" class="b">Diving: R→L shunt</text><text x="20" y="318" class="s">into left aorta</text>
</svg>`},
{id:'tsd',title:'Temperature-dependent sex determination',cap:'Schematic of the female-male-female pattern in <i>Crocodylus porosus</i>: proportion male peaks at intermediate constant incubation temperatures (about 31–33 °C) and falls at cooler and hotter temperatures. Based on Webb et al. (1987) and Lang &amp; Andrews (1994).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Sex ratio against incubation temperature"><g class="grd">${[50,100,150,200].map(y=>`<line x1="60" x2="560" y1="${y}" y2="${y}"/>`).join('')}</g>
<line class="ln" x1="60" y1="240" x2="560" y2="240"/><line class="ln" x1="60" y1="240" x2="60" y2="40"/>
${[28,29,30,31,32,33,34,35].map((t,i)=>`<text x="${80+i*65}" y="258" text-anchor="middle" class="s">${t}</text>`).join('')}
<text x="310" y="276" text-anchor="middle" class="s">Constant incubation temperature (°C)</text>
<text x="52" y="44" text-anchor="end" class="s">100%</text><text x="52" y="244" text-anchor="end" class="s">0%</text>
<text x="18" y="140" transform="rotate(-90 18 140)" text-anchor="middle" class="s">Proportion male</text>
<path class="ac" stroke-width="3" d="M80,238 C180,236 230,200 260,140 C290,60 320,52 345,52 C375,52 395,70 410,140 C430,220 470,236 535,238"/>
<text x="90" y="220" class="o">Females</text><text x="320" y="40" class="a">Mostly males</text><text x="480" y="220" class="o">Females</text>
</svg>`}
],
terms:[
['Lingual salt gland','A salt-secreting gland in the tongue of crocodylids that excretes hyperosmotic NaCl.'],
['Palatal valve','A fold of tissue at the back of the crocodilian mouth that seals the airway and gut from the oral cavity.'],
['Foramen of Panizza','An opening connecting the left and right aortas at the base of the crocodilian heart.'],
['Cog-tooth valve','A toothed, actively controlled valve in the crocodilian pulmonary outflow tract that regulates pulmonary resistance.'],
['Right-to-left shunt','Diversion of deoxygenated blood from the right side of the heart into the systemic circulation, bypassing the lungs.'],
['Integumentary sensory organ (ISO)','A dome-shaped mechanoreceptor in crocodilian skin, sensitive to pressure waves.'],
['Temperature-dependent sex determination (TSD)','Sex is set by incubation temperature during a critical developmental window.'],
['Thermal inertia','Resistance to temperature change, which increases with body mass.']
],
quiz:[
{q:'How do saltwater crocodiles excrete excess salt?',o:['Through the kidneys as concentrated urine','Through lingual salt glands in the tongue','Through gills','Through nasal glands like seabirds'],a:1,e:'Reptile kidneys cannot make hyperosmotic urine; the tongue glands do this job.'},
{q:'During a dive, the crocodile\'s right-to-left shunt sends deoxygenated blood into the:',o:['Right aorta','Left aorta','Pulmonary vein','Coronary sinus'],a:1,e:'Increased pulmonary resistance raises right-ventricle pressure, diverting blood into the left aorta.'},
{q:'What structure lets a crocodile open its mouth underwater without flooding its airway?',o:['Foramen of Panizza','Palatal valve','Nictitating membrane','Salt gland'],a:1,e:'The palatal valve seals the throat.'},
{q:'In C. porosus, which incubation temperatures produce mostly males?',o:['Below 28 °C','Around 31–33 °C','Above 35 °C','Sex is genetic'],a:1,e:'A female-male-female pattern: intermediate temperatures produce males.'},
{q:'What do integumentary sensory organs detect?',o:['Light','Smells','Pressure waves and vibrations','Salt concentration only'],a:2,e:'They are highly sensitive mechanoreceptors.'}
],
refs:[
'Grigg, G. &amp; Kirshner, D. (2015). <i>Biology and Evolution of Crocodylians</i>. CSIRO Publishing.',
'Taplin, L.E. &amp; Grigg, G.C. (1981). Salt glands in the tongue of the estuarine crocodile <i>Crocodylus porosus</i>. <i>Science</i> 212: 1045–1047.',
'Farmer, C.G., Uriona, T.J., Olsen, D.B., Steenblik, M. &amp; Sanders, K. (2008). The right-to-left shunt of crocodilians serves digestion. <i>Physiological and Biochemical Zoology</i> 81: 125–137.',
'Soares, D. (2002). An ancient sensory organ in crocodilians. <i>Nature</i> 417: 241–242.',
'Campbell, H.A. et al. (2010). Estuarine crocodiles ride surface currents to facilitate long-distance travel. <i>Journal of Animal Ecology</i> 79: 955–964.',
'Webb, G.J.W., Manolis, S.C. &amp; Whitehead, P.J. (eds) (1987). <i>Wildlife Management: Crocodiles and Alligators</i>. Surrey Beatty &amp; Sons.',
'Lang, J.W. &amp; Andrews, H.V. (1994). Temperature-dependent sex determination in crocodilians. <i>Journal of Experimental Zoology</i> 270: 28–44.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Crocodylus%20porosus">Atlas of Living Australia</a>.'
]
});
