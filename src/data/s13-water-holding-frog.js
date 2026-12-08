SPECIES.push({
id:'water-holding-frog',name:'Water-holding frog',sci:'Ranoidea platycephala (formerly Cyclorana platycephala)',group:'Amphibians',family:'Pelodryadidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A desert frog that waits out drought underground for months or years in a cocoon of its own skin.',
summary:'A flattened, burrowing frog of inland Australia\'s claypans and seasonal pools. It survives in places where rain may not fall for a year or more by burrowing, sealing itself inside a waterproof cocoon, storing water and shutting its metabolism down almost completely.',
stats:[['Snout–vent length','~4–7 cm'],['Water stored','up to ~half body mass'],['Aestivation','months to years'],['Tadpole stage','as short as ~4–6 weeks']],
range:[[[114,-22],[120,-19],[128,-17.5],[137,-16.5],[142,-18],[145.5,-22],[147,-28],[145,-32],[140,-33],[134,-30],[126,-29],[118,-28]]],
sections:[
{h:'The problem: water loss through amphibian skin',html:`
<p>Amphibian skin is highly permeable to water. That is useful for absorbing water and for cutaneous gas exchange, but it means a typical frog in dry air loses water almost as fast as a free water surface of the same area. Inland Australia's long, unpredictable droughts should make it impossible for frogs. The water-holding frog solves the problem by avoiding the dry period altogether, underground.</p>`},
{h:'Burrowing and the cocoon',figs:['cocoon'],html:`
<p>As surface pools dry, the frog digs backwards into soft mud using its hind feet, which have a hard metatarsal tubercle (a "spade"), and settles in a chamber up to tens of centimetres deep. Over the following weeks it forms a <span class="key">cocoon</span>: instead of eating and discarding its shed outer skin as frogs usually do, it retains successive layers of shed <span class="key">stratum corneum</span>, building up a sheath of many thin layers around its body, leaving only the nostrils open (Withers 1995).</p>
<p>The cocoon dramatically reduces evaporative water loss compared with the bare skin. Water loss is reduced to a small fraction of that from bare skin, and the frog can remain in its chamber until rain soaks the soil again.</p>`},
{h:'Water storage',html:`
<p>Before burrowing, the frog absorbs large amounts of water through its skin (especially the ventral "seat patch") and stores it in its urinary bladder and under the skin, swelling noticeably. The bladder serves as a reservoir: water can be reabsorbed from it into the blood as body fluids become concentrated. Frogs also tolerate a rise in body-fluid osmolality during long dormancy, partly by accumulating urea, which reduces the gradient for water loss to dry soil. Aboriginal people in arid regions traditionally dug up these frogs to obtain drinkable water from them.</p>`},
{h:'Aestivation and metabolic depression',html:`
<p><span class="key">Aestivation</span> is dormancy during hot or dry conditions. Aestivating cocooned frogs lower their metabolic rate to a fraction of the resting rate of active frogs (<span class="key">metabolic depression</span>), so their stored energy (fat) and water last much longer (Withers 1993). Breathing slows and continues through the open nostrils. In this state they may survive more than a year underground.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Explosive breeding',html:`
<p>Heavy summer rain wakes the frogs. They emerge, eat the cocoon, feed heavily, and breed almost immediately in the new temporary pools: a pattern called <span class="key">explosive breeding</span>. Males call from the water; eggs are laid in clumps. Tadpoles develop rapidly and can complete metamorphosis in as little as about a month, before the pools dry. Juveniles then have only a short time to feed and store reserves before they must burrow.</p>`},
{h:'Conservation',html:`
<p>The species is widespread and listed as Least Concern. Because it depends on seasonal pools, changes in rainfall patterns, grazing pressure around claypans, and water infrastructure that alters natural wetting and drying cycles could affect local populations.</p>`}
],
adaptations:[
{type:'Structural',title:'Cocoon of shed skin',text:'Many retained layers of stratum corneum form a near-waterproof sheath during dormancy.'},
{type:'Structural',title:'Digging spade',text:'A hard metatarsal tubercle on each hind foot lets the frog dig backwards into mud.'},
{type:'Physiological',title:'Bladder water store',text:'A large urinary bladder holds water that can be reabsorbed during drought.'},
{type:'Physiological',title:'Metabolic depression',text:'Aestivating frogs cut metabolic rate to a fraction of normal, stretching energy and water reserves.'},
{type:'Physiological',title:'Urea accumulation',text:'Raised body-fluid osmolality reduces water loss to dry surrounding soil.'},
{type:'Behavioural',title:'Explosive breeding',text:'Rapid breeding after heavy rain makes use of short-lived pools.'}
],
diagrams:[
{id:'cocoon',title:'A cocooned frog in its burrow',cap:'Schematic. The frog sits in a chamber in drying clay, wrapped in many layers of shed outer skin with only the nostrils open. Stored water in the bladder is drawn on as needed.',
svg:`<svg viewBox="0 0 600 300" role="img" aria-label="Water-holding frog cocoon diagram">
<rect x="0" y="40" width="600" height="260" fill="rgba(255,162,74,.10)"/><line class="ln" x1="0" y1="40" x2="600" y2="40"/>
${Array.from({length:8},(_,i)=>`<path d="M${20+i*75},${70+(i%3)*12} l18,14 l-8,16" stroke="rgba(255,162,74,.35)" fill="none"/>`).join('')}
<text x="16" y="30" class="o">Dry surface, cracked clay</text>
<ellipse cx="300" cy="200" rx="150" ry="72" fill="rgba(5,13,16,.65)" stroke="rgba(207,233,228,.35)"/>
${[0,1,2,3,4].map(i=>`<ellipse cx="300" cy="205" rx="${118-i*5}" ry="${52-i*4}" fill="none" stroke="var(--ac)" stroke-width="1.2" opacity="${0.9-i*0.12}"/>`).join('')}
<ellipse class="lnf" cx="300" cy="210" rx="90" ry="34"/>
<ellipse class="blf" cx="320" cy="220" rx="36" ry="16"/><text x="296" y="225" class="b" style="font-size:11px">bladder</text>
<circle cx="228" cy="196" r="3" fill="var(--oc)"/><text x="120" y="150" class="o">Nostrils open</text><line class="dim" x1="190" y1="156" x2="226" y2="193"/>
<text x="595" y="128" class="a" text-anchor="end">Cocoon: many layers</text><text x="595" y="146" class="a" text-anchor="end">of shed stratum corneum</text><line class="dim" x1="470" y1="152" x2="414" y2="188"/>
<text x="460" y="250" class="s">Burrow chamber</text>
</svg>`}
],
terms:[
['Aestivation','Dormancy during hot or dry periods, usually with metabolic depression.'],
['Metabolic depression','A controlled reduction of metabolic rate below the normal resting level.'],
['Stratum corneum','The outermost layer of keratinised epidermal cells, shed periodically by frogs.'],
['Cocoon','In frogs, a sheath formed from retained layers of shed skin that reduces water loss.'],
['Explosive breeding','Mass breeding over a short period, triggered by an environmental cue such as heavy rain.'],
['Seat patch','A highly permeable area of ventral skin through which frogs absorb water.']
],
quiz:[
{q:'What is the water-holding frog\'s cocoon made of?',o:['Mucus and mud','Retained layers of shed outer skin','Silk','Plant fibres'],a:1,e:'Successive layers of stratum corneum build up into a sheath.'},
{q:'Where does the frog store most of its water reserve?',o:['Fat bodies','Urinary bladder (and under the skin)','Lungs','Liver'],a:1,e:'The bladder acts as a water reservoir that can be reabsorbed.'},
{q:'What does metabolic depression achieve during aestivation?',o:['Faster growth','Slower use of energy and water stores','Higher body temperature','More oxygen in the blood'],a:1,e:'Lower metabolic rate stretches reserves over long dormancy.'},
{q:'Why must tadpoles of this species develop quickly?',o:['Predators eat slow ones','Temporary pools dry out within weeks','Adults eat them','Water is too cold'],a:1,e:'Breeding sites are short-lived pools after heavy rain.'}
],
refs:[
'Withers, P.C. (1995). Cocoon formation and structure in the estivating Australian desert frogs, <i>Neobatrachus</i> and <i>Cyclorana</i>. <i>Australian Journal of Zoology</i> 43: 429–441.',
'Withers, P.C. (1993). Metabolic depression during estivation in the Australian frogs, <i>Neobatrachus</i> and <i>Cyclorana</i>. <i>Australian Journal of Zoology</i> 41: 467–473.',
'Tyler, M.J. &amp; Knight, F. (2020). <i>Field Guide to the Frogs of Australia</i>, revised edn. CSIRO Publishing.',
'Anstis, M. (2017). <i>Tadpoles and Frogs of Australia</i>, 2nd edn. New Holland.',
'Photos and records: <a href="https://bie.ala.org.au/search?q=Cyclorana%20platycephala">Atlas of Living Australia</a>.'
]
});
