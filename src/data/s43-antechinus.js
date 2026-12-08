SPECIES.push({
id:'antechinus',name:'Brown antechinus',sci:'Antechinus stuartii',group:'Marsupials',family:'Dasyuridae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'A mouse-sized marsupial carnivore whose males all die after a single frenzied breeding season.',
summary:'Antechinuses are small, insect-eating marsupials of forests in eastern Australia. They are famous for semelparity: in every population, all males breed in one short, synchronised mating period of about two weeks in winter, and then die within days. Females usually breed once or twice. The cause is a physiological "boom and bust" driven by stress hormones.',
stats:[['Mass','~20–40 g'],['Mating period','~2 weeks, winter'],['Male lifespan','~11.5 months'],['Teats','6–10']],
range:[[[152.4,-26.5],[153.2,-28.2],[152.7,-30.8],[152,-32.6],[151,-33.9],[150.3,-35.6],[149.9,-37.2],[149,-37.2],[149.4,-35.4],[150,-33.6],[150.8,-31],[151.5,-28.8],[151.8,-26.8]]],
sections:[
{h:'One season, then death',figs:['bust'],html:`
<p>Animals that reproduce once and then die are <span class="key">semelparous</span>. This is common in plants and insects but extremely rare in mammals. In antechinuses, all males in a population become sexually mature at the same time. The timing is set by the rate of change in day length (<span class="key">photoperiod</span>), so breeding happens at the same time each year in a given area, just before insect numbers rise in spring.</p>
<p>During the two-week mating period males stop sleeping much, search for females, and mate for up to 12 hours at a time with many females. They hardly feed and lose body mass rapidly.</p>`},
{h:'A stress hormone overload',html:`
<p>Naylor, Richardson and McAllan (2008) reviewed decades of work on this "boom and bust" physiology. As breeding begins, testosterone rises in males. This reduces the liver\'s production of <span class="key">corticosteroid-binding globulin</span> (CBG), the protein that normally binds cortisol in the blood. At the same time, the stress of mating competition sharply increases cortisol secretion. With less CBG to bind it, the level of <span class="key">free cortisol</span> soars.</p>
<p>High free cortisol drives the breakdown of body protein to make glucose (<span class="key">gluconeogenesis</span>), providing energy for frantic mating activity, but it also suppresses the immune system and inflammation. Males develop stomach ulcers, anaemia, and heavy infections and parasite loads, and die soon after mating. Males that are castrated, or protected from the hormone surge in the laboratory, can survive to a second year.</p>
<p>Males have also already stopped producing sperm before the breeding season (spermatogenesis ends weeks earlier), so each male has a fixed supply that he must use in one season.</p>`},
{h:'Females and young',html:`
<p>Females give birth about a month after mating. Antechinus females have no true pouch, only folds of skin around the teats, and the tiny young cling to the teats. Litter size is limited by the number of teats. Young become independent in summer, when insect food is plentiful. Because the males have all died, the young males of the next generation grow up without competition from adult males for food.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`},
{h:'Torpor',html:`
<p>Antechinuses, like many small dasyurids, use daily <span class="key">torpor</span> when food is short or nights are cold, lowering body temperature and metabolic rate to save energy. Females in particular use torpor outside the breeding season.</p>`}
],
adaptations:[
{type:'Physiological',title:'Photoperiod-timed breeding',text:'All males mature together, cued by change in day length.'},
{type:'Behavioural',title:'Intense mating competition',text:'Males mate with many females in a short, synchronised season.'},
{type:'Physiological',title:'Cortisol surge with low CBG',text:'High free cortisol mobilises energy for breeding.'},
{type:'Physiological',title:'Early end of sperm production',text:'Males carry a fixed sperm supply into one breeding season.'},
{type:'Structural',title:'Teats without a full pouch',text:'Young attach to teats protected by skin folds.'},
{type:'Physiological',title:'Daily torpor',text:'Saves energy on cold or food-poor days.'}
],
diagrams:[
{id:'bust',title:'The male "boom and bust"',cap:'Rising testosterone lowers corticosteroid-binding globulin (CBG), while stress increases cortisol. Free cortisol soars, mobilising energy but suppressing immunity, and all males die after mating. Based on Naylor et al. (2008).',
svg:`<svg viewBox="0 0 600 280" role="img" aria-label="Antechinus stress cascade">
<defs><marker id="ana" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="20" width="170" height="44" rx="10" class="blf"/><text x="105" y="47" class="b" text-anchor="middle">Testosterone up</text>
<rect x="215" y="20" width="170" height="44" rx="10" class="lnf"/><text x="300" y="47" class="s" text-anchor="middle">CBG down</text>
<rect x="410" y="20" width="170" height="44" rx="10" class="ocf"/><text x="495" y="47" class="o" text-anchor="middle">Stress: cortisol up</text>
<rect x="190" y="110" width="220" height="44" rx="10" class="ocf"/><text x="300" y="137" class="o" text-anchor="middle">Free cortisol soars</text>
<path class="ac" d="M190,42 L213,42" marker-end="url(#ana)"/><path class="ac" d="M300,66 L300,106" marker-end="url(#ana)"/><path class="ac" d="M480,66 L380,106" marker-end="url(#ana)"/>
<rect x="30" y="200" width="220" height="44" rx="10" class="acf"/><text x="140" y="227" class="a" text-anchor="middle">Energy for mating</text>
<rect x="350" y="200" width="220" height="44" rx="10" fill="rgba(255,107,122,.15)" stroke="#ff6b7a"/><text x="460" y="227" class="s" text-anchor="middle">Immune collapse, death</text>
<path class="ac" d="M260,156 L170,196" marker-end="url(#ana)"/><path class="ac" d="M340,156 L430,196" marker-end="url(#ana)"/>
</svg>`}
],
terms:[
['Semelparous','Reproducing only once in a lifetime, then dying.'],
['Photoperiod','The length of daylight in a day, used by many animals as a seasonal cue.'],
['Corticosteroid-binding globulin','A blood protein that binds cortisol and keeps it inactive.'],
['Free cortisol','Cortisol not bound to carrier proteins, which is biologically active.'],
['Gluconeogenesis','Making glucose from non-carbohydrate sources such as amino acids.'],
['Torpor','A controlled, temporary reduction in metabolic rate and body temperature that saves energy.']
],
quiz:[
{q:'What does "semelparous" mean?',o:['Breeding every year','Breeding once and then dying','Never breeding','Breeding without mating'],a:1,e:'Very rare in mammals.'},
{q:'Why does free cortisol rise so much in male antechinuses?',o:['More food','Cortisol rises while CBG falls','They hibernate','They lose testosterone'],a:1,e:'Naylor et al. (2008).'},
{q:'What is a harmful effect of high free cortisol?',o:['Better immunity','Immune suppression and ulcers','Faster sperm production','Weight gain'],a:1,e:'Males die from infection and stress damage.'},
{q:'What cue times the antechinus breeding season?',o:['Rainfall','Rate of change in day length','Temperature only','Moon phase'],a:1,e:'Photoperiod.'}
],
refs:[
'Naylor, R., Richardson, S.J. &amp; McAllan, B.M. (2008). Boom and bust: a review of the physiology of the marsupial genus <i>Antechinus</i>. <i>Journal of Comparative Physiology B</i> 178: 545–562.',
'Tyndale-Biscoe, H. (2005). <i>Life of Marsupials</i>. CSIRO Publishing.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland.'
]
});
