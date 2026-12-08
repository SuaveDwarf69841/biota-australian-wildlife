SPECIES.push({
id:'green-tree-frog',name:'Green tree frog',sci:'Litoria caerulea',group:'Amphibians',family:'Pelodryadidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A plump, sticky-toed frog that grips glass with wet toe pads and seals in moisture with a waxy coat.',
summary:'The green tree frog (also called White\'s tree frog) is a large, long-lived frog of northern and eastern Australia and New Guinea. It is famous for living around houses, in water tanks and downpipes. Wide adhesive toe pads let it climb smooth surfaces, and its skin and behaviour help it survive in places with long dry seasons.',
stats:[['Length','~7–11 cm'],['Lifespan','up to ~20 years (captivity)'],['Eggs','~200–2000 per clutch'],['Call','deep "crawk"']],
range:[[[122.4,-16.8],[124.5,-15],[127.8,-14],[129.6,-14.8],[130.3,-12.4],[132.5,-11.3],[136.6,-11.8],[136,-13.6],[135.6,-15],[137.7,-16.3],[140.6,-17.4],[141.6,-15],[141.5,-12.6],[142.5,-10.7],[143.5,-12.5],[145.3,-15],[146.2,-18.8],[149,-21.5],[151,-23.7],[153.2,-25.3],[153.6,-28.5],[152.8,-31.5],[151.5,-33.5],[150,-33],[148,-31],[146,-28],[143,-25],[140,-22],[136,-20],[132,-19],[128,-18.5],[124,-18.5]]],
sections:[
{h:'Toe pads that grip when wet',figs:['toepad'],html:`
<p>Each toe ends in an enlarged, disc-shaped <span class="key">toe pad</span>. Under the microscope, the pad surface is a mosaic of flat, roughly hexagonal epidermal cells about 10 µm wide, separated by narrow channels. Mucus glands open into the channels, keeping the pad wet.</p>
<p>It was long thought that tree frogs stick by <span class="key">wet adhesion</span>, like a wet beer mat on a table, using the surface tension of a fluid film. Federle and colleagues (2006) tested this in <i>Litoria caerulea</i> using interference microscopy. They found that the fluid layer under the cell centres was extremely thin, only a few nanometres, so parts of the pad touch the surface almost directly. Friction was far higher than a lubricating fluid film could explain. They concluded that grip comes mainly from <span class="key">boundary friction</span>: the channels drain excess mucus away, allowing the soft pad to press into very close contact with the surface.</p>`},
{h:'Saving water',html:`
<p>Frog skin is permeable, which allows <span class="key">cutaneous respiration</span> but also rapid water loss. Green tree frogs reduce evaporation by spreading lipid secretions over the skin with their limbs, forming a waxy, water-resistant layer, and by sitting in a <span class="key">water-conserving posture</span> with limbs tucked under the body to reduce exposed surface area. They also shelter by day in moist, cool places such as tree hollows, rock crevices, tanks and pipes, and can store water in the bladder.</p>`},
{h:'Skin peptides',html:`
<p>The skin glands of <i>L. caerulea</i> and related frogs secrete a variety of small <span class="key">antimicrobial peptides</span> (such as caerins), which can kill bacteria and fungi on contact. These form part of the frog\'s innate immune defence in damp environments rich in microbes. Even so, many Australian frogs, including this species in some areas, are affected by chytridiomycosis, a skin disease caused by the chytrid fungus.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Adhesive toe pads',text:'Hexagonal cells and mucus channels give strong wet grip.'},
{type:'Physiological',title:'Boundary friction',text:'Pads press into near-direct contact once excess mucus drains.'},
{type:'Physiological',title:'Waxy skin secretions',text:'Lipids spread on the skin reduce evaporation.'},
{type:'Behavioural',title:'Water-conserving posture',text:'Limbs tucked in to reduce exposed skin.'},
{type:'Behavioural',title:'Moist daytime refuges',text:'Sheltering in hollows, tanks and pipes.'},
{type:'Physiological',title:'Antimicrobial skin peptides',text:'Defend against bacteria and fungi.'}
],
diagrams:[
{id:'toepad',title:'Tree frog toe pad surface',cap:'Hexagonal epidermal cells about 10 µm across are separated by channels that carry mucus. The channels drain fluid so the cells can make close contact. After Federle et al. (2006). Schematic.',
svg:`<svg viewBox="0 0 600 260" role="img" aria-label="Toe pad hexagonal cells">
${Array.from({length:30},(_,i)=>{const c=i%6,r=Math.floor(i/6);const x=60+c*62+(r%2)*31,y=40+r*42;return `<polygon points="${[0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k+Math.PI/6;return (x+28*Math.cos(a)).toFixed(1)+','+(y+28*Math.sin(a)).toFixed(1)}).join(' ')}" class="acf"/>`}).join('')}
<text x="480" y="70" class="a">Epidermal cells</text><text x="480" y="88" class="s">~10 µm across</text>
<text x="480" y="140" class="b">Channels</text><text x="480" y="158" class="s">drain mucus</text>
<text x="480" y="210" class="s">Face view</text>
</svg>`}
],
terms:[
['Toe pad','An enlarged, adhesive pad at the tip of a tree frog\'s toe.'],
['Wet adhesion','Sticking caused by surface tension and viscosity of a thin liquid film between two surfaces.'],
['Boundary friction','Friction when two surfaces are separated by only a molecule-thin layer of fluid or are in near-direct contact.'],
['Cutaneous respiration','Gas exchange through the skin.'],
['Water-conserving posture','A body position that reduces the area of skin exposed to air.'],
['Antimicrobial peptides','Short proteins that kill or inhibit microbes, part of innate immunity.']
],
quiz:[
{q:'What did Federle et al. (2006) find about tree frog toe pads?',o:['They use suction','Grip comes mainly from boundary friction with a very thin fluid layer','They use claws','They use dry hairs'],a:1,e:'The fluid film is only nanometres thick.'},
{q:'What role do the channels between pad cells play?',o:['Produce venom','Drain mucus so cells can make close contact','Sense heat','Pump blood'],a:1,e:'They spread and remove fluid.'},
{q:'How do green tree frogs reduce water loss?',o:['They have scales','Waxy lipid secretions and a tucked posture','They drink seawater','They avoid shade'],a:1,e:'Both physiological and behavioural strategies.'},
{q:'What do caerin peptides do?',o:['Digest food','Kill bacteria and fungi','Make the frog green','Help it jump'],a:1,e:'Part of innate immunity.'}
],
refs:[
'Federle, W., Barnes, W.J.P., Baumgartner, W., Drechsler, P. &amp; Smith, J.M. (2006). Wet but not slippery: boundary friction in tree frog adhesive toe pads. <i>Journal of the Royal Society Interface</i> 3: 689–697.',
'Anstis, M. (2017). <i>Tadpoles and Frogs of Australia</i>, 2nd edn. New Holland.',
'Cogger, H.G. (2014). <i>Reptiles and Amphibians of Australia</i>, 7th edn. CSIRO Publishing.'
]
});
