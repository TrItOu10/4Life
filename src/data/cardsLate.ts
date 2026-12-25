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
  chapter: t[0] <= 70 ? 7 : 8,
  year: t[0],
  season: SEASONS[t[1]],
  icon: t[2],
  title: t[3],
  prompt: t[4],
  left: { label: t[5], delta: t[6], outcome: t[7], keepsake: t[12] },
  right: { label: t[8], delta: t[9], outcome: t[10], keepsake: t[13] },
  milestone: t[11],
});

// Chapter 7: Lantern Light (Years 61–70 · 40 unique seasonal choices)
const CH7: CardTuple[] = [
  [61, 0, 'lantern', 'Porch Lantern Polish', 'Brass panes gleam cleanly against crisp blue pines.', 'Set candle inside', { joy: 9, spark: 8, vitality: 2 }, 'Amber light softens the evening walkway.', 'Share spare lantern', { bond: 12, joy: 8, spark: 2 }, 'Two neighboring stoops now blink hello nightly.'],
  [61, 1, 'garden', 'Slow Strawberry Patch', 'Red berries hide shyly beneath broad green leaves.', 'Pick into ceramic bowl', { vitality: 10, joy: 9, spark: 2 }, 'Sun-warm berries taste like pure childhood.', 'Call grandkids over', { bond: 13, joy: 9, spark: -2 }, 'Three pink chins match your happiest grin.'],
  [61, 2, 'book', 'Saved Letter Bundle', 'Soft twine wraps notes gathered since age nineteen.', 'Read favorite ten', { joy: 10, bond: 9, spark: 2 }, 'Old ink brings back every tone of voice.', 'Bind them cleanly', { spark: 11, bond: 8, vitality: 2 }, 'An heirloom volume rests warmly on the desk.'],
  [61, 3, 'coffee', 'Snowy Window Tea', 'Silver snowflakes spiral lazily beyond carved mullions.', 'Sip chamomile slowly', { vitality: 11, joy: 7, spark: 2 }, 'Every muscle softens beside the lamp.', 'Invite mail carrier', { bond: 12, joy: 8, vitality: -2 }, 'Warm mug breaks a biting Tuesday route.'],

  [62, 0, 'park', 'Gentle Creek Stroll', 'Smooth pebbles gleam beneath spring thaw runoff.', 'Walk with sturdy cane', { vitality: 11, joy: 7, spark: 2 }, 'Steady rhythm carries you cleanly to the bridge.', 'Rest and count ducks', { joy: 10, vitality: 8, bond: 2 }, 'Seven mallards hold a solemn morning parade.'],
  [62, 1, 'craft', 'Wooden Boat Whittling', 'Tiny cedar chips fall neatly onto porch newspaper.', 'Carve simple sail', { spark: 11, joy: 8, vitality: 2 }, 'Sails catch stream wind like captain dreams.', 'Give it to a toddler', { bond: 13, joy: 9, spark: -2 }, 'Instant sailor joy ripples across the pond.'],
  [62, 2, 'music', 'Evening Record Stack', 'Crackling brass and warm piano fill cedar walls.', 'Play slow favorites', { joy: 10, vitality: 8, spark: 2 }, 'Old melodies feel like familiar wool.', 'Share songs by porch', { bond: 12, joy: 8, spark: 2 }, 'Neighbors pause respectfully at the gate.'],
  [62, 3, 'home', 'Quilting Scrap Patchwork', 'Old flannel shirts turn neatly into colorful squares.', 'Stitch star center', { spark: 11, joy: 8, vitality: 2 }, 'Every patch remembers a snowy laugh.', 'Wrap a visiting friend', { bond: 12, joy: 9, spark: 2 }, 'Warmth feels twice as rich when stitched together.', false, 'Patchwork Quilt'],

  [63, 0, 'garden', 'Herb Window Boxes', 'Fresh chives and mint greet morning kitchen sun.', 'Trim with scissors', { vitality: 9, spark: 8, joy: 3 }, 'Every omelette turns quietly festive.', 'Pot extra cuttings', { bond: 12, joy: 7, spark: 2 }, 'Green gifts scatter happily across the lane.'],
  [63, 1, 'travel', 'Calm Seaside Afternoon', 'Pale waves brush smooth white shells along shore.', 'Collect three shells', { joy: 10, vitality: 9, spark: 2 }, 'Salt air scrubs worries effortlessly clean.', 'Watch lighthouse blink', { spark: 9, joy: 9, bond: 3 }, 'Same faithful sweep across a gentle bay.'],
  [63, 2, 'letter', 'Postcards of Wisdom', 'Tiny cards invite honest advice for twenty-year-olds.', 'Write “rest kindly”', { bond: 12, joy: 8, spark: 3 }, 'Short truths land gentler than long lectures.', 'Write “laugh loudly”', { joy: 11, bond: 9, spark: 2 }, 'Five young readers tape it above their stove.'],
  [63, 3, 'feast', 'Warm Apple Crisp', 'Oats and brown sugar turn golden behind fogged glass.', 'Eat first bowl warm', { joy: 10, vitality: 8, spark: 2 }, 'Simple comfort anchors dark December.', 'Share half next door', { bond: 13, joy: 8, spark: 2 }, 'Returned dish glows with cinnamon cookies.'],

  [64, 0, 'pet', 'Porch Bird Chorus', 'Wrens and sparrows treat your spruce as prime real estate.', 'Learn morning calls', { spark: 10, joy: 9, vitality: 2 }, 'Every whistle becomes a named neighbor.', 'Refresh clear water', { vitality: 10, joy: 8, bond: 2 }, 'Tiny splashes paint rainbows in dawn light.'],
  [64, 1, 'park', 'Bench Stories Club', 'Two old neighbors meet daily beside the rose hedge.', 'Tell the mule tale', { bond: 12, joy: 10, spark: 2 }, 'Laughter echoes clearly down the cobblestone.', 'Listen warmly back', { bond: 13, vitality: 6, joy: 3 }, 'Every life hides marvelous quiet chapters.'],
  [64, 2, 'craft', 'Polishing Old Tools', 'Brass compasses and chisels rest neatly in oiled flannel.', 'Teach care ritual', { spark: 11, bond: 9, vitality: 2 }, 'Young hands learn respect for quiet steel.', 'Gift the cedar box', { bond: 12, joy: 8, spark: 3 }, 'Craft travels cleanly beyond one lifetime.'],
  [64, 3, 'storm', 'Deep Snow Beauty', 'Icicles sparkle safely along the wide cabin eaves.', 'Watch beside stove', { vitality: 11, joy: 8, spark: 2 }, 'Crackling logs keep every joint cozy.', 'Check porch boots', { spark: 9, vitality: 8, bond: 2 }, 'Dry wool socks stand ready near the door.'],

  [65, 0, 'dawn', 'Unclaimed Time Ribbon', 'Every morning opens wide like an unlined notebook.', 'Read before rising', { vitality: 11, joy: 9, spark: 2 }, 'No alarms left, just sunlight creeping slowly.', 'Walk with warm thermos', { vitality: 12, joy: 8, spark: 2 }, 'Dawn air feels freshly minted each spring.', true],
  [65, 1, 'garden', 'Sunflower Encore', 'You tuck three striped seeds beside the sunny rail.', 'Measure softly smiling', { joy: 10, spark: 8, vitality: 2 }, 'Gold heads still turn loyally toward sun.', 'Save pods for birds', { spark: 9, joy: 9, bond: 3 }, 'Winter chickadees celebrate your foresight.'],
  [65, 2, 'music', 'Humming While Sweeping', 'Dust drifts gently across wide sunlit floorboards.', 'Hum childhood tunes', { joy: 10, vitality: 8, spark: 2 }, 'Chores turn peacefully rhythmic.', 'Share porch harmonica', { bond: 12, joy: 9, spark: 2 }, 'Soft chords echo kindly past the pines.'],
  [65, 3, 'heart', 'Tender Memories Visit', 'Photographs glow softly beside a warm brass lamp.', 'Thank everyone gone', { bond: 13, joy: 6, vitality: 3 }, 'Grief feels softer when braided with gratitude.', 'Call loved ones now', { bond: 13, joy: 9, vitality: 2 }, 'Warm laughter bridges chilly twilight miles.'],

  [66, 0, 'book', 'Writing Tiny Memoir', 'Not a grand monument—just funny true afternoons.', 'Sketch the treehouse', { spark: 11, joy: 9, vitality: 2 }, 'Pencil lines bring cherry blossoms straight back.', 'Read aloud softly', { bond: 12, joy: 8, spark: 2 }, 'Voices gather close around every sentence.'],
  [66, 1, 'park', 'Summer Cloud Spotting', 'Soft cumulus turtles drift slowly over pine tips.', 'Name three shapes', { joy: 11, vitality: 8, spark: 2 }, 'A teapot cloud beats every forecast.', 'Sit under willow shade', { vitality: 11, joy: 8, bond: 2 }, 'Cool leaves whisper timeless patience.'],
  [66, 2, 'craft', 'Painting Ceramic Mugs', 'Blue cobalt glaze turns blank clay starry.', 'Paint crescent moon', { spark: 11, joy: 9, vitality: 2 }, 'Every morning sip feels gently dreamed.', 'Gift matching pair', { bond: 12, joy: 9, spark: 2 }, 'Shared tea shines brighter in twin cups.'],
  [66, 3, 'lantern', 'First Frost Lanterns', 'Amber squares paint warm rugs across porch snow.', 'Trim cedar garland', { spark: 10, joy: 9, bond: 3 }, 'Pine scent welcomes every winter guest.', 'Rock quietly smiling', { vitality: 11, joy: 8, spark: 2 }, 'Slow creaks keep comfortable heartbeat pace.'],

  [67, 0, 'coffee', 'Early Sunlit Kitchen', 'Toast pops softly beside honey in amber glass.', 'Enjoy slow breakfast', { vitality: 11, joy: 9, spark: 2 }, 'Small mercies shine tallest in quiet rooms.', 'Set two cheerful mugs', { bond: 12, joy: 9, spark: 2 }, 'Good company doubles the sweetness of jam.'],
  [67, 1, 'travel', 'Afternoon Park Picnic', 'Soft wool blanket rests politely beside calm lilies.', 'Feed curious swans', { joy: 10, vitality: 8, bond: 3 }, 'Graceful ripples carry sunlight ridge to ridge.', 'Read poetry quietly', { spark: 10, joy: 9, vitality: 2 }, 'Simple verses echo softly under oaks.'],
  [67, 2, 'garden', 'Saving Heirloom Seeds', 'Dry pea pods rattle cheerfully inside brown envelopes.', 'Label dates cleanly', { spark: 11, bond: 8, vitality: 2 }, 'Future springs wait neatly in a tin box.', 'Gift starter packets', { bond: 13, joy: 8, spark: 2 }, 'Your garden grows quietly in five yards.'],
  [67, 3, 'home', 'Warm Hearth Evening', 'Embers glow tangerine inside the iron grate.', 'Mittens dry on rail', { vitality: 11, joy: 8, spark: 2 }, 'Simple preparedness turns frost cozy.', 'Listen to wind song', { joy: 10, spark: 8, bond: 3 }, 'Old walls hold every laugh safely inside.'],

  [68, 0, 'heart', 'Forgiving Any Leftover', 'A faint memory whispers across bright April air.', 'Release it warmly', { vitality: 10, joy: 10, bond: 4 }, 'Lightness spreads cleanly across chest and knees.', 'Smile at younger self', { joy: 11, spark: 7, bond: 3 }, 'You did beautifully with the map you had.'],
  [68, 1, 'park', 'Teaching Stone Skipping', 'Again, a tiny hand tilts a flat river pebble.', 'Cheer the second hop', { bond: 13, joy: 10, spark: 2 }, 'Circles widen across memory and water both.', 'Sit clapping softly', { vitality: 10, joy: 9, bond: 3 }, 'Joy never forgets how ripples travel.'],
  [68, 2, 'letter', 'Cards to Far Cousins', 'Thick ink stamps brighten distant wooden mailboxes.', 'Include pressed leaf', { bond: 12, joy: 8, spark: 3 }, 'Autumn travels gently across winter miles.', 'Write funny rhyme', { joy: 11, bond: 9, spark: 2 }, 'Laughter bounces back by Sunday phone call.'],
  [68, 3, 'star', 'Cold Clear Constellation', 'Orion marches cleanly above the snowy pine ridge.', 'Salute old belt stars', { joy: 10, spark: 9, vitality: 2 }, 'Same quiet friends since age five.', 'Wrap wool tight', { vitality: 11, joy: 8, bond: 2 }, 'Peace glows steady beneath frosty breath.'],

  [69, 0, 'garden', 'Spring Bulb Surprise', 'Forgotten crocuses pop purple through late snow.', 'Smile into sunlight', { joy: 11, vitality: 8, spark: 2 }, 'Tiny bravery wears violet petals.', 'Point them out kindly', { bond: 12, joy: 9, spark: 2 }, 'Two neighbors bend happily to admire.'],
  [69, 1, 'music', 'Gentle Porch Hum', 'A breeze rocks your carved chair at dusk.', 'Hum old favorite', { joy: 11, vitality: 8, spark: 2 }, 'Notes settle easily into pine needles.', 'Clap rhythm softly', { bond: 10, joy: 9, spark: 2 }, 'Evening chorus answers back from crickets.'],
  [69, 2, 'craft', 'Hand-Lettered Labels', 'Small glass jars glow with neat cream tags.', 'Share spice blends', { bond: 12, spark: 9, joy: 2 }, 'Everyday meals borrow your warm touch.', 'Organize desk drawer', { spark: 11, vitality: 7, joy: 2 }, 'Clean order feels wonderfully calm.'],
  [69, 3, 'dawn', 'Opening the Year-59 Letter', 'Soft paper whispers beside your brass reading lamp.', 'Nod at the good chair', { joy: 11, bond: 8, vitality: 3 }, 'Warm plaid and soft light waited faithfully.', 'Write to Year 80', { spark: 11, joy: 8, bond: 3 }, '“Wait kindly for the sunrise—it is almost here.”', true, 'Lantern Brass Seal'],

  [70, 0, 'feast', 'Seventy Bright Lanterns', 'Warm soup, sweet pie, and quiet golden stories.', 'Hug every visitor', { bond: 13, joy: 10, spark: 2 }, 'Love fills the room wall to warm wall.', 'Toast long mercy', { vitality: 11, joy: 9, spark: 3 }, 'Seventy tastes soft, rich, and unhurried.', true],
  [70, 1, 'park', 'Morning Pine Trail', 'Soft needles cushion calm unhurried boots.', 'Breathe deeply twice', { vitality: 12, joy: 8, spark: 2 }, 'Crisp resin air feels wonderfully kind.', 'Wave at young runner', { bond: 11, joy: 8, spark: 2 }, 'Youth and silver trade matching morning grins.'],
  [70, 2, 'book', 'Chapter Seven Complete', 'You pause gently looking across wide painted hills.', 'Save favorite page', { spark: 11, joy: 8, bond: 3 }, 'Every decade holds one unforgettable scent.', 'Rest warmly early', { vitality: 11, joy: 8, spark: 2 }, 'Deep sleep prepares one final glowing autumn.'],
  [70, 3, 'lantern', 'Setting Porch for Dawn', 'Lantern wick glows warmly against violet twilight.', 'Watch falling snow', { joy: 10, vitality: 8, bond: 4 }, 'Quiet flakes hush the valley beautifully.', 'Whisper gentle thanks', { bond: 12, joy: 9, spark: 2 }, 'Every season stayed long enough to bless.'],
];

// Chapter 8: The Last Autumn (Years 71–80 · 40 unique seasonal choices)
const CH8: CardTuple[] = [
  [71, 0, 'dawn', 'Soft Spring Thaw', 'Icicles drip bright metronome drops beside porch rail.', 'Listen in sunshine', { vitality: 10, joy: 9, spark: 2 }, 'Meltwater carries bright promises downhill.', 'Sip warm ginger tea', { vitality: 11, joy: 8, bond: 2 }, 'Morning light warms both elbows effortlessly.'],
  [71, 1, 'garden', 'Watching New Sprouts', 'Tiny curled ferns unroll neatly beside mossy rock.', 'Sketch slowly smiling', { spark: 11, joy: 8, vitality: 2 }, 'Green ink celebrates quiet patience.', 'Sit beside neighbor', { bond: 12, joy: 8, spark: 2 }, 'Shared stillness speaks warmer than speeches.'],
  [71, 2, 'letter', 'Favorite Joke Archive', 'You jot down twelve classic silly family puns.', 'Leave on kitchen table', { joy: 11, bond: 10, spark: 2 }, 'Even next century deserves a groan-laugh.', 'Read them by phone', { bond: 12, joy: 9, spark: 2 }, 'Two laughs wipe away rainy distance.'],
  [71, 3, 'home', 'Carved Rocker Rhythm', 'Wool blanket rests snug across calm knees.', 'Rock into twilight', { vitality: 11, joy: 8, spark: 2 }, 'Even shadows drift politely across pine floor.', 'Share warm stories', { bond: 12, joy: 9, spark: 2 }, 'Younger ears guard every tale brightly.'],

  [72, 0, 'coffee', 'Morning Steam Dance', 'Curls rise slowly above the crescent-painted mug.', 'Savor quiet warmth', { vitality: 10, joy: 9, spark: 2 }, 'Stillness feels surprisingly luxurious.', 'Offer toast & jam', { bond: 12, joy: 8, spark: 2 }, 'Sweet orange peel brightens a cloudy day.'],
  [72, 1, 'park', 'Bench Beneath Oaks', 'Sunlight dapples calmly across worn canvas shoes.', 'Greet passing dogs', { joy: 11, bond: 9, spark: 2 }, 'Happy wet noses never mind silver hair.', 'Count bright butterflies', { vitality: 10, joy: 9, spark: 2 }, 'Yellow wings weave lazy summer ribbons.'],
  [72, 2, 'music', 'Gentle Lullaby Hum', 'An old crib melody drifts gently into the parlor.', 'Hum along softly', { joy: 11, vitality: 8, spark: 2 }, 'It feels strangely like waking up somewhere safe.', 'Play one piano line', { spark: 10, bond: 8, joy: 3 }, 'Warm ivory notes linger peacefully.'],
  [72, 3, 'lantern', 'Snowy Pine Horizon', 'Rose-gold clouds tuck softly above distant hills.', 'Glow porch lantern', { joy: 10, spark: 8, bond: 3 }, 'A beacon of comfort for passing boots.', 'Fold plaid neatly', { vitality: 10, joy: 8, spark: 2 }, 'Ready calmly for tomorrow’s clear light.'],

  [73, 0, 'pet', 'Window Sill Robin', 'A cheerful red breast tilts thoughtfully at your lamp.', 'Share crumbs gently', { joy: 10, vitality: 8, bond: 3 }, 'Daily visits become bright appointments.', 'Watch from armchair', { vitality: 11, joy: 8, spark: 2 }, 'Small feathers bring giant peace.'],
  [73, 1, 'garden', 'Sweet Summer Basil', 'Warm scent rises instantly whenever your sleeve brushes past.', 'Bless soup bowl', { vitality: 10, joy: 8, spark: 2 }, 'Green fragrance turns supper bright.', 'Send pot next door', { bond: 12, joy: 8, spark: 2 }, 'Kindness propagates easily from cuttings.'],
  [73, 2, 'book', 'Golden Picture Album', 'Faded corners curl gently like dry maple leaves.', 'Admire crooked smiles', { joy: 11, bond: 10, spark: 2 }, 'Every messy year turned out luminous.', 'Tell behind-photo story', { bond: 13, joy: 9, spark: 2 }, 'Even the burnt cake earns applause now.'],
  [73, 3, 'home', 'Thick Knitted Socks', 'Soft wool wraps chilly ankles warmly near stove.', 'Nap twenty minutes', { vitality: 12, joy: 8, spark: 2 }, 'Gentle dreams visit without knocking.', 'Read a short poem', { spark: 10, joy: 9, bond: 2 }, 'Four lines hold an entire sky.'],

  [74, 0, 'park', 'Warm April Breeze', 'Cherry petals scatter lazily over wooden steps.', 'Catch one gently', { joy: 11, vitality: 8, spark: 2 }, 'Pink paper lands straight on your open palm.', 'Sweep only half', { spark: 9, joy: 9, bond: 2 }, 'Beauty deserves one extra afternoon.'],
  [74, 1, 'feast', 'Porch Lemonade Return', 'Sweet tart sunshine glistens inside mason glasses.', 'Clink with neighbors', { bond: 13, joy: 9, spark: 2 }, 'Age six smiles right out of age seventy-four.', 'Drink slowly smiling', { vitality: 11, joy: 8, spark: 2 }, 'Citrus cools warm pine afternoon air.'],
  [74, 2, 'craft', 'Tying Keepsake Tin', 'Ticket stubs, brass keys, pressed leaves rest calmly inside.', 'Sort by bright joy', { spark: 11, joy: 9, bond: 3 }, 'Every tiny scrap sings a complete decade.', 'Label lid kindly', { bond: 12, spark: 8, joy: 2 }, '“For whoever dreams next,” reads the ribbon.', false, 'Keepsake Tin'],
  [74, 3, 'star', 'Early Winter Glow', 'Crescent moon hangs steady like a familiar mobile.', 'Wave quietly up', { joy: 11, bond: 9, spark: 2 }, 'Something gentle seems to swing back softly.', 'Step in to warm lamp', { vitality: 11, joy: 8, spark: 2 }, 'Safe cozy floorboards hold every step.'],

  [75, 0, 'heart', 'Three-Quarter Century', 'Sunlight gilds tea steam above clean linen cloth.', 'Thank the small days', { joy: 11, bond: 10, vitality: 3 }, 'Ordinary Tuesdays carried the brightest gold.', 'Share cake happily', { bond: 13, joy: 9, spark: 2 }, 'Sweet crumbs gather beside proud smiles.', true],
  [75, 1, 'garden', 'Shade Beneath Sir Pippin', 'Wide branches rustle gently over carved wooden slats.', 'Touch warm bark', { vitality: 10, joy: 9, bond: 3 }, 'Forty-four rings grew quietly alongside you.', 'Watch kids laugh below', { bond: 13, joy: 10, spark: 2 }, 'Tree shadows outlive every rushed schedule.'],
  [75, 2, 'coffee', 'Quiet Rainy Afternoon', 'Drops drum familiar jazz across wooden shingle eaves.', 'Listen eyes closed', { vitality: 11, joy: 9, spark: 2 }, 'Peace settles softly past shoulder and brow.', 'Sip honeyed chamomile', { vitality: 10, joy: 8, bond: 3 }, 'Warmth traces gently inward like dusk light.'],
  [75, 3, 'lantern', 'Glowing Window Reflections', 'Warm amber rectangles soften frosty blue drifts.', 'Set second lantern', { spark: 10, joy: 9, bond: 3 }, 'Porch welcomes strangers like old friends.', 'Rest calm and early', { vitality: 11, joy: 8, spark: 2 }, 'Deep breathing mirrors distant pine wind.'],

  [76, 0, 'dawn', 'Pink Horizon Morning', 'Birds tune gentle flutes across cool valley mist.', 'Smile at sunrise', { vitality: 11, joy: 9, spark: 2 }, 'Every dawn still arrives freshly painted.', 'Wrap quilt around legs', { vitality: 10, joy: 8, bond: 3 }, 'Cozy softness frames the morning neatly.'],
  [76, 1, 'music', 'Gentle Strings Record', 'Soft cello notes spill calmly from wooden speaker.', 'Hum softly along', { joy: 11, vitality: 8, spark: 2 }, 'Warm bass feels like rocking comfortably.', 'Tap knees smiling', { bond: 10, joy: 9, spark: 2 }, 'Rhythm remembers joyful summers easily.'],
  [76, 2, 'letter', 'Thanking Old Places', 'You whisper silent cheers to schools, bays, and porches.', 'Smile at lighthouse', { joy: 10, spark: 9, bond: 3 }, 'Salt spray still shines warmly inside memory.', 'Smile at treehouse', { joy: 11, bond: 9, spark: 2 }, 'Cherry blossoms never truly stopped falling.'],
  [76, 3, 'home', 'Quiet Stove Crackles', 'Cedar logs sigh warmly inside amber glass.', 'Watch sparks lift', { joy: 10, vitality: 8, spark: 3 }, 'Tiny stars drift politely upward into dusk.', 'Hold loved hand', { bond: 13, joy: 9, vitality: 2 }, 'Everything essential fits neatly in one clasp.'],

  [77, 0, 'park', 'Slow Porch Breeze', 'Spring carries clean dirt and lilac across the rail.', 'Breathe deeply slowly', { vitality: 11, joy: 9, spark: 2 }, 'Sweetness greets every quiet inhale.', 'Greet passing neighbor', { bond: 12, joy: 9, spark: 2 }, 'A waving hat brightens the whole morning.'],
  [77, 1, 'book', 'One Last Good Chapter', 'Cream pages soften neatly beneath warm thumb.', 'Enjoy every word', { spark: 11, joy: 9, vitality: 2 }, 'Good stories end warmly without hurrying.', 'Bookmark kindly', { vitality: 10, joy: 8, bond: 3 }, 'Soft pages rest politely beside teacup.'],
  [77, 2, 'garden', 'Crimson Maple Drift', 'A single bright leaf settles right atop your boots.', 'Remember age one', { joy: 11, bond: 9, spark: 3 }, 'The exact same miracle, seventy-six autumns later.', 'Save inside pocket', { spark: 10, joy: 9, bond: 2 }, 'Full circle folded neatly inside wool.'],
  [77, 3, 'lantern', 'Winter Twilight hush', 'Blue pines stand faithful beside golden porch light.', 'Rest in rocker', { vitality: 11, joy: 8, spark: 2 }, 'Gentle stillness cushions every breath.', 'Watch drifting flakes', { joy: 10, bond: 9, spark: 2 }, 'Each snowflake whispers gently: home soon.'],

  [78, 0, 'dawn', 'Golden April Stillness', 'Early beams paint honey across worn wooden porch steps.', 'Welcome light softly', { vitality: 11, joy: 9, spark: 2 }, 'Warmth feels tender across silver wrists.', 'Sip gentle tea', { vitality: 10, joy: 8, bond: 3 }, 'Steam dances effortlessly upward like clouds.'],
  [78, 1, 'heart', 'Saying I Love You Freely', 'No need to save warm words for special holidays.', 'Tell everyone close', { bond: 14, joy: 10, spark: 2 }, 'Every voice answers brighter than summer.', 'Write gentle card', { bond: 12, spark: 8, joy: 3 }, 'Ink keeps warmth glowing safely behind.'],
  [78, 2, 'craft', 'Final Paper Plane', 'You fold one crisp wing from scrap cream paper.', 'Toss softly off rail', { joy: 12, spark: 9, vitality: 2 }, 'It glides far over snow-dusted clover.', 'Smile watching it land', { vitality: 10, joy: 9, bond: 3 }, 'Childhood waves goodbye with tidy grace.'],
  [78, 3, 'star', 'Silver Mobile Sky', 'Stars glint softly directly above the cabin roof.', 'Count belt stars again', { joy: 11, spark: 9, bond: 2 }, 'Wait—they hang softly like crib ornaments.', 'Close eyes briefly', { vitality: 11, joy: 8, bond: 3 }, 'A tiny cozy yawn tugs warmly upward.'],

  [79, 0, 'park', 'One Last Blossom Breeze', 'Pale pink petals swim gently across clear sky.', 'Smile wide open', { joy: 11, vitality: 9, spark: 2 }, 'Light wraps gently around every memory.', 'Hold wool blanket', { vitality: 11, joy: 8, bond: 3 }, 'Safe warmth mirrors quilted nursery cotton.'],
  [79, 1, 'music', 'Faint Nursery Box', 'Somewhere close, a delicate music-box chime plays.', 'Listen fondly', { joy: 11, bond: 10, spark: 2 }, 'Every chapter hums smoothly into one tune.', 'Hum along kindly', { vitality: 10, joy: 9, bond: 3 }, 'Notes drift effortlessly into pale morning.'],
  [79, 2, 'home', 'Quiet Afternoon Tea', 'Porcelain glows softly beside golden maples.', 'Toast a rich life', { bond: 12, joy: 10, spark: 3 }, 'Eighty summers never felt more generous.', 'Fold hands gently', { vitality: 11, joy: 8, bond: 3 }, 'Nothing urgent remains on any list.'],
  [79, 3, 'dawn', 'Opening the Year-69 Letter', '“Wait kindly for the sunrise—it is almost here.”', 'Whisper yes, ready', { joy: 12, bond: 9, vitality: 3 }, 'A rose horizon brightens beyond the pines.', 'Smile at the lantern', { vitality: 11, joy: 9, spark: 3 }, 'Warm light kisses every frame you lived.', true, 'Dawn Horizon Note'],

  [80, 0, 'dawn', 'Morning Over Pine Valley', 'Golden sun rises calmly across frosty rolling hills.', 'Watch light pour in', { vitality: 10, joy: 11, spark: 3 }, 'Eighty chapters stand shimmering like watercolor.', 'Thank every mile', { bond: 12, joy: 10, spark: 2 }, 'No regret outweighs the kindness kept.'],
  [80, 1, 'heart', 'Every Face Remembered', 'Laughter from treehouses, cafés, and porches gathers near.', 'Hold them warmly', { bond: 13, joy: 11, spark: 2 }, 'Not a single loved laugh was ever lost.', 'Smile softly quiet', { vitality: 10, joy: 10, bond: 3 }, 'Everything glows bright around the porch chair.'],
  [80, 2, 'lantern', 'Setting Down the Lantern', 'Amber glass rests peacefully beside quiet boots.', 'Blow out gently', { joy: 11, spark: 9, vitality: 3 }, 'Soft smoke curls straight up toward the stars.', 'Rest beside light', { bond: 11, joy: 10, vitality: 3 }, 'The valley glows warm without needing lamps.'],
  [80, 3, 'nursery', 'Back to the Starry Mobile', 'Snow melts smoothly into cream-painted ceiling wisps.', 'Close eyes smiling', { joy: 12, vitality: 8, bond: 8 }, 'Watch the movie of your eighty painted years.', 'Yawn toward morning', { vitality: 10, joy: 10, spark: 8 }, 'Every season rolls warmly before you wake.', true, 'Dreamer’s Star'],
];

export const LATE_CARDS: LifeCard[] = [...CH7, ...CH8].map(mk);
