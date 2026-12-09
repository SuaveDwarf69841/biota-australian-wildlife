SPECIES.push({
id:'mulgara',name:'Mulgaras',sci:'Dasycercus spp.',group:'Marsupials',family:'Dasyuridae',
iucn:'Varies by species',epbc:'Varies by species',
tagline:'Fierce little desert carnivores that never need to drink.',
summary:'Mulgaras are rat-sized carnivorous marsupials of the sandy deserts of central Australia, with a thick, crested tail that stores fat. They hunt insects, spiders, lizards and small mammals at night and shelter by day in burrows in sand dunes. Schmidt-Nielsen and Newsome (1962) kept mulgaras in the laboratory on a diet of mice or lean meat with no drinking water, and found that they maintained or even gained weight, getting all their water from their food.',
stats:[['Mass','~60–170 g'],['Drinking','Not needed'],['Diet','Insects, spiders, lizards, mice'],['Fat store','Tail']],
range:[[[124,-20.5],[129,-20],[134,-21.5],[138.5,-24],[140.5,-26.5],[139,-29],[134,-28],[129,-27],[125,-25.5],[123,-23]]],
sections:[
{h:'No need to drink',figs:['water'],html:`
<p>Schmidt-Nielsen &amp; Newsome (1962) showed that mulgaras fed on whole mice or lean meat needed no drinking water in the lab, unless stressed by heat. Prey bodies are about two-thirds water, and breaking down food also releases <span class="key">metabolic water</span>. By sheltering in cool, humid burrows by day, mulgaras also keep water loss from breathing low.</p>`},
{h:'Concentrating urea',figs:['urea'],html:`
<p>A meat diet is rich in protein, which produces large amounts of urea that must be excreted in urine. Schmidt-Nielsen &amp; Newsome (1962) found that mulgaras produce urine highly concentrated in urea, so this waste can be removed in a small volume of water. This is the key kidney adaptation that allows a carnivore to live in deserts without drinking.</p>`},
{h:'Tail fat and torpor',html:`
<p>Like the fat-tailed dunnart, mulgaras store fat in the base of the tail when prey is plentiful. In cold weather or food shortage they can use <span class="key">torpor</span> to save energy. Females breed in winter and carry up to six young, which stay in a shallow pouch before being left in the burrow.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Physiological',title:'Water from food',text:'Needs no drinking water.'},
{type:'Physiological',title:'Concentrated urine',text:'Excretes urea in little water.'},
{type:'Behavioural',title:'Burrow shelter',text:'Cool, humid daytime refuge.'},
{type:'Structural',title:'Fat-storing tail',text:'Energy reserve.'},
{type:'Physiological',title:'Torpor',text:'Saves energy in cold or lean times.'},
{type:'Behavioural',title:'Night hunting',text:'Avoids daytime heat.'}
],
diagrams:[
{id:'water',title:'A water budget without drinking',cap:'Water comes from prey and metabolism; losses are kept low. After Schmidt-Nielsen &amp; Newsome (1962). Schematic.',
svg:`<svg viewBox="0 0 600 190" role="img" aria-label="Mulgara water budget">
<defs><marker id="mlg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="30" width="170" height="46" rx="8" class="acf"/><text x="105" y="58" class="a" text-anchor="middle">Water in prey</text>
<rect x="20" y="114" width="170" height="46" rx="8" class="acf"/><text x="105" y="142" class="a" text-anchor="middle">Metabolic water</text>
<rect x="240" y="70" width="130" height="50" rx="10" class="ocf"/><text x="305" y="100" class="o" text-anchor="middle">Mulgara</text>
<path class="ac" d="M192,55 L236,85" marker-end="url(#mlg)"/><path class="ac" d="M192,135 L236,105" marker-end="url(#mlg)"/>
<text x="400" y="80" class="s">Small urine volume</text><text x="400" y="118" class="s">Humid burrow by day</text>
</svg>`},
{id:'urea',title:'From meat to urea',cap:'Protein in prey produces urea, which the kidney concentrates into a small volume of urine. After Schmidt-Nielsen &amp; Newsome (1962). Schematic.',
svg:`<svg viewBox="0 0 600 170" role="img" aria-label="Urea excretion">
<defs><marker id="mlh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--ac)"/></marker></defs>
<rect x="20" y="50" width="160" height="60" rx="10" class="ocf"/><text x="100" y="85" class="o" text-anchor="middle">Protein-rich prey</text>
<rect x="220" y="50" width="160" height="60" rx="10" class="blf"/><text x="300" y="85" class="b" text-anchor="middle">Urea</text>
<rect x="420" y="50" width="160" height="60" rx="10" class="acf"/><text x="500" y="78" class="a" text-anchor="middle">Kidney</text><text x="500" y="98" class="s" text-anchor="middle">concentrated urine</text>
<path class="ac" d="M182,80 L216,80" marker-end="url(#mlh)"/><path class="ac" d="M382,80 L416,80" marker-end="url(#mlh)"/>
</svg>`}
],
terms:[
['Urea','The main nitrogen-containing waste of mammals, produced when proteins are broken down and excreted in urine.']
],
quiz:[
{q:'Did mulgaras need drinking water on a meat diet?',o:['Yes, daily','No','Only in winter','Only when breeding'],a:1,e:'Schmidt-Nielsen & Newsome (1962).'},
{q:'What waste does a meat diet produce in large amounts?',o:['Glucose','Urea','Fat','Salt only'],a:1,e:'It must be concentrated in urine.'},
{q:'Where do mulgaras store fat?',o:['Pouch','Tail','Cheeks','Feet'],a:1,e:'The tail thickens when fed well.'}
],
refs:[
'Schmidt-Nielsen, K. &amp; Newsome, A.E. (1962). Water balance in the mulgara (<i>Dasycercus cristicauda</i>), a carnivorous desert marsupial. <i>Australian Journal of Biological Sciences</i> 15: 683–689.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. New Holland, Sydney.'
]
});
