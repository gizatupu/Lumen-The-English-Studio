"""Curated simile corpus: (phrase, theme, meaning, example)."""

SIMILES = [
    # ---------------------------------------------------------------- colour
    ("as white as snow", "Colour & light", "Pure, flawless white.", "After the storm the fields were as white as snow."),
    ("as white as a sheet", "Colour & light", "Pale with fear or illness.", "He went as white as a sheet when he heard the news."),
    ("as black as coal", "Colour & light", "Completely dark or dirty.", "The cave was as black as coal."),
    ("as black as pitch", "Colour & light", "Utterly dark, with no light at all.", "The cellar was as black as pitch."),
    ("as red as a beetroot", "Colour & light", "Deeply embarrassed or flushed.", "She turned as red as a beetroot when her name was called."),
    ("as red as a poppy", "Colour & light", "Bright, vivid red.", "The hillside was as red as a poppy in June."),
    ("as brown as a berry", "Colour & light", "Deeply tanned from the sun.", "After the summer he was as brown as a berry."),
    ("as green as grass", "Colour & light", "Very green, or completely inexperienced.", "The new intern is as green as grass."),
    ("as blue as the sky", "Colour & light", "Bright, clear blue.", "Her eyes were as blue as the sky in July."),
    ("as golden as honey", "Colour & light", "Warm, glowing yellow.", "The evening light was as golden as honey."),
    ("as pale as a ghost", "Colour & light", "Frighteningly pale.", "She stood in the doorway, as pale as a ghost."),
    ("as bright as a button", "Colour & light", "Lively, cheerful and intelligent.", "The child is as bright as a button."),
    ("as clear as crystal", "Colour & light", "Perfectly transparent or easy to understand.", "The lake was as clear as crystal."),
    ("as clear as mud", "Colour & light", "Deliberately confusing; not clear at all.", "His explanation was as clear as mud."),

    # ------------------------------------------------------------------ size
    ("as big as a house", "Size & shape", "Extremely large.", "That pumpkin is as big as a house."),
    ("as tall as a tree", "Size & shape", "Very tall.", "The basketball player is as tall as a tree."),
    ("as small as a mouse", "Size & shape", "Tiny and quiet.", "She curled up, as small as a mouse."),
    ("as thin as a rake", "Size & shape", "Very thin, almost bony.", "After the illness he was as thin as a rake."),
    ("as thin as paper", "Size & shape", "Extremely thin.", "The ice was as thin as paper."),
    ("as fat as a pig", "Size & shape", "Very overweight (often rude).", "The old cat has grown as fat as a pig."),
    ("as wide as the ocean", "Size & shape", "Enormous in extent.", "His knowledge is as wide as the ocean."),
    ("as narrow as a needle", "Size & shape", "Extremely narrow.", "The passage was as narrow as a needle."),
    ("as round as a ball", "Size & shape", "Perfectly round.", "The moon hung there, as round as a ball."),
    ("as flat as a pancake", "Size & shape", "Completely flat.", "The tyre was as flat as a pancake."),
    ("as light as a feather", "Size & shape", "Extremely light in weight.", "The package was as light as a feather."),
    ("as heavy as lead", "Size & shape", "Extremely heavy; also used for tired limbs.", "My legs felt as heavy as lead after the climb."),

    # ----------------------------------------------------------------- speed
    ("as fast as lightning", "Speed & movement", "Extremely fast.", "The reply came as fast as lightning."),
    ("as quick as a flash", "Speed & movement", "Instantaneous.", "She was out of the door as quick as a flash."),
    ("as fast as a cheetah", "Speed & movement", "Very fast indeed.", "He sprinted away as fast as a cheetah."),
    ("as slow as a snail", "Speed & movement", "Extremely slow.", "The queue moved as slow as a snail."),
    ("as slow as molasses in January", "Speed & movement", "Painfully slow.", "Traffic was as slow as molasses in January."),
    ("like a turtle on its back", "Speed & movement", "Helpless and slow to recover.", "Without his notes he was like a turtle on its back."),
    ("as swift as a swallow", "Speed & movement", "Graceful and quick in flight.", "The boat cut across the bay, as swift as a swallow."),

    # -------------------------------------------------------------- strength
    ("as strong as an ox", "Strength & power", "Physically very strong.", "The farmer was as strong as an ox."),
    ("as strong as a horse", "Strength & power", "Robust and powerful.", "She works all day and is as strong as a horse."),
    ("as weak as a kitten", "Strength & power", "Fragile and without energy.", "After the fever he was as weak as a kitten."),
    ("as tough as nails", "Strength & power", "Very resilient, hard to defeat.", "The old coach is as tough as nails."),
    ("as hard as iron", "Strength & power", "Unbreakably strong or unfeeling.", "His grip was as hard as iron."),
    ("as solid as a rock", "Strength & power", "Dependable and unshakable.", "Their friendship is as solid as a rock."),
    ("as steady as a rock", "Strength & power", "Calm and reliable under pressure.", "Her voice stayed as steady as a rock."),
    ("like a house of cards", "Strength & power", "Fragile and ready to collapse.", "The plan collapsed like a house of cards."),

    # ---------------------------------------------------------- intelligence
    ("as sharp as a tack", "Cleverness & wit", "Mentally quick and perceptive.", "At ninety, she is still as sharp as a tack."),
    ("as clever as a fox", "Cleverness & wit", "Cunning and resourceful.", "He negotiated like a man as clever as a fox."),
    ("as wise as an owl", "Cleverness & wit", "Quietly wise and experienced.", "The old librarian seemed as wise as an owl."),
    ("as dumb as a box of rocks", "Cleverness & wit", "Extremely foolish (informal, rude).", "The villain was as dumb as a box of rocks."),
    ("as thick as two short planks", "Cleverness & wit", "Very stupid (British, informal).", "He is as thick as two short planks about money."),
    ("as mad as a hatter", "Cleverness & wit", "Wildly eccentric.", "The inventor is as mad as a hatter."),
    ("like a fish out of water", "Cleverness & wit", "Awkward and out of place.", "At the opera he felt like a fish out of water."),
    ("as easy as pie", "Cleverness & wit", "Effortless.", "The exam was as easy as pie."),
    ("as easy as ABC", "Cleverness & wit", "Very simple to learn.", "Reading music is as easy as ABC once you begin."),
    ("like riding a bicycle", "Cleverness & wit", "A skill you never forget.", "Speaking French came back like riding a bicycle."),

    # ------------------------------------------------------------- feelings
    ("as happy as a lark", "Feelings & mood", "Delighted and carefree.", "She was as happy as a lark all morning."),
    ("as happy as a clam", "Feelings & mood", "Content and untroubled.", "With a book and a fire he is as happy as a clam."),
    ("on cloud nine", "Feelings & mood", "Overjoyed.", "After the offer he was on cloud nine."),
    ("as sad as a wilting flower", "Feelings & mood", "Visibly drooping with sadness.", "She sat by the window, as sad as a wilting flower."),
    ("as miserable as sin", "Feelings & mood", "Extremely unhappy.", "He looked as miserable as sin in the rain."),
    ("like a bear with a sore head", "Feelings & mood", "Irritable and grumpy.", "Don't speak to him before coffee; he's like a bear with a sore head."),
    ("as nervous as a cat on a hot tin roof", "Feelings & mood", "Extremely agitated.", "Waiting for results, she was as nervous as a cat on a hot tin roof."),
    ("as cool as a cucumber", "Feelings & mood", "Calm under pressure.", "The pilot stayed as cool as a cucumber."),
    ("as white as death", "Feelings & mood", "Terrified and drained of colour.", "He came in as white as death."),
    ("as mad as a wet hen", "Feelings & mood", "Furious (American, informal).", "She was as mad as a wet hen about the delay."),
    ("like a ton of bricks", "Feelings & mood", "With sudden crushing force.", "The news hit me like a ton of bricks."),
    ("as pleased as Punch", "Feelings & mood", "Smugly delighted.", "He was as pleased as Punch with his new bicycle."),
    ("as proud as a peacock", "Feelings & mood", "Showily proud.", "She walked in, as proud as a peacock."),
    ("as jealous as Othello", "Feelings & mood", "Consumed by suspicion and envy.", "He grew as jealous as Othello over nothing."),
    ("like a weight off my shoulders", "Feelings & mood", "A sudden relief.", "Finishing the exams was like a weight off my shoulders."),
    ("as jumpy as a grasshopper", "Feelings & mood", "Restless and easily startled.", "By midnight he was as jumpy as a grasshopper."),

    # ---------------------------------------------------------------- beauty
    ("as pretty as a picture", "Beauty & appearance", "Charmingly attractive.", "The village was as pretty as a picture."),
    ("as fair as a rose", "Beauty & appearance", "Delicately beautiful.", "The bride looked as fair as a rose."),
    ("as ugly as sin", "Beauty & appearance", "Extremely unattractive.", "The new tower is as ugly as sin."),
    ("like a diamond in the rough", "Beauty & appearance", "Valuable but unpolished.", "The young singer is a diamond in the rough."),
    ("as smooth as silk", "Beauty & appearance", "Soft, flawless, effortless.", "Her voice was as smooth as silk."),
    ("as neat as a pin", "Beauty & appearance", "Tidy and precise.", "The little room was as neat as a pin."),
    ("as rough as a bear's back", "Beauty & appearance", "Coarse and unrefined.", "His hands were as rough as a bear's back."),
    ("like a bull in a china shop", "Beauty & appearance", "Clumsy and careless in a delicate place.", "He rearranged the shelves like a bull in a china shop."),

    # ------------------------------------------------------------------- age
    ("as old as the hills", "Age & time", "Extremely old.", "That joke is as old as the hills."),
    ("as young as spring", "Age & time", "Fresh and new.", "Her enthusiasm is as young as spring."),
    ("as fresh as a daisy", "Age & time", "Energetic and refreshed.", "After a nap she was as fresh as a daisy."),
    ("like yesterday", "Age & time", "Vividly recent in memory.", "I remember the first day like yesterday."),
    ("like clockwork", "Age & time", "With perfect regularity.", "The trains run like clockwork."),
    ("as quick as a wink", "Age & time", "In an instant.", "The afternoon passed as quick as a wink."),

    # ----------------------------------------------------------------- sound
    ("as quiet as a mouse", "Sound & silence", "Almost silent, especially to avoid notice.", "She crept in as quiet as a mouse."),
    ("as quiet as the grave", "Sound & silence", "Deeply, unnaturally silent.", "The hall went as quiet as the grave."),
    ("as loud as thunder", "Sound & silence", "Overwhelmingly loud.", "His laugh is as loud as thunder."),
    ("like music to my ears", "Sound & silence", "Extremely welcome to hear.", "The words 'you passed' were like music to my ears."),
    ("as smooth as honey", "Sound & silence", "Warm, sweet and flattering.", "He spoke in a voice as smooth as honey."),
    ("as clear as a bell", "Sound & silence", "Pure and easy to hear.", "Her singing was as clear as a bell."),

    # ----------------------------------------------------------------- nature
    ("as free as a bird", "Nature & elements", "Completely unrestricted.", "On holiday she felt as free as a bird."),
    ("as busy as a bee", "Nature & elements", "Constantly active.", "The market was as busy as a bee."),
    ("as gentle as a lamb", "Nature & elements", "Soft-natured and harmless.", "The huge dog is as gentle as a lamb."),
    ("as cold as ice", "Nature & elements", "Freezing, or emotionally distant.", "Her reply was as cold as ice."),
    ("as hot as an oven", "Nature & elements", "Extremely hot.", "The attic was as hot as an oven."),
    ("as dry as a bone", "Nature & elements", "Completely without moisture.", "The riverbed was as dry as a bone."),
    ("as wet as a drowned rat", "Nature & elements", "Soaked through.", "He came home as wet as a drowned rat."),
    ("as fresh as the morning air", "Nature & elements", "Crisp and invigorating.", "The breeze was as fresh as the morning air."),
    ("as wild as the wind", "Nature & elements", "Uncontrollable and reckless.", "The children ran as wild as the wind."),
    ("as deep as the sea", "Nature & elements", "Profound and unfathomable.", "Her patience is as deep as the sea."),
    ("like a storm in a teacup", "Nature & elements", "A great fuss about something trivial.", "The whole argument was a storm in a teacup."),
    ("as changeable as the weather", "Nature & elements", "Unpredictable from moment to moment.", "His moods are as changeable as the weather."),
    ("as hard as stone", "Nature & elements", "Unfeeling or unbreakable.", "Her expression was as hard as stone."),
    ("as soft as clay", "Nature & elements", "Easily shaped or persuaded.", "The young mind is as soft as clay."),

    # ---------------------------------------------------------------- animals
    ("as sly as a fox", "Animals & creatures", "Cunning and hard to catch.", "The salesman was as sly as a fox."),
    ("as brave as a lion", "Animals & creatures", "Fearless.", "The firefighter was as brave as a lion."),
    ("as timid as a rabbit", "Animals & creatures", "Easily frightened.", "He was as timid as a rabbit in the interview."),
    ("as stubborn as a mule", "Animals & creatures", "Impossible to persuade.", "My brother is as stubborn as a mule."),
    ("as blind as a bat", "Animals & creatures", "Unable to see well; also used for refusing to notice.", "Without my glasses I am as blind as a bat."),
    ("as busy as a beaver", "Animals & creatures", "Industrious and nonstop.", "She has been as busy as a beaver all week."),
    ("as hungry as a wolf", "Animals & creatures", "Ravenously hungry.", "After swimming we were as hungry as wolves."),
    ("as slippery as an eel", "Animals & creatures", "Hard to hold or to pin down.", "The witness was as slippery as an eel."),
    ("as dead as a doornail", "Animals & creatures", "Completely lifeless; utterly finished.", "The battery is as dead as a doornail."),
    ("like a moth to a flame", "Animals & creatures", "Irresistibly drawn to something harmful.", "He returns to that casino like a moth to a flame."),
    ("like a duck to water", "Animals & creatures", "Naturally at ease.", "She took to teaching like a duck to water."),
    ("like a fish in water", "Animals & creatures", "Perfectly comfortable and skilled.", "On stage he is like a fish in water."),
    ("like a bull at a gate", "Animals & creatures", "Rushing in without thinking.", "He charged at the problem like a bull at a gate."),
    ("as graceful as a swan", "Animals & creatures", "Elegant in movement.", "The dancer was as graceful as a swan."),
    ("as playful as a puppy", "Animals & creatures", "Full of cheerful energy.", "The toddler was as playful as a puppy."),
    ("like a lamb to the slaughter", "Animals & creatures", "Going innocently toward disaster.", "He walked into the meeting like a lamb to the slaughter."),

    # ------------------------------------------------------------------ food
    ("as sweet as sugar", "Food & taste", "Very sweet, or very kind.", "Her message was as sweet as sugar."),
    ("as sour as vinegar", "Food & taste", "Bitter in taste or temper.", "His mood was as sour as vinegar."),
    ("as bitter as gall", "Food & taste", "Deeply resentful.", "The defeat tasted as bitter as gall."),
    ("as nutty as a fruitcake", "Food & taste", "Completely crazy (informal).", "The plan is as nutty as a fruitcake."),
    ("as flat as a pancake", "Food & taste", "Lacking fizz or excitement.", "The party was as flat as a pancake."),
    ("as crisp as a biscuit", "Food & taste", "Dry and crunchy.", "The sheets were as crisp as a biscuit."),
    ("as rich as chocolate", "Food & taste", "Luxuriously deep.", "The coffee was as rich as chocolate."),
    ("like warm bread", "Food & taste", "Comforting and welcome.", "Her welcome was like warm bread on a cold day."),

    # ---------------------------------------------------------------- wealth
    ("as rich as Croesus", "Money & value", "Fabulously wealthy.", "The collector is as rich as Croesus."),
    ("as poor as a church mouse", "Money & value", "Extremely poor.", "After the trip they were as poor as church mice."),
    ("worth its weight in gold", "Money & value", "Extremely valuable.", "A good editor is worth her weight in gold."),
    ("as cheap as chips", "Money & value", "Very inexpensive.", "The tickets were as cheap as chips."),
    ("as dear as diamonds", "Money & value", "Extremely expensive.", "Those seats are as dear as diamonds."),
    ("like money down the drain", "Money & value", "Completely wasted.", "The repairs were like money down the drain."),

    # --------------------------------------------------------------- danger
    ("as dangerous as a rattlesnake", "Danger & risk", "Very hazardous.", "That shortcut is as dangerous as a rattlesnake."),
    ("like walking on thin ice", "Danger & risk", "In a risky, unstable situation.", "Discussing his salary felt like walking on thin ice."),
    ("like a time bomb", "Danger & risk", "A hidden threat ready to explode.", "The old wiring is like a time bomb."),
    ("as safe as houses", "Danger & risk", "Completely secure.", "Your money is as safe as houses here."),
    ("like a deer in the headlights", "Danger & risk", "Frozen by shock.", "He stood there like a deer in the headlights."),

    # --------------------------------------------------------------- health
    ("as fit as a fiddle", "Health & body", "In excellent condition.", "At seventy she is as fit as a fiddle."),
    ("as sick as a dog", "Health & body", "Very unwell.", "He was as sick as a dog all night."),
    ("as healthy as a horse", "Health & body", "Robust and strong.", "The baby is as healthy as a horse."),
    ("as pale as death", "Health & body", "Ghostly pale.", "The patient lay as pale as death."),
    ("as blind as a mole", "Health & body", "Very short-sighted.", "Without my lenses I am as blind as a mole."),

    # --------------------------------------------------------------- kindness
    ("as kind as a saint", "Kindness & heart", "Extremely generous and forgiving.", "The nurse was as kind as a saint."),
    ("as good as gold", "Kindness & heart", "Perfectly behaved.", "The children were as good as gold."),
    ("as gentle as a dove", "Kindness & heart", "Peaceful and tender.", "She spoke, as gentle as a dove."),
    ("as cold as a fish", "Kindness & heart", "Unemotional and unfriendly.", "His handshake was as cold as a fish."),
    ("as hard as flint", "Kindness & heart", "Unyielding and unsympathetic.", "The landlord's heart was as hard as flint."),

    # ----------------------------------------------------------------- sleep
    ("asleep as a log", "Sleep & rest", "Deeply and heavily asleep.", "By nine he was asleep as a log."),
    ("as tired as a dog", "Sleep & rest", "Completely exhausted.", "After the night shift I was as tired as a dog."),
    ("like a baby", "Sleep & rest", "Sleeping peacefully.", "She slept like a baby through the storm."),
    ("as drowsy as a dormouse", "Sleep & rest", "Sleepy and slow.", "The warm room made us as drowsy as dormice."),

    # ---------------------------------------------------------------- temper
    ("as cross as two sticks", "Temper & stubbornness", "Very annoyed (British).", "He was as cross as two sticks about the noise."),
    ("as stubborn as a rock", "Temper & stubbornness", "Immovable in opinion.", "On this point she is as stubborn as a rock."),
    ("as fiery as a volcano", "Temper & stubbornness", "Explosively angry.", "His temper is as fiery as a volcano."),
    ("as patient as Job", "Temper & stubbornness", "Endlessly forbearing.", "The teacher was as patient as Job."),

    # ---------------------------------------------------------------- memory
    ("like a sieve", "Memory & mind", "Unable to retain information.", "My memory is like a sieve these days."),
    ("as sharp as a razor", "Memory & mind", "Extremely quick and precise.", "Her recall is as sharp as a razor."),
    ("like an elephant", "Memory & mind", "Never forgetting.", "He remembers every slight, like an elephant."),
    ("like a broken record", "Memory & mind", "Repeating the same thing endlessly.", "He sounds like a broken record about the rules."),

    # -------------------------------------------------------------- honesty
    ("as straight as an arrow", "Honesty & truth", "Honest and direct.", "Her answers were as straight as an arrow."),
    ("as crooked as a dog's hind leg", "Honesty & truth", "Dishonest and untrustworthy.", "The deal was as crooked as a dog's hind leg."),
    ("as good as your word", "Honesty & truth", "Reliable in keeping promises.", "He is as good as his word."),
    ("like an open book", "Honesty & truth", "Completely transparent.", "His face is like an open book."),

    # -------------------------------------------------------------- freedom
    ("like a caged bird", "Freedom & limits", "Trapped and longing to escape.", "In that office she felt like a caged bird."),
    ("as free as the wind", "Freedom & limits", "Boundless and unconstrained.", "The cyclists rode as free as the wind."),
    ("like a chain around the neck", "Freedom & limits", "A heavy, inescapable burden.", "The debt was like a chain around his neck."),

    # --------------------------------------------------------------- weight
    ("like a millstone", "Weight & burden", "A crushing responsibility.", "The secret hung on him like a millstone."),
    ("like carrying the world on your shoulders", "Weight & burden", "Bearing an impossible load.", "As manager he feels like he is carrying the world on his shoulders."),

    # ----------------------------------------------------------- temperature
    ("as cold as a stone", "Heat & cold", "Chilly and unresponsive.", "The room was as cold as a stone."),
    ("as warm as toast", "Heat & cold", "Cosily warm.", "Tucked in bed, he was as warm as toast."),
    ("as freezing as the Arctic", "Heat & cold", "Bitterly cold.", "The wind was as freezing as the Arctic."),

    # --------------------------------------------------------------- texture
    ("as soft as velvet", "Texture & touch", "Smooth and luxurious.", "The moss was as soft as velvet."),
    ("as smooth as glass", "Texture & touch", "Perfectly even.", "The lake was as smooth as glass."),
    ("as sticky as glue", "Texture & touch", "Adhesive and clinging.", "The floor was as sticky as glue."),
    ("as rough as sandpaper", "Texture & touch", "Coarse to the touch, or harsh in manner.", "His voice was as rough as sandpaper."),
    ("as sharp as a needle", "Texture & touch", "Piercingly pointed or perceptive.", "The criticism was as sharp as a needle."),

    # ------------------------------------------------------------ movement
    ("like a rocket", "Speed & movement", "With explosive speed.", "The price went up like a rocket."),
    ("like a snail's pace", "Speed & movement", "Extremely slowly.", "Progress came at a snail's pace."),
    ("like a yo-yo", "Speed & movement", "Going up and down repeatedly.", "His weight goes up and down like a yo-yo."),
    ("like a whirlwind", "Speed & movement", "Fast, energetic and chaotic.", "She cleaned the kitchen like a whirlwind."),
    ("like a shadow", "Speed & movement", "Following closely and silently.", "The dog followed him like a shadow."),
    ("like clockwork", "Speed & movement", "With flawless regularity.", "The ceremony ran like clockwork."),
]
