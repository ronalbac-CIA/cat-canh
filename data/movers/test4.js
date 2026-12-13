// Đề luyện Movers 4 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Movers.
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.tests.push({
  id: "t4",
  name: "Đề 4",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      bank: [
        { w: "a farmer", pic: "🧑‍🌾" }, { w: "a rainbow", pic: "🌈" }, { w: "a lion", pic: "🦁" },
        { w: "a towel", pic: "🛁" }, { w: "a forest", pic: "🌲" }, { w: "a doctor", pic: "🩺" },
        { w: "a dolphin", pic: "🐬" }, { w: "pancakes", pic: "🥞" }, { w: "a bus station", pic: "🚏" }
      ],
      example: { q: "This person works on a farm and looks after animals.", a: "a farmer" },
      qs: [
        { q: "You can see this in the sky when there is sun and rain.", a: "a rainbow" },
        { q: "This is a place with lots and lots of trees.", a: "a forest" },
        { q: "This clever animal lives in the sea and likes jumping out of the water.", a: "a dolphin" },
        { q: "You can wait for a bus here.", a: "a bus station" },
        { q: "You can make these with eggs, milk and flour. People often eat them for breakfast.", a: "pancakes" }
      ]
    },
    { // Part 2
      type: "dialogueabc",
      instr: "Read the text and choose the best answer.",
      a: "Mr Hill", b: "Tony",
      example: { q: "Good morning, Tony. Are you ready for the school trip?", o: ["Yes, I am.", "Yes, I do.", "It's a trip."], a: 0 },
      qs: [
        { q: "Have you got your lunch?", o: ["Yes, it's in my bag.", "Yes, I'm hungry.", "No, I didn't."], a: 0 },
        { q: "What's in your lunch box?", o: ["It's blue.", "A cheese sandwich and an apple.", "Twelve o'clock."], a: 1 },
        { q: "Where's your coat? It's cold today.", o: ["It's very cold.", "I'm wearing it. Look!", "Yes, it is."], a: 1 },
        { q: "Who are you going to sit with on the bus?", o: ["With my friend Sam.", "On the bus.", "At the back."], a: 0 },
        { q: "Do you feel OK? You look a bit sad.", o: ["I'm fine, thanks. I'm just tired.", "Yes, I look.", "No, he isn't."], a: 0 },
        { q: "Let's go. The bus is here!", o: ["OK! Bye, Mum!", "It's a big bus.", "No, I'm not."], a: 0 }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "sister", pic: "👧" }, { w: "shopping centre", pic: "🛍️" }, { w: "lost", pic: "❓" },
        { w: "crying", pic: "😢" }, { w: "bag", pic: "👜" }, { w: "happy", pic: "😄" },
        { w: "lift", pic: "🛗" }, { w: "toys", pic: "🧸" }, { w: "kind", pic: "🤝" }
      ],
      text: "On Saturday, Anna went to the {0} with her mum and her little brother, Billy. They wanted to buy some new shoes for Billy.\n\nThey went up to the second floor in the {1}. Billy saw a shop with lots of {2} and he ran inside. When Mum turned around, Billy wasn't there! He was {3}.\n\nMum and Anna looked everywhere. Then Anna saw a small boy. He was {4} next to a big teddy bear. It was Billy! A {5} woman from the shop was talking to him. Mum gave Billy a big hug. 'Don't run away again!' she said.",
      ex: "shopping centre",
      ans: ["lift", "toys", "lost", "crying", "kind"],
      titles: ["Billy gets lost", "Anna's new shoes", "A day at the beach"],
      title: 0
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Parrots",
      text: "Parrots are birds {0} live in hot countries. Most parrots have very beautiful feathers. They can be red, blue, green or yellow.\n\nParrots are very clever. Some parrots can learn to say words, and they can also copy other {1}, like a phone or a dog!\n\nParrots use {2} strong beaks to open nuts. They eat fruit, seeds and nuts. Parrots usually live in big groups, and they are very {3}. Some parrots live for a long time. A parrot can live {4} than a dog or a cat. Some parrots live {5} 60 years!",
      gaps: [
        { o: ["who", "which", "where"], a: 1 },
        { o: ["noise", "noises", "noisy"], a: 1 },
        { o: ["they", "them", "their"], a: 2 },
        { o: ["loud", "loudly", "louder"], a: 0 },
        { o: ["long", "longer", "longest"], a: 1 },
        { o: ["for", "since", "at"], a: 0 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2 or 3 words.",
      title: "The snowman",
      pic: "☃️",
      story: "It was winter and it was very cold. One morning, Jim looked out of his bedroom window. Everything was white! There was snow on the roofs and on the cars. Jim ran downstairs and put on his coat, his hat and his gloves.\n\nJim and his sister Kate went into the garden. They wanted to make a snowman. Kate made the body and Jim made the head. They used two black stones for the eyes and a carrot for the nose. Then Jim put his old scarf on the snowman.\n\nThe next day, the sun came out and it was warmer. Jim looked out of the window again. The snowman was smaller and its nose was on the grass. 'Our snowman is sad,' said Kate. 'Don't worry,' said Jim. 'It's going to snow again next week!'",
      ex: { q: "When Jim looked out of the window, everything was ___.", a: "white" },
      qs: [
        { q: "There was snow on the roofs and on ___.", a: ["the cars", "cars"] },
        { q: "Jim put on his coat, his hat and ___.", a: ["his gloves", "gloves"] },
        { q: "Jim and Kate wanted to make ___.", a: ["a snowman", "snowman"] },
        { q: "The snowman's eyes were two ___.", a: ["black stones", "stones"] },
        { q: "They used a carrot for ___.", a: ["the nose", "its nose", "the snowman's nose", "nose"] },
        { q: "The next day, the weather was ___.", a: ["warmer", "sunny", "sunny and warmer"] },
        { q: "Jim thinks it is going to snow ___.", a: ["next week", "again next week"] }
      ]
    },
    { // Part 6
      type: "picwrite",
      instr: "Look and read and write.",
      pic: { bg: "park", s: "👴🐕 👧🛝 👦🚲 🦆🦆", vi: "Trong công viên: ông dắt chó, bé gái chơi cầu trượt, bé trai đạp xe, hai con vịt" },
      ex: { q: "The old man is walking ___.", a: "his dog" },
      comp: [
        { q: "The boy is riding ___.", a: ["a bike", "his bike", "a bicycle"] },
        { q: "There are two ___ in the park.", a: ["ducks"] }
      ],
      ans: [
        { q: "What is the girl doing?", a: "She's playing on the slide.", k: ["slide", "play"] },
        { q: "Who has got a dog?", a: "The old man.", k: ["man", "grandpa", "grandfather"] }
      ],
      free: 2,
      samples: ["It is a sunny day.", "The boy is wearing a helmet.", "The dog is brown.", "The children are having fun."]
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { M: "Dad", G: "Girl" },
      scene: { bg: "garden", items: [
        { pic: "🏠", x: 14, y: 34, s: 2.4 },
        { pic: "🌳", x: 88, y: 36, s: 2.4 },
        { id: "p1", pic: "👨", p: "🍖", x: 50, y: 52, lb: "người đàn ông nướng thịt" },
        { id: "p2", pic: "👧", p: "🎈", x: 30, y: 72, lb: "cô bé cầm bóng bay" },
        { id: "p3", pic: "👦", x: 88, y: 26, lb: "cậu bé trèo cây" },
        { id: "p4", pic: "👩", p: "🎂", x: 66, y: 72, lb: "người phụ nữ cầm bánh" },
        { id: "p5", pic: "👴", p: "🎸", x: 14, y: 82, lb: "ông cụ chơi đàn" },
        { id: "p6", pic: "👧", p: "🐇", x: 84, y: 84, lb: "cô bé ôm thỏ" },
        { id: "p7", pic: "👦", p: "🥤", x: 44, y: 86, lb: "cậu bé uống nước" }
      ]},
      names: ["Mr Clark", "Julia", "Ben", "Aunt Sue", "Grandpa Joe", "Emma", "Mark"],
      ex: "Mr Clark",
      ans: { "Mr Clark": "p1", Julia: "p2", Ben: "p3", "Aunt Sue": "p4", "Grandpa Joe": "p5", Emma: "p6" },
      script: [
        ["G", "Dad, look at this photo of the garden party!"],
        ["M", "Oh yes. There's Mr Clark. He's cooking the meat."],
        ["G", "Who's the girl with the balloon?"],
        ["M", "That's Julia. It's her party."],
        ["G", "Look! There's a boy in the tree!"],
        ["M", "That's Ben. He likes climbing. His mum doesn't like it!"],
        ["G", "Who's carrying the cake?"],
        ["M", "That's Aunt Sue. She made it."],
        ["G", "Is the old man with the guitar Mark?"],
        ["M", "No, Mark couldn't come. That's Grandpa Joe. He plays the guitar very well."],
        ["G", "And the girl with the rabbit?"],
        ["M", "That's Emma. The rabbit is called Snowy."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { W: "Woman", B: "Boy" },
      title: "The library",
      ex: { l: "Boy's name:", v: "David" },
      f: [
        { l: "Surname:", a: ["Fox"] },
        { l: "Age:", a: ["8", "eight"] },
        { l: "Favourite books about:", a: ["sharks", "shark"] },
        { l: "Can take home: ___ books", a: ["3", "three"] },
        { l: "Bring back on:", a: ["Friday"] }
      ],
      script: [
        ["W", "Hello. Would you like to join the library?"],
        ["B", "Yes, please. My name's David."],
        ["W", "And what's your surname, David?"],
        ["B", "It's Fox. F-O-X."],
        ["W", "How old are you?"],
        ["B", "I'm eight. My sister is ten."],
        ["W", "What kind of books do you like?"],
        ["B", "I love books about animals. Sharks are my favourite."],
        ["W", "We've got lots of books about sharks! You can take three books home."],
        ["B", "Three? Great. When do I bring them back?"],
        ["W", "On Friday, please. Not Thursday — the library is closed on Thursday."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Mrs Green is telling her son what everyone in the family did last week. What did each person do? Listen and write a letter in each box. There is one example.",
      who: { W: "Mrs Green", B: "Boy" },
      people: ["Dad", "Lily", "Grandma", "Max", "Uncle Ted", "Rose"],
      ex: "Dad",
      pics: {
        A: { pic: "🧗", l: "climbed" }, B: { pic: "⛸️", l: "went skating" }, C: { pic: "🎣", l: "went fishing" },
        D: { pic: "🎂", l: "made a cake" }, E: { pic: "🚲", l: "rode a bike" }, F: { pic: "🎨", l: "painted" },
        G: { pic: "🎬", l: "watched a film" }, H: { pic: "⛵", l: "went sailing" }
      },
      ans: { Dad: "C", Lily: "B", Grandma: "D", Max: "F", "Uncle Ted": "H", Rose: "E" },
      script: [
        ["B", "Mum, what did Dad do last week?"],
        ["W", "He went fishing with his friends. He caught a big fish!"],
        ["B", "And Lily?"],
        ["W", "Lily went skating. She fell over twice, but she had fun."],
        ["B", "What did Grandma do?"],
        ["W", "She wanted to watch a film, but she made a cake for Grandpa's birthday."],
        ["B", "What about Max?"],
        ["W", "Max painted his bedroom. It's blue now!"],
        ["B", "Did Uncle Ted go climbing?"],
        ["W", "No, it rained too much. He went sailing on the lake."],
        ["B", "And Rose?"],
        ["W", "Rose rode her new bike to school every day."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one example.",
      qs: [
        { q: "What does Kate want to be?", who: { M: "Man", G: "Kate" },
          o: [{ pic: "🧑‍⚕️", l: "doctor" }, { pic: "🧑‍🏫", l: "teacher" }, { pic: "🌟", l: "film star" }], a: 0,
          script: [
            ["M", "What do you want to be, Kate? A teacher, like your mum?"],
            ["G", "No. I want to be a doctor. I want to help people who are ill."]
          ] },
        { q: "Where did Tom find his ball?", who: { W: "Mum", B: "Tom" },
          o: [{ pic: "🚗", l: "under the car" }, { pic: "🌳", l: "in the tree" }, { pic: "🌸", l: "in the flowers" }], a: 2,
          script: [
            ["W", "Did you find your ball, Tom? Was it under the car?"],
            ["B", "No, I looked there. It was in the flowers next to the tree."]
          ] },
        { q: "Which is Vicky's bag?", who: { G: "Girl", B: "Boy" },
          o: [{ pic: "🎒", l: "school bag" }, { pic: "👜", l: "small bag" }, { pic: "🧳", l: "big bag with wheels" }], a: 1,
          script: [
            ["B", "Is this your bag, Vicky? The big one?"],
            ["G", "No, mine's the small one. The school bag is my brother's."]
          ] },
        { q: "What time does the swimming pool open?", who: { G: "Girl", M: "Dad" },
          o: [{ pic: "🕖", l: "7 o'clock" }, { pic: "🕗", l: "8 o'clock" }, { pic: "🕘", l: "9 o'clock" }], a: 1,
          script: [
            ["G", "Dad, does the pool open at seven?"],
            ["M", "No, at eight. It closes at nine in the evening."]
          ] },
        { q: "What's Peter doing now?", who: { W: "Woman", B: "Boy" },
          o: [{ pic: "📚", l: "homework" }, { pic: "🛁", l: "having a bath" }, { pic: "🍽️", l: "having dinner" }], a: 1,
          script: [
            ["W", "Is Peter doing his homework?"],
            ["B", "He finished it. We had dinner and now he's having a bath."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { M: "Man", B: "Boy" },
      scene: { bg: "park", items: [
        { pic: "☀️", x: 90, y: 10, s: 1.4 },
        { shape: "lake", x: 70, y: 74, w: 40, h: 26 },
        { id: "duck1", pic: "🦆", x: 64, y: 74, lb: "the duck on the lake" },
        { id: "duck2", pic: "🦆", x: 22, y: 82, s: .8, lb: "the duck on the grass" },
        { pic: "🌳", x: 14, y: 40, s: 2.4 },
        { id: "kite", pic: "🪁", x: 46, y: 16, s: 1.2, lb: "the kite" },
        { id: "boat", pic: "🛶", x: 82, y: 70, s: 1, lb: "the boat" },
        { id: "bench", pic: "🪑", x: 42, y: 58, s: 1.2, lb: "the chair" },
        { id: "flower", pic: "🌼", x: 32, y: 88, s: .8, lb: "the flower" }
      ]},
      ex: { id: "kite", c: "red" },
      tasks: [
        { id: "duck2", c: "brown", d: "the duck on the grass" },
        { id: "boat", w: "SUN", d: "the boat" },
        { id: "bench", c: "purple", d: "the chair" },
        { id: "duck1", c: "yellow", d: "the duck on the lake" },
        { id: "flower", c: "orange", d: "the flower" }
      ],
      script: [
        ["M", "Look at the picture of the park. Let's colour it."],
        ["B", "OK. What's first?"],
        ["M", "Colour the kite red."],
        ["B", "The kite in the sky? Red. OK."],
        ["M", "Now, there are two ducks. Can you see them?"],
        ["B", "Yes. One is on the lake and one is on the grass."],
        ["M", "Colour the duck on the grass. Make it brown."],
        ["B", "Brown. OK."],
        ["M", "Now I'd like you to write a word on the boat. Write 'sun'. S-U-N."],
        ["B", "Sun. I've done it."],
        ["M", "Can you see the chair? Colour it blue. No, make it purple."],
        ["B", "Purple. OK."],
        ["M", "Now colour the duck on the lake. Make it yellow."],
        ["B", "Yellow. Like a baby duck!"],
        ["M", "And the flower. Colour it orange."],
        ["B", "Orange. Finished!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "beach", items: [
        { pic: "☀️", x: 88, y: 12, s: 1.3 },
        { pic: "⛵", x: 30, y: 44, s: 1.3 },
        { pic: "🐬", x: 62, y: 48, s: 1 },
        { pic: "👧", p: "🏰", x: 30, y: 78, s: 1.3 },
        { pic: "⛱️", x: 74, y: 72, s: 1.6 }
      ]},
      scB: { bg: "beach", items: [
        { pic: "☁️", x: 88, y: 12, s: 1.3 },
        { pic: "🚤", x: 30, y: 44, s: 1.3 },
        { pic: "🐋", x: 62, y: 48, s: 1 },
        { pic: "👧", p: "🪣", x: 30, y: 78, s: 1.3 },
        { pic: "⛱️⛱️", x: 74, y: 72, s: 1.6 }
      ]},
      lines: [
        { e: "In my picture, it's sunny.", m: "In my picture, it's cloudy." },
        { e: "In my picture, there's a sailing boat.", m: "In my picture, there's a motorboat." },
        { e: "In my picture, there's a dolphin in the sea.", m: "In my picture, there's a whale in the sea." },
        { e: "In my picture, the girl is making a sandcastle.", m: "In my picture, the girl has got a bucket." },
        { e: "In my picture, there's one umbrella.", m: "In my picture, there are two umbrellas." }
      ]
    },
    { // Part 2
      type: "story",
      instr: "These pictures tell a story. It's called 'The windy day'. Look at the pictures first. Then tell the story.",
      t: "The windy day",
      panels: [
        { s: "👨👒🌬️", bg: "park", m: "Mr Lee is walking in the park. It's very windy." },
        { s: "👒💨🌳", bg: "park", m: "The wind takes his hat. It flies into a tree." },
        { s: "👦🧗👒", bg: "park", m: "A boy sees the hat. He climbs the tree and gets it." },
        { s: "👨👦🍦", bg: "park", m: "In the end, Mr Lee says thank you and buys the boy an ice cream." }
      ]
    },
    { // Part 3
      type: "oddone",
      instr: "Odd one out. Look at the pictures. Which one is different? Why?",
      sets: [
        { o: [{ pic: "🐕", l: "dog" }, { pic: "🐈", l: "cat" }, { pic: "🐇", l: "rabbit" }, { pic: "🦁", l: "lion" }], a: 3, m: "The lion is different. The others can be pets." },
        { o: [{ pic: "🍦", l: "ice cream" }, { pic: "🍰", l: "cake" }, { pic: "🍫", l: "chocolate" }, { pic: "🥦", l: "broccoli" }], a: 3, m: "The broccoli is different. It's a vegetable. The others are sweet." },
        { o: [{ pic: "🚲", l: "bike" }, { pic: "🚗", l: "car" }, { pic: "✈️", l: "plane" }, { pic: "🚌", l: "bus" }], a: 2, m: "The plane is different. It can fly. The others go on the road." },
        { o: [{ pic: "🌞", l: "sun" }, { pic: "🌙", l: "moon" }, { pic: "⭐", l: "star" }, { pic: "🌳", l: "tree" }], a: 3, m: "The tree is different. You can see the others in the sky." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your home.",
      qs: [
        { q: "Do you live in a house or a flat?", m: "I live in a flat on the fifth floor.", tip: "Trả lời đủ câu và thêm một chi tiết." },
        { q: "What's your bedroom like?", m: "It's small, but it's nice. It's got a blue bed and lots of books.", tip: "Tả kích cỡ, màu, đồ vật." },
        { q: "What do you do in your bedroom?", m: "I sleep, read comics and do my homework.", tip: "Kể 2–3 việc." },
        { q: "Who cooks dinner in your home?", m: "My dad usually cooks dinner. He makes very good noodles.", tip: "Dùng usually, sometimes." }
      ]
    }
  ]
});
