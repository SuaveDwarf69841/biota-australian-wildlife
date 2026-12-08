SPECIES.push({
id:'giant-kelp',name:'Giant kelp',sci:'Macrocystis pyrifera',group:'Algae',family:'Laminariaceae',
iucn:'Not assessed',epbc:'Endangered community',
tagline:'A fast-growing brown alga that once formed towering underwater forests off Tasmania.',
summary:'Giant kelp is a large brown alga, not a true plant, that grows from rocky seabeds up to the surface in cool, nutrient-rich water. In Tasmania it formed dense forests that sheltered fish, lobsters and many invertebrates. Johnson et al. (2011) documented how strengthening of the warm, nutrient-poor East Australian Current has driven the decline of these forests, and how a range-expanding sea urchin is creating barren reefs. The giant kelp forests of south-eastern Australia are now listed as an endangered ecological community.',
stats:[['Length','up to ~30 m or more'],['Growth','up to tens of cm per day'],['Floats','gas-filled bladders'],['Needs','cool, nutrient-rich water']],
range:[],
points:[[147.9,-42.6,'Tasmanian coasts']],
sections:[
{h:'Built to reach the light',figs:['parts'],html:`
<p>Giant kelp anchors to rock with a branching <span class="key">holdfast</span>, which grips the surface but does not absorb nutrients like a root. Long, flexible stipes rise from it, carrying blades held up toward the light by gas-filled bladders called <span class="key">pneumatocysts</span>. Near the surface the blades form a floating canopy where photosynthesis is fastest.</p>`},
{h:'Fast growth in cold water',html:`
<p>Kelp grows from tissues near the base of each blade, and can add many centimetres a day in good conditions. It takes up nitrate and other nutrients directly from seawater across all its surfaces. Cool water upwelled from depth or brought by sub-Antarctic currents is rich in these nutrients, so giant kelp thrives where water stays cold.</p>`},
{h:'Forests in retreat',figs:['cascade'],html:`
<p>Johnson et al. (2011) reported that the East Australian Current has strengthened and extended further south, bringing warmer, nutrient-poor water to eastern Tasmania. Dense giant kelp beds declined regionally. At the same time the long-spined sea urchin <i>Centrostephanus rodgersii</i> expanded its range south and overgrazed reefs, creating urchin <span class="key">barrens</span>. The authors described these barrens as the largest biologically driven threat to shallow Tasmanian reefs. Restoring predators such as large rock lobsters can help reduce urchins, a form of <span class="key">trophic cascade</span>.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Holdfast',text:'Anchors the kelp to rock.'},
{type:'Structural',title:'Gas bladders',text:'Float blades toward the light.'},
{type:'Structural',title:'Flexible stipes',text:'Bend with waves without breaking.'},
{type:'Physiological',title:'Rapid growth',text:'Tens of centimetres a day in good conditions.'},
{type:'Physiological',title:'Whole-surface uptake',text:'Absorbs nutrients across all tissues.'},
{type:'Physiological',title:'Cold-water dependence',text:'Needs nutrient-rich cool water.'}
],
diagrams:[
{id:'parts',title:'Anatomy of giant kelp',cap:'A holdfast anchors the alga; stipes rise toward the surface carrying blades buoyed by gas bladders, forming a canopy. Schematic.',
svg:`<svg viewBox="0 0 600 250" role="img" aria-label="Giant kelp anatomy">
<rect x="20" y="20" width="560" height="200" class="blf"/>
<path class="ocf" d="M240,225 Q260,205 300,205 Q340,205 360,225 Z"/>
${[270,300,330].map((x,i)=>`<path class="ac" d="M${x},208 Q${x+(i-1)*40},120 ${x+(i-1)*60},30" stroke-width="3"/>`).join('')}
${[0,1,2,3,4].map(i=>`<circle cx="${270+i*2}" cy="${180-i*30}" r="5" class="acf"/><path class="ac" d="M${275+i*2},${180-i*30} q30,-5 50,8" stroke-width="2"/>`).join('')}
<path class="ac" d="M200,30 Q300,22 400,30" stroke-width="6"/>
<text x="440" y="34" class="a">Surface canopy</text>
<path class="ln" d="M280,150 L420,140"/><text x="425" y="144" class="s">Gas bladders</text>
<text x="300" y="242" class="o" text-anchor="middle">Holdfast on rock</text>
</svg>`},
{id:'cascade',title:'Warming and urchins',cap:'A stronger East Australian Current brings warm, nutrient-poor water and urchin larvae south; kelp declines and urchin barrens spread. After Johnson et al. (2011). Schematic.',
svg:`<svg viewBox="0 0 600 220" role="img" aria-label="Kelp decline cascade">
<defs><marker id="gkc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="10" y="80" width="170" height="56" rx="10" class="ocf"/><text x="95" y="113" class="o" text-anchor="middle">Stronger EAC</text>
<rect x="215" y="20" width="170" height="56" rx="10" class="lnf"/><text x="300" y="53" class="s" text-anchor="middle">Warm, low nutrients</text>
<rect x="215" y="140" width="170" height="56" rx="10" class="lnf"/><text x="300" y="173" class="s" text-anchor="middle">Urchins arrive</text>
<rect x="420" y="80" width="170" height="56" rx="10" class="acf"/><text x="505" y="113" class="a" text-anchor="middle">Kelp declines</text>
<path class="ac" d="M182,98 L212,60" marker-end="url(#gkc)"/><path class="ac" d="M182,118 L212,158" marker-end="url(#gkc)"/>
<path class="ac" d="M387,48 L417,92" marker-end="url(#gkc)"/><path class="ac" d="M387,168 L417,124" marker-end="url(#gkc)"/>
</svg>`}
],
terms:[
['Holdfast','The root-like structure that anchors a seaweed to rock, without absorbing nutrients.'],
['Pneumatocysts','Gas-filled bladders that keep seaweed blades buoyant.'],
['Barrens','Areas of reef where sea urchins have grazed away kelp and other seaweeds.']
],
quiz:[
{q:'What keeps giant kelp blades near the surface?',o:['Roots','Gas-filled bladders','Wind','Fish'],a:1,e:'Pneumatocysts.'},
{q:'What change has driven kelp decline off eastern Tasmania?',o:['Colder water','A stronger, warmer East Australian Current','More rain','Less sunlight'],a:1,e:'Johnson et al. (2011).'},
{q:'What creates urchin barrens?',o:['Storms','Overgrazing by sea urchins','Kelp disease','Sand'],a:1,e:'Long-spined urchins expanded south.'}
],
refs:[
'Johnson, C.R., Banks, S.C., Barrett, N.S. et al. (2011). Climate change cascades: shifts in oceanography, species\' ranges and subtidal marine community dynamics in eastern Tasmania. <i>Journal of Experimental Marine Biology and Ecology</i> 400: 17–32.',
'Womersley, H.B.S. (1987). <i>The Marine Benthic Flora of Southern Australia</i>, Part II. South Australian Government Printing Division, Adelaide.'
]
});
