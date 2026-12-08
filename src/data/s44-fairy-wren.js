SPECIES.push({
id:'fairy-wren',name:'Superb fairy-wren',sci:'Malurus cyaneus',group:'Birds',family:'Maluridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A tiny blue-and-black songbird whose mothers teach their unhatched chicks a secret password.',
summary:'The superb fairy-wren is a small songbird of south-eastern Australia, common in gardens and scrub. Breeding males moult into brilliant blue and black plumage. Fairy-wrens live in cooperative groups with helpers, are famous for high rates of mating outside the social pair, and have a remarkable defence against cuckoos: chicks learn a vocal password while still in the egg.',
stats:[['Length','~14 cm'],['Mass','~9–10 g'],['Clutch','3–4 eggs'],['Group','pair plus helpers']],
range:[[[152.4,-26.5],[153.2,-28.2],[152.7,-30.8],[152,-32.6],[151,-33.9],[150.3,-35.6],[149.9,-37.5],[147.5,-37.9],[145,-38.4],[142,-38.2],[140.5,-38],[139.5,-36.3],[138.4,-35],[137.9,-33.8],[139.5,-33],[141,-31.5],[143,-29.5],[145,-27.5],[147,-26.5],[149.5,-26],[151.5,-26]],[[144.6,-40.7],[148.3,-40.8],[148.2,-43.2],[146,-43.6],[144.7,-41.5]]],
sections:[
{h:'A password learned in the egg',figs:['password'],html:`
<p>Horsfield\'s bronze-cuckoo is a <span class="key">brood parasite</span>: it lays its egg in fairy-wren nests, and the cuckoo chick pushes out the host\'s eggs. Fairy-wrens have evolved a counter-defence based on learning. While incubating, the female sings a special <span class="key">incubation call</span> to her eggs, containing a unique note.</p>
<p>Colombelli-Négrel and colleagues (2012) showed that embryos learn this note during the last days of incubation. After hatching, the chicks include the same element in their begging calls, a <span class="key">vocal password</span>. Nestlings whose calls matched the mother\'s note received more feeding. Cuckoo chicks, which hatch earlier and have less time to learn, match the password less well, and nests with poorly matching begging calls were more likely to be abandoned. This was the first demonstration of <span class="key">embryonic learning</span> of a vocal signal in birds.</p>`},
{h:'Cooperative breeding',html:`
<p>Fairy-wrens live in groups of a dominant pair plus <span class="key">helpers</span>, usually sons from previous broods that stay on their birth territory. Helpers feed nestlings and defend the territory, which lets the breeding female invest less in each brood and breed more often.</p>`},
{h:'Mates outside the pair',figs:['epp'],html:`
<p>Although pairs are socially monogamous, DNA testing reveals that most young are fathered by males from outside the group: <span class="key">extra-pair paternity</span>. Mulder and colleagues (1994) found that females usually choose extra-pair mates among the males that moult into blue breeding plumage earliest, often months before breeding, and that helpers in the group make it easier for females to exercise this choice. Males display to females on neighbouring territories, sometimes carrying yellow or pink flower petals.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Small body, cold nights',html:`
<p>A 9-gram bird loses heat quickly. Fairy-wrens roost in dense shrubs and huddle together on cold nights, and their dark-and-blue breeding plumage is replaced by duller brown in non-breeding males, which also improves camouflage outside the breeding season.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Incubation call teaching',text:'Females call to eggs, teaching embryos a password note.'},
{type:'Behavioural',title:'Password begging calls',text:'Chicks that match the password are fed more, exposing cuckoo chicks.'},
{type:'Behavioural',title:'Cooperative breeding',text:'Helpers feed young and defend the territory.'},
{type:'Structural',title:'Seasonal blue plumage',text:'Males moult into bright plumage for display.'},
{type:'Behavioural',title:'Extra-pair mate choice',text:'Females choose early-moulting males outside their group.'},
{type:'Behavioural',title:'Huddling roosts',text:'Reduce heat loss on cold nights.'}
],
diagrams:[
{id:'password',title:'The vocal password',cap:'The mother\'s incubation call contains a unique note. Embryos learn it and use it in their begging calls after hatching. Matching chicks are fed more; poorly matching cuckoo chicks risk abandonment. Based on Colombelli-Négrel et al. (2012).',
svg:`<svg viewBox="0 0 600 270" role="img" aria-label="Fairy-wren vocal password">
<defs><marker id="fwa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="170" height="54" rx="12" class="blf"/><text x="105" y="54" class="b" text-anchor="middle">Mother\'s call</text><text x="105" y="72" class="s" text-anchor="middle">unique note "A"</text>
<rect x="215" y="30" width="170" height="54" rx="12" class="lnf"/><text x="300" y="54" class="s" text-anchor="middle">Embryos learn</text><text x="300" y="72" class="s" text-anchor="middle">late incubation</text>
<rect x="410" y="30" width="170" height="54" rx="12" class="acf"/><text x="495" y="54" class="a" text-anchor="middle">Chicks beg with "A"</text><text x="495" y="72" class="s" text-anchor="middle">fed more</text>
<path class="ac" d="M192,57 L211,57" marker-end="url(#fwa)"/><path class="ac" d="M387,57 L406,57" marker-end="url(#fwa)"/>
<rect x="160" y="160" width="280" height="54" rx="12" fill="rgba(255,107,122,.15)" stroke="#ff6b7a"/>
<text x="300" y="184" class="s" text-anchor="middle">Cuckoo chick: hatches early,</text><text x="300" y="202" class="s" text-anchor="middle">poor password match, risk of abandonment</text>
</svg>`},
{id:'epp',title:'Social versus genetic family (schematic)',cap:'Socially, a group is a pair plus helpers. Genetically, many chicks are fathered by early-moulting males from other territories. After Mulder et al. (1994). Schematic.',
svg:`<svg viewBox="0 0 600 240" role="img" aria-label="Extra-pair paternity">
<rect x="30" y="40" width="330" height="160" rx="16" fill="none" stroke="var(--ac)" stroke-dasharray="6 5"/>
<text x="195" y="30" class="a" text-anchor="middle">Social group (territory)</text>
<circle cx="90" cy="100" r="20" class="blf"/><text x="90" y="140" class="s" text-anchor="middle">Social male</text>
<circle cx="190" cy="100" r="20" class="ocf"/><text x="190" y="140" class="s" text-anchor="middle">Female</text>
<circle cx="290" cy="100" r="16" class="lnf"/><text x="290" y="140" class="s" text-anchor="middle">Helper</text>
${[150,190,230].map(x=>`<circle cx="${x}" cy="176" r="9" class="acf"/>`).join('')}<text x="190" y="197" class="s" text-anchor="middle">chicks</text>
<circle cx="500" cy="100" r="22" class="blf"/><text x="500" y="140" class="b" text-anchor="middle">Early-moulting</text><text x="500" y="158" class="b" text-anchor="middle">neighbour male</text>
<path d="M478,110 Q360,170 242,176" class="ac" fill="none" stroke-dasharray="4 4"/>
<text x="440" y="214" class="s" text-anchor="middle">fathers many chicks</text>
</svg>`}
],
terms:[
['Brood parasite','An animal that lays its eggs in another species\' nest so the hosts raise its young.'],
['Incubation call','A call given by an incubating female to her eggs.'],
['Vocal password','A learned call element that identifies offspring to their parents.'],
['Embryonic learning','Learning that takes place before birth or hatching.'],
['Helpers','Group members, usually offspring from earlier broods, that help raise young that are not their own.'],
['Extra-pair paternity','Offspring fathered by a male other than the female\'s social partner.']
],
quiz:[
{q:'What do fairy-wren embryos learn in the egg?',o:['To fly','A password note from the mother\'s incubation call','To recognise predators','Nothing'],a:1,e:'Colombelli-Négrel et al. (2012).'},
{q:'Why are cuckoo chicks poor at the password?',o:['They are deaf','They hatch earlier and have less time to learn','They are fed more','They are bigger'],a:1,e:'Less exposure to the incubation call.'},
{q:'Who usually fathers fairy-wren chicks?',o:['Always the social male','Often males from outside the group','Helpers','Cuckoos'],a:1,e:'High rates of extra-pair paternity (Mulder et al. 1994).'},
{q:'What do helpers do?',o:['Lay eggs','Feed chicks and defend the territory','Attack the female','Migrate'],a:1,e:'Usually sons from earlier broods.'}
],
refs:[
'Colombelli-Négrel, D., Hauber, M.E., Robertson, J., Sulloway, F.J., Hoi, H., Griggio, M. &amp; Kleindorfer, S. (2012). Embryonic learning of vocal passwords in superb fairy-wrens reveals intruder cuckoo nestlings. <i>Current Biology</i> 22: 2155–2160.',
'Mulder, R.A., Dunn, P.O., Cockburn, A., Lazenby-Cohen, K.A. &amp; Howell, M.J. (1994). Helpers liberate female fairy-wrens from constraints on extra-pair mate choice. <i>Proceedings of the Royal Society B</i> 255: 223–229.',
'Rowley, I. &amp; Russell, E. (1997). <i>Fairy-wrens and Grasswrens: Maluridae</i>. Oxford University Press.'
]
});
