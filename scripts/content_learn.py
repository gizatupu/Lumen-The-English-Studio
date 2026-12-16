"""Lesson curriculum and reading comprehension passages."""

LESSONS = [
    {
        "id": "nouns", "title": "Nouns", "level": "A1", "minutes": 8, "icon": "◈",
        "summary": "Name people, places, things and ideas — and get plurals and possession right.",
        "sections": [
            {"h": "What a noun does", "p": [
                "A noun names a person, a place, a thing, or an idea. Every English sentence needs at least one noun or pronoun to be about something.",
                "Common nouns name general things (city, teacher, hope). Proper nouns name specific ones and always take a capital letter (Paris, Ms. Okafor, Tuesday)."],
             "ex": [{"t": "The <b>teacher</b> gave the <b>class</b> a <b>test</b>.", "n": "three common nouns"},
                    {"t": "<b>Amara</b> flew to <b>Lisbon</b> on <b>Friday</b>.", "n": "three proper nouns"}]},
            {"h": "Concrete and abstract", "p": [
                "Concrete nouns are things you can experience with your senses: rain, bicycle, cinnamon.",
                "Abstract nouns name qualities, feelings and ideas you cannot touch: courage, freedom, jealousy, time."],
             "ex": [{"t": "Her <b>kindness</b> gave him <b>hope</b>.", "n": "both abstract"},
                    {"t": "The <b>coffee</b> smelled of <b>cinnamon</b>.", "n": "both concrete"}]},
            {"h": "Countable and uncountable", "p": [
                "Countable nouns take a number and have plurals: one book, two books. Uncountable nouns (mass nouns) have no plural and no 'a': water, advice, information, furniture, music.",
                "To count an uncountable noun, use a container or a unit: a glass of water, a piece of advice, two items of furniture."],
             "ex": [{"t": "She gave me <b>three good ideas</b>.", "n": "countable"},
                    {"t": "She gave me <b>some good advice</b>.", "n": "uncountable — never 'advices'"}]},
            {"h": "Plurals and possessives", "p": [
                "Most plurals add -s. Words ending in s, sh, ch, x, z add -es (boxes). Consonant + y becomes -ies (city → cities). Some are irregular: child → children, mouse → mice, tooth → teeth, fish → fish.",
                "The possessive shows ownership: add 's to a singular noun (the dog's bowl) and just an apostrophe to a plural ending in -s (the dogs' bowls)."],
             "ex": [{"t": "The <b>children's</b> coats are in the <b>teachers'</b> room.", "n": "irregular plural + two possessives"}]}],
        "quiz": [
            {"q": "Which word is an abstract noun?", "o": ["table", "courage", "rain", "bicycle"], "a": 1, "why": "Courage is a quality you cannot touch, so it is abstract."},
            {"q": "Choose the correct plural: one city, two ____.", "o": ["citys", "cities", "cityes", "city"], "a": 1, "why": "A consonant before -y becomes -ies: city → cities."},
            {"q": "Which sentence uses an uncountable noun correctly?", "o": ["She gave me two advices.", "She gave me an advice.", "She gave me some advice.", "She gave me advices."], "a": 2, "why": "Advice is uncountable: use 'some' or 'a piece of'."},
            {"q": "Where does the apostrophe go? 'The toys belonging to the boys'", "o": ["the boys's toys", "the boys' toys", "the boy's toys", "the bo'ys toys"], "a": 1, "why": "Boys is a plural ending in -s, so add only an apostrophe."}]
    },
    {
        "id": "verbs", "title": "Verbs", "level": "A1", "minutes": 9, "icon": "⚡",
        "summary": "The engine of every sentence: action, linking and helping verbs.",
        "sections": [
            {"h": "Action and linking verbs", "p": [
                "Action verbs describe what the subject does: run, build, whisper, decide.",
                "Linking verbs connect the subject to a description of it. The most common are be, seem, become, feel, look, taste, smell, sound."],
             "ex": [{"t": "She <b>painted</b> the wall.", "n": "action"},
                    {"t": "The wall <b>looks</b> beautiful.", "n": "linking — 'looks' links wall to beautiful"}]},
            {"h": "Helping verbs and verb phrases", "p": [
                "Helping (auxiliary) verbs combine with a main verb to build tenses, questions and negatives: be, have, do, and the modals will, can, should, must, may, might.",
                "The verb phrase is the whole group: 'has been waiting', 'would have finished', 'does not like'."],
             "ex": [{"t": "They <b>have been waiting</b> for an hour.", "n": "have + been + waiting"},
                    {"t": "<b>Do</b> you <b>like</b> jazz?", "n": "'do' carries the question"}]},
            {"h": "Subject–verb agreement", "p": [
                "A singular subject takes a singular verb; a plural subject takes a plural verb. The trick is finding the real subject, which may sit far from the verb.",
                "Ignore phrases between the subject and the verb: 'The box of old letters was heavy' — the subject is box, not letters."],
             "ex": [{"t": "The <b>list</b> of names <b>is</b> on the desk.", "n": "subject is 'list'"},
                    {"t": "Each of the students <b>has</b> a locker.", "n": "'each' is singular"}]}],
        "quiz": [
            {"q": "Which is a linking verb?", "o": ["jump", "seem", "write", "throw"], "a": 1, "why": "Seem connects the subject to a description rather than showing an action."},
            {"q": "Choose the correct agreement: 'The bouquet of roses ____ lovely.'", "o": ["smell", "smells", "smelling", "have smelled"], "a": 1, "why": "The subject is bouquet (singular), not roses."},
            {"q": "What is the verb phrase in 'She might have forgotten the key'?", "o": ["She might", "might have forgotten", "have forgotten the key", "forgotten"], "a": 1, "why": "Modal + auxiliary + main verb form the verb phrase."},
            {"q": "Which sentence is correct?", "o": ["Each of them are ready.", "Each of them is ready.", "Each of them were ready.", "Each of them be ready."], "a": 1, "why": "'Each' is singular, so it takes 'is'."}]
    },
    {
        "id": "adjectives", "title": "Adjectives", "level": "A1", "minutes": 7, "icon": "✧",
        "summary": "Describe nouns in the right order and compare them correctly.",
        "sections": [
            {"h": "Where adjectives go", "p": [
                "An adjective can sit before a noun (a quiet street) or after a linking verb (the street is quiet).",
                "When several adjectives stack up, English has a fixed order: opinion, size, age, shape, colour, origin, material, purpose. We say 'a lovely little old rectangular brown Italian wooden writing desk' without thinking about it."],
             "ex": [{"t": "a <b>beautiful old stone</b> bridge", "n": "opinion → age → material"},
                    {"t": "a <b>big black</b> dog", "n": "size → colour"}]},
            {"h": "Comparatives and superlatives", "p": [
                "Short adjectives add -er and -est: fast, faster, fastest. Longer adjectives use more and most: interesting, more interesting, most interesting.",
                "Never use both: 'more faster' is wrong. Irregular forms: good/better/best, bad/worse/worst, far/further/furthest."],
             "ex": [{"t": "This road is <b>narrower</b> than the last one.", "n": "-er for a two-syllable adjective"},
                    {"t": "It is the <b>most</b> interesting book I own.", "n": "most for a long adjective"}]},
            {"h": "Comparing with as ... as", "p": [
                "Use 'as + adjective + as' for equality: 'She is as tall as her father.'",
                "For strong feelings use 'not as ... as', 'far more', 'much less', or 'the least'."],
             "ex": [{"t": "The second test was <b>not as hard as</b> the first.", "n": "less hard"},
                    {"t": "This is <b>by far the best</b> option.", "n": "emphasis"}]}],
        "quiz": [
            {"q": "Which order sounds natural?", "o": ["a wooden lovely old table", "a lovely old wooden table", "an old wooden lovely table", "a wooden old lovely table"], "a": 1, "why": "Opinion comes before age, and age before material."},
            {"q": "Choose the correct comparative.", "o": ["more easier", "easier", "easiest", "most easy"], "a": 1, "why": "Easy → easier. Never combine 'more' with -er."},
            {"q": "What is the superlative of 'bad'?", "o": ["baddest", "most bad", "worst", "worse"], "a": 2, "why": "Bad → worse → worst."},
            {"q": "Complete: 'This coffee is ____ than the one I had yesterday.'", "o": ["strong", "strongest", "stronger", "most strong"], "a": 2, "why": "Comparing two things uses the comparative: stronger."}]
    },
    {
        "id": "adverbs", "title": "Adverbs", "level": "A2", "minutes": 7, "icon": "➤",
        "summary": "Modify verbs, adjectives and whole sentences with precision.",
        "sections": [
            {"h": "What adverbs modify", "p": [
                "Adverbs tell us how, when, where, how often, or to what degree: quickly, yesterday, outside, always, extremely.",
                "Many are formed with -ly (soft → softly), but not all: fast, hard, late, well, soon."],
             "ex": [{"t": "She spoke <b>softly</b>.", "n": "how"},
                    {"t": "He <b>never</b> arrives <b>late</b>.", "n": "how often + when"}]},
            {"h": "Placement changes meaning", "p": [
                "'Only she called me' means nobody else called. 'She only called me' means she did nothing else. Adverbs like only, even, just and almost sit directly before the word they affect.",
                "Frequency adverbs (always, usually, often, sometimes, never) go before the main verb but after 'be': 'She is always early' / 'She always arrives early'."],
             "ex": [{"t": "I <b>almost</b> fell.", "n": "nearly"},
                    {"t": "They <b>usually</b> eat at seven.", "n": "frequency before main verb"}]},
            {"h": "Adjective or adverb?", "p": [
                "Adjectives describe nouns; adverbs describe verbs, adjectives or other adverbs. 'She is a careful driver' (adjective) versus 'She drives carefully' (adverb).",
                "Sense verbs (feel, taste, smell, look, sound) take adjectives: 'The soup tastes good', not 'tastes well'."],
             "ex": [{"t": "He works <b>hard</b>.", "n": "adverb form of hard"},
                    {"t": "He is a <b>hard</b> worker.", "n": "adjective"}]}],
        "quiz": [
            {"q": "Choose the correct sentence.", "o": ["She sings beautiful.", "She sings beautifully.", "She sings beauty.", "She beautiful sings."], "a": 1, "why": "An adverb describes how she sings."},
            {"q": "Where does 'always' normally go?", "o": ["She always is late.", "She is always late.", "Always she is late.", "She is late always."], "a": 1, "why": "Frequency adverbs follow the verb 'be'."},
            {"q": "Which word is an adverb?", "o": ["friendly", "lonely", "quickly", "lovely"], "a": 2, "why": "Quickly describes how something is done; the others are adjectives."},
            {"q": "Complete: 'The bread smells ____.'", "o": ["deliciously", "delicious", "deliciousness", "more deliciously"], "a": 1, "why": "Sense verbs such as smell take an adjective."}]
    },
    {
        "id": "pronouns", "title": "Pronouns", "level": "A1", "minutes": 8, "icon": "◉",
        "summary": "Replace nouns without confusing your reader.",
        "sections": [
            {"h": "Subject and object pronouns", "p": [
                "Subject pronouns do the action: I, you, he, she, it, we, they. Object pronouns receive it: me, you, him, her, it, us, them.",
                "A quick test: remove the other person. 'Between you and I' fails because you would not say 'between I'."],
             "ex": [{"t": "<b>She</b> gave <b>him</b> the map.", "n": "subject + object"},
                    {"t": "The prize went to <b>her</b> and <b>me</b>.", "n": "both objects"}]},
            {"h": "Possessives and reflexives", "p": [
                "Possessive adjectives sit before nouns (my, your, his, her, its, our, their). Possessive pronouns stand alone (mine, yours, his, hers, ours, theirs).",
                "Reflexive pronouns end in -self or -selves and point back to the subject: I taught myself."],
             "ex": [{"t": "This seat is <b>mine</b>; that one is <b>yours</b>.", "n": "possessive pronouns"},
                    {"t": "They built the house <b>themselves</b>.", "n": "reflexive"}]},
            {"h": "Relative pronouns", "p": [
                "Who refers to people, which to things, that to either, and whose to possession.",
                "In formal writing, use whom for the object: 'the person whom we met'."],
             "ex": [{"t": "The scientist <b>who</b> discovered it won a prize.", "n": "person"},
                    {"t": "The book <b>that</b> I lost was borrowed.", "n": "thing"}]}],
        "quiz": [
            {"q": "Choose the correct pronoun: 'Between you and ____, the plan is risky.'", "o": ["I", "me", "myself", "mine"], "a": 1, "why": "After a preposition we need the object pronoun: me."},
            {"q": "Which is a possessive pronoun?", "o": ["my", "mine", "me", "myself"], "a": 1, "why": "Mine stands alone; 'my' needs a noun after it."},
            {"q": "Complete: 'The film ____ we watched was French.'", "o": ["who", "whom", "that", "whose"], "a": 2, "why": "Use that or which for things."},
            {"q": "Which sentence is correct?", "o": ["Him and me went home.", "He and I went home.", "He and me went home.", "Him and I went home."], "a": 1, "why": "Both pronouns are subjects, so use he and I."}]
    },
    {
        "id": "prepositions", "title": "Prepositions", "level": "A2", "minutes": 9, "icon": "→",
        "summary": "Master in, on, at and the traps learners fall into.",
        "sections": [
            {"h": "Time: in, on, at", "p": [
                "Use in for long periods (in 2024, in June, in the morning), on for days and dates (on Monday, on 5 May), and at for precise times and points (at 7 p.m., at noon, at night).",
                "Notice the exceptions: at night, in the morning, on the weekend (American) but at the weekend (British)."],
             "ex": [{"t": "We meet <b>at</b> noon <b>on</b> Friday <b>in</b> July.", "n": "three scales of time"}]},
            {"h": "Place and movement", "p": [
                "In = inside an area; on = touching a surface; at = a point or location. Movement adds to and into: 'walk to the door', 'drive into the garage'.",
                "Above/below refer to levels, over/under can also mean covering: 'a blanket over the bed'."],
             "ex": [{"t": "The keys are <b>in</b> the drawer, <b>on</b> the shelf, <b>at</b> the front.", "n": "inside, surface, point"},
                    {"t": "She jumped <b>into</b> the pool.", "n": "movement inward"}]},
            {"h": "Dependent prepositions", "p": [
                "Some words simply choose a partner: depend on, interested in, afraid of, good at, listen to, arrive at (a place), agree with (a person).",
                "Learn these in chunks. A wrong preposition is one of the most noticeable mistakes in English."],
             "ex": [{"t": "I am interested <b>in</b> architecture.", "n": "not 'interested on'"},
                    {"t": "We arrived <b>at</b> the station.", "n": "not 'arrived to'"}]}],
        "quiz": [
            {"q": "Complete: 'The meeting is ____ Monday morning.'", "o": ["in", "on", "at", "by"], "a": 1, "why": "Days take 'on'."},
            {"q": "Which is correct?", "o": ["I am good in maths.", "I am good at maths.", "I am good on maths.", "I am good for maths."], "a": 1, "why": "The fixed phrase is 'good at'."},
            {"q": "Complete: 'She arrived ____ the airport at six.'", "o": ["to", "at", "in", "on"], "a": 1, "why": "Arrive at a point or building; arrive in a city or country."},
            {"q": "Choose the natural sentence.", "o": ["I depend of my team.", "I depend on my team.", "I depend at my team.", "I depend in my team."], "a": 1, "why": "'Depend on' is a fixed partnership."}]
    },
    {
        "id": "conjunctions", "title": "Conjunctions", "level": "A2", "minutes": 7, "icon": "∞",
        "summary": "Join ideas smoothly and punctuate the joins correctly.",
        "sections": [
            {"h": "Coordinating conjunctions", "p": [
                "For, and, nor, but, or, yet, so (FANBOYS) join equal parts: words, phrases, or whole clauses.",
                "When they join two full clauses, put a comma before the conjunction: 'I wanted to swim, but the pool was closed.'"],
             "ex": [{"t": "Tea <b>or</b> coffee?", "n": "joining words"},
                    {"t": "It rained all night, <b>so</b> the match was cancelled.", "n": "joining clauses"}]},
            {"h": "Subordinating conjunctions", "p": [
                "Because, although, while, since, unless, if, after, before, until introduce a dependent clause. The dependent clause can come first, but then it needs a comma.",
                "If the dependent clause follows the main clause, no comma is needed: 'We stayed home because it rained.'"],
             "ex": [{"t": "<b>Although</b> she was tired, she kept walking.", "n": "comma after the fronted clause"},
                    {"t": "She kept walking <b>although</b> she was tired.", "n": "no comma"}]},
            {"h": "Correlative pairs", "p": [
                "Some conjunctions travel in pairs: either ... or, neither ... nor, not only ... but also, both ... and.",
                "Keep the two halves parallel in grammar: 'not only sang but also danced'."],
             "ex": [{"t": "<b>Neither</b> the manager <b>nor</b> the staff knew.", "n": "paired conjunction"}]}],
        "quiz": [
            {"q": "Which word is a coordinating conjunction?", "o": ["because", "although", "but", "unless"], "a": 2, "why": "But is one of the FANBOYS; the others are subordinating."},
            {"q": "Where does the comma go? 'When the bell rang the students left.'", "o": ["When, the bell rang the students left.", "When the bell rang, the students left.", "When the bell rang the students, left.", "No comma needed"], "a": 1, "why": "A fronted dependent clause is followed by a comma."},
            {"q": "Complete the pair: 'She is not only talented ____ hardworking.'", "o": ["and", "but also", "or", "so"], "a": 1, "why": "'Not only ... but also' is a fixed pair."},
            {"q": "Which sentence is punctuated correctly?", "o": ["I was tired, and I went to bed.", "I was tired and, I went to bed.", "I was tired and I went to bed,", "I was tired; and I went to bed."], "a": 0, "why": "A comma before a coordinating conjunction joining two clauses."}]
    },
    {
        "id": "articles", "title": "Articles & Determiners", "level": "A2", "minutes": 8, "icon": "❖",
        "summary": "When to say a, an, the — or nothing at all.",
        "sections": [
            {"h": "A, an, the", "p": [
                "Use a or an for one non-specific thing: 'I need a pen.' Use an before a vowel sound, not a vowel letter: an hour, a university.",
                "Use the when both speaker and listener know which one: 'the pen on my desk'. Use the for unique things: the sun, the internet."],
             "ex": [{"t": "I bought <b>a</b> book and <b>the</b> book was excellent.", "n": "first mention, then known"},
                    {"t": "She waited <b>an</b> hour for <b>a</b> taxi.", "n": "vowel sound, consonant sound"}]},
            {"h": "The zero article", "p": [
                "No article with plural or uncountable nouns in a general sense: 'Cats are independent', 'Water boils at 100°C'.",
                "No article with most countries, cities, languages, meals, and transport phrases: 'go to school', 'by bus', 'speak Spanish', 'have breakfast'."],
             "ex": [{"t": "<b>Life</b> is short.", "n": "general idea"},
                    {"t": "He travelled to <b>Japan</b> by <b>train</b>.", "n": "no article"}]},
            {"h": "Determiners and quantity", "p": [
                "Determiners include articles, possessives, demonstratives (this, that) and quantifiers (some, any, many, much, few, little, each, every).",
                "Use some in positive sentences and any in negatives and questions: 'I have some time.' 'Do you have any time?'"],
             "ex": [{"t": "<b>Few</b> people came, but <b>a few</b> stayed late.", "n": "few = almost none; a few = some"}]}],
        "quiz": [
            {"q": "Choose the correct article: 'She is ____ honest person.'", "o": ["a", "an", "the", "no article"], "a": 1, "why": "Honest begins with a vowel sound, so use 'an'."},
            {"q": "Which sentence needs no article?", "o": ["I love the music.", "I love music.", "I love a music.", "I love an music."], "a": 1, "why": "Uncountable nouns in a general sense take no article."},
            {"q": "Complete: 'He went to ____ university in London.'", "o": ["a", "an", "the", "no article"], "a": 0, "why": "University begins with a 'y' sound, so use 'a'."},
            {"q": "Choose the correct sentence.", "o": ["I don't have some money.", "Do you have some money?", "I don't have any money.", "I don't have many money."], "a": 2, "why": "Negatives use 'any'; 'money' is uncountable so not 'many'."}]
    },
    {
        "id": "sentences", "title": "Sentence Structure", "level": "B1", "minutes": 10, "icon": "≡",
        "summary": "Build clear sentences and spot fragments and run-ons.",
        "sections": [
            {"h": "The core pattern", "p": [
                "Most English sentences follow subject + verb + object (SVO): 'The chef / burned / the sauce.' Adverbials can move: 'Last night the chef burned the sauce.'",
                "A complete sentence needs a subject, a finite verb, and a complete thought."],
             "ex": [{"t": "<b>The crowd</b> <b>cheered</b>.", "n": "subject + verb is enough"},
                    {"t": "<b>She</b> <b>sent</b> <b>the letter</b> <b>yesterday</b>.", "n": "SVO + time"}]},
            {"h": "Fragments and run-ons", "p": [
                "A fragment is a piece of a sentence pretending to be one: 'Because the train was late.' Add a main clause: 'Because the train was late, we missed the film.'",
                "A run-on joins two complete sentences with no punctuation. Fix it with a full stop, a semicolon, or a comma plus conjunction."],
             "ex": [{"t": "It was raining; we stayed inside.", "n": "semicolon fixes a run-on"}]},
            {"h": "Clauses and variety", "p": [
                "An independent clause stands alone. A dependent clause cannot: 'when the phone rang'.",
                "Vary sentence length and opening. Starting with an adverb, a prepositional phrase, or a participle creates rhythm: 'Without warning, the lights went out.'"],
             "ex": [{"t": "<b>Having finished the report</b>, she went home.", "n": "participial opener"}]}],
        "quiz": [
            {"q": "Which is a fragment?", "o": ["The dog barked.", "Because the dog barked.", "The dog barked loudly.", "Barking, the dog ran."], "a": 1, "why": "'Because' makes it dependent; it needs a main clause."},
            {"q": "How do you fix a run-on?", "o": ["Add a comma anywhere", "Join with a semicolon or a full stop", "Remove the verb", "Capitalise every word"], "a": 1, "why": "A semicolon or full stop separates two independent clauses."},
            {"q": "What is the subject in 'The box of old letters was heavy'?", "o": ["box", "letters", "old letters", "was"], "a": 0, "why": "The head noun of the subject phrase is 'box'."},
            {"q": "Which sentence is complete?", "o": ["Although the weather was bad.", "Running through the park.", "The team celebrated the win.", "Which surprised everyone."], "a": 2, "why": "Only this one has a subject and a finite verb."}]
    },
    {
        "id": "tenses", "title": "Tenses", "level": "B1", "minutes": 12, "icon": "◑",
        "summary": "Twelve tenses, and when each one earns its place.",
        "sections": [
            {"h": "The three times, four aspects", "p": [
                "English combines three times (past, present, future) with four aspects (simple, continuous, perfect, perfect continuous).",
                "Simple = a fact or habit. Continuous = in progress. Perfect = completed with a link to another time. Perfect continuous = duration up to a point."],
             "ex": [{"t": "I <b>write</b> every morning.", "n": "present simple, habit"},
                    {"t": "I <b>am writing</b> now.", "n": "present continuous, in progress"},
                    {"t": "I <b>have written</b> three pages.", "n": "present perfect, result now"},
                    {"t": "I <b>have been writing</b> since dawn.", "n": "duration up to now"}]},
            {"h": "The tenses that carry the most weight", "p": [
                "Present perfect (have + past participle) connects past to now: 'I have lost my keys' (so I cannot get in).",
                "Past simple is for finished times: 'I lost my keys yesterday.' Time expressions decide: yesterday, last week, in 2019 → past simple.",
                "Past continuous sets a scene interrupted by a past simple event: 'I was cooking when she called.'"],
             "ex": [{"t": "She <b>has lived</b> here since 2015.", "n": "still true now"},
                    {"t": "She <b>lived</b> here in 2015.", "n": "finished time"}]},
            {"h": "Talking about the future", "p": [
                "Will for decisions, promises and predictions. Going to for plans and visible evidence. Present continuous for arranged appointments. Present simple for timetables.",
                "Future perfect (will have + participle) looks back from a future point: 'By June we will have finished.'"],
             "ex": [{"t": "Look at those clouds — it <b>is going to</b> rain.", "n": "evidence"},
                    {"t": "The train <b>leaves</b> at 6:40.", "n": "timetable"},
                    {"t": "I <b>will</b> help you.", "n": "offer"}]}],
        "quiz": [
            {"q": "Choose the best form: 'I ____ in this city since 2019.'", "o": ["live", "lived", "have lived", "am living"], "a": 2, "why": "'Since' with a situation continuing to now needs the present perfect."},
            {"q": "Complete: 'She ____ dinner when the phone rang.'", "o": ["cooked", "was cooking", "has cooked", "cooks"], "a": 1, "why": "A background action interrupted by a past event uses the past continuous."},
            {"q": "Which sentence describes a timetable?", "o": ["I will meet her tomorrow.", "The film starts at eight.", "I am going to rest.", "I have rested."], "a": 1, "why": "Present simple expresses fixed schedules."},
            {"q": "Choose the correct sentence.", "o": ["I have seen him yesterday.", "I saw him yesterday.", "I have saw him yesterday.", "I seen him yesterday."], "a": 1, "why": "'Yesterday' is finished time, so use the past simple."}]
    },
    {
        "id": "punctuation", "title": "Punctuation", "level": "B1", "minutes": 9, "icon": "§",
        "summary": "Punctuation is pacing for the reader's mind.",
        "sections": [
            {"h": "The comma", "p": [
                "Use commas to separate items in a list, after an introductory phrase, and around extra information that could be removed.",
                "Do not join two complete sentences with only a comma — that is a comma splice."],
             "ex": [{"t": "We bought bread, cheese, olives, and figs.", "n": "list"},
                    {"t": "After the storm, the garden looked new.", "n": "introductory phrase"},
                    {"t": "My brother, who lives in Oslo, is visiting.", "n": "extra information"}]},
            {"h": "Semicolon, colon, dash", "p": [
                "A semicolon joins two closely related complete sentences: 'The road was empty; we drove faster.'",
                "A colon introduces an explanation or a list: 'She had one rule: never guess.' A dash adds emphasis or an aside — sparingly."],
             "ex": [{"t": "He had one talent: making people laugh.", "n": "colon before explanation"}]},
            {"h": "Apostrophes and quotation marks", "p": [
                "Apostrophes show possession (the cat's bowl) and contractions (do not → don't). Its = possession; it's = it is.",
                "Use double quotation marks for speech in most styles, and place the full stop inside if the quote is a complete sentence."],
             "ex": [{"t": "<b>It's</b> clear the dog lost <b>its</b> collar.", "n": "it is / belonging to it"}]}],
        "quiz": [
            {"q": "Which sentence uses a semicolon correctly?", "o": ["I was late; because the bus broke down.", "The road was empty; we drove faster.", "We bought bread; cheese; and figs.", "Although tired; she continued."], "a": 1, "why": "A semicolon joins two independent clauses."},
            {"q": "Choose the correct form.", "o": ["Its raining and the dog lost it's bone.", "It's raining and the dog lost its bone.", "Its raining and the dog lost its bone.", "It's raining and the dog lost it's bone."], "a": 1, "why": "It's = it is; its = belonging to it."},
            {"q": "What does a colon usually introduce?", "o": ["A contrast", "An explanation or list", "A question", "A quotation only"], "a": 1, "why": "Colons set up what follows."},
            {"q": "Where is the comma needed? 'My sister who lives in Rome is a doctor.' (She has one sister.)", "o": ["After sister and after Rome", "After My", "After lives", "Nowhere"], "a": 0, "why": "Non-defining information is enclosed in commas."}]
    },
    {
        "id": "confused", "title": "Commonly Confused Words", "level": "B1", "minutes": 10, "icon": "⇄",
        "summary": "The pairs that trip up even native speakers.",
        "sections": [
            {"h": "Sound-alikes", "p": [
                "Their (belonging to them) / there (a place or 'exists') / they're (they are).",
                "Your (belonging to you) / you're (you are). Its (belonging to it) / it's (it is). To (direction) / too (also, excessively) / two (the number)."],
             "ex": [{"t": "<b>They're</b> putting <b>their</b> bags over <b>there</b>.", "n": "all three in one"}]},
            {"h": "Affect and effect", "p": [
                "Affect is usually a verb meaning to influence: 'Rain affects the harvest.'",
                "Effect is usually a noun meaning the result: 'The effect was dramatic.' (Effect as a verb means to bring about: 'effect change'.)"],
             "ex": [{"t": "The new law <b>affected</b> thousands; its <b>effect</b> was immediate.", "n": "verb + noun"}]},
            {"h": "Precision pairs", "p": [
                "Fewer counts things (fewer apples); less measures amount (less sugar).",
                "Lie (to recline) / lay (to place something). Rise (to go up by itself) / raise (to lift something).",
                "Imply is what a speaker suggests; infer is what a listener concludes."],
             "ex": [{"t": "<b>Fewer</b> people, <b>less</b> noise.", "n": "countable vs amount"},
                    {"t": "She <b>implied</b> doubt; I <b>inferred</b> refusal.", "n": "speaker vs listener"}]}],
        "quiz": [
            {"q": "Complete: 'The weather ____ my mood.'", "o": ["effected", "affected", "effect", "affect"], "a": 1, "why": "You need the verb 'affect' (to influence)."},
            {"q": "Choose the correct sentence.", "o": ["There going to bring they're dog.", "They're going to bring their dog.", "Their going to bring there dog.", "They're going to bring there dog."], "a": 1, "why": "They're = they are; their = belonging to them."},
            {"q": "Which is correct?", "o": ["less apples", "fewer apples", "fewer sugar", "less apples"], "a": 1, "why": "Use fewer with countable nouns."},
            {"q": "Complete: 'Please ____ the book on the table.'", "o": ["lie", "lay", "laid", "lain"], "a": 1, "why": "Lay means to place something; it takes an object."}]
    },
    {
        "id": "figures", "title": "Figures of Speech", "level": "B2", "minutes": 9, "icon": "✺",
        "summary": "Simile, metaphor, personification, hyperbole, irony and more.",
        "sections": [
            {"h": "Comparison", "p": [
                "A simile compares using like or as: 'Her voice was as smooth as silk.'",
                "A metaphor states that one thing is another: 'The city is a jungle.' An extended metaphor carries the comparison through several sentences."],
             "ex": [{"t": "He is a rock in a crisis.", "n": "metaphor"},
                    {"t": "He stood like a rock.", "n": "simile"}]},
            {"h": "Giving life and exaggeration", "p": [
                "Personification gives human qualities to non-human things: 'The wind whispered through the reeds.'",
                "Hyperbole is deliberate exaggeration: 'I have told you a million times.' Litotes understates: 'not bad' for 'very good'."],
             "ex": [{"t": "The old house groaned in the storm.", "n": "personification"}]},
            {"h": "Irony, oxymoron, onomatopoeia", "p": [
                "Irony says the opposite of what is meant, or describes a twist between expectation and reality: 'What a lovely day,' said during a downpour.",
                "An oxymoron pairs opposites (deafening silence); onomatopoeia uses words that imitate sound (buzz, sizzle, thud)."],
             "ex": [{"t": "The silence was deafening.", "n": "oxymoron"},
                    {"t": "Bees buzzed; bacon sizzled.", "n": "onomatopoeia"}]}],
        "quiz": [
            {"q": "What is 'The moon was a silver coin'?", "o": ["Simile", "Metaphor", "Personification", "Hyperbole"], "a": 1, "why": "It states the moon IS a coin, without like or as."},
            {"q": "Which sentence uses personification?", "o": ["The wind whispered through the reeds.", "The wind was strong.", "The wind blew like a train.", "The wind is cold."], "a": 0, "why": "Whispering is a human action given to wind."},
            {"q": "'I've told you a million times' is an example of…", "o": ["Litotes", "Hyperbole", "Irony", "Oxymoron"], "a": 1, "why": "It is deliberate exaggeration."},
            {"q": "Which pair is an oxymoron?", "o": ["bitter sweet", "very sweet", "sweet as honey", "sweetness"], "a": 0, "why": "Bitter and sweet are opposites joined together."}]
    },
    {
        "id": "wordbuilding", "title": "Word Formation", "level": "B2", "minutes": 10, "icon": "❖",
        "summary": "Grow your vocabulary with prefixes, suffixes and roots.",
        "sections": [
            {"h": "Prefixes change meaning", "p": [
                "Common prefixes: un- (not), re- (again), pre- (before), mis- (wrongly), over- (too much), under- (too little), sub- (under), trans- (across), anti- (against), co- (together).",
                "Prefixes rarely change the part of speech: happy → unhappy (still an adjective)."],
             "ex": [{"t": "<b>re</b>write, <b>mis</b>understand, <b>over</b>sleep, <b>co</b>operate", "n": "meaning shifts"}]},
            {"h": "Suffixes change grammar", "p": [
                "Noun suffixes: -tion, -ment, -ness, -ity, -er, -ist, -ship. Adjective suffixes: -ful, -less, -able, -ive, -ous, -al. Verb suffixes: -ise/-ize, -ify, -en. Adverb: -ly.",
                "So one root can become a family: create, creation, creative, creativity, creator, creatively."],
             "ex": [{"t": "hope → <b>hopeful</b> → <b>hopeless</b> → <b>hopelessly</b>", "n": "suffix chain"}]},
            {"h": "Roots unlock meaning", "p": [
                "Learn roots and you can decode thousands of words: spect (look) gives inspect, respect, spectator, perspective. Dict (say) gives dictate, predict, contradict.",
                "Greek and Latin roots carry the core meaning; affixes adjust it."],
             "ex": [{"t": "<b>tele</b> (far) + <b>scope</b> (see) = telescope", "n": "two roots"}]}],
        "quiz": [
            {"q": "What does the prefix 'mis-' mean?", "o": ["again", "wrongly", "before", "against"], "a": 1, "why": "Mis- signals error: misunderstand, misplace."},
            {"q": "Which suffix makes a noun?", "o": ["-ful", "-ness", "-ly", "-ive"], "a": 1, "why": "Kind → kindness."},
            {"q": "The root 'spect' means…", "o": ["to write", "to look", "to speak", "to carry"], "a": 1, "why": "Inspect, spectator and perspective all involve looking."},
            {"q": "Which word is formed from 'dict' (to say)?", "o": ["predict", "inspect", "construct", "transport"], "a": 0, "why": "Predict literally means 'say beforehand'."}]
    },
    {
        "id": "register", "title": "Register & Tone", "level": "C1", "minutes": 8, "icon": "◐",
        "summary": "Choose words that fit the room you are in.",
        "sections": [
            {"h": "Formal, neutral, informal", "p": [
                "Formal English avoids contractions and slang, prefers Latinate vocabulary, and uses complete structures: 'We regret to inform you…'",
                "Informal English uses contractions, phrasal verbs and direct address: 'Sorry, we can't make it.' Neutral writing sits between them."],
             "ex": [{"t": "Formal: <b>request</b> · Neutral: <b>ask for</b> · Informal: <b>grab</b>", "n": "same idea, three registers"}]},
            {"h": "Connotation", "p": [
                "Denotation is the dictionary meaning; connotation is the feeling a word carries. Cheap and affordable describe similar prices but judge them differently.",
                "Slender and skinny share a denotation, but only one is a compliment. Thin is neutral."],
             "ex": [{"t": "She is <b>thrifty</b> / <b>stingy</b> / <b>careful with money</b>.", "n": "same fact, different attitude"}]},
            {"h": "Audience and purpose", "p": [
                "Ask three questions before writing: Who reads this? What do I want them to do? How much do they already know?",
                "Technical terms build credibility with experts and exclude everyone else. Define or replace them for a general audience."],
             "ex": [{"t": "Use <b>approximately</b> in a report, <b>about</b> in an email, <b>like</b> in a chat.", "n": "match the channel"}]}],
        "quiz": [
            {"q": "Which word is most formal?", "o": ["kids", "children", "youngsters", "little ones"], "a": 1, "why": "Children is the neutral-formal choice; the others are informal."},
            {"q": "Which word has a negative connotation?", "o": ["slender", "slim", "skinny", "lean"], "a": 2, "why": "Skinny often implies too thin."},
            {"q": "A formal report would prefer…", "o": ["a lot of", "tons of", "numerous", "loads of"], "a": 2, "why": "Numerous is the formal register choice."},
            {"q": "What does 'connotation' mean?", "o": ["The literal meaning", "The feeling a word carries", "The spelling", "The grammar"], "a": 1, "why": "Connotation is the emotional association."}]
    },
    {
        "id": "writing", "title": "Writing Well", "level": "C1", "minutes": 10, "icon": "✎",
        "summary": "Paragraphs, transitions and the discipline of revision.",
        "sections": [
            {"h": "One paragraph, one idea", "p": [
                "Open with a topic sentence that states the idea. Support it with evidence or example. Close with a sentence that pushes the idea forward.",
                "The PEEL pattern works for most academic paragraphs: Point, Evidence, Explanation, Link."],
             "ex": [{"t": "<b>Point:</b> Urban trees cool cities. <b>Evidence:</b> Studies show a 2–4°C difference. <b>Explanation:</b> Shade and transpiration reduce heat. <b>Link:</b> Planting is therefore public health policy.", "n": "PEEL in action"}]},
            {"h": "Cohesion", "p": [
                "Connect sentences with transitions that show the relationship: however (contrast), therefore (result), for instance (example), meanwhile (time), in addition (addition).",
                "Repeat key nouns, use pronouns carefully, and keep the old information at the start of a sentence and the new information at the end."],
             "ex": [{"t": "The bridge was closed. <b>As a result</b>, commuters took the ferry.", "n": "cause → effect"}]},
            {"h": "Revise ruthlessly", "p": [
                "First drafts are for thinking; revision is for readers. Cut filler (very, really, basically, in order to), prefer active verbs, and read aloud to hear the rhythm.",
                "Replace nominalisations with verbs: 'made a decision' → 'decided'; 'conducted an investigation' → 'investigated'."],
             "ex": [{"t": "Before: <b>It is important to note that</b> the results were significant. After: <b>The results were significant.</b>", "n": "cut the throat-clearing"}]}],
        "quiz": [
            {"q": "What does the E in PEEL stand for?", "o": ["Emotion", "Evidence", "Ending", "Example only"], "a": 1, "why": "Point, Evidence, Explanation, Link."},
            {"q": "Which transition signals contrast?", "o": ["therefore", "however", "for instance", "in addition"], "a": 1, "why": "However introduces a contrasting idea."},
            {"q": "Which is the stronger verb choice?", "o": ["made an investigation", "conducted an investigation", "investigated", "did an investigation"], "a": 2, "why": "A single strong verb beats a weak verb plus noun."},
            {"q": "A topic sentence should…", "o": ["introduce the paragraph's main idea", "list every detail", "end the paragraph", "quote a source"], "a": 0, "why": "It states the idea the paragraph develops."}]
    },
    {
        "id": "spellingrules", "title": "Spelling Rules", "level": "B1", "minutes": 8, "icon": "❖",
        "summary": "Patterns that make English spelling predictable.",
        "sections": [
            {"h": "i before e", "p": [
                "The old rhyme: i before e except after c, when the sound is 'ee'. So receive, ceiling, deceive — but believe, piece, field.",
                "There are exceptions to remember: seize, weird, either, leisure, protein."],
             "ex": [{"t": "<b>rec</b>ei<b>ve</b> · <b>bel</b>ie<b>ve</b> · <b>c</b>ei<b>ling</b>", "n": "after c, e comes first"}]},
            {"h": "Doubling consonants", "p": [
                "In one-syllable words ending consonant-vowel-consonant, double the final consonant before -ing, -ed, -er, -est: run → running, big → bigger.",
                "For longer words, double when the stress falls on the final syllable: begin → beginning, but visit → visiting (stress on the first syllable)."],
             "ex": [{"t": "stop → <b>stopping</b> · open → <b>opening</b>", "n": "stress decides"}]},
            {"h": "Silent letters and -able/-ible", "p": [
                "Silent letters survive from older pronunciation: knight, psychology, island, debt, subtle, rhythm.",
                "-able is far more common than -ible. If the root is a complete word, -able usually follows: comfort → comfortable."],
             "ex": [{"t": "visible, possible, horrible (no complete root) vs. enjoyable, readable", "n": "-ible vs -able"}]}],
        "quiz": [
            {"q": "Which spelling is correct?", "o": ["recieve", "receive", "receeve", "receve"], "a": 1, "why": "After c, e comes before i: receive."},
            {"q": "Choose the correct form.", "o": ["runing", "running", "runnning", "runingg"], "a": 1, "why": "CVC words double the final consonant: running."},
            {"q": "Which word contains a silent letter?", "o": ["knight", "cat", "book", "table"], "a": 0, "why": "The k and gh are silent in knight."},
            {"q": "Which suffix is more common?", "o": ["-ible", "-able", "-eble", "-abble"], "a": 1, "why": "-able is the default choice."}]
    },
]

PASSAGES = [
    {
        "id": "lighthouse", "title": "The Lighthouse Keeper's Last Winter", "level": "B1", "genre": "Literary fiction",
        "text": "Every evening for forty-one years, Elias climbed the ninety-eight steps of the Cape Wren lighthouse. He had counted them once as a boy, and he had never found a reason to count them again. The light did not need him the way it once had. A machine now turned the great lens, and the machine did not grow tired or forget to trim the wick. But Elias still climbed.\n\nThat winter the storms came early. On the night of the eleventh of December, the wind broke against the tower like a fist, and the lamp flickered. Elias watched the sea rise until the waves were white with fury. Somewhere out there, he knew, a small boat was fighting to stay upright. He had no radio that worked and no boat of his own, so he did the only thing left to him: he kept the light burning.\n\nAt dawn the wind fell. A fishing boat limped into the harbour with a broken mast and three exhausted men. Their captain later said he had steered by a single point of brightness that refused to go out. Elias said nothing. He simply climbed the steps again the next evening, as he always had, and trimmed a wick that no longer needed trimming.",
        "questions": [
            {"q": "Why does Elias still climb the lighthouse?", "o": ["The machine often breaks.", "He is paid to do it.", "It gives his life purpose.", "He is searching for something."], "a": 2, "why": "The text says the light no longer needs him, but he climbs anyway — it is about meaning, not necessity."},
            {"q": "What does 'the wind broke against the tower like a fist' suggest?", "o": ["The wind was gentle.", "The wind was violent and forceful.", "The tower was damaged.", "Someone was knocking."], "a": 1, "why": "The simile compares wind to a fist striking, conveying force."},
            {"q": "What did Elias actually do to help the boat?", "o": ["He called for rescue.", "He sailed out in his own boat.", "He kept the light burning.", "He warned the harbour."], "a": 2, "why": "He had no working radio and no boat, so he maintained the light."},
            {"q": "Why does the story end with him trimming a wick that 'no longer needed trimming'?", "o": ["He was confused.", "The machine was broken.", "It shows his devotion is habitual and meaningful to him.", "He wanted to repair it."], "a": 2, "why": "The gesture is symbolic: duty has become identity."}]
    },
    {
        "id": "coffee", "title": "How a Bean Travels", "level": "B1", "genre": "Non-fiction",
        "text": "The coffee in your cup has usually travelled further than you have. Most coffee grows in a belt around the equator, where the plant needs steady warmth and rain. A single coffee plant produces fruit called cherries, and inside each cherry sit two green seeds — the beans.\n\nHarvesting is still largely done by hand, because cherries ripen at different times on the same branch. Pickers return to the same tree many times in a season, selecting only the red ones. The beans are then washed, dried in the sun for days, and sorted. Only after all of this are they shipped, roasted, ground, and brewed.\n\nRoasting is where flavour is created. A green bean tastes grassy and has no coffee smell at all. Heat triggers hundreds of chemical reactions, turning sugars brown and releasing oils. A light roast keeps the bean's original character; a dark roast replaces much of it with the taste of the roast itself.\n\nSo the next time you drink, consider the chain: a farmer's careful hands, a long journey, a hot drum, and about ninety seconds of your morning.",
        "questions": [
            {"q": "Why is coffee harvested by hand?", "o": ["Machines are too expensive.", "Cherries ripen at different times.", "It is a legal requirement.", "Hands damage the beans less."], "a": 1, "why": "The passage states cherries ripen unevenly on the same branch."},
            {"q": "What does a green, unroasted bean taste like?", "o": ["Sweet and smoky", "Grassy, without coffee flavour", "Bitter and strong", "Like chocolate"], "a": 1, "why": "The text says it 'tastes grassy and has no coffee smell at all'."},
            {"q": "What is the main difference between light and dark roasts?", "o": ["The country of origin", "The amount of caffeine", "How much of the roast flavour replaces the bean's own", "The size of the bean"], "a": 2, "why": "Dark roasts replace the bean's character with roast flavour."},
            {"q": "What is the writer's tone in the final paragraph?", "o": ["Angry", "Reflective and appreciative", "Sarcastic", "Technical"], "a": 1, "why": "The closing invites the reader to appreciate the whole chain."}]
    },
    {
        "id": "sleep", "title": "Why We Sleep", "level": "B2", "genre": "Science",
        "text": "For most of history, sleep looked like wasted time: eight hours in which nothing productive happened. Modern neuroscience has reversed that judgement. During sleep the brain is unusually busy, replaying the day's experiences, consolidating memory, and clearing metabolic waste through a network of channels that opens only during deep sleep.\n\nMemory is the clearest example. Learn a list of words in the evening and you will recall more of it after sleeping than after an equal period awake. The brain appears to move important information from short-term storage toward long-term storage, strengthening the connections that matter and letting the rest fade. This is not passive decay but active editing.\n\nSleep also regulates emotion. People kept awake for a night show heightened activity in the amygdala, the brain's alarm system, and weakened control from the prefrontal cortex. Small frustrations become large ones. In this sense, sleep is not a break from life but part of how we process it.\n\nNone of this is easily replaced. Caffeine blocks the signal that makes us sleepy without removing the need for sleep, and short nights accumulate into a debt that the body repays, often at the cost of attention and mood.",
        "questions": [
            {"q": "What is the main claim of the passage?", "o": ["Sleep is wasted time.", "Sleep is an active, essential process.", "Caffeine is dangerous.", "Memory is unreliable."], "a": 1, "why": "The passage argues sleep is active and necessary, not passive."},
            {"q": "What does 'active editing' refer to?", "o": ["Deleting memories at random", "Strengthening important connections and letting others fade", "Writing a diary", "Reading before bed"], "a": 1, "why": "The brain selects what to keep."},
            {"q": "How does a lack of sleep affect emotion?", "o": ["It calms the amygdala.", "It increases the alarm response and weakens control.", "It has no effect.", "It improves the prefrontal cortex."], "a": 1, "why": "The amygdala becomes more reactive while prefrontal control weakens."},
            {"q": "What does the writer imply about caffeine?", "o": ["It replaces sleep.", "It hides tiredness without meeting the need for rest.", "It improves memory.", "It should be banned."], "a": 1, "why": "It blocks the sleep signal but does not remove the requirement."}]
    },
    {
        "id": "market", "title": "The Market at Dawn", "level": "A2", "genre": "Description",
        "text": "The market opens before the sun does. By five o'clock, the first vans are parked along the street and the stalls are rising like small wooden houses. The air smells of wet pavement, oranges, and fresh bread.\n\nMarta has sold flowers here for thirty years. She arranges roses in buckets, then tulips, then the bright yellow flowers that nobody knows the name of. 'People buy them because they are happy,' she says. 'They do not need a name for that.'\n\nBy seven the square is full. A man calls out the price of fish. Two women argue gently about the best way to choose a melon. Children run between the tables while their parents drink coffee from small plastic cups.\n\nAt noon the market becomes quiet again. The stalls fold down, the vans fill up, and the square returns to being only a square. But tomorrow, long before the sun, it will happen all over again.",
        "questions": [
            {"q": "When does the market begin?", "o": ["At sunrise", "Before sunrise", "At noon", "At seven o'clock"], "a": 1, "why": "The first sentence says it opens before the sun does."},
            {"q": "Why does Marta sell the yellow flowers without a name?", "o": ["They are cheap.", "They make people happy.", "Nobody asks.", "They are rare."], "a": 1, "why": "She says people buy them because they are happy."},
            {"q": "What happens at noon?", "o": ["The market gets busier.", "The market closes down.", "New stalls arrive.", "It starts to rain."], "a": 1, "why": "The stalls fold down and the square empties."},
            {"q": "Which sense does the description use most in the first paragraph?", "o": ["Taste", "Smell", "Hearing", "Touch"], "a": 1, "why": "It lists smells: wet pavement, oranges, fresh bread."}]
    },
    {
        "id": "ai", "title": "The Mirror That Argues", "level": "C1", "genre": "Argumentative essay",
        "text": "We have spent a decade teaching machines to imitate human language, and they have become uncomfortably good at it. A system can now draft a legal letter, summarise a report, or console a stranger at midnight. Each of these abilities invites the same question: if the output is useful, does it matter that no one meant it?\n\nOne answer is that it matters enormously. Meaning is not a property of text alone; it is a relationship between text, author, and reader. When a person writes an apology, the words carry the weight of an intention. When a model generates one, the words carry the weight of a probability distribution. The reader may be comforted either way, but the ethical structure is different, and pretending otherwise risks a kind of quiet fraud.\n\nAnother answer is more pragmatic: we have never required full transparency about the origins of helpful text. Nobody asks whether the author of a dictionary entry truly felt the definition. What matters is reliability, and reliability can be measured.\n\nBoth positions contain something true, which is why the debate resists resolution. The useful question may not be whether machines can mean, but which human practices we are willing to hand over — and which we insist must remain a matter of someone's actual intent.",
        "questions": [
            {"q": "What is the central question of the essay?", "o": ["Whether AI is intelligent", "Whether machine-generated text can carry meaning and intent", "Whether AI should be banned", "Whether dictionaries are reliable"], "a": 1, "why": "The essay contrasts useful output with the absence of intention."},
            {"q": "What does the writer mean by 'a kind of quiet fraud'?", "o": ["A legal crime", "Pretending text has an author's intention when it does not", "A silent computer", "A badly written apology"], "a": 1, "why": "It refers to the ethical gap between generated words and real intent."},
            {"q": "How does the essay treat the second position?", "o": ["It dismisses it as false.", "It accepts it contains something true.", "It ignores it.", "It proves it wrong."], "a": 1, "why": "The writer says 'both positions contain something true'."},
            {"q": "What does the final sentence suggest is the more useful question?", "o": ["Can machines think?", "Which human practices we delegate and which require real intent", "How fast AI is", "Who wrote the dictionary"], "a": 1, "why": "The conclusion shifts from metaphysics to practice."}]
    },
    {
        "id": "river", "title": "A River Remembers", "level": "B2", "genre": "Nature writing",
        "text": "The river does not run in a straight line, and this is the first thing to understand about it. It bends because the land makes it bend, and every bend slows the water enough to drop what it carries. Sand, silt, seeds, the occasional shoe. What settles becomes the bank, and the bank becomes the shape of the next bend.\n\nIn spring the river is loud. Snow from the hills arrives all at once and the water climbs the roots of the willows, brown and quick. In August it is a different creature: shallow, clear, patient, showing the stones it has been polishing for ten thousand years.\n\nPeople have always built close to it, then complained when it moved. A river is not a line on a map; it is a habit. Given enough rain it will take the old path it remembers, even if a road now stands there. Engineers call this a flood plain. The river calls it Tuesday.",
        "questions": [
            {"q": "Why does the river bend?", "o": ["Because of the wind", "Because the land forces it to and sediment builds banks", "Because of boats", "Because it is old"], "a": 1, "why": "Bends slow water, which drops sediment and reshapes the bank."},
            {"q": "What is the effect of the sentence 'The river calls it Tuesday'?", "o": ["It gives a date.", "It personifies the river and makes flooding seem ordinary to it.", "It shows the writer is confused.", "It introduces a new topic."], "a": 1, "why": "The joke personifies the river, contrasting human labels with natural routine."},
            {"q": "How does the river change between spring and August?", "o": ["It disappears.", "It goes from loud and brown to shallow and clear.", "It freezes.", "It becomes salty."], "a": 1, "why": "The passage contrasts the two seasons directly."},
            {"q": "What is the writer's attitude to building on flood plains?", "o": ["Enthusiastic", "Gently critical of human forgetfulness", "Indifferent", "Purely scientific"], "a": 1, "why": "The phrase 'then complained when it moved' carries mild irony."}]
    },
]
