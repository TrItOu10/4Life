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
  chapter: t[0] <= 50 ? 5 : 6,
  year: t[0],
  season: SEASONS[t[1]],
  icon: t[2],
  title: t[3],
  prompt: t[4],
  left: { label: t[5], delta: t[6], outcome: t[7], keepsake: t[12] },
  right: { label: t[8], delta: t[9], outcome: t[10], keepsake: t[13] },
  milestone: t[11],
});

// Chapter 5: The Long Summer (Years 41–50 · 40 unique seasonal choices)
const CH5: CardTuple[] = [
  [41, 0, 'garden', 'Stone Stepping Path', 'Flat river stones wait beside wheelbarrows of warm sand.', 'Set each by eye', { spark: 10, vitality: 6, joy: 3 }, 'A gentle curve leads directly to the apple tree.', 'Add moss between cracks', { joy: 10, vitality: 5, bond: 2 }, 'Every rain turns the path velvety emerald.'],
  [41, 1, 'travel', 'Coastal Cottage Swap', 'A week in someone else’s seaside library smells of cedar.', 'Walk the tide pools', { vitality: 11, joy: 8, spark: -2 }, 'Tiny orange sea stars twinkle beneath clear ripples.', 'Read forgotten novels', { spark: 10, joy: 7, vitality: -2 }, 'Marginal notes feel like meeting a kind ghost.'],
  [41, 2, 'craft', 'Sharing Old Blueprints', 'Young builders ask for your honest shortcuts and warnings.', 'Host Saturday clinic', { bond: 11, spark: 9, vitality: -3 }, 'Three shaky sheds graduate to weatherproof.', 'Write a field guide', { spark: 12, vitality: -2, joy: 4 }, 'Pocket-sized wisdom travels farther than speeches.'],
  [41, 3, 'home', 'Silver Hair Debut', 'One crisp silver strand catches the bathroom lamp light.', 'Salute it proudly', { joy: 10, vitality: 5, bond: 3 }, 'Earned wisdom wears a subtle shimmer.', 'Laugh over coffee', { bond: 10, joy: 8, vitality: -2 }, 'Everyone jokes about joining the wizard guild.'],

  [42, 0, 'park', 'Slow Morning Cycling', 'The trail along the creek blooms white with dogwood.', 'Coast gently downstream', { vitality: 11, joy: 8, spark: -2 }, 'Herons lift gracefully past your handlebars.', 'Stop at every bridge', { spark: 9, joy: 7, vitality: 2 }, 'Minnows scatter beneath your sunlit shadow.'],
  [42, 1, 'feast', 'Backyard Pizza Oven', 'Clay bricks hold glowing oak embers under twilight.', 'Bake blistered basil', { joy: 11, bond: 8, spark: -2 }, 'Crisp edges earn hushed reverent silence.', 'Let guests top wildly', { bond: 12, joy: 9, spark: -3 }, 'Peach-and-rosemary unexpectedly steals the crown.'],
  [42, 2, 'book', 'Re-reading Favorites', 'A dog-eared paperback from age twelve surprises you deeply.', 'Marvel at new layers', { spark: 10, joy: 8, vitality: -2 }, 'Same sentences, brand-new gentle meaning.', 'Gift it to a kid', { bond: 12, joy: 6, spark: -2 }, 'The story hops cleanly to its next imagination.'],
  [42, 3, 'storm', 'Caregiving Season', 'Older hands need steady rides and softer schedules.', 'Show up patiently', { bond: 13, vitality: -4, joy: 3 }, 'Shared quiet afternoons become priceless gold.', 'Organize helper shifts', { spark: 9, bond: 10, vitality: 3 }, 'Many shoulders keep every winter gentler.'],

  [43, 0, 'coffee', 'Birdfeeder Morning', 'Cardinals discover your window ledge like a cozy tavern.', 'Sketch every visitor', { spark: 11, joy: 7, vitality: -2 }, 'You learn the cheeky blue jay’s exact schedule.', 'Upgrade the seed mix', { joy: 10, vitality: 5, bond: 2 }, 'Goldfinches arrive like confetti in rain.'],
  [43, 1, 'music', 'Festival Lawn Blanket', 'Brass horns bounce across a green hillside at sunset.', 'Clap barefoot', { joy: 11, bond: 7, vitality: -2 }, 'Warm grass reminds you of age fourteen.', 'Swap snacks nearby', { bond: 11, joy: 7, spark: -2 }, 'Strangers trade peaches for stories happily.'],
  [43, 2, 'craft', 'Restoring a Clock', 'Tiny brass gears rest neatly inside a porcelain saucer.', 'Clean gently with oil', { spark: 12, joy: 6, vitality: -2 }, 'Tick-tock wakes up after twenty quiet years.', 'Keep the chime soft', { joy: 9, vitality: 6, spark: 2 }, 'Evening hours chime politely without startling cats.'],
  [43, 3, 'heart', 'Reunion After Years', 'An old school friend drops by with the exact same laugh.', 'Relive treehouse days', { bond: 12, joy: 10, spark: -2 }, 'Twenty-five years shrink inside one kettle.', 'Walk the old block', { vitality: 8, bond: 10, joy: 3 }, 'Different paint, same generous maple shade.'],

  [44, 0, 'garden', 'Lavender Border', 'Purple tufts hum lazily beside the front walkway.', 'Tie fragrant bundles', { spark: 9, joy: 8, vitality: 2 }, 'Linen closets smell softly of July all year.', 'Share cuttings freely', { bond: 11, joy: 7, vitality: -2 }, 'Three neighborhood porches soon bloom purple.'],
  [44, 1, 'travel', 'Autumn Lake Cabin', 'Mirror water reflects maple fire without a ripple.', 'Paddle out at dawn', { vitality: 11, joy: 9, spark: -2 }, 'Mist lifts slowly off your wooden oar.', 'Play checkers by stove', { bond: 11, joy: 8, vitality: -2 }, 'Rain taps a lullaby on the tin roof.'],
  [44, 2, 'home', 'Learning Baking Bread', 'Sourdough bubbles lazily inside a speckled glass jar.', 'Score crisp leaves', { spark: 11, vitality: 5, joy: 3 }, 'Crackling crust sings softly as it cools.', 'Drop warm loaf next door', { bond: 12, joy: 7, spark: -2 }, 'Steam fogs your neighbor’s happy glasses.'],
  [44, 3, 'star', 'Quiet Winter Walk', 'Fresh snow hushes every truck three blocks away.', 'Stroll beneath lamps', { vitality: 10, joy: 8, spark: -2 }, 'Orange halos soften every drifting flake.', 'Stoke the hearth bright', { bond: 9, vitality: 7, joy: 3 }, 'Warm socks win the coldest evening cleanly.'],

  [45, 0, 'craft', 'Woodturning Hobby', 'Curly maple ribbons spin off a humming lathe.', 'Turn a soup bowl', { spark: 12, joy: 7, vitality: -2 }, 'Satin wood feels alive inside both palms.', 'Carve gift spoons', { bond: 11, spark: 9, vitality: -2 }, 'Every kitchen keeps your small sculpture handy.', true, 'Hand-Turned Bowl'],
  [45, 1, 'park', 'Teaching Stone Skimming', 'The pond waits flat as green glass at golden hour.', 'Show the flat grip', { bond: 11, joy: 9, spark: -2 }, 'Six skips trigger an opera of cheering.', 'Hunt lucky pebbles', { joy: 10, spark: 6, vitality: 2 }, 'A white-ringed stone joins your coat pocket.'],
  [45, 2, 'letter', 'Writing Thank-You Notes', 'Three mentors from decades ago cross your mind.', 'Mail real letters', { bond: 13, spark: 6, joy: 2 }, 'One calls back choking with delighted laughter.', 'Save copies gently', { spark: 9, joy: 7, bond: 3 }, 'Gratitude turns sharp in fountain-pen ink.'],
  [45, 3, 'storm', 'Winter Knee Weather', 'Cold stairs gently suggest honoring warm-ups.', 'Daily yoga & tea', { vitality: 12, joy: 5, spark: 2 }, 'Gentle stretch keeps morning walks joyful.', 'Swim indoor laps', { vitality: 11, spark: 4, joy: 2 }, 'Warm turquoise water melts every stiffness.'],

  [46, 0, 'garden', 'Herb Spiral Bed', 'Thyme, rosemary, and sage climb sun-warmed bricks.', 'Tend before breakfast', { vitality: 10, spark: 7, joy: 3 }, 'Green scents wake your mind faster than news.', 'Invite kid helpers', { bond: 12, joy: 8, spark: -2 }, 'Muddy noses plant crooked parsley cheerfully.'],
  [46, 1, 'music', 'Porch Harmonica', 'A tiny tin instrument slips easily into denim pockets.', 'Learn blues bends', { spark: 10, joy: 8, vitality: -2 }, 'Even the porch cat nods thoughtfully.', 'Play for evening breeze', { joy: 10, vitality: 6, spark: 2 }, 'Dusk turns soft around three simple chords.'],
  [46, 2, 'home', 'Smaller Clutter, Deeper Rest', 'You notice empty tabletops feel peaceful to the eyes.', 'Clear the hallway', { vitality: 9, spark: 8, joy: 3 }, 'Light reaches corners hidden since 2012.', 'Pass down old tools', { bond: 12, spark: 5, joy: 2 }, 'A well-oiled hammer starts its second career.'],
  [46, 3, 'feast', 'Soup Swap Sunday', 'Four friends trade glass quarts under snowy umbrellas.', 'Bring lentil lemon', { bond: 12, vitality: 6, joy: 3 }, 'Bright citrus lifts a grey January.', 'Test spiced squash', { joy: 10, spark: 6, bond: 4 }, 'Roasted seeds make every spoonful sing.'],

  [47, 0, 'travel', 'Scenic Botanical Dome', 'Glass arches trap tropical steam above spring snow.', 'Draw palm fronds', { spark: 11, joy: 8, vitality: -2 }, 'Ink curves spill happily across damp paper.', 'Sit by koi pond', { vitality: 11, joy: 7, spark: -2 }, 'Orange lanterns drift cleanly underneath lilies.'],
  [47, 1, 'heart', 'Celebrating Simple Wins', 'Nothing headline-sized happened—and everything feels whole.', 'Toast ordinary days', { joy: 11, bond: 9, vitality: 2 }, 'Tuesday sandwiches suddenly feel generous.', 'Call someone missed', { bond: 12, joy: 7, spark: -2 }, 'Five minutes revive a ten-year warmth.'],
  [47, 2, 'craft', 'Saving Local History', 'The corner library seeks old neighborhood photographs.', 'Scan family boxes', { bond: 11, spark: 10, vitality: -2 }, 'Your street’s bakery from 1958 glows again.', 'Label every face', { spark: 11, bond: 7, joy: -2 }, 'Names stay tethered safely to smiles.'],
  [47, 3, 'book', 'Fireplace Read-Aloud', 'Snow banks softly against the blue spruce outside.', 'Share tall tales', { bond: 11, joy: 9, spark: -2 }, 'Voices blend comfortably beside glowing ash.', 'Read quiet essays', { spark: 10, vitality: 6, joy: 2 }, 'Calm sentences settle deep behind the ribs.'],

  [48, 0, 'park', 'Trail Bench Rest', 'The old steep path invites one extra breathing view.', 'Enjoy the overlook', { vitality: 11, joy: 8, spark: -2 }, 'No rush left—just valley air and hawk circles.', 'Clear fallen twigs', { spark: 7, vitality: 7, bond: 4 }, 'Small stewardship leaves the trail brighter.'],
  [48, 1, 'pet', 'Adopting a Calm Cat', 'An amber tabby prefers sunlit rugs over frantic chases.', 'Share the reading chair', { bond: 11, joy: 9, vitality: 2 }, 'Soft purrs lower every pulse on sight.', 'Build window perch', { spark: 10, joy: 8, bond: 3 }, 'Neighborhood squirrel patrol begins immediately.'],
  [48, 2, 'coffee', 'Crossword Competition', 'Pencil stubs duel playfully across Sunday newsprint.', 'Solve the clever puns', { spark: 11, joy: 7, vitality: -2 }, '14-Across clicks right at refill two.', 'Share hints generously', { bond: 11, joy: 7, spark: -2 }, 'Victory tastes best with shared marmalade.'],
  [48, 3, 'storm', 'Ice Storm Check-In', 'Power blinks dimly along maple-lined avenues.', 'Check elderly neighbor', { bond: 13, vitality: 3, joy: 2 }, 'Two extra blankets and soup turn night safe.', 'Keep lanterns ready', { spark: 10, vitality: 6, joy: 2 }, 'Preparation turns sudden darkness peaceful.'],

  [49, 0, 'garden', 'Pruning the Old Apple', 'Sir Pippin stretches gnarled proud branches overhead.', 'Trim thoughtfully', { spark: 10, vitality: 6, joy: 2 }, 'Light floods cleanly into every inner bud.', 'Swing a rope bench', { joy: 11, bond: 8, spark: -2 }, 'Even adults sneak five quiet pushes at dusk.'],
  [49, 1, 'travel', 'Returning to Lighthouse', 'The red-and-white tower stands right where teen dreams left it.', 'Climb slowly smiling', { vitality: 10, joy: 10, spark: 2 }, 'Same glittering sea, wider grateful eyes.', 'Mail postcards home', { bond: 11, joy: 7, spark: -2 }, 'Blue harbor stamps carry salt breeze home.'],
  [49, 2, 'music', 'Vinyl Listening Club', 'Four neighbors spin one treasured album side monthly.', 'Play your teen favorite', { joy: 10, bond: 9, spark: 2 }, 'Stories unlock from groove one straight to four.', 'Bring warm pretzels', { bond: 11, joy: 8, spark: -2 }, 'Mustard bowls circulate beside brass horns.'],
  [49, 3, 'dawn', 'Opening the Year-39 Letter', 'You smile before even breaking the wax corner.', 'Nod at tall Sir Pippin', { joy: 11, bond: 8, spark: 2 }, 'Yes—it grew strong and shaded half the yard.', 'Write to Year 60', { spark: 11, joy: 7, bond: -2 }, 'You ask which bench gets the best sunrise.', true, 'Wax-Sealed Note'],

  [50, 0, 'feast', 'Golden Jubilee Table', 'Half a century gathers softly beneath orchard boughs.', 'Toast every scar & grin', { bond: 13, joy: 10, spark: -2 }, 'Laughter bounces cleanly across three generations.', 'Sneak pie on the swing', { joy: 11, vitality: 6, spark: 2 }, 'Quiet sweetness caps a bright beginning.', true],
  [50, 1, 'craft', 'Starting Second Craft', 'Watercolor tubes shine brightly beside clean rag paper.', 'Paint morning clouds', { spark: 11, joy: 9, vitality: -2 }, 'Mist softens effortlessly along wet borders.', 'Paint the porch bench', { spark: 10, bond: 7, joy: 3 }, 'Everyday wood looks museum-worthy in amber.'],
  [50, 2, 'park', 'Walking Without Watch', 'You leave ticking numbers neatly inside the foyer bowl.', 'Follow golden light', { vitality: 12, joy: 9, spark: -2 }, 'Three gentle blocks feel like a bright retreat.', 'Wave to every dog', { bond: 11, joy: 8, spark: -2 }, 'Four golden tails salute your afternoon.'],
  [50, 3, 'star', 'Fifty Winters Glow', 'Woodsmoke writes silver cursive against violet dusk.', 'Whisper thank you', { joy: 10, vitality: 7, bond: 4 }, 'Every season left something worth keeping.', 'Plan spring bulbs', { spark: 10, vitality: 5, joy: 3 }, 'Tulip promises sleep cleanly beneath the frost.'],
];

// Chapter 6: Golden Hours (Years 51–60 · 40 unique seasonal choices)
const CH6: CardTuple[] = [
  [51, 0, 'garden', 'Tulips Keep Promises', 'Bright coral cups poke cleanly through damp mulch.', 'Photograph morning dew', { spark: 10, joy: 8, vitality: 2 }, 'Sunlight turns each petal stained glass.', 'Cut a porch jar', { bond: 11, joy: 7, vitality: -2 }, 'Kitchen breakfasts bloom for two whole weeks.'],
  [51, 1, 'travel', 'Slow Riverboat Cruise', 'Paddles churn lazy silver beside willow banks.', 'Sketch distant steeples', { spark: 11, joy: 7, vitality: 2 }, 'Ink lines sway gently with engine hum.', 'Swap travel tales', { bond: 12, joy: 8, spark: -2 }, 'A retired pilot teaches you cloud reading.'],
  [51, 2, 'craft', 'Teaching Bread Starters', 'A nervous neighbor carries home a spoon of bubbling culture.', 'Share patient tips', { bond: 12, spark: 8, vitality: -2 }, 'Warm sourdough fragrance soon doubles on your block.', 'Write illustrated card', { spark: 11, joy: 7, bond: 3 }, 'Flour prints decorate the margin kindly.'],
  [51, 3, 'home', 'Thick Wool Blankets', 'Plaid fringes warm the porch bench against brisk dusk.', 'Read outside bundled', { vitality: 10, joy: 8, spark: 2 }, 'Crisp cheeks and steaming chamomile pair neatly.', 'Share bench & mug', { bond: 12, joy: 8, vitality: -2 }, 'Sunset hangs twice as long when shared.'],

  [52, 0, 'park', 'Botanical Stroll', 'Soft spring air tastes of blossom honey.', 'Learn tree bark names', { spark: 10, vitality: 7, joy: 2 }, 'Oaks, birches, and lindens turn familiar friends.', 'Bring sketchbook friend', { bond: 12, joy: 8, vitality: -2 }, 'Two stools beside the bridge steal all morning.'],
  [52, 1, 'music', 'Choir on Thursdays', 'Folding chairs curve warmly around an upright piano.', 'Sing joyful harmony', { bond: 12, joy: 10, vitality: -2 }, 'Ten voices lift higher than any solo.', 'Pass extra sheet music', { bond: 10, spark: 6, joy: 3 }, 'Newcomers settle instantly beside your smile.'],
  [52, 2, 'book', 'Short Story Notebook', 'Old family jokes beg to be written before they scatter.', 'Capture funny uncles', { spark: 11, joy: 9, vitality: -2 }, 'You laugh aloud at your own inked punchlines.', 'Record quiet kindnesses', { bond: 12, spark: 8, joy: 2 }, 'Small gestures glow bright on cream paper.'],
  [52, 3, 'coffee', 'Frosty Window Morning', 'Fern-shaped ice blooms across the bottom glass.', 'Sit calmly watching', { vitality: 11, joy: 7, spark: 2 }, 'Silence feels rich, never empty.', 'Host pancake crew', { bond: 12, joy: 8, vitality: -2 }, 'Maple steam fogs every cheerful windowpane.'],

  [53, 0, 'craft', 'Fixing Porch Steps', 'One corner plank creaks a friendly announcement.', 'Replace with cedar', { spark: 11, vitality: 4, joy: 3 }, 'Solid footsteps reward clean bevel work.', 'Preserve one good creak', { joy: 10, bond: 6, vitality: 2 }, 'Just enough charm to greet returning boots.'],
  [53, 1, 'garden', 'Arched Bridge Care', 'Moss creeps softly along the wooden stream rail.', 'Brush and oil wood', { spark: 10, vitality: 6, joy: 2 }, 'Warm grain sparkles above silver water.', 'Watch dragonflies rest', { vitality: 10, joy: 9, spark: -2 }, 'Blue wings catch sun like tiny jewels.'],
  [53, 2, 'heart', 'Deepening Gratitude', 'You catch yourself smiling at the sound of wind chimes.', 'Send quiet love text', { bond: 12, joy: 8, vitality: 2 }, 'A tiny message turns three afternoons sunny.', 'Sit beneath maples', { vitality: 10, joy: 8, spark: 2 }, 'Amber shadows drift peacefully over both knees.'],
  [53, 3, 'feast', 'Winter Stew Pot', 'Thyme and bay leaf perfume every upstairs hall.', 'Invite solo neighbors', { bond: 13, joy: 8, vitality: -2 }, 'Empty chairs become warm laughter instantly.', 'Pack extra freezer jars', { spark: 9, vitality: 7, joy: 2 }, 'Easy dinners preserve sunny afternoons.'],

  [54, 0, 'travel', 'Mountain Train Loop', 'Alpine meadows rise gently past red carriage doors.', 'Photograph stone bridges', { spark: 11, joy: 8, vitality: -2 }, 'Clouds drift beneath the trestle like sheep.', 'Toast fellow travelers', { bond: 12, joy: 8, spark: -2 }, 'Five accents swap favorite bakery stops.'],
  [54, 1, 'park', 'Morning Tai Chi Lawn', 'Slow sweeping arms greet dawn beside the pond.', 'Join the quiet circle', { vitality: 12, joy: 7, spark: 2 }, 'Balance strengthens like bamboo in breeze.', 'Bring friend next week', { bond: 11, vitality: 8, joy: 2 }, 'Shared calm starts every Saturday bright.'],
  [54, 2, 'home', 'Redecorating for Ease', 'Bright lamps and soft rugs invite slow evenings.', 'Build reading nook', { joy: 10, vitality: 7, spark: 3 }, 'One yellow lamp anchors the whole winter.', 'Display kids’ drawings', { bond: 12, joy: 9, spark: -2 }, 'Crayon dragons age like fine museum art.'],
  [54, 3, 'storm', 'Gentle Rest After Cold', 'A winter sniffle nudges you firmly under quilts.', 'Respect recovery days', { vitality: 12, spark: -2, joy: 4 }, 'Honest rest turns short bugs harmless.', 'Accept neighbor soup', { bond: 12, vitality: 7, joy: 2 }, 'Kindness heals almost faster than ginger.'],

  [55, 0, 'craft', 'Pressing Autumn Leaves', 'Wax paper sandwiches crimson stars inside big atlases.', 'Make window garlands', { spark: 11, joy: 9, vitality: -2 }, 'October glows through every kitchen pane.', 'Frame one for family', { bond: 11, spark: 8, joy: 2 }, 'Simple beauty outlasts pricey trinkets.', true, 'Pressed Maple Frame'],
  [55, 1, 'heart', 'Empty Chair, Full Sky', 'Kids and friends spin gracefully into busy orbits.', 'Cheer their wide wings', { bond: 12, joy: 8, spark: 2 }, 'Love stretches effortlessly across state lines.', 'Claim fresh creative time', { spark: 11, joy: 8, vitality: 2 }, 'Uninterrupted hours feel gloriously young.'],
  [55, 2, 'book', 'Local Book Club Host', 'Tea mugs line the mantel while debates warm up.', 'Pick a hopeful novel', { bond: 12, joy: 8, spark: 2 }, 'Two quiet members finally share big laughs.', 'Bake pear tart', { joy: 10, bond: 9, vitality: -2 }, 'Cinnamon vanishes cleanly by page forty.'],
  [55, 3, 'star', 'Solstice Lantern Walk', 'Neighbors stroll down dusk lanes holding warm paper globes.', 'Carry handmade lantern', { spark: 10, joy: 10, bond: 4 }, 'Amber light bounces warmly off low snow.', 'Lead gentle humming', { bond: 12, joy: 8, vitality: -2 }, 'Old lullabies stitch cold streets cozy.'],

  [56, 0, 'garden', 'Stone Bench Tea Spot', 'You clear weeds beside a mossy creek bend.', 'Set mug holder stone', { spark: 10, vitality: 6, joy: 3 }, 'Every afternoon claims a miniature retreat.', 'Share morning silence', { bond: 11, vitality: 8, joy: 2 }, 'Birds fill every quiet pause kindly.'],
  [56, 1, 'park', 'Teaching Knot Tricks', 'A visiting kid squints fiercely at green paracord.', 'Practice bowlines', { bond: 12, spark: 9, vitality: -2 }, 'You smile recalling summer camp at nine.', 'Make friendship loop', { bond: 11, joy: 9, spark: -2 }, 'Proud tiny knots circle small wrists all summer.'],
  [56, 2, 'music', 'Acoustic Porch Hour', 'Fiddle and guitar drift peacefully over clipped hedges.', 'Keep steady rhythm', { spark: 10, bond: 9, joy: 3 }, 'Passersby slow happily beneath maples.', 'Clap softly from rocker', { vitality: 9, joy: 10, bond: 4 }, 'Foot-tapping counts as joyful exercise.'],
  [56, 3, 'coffee', 'Saving Handwritten Cards', 'A cedar box holds thirty years of kind postscripts.', 'Tie bundles in twine', { bond: 11, spark: 8, joy: 3 }, 'Every envelope radiates remembered warmth.', 'Re-read old jokes', { joy: 11, bond: 7, spark: -2 }, 'Cousin Ned’s spelling still defeats gravity.'],

  [57, 0, 'craft', 'Birdhouse Architecture', 'Leftover cedar shingles beg for tiny crooked roofs.', 'Build wren bungalow', { spark: 11, joy: 8, vitality: 2 }, 'A singing tenant claims the perch by Tuesday.', 'Paint bright door trim', { joy: 10, bond: 6, spark: 3 }, 'Tiny yellow doors brighten cloudy April.'],
  [57, 1, 'travel', 'Coastal Bench Return', 'You sit softly above the bay where you once raced bikes.', 'Admire steady waves', { vitality: 11, joy: 9, spark: 2 }, 'Same sparkle, softer pace, twice the peace.', 'Buy lemon ice cones', { joy: 11, bond: 8, vitality: -2 }, 'Sticky napkins feel ageless beside gulls.'],
  [57, 2, 'home', 'Sharing Family Silver', 'Heirloom spoons deserve meals, not velvet drawers.', 'Set ordinary dinners', { bond: 12, joy: 8, vitality: 2 }, 'Even oatmeal tastes ceremonial in warm light.', 'Pass set onward', { bond: 13, spark: 4, joy: 3 }, 'Stories hop gently to the next kitchen table.'],
  [57, 3, 'storm', 'Quiet Winter Reflection', 'Snow hides fence posts beneath clean silver curves.', 'Stretch & nap warmly', { vitality: 12, joy: 6, spark: 2 }, 'Soft blankets earn deep afternoon peace.', 'Write gentle memo', { spark: 10, bond: 7, joy: 2 }, 'Wisdom boils down to shorter kind sentences.'],

  [58, 0, 'garden', 'Wildflower Meadow Corner', 'You replace one stubborn strip of grass with cosmos.', 'Scatter mixed packets', { spark: 10, joy: 9, vitality: 2 }, 'July erupts in cheerful pink confetti.', 'Invite neighborhood bees', { vitality: 9, spark: 6, joy: 5 }, 'Gentle hum turns the fence line joyful.'],
  [58, 1, 'feast', 'Evening Peach Cobbler', 'Warm stone fruit bubbles under crisp biscuit clouds.', 'Drop plates next door', { bond: 13, joy: 8, vitality: -2 }, 'Porch chats stretch past firefly hour.', 'Save breakfast scoop', { joy: 11, vitality: 5, spark: 2 }, 'Cold cobbler with coffee breaks all rules kindly.'],
  [58, 2, 'book', 'Sorting Photo Boxes', 'Slides and prints spill happily across wool blankets.', 'Label backs in pencil', { spark: 11, bond: 8, vitality: 2 }, 'Every smile keeps its town and season.', 'Frame silly bloopers', { joy: 11, bond: 9, spark: -2 }, 'Blinked eyes and stray dogs win the wall.'],
  [58, 3, 'heart', 'Old Friend Across Miles', 'Snowy dusk makes distance feel slightly quieter.', 'Call just to laugh', { bond: 13, joy: 9, vitality: 2 }, 'Forty minutes evaporate like cocoa steam.', 'Mail a bookmark', { spark: 9, bond: 10, joy: 2 }, 'Pressed fern arrives cleanly three days later.'],

  [59, 0, 'park', 'Morning Dew Walk', 'Spiderwebs hang crystal necklaces along every gate.', 'Pause to admire', { vitality: 11, joy: 9, spark: 2 }, 'Wonder never actually shrinks with age.', 'Share path photos', { bond: 11, spark: 6, joy: 3 }, 'Friends write back amazed by your street.'],
  [59, 1, 'craft', 'Hand-Bound Sketchbook', 'Linen thread laces twenty thick cotton signatures.', 'Stitch neatly yourself', { spark: 12, joy: 7, vitality: 2 }, 'Pages open flat ready for twilight ink.', 'Gift it to young artist', { bond: 12, spark: 8, joy: 3 }, 'You watch eyes widen like age eight again.'],
  [59, 2, 'home', 'Warm Autumn Lanterns', 'Paper globes turn maple evenings softly theatrical.', 'Hang across porch rail', { joy: 10, bond: 8, spark: 3 }, 'Your house glows like a storybook bookmark.', 'Set bench wool wrap', { vitality: 10, joy: 8, bond: 2 }, 'Ready for crisp dusk chats anytime.'],
  [59, 3, 'dawn', 'Opening the Year-49 Letter', 'You laugh gently reading your sunrise-bench question.', 'Smile—bench wins east', { joy: 11, vitality: 6, bond: 3 }, 'Golden hour paints the exact corner you guessed.', 'Write to Year 70', { spark: 11, bond: 7, joy: 2 }, '“Keep one good chair ready by the lamp.”', true, 'Sunrise Bench Key'],

  [60, 0, 'feast', 'Sixty Golden Candles', 'Soft dusk light kisses every loved face nearby.', 'Share best memory', { bond: 13, joy: 10, spark: 2 }, 'Half the stories make everyone cry laughing.', 'Toast quiet mornings', { vitality: 11, joy: 8, spark: 2 }, 'Sixty tastes calm, unhurried, and bright.', true],
  [60, 1, 'garden', 'Maple Shade Nap', 'Warm breeze turns dappled leaves into slow waves.', 'Close eyes politely', { vitality: 12, joy: 8, spark: 2 }, 'Half-hour naps rival fancy vacations.', 'Listen to creek song', { vitality: 10, joy: 9, spark: 3 }, 'Water keeps steady gentle rhythm underneath.'],
  [60, 2, 'music', 'Lullaby Recall', 'Your fingers find an old nursery tune on piano keys.', 'Play softly twice', { joy: 11, spark: 8, bond: 4 }, 'Strangely, it feels like humming to a baby.', 'Teach neighbor softly', { bond: 12, joy: 8, spark: 2 }, 'Notes skip safely forward another generation.'],
  [60, 3, 'star', 'Lantern Light Ahead', 'Frost sparkles neatly along every pine needle.', 'Step calmly onward', { vitality: 10, joy: 8, bond: 4 }, 'Warm light leads comfortably down the porch.', 'Wave to crescent moon', { joy: 10, spark: 7, bond: 3 }, 'The same moon still glows above a crib.'],
];

export const MID_CARDS: LifeCard[] = [...CH5, ...CH6].map(mk);
