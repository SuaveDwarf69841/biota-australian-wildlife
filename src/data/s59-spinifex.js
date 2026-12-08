SPECIES.push({
id:'spinifex',name:'Spinifex',sci:'Triodia spp.',group:'Plants',family:'Poaceae',
iucn:'Not assessed (genus)',epbc:'Not listed',
tagline:'Spiky hummock grasses that cover a fifth of the continent and glue the desert together with resin.',
summary:'Spinifex is the common name for about 70 species of Triodia, perennial grasses that form dome-shaped hummocks across arid and semi-arid Australia. Hummock grasslands are the largest vegetation type on the continent. Their tightly rolled, sharp-tipped leaves resist drought and grazing, many species produce resin, and the hummocks shelter a rich community of reptiles, small mammals and invertebrates. Aboriginal people have used spinifex resin as an adhesive for tens of thousands of years.',
stats:[['Species','~70 (Triodia)'],['Growth form','hummock (dome)'],['Resinous species','~26 of 69 assessed'],['Cover','about one fifth of Australia']],
range:[[[114,-21.5],[118,-19.5],[122,-17.5],[127,-16],[132,-16],[136,-17],[139,-19],[142,-20.5],[145,-21],[145,-25],[143,-28],[140,-30.5],[136,-31.5],[131,-30.5],[126,-31],[121,-30.5],[117,-28.5],[114.5,-26]]],
sections:[
{h:'Rolled leaves against drought',figs:['leaf'],html:`
<p>Spinifex leaves are rolled lengthwise into a tight needle with the upper surface on the inside. The <span class="key">stomata</span> lie in grooves within the roll, where still, humid air slows water loss. The outer surface is thick-walled and heavily silicified, making the leaf hard and sharp. Such drought-resistant structure is called <span class="key">xeromorphy</span>.</p>
<p>Spinifex uses <span class="key">C4 photosynthesis</span>, which concentrates CO<sub>2</sub> around the carbon-fixing enzyme. This lets the plant keep its stomata more closed in heat while still fixing carbon, saving water.</p>`},
{h:'The hummock',figs:['hummock'],html:`
<p>Spinifex grows outward from the centre to form a dome of interlocking, spiny leaves. As it ages, the centre may die and the hummock becomes a ring. The dense mass traps wind-blown sand and organic matter, creating cooler, moister microhabitats beneath it. Many lizards, dasyurids and hopping mice use hummocks for shelter from predators and heat.</p>
<p>Hummock grasslands are highly flammable. Spinifex regenerates after fire from seed and, in some species, from surviving bases, and Aboriginal patch burning created mosaics of different-aged hummocks.</p>`},
{h:'Desert glue',html:`
<p>Gamage et al. (2012) reported that 26 of 69 Triodia species are resinous. The resin is produced by specialised cells in the outer leaf epidermis and coats the leaves. It may reduce water loss and deter herbivores. Aboriginal people heated the resin to make a strong adhesive for hafting stone tools, and used spinifex in shelters. These uses are a form of <span class="key">Indigenous biomaterials</span> knowledge now attracting materials-science research.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Rolled leaves',text:'Stomata sheltered inside the roll reduce water loss.'},
{type:'Structural',title:'Silicified, spiny tips',text:'Hard, sharp leaves deter grazing.'},
{type:'Physiological',title:'C4 photosynthesis',text:'Efficient carbon fixation with less water loss in heat.'},
{type:'Physiological',title:'Leaf resin',text:'Resin from epidermal cells may cut water loss and deter herbivores.'},
{type:'Structural',title:'Hummock growth form',text:'Traps sand and creates sheltered microhabitats.'},
{type:'Physiological',title:'Post-fire regeneration',text:'Regrows from seed and surviving bases.'}
],
diagrams:[
{id:'leaf',title:'Cross-section of a rolled spinifex leaf',cap:'The leaf is rolled with stomata on the inner, grooved surface, protected from drying wind; the outer surface is thick-walled and silicified. Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Rolled leaf cross-section">
<circle cx="220" cy="125" r="95" class="acf"/>
<circle cx="220" cy="125" r="45" class="lnf"/>
${Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return `<circle cx="${220+Math.cos(a)*52}" cy="${125+Math.sin(a)*52}" r="5" class="blf"/>`}).join('')}
<path class="ln" d="M220,30 L220,80" stroke-dasharray="3 3"/>
<text x="220" y="130" class="s" text-anchor="middle">Humid air</text>
<path class="ln" d="M270,95 L410,70"/><text x="415" y="74" class="b">Stomata in grooves</text>
<path class="ln" d="M305,150 L410,160"/><text x="415" y="164" class="a">Silicified outer wall</text>
<path class="ln" d="M228,50 L410,30"/><text x="415" y="34" class="s">Edges roll inward</text>
<text x="415" y="210" class="o">Drying wind outside</text>
</svg>`},
{id:'hummock',title:'A spinifex hummock and its residents',cap:'Dome-shaped hummocks trap sand and debris, shade the ground and shelter reptiles, small mammals and invertebrates. Older hummocks may die in the centre to form rings. Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Spinifex hummock">
<path class="ln" d="M20,190 L580,190"/>
<path class="acf" d="M60,190 Q170,40 280,190 Z"/>
${Array.from({length:12},(_,i)=>`<path class="ac" d="M170,190 L${80+i*16},${190-Math.sin((i+0.5)/12*Math.PI)*120}"/>`).join('')}
<ellipse cx="170" cy="180" rx="40" ry="8" class="ocf"/><text x="170" y="222" class="o" text-anchor="middle">Lizard shelter</text>
<path class="acf" d="M340,190 Q380,110 420,190 Z"/><path class="acf" d="M480,190 Q520,110 560,190 Z"/>
<text x="450" y="90" class="s" text-anchor="middle">Old hummock: dead centre, ring</text>
<path class="ln" d="M420,190 L480,190" stroke-dasharray="3 3"/>
<text x="450" y="182" class="s" text-anchor="middle">bare</text>
</svg>`}
],
terms:[
['Stomata','Pores in a leaf surface that open and close to exchange gases and release water vapour.'],
['Xeromorphy','Structural features of plants that reduce water loss in dry environments.'],
['C4 photosynthesis','A photosynthetic pathway that concentrates CO2 around the carbon-fixing enzyme, improving water and nitrogen use in hot conditions.'],
['Indigenous biomaterials','Materials derived from plants or animals and developed through Indigenous knowledge, such as spinifex resin adhesive.']
],
quiz:[
{q:'Why are spinifex stomata inside the rolled leaf?',o:['To trap insects','To reduce water loss','To absorb dew','To store resin'],a:1,e:'Still, humid air in the roll slows transpiration.'},
{q:'About how many Triodia species are resinous?',o:['All of them','~26 of 69','None','Only one'],a:1,e:'Gamage et al. (2012).'},
{q:'What did Aboriginal people use spinifex resin for?',o:['Food dye','Hafting adhesive','Medicine only','Fishing nets'],a:1,e:'Heated resin glued stone tools to handles.'},
{q:'Which photosynthetic pathway does spinifex use?',o:['C3','C4','CAM','None'],a:1,e:'Saves water in heat.'}
],
refs:[
'Gamage, H.K., Mondal, S., Wallis, L.A., Memmott, P., Martin, D., Wright, B.R. &amp; Schmidt, S. (2012). Indigenous and modern biomaterials derived from <i>Triodia</i> (\'spinifex\') grasslands in Australia. <i>Australian Journal of Botany</i> 60: 114–127.',
'Atlas of Living Australia. <i>Triodia</i> species profiles.'
]
});
