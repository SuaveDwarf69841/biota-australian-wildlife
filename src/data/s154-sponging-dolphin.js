SPECIES.push({
id:'sponging-dolphin',name:'Shark Bay bottlenose dolphin',sci:'Tursiops aduncus',group:'Placental mammals',family:'Delphinidae',
iucn:'Near Threatened',epbc:'Not listed',
tagline:'Dolphins that wear sea sponges on their snouts to hunt, a trick mothers teach their daughters.',
summary:'Indo-Pacific bottlenose dolphins in Shark Bay, Western Australia, include a small group that uses tools. These dolphins tear off a cone-shaped marine sponge and wear it over their beak while probing the sandy seafloor of deep channels. Mann et al. (2008) found the sponge protects the beak while the dolphin flushes out fish that hide in the sand. Krützen et al. (2005) used genetics to show that sponging runs in families and is learned mainly from mothers, a case of culture in animals.',
stats:[['Length','up to ~2.6 m'],['Tool','Marine sponge'],['Spongers','Mostly females'],['Habitat','Deep channels in Shark Bay']],
range:[],
points:[[113.6,-25.8,'Shark Bay, WA']],
sections:[
{h:'Hunting with a sponge',figs:['sponge'],html:`
<p>A sponging dolphin breaks off a sponge, carries it on its beak and uses it while probing the seafloor. Mann et al. (2008) found that the fish targeted, such as barred sandperch, lack swim bladders and hide on the bottom, so they are hard to find with <span class="key">echolocation</span>. The sponge lets the dolphin disturb rough sand and rubble without scraping its beak. When a fish bolts, the dolphin drops the sponge, catches the fish, then picks the sponge back up.</p>`},
{h:'Learned from mum',figs:['family'],html:`
<p>Krützen et al. (2005) compared the genetics of spongers and non-spongers. Spongers were closely related through their mothers, yet the behaviour could not be explained by a single gene. They concluded that calves learn sponging by watching their mothers, an example of <span class="key">cultural transmission</span>. Most spongers are female; daughters are especially likely to pick up the habit.</p>`},
{h:'A special niche',html:`
<p>Sponging lets a few dolphins use prey and habitat that others rarely exploit. Spongers spend much of their foraging time in the deep channels where sponges grow. Because the skill takes time to learn, calves stay with their mothers for several years, learning where and how to hunt.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Behavioural',title:'Tool use',text:'Wears a sponge on its beak.'},
{type:'Behavioural',title:'Cultural learning',text:'Calves learn from mothers.'},
{type:'Physiological',title:'Echolocation',text:'Finds prey with sound.'},
{type:'Behavioural',title:'Bottom foraging',text:'Probes channels for hidden fish.'},
{type:'Behavioural',title:'Long calf care',text:'Years of learning with mum.'},
{type:'Structural',title:'Streamlined body',text:'Fast, agile swimmer.'}
],
diagrams:[
{id:'sponge',title:'Sponging on the seafloor',cap:'A sponge on the beak protects it while the dolphin probes rough seafloor for hidden fish. After Mann et al. (2008). Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Dolphin sponging">
<path class="ln" d="M20,170 L580,170"/><text x="30" y="190" class="s">Channel floor</text>
<ellipse cx="300" cy="100" rx="130" ry="30" class="blf"/>
<path class="ocf" d="M150,95 L180,85 L185,115 L150,110 Z"/>
<text x="300" y="105" class="b" text-anchor="middle">Dolphin</text>
<text x="140" y="70" class="o" text-anchor="middle">Sponge on beak</text>
<ellipse cx="120" cy="165" rx="16" ry="5" class="acf"/>
<text x="120" y="150" class="a" text-anchor="middle">Hidden fish</text>
</svg>`},
{id:'family',title:'Passing on a skill',cap:'Sponging is learned mainly from mothers, especially by daughters. After Krützen et al. (2005). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Cultural transmission">
<defs><marker id="sbd" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="70" rx="10" class="acf"/><text x="100" y="80" class="a" text-anchor="middle">Mother</text><text x="100" y="102" class="s" text-anchor="middle">sponger</text>
<rect x="220" y="50" width="160" height="70" rx="10" class="blf"/><text x="300" y="80" class="b" text-anchor="middle">Calf watches</text><text x="300" y="102" class="s" text-anchor="middle">for years</text>
<rect x="420" y="50" width="160" height="70" rx="10" class="acf"/><text x="500" y="80" class="a" text-anchor="middle">Daughter</text><text x="500" y="102" class="s" text-anchor="middle">becomes a sponger</text>
<path class="ac" d="M182,85 L216,85" marker-end="url(#sbd)"/><path class="ac" d="M382,85 L416,85" marker-end="url(#sbd)"/>
</svg>`}
],
terms:[],
quiz:[
{q:'What do sponging dolphins wear on their beaks?',o:['Seaweed','A marine sponge','A shell','Nothing'],a:1,e:'A tool for bottom foraging.'},
{q:'How is sponging passed on?',o:['By a single gene','Learned mainly from mothers','From other species','It is never passed on'],a:1,e:'Krützen et al. (2005).'},
{q:'Why are the target fish hard to find with echolocation?',o:['They are too fast','They lack swim bladders and hide on the bottom','They are transparent','They make noise'],a:1,e:'Mann et al. (2008).'}
],
refs:[
'Krützen, M., Mann, J., Heithaus, M.R., Connor, R.C., Bejder, L. &amp; Sherwin, W.B. (2005). Cultural transmission of tool use in bottlenose dolphins. <i>Proceedings of the National Academy of Sciences USA</i> 102: 8939–8943.',
'Mann, J., Sargeant, B.L., Watson-Capps, J.J., Gibson, Q.A., Heithaus, M.R., Connor, R.C. &amp; Patterson, E. (2008). Why do dolphins carry sponges? <i>PLoS ONE</i> 3: e3868.'
]
});
