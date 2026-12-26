// Science bank, written for the 2023 Primary Science syllabus (examined at PSLE from 2026).
// Row: [topic, tier 1-3, question, [correct, wrong, wrong, wrong], hint, why, table or circuit?]. Options are shuffled in the game.
{
const list=[
['living',1,'Which of these is a living thing?',['A mushroom on a log','A burning candle','A flowing river','A moving toy car'],'Living things grow, reproduce and respond to changes.','A mushroom is a fungus. It grows and reproduces. Fire, rivers and toys can move, but they are not alive.'],
['living',1,'A bat has fur and feeds its young with milk. Which group does it belong to?',['Mammals','Birds','Insects','Reptiles'],'Do not look at the wings. Look at the body covering and how it feeds its young.','Hair or fur, and milk for the young, are features of mammals. A bat is a mammal that can fly.'],
['living',2,'How are fungi different from green plants?',['Fungi cannot make their own food','Fungi do not need water','Fungi do not reproduce','Fungi are not living things'],'Think about what green plants do in sunlight.','Fungi have no chlorophyll, so they cannot make food. They take in food from other living or dead things.'],
['living',2,'Animal P has 6 legs and 3 body parts. Animal Q has 8 legs and 2 body parts. Which statement is correct?',['P is an insect but Q is not','Q is an insect but P is not','Both are insects','Neither is an insect'],'How many legs does every insect have?','Insects have 6 legs and 3 body parts. Q could be a spider, which is not an insect.'],
['living',3,'Two slices of bread are kept for five days. Slice X is moist. Slice Y is dried out completely first. Mould grows only on X. What does this show?',['Mould needs water to grow','Mould needs light to grow','Mould makes its own food','Mould grows best in cold places'],'What is the only thing that is different between X and Y?','Water is the only variable that was changed. So the result tells us only about water.'],
['living',3,'A pupil groups a duck, a penguin and an ostrich together. A bat is left out. What did the pupil use to group them?',['Whether they have feathers','Whether they can fly','Whether they can swim','Whether they have wings'],'Test each choice on all four animals.','A duck, a penguin and an ostrich all have feathers, and a bat does not. An ostrich cannot fly, and a bat does have wings.'],

['mater',1,'Which property makes glass suitable for a window?',['It lets most light through','It bends easily','It floats on water','It soaks up water'],'What do you want to do with a window?','Glass is transparent. It lets most light pass through, so we can see outside.'],
['mater',1,'Which material is best for the sole of a rain boot?',['Rubber','Paper','Cotton','Glass'],'It must keep water out and bend as you walk.','Rubber is waterproof and flexible.'],
['mater',2,'Equal strips of four materials each hold weights until they break. Which material is the strongest?',['Material S','Material P','Material Q','Material R'],'A stronger strip needs more weight to break it.','S held the most weight, 900 g, before it broke. So S is the strongest.',{head:['Material','P','Q','R','S'],rows:[['Weight needed to break it (g)',300,650,450,900]]}],
['mater',2,'A towel is made of cotton and not plastic. What is the best reason?',['Cotton absorbs water','Cotton is stronger than all plastics','Cotton is transparent','Cotton is waterproof'],'What is the job of a towel?','A towel must take in water from your skin. Cotton absorbs water and plastic does not.'],
['mater',3,'Ravi wants to find out which cloth absorbs the most water. Which of these must be different in each set-up?',['The type of cloth','The size of the cloth','The amount of water','The time in the water'],'In a fair test, change only the thing you want to find out about.','Only the type of cloth should change. Everything else is kept the same so that the test is fair.'],
['mater',3,'Material T is waterproof, sinks in water and does not break when bent. Which object could be made from T?',['A diving mask strap','A swimming float','A drinking glass','A bath towel'],'Check all three properties against each object.','A strap must bend and be waterproof, and it can sink. A float must float, a glass is stiff and a towel must absorb water.'],

['cycle',1,'What is the correct order of the life cycle of a butterfly?',['Egg, larva, pupa, adult','Egg, pupa, larva, adult','Egg, nymph, adult','Larva, egg, pupa, adult'],'The caterpillar comes before the resting stage.','A butterfly has four stages. The larva is the caterpillar, and it becomes a pupa before it is an adult.'],
['cycle',1,'Which animal has a young that looks like its adult?',['Chicken','Frog','Mosquito','Butterfly'],'Picture the young of each animal.','A chick looks like a small chicken. Tadpoles, mosquito larvae and caterpillars look very different from their adults.'],
['cycle',2,'At which stages does a mosquito live in water?',['Egg, larva and pupa','Larva only','Pupa and adult','Adult only'],'This is why we empty water from flower pot plates.','Mosquito eggs, larvae and pupae are all found in water. Only the adult flies. No still water means no new mosquitoes.'],
['cycle',2,'A seed starts to grow in the dark, in damp soil. Where does the young plant get its food before it has leaves?',['From the seed leaves','From the soil','From sunlight','From the water'],'Something is stored inside the seed.','Food is stored in the seed leaves. Once the plant has green leaves, it makes its own food.'],
['cycle',3,'Insect W took this many days in each stage. On which day after the egg was laid could it be a pupa?',['Day 12','Day 2','Day 7','Day 17'],'Add up the days for the stages before the pupa.','Egg: days 1 to 3. Larva: days 4 to 10. Pupa: days 11 to 15. So it is a pupa on day 12.',{head:['Stage','Egg','Larva','Pupa'],rows:[['Number of days',3,7,5]]}],
['cycle',3,'How is the life cycle of a frog different from that of a chicken?',['Its young lives in water and breathes with gills','It has four stages','It does not lay eggs','Its young looks like the adult'],'Both have three stages. Compare the young.','A tadpole lives in water and has gills. A chick lives on land and looks like the adult.'],

['magnet',1,'Which object will a magnet attract?',['A steel paper clip','A copper coin','An aluminium can','A plastic ruler'],'Not every metal is magnetic.','Iron, steel, nickel and cobalt are magnetic. Copper and aluminium are metals, but they are not magnetic.'],
['magnet',1,'The north poles of two magnets are brought close together. What happens?',['They repel','They attract','Nothing happens','They lose their magnetism'],'Think: like poles and unlike poles.','Like poles repel. Unlike poles attract.'],
['magnet',2,'Bar R is attracted to one end of a magnet and repelled by the other end. What is bar R?',['A magnet','An iron bar that is not a magnet','A copper bar','A wooden bar'],'What can a magnet do that plain iron cannot?','Only another magnet can be repelled. Plain iron is attracted to both ends.'],
['magnet',2,'Which part of a bar magnet picks up the most paper clips?',['The two ends','The middle','One end only','Every part is the same'],'Where are the poles?','A magnet is strongest at its two poles, which are at the ends.'],
['magnet',3,'An iron nail is stroked with a magnet in one direction. It then picks up some pins. How could it be made to pick up more pins?',['Stroke it more times in the same direction','Stroke it back and forth','Hammer the nail after stroking','Heat the nail after stroking'],'Which choice makes the magnetism stronger?','More strokes in one direction make the nail a stronger magnet. Hammering and heating weaken it.'],
['magnet',3,'A magnet still attracts a paper clip through a sheet of cardboard. What does this show?',['Magnetic force can pass through cardboard','Cardboard is a magnetic material','Cardboard makes a magnet stronger','The clip has become a permanent magnet'],'The cardboard is only in between.','Magnetic force can act through non-magnetic materials such as cardboard.'],

['plant',1,'Which part of a plant takes in water from the soil?',['Roots','Leaves','Flowers','Stem'],'It is usually underground.','Roots absorb water and mineral salts. They also hold the plant firmly in the ground.'],
['plant',1,'What is the main job of most leaves?',['To make food for the plant','To hold the plant in the soil','To take in water from the soil','To make seeds'],'Leaves are spread out to catch something.','Leaves catch light to make food.'],
['plant',2,'A white flower stands in blue-coloured water. After a day its petals turn blue. What does this show?',['Water moves up the stem to the petals','Petals make blue colouring','The flower makes food at night','Food moves down the stem'],'What carried the blue colouring?','Water-carrying tubes in the stem carry the coloured water up to every part of the plant.'],
['plant',2,'What do the food-carrying tubes in a plant do?',['Carry food from the leaves to all other parts','Carry water from the roots to the leaves','Carry food from the soil to the leaves','Carry oxygen from the roots to the flowers'],'Where is food made?','Food is made in the leaves and is carried to every part, including the roots.'],
['plant',3,'A ring of outer stem is cut away. This removes the food-carrying tubes but leaves the water-carrying tubes. After some weeks, what is likely to be seen?',['The stem swells just above the ring','The leaves wilt within one hour','The stem swells just below the ring','The leaves stop making food at once'],'Food travels down from the leaves. Where does it get stuck?','Food made in the leaves cannot pass the ring, so it collects above it. Water still reaches the leaves.'],
['plant',3,'Two similar plants stand in equal amounts of water with a layer of oil on top. Plant X has all its leaves. Plant Y has none. After two days, which is correct?',['The water level in X drops more','The water level in Y drops more','Both drop by the same amount','Neither water level drops'],'The oil stops evaporation. How else can water leave?','X takes in more water, because water is lost through its leaves. The oil makes sure that evaporation from the surface is not the cause.'],

['human',1,'Where does digestion begin?',['Mouth','Stomach','Small intestine','Large intestine'],'What happens to rice as you chew?','Teeth break food into small pieces, and saliva starts to digest it in the mouth.'],
['human',1,'Which organ pumps blood to all parts of the body?',['Heart','Lungs','Stomach','Brain'],'You can feel it beating.','The heart pumps blood through blood vessels to the whole body.'],
['human',2,'Where does digested food pass into the blood?',['Small intestine','Stomach','Large intestine','Gullet'],'It is a very long, narrow tube.','Digestion is completed in the small intestine. The digested food passes through its walls into the blood.'],
['human',2,'What is the main job of the large intestine?',['To absorb water from undigested food','To digest food completely','To pump blood','To mix food with saliva'],'What is left when food gets there?','The large intestine takes back water from undigested food.'],
['human',3,'The table shows the amount of undigested food in four parts of the digestive system after a meal is eaten. Which is most likely the small intestine?',['Part Z','Part W','Part X','Part Y'],'Digestion is completed there, so how much would be left when food leaves it?','Food passes along in order W, X, Y, Z. Digestion ends in the small intestine, so food leaving it has the least undigested food.',{head:['Part','W','X','Y','Z'],rows:[['Undigested food leaving it (units)',100,90,60,10]]}],
['human',3,'A small piece of food takes longer to digest than the same amount of food cut into many tiny pieces. Why?',['Tiny pieces have more surface touching the digestive juices','Tiny pieces are hotter','Tiny pieces weigh less in total','Tiny pieces do not need digestive juices'],'Think about how much of the food the juices can reach.','Cutting or chewing exposes more surface to digestive juices, so digestion is faster.'],

['matter',1,'Which of these is matter?',['Air','Light','Sound','Shadow'],'Matter takes up space and has mass.','Air has mass and takes up space. Light, sound and shadows do not.'],
['matter',1,'Which state of matter has a definite shape?',['Solid','Liquid','Gas','Both liquid and gas'],'Which one keeps its shape in any container?','A solid has a definite shape and a definite volume.'],
['matter',2,'100 cm³ of water is poured from a tall glass into a wide bowl. What changes?',['Its shape only','Its volume only','Its mass only','Its shape and its volume'],'Did any water leave or join?','A liquid takes the shape of its container, but its volume and mass stay the same.'],
['matter',2,'A football is already full of air. More air is pumped in and its size stays the same. What does this show about air?',['It can be compressed','It has no mass','It has a definite shape','It cannot take up space'],'More air fits into the same space.','A gas can be squeezed into a smaller space. The ball also becomes heavier, because air has mass.'],
['matter',3,'A stone is lowered into 50 cm³ of water in a measuring cylinder. The level rises to 72 cm³. A second stone is added and the level rises to 90 cm³. What is the volume of the second stone?',['18 cm³','22 cm³','40 cm³','90 cm³'],'Compare the level just before and just after the second stone.','90 − 72 = 18 cm³. The stone pushes up a volume of water equal to its own volume.'],
['matter',3,'An empty glass is pushed straight down into water, upside down. Water does not fill the glass. Why?',['Air inside the glass takes up space','The glass is waterproof','Water has no definite shape','Water is heavier than glass'],'Is the glass really empty?','The glass is full of air. Air takes up space, and it cannot escape, so water cannot fill the glass.'],

['light',1,'How do we see a book?',['Light bounces off the book into our eyes','Light leaves our eyes and hits the book','The book makes its own light','The book lets all light through'],'Does your eye give out light?','Light from a source hits the book and is reflected into our eyes.'],
['light',1,'Which of these gives out its own light?',['The Sun','The Moon','A mirror','A white wall'],'Which one would you still see with no other light?','The Sun is a light source. The Moon, mirrors and walls only reflect light.'],
['light',2,'A torch shines on a toy and makes a shadow on a wall. The toy is moved closer to the torch. What happens to the shadow?',['It becomes bigger','It becomes smaller','It stays the same','It disappears'],'Try it with your hand and a lamp.','Closer to the torch, the toy blocks more of the light, so the shadow is bigger.'],
['light',2,'A torch shines straight at three sheets in a row, then a wall. The sheets are clear plastic, tracing paper and cardboard, in that order. What is seen on the wall?',['A dark shadow','A bright patch','A coloured patch','A blurred picture of the torch'],'Can light get past the last sheet?','Cardboard blocks the light, so the wall behind it is in shadow. The sheets in front do not change that.'],
['light',3,'A light sensor is placed behind different numbers of tracing paper sheets. What is the best conclusion?',['More sheets let less light through','More sheets let more light through','The sheets give out light','One sheet blocks all the light'],'Look at how the reading changes as sheets are added.','The reading falls each time a sheet is added. So less light passes through more sheets.',{head:['Sheets','1','2','3','4'],rows:[['Light reading (units)',80,62,45,30]]}],
['light',3,'A cylinder, with circles at its two ends, is held in front of a torch. Which pair of shadows can it make?',['A circle and a rectangle','A circle and a triangle','A star and a rectangle','A triangle and a rectangle'],'Look at a drink can from the end, then from the side.','Light travels in straight lines. The end makes a circle and the side makes a rectangle.'],

['heat',1,'A metal spoon is left in hot soup. What happens to the spoon?',['It gains heat from the soup','It loses heat to the soup','It gains coldness from the air','Nothing happens'],'Heat flows from hotter to cooler.','The soup is hotter, so heat flows from the soup to the spoon.'],
['heat',1,'Which is the best conductor of heat?',['Copper','Wood','Plastic','Air'],'Pots are often made of this kind of material.','Metals such as copper are good conductors of heat. Wood, plastic and air are poor conductors.'],
['heat',2,'A metal chair and a wooden chair are in the same room. The metal chair feels colder. Why?',['Metal takes heat from your hand faster','Metal is at a lower temperature','Wood gives out coldness','Wood takes heat from your hand faster'],'Both have been in the room all day. Are their temperatures different?','Both are at room temperature. Metal is a better conductor, so your hand loses heat faster.'],
['heat',2,'The metal lid of a glass jar is stuck. Hot water is run over the lid and it opens easily. Why?',['The lid expanded when it gained heat','The lid contracted when it gained heat','The glass melted','The water made the lid lighter'],'What happens to most metals when they get hot?','The metal lid gains heat and expands, so it becomes slightly looser.'],
['heat',3,'Three cups hold the same amount of water at 80 °C. The table shows the temperature after 20 minutes. Which cup should be used to keep ice cream cold the longest?',['Cup L','Cup J','Cup K','Any of them'],'The best cup slows heat down in both directions.','L lost the least heat, so it is the poorest conductor. It will also slow down heat entering the ice cream.',{head:['Cup','J','K','L'],rows:[['Temperature after 20 min (°C)',48,55,67]]}],
['heat',3,'A cup of water at 60 °C and a bathtub of water at 60 °C are left to cool. Which statement is correct?',['The bathtub has more heat, at the same temperature','They have the same amount of heat','The cup has more heat','The bathtub is at a higher temperature'],'Heat and temperature are not the same thing.','Temperature tells how hot something is. More water at the same temperature holds more heat.'],

['repro',1,'What is pollination?',['Pollen moving from an anther to a stigma','Seeds moving away from the parent plant','A seed starting to grow','Pollen joining with a root'],'Bees and wind help with this.','Pollination is the transfer of pollen from the anther to the stigma.'],
['repro',1,'Which part of a flower develops into a fruit after fertilisation?',['Ovary','Petal','Anther','Stigma'],'It holds the ovules.','The ovary becomes the fruit. The ovules inside it become seeds.'],
['repro',2,'A fruit is light and has a wing-like part. How are its seeds most likely dispersed?',['By wind','By water','By animals','By splitting open'],'Think about what a wing does as it falls.','Wing-like parts keep the fruit in the air for longer, so wind can carry it further.'],
['repro',2,'In human reproduction, what is fertilisation?',['A sperm joining with an egg','A baby being born','An egg leaving the ovary','A baby growing in the womb'],'Two cells become one.','Fertilisation happens when a sperm fuses with an egg. The fertilised egg then develops in the womb.'],
['repro',3,'A flower has small, dull petals, no scent, and long feathery stigmas that hang outside. How is it most likely pollinated?',['By wind','By bees','By birds','By water'],'Would an insect notice it?','Feathery stigmas hanging outside catch pollen in the air. Insect-pollinated flowers are often bright or scented.'],
['repro',3,'The anthers of a flower are removed before they ripen. Bees still visit it from other flowers of the same kind. Can it form a fruit?',['Yes, pollen can come from another flower','No, it has no pollen of its own','No, the ovary was removed','Yes, no pollen is needed'],'Which part receives pollen, and is it still there?','The stigma and ovary are still there. Bees can bring pollen from other flowers, so fertilisation can still happen.'],

['water',1,'What is it called when water changes into water vapour below its boiling point?',['Evaporation','Condensation','Melting','Freezing'],'It is how wet clothes dry.','Evaporation can take place at any temperature. Boiling takes place only at the boiling point.'],
['water',1,'At what temperature does ice melt?',['0 °C','10 °C','37 °C','100 °C'],'It is the same as the freezing point of water.','Ice melts at 0 °C and water boils at 100 °C.'],
['water',2,'Water droplets form on the outside of a cold can. Where do they come from?',['Water vapour in the air','The drink inside the can','The metal of the can','Melted ice inside the can'],'Could water pass through metal?','Water vapour in the warmer air touches the cold can, loses heat and condenses into droplets.'],
['water',2,'Which change would make a wet shirt dry faster?',['Spreading it out','Folding it up','Moving it to a still, humid room','Putting it in a cooler place'],'More of the water should touch the air.','Spreading it out gives a larger exposed surface, so water evaporates faster.'],
['water',3,'Equal amounts of water were left in four places for three hours. Which pair shows how wind affects evaporation?',['A and B','A and C','B and C','B and D'],'Find two set-ups where only the wind is different.','A and B have the same surface and temperature. Only the wind is different, so the test is fair.',{head:['Set-up','A','B','C','D'],rows:[['Exposed surface (cm²)',50,50,80,80],['Temperature (°C)',30,30,30,35],['Wind','No','Yes','No','No']]}],
['water',3,'A beaker of ice is heated steadily until the water boils. During which times does the temperature stay the same?',['While ice melts and while water boils','Only while ice melts','Only while water boils','It rises all the time'],'What is the heat being used for as the state changes?','During a change of state, the heat gained is used to change the state. So the temperature stays at 0 °C, and later at 100 °C.'],

['breath',1,'Which gas makes up most of the air around us?',['Nitrogen','Oxygen','Carbon dioxide','Water vapour'],'It is not the gas our bodies need from the air.','Air is about 78% nitrogen and about 21% oxygen.'],
['breath',1,'Which organs do fish use to take in oxygen from water?',['Gills','Lungs','Fins','Scales'],'They are on the sides of the head.','Water flows over the gills, and dissolved oxygen passes into the blood.'],
['breath',2,'How is the air we breathe out different from the air we breathe in?',['It has more carbon dioxide and less oxygen','It has more oxygen and less carbon dioxide','It has no oxygen at all','It has more nitrogen and less water vapour'],'What does the body use up, and what does it give out?','The body takes in some oxygen and gives out carbon dioxide. Breathed-out air still has some oxygen in it.'],
['breath',2,'Why does your heart beat faster when you run?',['To send oxygen and digested food to your muscles faster','To make more blood','To digest food faster','To cool the lungs'],'What do hard-working muscles need more of?','Muscles need more energy, so blood must bring oxygen and digested food more quickly. It also removes carbon dioxide faster.'],
['breath',3,'Mei measured her heart rate. What is the best explanation for the reading at 10 minutes?',['Her body still needed extra oxygen after she stopped','Her heart had stopped beating faster at once','She started running again','Her lungs had stopped working'],'She stopped running at 5 minutes. Is she back to 80 yet?','After exercise, the heart rate falls slowly. The body still needs more oxygen and must remove extra carbon dioxide.',{head:['Time (min)','0','5 (stops running)','10','15'],rows:[['Beats per minute',80,140,105,81]]}],
['breath',3,'Blood vessel M carries blood from the lungs to the heart. Vessel N carries blood from the heart to the lungs. Which is correct?',['Blood in M has more oxygen than blood in N','Blood in N has more oxygen than blood in M','Both have the same amount of oxygen','Blood in M has more carbon dioxide than blood in N'],'What does the blood pick up in the lungs?','In the lungs, blood gains oxygen and gives up carbon dioxide. So blood that has just left the lungs is rich in oxygen.'],

['elec',1,'What must a circuit be for a bulb to light up?',['Closed','Open','Very long','Made of plastic'],'Electricity needs a full path.','Current flows only in a closed circuit, one with no gaps.'],
['elec',1,'Which object would complete the circuit and light the bulb when placed at the gap?',['A steel key','A rubber band','A wooden stick','A plastic straw'],'Which one conducts electricity?','Steel is a metal, and metals conduct electricity. The other objects are insulators.',{circuit:'gap'}],
['elec',2,'In this circuit, one bulb blows. What happens to the other bulb?',['It goes out','It stays lit','It gets brighter','It flickers and stays on'],'Is there still a closed path?','The bulbs are in series, so there is only one path. A blown bulb opens the circuit and all bulbs go out.',{circuit:'series'}],
['elec',2,'In this circuit, bulb 1 blows. What happens to bulb 2?',['It stays lit','It goes out','It blows too','It lights only if a battery is removed'],'Trace a path from the battery through bulb 2 only.','The bulbs are in parallel. Bulb 2 has its own closed path, so it stays lit.',{circuit:'parallel'}],
['elec',3,'All bulbs and batteries are identical. Which circuit has the brightest bulbs?',['2 batteries in series, 2 bulbs in parallel','2 batteries in series, 2 bulbs in series','1 battery, 2 bulbs in series','1 battery, 2 bulbs in parallel'],'More batteries in series help. How should the bulbs be arranged?','Two batteries in series give more electrical energy, and bulbs in parallel are brighter than bulbs in series.'],
['elec',3,'Why are the lights in a home connected in parallel?',['Each light can be switched on and off on its own','Less wire is needed','All lights go off if one blows','No switch is needed'],'What happens at home when just one bulb blows?','Each light has its own path. One light can be off, or blown, while the others stay on.'],

['photo',1,'Which gas do plants take in to make food?',['Carbon dioxide','Oxygen','Nitrogen','Hydrogen'],'It is a gas that we breathe out.','In photosynthesis, plants take in carbon dioxide and water, and they need light.'],
['photo',1,'Which substance in leaves traps light?',['Chlorophyll','Starch','Sugar','Water'],'It is green.','Chlorophyll is the green substance that traps light energy for photosynthesis.'],
['photo',2,'What does a plant produce during photosynthesis?',['Sugar and oxygen','Sugar and carbon dioxide','Water and carbon dioxide','Oxygen and water'],'One is food, and one is a gas that we need.','Plants use water, carbon dioxide and light energy to make sugar. They give out oxygen.'],
['photo',2,'When does a green plant carry out respiration?',['All the time','Only at night','Only in the day','Only when it has no water'],'Does a plant ever stop needing energy?','All living things respire all the time to release energy from food. Photosynthesis happens only when there is light.'],
['photo',3,'A water plant is placed at different distances from a lamp. What is the best conclusion?',['The nearer the lamp, the faster the photosynthesis','The nearer the lamp, the slower the photosynthesis','Light does not affect the plant','The plant makes no food at 40 cm'],'What gas is in the bubbles, and what makes it?','The bubbles contain oxygen from photosynthesis. More light gives more bubbles each minute.',{head:['Distance from lamp (cm)','10','20','30','40'],rows:[['Bubbles in 1 minute',32,21,12,6]]}],
['photo',3,'Part of a green leaf is covered with black paper. The plant is kept in the dark for two days, then placed in the sun. Which part of the leaf will have starch?',['Only the uncovered part','Only the covered part','The whole leaf','No part of the leaf'],'Which part received light?','The dark period uses up the starch already in the leaf. New food is made only where light reaches the leaf.'],

['energy',1,'What form of energy does a moving bus have?',['Kinetic energy','Potential energy only','Sound energy only','Light energy only'],'It is the energy of moving things.','Anything that is moving has kinetic energy.'],
['energy',1,'What is the main energy change in an electric kettle?',['Electrical to heat','Heat to electrical','Electrical to light','Kinetic to heat'],'What goes in through the plug? What do you want out?','The kettle changes electrical energy into heat energy to warm the water.'],
['energy',2,'A child sits still at the top of a slide, then slides down. What is the main energy change?',['Potential to kinetic','Kinetic to potential','Potential to electrical','Kinetic to light'],'Compare the height and the speed.','High up, the child has gravitational potential energy. It changes to kinetic energy on the way down, with some heat and sound.'],
['energy',2,'A wind-up toy car is wound and released. What is the main energy change as it starts to move?',['Potential energy in the spring to kinetic','Kinetic to potential energy in the spring','Electrical to kinetic','Light to kinetic'],'Where is the energy stored after winding?','The wound spring stores elastic potential energy. This changes into kinetic energy.'],
['energy',3,'The same marble is dropped into soft clay from different heights. What explains the results?',['A higher marble has more potential energy to change','A higher marble has more mass','A higher marble has less kinetic energy when it lands','The clay becomes softer each time'],'What does the marble have more of when it is higher?','At a greater height, the marble has more potential energy. More of it becomes kinetic energy, so the hole is deeper.',{head:['Height (cm)','20','40','60'],rows:[['Depth of hole (mm)',4,8,11]]}],
['energy',3,'How is the energy in a fried egg linked to the Sun?',['The Sun\'s energy passes from plants to the hen to the egg','The hen makes food from sunlight','The egg takes in sunlight through its shell','The Sun heats the egg inside the hen'],'What does a hen eat?','Plants make food using light from the Sun. The hen eats plants or grain, and some of that energy is stored in the egg.'],

['force',1,'Which force pulls a dropped ball to the ground?',['Gravitational force','Magnetic force','Frictional force','Elastic spring force'],'It acts on everything on Earth.','Gravity pulls all objects towards the Earth.'],
['force',1,'Which surface will slow down a sliding box the most?',['Rough carpet','Smooth ice','Polished tiles','A wet, soapy floor'],'Which one has the most friction?','A rough surface gives more friction, and friction acts against motion.'],
['force',2,'Why is oil added to a squeaky bicycle chain?',['To reduce friction','To increase friction','To make the chain heavier','To increase gravity'],'The chain should move smoothly.','Oil reduces friction between the moving parts. They move more easily and wear out more slowly.'],
['force',2,'Which of these can a force NOT do?',['Change the mass of an object','Change the speed of an object','Change the shape of an object','Change the direction of an object'],'Kick a ball in your mind. What changes, and what does not?','A force can move, stop, speed up, slow down, turn or change the shape of an object. The amount of matter stays the same.'],
['force',3,'Masses are hung on a spring. What will the length of the spring be with 250 g?',['20 cm','18 cm','22 cm','25 cm'],'How much longer does the spring get for every 100 g?','Each 100 g stretches the spring by 4 cm, so 50 g stretches it by 2 cm. 18 + 2 = 20 cm.',{head:['Mass (g)','0','100','200','300'],rows:[['Length of spring (cm)',10,14,18,22]]}],
['force',3,'A ball is thrown straight up. Ignoring air, which force acts on it while it is still rising?',['Gravitational force pulling it down','No force at all','An upward force from the hand','Friction pushing it up'],'Has the hand let go?','Once it leaves the hand, only gravity acts on it. Gravity slows the ball down, stops it and then pulls it back.'],

['env',1,'In the food chain grass → grasshopper → frog → snake, which is the producer?',['Grass','Grasshopper','Frog','Snake'],'It makes its own food.','A producer makes its own food. Food chains start with a producer.'],
['env',1,'What do decomposers do?',['Break down dead matter','Make food from sunlight','Hunt other animals','Pollinate flowers'],'Mushrooms and bacteria do this.','Decomposers break down dead plants and animals and return nutrients to the soil.'],
['env',2,'All the guppies in a pond make up a…',['population','community','habitat','food web'],'They are all the same kind of animal.','A population is a group of the same kind of organism living in one place. A community is made up of different populations.'],
['env',2,'A cactus has thin spines in place of broad leaves. How does this help it survive in a desert?',['It loses less water','It makes more food','It takes in more water from the air','It attracts more animals'],'What is hardest to find in a desert?','Spines have a small surface, so less water is lost. They also keep some animals away.'],
['env',3,'In a pond: water plants → tadpoles → fish → heron. Most of the fish are removed. What is most likely to happen first?',['Tadpoles increase and water plants decrease','Tadpoles decrease and water plants increase','Herons increase','Nothing changes'],'Who was eating the tadpoles?','With fewer fish, fewer tadpoles are eaten, so tadpoles increase. They then eat more of the water plants.'],
['env',3,'Which is a behavioural adaptation?',['Birds flying to a warmer place in winter','A polar bear having thick fur','A duck having webbed feet','A fish having gills'],'Is it something the animal does, or something it has?','Migrating is something an animal does. Fur, webbed feet and gills are body parts, so they are structural adaptations.'],
];

// One picture per question, in the same order as the list above.
const pics=`candle river mushroom toycar
bat
mushroom:Fungus | plant:Green_plant
animalP:P animalQ:Q
mouldy:X:_moist breaddry:Y:_dry
duck penguin ostrich | bat:left_out
window
boot
strip:P strip:Q strip:R strip:S
towel
cloth@1 cloth@2 cloth@3
sunk:Sinks bent:Bends
? > ? > ? > butterfly
frog mosquito chicken butterfly
mosquito pond
seedling
eggs:Egg > larva:Larva > pupa:Pupa
frog chicken
coin can clip ruler
magnets
magnet barR
magnet
nail
magnet board clip
plant
leaf
flowerblue
stem
ringed
cylleaf:X cylbare:Y
rice gut
runner
gut
gut
box@W > box@X > box@Y > box@Z
potato:One_piece potatoes:Many_pieces
lamp:Light drum:Sound balloon:Air shadow:Shadow
ice water balloon
tallglass > bowl
pump football
cyl@50:50_cm³ > cyl@72:72_cm³ > cyl@90:90_cm³
upglass
lamp book eye
moon mirror sun wall
torch toy screen
torch sheet@1:clear|plastic sheet@2:tracing|paper sheet@3:cardboard screen
torch sheet@2 sheet@2 sheet@2 sensor:sensor
torch tin
soup
block@#b9793f:Wood block@#d98a4b:Copper block@#a573d6:Plastic balloon:Air
chairm:Metal chairw:Wood
jar
hotcup:J hotcup:K hotcup:L
hotcup:60_°C tub:60_°C
bee flower
flower
wing
sperm
feather
bee flowercut:no_anthers
steamglass
icetherm
coldcan
shirt
tray@n:A tray@w:B tray:C tray:D
heatbeaker
airpie:Air
fish
lungs
runner heart
runner heart
loop
battery wire bulb
CIRCUIT
CIRCUIT
CIRCUIT
battery battery bulb bulb
house
sun plant + ?:gas
leaf
sun plant > ?
sun plant | moon plant
lamp bubbles
sun coverleaf
bus
kettle
slide
windup
marble
sun | hen | friedegg
dropball
pushbox
chain
kick
spring@0:0_g spring@100:100_g spring@200:200_g spring@300:300_g
throwball
grass > hopper > frog > snake
log
guppies
cactus
waterplant > tadpole > fish > heron
bear duck flock fish`.split('\n');

// "Name one": many right answers. Tiers 1 common, 2 clever, 3 rare are our own rating, not from other players.
const names=[
{id:'magnetic',pic:'magnet ?',topic:'magnet',q:'Name an everyday object, or a material, that a magnet can attract.',t:[['iron','steel','paper clip','paperclip','nail','iron nail','steel nail','magnet','fridge','refrigerator','fridge door'],['pin','needle','scissors','screw','steel spoon','key','steel key','bolt','spanner','safety pin','thumbtack','staple','steel ruler','fork','knife','spoon','hammer','car','iron filing','chain','bicycle chain'],['nickel','cobalt','magnetite','lodestone','iron oxide','neodymium']],no:{copper:'Copper is a metal, but it is not magnetic.',aluminium:'Aluminium is a metal, but it is not magnetic.',aluminum:'Aluminium is a metal, but it is not magnetic.',gold:'Gold is a metal, but it is not magnetic.',silver:'Silver is a metal, but it is not magnetic.',brass:'Brass is a metal, but it is not magnetic.',plastic:'Plastic is not magnetic.',wood:'Wood is not magnetic.',metal:'Only some metals are magnetic. Name one of them.'},why:'Iron, steel, nickel and cobalt are magnetic. Objects made of them are attracted to a magnet.'},
{id:'conductor',pic:'pan ?',topic:'heat',q:'Name a material that is a poor conductor of heat.',t:[['wood','plastic','air','styrofoam'],['rubber','cotton','wool','cloth','fabric','glass','paper','cardboard','ceramic','clay','porcelain','foam','polystyrene'],['cork','feather','fur','fibreglass','fiberglass','felt','silicone','vacuum','straw','bamboo','fat','blubber','leather','brick','sawdust']],no:{copper:'Copper is a very good conductor of heat.',iron:'Iron is a good conductor of heat.',steel:'Steel is a metal. Metals are good conductors.',metal:'Metals are good conductors of heat.',aluminium:'Aluminium is a good conductor of heat.',silver:'Silver is one of the best conductors of heat.',gold:'Gold is a good conductor of heat.'},why:'Poor conductors slow heat down. Many of them, such as wool and foam, trap air.'},
{id:'producer',pic:'sun > ?',topic:'env',q:'Name a producer you could find in Singapore.',t:[['grass','tree','plant','flower','rose','orchid'],['fern','rain tree','raintree','mango tree','coconut tree','coconut palm','palm tree','banana plant','banana tree','durian tree','hibiscus','bougainvillea','angsana','angsana tree','bamboo','moss','water lily','lily','lotus','sunflower','pandan','cactus','bush','shrub','kangkong','spinach'],['algae','alga','seaweed','mangrove','mangrove tree','seagrass','phytoplankton','hydrilla','duckweed','tembusu','tembusu tree','pitcher plant','yellow flame','frangipani','bird nest fern','staghorn fern','sea grape','mimosa','water hyacinth','ixora','saga tree','pong pong tree']],no:{mushroom:'A mushroom is a fungus. It cannot make its own food.',fungi:'Fungi cannot make their own food.',sun:'The Sun gives energy, but it is not a living thing.'},why:'Producers make their own food by photosynthesis. Trees, ferns, mosses and algae all count.'},
{id:'digest',pic:'rice gut',topic:'human',q:'Name a part of the human digestive system.',t:[['mouth','stomach'],['small intestine','large intestine','gullet','intestine','tongue','teeth','tooth'],['oesophagus','esophagus','anus','rectum','liver','pancreas','gall bladder','gallbladder','colon','salivary gland','duodenum','appendix','saliva gland']],no:{heart:'The heart is part of the circulatory system.',lung:'Lungs are part of the respiratory system.',kidney:'Kidneys clean the blood. They are not part of the digestive system.',brain:'The brain is part of the nervous system.',nose:'The nose is part of the respiratory system.'},why:'Food passes through the mouth, gullet, stomach, small intestine, large intestine and anus.'},
{id:'spores',pic:'spores ?',topic:'repro',q:'Name a living thing that reproduces by spores.',t:[['fern','mushroom'],['mould','mold','moss','bread mould','bread mold','yeast','fungi','fungus'],['bird nest fern','staghorn fern','toadstool','puffball','truffle','horsetail','bracket fungus','bracket fungi','liverwort','shiitake','shiitake mushroom','enoki','mildew','oyster mushroom','button mushroom','clubmoss']],no:{bacteria:'Bacteria reproduce by splitting in two.',grass:'Grass has flowers and seeds.',orchid:'Orchids have flowers and tiny seeds, not spores.',cactus:'Cacti have flowers and seeds.'},why:'Ferns, mosses and fungi such as mushrooms and mould reproduce by spores, not seeds.'},
{id:'threestage',pic:'eggs:Egg > ?:Young > ?:Adult',topic:'cycle',q:'Name an animal with a three-stage life cycle.',t:[['chicken','frog','cockroach'],['grasshopper','duck','toad','bird','cricket','dragonfly','hen','penguin','eagle','parrot','goose','pigeon','ostrich','mynah'],['praying mantis','mantis','termite','stick insect','cicada','aphid','bed bug','bedbug','damselfly','locust','katydid','earwig','newt','salamander','hornbill','owl']],no:{butterfly:'A butterfly has four stages: egg, larva, pupa, adult.',mosquito:'A mosquito has four stages: egg, larva, pupa, adult.',beetle:'A beetle has four stages: egg, larva, pupa, adult.','mealworm beetle':'It has four stages: egg, larva, pupa, adult.',moth:'A moth has four stages, like a butterfly.',housefly:'A housefly has four stages.',fly:'A housefly has four stages.',ant:'An ant has four stages.',bee:'A bee has four stages.',ladybird:'A ladybird has four stages.'},why:'Egg, young, adult is a three-stage cycle. Butterflies, beetles, bees and mosquitoes have four stages.'},
{id:'form',pic:'spark ?',topic:'energy',q:'Name a form of energy.',t:[['heat','light','sound'],['electrical','kinetic','electricity','electric','potential','movement'],['gravitational potential','elastic potential','chemical potential','chemical','nuclear','elastic','elastic potential','thermal','gravitational']],no:{battery:'A battery stores energy. Name the form of energy.',sun:'The Sun is a source of energy, not a form.',wind:'Wind is a source. Moving air has kinetic energy.',food:'Food stores energy. Name the form of energy.',force:'A force is a push or a pull, not a form of energy.'},strip:'energy',why:'Kinetic, potential, light, electrical, sound and heat energy are the forms in the syllabus.'},
{id:'insulator',pic:'battery wire ?',topic:'elec',q:'Name an electrical insulator.',t:[['plastic','rubber','wood'],['glass','paper','cloth','cotton','cardboard','ceramic','eraser','styrofoam','fabric','ruler','plastic ruler','rubber band','straw'],['cork','porcelain','wax','silk','wool','air','leather','clay','fibreglass','fiberglass','silicone','chalk','amber','feather','brick','nylon','polystyrene']],no:{graphite:'Graphite, in pencil lead, conducts electricity.','pencil lead':'Pencil lead is graphite, which conducts electricity.',copper:'Copper is a very good conductor.',water:'Tap water can conduct electricity. Keep it away from sockets!',steel:'Steel is a conductor.',iron:'Iron is a conductor.',aluminium:'Aluminium is a conductor.',metal:'Metals conduct electricity.'},why:'Insulators do not let electric current pass through easily. That is why wires are wrapped in plastic.'},
{id:'water-dispersed',pic:'seeds > ?',topic:'repro',q:'Name a plant whose seeds or fruits are dispersed by animals, wind, water or splitting. Be specific.',t:[['coconut','mango','papaya','apple','rambutan','durian','watermelon','tomato','orange','banana','grape','strawberry','cherry'],['lalang','dandelion','angsana','rubber','balsam','lotus','mimosa','love grass','lovegrass','shorea','guava','chilli','kapok','longan','lychee','jackfruit'],['pong pong','nipah','mangrove','tembusu','flame of the forest','african tulip','touch me not','okra','lady finger','ladys finger','cotton','burdock','sea almond','fig','mistletoe','tristellateia','saga','sandbox tree','maple','red mangrove','barringtonia','dipterocarp','acacia']],no:{fern:'Ferns have spores, not seeds.',mushroom:'Mushrooms are fungi. They have spores, not seeds.',moss:'Moss has spores, not seeds.'},strip:'tree|plant|fruit',why:'Coconut floats, lalang is carried by wind, balsam splits open, and mangoes are carried by animals.'},
{id:'evap',pic:'steamglass',topic:'water',q:'Name one thing that makes water evaporate faster.',t:[['heat','sun','sunlight','wind','fan','higher temperature','high temperature','hot weather','more heat','hotter','temperature'],['larger surface area','bigger surface area','large surface area','surface area','exposed surface area','larger exposed surface area','more surface area','spreading it out','hair dryer','hairdryer','stronger wind','more wind','moving air','wider container'],['low humidity','lower humidity','dry air','humidity','less humidity','dryer air','drier air','less water vapour in the air','dehumidifier']],no:{'high humidity':'More water vapour in the air slows evaporation down.',cold:'Cold slows evaporation down.',ice:'Cooling water slows evaporation down.',salt:'Salt does not make water evaporate faster.'},why:'Higher temperature, more wind, a larger exposed surface and drier air all speed up evaporation.'},
{id:'gas',pic:'clouds ?',topic:'breath',q:'Name a gas found in the air.',t:[['oxygen','carbon dioxide'],['nitrogen','water vapour','water vapor'],['argon','neon','helium','krypton','xenon','methane','hydrogen','ozone']],no:{air:'Air is a mixture. Name one of the gases in it.',steam:'Call it water vapour. Try typing that.',water:'Water is a liquid. What is it called as a gas?',cloud:'Clouds are tiny water droplets, not a gas.'},why:'Air is mostly nitrogen and oxygen, with small amounts of carbon dioxide, water vapour and other gases such as argon.'},
{id:'source',pic:'night eye',topic:'light',q:'Name something that gives out its own light.',t:[['sun','lamp','bulb','light bulb','torch','fire','candle','star'],['firefly','lightning','phone screen','television','tv','television screen','lava','firework','laser','led','traffic light','lighter','match','burning match','flame','handphone','computer screen','street lamp'],['glow worm','glowworm','anglerfish','jellyfish','aurora','meteor','glow stick','glowstick','neon sign','bioluminescent algae','plankton','lantern fish','shooting star','ember','spark','comb jelly']],no:{moon:'The Moon only reflects light from the Sun.',mirror:'A mirror only reflects light.',diamond:'A diamond only reflects and bends light.',eye:'Eyes take in light. They do not give it out.'},why:'A light source makes its own light. The Moon and mirrors only reflect it.'},
];

// Match typed words: ignore case, "a/an/the", plurals and one slip in longer words.
const norm=s=>s.toLowerCase().replace(/['’]/g,'').replace(/[^a-z ]/g,' ').replace(/\b(a|an|the|some)\b/g,' ').replace(/\s+/g,' ').trim();
const one=w=>w.replace(/ies$/,'y').replace(/([^s])s$/,'$1');
const near=(a,b)=>{if(a===b)return true;if(Math.min(a.length,b.length)<6||Math.abs(a.length-b.length)>1)return false;let i=0;while(a[i]===b[i]&&i<a.length)i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y||x===y.slice(1)||x.slice(1)===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))};
const match=(d,text)=>{const forms=[norm(text)];if(d.strip)forms.push(norm(text).replace(new RegExp(`\\b(${d.strip})s?\\b`,'g'),'').trim());
 for(const loose of [false,true])for(const f of forms){if(!f)continue;const g=one(f),eq=w=>loose?near(g,one(norm(w))):g===one(norm(w));
  for(const k in d.no||{})if(eq(k))return{tier:0,msg:d.no[k]};
  for(let i=2;i>=0;i--)if(d.t[i].some(eq))return{tier:i+1}}
 return null};
globalThis.GOK_SCI={title:'Science',topics:{living:'Living things',mater:'Materials',cycle:'Life cycles',magnet:'Magnets',plant:'Plant system',human:'Human body and digestion',matter:'Matter',light:'Light',heat:'Heat',repro:'Reproduction',water:'Water',breath:'Breathing and blood',elec:'Electricity',photo:'Photosynthesis',energy:'Energy conversion',force:'Forces',env:'Living together'},list,pics,names,match};
}
