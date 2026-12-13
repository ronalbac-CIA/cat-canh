// Đề luyện Flyers 2 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Flyers.
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.tests.push({
  id: "t2",
  name: "Đề 2",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines.",
      bank: [
        { w: "sunglasses", pic: "🕶️" }, { w: "an ambulance", pic: "🚑" }, { w: "a dentist", pic: "🪥" },
        { w: "a key", pic: "🔑" }, { w: "a tent", pic: "⛺" }, { w: "a library", pic: "📚" },
        { w: "an island", pic: "🏝️" }, { w: "medicine", pic: "💊" }, { w: "a map", pic: "🗺️" },
        { w: "a stadium", pic: "🏟️" }, { w: "a camel", pic: "🐫" }, { w: "an umbrella", pic: "☂️" },
        { w: "a rocket", pic: "🚀" }, { w: "a purse", pic: "👛" }, { w: "a helmet", pic: "⛑️" }
      ],
      example: { q: "You wear these to protect your eyes from the sun.", a: "sunglasses" },
      qs: [
        { q: "This takes people who are ill or hurt to hospital quickly.", a: "an ambulance" },
        { q: "This person looks at your teeth and helps them stay healthy.", a: "a dentist" },
        { q: "You use this to open and close a door.", a: "a key" },
        { q: "People sleep in this when they go camping.", a: "a tent" },
        { q: "This is a place with lots of books. You can borrow them.", a: "a library" },
        { q: "This is land with water all around it.", a: "an island" },
        { q: "You take this when you are ill to help you get better.", a: "medicine" },
        { q: "This shows you where places, roads and rivers are.", a: "a map" },
        { q: "Lots of people watch football matches in this big place.", a: "a stadium" },
        { q: "This animal lives in the desert and can go for days without water.", a: "a camel" }
      ]
    },
    { // Part 2
      type: "dialogue",
      instr: "Ben is talking to his friend Kim about her new sport. What does Kim say? Choose the best answer.",
      a: "Ben", b: "Kim",
      options: {
        A: "Every Tuesday and Thursday after school.",
        B: "It's my new tennis racket.",
        C: "My aunt. She plays for a team in the city.",
        D: "Not yet, but I've won two matches.",
        E: "Sometimes, but I prefer tennis now.",
        F: "Sure! Bring your trainers.",
        G: "It's blue and white.",
        H: "At the sports centre near the park."
      },
      example: { q: "Hi Kim! What are you carrying?", a: "B" },
      qs: [
        { q: "When do you have lessons?", a: "A" },
        { q: "Where do you play?", a: "H" },
        { q: "Who taught you to play?", a: "C" },
        { q: "Have you won a competition?", a: "D" },
        { q: "Do you still play badminton?", a: "E" },
        { q: "Can I come and watch you next time?", a: "F" }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "family", pic: "👨‍👩‍👧" }, { w: "snow", pic: "❄️" }, { w: "sand", pic: "🏖️" },
        { w: "ski", pic: "⛷️" }, { w: "swim", pic: "🏊" }, { w: "afraid", pic: "😨" },
        { w: "happy", pic: "😀" }, { w: "faster", pic: "💨" }, { w: "slower", pic: "🐌" },
        { w: "café", pic: "☕" }, { w: "hospital", pic: "🏥" }
      ],
      text: "Last winter, Sophie and her {0} went to the mountains for a holiday. On the first morning, there was lots of {1} everywhere. Sophie wanted to learn to {2}, so her dad found a teacher for her.\n\nAt first, Sophie fell over many times and she was a bit {3}. But the teacher said, 'Don't worry. Everyone falls at the beginning.' By the end of the week, Sophie could go down the hill {4} than her brother!\n\nOn the last day, the family had hot chocolate in a small {5} at the top of the mountain. 'Can we come back next year?' asked Sophie.",
      ex: "family",
      ans: ["snow", "ski", "afraid", "faster", "café"],
      titles: ["Sophie learns to ski", "A day at the beach", "Sophie's new brother"],
      title: 0
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "The Moon",
      text: "The moon is about 384,000 kilometres {0} the Earth. It goes around our planet {1} every 27 days. The moon does not make {2} own light. We can see it because light from the sun shines on it.\n\nThere is no air on the moon, so people cannot breathe {3}. In 1969, two astronauts became the first people {4} on the moon. They travelled there in a rocket and {5} on the moon for about 21 hours. There is no wind on the moon, so their footprints are probably {6} there today!\n\nThe moon is much {7} than the Earth. Scientists think it {8} made a very long time ago. Some people would like to build a city on the moon in the {9}. Would you like to {10} there?",
      gaps: [
        { o: ["from", "to", "of"], a: 0 },
        { o: ["one", "once", "first"], a: 1 },
        { o: ["it", "it's", "its"], a: 2 },
        { o: ["there", "their", "they"], a: 0 },
        { o: ["walked", "to walk", "walking"], a: 1 },
        { o: ["stayed", "stay", "staying"], a: 0 },
        { o: ["yet", "already", "still"], a: 2 },
        { o: ["small", "smaller", "smallest"], a: 1 },
        { o: ["was", "were", "is"], a: 0 },
        { o: ["past", "future", "before"], a: 1 },
        { o: ["living", "lives", "live"], a: 2 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.",
      title: "The lost puppy",
      pic: "🐶",
      story: "Daniel lives in a flat on the fifth floor with his mum and his grandmother. One rainy afternoon in November, he was walking home from school when he heard a small noise behind a bin. He looked and found a little brown puppy. It was wet and hungry. Daniel put the puppy inside his jacket and carried it home.\n\n'Can we keep it?' he asked his mum. 'It might belong to someone,' said Mum. 'We need to find its owner first.' Daniel's grandmother gave the puppy some warm milk, and Daniel made some posters with a photo of the puppy. He put them on the trees in the street and in the window of the supermarket.\n\nTwo days later, a girl called Lucy phoned. 'That's my puppy!' she said. 'Her name is Coco. She ran away from our garden on Monday.' Lucy came to the flat with her father to get Coco. She was so happy that she gave Daniel a big box of chocolates. 'You can come and play with Coco every weekend,' she said.",
      ex: { q: "Daniel lives on the ___ floor.", a: "fifth" },
      qs: [
        { q: "Daniel found the puppy behind ___.", a: ["a bin", "the bin"] },
        { q: "The puppy was wet and ___.", a: ["hungry"] },
        { q: "Daniel carried the puppy home inside ___.", a: ["his jacket", "his coat"] },
        { q: "Daniel's grandmother gave the puppy some ___.", a: ["warm milk", "milk"] },
        { q: "Daniel put posters on the trees and in the window of ___.", a: ["the supermarket", "a supermarket"] },
        { q: "Coco ran away from Lucy's ___.", a: ["garden"] },
        { q: "Lucy gave Daniel ___.", a: ["a box of chocolates", "chocolates", "some chocolates"] }
      ]
    },
    { // Part 6
      type: "onegap",
      instr: "Read the diary and write the missing words. Write one word on each line.",
      title: "Saturday",
      text: "Saturday\n\nToday {0} a very exciting day! My cousin Max came to stay {1} us. In the morning, we {2} to the park and played football. Max is better {3} me at football, but I scored two goals!\n\nIn the afternoon, it started to rain, {4} we stayed at home and watched a film about pirates. Tomorrow, Max and I are going to make a cake {5} Dad's birthday.",
      ex: "was",
      ans: [["with"], ["went", "walked", "ran"], ["than"], ["so"], ["for"]]
    },
    { // Part 7
      type: "write",
      instr: "Look at the three pictures. Write about this story. Write 20 or more words.",
      pics: [
        { s: "👧👩🎂", bg: "kitchen", vi: "Anna và mẹ làm bánh" },
        { s: "🐕🎂😋", bg: "kitchen", vi: "Chú chó ăn mất cái bánh" },
        { s: "👧🥞😂", bg: "kitchen", vi: "Hai mẹ con làm bánh kếp và cười" }
      ],
      sample: "Yesterday Anna and her mum made a big chocolate cake in the kitchen. When they weren't looking, their dog jumped up and ate the cake! Anna was surprised. So they made some pancakes instead and everyone laughed."
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { W: "Grandma", B: "Boy" },
      scene: { bg: "class", items: [
        { shape: "board", x: 50, y: 20, w: 40, h: 24 },
        { pic: "🪟", x: 90, y: 16, s: 1.6 },
        { id: "p1", pic: "👩‍🏫", p: "🗺️", x: 50, y: 42, lb: "cô giáo cầm bản đồ" },
        { id: "p2", pic: "👦", p: "💻", x: 15, y: 62, lb: "cậu bé dùng máy tính" },
        { id: "p3", pic: "👧", p: "🎨", x: 84, y: 60, lb: "cô bé vẽ tranh" },
        { id: "p4", pic: "👦", p: "🎧", x: 36, y: 82, lb: "cậu bé đeo tai nghe" },
        { id: "p5", pic: "👧", p: "📚", x: 64, y: 82, lb: "cô bé ôm chồng sách" },
        { id: "p6", pic: "👦", p: "🪴", x: 88, y: 34, lb: "cậu bé tưới cây" },
        { id: "p7", pic: "👧", p: "✂️", x: 14, y: 30, lb: "cô bé cắt giấy" }
      ]},
      names: ["Mrs Taylor", "Oliver", "Lily", "George", "Sophia", "Daniel", "Mia"],
      ex: "Mrs Taylor",
      ans: { "Mrs Taylor": "p1", Oliver: "p2", Lily: "p3", George: "p4", Sophia: "p5", Daniel: "p6" },
      script: [
        ["B", "This is my classroom, Grandma."],
        ["W", "It looks very busy! Who's that? Is she your teacher?"],
        ["B", "Yes, that's Mrs Taylor. She's showing us a map of the world."],
        ["W", "And who's the boy at the computer?"],
        ["B", "That's Oliver. He's writing a story about space."],
        ["W", "What about the girl who's painting?"],
        ["B", "Oh, that's Lily. She's painting a picture of her house."],
        ["W", "There's a boy with headphones. Is he listening to music?"],
        ["B", "No, he's learning French. That's George."],
        ["W", "And the girl who's carrying lots of books?"],
        ["B", "That's Sophia. She's taking them back to the library."],
        ["W", "Who's watering the plant?"],
        ["B", "That's Daniel. He looks after the plants every week."],
        ["W", "Is Mia in the picture?"],
        ["B", "No. Mia was ill that day."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { G: "Girl", M: "Librarian" },
      title: "City Library Book Club",
      ex: { l: "Day:", v: "Wednesday" },
      f: [
        { l: "Starts at:", post: "p.m.", a: ["4.30", "4:30", "half past four", "four thirty"] },
        { l: "Teacher's name: Mrs", a: ["Wilder"] },
        { l: "This month's book is about:", a: ["volcanoes", "volcanos", "volcano"] },
        { l: "Number of children:", a: ["22", "twenty-two"] },
        { l: "Bring a:", a: ["notebook", "note book"] }
      ],
      script: [
        ["G", "Excuse me. Can you tell me about the book club?"],
        ["M", "Of course. It meets every Wednesday."],
        ["G", "Wednesday. Great. What time does it start?"],
        ["M", "At half past four, after school. It finishes at half past five."],
        ["G", "Who's the teacher?"],
        ["M", "Mrs Wilder. That's W-I-L-D-E-R."],
        ["G", "And what are you reading this month?"],
        ["M", "A really exciting book about volcanoes. Last month it was about the jungle."],
        ["G", "How many children are in the club?"],
        ["M", "There are twenty-two at the moment. We'd like to have thirty."],
        ["G", "Do I need to bring anything?"],
        ["M", "Yes, please bring a notebook. You'll need it to write down new words."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Sam is telling his mum what everyone bought at the market. What did each person buy? Listen and write a letter in each box. There is one example.",
      who: { W: "Mum", B: "Sam" },
      people: ["Grandpa", "Mum", "Uncle Tom", "Aunt Jane", "Lucy", "Fred"],
      ex: "Grandpa",
      pics: {
        A: { pic: "🧣", l: "scarf" }, B: { pic: "🍯", l: "honey" }, C: { pic: "🕶️", l: "sunglasses" },
        D: { pic: "👜", l: "handbag" }, E: { pic: "🧸", l: "teddy" }, F: { pic: "🌻", l: "flowers" },
        G: { pic: "📚", l: "books" }, H: { pic: "☂️", l: "umbrella" }
      },
      ans: { Grandpa: "B", Mum: "F", "Uncle Tom": "C", "Aunt Jane": "A", Lucy: "G", Fred: "E" },
      script: [
        ["W", "Did you enjoy the market today, Sam?"],
        ["B", "Yes, Mum! Everyone bought something. Grandpa bought some honey from the farmer."],
        ["W", "That's right. And I bought something too. Do you remember?"],
        ["B", "You looked at a handbag, but it was too expensive. So you bought some flowers for the kitchen."],
        ["W", "Yes, they're lovely. What about Uncle Tom?"],
        ["B", "He wanted an umbrella, but then the sun came out. So he bought some sunglasses."],
        ["W", "And Aunt Jane?"],
        ["B", "She bought a warm scarf, because it's going to be cold next month."],
        ["W", "What did your sister Lucy get?"],
        ["B", "She wanted another teddy, but she's got lots of them already. So she got two books about horses."],
        ["W", "And your cousin Fred?"],
        ["B", "Fred bought a teddy for his baby sister. It's very soft."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one question for each conversation.",
      qs: [
        { q: "What will Jack take to the picnic?", who: { W: "Mum", B: "Jack" },
          o: [{ pic: "🥪", l: "sandwiches" }, { pic: "🍕", l: "pizza" }, { pic: "🍉", l: "watermelon" }], a: 2,
          script: [
            ["W", "Jack, what are you taking to the picnic? Sandwiches?"],
            ["B", "Katy's taking sandwiches. I wanted to take a pizza, but Dad said it gets cold. So I'm taking a watermelon."]
          ] },
        { q: "Which boy is Alice's brother?", who: { M: "Man", G: "Alice" },
          o: [{ pic: "🧢", l: "the boy with a cap" }, { pic: "🤓", l: "the boy with glasses" }, { pic: "🎒", l: "the boy with a backpack" }], a: 1,
          script: [
            ["M", "Is that your brother, Alice? The boy with the cap?"],
            ["G", "No, that's his friend. The boy with the backpack is his friend too. My brother's the one who's wearing glasses."]
          ] },
        { q: "When is the school concert?", who: { G: "Girl", M: "Dad" },
          o: [{ pic: "MON", l: "Monday" }, { pic: "WED", l: "Wednesday" }, { pic: "FRI", l: "Friday" }], a: 2,
          script: [
            ["G", "Dad, the school concert is on Monday, isn't it?"],
            ["M", "It was on Monday, but your teacher changed it. Some people think it's on Wednesday now, but it isn't. It's on Friday."]
          ] },
        { q: "What's wrong with Peter?", who: { W: "Mum", B: "Peter" },
          o: [{ pic: "🤕", l: "headache" }, { pic: "🦷", l: "toothache" }, { pic: "🤒", l: "temperature" }], a: 1,
          script: [
            ["W", "Peter, are you OK? Have you got a headache again?"],
            ["B", "No, my head's fine, and I haven't got a temperature. But my tooth really hurts."],
            ["W", "Oh no. I'll phone the dentist."]
          ] },
        { q: "What did Grace like best at the aquarium?", who: { M: "Dad", G: "Grace" },
          o: [{ pic: "🐬", l: "dolphins" }, { pic: "🐙", l: "octopus" }, { pic: "🦈", l: "sharks" }], a: 1,
          script: [
            ["M", "Did you like the sharks, Grace?"],
            ["G", "They were a bit scary. The dolphins were fun, but my favourite was the octopus. It changed colour!"]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { W: "Woman", G: "Girl" },
      scene: { bg: "garden", items: [
        { pic: "☀️", x: 92, y: 10, s: 1.4 },
        { id: "house", pic: "🏠", x: 30, y: 50, s: 3, lb: "the house" },
        { id: "bird1", pic: "🐦", x: 30, y: 16, s: .9, lb: "the bird on the roof" },
        { pic: "🌳", x: 74, y: 44, s: 3 },
        { id: "bird2", pic: "🐦", x: 70, y: 30, s: .9, lb: "the bird in the tree" },
        { id: "bike", pic: "🚲", x: 88, y: 78, s: 1.4, lb: "the bike" },
        { id: "car", pic: "🚗", x: 11, y: 84, s: 1.5, lb: "the car" },
        { id: "box", pic: "📫", x: 52, y: 74, s: 1.2, lb: "the post box" },
        { id: "flower", pic: "🌷", x: 42, y: 90, s: .9, lb: "the flower" },
        { id: "butterfly", pic: "🦋", x: 56, y: 22, s: 1, lb: "the butterfly" }
      ]},
      ex: { id: "butterfly", c: "yellow" },
      tasks: [
        { id: "bird2", c: "blue", d: "the bird in the tree" },
        { id: "house", w: "15", d: "the house" },
        { id: "bike", c: "pink", d: "the bike" },
        { id: "car", c: "orange", d: "the car" },
        { id: "box", w: "HILL", d: "the post box" }
      ],
      script: [
        ["W", "Look at this picture of a house and a garden."],
        ["G", "It's nice! Can I colour it?"],
        ["W", "Yes. First, find the butterfly. Colour it yellow."],
        ["G", "OK. It's yellow now."],
        ["W", "Can you see the birds?"],
        ["G", "Yes. There's one on the roof and one in the tree."],
        ["W", "Colour the bird in the tree. Make it blue."],
        ["G", "Blue. OK."],
        ["W", "Now I'd like you to write a number on the house. Write fifteen. One, five."],
        ["G", "Fifteen. Done."],
        ["W", "Can you see the bike next to the tree?"],
        ["G", "Yes. Shall I colour it red?"],
        ["W", "No, colour it pink, please."],
        ["G", "Pink. OK!"],
        ["W", "Now look at the car."],
        ["G", "Which colour?"],
        ["W", "Orange. My car is orange!"],
        ["G", "Really? Cool."],
        ["W", "The last thing. On the post box, write the family's name. It's Hill. H-I-L-L."],
        ["G", "There. Finished!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "room", items: [
        { shape: "win", x: 20, y: 26, w: 24, h: 30 }, { pic: "🌙", x: 20, y: 26, s: 1.4 },
        { pic: "🕖", x: 50, y: 14, s: 1.2 },
        { pic: "📕📕📕", x: 80, y: 18, s: .8 }, { shape: "shelf", x: 80, y: 25, w: 24, h: 3 },
        { pic: "🛏️", x: 56, y: 66, s: 2.6 }, { pic: "🐈", x: 50, y: 56, s: 1 },
        { pic: "🚂", x: 22, y: 86, s: 1.1 },
        { pic: "🚪", x: 90, y: 66, s: 2.4 }, { pic: "👟", x: 82, y: 90, s: .9 }
      ]},
      scB: { bg: "room", items: [
        { shape: "win", x: 20, y: 26, w: 24, h: 30 }, { pic: "☀️", x: 20, y: 26, s: 1.4 },
        { pic: "🕥", x: 50, y: 14, s: 1.2 },
        { pic: "📕📕📕📕📕", x: 80, y: 18, s: .8 }, { shape: "shelf", x: 80, y: 25, w: 24, h: 3 },
        { pic: "🛏️", x: 56, y: 66, s: 2.6 }, { pic: "🐇", x: 50, y: 56, s: 1 },
        { pic: "🚗", x: 22, y: 86, s: 1.1 },
        { pic: "🚪", x: 90, y: 66, s: 2.4 }, { pic: "👢", x: 82, y: 90, s: .9 }
      ]},
      lines: [
        { e: "In my picture, you can see the moon through the window.", m: "In my picture, you can see the sun." },
        { e: "In my picture, it's seven o'clock.", m: "In my picture, it's half past ten." },
        { e: "In my picture, there are three books on the shelf.", m: "In my picture, there are five books." },
        { e: "In my picture, there's a cat on the bed.", m: "In my picture, there's a rabbit on the bed." },
        { e: "In my picture, there's a toy train on the floor.", m: "In my picture, there's a toy car." },
        { e: "In my picture, there are some trainers next to the door.", m: "In my picture, there are some boots." }
      ]
    },
    { // Part 2
      type: "info",
      instr: "Information exchange. Ask the examiner questions, then answer the examiner's questions.",
      A: { t: "Mr Lee's shop", prompts: [
        { p: "Name of shop?", q: "What's the name of Mr Lee's shop?", r: "It's called Happy Toys." },
        { p: "What / sell?", q: "What does the shop sell?", r: "It sells toys and games." },
        { p: "Where?", q: "Where is the shop?", r: "It's in Market Street." },
        { p: "Open / what time?", q: "What time does it open?", r: "It opens at nine o'clock." },
        { p: "Busy?", q: "Is it busy?", r: "Yes, it's very busy at the weekend." }
      ]},
      B: { t: "Mrs Wood's café", card: [["Name", "Sunny Café"], ["Sells", "cakes and juice"], ["Where", "Park Road"], ["Opens", "8 o'clock"], ["Busy", "in the afternoon"]],
        qs: [
          { q: "What's the name of Mrs Wood's café?", m: "It's called Sunny Café." },
          { q: "What does the café sell?", m: "It sells cakes and juice." },
          { q: "Where is it?", m: "It's in Park Road." },
          { q: "What time does it open?", m: "It opens at eight o'clock." },
          { q: "When is it busy?", m: "It's busy in the afternoon." }
        ]}
    },
    { // Part 3
      type: "story",
      instr: "These pictures tell a story. It's called 'The rainy picnic'. Look at the pictures first. Then tell the story.",
      t: "The rainy picnic",
      panels: [
        { s: "👨‍👩‍👧🧺☀️", bg: "park", m: "The family is having a picnic in the park. It's a sunny day and they're very happy." },
        { s: "☁️🌧️🏃", bg: "rain", m: "Suddenly, there are big black clouds and it starts to rain. The family runs away." },
        { s: "🚏👨‍👩‍👧", bg: "rain", m: "They wait at the bus stop. They're wet, but they're laughing." },
        { s: "🌈☀️", bg: "park", m: "After ten minutes, the rain stops. There's a beautiful rainbow in the sky." },
        { s: "👧🍞🦆", bg: "park", m: "They go back and finish their picnic. The girl gives some bread to a duck." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your school.",
      qs: [
        { q: "What's your favourite subject?", m: "My favourite subject is science, because we do experiments.", tip: "Nói môn học + 'because…'." },
        { q: "How do you get to school?", m: "My dad takes me to school on his motorbike.", tip: "by bus / on foot / on his motorbike." },
        { q: "What do you do at break time?", m: "I play football with my friends in the playground.", tip: "Nói em làm gì và ở đâu." },
        { q: "Tell me about your best friend.", m: "My best friend is Minh. He's funny and he's very good at maths.", tip: "Tên + tính cách + bạn giỏi gì." },
        { q: "What would you like to be when you're older?", m: "I'd like to be a doctor, because I want to help people.", tip: "I'd like to be a… because…" }
      ]
    }
  ]
});
