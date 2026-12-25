import type { LifeCard, StatDelta, StoryIconType } from '../types/game';
import { SEASONS } from './chapters';

type CardTuple = [
  number, // year 1..20
  number, // season index 0..3
  StoryIconType,
  string,
  string,
  string,
  StatDelta,
  string,
  string,
  StatDelta,
  string,
  boolean?,
  string?,
  string?
];

const mk = (t: CardTuple): LifeCard => ({
  id: `y${t[0]}-s${t[1]}`,
  chapter: t[0] <= 10 ? 1 : 2,
  year: t[0],
  season: SEASONS[t[1]],
  icon: t[2],
  title: t[3],
  prompt: t[4],
  left: { label: t[5], delta: t[6], outcome: t[7], keepsake: t[12] },
  right: { label: t[8], delta: t[9], outcome: t[10], keepsake: t[13] },
  milestone: t[11],
});

// Chapter 1: First Steps (Years 1–10 · 40 unique seasonal choices)
const CH1: CardTuple[] = [
  [1, 0, 'nursery', 'First Big Giggle', 'A warm shaft of spring sun lands right on your toes. Everyone leans over the crib.', 'Kick the rattle', { joy: 10, vitality: 4, spark: -3 }, 'You kick the wooden rattle into low orbit and laugh.', 'Grab a thumb', { bond: 9, vitality: 5, joy: -2 }, 'A tiny grasp turns three adults into puddles.', true, 'Wooden Rattle'],
  [1, 1, 'toy', 'The Tower of Blocks', 'Four painted blocks stand impossibly tall on the woven rug.', 'Topple it loud', { joy: 9, spark: -4, vitality: 3 }, 'Timber! The crash earns a round of applause.', 'Add one more', { spark: 9, joy: 3, bond: -2 }, 'It leans like a brave little lighthouse.'],
  [1, 2, 'park', 'First Crisp Leaf', 'A scarlet maple leaf lands flat on your knitted cap in the stroller.', 'Inspect it closely', { spark: 8, joy: 5, vitality: -2 }, 'You turn the leaf over like a tiny scientist.', 'Wave at neighbors', { bond: 9, joy: 4, spark: -2 }, 'Every passing dog walker smiles back.'],
  [1, 3, 'home', 'Blanket Fort Weather', 'Rain drums gently on the nursery glass. Someone holds up a flannel sheet.', 'Peek-a-boo', { bond: 10, joy: 5, vitality: -3 }, 'You disappear and reappear seven glorious times.', 'Nap early', { vitality: 10, spark: -3, joy: 2 }, 'You drift into warm oatmeal-scented sleep.'],

  [2, 0, 'park', 'Dandelion Season', 'The meadow behind the fence is suddenly polka-dotted with yellow.', 'Chase a bee', { vitality: 7, joy: 6, bond: -5 }, 'You wobble very fast and tumble softly into clover.', 'Pick a bouquet', { bond: 9, joy: 5, vitality: -2 }, 'Three bent stems become a royal centerpiece.', false, 'Pressed Dandelion'],
  [2, 1, 'feast', 'Watermelon Chin', 'A giant red slice arrives on the picnic blanket, heavier than your elbow.', 'Dive straight in', { vitality: 7, joy: 9, bond: -3 }, 'Sticky juice reaches both eyebrows.', 'Share a bite', { bond: 10, vitality: 2, joy: 3 }, 'Grandpa accepts the soggy chunk with deep honor.'],
  [2, 2, 'pet', 'The Muddy Pup', 'A neighbor’s golden puppy sniffs your rubber boot with wild optimism.', 'Boop the nose', { joy: 10, bond: 4, vitality: -3 }, 'A wet kiss lands squarely on your cheek.', 'Hide behind knees', { vitality: 5, bond: 6, joy: -3 }, 'You watch safely until your grin wins out.'],
  [2, 3, 'nursery', 'First Snow Globe', 'Snowflakes hush the street outside while you shake a tiny glass hill.', 'Shake it nonstop', { joy: 8, spark: 6, vitality: -4 }, 'You stay up way past curfew watching the swirl.', 'Curl with a story', { bond: 9, vitality: 5, spark: -2 }, 'Two bears and a teapot lull you to sleep.'],

  [3, 0, 'craft', 'Wall Mural Idea', 'A fresh box of wax crayons meets a suspiciously blank hallway wall.', 'Draw a green sun', { spark: 11, joy: 7, bond: -6 }, 'Your hallway becomes briefly famous before soapy water arrives.', 'Use notebook paper', { spark: 6, bond: 7, joy: -2 }, 'It goes straight on the refrigerator door.'],
  [3, 1, 'park', 'The Giant Puddle', 'Last night’s storm left a mini ocean beside the porch steps.', 'Jump two-footed', { joy: 11, vitality: -4, spark: 2 }, 'Mud speckles your nose like summer freckles.', 'Sail a twig boat', { spark: 9, vitality: 3, bond: -2 }, 'Captain Twig clears the curb with flying colors.'],
  [3, 2, 'home', 'Pumpkin Teeth', 'Carving night smells like cinnamon and wet pumpkin seeds.', 'Name the pumpkin', { joy: 8, bond: 7, spark: -3 }, 'Sir Grin-a-Lot guards the front mat bravely.', 'Count every seed', { spark: 9, vitality: -3, joy: 3 }, 'You lose count at forty-two and invent “squillion.”'],
  [3, 3, 'toy', 'The Wooden Train', 'The track curves around the armchair, then disappears under the sofa.', 'Build a tunnel', { spark: 10, joy: 4, bond: -3 }, 'Cardboard engineering opens the Express Line.', 'Invite a passenger', { bond: 9, joy: 6, spark: -3 }, 'A plush rabbit rides first class all December.'],

  [4, 0, 'school', 'First Day Cubby', 'Preschool smells like paste, wooden blocks, and orange slices.', 'Say hello first', { bond: 10, joy: 6, vitality: -3 }, 'Within five minutes you share a blue truck with Sam.', 'Explore the easel', { spark: 10, joy: 4, bond: -3 }, 'You paint three blue clouds and a very round cat.'],
  [4, 1, 'park', 'Sprinkler Marathon', 'Someone turns on the lawn sprinkler right as the street hits golden heat.', 'Sprint through', { vitality: 9, joy: 9, spark: -4 }, 'You shriek loudly enough to alert the next county.', 'Guard the towels', { bond: 7, vitality: 3, joy: -3 }, 'You dry off every shivering runner like a coach.'],
  [4, 2, 'music', 'Pot-and-Spoon Band', 'Two wooden spoons and a soup pot sit unattended on the rug.', 'Play the loud solo', { joy: 10, spark: 6, bond: -5 }, 'The kitchen echoes like a tiny parade.', 'Learn a steady beat', { spark: 9, bond: 5, joy: -2 }, 'Everyone ends up clapping along at dinner.'],
  [4, 3, 'home', 'Paper Snowflakes', 'Safety scissors turn folded printer paper into lacy winter stars.', 'Hang twenty stars', { spark: 9, joy: 7, vitality: -4 }, 'Your bedroom looks like a quiet snow cave.', 'Tape one for Mom', { bond: 10, joy: 4, spark: -3 }, 'She wears the crooked paper crown to bed.'],

  [5, 0, 'bike', 'Training Wheels Off', 'The sidewalk stretches down the block like a runway.', 'Pedal fast', { vitality: 9, joy: 8, spark: -3 }, 'You wobble, shout, and somehow stay upright!', 'Go slow and steady', { spark: 6, bond: 7, vitality: -2 }, 'Two steadying hands cheer at every crack.'],
  [5, 1, 'travel', 'First Train Ride', 'Trees blur past the window while your ticket rests proudly in your pocket.', 'Press face to glass', { joy: 9, spark: 7, vitality: -3 }, 'You invent names for every passing cow.', 'Chat with conductor', { bond: 10, joy: 4, spark: -2 }, 'He punches a tiny star into your stub.', false, 'Star-Punched Ticket'],
  [5, 2, 'home', 'The Loose Tooth', 'Your front tooth wiggles like a tiny piano key before apple time.', 'Crunch an apple', { vitality: 6, joy: 9, bond: -2 }, 'Pop! A victorious gap joins your smile.', 'Wiggle politely', { bond: 7, spark: 4, joy: -2 }, 'It drops cleanly during bedtime reading.', true],
  [5, 3, 'star', 'First Constellation', 'The cold yard is quiet, and Orion marches brightly above the shed.', 'Learn the stars', { spark: 10, joy: 5, vitality: -4 }, 'You memorize the three bright belt buttons.', 'Wish on a cloud', { joy: 9, bond: 6, spark: -3 }, 'You whisper a secret wish for a puppy.'],

  [6, 0, 'school', 'Reading Aloud', 'Your finger tracks words across a picture book about a brave frog.', 'Act out the frog', { joy: 10, bond: 6, spark: -3 }, 'The whole circle bursts out laughing at your croak.', 'Read every word', { spark: 10, vitality: -2, joy: 3 }, 'You conquer “amphibian” without blinking.'],
  [6, 1, 'feast', 'Lemonade Stand', 'A hand-lettered sign hangs crookedly on an upturned milk crate.', 'Charge one smile', { bond: 11, joy: 8, spark: -4 }, 'The neighborhood lines up twice in one hour.', 'Keep tally carefully', { spark: 10, vitality: -3, joy: 4 }, 'You earn twelve shiny quarters and sticky knees.'],
  [6, 2, 'garden', 'Acorn Treasury', 'You discover sixty spotless acorns beneath the park oak.', 'Trade for marbles', { bond: 8, spark: 6, vitality: -2 }, 'A pocket full of swirls seals a playground pact.', 'Plant three behind shed', { spark: 8, vitality: 5, joy: -2 }, 'You mark each spot with a painted pebble.'],
  [6, 3, 'storm', 'Power Outage Night', 'A winter wind snaps a branch and every lamp blinks off together.', 'Shadow puppets', { joy: 10, bond: 8, spark: -3 }, 'A giant bunny dances across the living-room ceiling.', 'Help gather candles', { spark: 8, vitality: 4, bond: -2 }, 'You earn honorary flashlight captain duties.'],

  [7, 0, 'pet', 'Tadpole Jar', 'Three wiggly commas from the creek move into a porch jar.', 'Draw daily sketches', { spark: 10, joy: 6, vitality: -2 }, 'Your notebook chronicles tiny sprouting legs.', 'Release them back', { bond: 9, vitality: 5, spark: -2 }, 'They dart happily beneath the mossy bridge.'],
  [7, 1, 'park', 'Treehouse Blueprint', 'Scrap cedar boards rest behind the garage beside a crooked hammer.', 'Build the ladder', { spark: 10, vitality: 7, bond: -4 }, 'You scrape one knuckle and finish the climb.', 'Paint the sign', { joy: 10, bond: 6, spark: -3 }, '“No Rainclouds Allowed” hangs above the door.', false, 'Cedar Whistle'],
  [7, 2, 'music', 'Recital Jitters', 'The wooden stage feels twice as wide as your bedroom carpet.', 'Play it boldly', { spark: 9, joy: 8, vitality: -4 }, 'One funny sour note turns into a charming grin.', 'Focus on one seat', { bond: 9, spark: 5, joy: -2 }, 'You spot a proud thumbs-up in row three.'],
  [7, 3, 'toy', 'Cardboard Rocket', 'A refrigerator box begs to become the Moon Explorer.', 'Tape foil dials', { spark: 11, joy: 7, vitality: -3 }, 'Mission Control approves launch after cocoa.', 'Invite your friend', { bond: 10, joy: 6, spark: -3 }, 'Two astronauts fit tightly with three pillows.'],

  [8, 0, 'book', 'Library Card', 'A laminated card with your own signature slides across the desk.', 'Check out dragons', { joy: 10, spark: 7, vitality: -3 }, 'You read past midnight under a flashlight tent.', 'Check out maps', { spark: 10, bond: 3, joy: -2 }, 'You trace every river from bedroom to sea.', false, 'First Library Card'],
  [8, 1, 'park', 'Firefly Jar', 'Dusk turns the backyard grass into winking green lanterns.', 'Count and free', { joy: 10, vitality: 5, spark: -3 }, 'They spiral upward like slow sparks.', 'Race the neighbor', { vitality: 9, bond: 6, joy: -3 }, 'You trip on the hose and laugh anyway.'],
  [8, 2, 'school', 'Lost Lunchbox', 'Your prized red lunchbox vanishes before Thursday recess.', 'Share sandwiches', { bond: 10, joy: 5, spark: -3 }, 'Half a pear and pretzels forge a fast friendship.', 'Investigate calmly', { spark: 10, vitality: -3, joy: 2 }, 'You solve the mystery behind the coat rack.'],
  [8, 3, 'home', 'Baking Gingerbread', 'Flour dust turns your eyebrows briefly eighty years old.', 'Build a tall roof', { spark: 9, joy: 7, vitality: -3 }, 'The chimney leans like art; frosting holds firm.', 'Eat the gumdrops', { joy: 10, vitality: -5, bond: 4 }, 'Sugar buzz fuels two extra verses of jingle bells.'],

  [9, 0, 'craft', 'Paper Airplane Derby', 'Every kid on the block lines up on the top porch step.', 'Fold sleek darts', { spark: 10, vitality: 4, joy: -2 }, 'Yours clears the hydrangea bush into glory.', 'Fold funny loops', { joy: 10, bond: 6, spark: -3 }, 'It spirals back into your own cap.'],
  [9, 1, 'travel', 'Summer Camp Cabin', 'Pine needles crunch under sneakers miles from your usual bed.', 'Sing by the fire', { bond: 11, joy: 7, vitality: -4 }, 'You learn four chords and lose half your voice.', 'Learn knot tying', { spark: 10, vitality: 5, bond: -3 }, 'Your bowline knot refuses to slip even in rain.'],
  [9, 2, 'storm', 'Busted Bike Chain', 'Halfway home from soccer practice, the pedals spin empty.', 'Walk it together', { bond: 9, vitality: -3, joy: 6 }, 'You push bikes and trade bad jokes all mile.', 'Fix it greasy-handed', { spark: 11, vitality: 4, bond: -3 }, 'Black grease stripes prove you solved it yourself.'],
  [9, 3, 'home', 'Scrapbook Evening', 'Old snapshots spill across the sofa beside a tin of buttons.', 'Ask about Grandpa', { bond: 11, spark: 5, joy: -2 }, 'You hear the wild story of the runaway mule.', 'Make goofy captions', { joy: 10, spark: 6, bond: -2 }, 'Every cousin frames their page afterward.'],

  [10, 0, 'garden', 'Your First Sunflower', 'A single tall stem pushes above the tomato cage.', 'Measure every week', { spark: 10, vitality: 4, joy: -2 }, 'It wins tallest plant on Maple Street.', 'Save seeds to share', { bond: 10, joy: 5, spark: -2 }, 'Next spring, five yards glow yellow.'],
  [10, 1, 'park', 'Night Before Ten', 'You stay on the roof porch watching heat lightning blink over the hills.', 'Stay up laughing', { joy: 10, bond: 6, vitality: -4 }, 'You promise to never forget how tall summer feels.', 'Rest for the party', { vitality: 9, spark: 3, joy: -2 }, 'Morning cake hits twice as bright.'],
  [10, 2, 'school', 'Science Fair Volcano', 'Baking soda waits politely inside papier-mâché cliffs.', 'Double the vinegar', { joy: 11, spark: 5, vitality: -4 }, 'Foam reaches the ceiling tiles; judges cheer.', 'Add labeled diagrams', { spark: 11, bond: 3, joy: -2 }, 'A crisp blue ribbon rests beside your crater.'],
  [10, 3, 'letter', 'First Locked Diary', 'A tiny brass key closes around your very first ten years.', 'Write wild dreams', { spark: 10, joy: 8, vitality: -3 }, 'You promise to visit the lighthouse someday.', 'Write people you love', { bond: 11, joy: 6, spark: -2 }, 'You tape a leaf inside page one.', true, 'Tiny Brass Key'],
];

// Chapter 2: Growing Pains (Years 11–20 · 40 unique seasonal choices)
const CH2: CardTuple[] = [
  [11, 0, 'school', 'Middle School Lockers', 'Three numbers left-right-left guard a steel cave full of textbooks.', 'Memorize it fast', { spark: 9, vitality: 4, joy: -2 }, 'You crack it cleanly on try two.', 'Decorate the door', { joy: 9, bond: 6, spark: -2 }, 'Magnetic polaroids turn your hallway corner warm.'],
  [11, 1, 'bike', 'Coastal Hill Climb', 'The steepest hill past the bridge dares your gears.', 'Stand and sprint', { vitality: 10, joy: 7, spark: -3 }, 'Your calves howl, then the ocean breeze hits.', 'Coast with friends', { bond: 9, vitality: 4, joy: -2 }, 'Three riders reach the lookout laughing.'],
  [11, 2, 'music', 'Borrowed Headphones', 'A friend hands you one foam earbud behind the bleachers.', 'Trade mixtapes', { bond: 10, spark: 6, joy: -2 }, 'You discover your favorite band on track four.', 'Write your own lyrics', { spark: 10, joy: 6, bond: -3 }, 'Rhymes spill into your math margins.'],
  [11, 3, 'home', 'Snow Day Alert', 'The radio announces zero bells and twelve inches of quiet.', 'Build an igloo', { vitality: 9, joy: 8, spark: -4 }, 'Cold mittens, warm cheeks, fortress complete.', 'Marathon old movies', { joy: 9, bond: 6, vitality: -3 }, 'Popcorn bowls outnumber the pillows.'],

  [12, 0, 'craft', 'Wooden Go-Kart', 'Lawnmower wheels and a scrap door meet pure ambition.', 'Test the ramp', { vitality: -5, joy: 11, spark: 5 }, 'Airborne for half a second; immortal forever.', 'Tighten the brakes', { spark: 10, vitality: 5, joy: -3 }, 'It stops smoothly right before the rosebush.'],
  [12, 1, 'park', 'Blackberry Fingers', 'Wild brambles hide sweet ink-dark berries beside the tracks.', 'Eat half on site', { joy: 10, vitality: 6, spark: -3 }, 'Purple fingertips announce your afternoon.', 'Fill the whole pail', { bond: 10, spark: 4, joy: -2 }, 'Cobbler warms the whole block by sunset.'],
  [12, 2, 'school', 'Quiet Kid at Lunch', 'A new transfer student stares carefully at a folded napkin.', 'Pull up a chair', { bond: 12, joy: 5, spark: -2 }, 'You both hate peas; instant allies.', 'Lend a sketchbook', { spark: 8, bond: 8, joy: -2 }, 'They draw a dragon on the corner for you.'],
  [12, 3, 'book', 'Flashlight Fantasy', 'The hero stands at a misty bridge on page three hundred.', 'Finish it tonight', { spark: 10, joy: 8, vitality: -6 }, 'You greet dawn bleary-eyed and triumphant.', 'Bookmark at chapter nine', { vitality: 8, spark: 4, joy: -2 }, 'Rest makes tomorrow’s twist even sharper.'],

  [13, 0, 'heart', 'First Awkward Crush', 'Someone smiles in the hallway and suddenly gravity shifts sideways.', 'Write a funny note', { joy: 9, bond: 7, spark: -3 }, 'They laugh and save it inside their binder.', 'Play it way cool', { spark: 6, vitality: 4, joy: -3 }, 'You pretend to inspect a very interesting ceiling tile.'],
  [13, 1, 'travel', 'Lighthouse Detour', 'The bike path splits toward the salty red-and-white tower.', 'Climb every step', { vitality: 9, joy: 9, spark: -3 }, 'The whole bay glitters like foil paper.', 'Sketch the harbor', { spark: 10, joy: 5, vitality: -2 }, 'Seagulls critique your crooked horizon.', false, 'Harbor Sketch'],
  [13, 2, 'music', 'Garage Band Audition', 'An amp hums louder than good judgment beside a folded tarp.', 'Play drums hard', { joy: 10, vitality: 6, spark: -4 }, 'The garage door rattles in proud approval.', 'Manage the setlist', { spark: 10, bond: 5, joy: -2 }, 'You turn chaos into a real three-song show.'],
  [13, 3, 'storm', 'Flu Season Week', 'Hot lemon tea and wool socks replace Tuesday geometry.', 'Rest completely', { vitality: 11, spark: -3, joy: 3 }, 'Your fever breaks just before Friday soup.', 'Read comics in bed', { joy: 9, vitality: 5, spark: -2 }, 'Stacking issues heals half the boredom.'],

  [14, 0, 'school', 'Debate Club Dare', 'You must argue passionately that waffles outrank pancakes.', 'Bring wild humor', { joy: 10, bond: 7, spark: -3 }, 'The classroom crowns crispy pockets forever.', 'Use crisp logic', { spark: 11, bond: 3, joy: -2 }, 'Even the pancake captain nods reluctantly.'],
  [14, 1, 'feast', 'First Summer Job', 'The corner bakery pays in crisp bills and warm day-old buns.', 'Wake up at 5 AM', { spark: 11, vitality: -5, joy: 4 }, 'You learn the dignity of fresh flour mornings.', 'Befriend the regulars', { bond: 10, spark: 6, vitality: -2 }, 'Mrs. Alvarez teaches you her card tricks.'],
  [14, 2, 'pet', 'Stray Cat in Rain', 'A soggy tuxedo cat claims your porch mat like a leaseholder.', 'Adopt her immediately', { bond: 11, joy: 9, vitality: -4 }, 'Mittens purrs loud enough to vibrate your boots.', 'Find her owner first', { spark: 7, bond: 7, joy: -2 }, 'The whole street celebrates her reunion.', false, 'Brass Cat Bell'],
  [14, 3, 'star', 'Meteor Shower Roof', 'A blanket on the shed roof waits beneath icy clear air.', 'Stay past two', { joy: 11, spark: 6, vitality: -6 }, 'Eleven silver streaks cross the pine line.', 'Wake your sibling', { bond: 11, joy: 5, vitality: -3 }, 'Two thermoses make the cold feel gentle.'],

  [15, 0, 'craft', 'Darkroom Magic', 'Red safelight glows over a tray where paper slowly wakes up.', 'Print candid laughs', { bond: 9, spark: 9, joy: -2 }, 'Blurred smiles feel truer than posed portraits.', 'Shoot quiet landscapes', { spark: 11, joy: 5, vitality: -2 }, 'Fog on the pier looks like an old postcard.'],
  [15, 1, 'park', 'Late Dusk Swim', 'The quarry water holds the afternoon warmth like a blanket.', 'Cannonball off rock', { vitality: 8, joy: 10, spark: -4 }, 'The splash rings off the limestone cliffs.', 'Float watching clouds', { vitality: 10, spark: 3, joy: 4 }, 'Everything loud sinks quietly below your ears.'],
  [15, 2, 'heart', 'Honest Argument', 'A sharp sentence lingers awkwardly between you and your best friend.', 'Say sorry first', { bond: 12, vitality: 2, joy: -3 }, 'Relief tastes like root beer on the curb.', 'Write it out clearly', { spark: 8, bond: 7, joy: -2 }, 'Clear words mend what pride bruised.'],
  [15, 3, 'book', 'Midterm Crunch', 'Flashcards sprawl across the rug beside three cooling mugs.', 'Sleep at eleven', { vitality: 10, spark: 5, joy: -2 }, 'Fresh focus saves you on question twelve.', 'Study with classmates', { bond: 9, spark: 7, vitality: -4 }, 'Quiz games turn dry dates into inside jokes.'],

  [16, 0, 'bike', 'Borrowing the Sedan', 'A set of heavy car keys lands nervously in your palm.', 'Take the scenic loop', { joy: 10, spark: 6, vitality: -3 }, 'Windows down, radio bright, freedom unlocked.', 'Practice parallel park', { spark: 10, vitality: 4, joy: -3 }, 'Three smooth tries between orange cones.', true],
  [16, 1, 'music', 'Boardwalk Concert', 'String bulbs flicker above the wooden pier as guitars tune up.', 'Dance near the front', { joy: 12, vitality: -4, bond: 6 }, 'Sand fills your sneakers; zero regrets.', 'Hold the blankets', { bond: 9, vitality: 5, joy: -2 }, 'Your spot becomes the cozy base camp.'],
  [16, 2, 'home', 'Learning to Cook', 'The recipe says pinch of salt; your enthusiasm measures generously.', 'Try again calmly', { spark: 10, vitality: 5, joy: -2 }, 'Batch two earns seconds from everyone.', 'Order emergency pizza', { joy: 9, bond: 8, spark: -4 }, 'Shared laughter rescues burnt garlic bread.'],
  [16, 3, 'letter', 'Postcard from Abroad', 'A cousin sends bright blue stamps from a harbor far away.', 'Pin it above desk', { spark: 9, joy: 8, vitality: -2 }, 'You start saving loose coins in a pickle jar.', 'Write a four-pager', { bond: 10, spark: 5, joy: -2 }, 'Your envelope crosses oceans carrying home news.'],

  [17, 0, 'school', 'Senior Project', 'Your advisor asks what question actually keeps you awake.', 'Build something real', { spark: 12, vitality: -4, joy: 5 }, 'A solar weather vane clicks proudly on the roof.', 'Interview town elders', { bond: 11, spark: 7, vitality: -2 }, 'You record stories nobody had written down.'],
  [17, 1, 'travel', 'Midnight Diner', 'Neon hums over bottomless coffee and pancakes after the game.', 'Toast the night', { bond: 11, joy: 9, vitality: -4 }, 'Every vow sounds indestructible beside syrup.', 'Tip with spare bills', { bond: 8, spark: 6, vitality: -2 }, 'The waitress slides an extra cherry pie slice.'],
  [17, 2, 'craft', 'Fixing the Old Radio', 'Dusty copper coils hum behind a cracked walnut dial.', 'Replace the tube', { spark: 11, joy: 7, vitality: -3 }, 'Jazz swells warm through the attic rafters.', 'Ask Uncle for help', { bond: 10, spark: 6, joy: -2 }, 'Two afternoons turn static into music.'],
  [17, 3, 'heart', 'Saying Goodbye Gently', 'Someone you love prepares to move two states east.', 'Drive to the station', { bond: 11, joy: -3, spark: 5 }, 'One long hug outlasts the rolling whistle.', 'Swap playlists', { joy: 7, bond: 8, spark: -2 }, 'Songs shrink the miles between winters.'],

  [18, 0, 'school', 'Graduation Toss', 'Sunlight flashes off flat cardboard caps above the lawn.', 'Hug every teacher', { bond: 12, joy: 8, vitality: -3 }, 'Your gown pockets fill with handwritten notes.', 'Step toward the horizon', { spark: 10, joy: 7, vitality: -2 }, 'The road ahead looks wider than the whole map.', true, 'Tassel & Note'],
  [18, 1, 'travel', 'First Solo Bus Trip', 'One stuffed duffel bag sits politely across your knees.', 'Window seat sketchbook', { spark: 10, joy: 7, vitality: -2 }, 'Miles unwind like painted ribbon.', 'Swap snacks across aisle', { bond: 10, joy: 6, vitality: -3 }, 'A baker shares apricot turnovers before mile forty.'],
  [18, 2, 'home', 'Cheap Apartment Keys', 'The floorboards tilt slightly left, and the radiator whistles.', 'Paint it sunny cream', { spark: 10, joy: 8, vitality: -5 }, 'Two cans transform a box into a home.', 'Throw a floor picnic', { bond: 11, joy: 8, spark: -3 }, 'Takeout boxes become your very first table.'],
  [18, 3, 'feast', 'Noodle Economics', 'Rent paid cleanly, pantry holds three eggs and mystery sauce.', 'Learn stir-fry craft', { spark: 10, vitality: 7, joy: -2 }, 'Green onions change your whole semester.', 'Host potluck night', { bond: 11, joy: 7, vitality: -3 }, 'Four crowded stools turn meager food into a feast.'],

  [19, 0, 'book', 'Picking a Path', 'Two brochures sit side by side: safe harbor or wild craft.', 'Follow curiosity', { spark: 12, joy: 8, vitality: -4 }, 'You sign up with equal butterflies and grit.', 'Balance both carefully', { spark: 8, vitality: 6, bond: 3 }, 'Steady steps keep every door ajar.'],
  [19, 1, 'park', 'Rooftop Guitar', 'City lights twinkle below like dropped laundry pins.', 'Play loud chorus', { joy: 11, bond: 7, spark: -3 }, 'The building downstairs taps rhythm on a pipe.', 'Listen to the traffic', { vitality: 8, spark: 6, joy: -2 }, 'Quiet clarity settles in after midnight.'],
  [19, 2, 'storm', 'First Flat Tire', 'Rain pounds the highway shoulder right after dusk.', 'Change it yourself', { spark: 11, vitality: -5, joy: 5 }, 'Soaked cuffs, jack lowered, pride gleaming.', 'Call roadside kindness', { bond: 9, vitality: 5, spark: -2 }, 'A dry thermos waits inside the rescue truck.'],
  [19, 3, 'letter', 'Letter to Year 30', 'An envelope waits on your desk stamped ten winters forward.', 'Write big promises', { spark: 10, joy: 7, vitality: -2 }, 'You seal hope inside with bright tape.', 'Write gentle mercy', { bond: 10, joy: 7, spark: -2 }, '“Just keep laughing,” you scribble on line one.'],

  [20, 0, 'coffee', 'Morning Café Habit', 'Steam curls above the saucer right as the awning drops.', 'Tip the barista well', { bond: 9, joy: 7, spark: -2 }, 'Your name gets sketched beside a crooked heart.', 'Write three pages', { spark: 11, joy: 5, vitality: -2 }, 'Ink flows faster than the espresso cools.'],
  [20, 1, 'heart', 'Sunset Ferry Ride', 'Salt spray hits the railing as the skyline turns copper.', 'Stay out on deck', { joy: 10, bond: 8, vitality: -3 }, 'Laughter outruns the foghorn three times.', 'Dream quietly forward', { spark: 9, vitality: 6, joy: -2 }, 'You feel your twenties unlocking like a gate.'],
  [20, 2, 'craft', 'Thrift Store Chair', 'A wobbly wooden rocker begs for sandpaper and varnish.', 'Sand it to oak', { spark: 11, vitality: -3, joy: 7 }, 'Warm grain peeks out under three coats of old paint.', 'Drape a plaid throw', { joy: 9, bond: 5, vitality: 3 }, 'Cozy instantly beats perfection.'],
  [20, 3, 'dawn', 'Leaving Teens Behind', 'Twentieth winter snow falls quietly over your bicycle.', 'Toast the missteps', { joy: 11, bond: 7, spark: -3 }, 'Every wobble turned into balance.', 'Save a keepsake photo', { spark: 9, bond: 8, joy: -2 }, 'You tuck the polaroid inside your wallet.', true, 'Polaroid at Twenty'],
];

export const EARLY_CARDS: LifeCard[] = [...CH1, ...CH2].map(mk);
