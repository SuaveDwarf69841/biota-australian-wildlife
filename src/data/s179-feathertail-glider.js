SPECIES.push({
id:'feathertail-glider',name:'Feathertail glider',sci:'Acrobates pygmaeus',group:'Marsupials',family:'Acrobatidae',
iucn:'Least Concern',epbc:'Not listed',
tagline:'The world\'s smallest gliding mammal, with a tail like a feather and feet that stick to glass.',
summary:'The feathertail glider is a tiny marsupial of the forests of eastern Australia, weighing about as much as a few sugar cubes. It glides between trees on a thin furry membrane, steering with a flat tail fringed by stiff hairs like a bird\'s feather. Its toe pads are so grippy that it can climb smooth bark and even glass. Rosenberg and Rose (1999) examined these pads under the microscope and showed how their grooved surface and moist secretions help them stick.',
stats:[['Mass','about 10–14 g'],['Glide','up to about 20 m'],['Tail','Flat, feather-like'],['Diet','Nectar, pollen, insects']],
range:[],
points:[[145.5,-17.2,'Atherton Tableland'],[152.5,-28.5,'NE New South Wales'],[150.3,-33.6,'Blue Mountains'],[145.5,-37.8,'Victoria']],
sections:[
{h:'A flying feather',figs:['glide'],html:`
<p>Between the elbows and knees stretches a thin, furry <span class="key">patagium</span>. When the glider leaps and spreads its limbs, this membrane acts like a small wing, letting it travel many metres between trees by <span class="key">gliding</span>. Its tail is flattened, with a row of stiff hairs along each side, giving it the shape of a feather. The tail helps steer and slow the glider just before it lands.</p>`},
{h:'Sticky feet',figs:['pads'],html:`
<p>Rosenberg and Rose (1999) found that the large pads on the feathertail\'s toes are covered in fine grooves and ridges, and that the skin releases moisture from glands. This allows <span class="key">wet adhesion</span>: a thin film of fluid between the pad and the surface creates suction-like grip, much like a wet finger on a window. This lets the glider run up smooth trunks and cling to leaves.</p>`},
{h:'Saving energy',html:`
<p>Being so small, a feathertail loses heat quickly. In cold weather or when food is scarce it can enter <span class="key">torpor</span>, letting its body temperature and metabolism drop for hours to save energy. It feeds on nectar, pollen and small insects, often in flowering eucalypts and banksias, and groups may share a leafy nest in a tree hollow.</p>`},
{h:'Adaptations at a glance',adapt:true,html:`<p>Grouped by level of organisation.</p>`}
],
adaptations:[
{type:'Structural',title:'Gliding membrane',text:'Spreads to form a wing.'},
{type:'Structural',title:'Feather-like tail',text:'Steers and brakes.'},
{type:'Structural',title:'Grooved toe pads',text:'Grip smooth surfaces.'},
{type:'Physiological',title:'Wet adhesion',text:'Moist secretions aid grip.'},
{type:'Physiological',title:'Torpor',text:'Saves energy in the cold.'},
{type:'Behavioural',title:'Shared nests',text:'Groups huddle for warmth.'}
],
diagrams:[
{id:'glide',title:'Gliding body plan',cap:'The patagium stretches between the limbs to form a lifting surface, and the flattened, hair-fringed tail steers. Schematic.',
svg:`<svg viewBox="0 0 600 200" role="img" aria-label="Feathertail glider body plan">
<path d="M200,60 L400,60 L380,140 L220,140 Z" class="blf"/>
<ellipse cx="300" cy="100" rx="40" ry="28" class="acf"/>
<rect x="290" y="140" width="20" height="50" rx="4" class="ocf"/>
<text x="300" y="105" class="a" text-anchor="middle">Body</text>
<text x="120" y="100" class="b" text-anchor="middle">Patagium</text>
<text x="450" y="175" class="o" text-anchor="middle">Feather-like tail</text>
<path class="ln" d="M160,100 L215,100 M380,175 L315,175"/>
</svg>`},
{id:'pads',title:'How the toe pads grip',cap:'Grooved pads hold a thin film of moisture against the surface, creating adhesion. Schematic, after Rosenberg &amp; Rose (1999).',
svg:`<svg viewBox="0 0 600 180" role="img" aria-label="Wet adhesion by toe pads">
<rect x="100" y="40" width="400" height="60" rx="30" class="blf"/>
<path class="ln" d="M150,100 L150,85 M200,100 L200,85 M250,100 L250,85 M300,100 L300,85 M350,100 L350,85 M400,100 L400,85 M450,100 L450,85"/>
<rect x="100" y="102" width="400" height="8" class="acf"/>
<rect x="60" y="112" width="480" height="20" class="ocf"/>
<text x="300" y="75" class="b" text-anchor="middle">Grooved toe pad</text>
<text x="300" y="155" class="o" text-anchor="middle">Smooth surface</text>
<text x="555" y="110" class="a" text-anchor="end">Fluid film</text>
</svg>`}
],
terms:[
['Volar pads','Pads on the underside of the hands and feet that help grip surfaces.']
],
quiz:[
{q:'What is the feathertail glider\'s tail used for?',o:['Holding food','Steering and braking in a glide','Digging','Storing fat'],a:1,e:'Its flat, hair-fringed shape works like a rudder.'},
{q:'How do its toe pads stick to smooth surfaces?',o:['Hooks','A thin film of moisture','Glue from the mouth','Magnetism'],a:1,e:'Wet adhesion, Rosenberg &amp; Rose (1999).'},
{q:'What does torpor help it do?',o:['Glide farther','Save energy in cold or lean times','Find mates','See at night'],a:1,e:'Body temperature drops to save energy.'}
],
refs:[
'Rosenberg, H.I. &amp; Rose, R. (1999). Volar adhesive pads of the feathertail glider, <i>Acrobates pygmaeus</i> (Marsupialia; Acrobatidae). <i>Canadian Journal of Zoology</i> 77: 233 onwards.',
'Van Dyck, S. &amp; Strahan, R. (eds) (2008). <i>The Mammals of Australia</i>, 3rd edn. Reed New Holland, Sydney.'
]
});
