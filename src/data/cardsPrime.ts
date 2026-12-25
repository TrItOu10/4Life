import type { LifeCard, StatDelta, StoryIconType } from '../types/game';
import { SEASONS } from './chapters';

type CardTuple = [
  number,
  number,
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
  chapter: t[0] <= 30 ? 3 : 4,
  year: t[0],
  season: SEASONS[t[1]],
  icon: t[2],
  title: t[3],
  prompt: t[4],
  left: { label: t[5], delta: t[6], outcome: t[7], keepsake: t[12] },
  right: { label: t[8], delta: t[9], outcome: t[10], keepsake: t[13] },
  milestone: t[11],
});

// Chapter 3: Open Roads (Years 21–30 · 40 unique seasonal choices)
const CH3: CardTuple[] = [
  [21, 0, 'travel', 'Night Train Ticket', 'A sleeper car rolls through pine valleys toward a city you barely know.', 'Stay in dining car', { bond: 10, joy: 7, vitality: -3 }, 'Strangers share tangerines and wild career advice.', 'Read under berth lamp', { spark: 10, vitality: 4, joy: -2 }, 'You arrive rested with three new ideas.'],
  [21, 1, 'coffee', 'Hillside Café Table', 'Sunlight spills across cobblestone streets outside your balcony.', 'Open a sketchpad', { spark: 11, joy: 7, vitality: -2 }, 'Awning stripes and espresso stains capture the hour.', 'Befriend the baker', { bond: 11, joy: 6, vitality: -2 }, 'Warm croissants appear whenever you wave.'],
  [21, 2, 'craft', 'First Real Interview', 'A borrowed blazer sits slightly wide across your shoulders.', 'Pitch a bold idea', { spark: 12, joy: 5, vitality: -4 }, 'They lean forward and ask when you can start.', 'Stay honest and calm', { bond: 9, spark: 7, vitality: -2 }, 'Trust earns a handshake before you reach the door.'],
  [21, 3, 'home', 'Radiator Symphony', 'December pipes clank like a polite brass orchestra.', 'Knit a draft snake', { spark: 8, vitality: 7, joy: 3 }, 'Warm ankles conquer January easily.', 'Invite friends for soup', { bond: 11, joy: 7, vitality: -3 }, 'Five bowls crowd the tiny coffee table.'],

  [22, 0, 'garden', 'Balcony Tomato Pots', 'Three stubborn sprouts chase morning sun above the street.', 'Water faithfully', { vitality: 8, spark: 6, joy: 3 }, 'July delivers six sweet cherry tomatoes.', 'Trade basil next door', { bond: 10, joy: 6, spark: -2 }, 'A neighbor swaps homemade pesto in return.'],
  [22, 1, 'park', 'Morning Run Club', 'Six sleepy joggers meet beneath the fountain at sunrise.', 'Keep up the pace', { vitality: 11, joy: 5, spark: -2 }, 'Endorphins turn Tuesday into Friday.', 'Walk-jog and chat', { bond: 10, vitality: 6, joy: -2 }, 'Post-run bagels become sacred ritual.'],
  [22, 2, 'music', 'Secondhand Turntable', 'A dusty crate holds twenty vinyl records and crackling warmth.', 'Spin rainy jazz', { joy: 10, spark: 6, vitality: -3 }, 'Your apartment gains instant cinema lighting.', 'Dance in socks', { vitality: 6, joy: 10, bond: -2 }, 'The floorboards bounce cheerfully below you.'],
  [22, 3, 'storm', 'Overdue Deadline', 'Fluorescent lights hum softly while half the floor heads home.', 'Sprint one hour', { spark: 10, vitality: -5, joy: -2 }, 'Clean work shipped; crash straight into pillows.', 'Ask for backup', { bond: 10, spark: 5, vitality: 2 }, 'Two minds fix the snag in twenty minutes.'],

  [23, 0, 'heart', 'Rainy Umbrella Share', 'Someone ducks under your awning while clouds unload sideways.', 'Walk them to corner', { bond: 12, joy: 9, vitality: -3 }, 'Two soggy sleeves lead to a three-hour tea.', 'Hand them your spare', { bond: 10, spark: 5, joy: -2 }, 'They return it Thursday tied with yellow ribbon.', false, 'Yellow Ribbon'],
  [23, 1, 'travel', 'Borrowed Tent Weekend', 'No signal bars, one crooked zipper, and towering pines.', 'Hike to the ridge', { vitality: 10, joy: 9, spark: -3 }, 'Cloud shadows glide across the lake like whales.', 'Cook cast-iron eggs', { bond: 10, vitality: 6, joy: -2 }, 'Pine smoke improves everything edible.'],
  [23, 2, 'book', 'Evening Workshop', 'A folding chair awaits in a pottery room smelling of river clay.', 'Throw a crooked mug', { spark: 10, joy: 9, vitality: -3 }, 'It leans affectionately toward the sugar bowl.', 'Learn clean trimming', { spark: 11, vitality: 2, joy: -2 }, 'Your third bowl actually rings like stoneware.'],
  [23, 3, 'feast', 'First Hosted Feast', 'Eight mismatches of forks stand ready for brave guests.', 'Cook a family recipe', { bond: 12, joy: 8, vitality: -4 }, 'Grandma’s garlic aroma fills the whole stairwell.', 'Let everyone build tacos', { joy: 11, bond: 7, spark: -3 }, 'Zero stress, maximum salsa laughter.'],

  [24, 0, 'craft', 'Side Project Spark', 'A notebook sketch won’t stop tapping your shoulder at midnight.', 'Launch a tiny draft', { spark: 12, joy: 7, vitality: -5 }, 'Seven strangers cheer—it actually works.', 'Guard your sleep', { vitality: 10, spark: 4, joy: -2 }, 'Morning edits save three hours of tangle.'],
  [24, 1, 'park', 'Pickup Softball League', 'Uniforms are plain tees and optimism runs taller than skill.', 'Slide for second', { vitality: 8, joy: 10, spark: -3 }, 'Dusty jeans, high-fives, unforgettable double.', 'Cheer from the fence', { bond: 10, vitality: 3, joy: -2 }, 'You organize the celebratory snow cones.'],
  [24, 2, 'letter', 'Cross-Country Call', 'Your parents wonder aloud if you’re eating enough greens.', 'Send real photos', { bond: 11, joy: 6, spark: -2 }, 'A framed snap lands on their hallway shelf.', 'Laugh about noodles', { joy: 9, bond: 8, vitality: -2 }, 'They mail a surprise crate of autumn apples.'],
  [24, 3, 'home', 'Thrifted Wool Coat', 'It smells faintly of cedar and fits like an old detective novel.', 'Tailor the hem', { spark: 9, vitality: 6, joy: -2 }, 'You stride through January wind unbothered.', 'Wear it oversized', { joy: 9, bond: 4, vitality: 4 }, 'Pocket room fits gloves, keys, and paperback.'],

  [25, 0, 'heart', 'Quarter-Century Toast', 'Twenty-five candles threaten the smoke detector happily.', 'Thank your circle', { bond: 12, joy: 9, spark: -3 }, 'Every chair around the table glows back.', 'Write three bold goals', { spark: 11, joy: 6, vitality: -2 }, 'You pin them cleanly beside your window.', true],
  [25, 1, 'travel', 'Coastal Road Trip', 'A borrowed hatchback hums south with cassette decks singing.', 'Stop at every diner', { joy: 11, bond: 7, vitality: -4 }, 'Pie scores beat mileage charts easily.', 'Camp under the lighthouse', { spark: 8, vitality: 7, bond: 4 }, 'Waves keep rhythm against the canvas wall.'],
  [25, 2, 'craft', 'Promotion Crossroads', 'More responsibility, taller desk, smaller evenings.', 'Accept the stretch', { spark: 12, vitality: -6, bond: -2 }, 'You step up quickly and earn fierce respect.', 'Negotiate balance', { vitality: 9, spark: 7, bond: 2 }, 'Fewer hours, cleaner mind, lasting craft.'],
  [25, 3, 'pet', 'Rescue Dog Eyes', 'A shaggy terrier rests one chin neatly on your sneaker.', 'Bring him home', { bond: 12, joy: 10, vitality: -4 }, 'Morning walks reshape every street you know.', 'Foster for winter', { spark: 7, bond: 9, joy: 4 }, 'You nurse him bright and find him a sunny porch.', false, 'Leather Collar Tag'],

  [26, 0, 'music', 'Tiny Living-Room Show', 'Twelve guests balance cushions around a borrowed acoustic guitar.', 'Play your quiet song', { spark: 10, joy: 8, bond: 4 }, 'Nobody breathes until the last fret fades.', 'Lead a sing-along', { bond: 12, joy: 9, spark: -3 }, 'The hallway echoes with cheerful harmony.'],
  [26, 1, 'garden', 'Community Plot', 'Ten square feet of heavy clay waits behind the library.', 'Grow sunflowers tall', { joy: 9, vitality: 6, spark: 3 }, 'Kids pause daily to measure against their elbows.', 'Grow sharing herbs', { bond: 10, vitality: 5, spark: 2 }, 'Neighbors leave tiny thank-you rocks at your gate.'],
  [26, 2, 'storm', 'Sudden Heartache', 'A chapter closes quietly over untouched coffee cups.', 'Call a true friend', { bond: 12, vitality: 3, joy: -4 }, 'Silence across town feels lighter than alone.', 'Walk till dusk clears', { vitality: 8, spark: 6, joy: -3 }, 'Cold air makes room for tomorrow’s breath.'],
  [26, 3, 'book', 'Long Winter Classic', 'Seven hundred pages wait patiently beside your reading lamp.', 'Read one chapter nightly', { spark: 10, vitality: 6, joy: 2 }, 'Steady pages beat frantic resolutions.', 'Join a book circle', { bond: 11, spark: 6, joy: -2 }, 'Wild debates outlast every kettle refill.'],

  [27, 0, 'craft', 'Teaching a Newcomer', 'A nervous rookie asks how the whole tricky system works.', 'Walk step by step', { bond: 10, spark: 8, vitality: -2 }, 'Watching their spark catch lights you up too.', 'Share your cheat sheet', { spark: 10, bond: 6, joy: -2 }, 'Your clean notes become office folklore.'],
  [27, 1, 'travel', 'Foreign Market Street', 'Lanterns swing over spice baskets and sizzling pans.', 'Try the mystery soup', { joy: 11, vitality: 4, spark: 4 }, 'Citrus and ginger wake up your entire palate.', 'Haggle with smiles', { bond: 10, joy: 7, spark: -2 }, 'You leave with linen cloth and two new friends.'],
  [27, 2, 'home', 'Patching the Ceiling', 'One tiny brown ring announces a roof needing attention.', 'Learn plasterwork', { spark: 10, vitality: 3, joy: 3 }, 'Smooth trowel passes feel unexpectedly zen.', 'Hire the neighbor', { bond: 9, spark: 4, vitality: 4 }, 'Local hands fix it fast and share pie.'],
  [27, 3, 'star', 'Solstice Bonfire', 'Breath turns white beside snapping applewood logs.', 'Let go of one worry', { joy: 10, vitality: 6, spark: -2 }, 'Sparks climb high and carry heaviness away.', 'Pass the cider ladle', { bond: 11, joy: 6, vitality: -2 }, 'Gloved hands huddle closer around the warmth.'],

  [28, 0, 'park', 'Marathon Whisper', 'A flyer offers a crisp autumn 10K through the valley.', 'Train faithfully', { vitality: 12, spark: 4, joy: -2 }, 'Your knees complain politely, then soar.', 'Volunteer at mile four', { bond: 11, joy: 7, vitality: 2 }, 'Handing cups feels like lifting rockets.'],
  [28, 1, 'heart', 'Saying Yes to Slow', 'A quiet afternoon arrives with zero errands scheduled.', 'Read on the porch', { vitality: 10, joy: 7, spark: -2 }, 'Time stretches generously like cat naps.', 'Visit your parents', { bond: 12, vitality: 2, joy: 4 }, 'Afternoon tea turns into old home videos.'],
  [28, 2, 'craft', 'Saving for Something Big', 'Two choices shine: shiny weekend splurge or quiet nest egg.', 'Build the cushion', { spark: 11, vitality: 4, joy: -4 }, 'Watching calm numbers grow quiets late-night static.', 'Take one short trip', { joy: 11, bond: 5, spark: -5 }, 'Salt air pays dividends no spreadsheet tracks.'],
  [28, 3, 'feast', 'Snowed-In Dumplings', 'Flour clouds the kitchen as snow seals the stoop.', 'Fold fifty together', { bond: 12, joy: 8, vitality: -3 }, 'Crooked pleats taste twice as glorious.', 'Freeze half for spring', { spark: 9, vitality: 6, joy: -2 }, 'Future you cheers on a tired Tuesday.'],

  [29, 0, 'letter', 'Finding Old Journal', 'Your teen handwriting promises to paint a mural and own a boat.', 'Smile and honor it', { joy: 10, spark: 7, vitality: -2 }, 'You buy watercolor pans that very afternoon.', 'Write a reply back', { bond: 9, spark: 9, joy: -2 }, '“We did softer and braver things than you guessed.”'],
  [29, 1, 'travel', 'Mountain Cabin Reset', 'Tall cedar trunks frame silence softer than wool.', 'No screens for 3 days', { vitality: 12, joy: 8, spark: -3 }, 'Your shoulders drop two full inches.', 'Fill a sketchbook', { spark: 11, joy: 7, vitality: -2 }, 'Pinecones and mist fill twelve pages.'],
  [29, 2, 'home', 'Packing Up the Twenties', 'Cardboard boxes wait beside memories of a dozen dinners.', 'Donate half cleanly', { spark: 10, vitality: 5, joy: -2 }, 'Lighter luggage feels strangely hopeful.', 'Keep the silly mugs', { joy: 10, bond: 7, spark: -3 }, 'Chipped ceramics carry too many jokes to drop.'],
  [29, 3, 'dawn', 'Opening the Year-19 Letter', 'You slice open the taped envelope promised ten winters ago.', 'Frame it on the wall', { joy: 11, bond: 7, spark: 3 }, 'Your younger laugh echoes right through the room.', 'Write Year 40 next', { spark: 11, joy: 6, bond: -2 }, 'New seal, fresh ink, steady hand.', true, 'Opened Letter'],

  [30, 0, 'heart', 'Turning Thirty Gently', 'Morning light feels slightly wiser and no less mischievous.', 'Host brunch in garden', { bond: 12, joy: 9, spark: -3 }, 'Old schoolmates and new neighbors swap stories.', 'Take a solo hike', { vitality: 11, spark: 6, joy: 2 }, 'The overlook welcomes your next decade wide.', true],
  [30, 1, 'craft', 'Turning Craft Serious', 'A real client offers to trust you with a flagship project.', 'Say yes bravely', { spark: 12, vitality: -5, joy: 6 }, 'Late sketches unlock your cleanest work yet.', 'Collaborate with friend', { bond: 11, spark: 8, vitality: -2 }, 'Two strengths double the joy of delivery.'],
  [30, 2, 'park', 'Autumn Bicycle Return', 'You dust off a teal bike hanging in the shed.', 'Ride down to the bay', { vitality: 10, joy: 9, spark: -3 }, 'The gears click faithfully like muscle memory.', 'Tune it for a kid', { bond: 11, joy: 6, spark: 2 }, 'Passing pedals along closes a sweet loop.'],
  [30, 3, 'star', 'Lantern Wish at Thirty', 'Warm glow rises slowly above the brick rooftops.', 'Toast steady growth', { bond: 9, joy: 9, spark: 3 }, 'You step warmly into your building years.', 'Rest early in flannel', { vitality: 11, joy: 5, spark: -2 }, 'Deep sleep feels like a quiet superpower.'],
];

// Chapter 4: Building Roots (Years 31–40 · 40 unique seasonal choices)
const CH4: CardTuple[] = [
  [31, 0, 'home', 'Blueprint on the Table', 'Pencil lines map out a bright kitchen window facing east.', 'Keep it cozy & bright', { spark: 10, vitality: 5, joy: 4 }, 'Morning sun becomes your favorite appliance.', 'Build a giant porch', { bond: 12, joy: 7, spark: -3 }, 'Two rockers wait for every passing neighbor.'],
  [31, 1, 'garden', 'Planting the Apple Tree', 'A skinny sapling stands nervously inside a fresh hole.', 'Stake it carefully', { spark: 9, vitality: 7, joy: 3 }, 'Deep roots shrug off August gusts.', 'Name it with laughter', { joy: 10, bond: 7, spark: -2 }, '“Sir Pippin” earns annual birthday ribbons.'],
  [31, 2, 'craft', 'Heavy Autumn Schedule', 'Meetings stack like pancakes from Monday till dusk.', 'Trim two commitments', { vitality: 11, spark: 5, joy: -2 }, 'White space returns to your calendar like air.', 'Power through cleanly', { spark: 11, vitality: -6, joy: -2 }, 'Everything ships, leaving one exhausted weekend.'],
  [31, 3, 'feast', 'Neighborhood Potluck', 'Snow gathers outside while mittens pile beside the door.', 'Make giant chili pot', { bond: 12, vitality: 4, joy: 4 }, 'Warm bowls knit six houses into one street.', 'Bring acoustic tunes', { joy: 11, bond: 7, spark: -3 }, 'Old ballads linger till the radiators cool.'],

  [32, 0, 'heart', 'Deepening Promises', 'Quiet trust settles in where butterflies once bounced.', 'Plan a surprise day', { bond: 12, joy: 9, spark: -3 }, 'Bakery stops and ferry rides steal Tuesday.', 'Talk through hard plans', { spark: 9, bond: 10, vitality: -3 }, 'Shared maps keep both compasses aligned.'],
  [32, 1, 'travel', 'Family Lake Week', 'Wooden dock boards creak warmly under barefoot mornings.', 'Teach kids to skip', { bond: 11, joy: 9, spark: -2 }, 'Four clean hops draw triumphant cheers.', 'Nap inside hammock', { vitality: 12, joy: 6, spark: -3 }, 'Loon calls fold gently across your afternoon.'],
  [32, 2, 'book', 'Evening Reading Hour', 'You trade scrolling screens for a worn armchair and tea.', 'Read biography', { spark: 10, vitality: 6, joy: 2 }, 'Old mistakes feel surprisingly comforting.', 'Read gentle fiction', { joy: 10, vitality: 6, spark: -2 }, 'You smile straight through chapter fourteen.'],
  [32, 3, 'storm', 'Frozen Pipe Emergency', 'A basement drip sings loudly on a sub-zero Friday.', 'Fix with wrench & grit', { spark: 11, vitality: -4, joy: 4 }, 'Towel triumph; dry floor before dinner.', 'Call a neighbor crew', { bond: 11, vitality: 4, spark: -2 }, 'Three helpers swap tools and hot cocoa.'],

  [33, 0, 'craft', 'Mentoring Young Hands', 'An apprentice eyes the workbench with wide, cautious hope.', 'Let them lead once', { bond: 11, spark: 7, joy: 3 }, 'One crooked cut turns into proud mastery.', 'Model steady patience', { spark: 10, bond: 7, vitality: -2 }, 'Precision clicks naturally without rushing.'],
  [33, 1, 'park', 'Summer Softball Encore', 'Your knees remember bases faster than your sprint does.', 'Play smart catcher', { vitality: 8, bond: 8, spark: 3 }, 'Strategy beats raw speed all July.', 'Bring frozen oranges', { joy: 11, bond: 8, vitality: -2 }, 'Team legend status secured forever.'],
  [33, 2, 'home', 'Attic Clean-Out Day', 'Boxes of cables, scarves, and old trophies claim the rafters.', 'Keep only treasures', { spark: 10, vitality: 5, joy: 2 }, 'Breathing room returns upstairs.', 'Host stoop swap', { bond: 12, joy: 7, spark: -2 }, 'Your old lamp brightens a student’s desk.'],
  [33, 3, 'coffee', 'Quiet Solstice Morning', 'Earliest sunrise shadows paint frost patterns across the glass.', 'Check in with yourself', { vitality: 9, spark: 7, joy: 4 }, 'Gratitude feels calm and unmistakable.', 'Write four thank-you cards', { bond: 12, joy: 6, spark: -2 }, 'Stamps carry warmth across snowy zip codes.'],

  [34, 0, 'garden', 'First Real Harvest', 'Radishes, peas, and bright carrots line the wooden porch.', 'Pickle the extras', { spark: 10, vitality: 6, joy: 2 }, 'Crunchy jars gleam proudly on pantry shelves.', 'Drop baskets on porches', { bond: 12, joy: 8, vitality: -2 }, 'You become the mysterious vegetable fairy.'],
  [34, 1, 'music', 'Backyard String Lights', 'Warm bulbs stretch from apple branch to garage eave.', 'Host twilight jam', { bond: 12, joy: 10, spark: -3 }, 'Fireflies match the chord changes.', 'Listen quietly outside', { vitality: 10, joy: 7, spark: -2 }, 'Cricket chorus wins best supporting act.'],
  [34, 2, 'storm', 'Doctor Check-Up Reminder', 'Your calendar politely nudges you to inspect the engine.', 'Go and build habits', { vitality: 12, spark: 4, joy: -2 }, 'Early walks and greens add spring to your step.', 'Add stretching mornings', { vitality: 10, spark: 5, joy: 2 }, 'Ten quiet minutes cure stiff shoulders.'],
  [34, 3, 'letter', 'Heirloom Recipe Book', 'Spotted index cards curl softly inside an old tin box.', 'Type & print copies', { bond: 12, spark: 9, joy: -3 }, 'Cousins treasure every scribbled margin note.', 'Bake the forgotten cake', { joy: 11, vitality: -3, bond: 7 }, 'Cardamom scent summons instant childhood.'],

  [35, 0, 'craft', 'Mid-Career Leap', 'A smaller, truer craft calls across the hall.', 'Follow the honest work', { spark: 12, joy: 8, vitality: -4 }, 'Purpose returns bright and unmistakable.', 'Build a bridge slowly', { spark: 8, vitality: 7, bond: 3 }, 'Steady steps keep home peaceful while growing.', true],
  [35, 1, 'travel', 'Desert Starry Road', 'Red rock canyons turn violet right after sunset.', 'Pull over for silence', { joy: 11, vitality: 7, spark: -2 }, 'The Milky Way drapes clearly ridge to ridge.', 'Photograph the arch', { spark: 11, joy: 6, vitality: -2 }, 'Amber light frames your favorite print.', false, 'Canyon Postcard'],
  [35, 2, 'home', 'Fresh Coat of Paint', 'Sage green or warm buttercream waits on two test patches.', 'Choose warm buttercream', { joy: 9, vitality: 5, spark: 2 }, 'November afternoons suddenly feel brighter.', 'Invite painting help', { bond: 11, joy: 8, spark: -3 }, 'Roller splatters become happy kitchen lore.'],
  [35, 3, 'pet', 'Senior Dog’s Slow Walk', 'Grey whiskers sniff every lamppost twice as thoughtfully.', 'Match his gentle pace', { bond: 12, vitality: 6, joy: 4 }, 'You notice winter sparrows you used to pass.', 'Carry extra treats', { joy: 10, bond: 8, vitality: -2 }, 'Tail thumps warm the whole snowy lane.'],

  [36, 0, 'park', 'Teaching Bicycle Balance', 'Tiny sneakers hover bravely above the grass.', 'Run alongside smiling', { bond: 12, vitality: 5, joy: 6 }, 'The exact moment you let go feels timeless.', 'Build a soft chalk course', { spark: 10, joy: 7, vitality: -2 }, 'Turns and bells earn cheering chalk medals.'],
  [36, 1, 'feast', 'Block Ice-Cream Social', 'Cranked peach ice cream drips faster than summer grins.', 'Turn the heavy crank', { vitality: 8, bond: 8, spark: -2 }, 'Arms burn happily; first scoop tastes royal.', 'Hand out napkins', { bond: 11, joy: 7, vitality: -2 }, 'Every sticky face earns a gentle laugh.'],
  [36, 2, 'book', 'Rebuilding a Shelf', 'Paperbacks lean dangerously across sagging pine boards.', 'Joinery with dowels', { spark: 12, vitality: -2, joy: 6 }, 'Sturdy shelves ready for forty more winters.', 'Sort by memory', { joy: 10, bond: 6, spark: -2 }, 'Every row recalls where you stood when reading.'],
  [36, 3, 'storm', 'Unexpected Bill', 'A car repair invoice lands stubbornly on the kitchen mat.', 'Trim luxuries calmly', { spark: 10, vitality: 3, joy: -4 }, 'Home dinners turn budget resets cozy.', 'Pick up weekend craft', { spark: 11, vitality: -4, joy: 3 }, 'Repaired cabinets pay for new brakes cleanly.'],

  [37, 0, 'heart', 'Listening Without Fixing', 'A dear friend needs a quiet porch, not clever advice.', 'Just sit and listen', { bond: 13, joy: 4, vitality: -2 }, 'Your steady silence gives them room to breathe.', 'Bring warm cardamom tea', { bond: 11, vitality: 5, joy: 2 }, 'Two mugs thaw a heavy afternoon.'],
  [37, 1, 'garden', 'Bee Hotel Carpentry', 'Scraps of hollow bamboo wait by your shed vice.', 'Drill clean tunnels', { spark: 10, vitality: 5, joy: 4 }, 'Pollinators fill the garden with gentle hum.', 'Paint tiny wildflowers', { joy: 10, bond: 6, spark: -2 }, 'Kids stop by every morning to peek inside.'],
  [37, 2, 'music', 'Returning to the Piano', 'Keys gather quiet dust beside family portraits.', 'Practice ten minutes', { spark: 10, joy: 8, vitality: -2 }, 'Rusty fingers remember old lullabies fast.', 'Play duets badly', { bond: 11, joy: 10, spark: -2 }, 'Wrong notes spark the best laughter of autumn.'],
  [37, 3, 'coffee', 'Winter Soup Kettle', 'Stock simmers lazily while frost climbs the pane.', 'Share jars next door', { bond: 12, joy: 7, spark: -2 }, 'Returned jars arrive filled with shortbread.', 'Eat slowly by lamp', { vitality: 11, joy: 5, spark: -2 }, 'Simple broth resets a tired week.'],

  [38, 0, 'travel', 'Slow Train Along Sea', 'A weekend ticket trades rush for saltwater vistas.', 'Read by the window', { vitality: 10, joy: 7, spark: 3 }, 'Surf curls white beneath stone viaducts.', 'Sketch fellow riders', { spark: 11, bond: 5, joy: 2 }, 'You gift a charcoal grin to an amazed couple.'],
  [38, 1, 'park', 'Summer Fireflies Again', 'Twilight fields blink softly just like age eight.', 'Show the young ones', { bond: 12, joy: 10, spark: -2 }, 'Magic multiplies every time it is shared.', 'Sit quietly on quilt', { vitality: 10, joy: 7, spark: -2 }, 'Warm night air wraps around your ankles.'],
  [38, 2, 'craft', 'Restoring Old Photos', 'Faded corners brighten under patient scanning light.', 'Print a wall gallery', { bond: 11, spark: 8, joy: 2 }, 'The hallway holds four generations smiling.', 'Share digital albums', { spark: 10, bond: 7, joy: -2 }, 'Distant cousins reconnect overnight.'],
  [38, 3, 'home', 'Leaky Gutter Wisdom', 'Autumn needles clog the porch downspout smoothly.', 'Clear it before frost', { vitality: 7, spark: 8, joy: -2 }, 'Winter icicles stay small and polite.', 'Ask a helper to spot', { bond: 10, vitality: 5, spark: -2 }, 'Two laughs make ladder chores brisk and safe.'],

  [39, 0, 'heart', 'Forgiving Old Mistakes', 'A decade-old regret knocks lightly during spring cleaning.', 'Set it down gently', { vitality: 9, joy: 10, bond: 3 }, 'Forgiveness clears more space than throwing boxes.', 'Reach out warmly', { bond: 12, joy: 6, spark: -2 }, 'An honest note softens both memories.'],
  [39, 1, 'park', 'Hilltop Sunrise Walk', 'Pink clouds lift behind the town water tower.', 'Keep a steady stride', { vitality: 12, joy: 6, spark: -2 }, 'Your breath warms calmly in morning mist.', 'Bring two coffees', { bond: 11, joy: 8, spark: -2 }, 'Quiet summits deepen every conversation.'],
  [39, 2, 'book', 'Notebook Volume Four', 'Fresh cream pages wait for the second half of life.', 'List simple joys', { joy: 10, spark: 7, vitality: -2 }, 'Warm socks and crisp pears top page one.', 'Sketch dream cottage', { spark: 11, joy: 7, vitality: -2 }, 'A porch swing appears in every drawing.'],
  [39, 3, 'dawn', 'Opening the Year-29 Letter', 'You gently unfold ink ten years weathered.', 'Laugh at old worries', { joy: 11, vitality: 5, bond: 3 }, 'Most storms passed without leaving scars.', 'Write to Year 50', { spark: 11, bond: 6, joy: -2 }, 'You ask if the apple tree grew tall.', true, 'Apple-Tree Letter'],

  [40, 0, 'feast', 'Halfway Celebration', 'Forty bright lanterns dangle above the porch table.', 'Toast every chapter', { bond: 12, joy: 10, spark: -2 }, 'Halfway feels surprisingly like just warming up.', 'Thank your steady body', { vitality: 11, joy: 6, spark: 2 }, 'You take tomorrow slow and smiling.', true],
  [40, 1, 'garden', 'First Bucket of Apples', 'Sir Pippin delivers twelve crisp, blushing treasures.', 'Bake rustic galette', { joy: 10, bond: 9, spark: 2 }, 'Cinnamon perfume drifts across the whole block.', 'Press fresh cider', { vitality: 8, spark: 7, bond: 4 }, 'Sweet amber cups toast ten years of roots.'],
  [40, 2, 'craft', 'Designing Less Noise', 'You politely decline the loud rush for truer work.', 'Simplify the studio', { spark: 11, vitality: 6, joy: 2 }, 'Calm tools yield your proudest craft.', 'Take an art workshop', { joy: 10, spark: 8, vitality: -2 }, 'Fresh watercolor washes wake up your fingers.'],
  [40, 3, 'star', 'Clear Midlife Sky', 'Stars sparkle cleanly above chimneys humming with cedar.', 'Smile into the cold', { joy: 10, vitality: 6, spark: 2 }, 'You feel wide awake inside your own story.', 'Step inside to hearth', { bond: 11, vitality: 5, joy: 2 }, 'Warm light holds every seat you love.'],
];

export const PRIME_CARDS: LifeCard[] = [...CH3, ...CH4].map(mk);
