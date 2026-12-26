// Mystery database: 30 unique cases (10 per difficulty), exactly 3 clues each.
// Kept separate from the UI so it can be edited or extended without touching components.

export const QUESTIONS = [
  // ───────────── EASY ─────────────
  { id: 1, difficulty: 'easy', answer: 'SHADOW', clues: [
    'I follow you everywhere.',
    'I disappear in complete darkness.',
    'I change shape depending on light.',
  ] },
  { id: 2, difficulty: 'easy', answer: 'MIRROR', clues: [
    'I show you everything but keep nothing.',
    'Break me and some say bad luck follows.',
    'Your left is my right.',
  ] },
  { id: 3, difficulty: 'easy', answer: 'CLOCK', clues: [
    'I have hands but cannot clap.',
    'I have a face but no expression.',
    'I never stop moving, yet I stay in one place.',
  ] },
  { id: 4, difficulty: 'easy', answer: 'UMBRELLA', clues: [
    "I'm happiest when the sky is unhappy.",
    'I open up and fold away.',
    'My ribs are made of metal.',
  ] },
  { id: 5, difficulty: 'easy', answer: 'CANDLE', clues: [
    'I get shorter as I do my job.',
    'A single breath can end me.',
    "A birthday isn't complete without me.",
  ] },
  { id: 6, difficulty: 'easy', answer: 'EGG', clues: [
    'You must crack me before you can use me.',
    'I can be scrambled, boiled or fried.',
    'A hen starts from me, and I start from a hen.',
  ] },
  { id: 7, difficulty: 'easy', answer: 'SPONGE', clues: [
    "I'm full of holes yet I hold water.",
    'I live by the kitchen sink.',
    'Some of my relatives live on the ocean floor.',
  ] },
  { id: 8, difficulty: 'easy', answer: 'PILLOW', clues: [
    'I support your head every night.',
    "I'm soft and stuffed with feathers or foam.",
    'Kids love to battle with me.',
  ] },
  { id: 9, difficulty: 'easy', answer: 'KEYBOARD', clues: [
    'I have many keys but open no doors.',
    'You tap me all day long.',
    "My letters aren't in alphabetical order.",
  ] },
  { id: 10, difficulty: 'easy', answer: 'BRIDGE', clues: [
    'I connect two places but never move.',
    'Water often flows beneath me.',
    'Cars and trains travel across my back.',
  ] },

  // ───────────── MEDIUM ─────────────
  { id: 11, difficulty: 'medium', answer: 'ECHO', clues: [
    'I repeat what you say but never speak first.',
    'Mountains and canyons give me a voice.',
    'I grow fainter the farther I travel.',
  ] },
  { id: 12, difficulty: 'medium', answer: 'ANCHOR', clues: [
    'I hold a giant in place by sinking.',
    'Sailors drop me when they want to stay.',
    'Tattoos often use me as a symbol of hope.',
  ] },
  { id: 13, difficulty: 'medium', answer: 'COMPASS', clues: [
    'I point the same way no matter how you turn.',
    'Explorers trusted me long before satellites.',
    'My needle is pulled by an invisible force.',
  ] },
  { id: 14, difficulty: 'medium', answer: 'LIBRARY', clues: [
    'Silence is the first rule inside me.',
    'I lend without asking for payment.',
    'Millions of stories sleep on my shelves.',
  ] },
  { id: 15, difficulty: 'medium', answer: 'VOLCANO', clues: [
    'I sleep for centuries, then wake in a rage.',
    'My mountain has a fiery heart.',
    'Pompeii learned my temper the hard way.',
  ] },
  { id: 16, difficulty: 'medium', answer: 'PUZZLE', clues: [
    "I'm only complete when every piece is in place.",
    'The edges are always the easiest place to start.',
    'Frustration comes first, satisfaction comes last.',
  ] },
  { id: 17, difficulty: 'medium', answer: 'LANTERN', clues: [
    'I carry a small sun inside a cage of glass.',
    'Festivals float me into the night sky.',
    'Miners and campers both trust my glow.',
  ] },
  { id: 18, difficulty: 'medium', answer: 'PASSWORD', clues: [
    "I'm useless the moment you share me.",
    'Forget me and you are locked out.',
    'The longer and stranger I am, the safer you are.',
  ] },
  { id: 19, difficulty: 'medium', answer: 'ENVELOPE', clues: [
    'I keep secrets safe while they travel.',
    'A stamp and an address complete me.',
    'Opening me brings news, good or bad.',
  ] },
  { id: 20, difficulty: 'medium', answer: 'HORIZON', clues: [
    'I move away as you move toward me.',
    'Sailors see me where sea meets sky.',
    'No one has ever reached me.',
  ] },

  // ───────────── HARD ─────────────
  { id: 21, difficulty: 'hard', answer: 'LABYRINTH', clues: [
    'A king hid his shame deep inside me.',
    'Many paths lead in; few lead out.',
    'Theseus needed a thread to defeat me.',
  ] },
  { id: 22, difficulty: 'hard', answer: 'PARADOX', clues: [
    'I contradict myself yet still seem true.',
    'Zeno and Russell both wrestled with me.',
    'The harder you reason, the more I twist your thinking.',
  ] },
  { id: 23, difficulty: 'hard', answer: 'ECLIPSE', clues: [
    'Day turns to night without a sunset.',
    'Ancient kings feared me as an omen.',
    'Three bodies must line up for me to happen.',
  ] },
  { id: 24, difficulty: 'hard', answer: 'ENIGMA', clues: [
    'I was a machine that guarded wartime secrets.',
    "Turing's team spent years breaking me.",
    'My name is also another word for a riddle.',
  ] },
  { id: 25, difficulty: 'hard', answer: 'MIRAGE', clues: [
    'I promise water but deliver only heat.',
    'I am light bent by scorching air.',
    'Desert wanderers chase me and never arrive.',
  ] },
  { id: 26, difficulty: 'hard', answer: 'PENDULUM', clues: [
    'Galileo is said to have studied me in a cathedral.',
    'Foucault used me to show that Earth rotates.',
    'Grandfather clocks keep their rhythm through me.',
  ] },
  { id: 27, difficulty: 'hard', answer: 'ALCHEMY', clues: [
    'I promised to turn lead into gold.',
    'Newton studied me in secret.',
    'Modern chemistry is my practical heir.',
  ] },
  { id: 28, difficulty: 'hard', answer: 'SILHOUETTE', clues: [
    "I'm all outline and no detail.",
    'My name comes from a frugal French finance minister.',
    'Cut from black paper, I once replaced portraits.',
  ] },
  { id: 29, difficulty: 'hard', answer: 'CIPHER', clues: [
    'I turn plain words into nonsense on purpose.',
    'Caesar used a simple version of me.',
    'Without my key, secrets stay sealed.',
  ] },
  { id: 30, difficulty: 'hard', answer: 'SERENDIPITY', clues: [
    "I'm a happy accident nobody planned.",
    'Three princes of Serendip gave me my name.',
    'Penicillin and sticky notes owe their discovery to me.',
  ] },

  // Add these 70 questions after your existing 30 questions.

  // EASY: 24 new questions (IDs 31–54)
  { id: 31, difficulty: 'easy', answer: 'BOOK', clues: ['I contain many pages.', 'You can read me.', 'I often have a cover.'] },
  { id: 32, difficulty: 'easy', answer: 'BOTTLE', clues: ['I can hold liquids.', 'I usually have a narrow neck.', 'You may carry water in me.'] },
  { id: 33, difficulty: 'easy', answer: 'WINDOW', clues: ['I let sunlight enter a room.', 'You can look outside through me.', 'I may be made of glass.'] },
  { id: 34, difficulty: 'easy', answer: 'RAINBOW', clues: ['I appear in the sky after rain.', 'I have several colours.', 'I form an arc.'] },
  { id: 35, difficulty: 'easy', answer: 'SCISSORS', clues: ['I have two blades.', 'I am used for cutting.', 'My handles often have finger holes.'] },
  { id: 36, difficulty: 'easy', answer: 'PENCIL', clues: ['I am used for writing.', 'I can be sharpened.', 'An eraser can remove my marks.'] },
  { id: 37, difficulty: 'easy', answer: 'GARDEN', clues: ['Flowers may grow here.', 'People often take care of plants here.', 'It can be found outside a house.'] },
  { id: 38, difficulty: 'easy', answer: 'TRAIN', clues: ['I travel on tracks.', 'I carry passengers or goods.', 'I usually have many connected coaches.'] },
  { id: 39, difficulty: 'easy', answer: 'BALLOON', clues: ['I can float when filled with helium.', 'I am often seen at parties.', 'I can burst when inflated too much.'] },
  { id: 40, difficulty: 'easy', answer: 'LADDER', clues: ['I help people reach high places.', 'I have steps or rungs.', 'I can lean against a wall.'] },
  { id: 41, difficulty: 'easy', answer: 'TOOTHBRUSH', clues: ['I am used every day by many people.', 'I help clean teeth.', 'I have a handle and bristles.'] },
  { id: 42, difficulty: 'easy', answer: 'SHOEBOX', clues: ['I am used for storage.', 'I often come with a new pair of shoes.', 'I am usually made of cardboard.'] },
  { id: 43, difficulty: 'easy', answer: 'PUMPKIN', clues: ['I am often orange.', 'I grow on a vine.', 'I am popular during Halloween.'] },
  { id: 44, difficulty: 'easy', answer: 'BACKPACK', clues: ['I help carry things.', 'I usually have shoulder straps.', 'Students often take me to school.'] },
  { id: 45, difficulty: 'easy', answer: 'CUPCAKE', clues: ['I am a small baked dessert.', 'I often have icing on top.', 'I am usually served in a paper wrapper.'] },
  { id: 46, difficulty: 'easy', answer: 'SNOWMAN', clues: ['I am made from frozen water.', 'I often have a carrot nose.', 'Children build me in winter.'] },
  { id: 47, difficulty: 'easy', answer: 'TELEPHONE', clues: ['I help people communicate.', 'I can ring when someone calls.', 'I may be mobile or fixed.'] },
  { id: 48, difficulty: 'easy', answer: 'SANDWICH', clues: ['I am a type of food.', 'I often contain filling between slices.', 'I can be eaten for lunch.'] },
  { id: 49, difficulty: 'easy', answer: 'HELMET', clues: ['I protect your head.', 'Cyclists often wear me.', 'I should fit securely.'] },
  { id: 50, difficulty: 'easy', answer: 'DOORMAT', clues: ['I am placed near an entrance.', 'People wipe their feet on me.', 'I help keep floors clean.'] },
  { id: 51, difficulty: 'easy', answer: 'FIREPLACE', clues: ['I can provide warmth.', 'I may burn wood.', 'I am often found inside a house.'] },
  { id: 52, difficulty: 'easy', answer: 'KEYCHAIN', clues: ['I keep small metal objects together.', 'I may have a decorative charm.', 'I help organize keys.'] },
  { id: 53, difficulty: 'easy', answer: 'SUNFLOWER', clues: ['I am a tall flowering plant.', 'I have a large central disk.', 'My name includes a bright star.'] },
  { id: 54, difficulty: 'easy', answer: 'MAILBOX', clues: ['I receive letters.', 'I am often placed outside a home.', 'A post carrier may visit me.'] },

  // MEDIUM: 23 new questions (IDs 55–77)
  { id: 55, difficulty: 'medium', answer: 'TELESCOPE', clues: ['I help you observe distant objects.', 'Astronomers often use me.', 'I can reveal details of the night sky.'] },
  { id: 56, difficulty: 'medium', answer: 'THERMOMETER', clues: ['I measure something you cannot see.', 'Doctors may use me.', 'My readings are often shown in degrees.'] },
  { id: 57, difficulty: 'medium', answer: 'MOSAIC', clues: ['I am made from many small pieces.', 'I can create a larger picture.', 'Tiles or coloured glass may form me.'] },
  { id: 58, difficulty: 'medium', answer: 'SATELLITE', clues: ['I travel around a larger object.', 'I can help with communication.', 'Some of me orbit Earth.'] },
  { id: 59, difficulty: 'medium', answer: 'STETHOSCOPE', clues: ['I am used in medical examinations.', 'I help detect internal sounds.', 'A doctor may place me on your chest.'] },
  { id: 60, difficulty: 'medium', answer: 'ARCHIPELAGO', clues: ['I describe a group of landforms.', 'These landforms are surrounded by water.', 'Indonesia is an example.'] },
  { id: 61, difficulty: 'medium', answer: 'BLUEPRINT', clues: ['I show how something should be built.', 'Architects often create me.', 'I contain plans and measurements.'] },
  { id: 62, difficulty: 'medium', answer: 'CAMOUFLAGE', clues: ['I help something blend into its surroundings.', 'Animals may use me for protection.', 'Military clothing sometimes uses me.'] },
  { id: 63, difficulty: 'medium', answer: 'METRONOME', clues: ['I help musicians keep a steady beat.', 'I often make a repeated clicking sound.', 'My speed can be adjusted.'] },
  { id: 64, difficulty: 'medium', answer: 'GREENHOUSE', clues: ['I provide a controlled growing environment.', 'My walls are often transparent.', 'Plants can grow inside me during cold weather.'] },
  { id: 65, difficulty: 'medium', answer: 'COMPARTMENT', clues: ['I am a separate section of a larger space.', 'A train may contain several of me.', 'I help divide or organize things.'] },
  { id: 66, difficulty: 'medium', answer: 'FOSSIL', clues: ['I preserve evidence of ancient life.', 'I may be found in rock.', 'Scientists study me to understand the past.'] },
  { id: 67, difficulty: 'medium', answer: 'TREADMILL', clues: ['I stay in one place while you exercise.', 'My belt moves beneath your feet.', 'People use me for walking or running indoors.'] },
  { id: 68, difficulty: 'medium', answer: 'PENDANT', clues: ['I am a piece of jewellery.', 'I often hang from a chain.', 'I may contain a gemstone.'] },
  { id: 69, difficulty: 'medium', answer: 'WATERFALL', clues: ['I am a natural flow of water.', 'I descend from a height.', 'You may hear me before seeing me.'] },
  { id: 70, difficulty: 'medium', answer: 'CHAMELEON', clues: ['I am a type of reptile.', 'My eyes can move independently.', 'I am famous for changing colour.'] },
  { id: 71, difficulty: 'medium', answer: 'BAROMETER', clues: ['I measure atmospheric pressure.', 'Weather forecasters may use me.', 'My readings can help predict changing conditions.'] },
  { id: 72, difficulty: 'medium', answer: 'ORIGAMI', clues: ['I turn a flat sheet into a shape.', 'I usually require no glue or scissors.', 'This art form originated in Japan.'] },
  { id: 73, difficulty: 'medium', answer: 'COMPASSION', clues: ['I involve caring about another person’s suffering.', 'I can inspire people to help others.', 'I am closely related to empathy.'] },
  { id: 74, difficulty: 'medium', answer: 'QUICKSAND', clues: ['I can trap objects that sink into me.', 'I form in saturated loose sand.', 'I am often shown in adventure stories.'] },
  { id: 75, difficulty: 'medium', answer: 'CHRONOLOGY', clues: ['I arrange events in order.', 'Dates are important to me.', 'Historians often use me.'] },
  { id: 76, difficulty: 'medium', answer: 'TURBULENCE', clues: ['I can make an aircraft shake.', 'I involve irregular movement in air or fluid.', 'Passengers may feel me during a flight.'] },
  { id: 77, difficulty: 'medium', answer: 'CONSTELLATION', clues: ['I am a group of stars forming a pattern.', 'People have given me names.', 'Orion is one example.'] },

  // HARD: 23 new questions (IDs 78–100)
  { id: 78, difficulty: 'hard', answer: 'OBLIVION', clues: ['I describe a state of being forgotten.', 'I can mean complete unawareness.', 'My opposite is remembrance.'] },
  { id: 79, difficulty: 'hard', answer: 'INEFFABLE', clues: ['I describe something difficult to express.', 'Words may fail to capture me.', 'I am often used for overwhelming experiences.'] },
  { id: 80, difficulty: 'hard', answer: 'UBIQUITOUS', clues: ['I describe something found almost everywhere.', 'I suggest widespread presence.', 'A very common technology may be described this way.'] },
  { id: 81, difficulty: 'hard', answer: 'METAMORPHOSIS', clues: ['I describe a major transformation.', 'A caterpillar undergoes me.', 'I can change form or nature.'] },
  { id: 82, difficulty: 'hard', answer: 'INCOGNITO', clues: ['I describe hiding one’s identity.', 'A person may travel this way.', 'I help someone avoid recognition.'] },
  { id: 83, difficulty: 'hard', answer: 'SYCOPHANT', clues: ['I describe someone who flatters for advantage.', 'I often agree with powerful people.', 'My behaviour is usually insincere.'] },
  { id: 84, difficulty: 'hard', answer: 'EPHEMERAL', clues: ['I describe something short-lived.', 'A fleeting moment can be me.', 'My opposite suggests permanence.'] },
  { id: 85, difficulty: 'hard', answer: 'CRESCENDO', clues: ['I describe a gradual increase in intensity.', 'Musicians use me as a direction.', 'I often build toward a powerful moment.'] },
  { id: 86, difficulty: 'hard', answer: 'DICHOTOMY', clues: ['I divide something into two contrasting parts.', 'I describe a sharp difference.', 'My idea often involves two opposing choices.'] },
  { id: 87, difficulty: 'hard', answer: 'EUPHEMISM', clues: ['I replace a harsh expression with a softer one.', 'I can make an unpleasant idea sound polite.', 'I am a figure of speech.'] },
  { id: 88, difficulty: 'hard', answer: 'RESILIENCE', clues: ['I describe the ability to recover.', 'I help people face difficulties.', 'I involve bouncing back after setbacks.'] },
  { id: 89, difficulty: 'hard', answer: 'PERSPICACIOUS', clues: ['I describe someone with sharp insight.', 'I involve noticing details quickly.', 'I am associated with keen understanding.'] },
  { id: 90, difficulty: 'hard', answer: 'IDIOSYNCRASY', clues: ['I describe a distinctive personal trait.', 'I make someone’s behaviour unusual.', 'I am a characteristic quirk.'] },
  { id: 91, difficulty: 'hard', answer: 'MAGNANIMOUS', clues: ['I describe a generous spirit.', 'I may involve forgiving a rival.', 'I suggest nobility of character.'] },
  { id: 92, difficulty: 'hard', answer: 'SURREALISM', clues: ['I am an artistic and literary movement.', 'I explore dreams and the unconscious.', 'Salvador Dalí is associated with me.'] },
  { id: 93, difficulty: 'hard', answer: 'JUXTAPOSITION', clues: ['I place two things side by side.', 'I can highlight their differences.', 'Writers and artists use me for contrast.'] },
  { id: 94, difficulty: 'hard', answer: 'PERNICIOUS', clues: ['I describe something harmful in a subtle way.', 'My effects can be damaging.', 'I am often used to describe a dangerous influence.'] },
  { id: 95, difficulty: 'hard', answer: 'EQUIVOCAL', clues: ['I describe something open to more than one interpretation.', 'I can make a statement unclear.', 'I am the opposite of unambiguous.'] },
  { id: 96, difficulty: 'hard', answer: 'CACOPHONY', clues: ['I describe a harsh mixture of sounds.', 'I am the opposite of pleasant harmony.', 'A noisy crowd may create me.'] },
  { id: 97, difficulty: 'hard', answer: 'LUGUBRIOUS', clues: ['I describe an exaggeratedly gloomy mood.', 'I am associated with sadness.', 'My tone is often mournful.'] },
  { id: 98, difficulty: 'hard', answer: 'PUSILLANIMOUS', clues: ['I describe a lack of courage.', 'I can mean timid or cowardly.', 'I am the opposite of brave.'] },
  { id: 99, difficulty: 'hard', answer: 'DELETERIOUS', clues: ['I describe something causing harm.', 'I am often used for negative effects.', 'I am similar in meaning to damaging.'] },
  { id: 100, difficulty: 'hard', answer: 'QUIXOTIC', clues: ['I describe an idealistic but impractical approach.', 'I am inspired by a famous literary character.', 'I suggest unrealistic romantic ambition.'] },

];
