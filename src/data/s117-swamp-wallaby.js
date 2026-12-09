SPECIES.push({
id:'swamp-wallaby',name:'Swamp wallaby',sci:'Wallabia bicolor',group:'Marsupials',family:'Macropodidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The wallaby that mates before giving birth, so females can be pregnant for their whole adult life.',
summary:'Swamp wallabies live in dense forest, woodland and heath along eastern Australia. They are dark, stocky browsers that eat shrubs and ferns, including plants toxic to other mammals. Their reproduction is unique among mammals: Menzies, Hildebrandt and Renfree (2020) used ultrasound to show that females ovulate and mate one to two days before giving birth, starting a new embryo while still pregnant.',
stats:[['Mass','~10–20 kg'],['Gestation','~30 days'],['Pouch life','~9 months'],['Diet','Shrubs, ferns, browse']],
range:[[[142.5,-11],[144,-14],[145.5,-17],[148.5,-20.5],[151.5,-24],[153.5,-28],[153,-32.5],[150.5,-36],[148,-37.8],[144,-38.6],[141.5,-38],[142,-36.5],[145,-35],[148,-32],[149,-27],[147,-23],[144.5,-19],[142.5,-15]]],
sections:[
{h:'Pregnant before giving birth',figs:['overlap'],html:`
<p>Most kangaroos and wallabies mate just after giving birth (a <span class="key">post-partum oestrus</span>). Menzies et al. (2020) scanned female swamp wallabies with high-resolution ultrasound and found that they ovulate and mate one to two days <i>before</i> birth. For a short time a female carries two embryos at once in her two separate uteri: a full-term young about to be born and a new early embryo.</p>`},
{h:'Embryos on hold',figs:['cycle'],html:`
<p>The new embryo stops developing and enters <span class="key">embryonic diapause</span> while the newborn suckles in the pouch. When that young leaves the pouch about nine months later, the paused embryo resumes development and is born about 30 days later. Females can therefore be continuously pregnant and lactating throughout their reproductive life, allowing the fastest possible replacement of young.</p>`},
{h:'A browser of tough plants',html:`
<p>Unlike grazing kangaroos, swamp wallabies browse shrubs, ferns and fungi in thick cover and can eat plants that are toxic to livestock, such as bracken. They move with the head held low and the tail held straight out behind, and are mostly active at dusk and night.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Pre-partum oestrus',text:'Mates 1–2 days before giving birth.'},
{type:'Physiological',title:'Embryonic diapause',text:'Paused embryo waits for the pouch to empty.'},
{type:'Structural',title:'Two uteri',text:'Allows two embryos at once.'},
{type:'Physiological',title:'Continuous breeding',text:'Pregnant and lactating through adult life.'},
{type:'Physiological',title:'Tolerant digestion',text:'Eats plants toxic to other herbivores.'},
{type:'Behavioural',title:'Dense-cover browsing',text:'Feeds in thick vegetation at dusk.'}
],
diagrams:[
{id:'overlap',title:'Two pregnancies overlap',cap:'Ovulation and mating occur 1–2 days before birth, so a new embryo begins before the previous young is born. After Menzies et al. (2020). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Overlapping pregnancies">
<path class="ln" d="M30,150 L570,150"/><text x="560" y="172" class="s" text-anchor="end">Time</text>
<rect x="40" y="60" width="330" height="34" class="ocf"/><text x="205" y="82" class="o" text-anchor="middle">Pregnancy 1 (~30 days)</text>
<rect x="340" y="104" width="220" height="34" class="acf"/><text x="450" y="126" class="a" text-anchor="middle">New embryo</text>
<path class="ln" d="M370,40 L370,150"/><text x="370" y="32" class="s" text-anchor="middle">Birth</text>
<path class="ln" d="M340,140 L340,160"/><text x="300" y="174" class="b" text-anchor="middle">Mating</text>
</svg>`},
{id:'cycle',title:'A continuous breeding cycle',cap:'The new embryo pauses while the young is in the pouch, then resumes when the pouch is vacated. After Menzies et al. (2020). Schematic.',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Breeding cycle">
<defs><marker id="swb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="60" rx="10" class="ocf"/><text x="100" y="78" class="o" text-anchor="middle">Mate before birth</text><text x="100" y="98" class="s" text-anchor="middle">new embryo</text>
<rect x="220" y="50" width="160" height="60" rx="10" class="blf"/><text x="300" y="78" class="b" text-anchor="middle">Diapause</text><text x="300" y="98" class="s" text-anchor="middle">~9 months</text>
<rect x="420" y="50" width="160" height="60" rx="10" class="acf"/><text x="500" y="78" class="a" text-anchor="middle">Pouch empties</text><text x="500" y="98" class="s" text-anchor="middle">embryo resumes</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#swb)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#swb)"/>
<path class="ac" d="M500,114 Q300,170 100,114" marker-end="url(#swb)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'When do swamp wallabies mate?',o:['Just after birth','1–2 days before birth','Once a year in spring','Only after weaning'],a:1,e:'Menzies et al. (2020).'},
{q:'What happens to the new embryo while a young is in the pouch?',o:['It is reabsorbed','It pauses in diapause','It grows to full term','It is born immediately'],a:1,e:'Development resumes later.'},
{q:'How do swamp wallabies differ in diet from grazing kangaroos?',o:['They eat grass only','They browse shrubs and ferns','They eat insects','They eat seeds'],a:1,e:'They are browsers.'}
],
refs:[
'Menzies, B.R., Hildebrandt, T.B. &amp; Renfree, M.B. (2020). Unique reproductive strategy in the swamp wallaby. <i>Proceedings of the National Academy of Sciences of the USA</i> 117: 5938–5942.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
