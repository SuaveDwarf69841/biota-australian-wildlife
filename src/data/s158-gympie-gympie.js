SPECIES.push({
id:'gympie-gympie',name:'Gympie-gympie stinging tree',sci:'Dendrocnide moroides',group:'Plants',family:'Urticaceae',
iucn:'Not evaluated',epbc:'Not listed',
tagline:'A rainforest shrub covered in glassy needles that deliver pain lasting days or even weeks.',
summary:'Gympie-gympie is a shrub of tropical and subtropical rainforests in eastern Australia, with large, heart-shaped leaves. Every leaf, stem and fruit is covered in tiny hollow hairs tipped with silica. A light touch snaps the tips and injects venom into the skin. Gilding et al. (2020) identified the main pain-causing molecules, which they named gympietides. These small proteins act on nerve sodium channels, keeping pain nerves firing for a long time.',
stats:[['Height','usually 1–2 m, up to ~5 m'],['Leaves','Large, heart-shaped'],['Defence','Silica-tipped stinging hairs'],['Habitat','Rainforest gaps and edges']],
range:[],
points:[[145.8,-17.0,'Wet Tropics, Qld'],[152.6,-26.5,'SE Queensland']],
sections:[
{h:'Glass needles',figs:['hair'],html:`
<p>Gympie-gympie leaves are covered with stinging hairs, or <span class="key">trichomes</span>. Each is a hollow tube hardened with silica, with a bulb at the base holding venom. When the brittle tip breaks against skin, the hair works like a hypodermic needle, injecting venom. Broken hairs can stay in the skin and keep causing pain when touched or cooled.</p>`},
{h:'Pain that lasts',figs:['nerve'],html:`
<p>Gilding et al. (2020) analysed the venom and found a family of peptides, the gympietides, that act as a <span class="key">neurotoxin</span>. They bind to sodium channels on pain-sensing nerves and stop them from switching off normally, so nerves keep sending pain signals. This explains why a sting can hurt intensely for hours, with flare-ups lasting days or weeks.</p>`},
{h:'Growing in the gaps',html:`
<p>Gympie-gympie is a fast-growing plant of sunny gaps where trees have fallen, along tracks and at rainforest edges. Its powerful defence protects its large, soft leaves from many plant-eaters while it grows quickly in the light. Some insects and red-legged pademelons are still able to feed on the leaves.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Stinging hairs',text:'Silica-tipped hollow needles.'},
{type:'Physiological',title:'Gympietide venom',text:'Keeps pain nerves firing.'},
{type:'Structural',title:'Large leaves',text:'Capture light in gaps.'},
{type:'Physiological',title:'Fast growth',text:'Exploits rainforest gaps.'},
{type:'Structural',title:'Hairs everywhere',text:'Leaves, stems and fruit protected.'},
{type:'Structural',title:'Breakaway tips',text:'Lodge in skin.'}
],
diagrams:[
{id:'hair',title:'A stinging hair',cap:'A hollow, silica-hardened hair with a venom bulb at the base; the brittle tip breaks and injects venom. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Stinging hair structure">
<path class="ln" d="M60,170 L540,170"/><text x="70" y="190" class="s">Leaf surface</text>
<ellipse cx="300" cy="160" rx="34" ry="16" class="ocf"/>
<path class="acf" d="M292,148 L298,40 L302,40 L308,148 Z"/>
<text x="360" y="165" class="o">Venom bulb</text>
<text x="320" y="95" class="a">Hollow silica shaft</text>
<text x="320" y="45" class="b">Brittle tip snaps</text>
</svg>`},
{id:'nerve',title:'Why the pain lasts',cap:'Gympietides hold nerve sodium channels open for longer, so pain signals keep firing. After Gilding et al. (2020). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Neurotoxin action">
<defs><marker id="gyg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="ocf"/><text x="100" y="80" class="o" text-anchor="middle">Venom injected</text><text x="100" y="102" class="s" text-anchor="middle">gympietides</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Sodium channels</text><text x="300" y="102" class="s" text-anchor="middle">slow to switch off</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Lasting pain</text><text x="500" y="102" class="s" text-anchor="middle">hours to weeks</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#gyg)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#gyg)"/>
</svg>`}
],
terms:[
['Trichomes','Hair-like outgrowths on plant surfaces; in stinging plants they inject irritant chemicals.']
],
quiz:[
{q:'What tips gympie-gympie stinging hairs?',o:['Wax','Silica','Iron','Sugar'],a:1,e:'They break like glass.'},
{q:'What did Gilding et al. (2020) name the pain-causing peptides?',o:['Gympietides','Stingins','Urticols','Dendrotoxins'],a:0,e:'They act on sodium channels.'},
{q:'Where does gympie-gympie usually grow?',o:['Deep shade only','Sunny gaps and rainforest edges','Desert sand','Salt marsh'],a:1,e:'A fast-growing gap plant.'}
],
refs:[
'Gilding, E.K., Jami, S., Deuis, J.R., Israel, M.R., Harvey, P.J., Poth, A.G., Rehm, F.B.H., Stow, J.L., Robinson, S.D., Yap, K., Craik, D.J., Vetter, I. &amp; Durek, T. (2020). Neurotoxic peptides from the venom of the giant Australian stinging tree. <i>Science Advances</i> 6: eabb8926.'
]
});
