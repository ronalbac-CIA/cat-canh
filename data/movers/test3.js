// Đề luyện Movers 3 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Movers.
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.tests.push({
  id: "t3",
  name: "Đề 3",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      bank: [
        { w: "a driver", pic: "🚌" }, { w: "a kangaroo", pic: "🦘" }, { w: "a bowl", pic: "🥣" },
        { w: "a toothbrush", pic: "🪥" }, { w: "a car park", pic: "🅿️" }, { w: "a pirate", pic: "🏴‍☠️" },
        { w: "a snail", pic: "🐌" }, { w: "a balcony", pic: "🌇" }, { w: "a map", pic: "🗺️" }
      ],
      example: { q: "This person drives a bus or a taxi.", a: "a driver" },
      qs: [
        { q: "You can put soup or cereal in this.", a: "a bowl" },
        { q: "This animal is very slow and it carries its house on its back.", a: "a snail" },
        { q: "You use this to clean your teeth.", a: "a toothbrush" },
        { q: "This shows you where places are in a town or a country.", a: "a map" },
        { q: "People leave their cars in this place.", a: "a car park" }
      ]
    },
    { // Part 2
      type: "dialogueabc",
      instr: "Read the text and choose the best answer.",
      a: "Grandpa", b: "Lucy",
      example: { q: "Hello Lucy! What's the matter? You look tired.", o: ["I went to bed very late.", "Yes, I'm Lucy.", "It's Monday."], a: 0 },
      qs: [
        { q: "Why did you go to bed late?", o: ["At ten o'clock.", "Because I watched a film with Dad.", "In my bedroom."], a: 1 },
        { q: "What was the film about?", o: ["It was about a clever robot.", "It was two hours.", "Yes, it was."], a: 0 },
        { q: "Did you like it?", o: ["Yes, I liked it a lot.", "Yes, I like.", "No, I'm not."], a: 0 },
        { q: "Would you like a cup of hot chocolate?", o: ["Yes, I would.", "Yes, please! I love hot chocolate.", "No, it isn't."], a: 1 },
        { q: "Do you want a biscuit too?", o: ["No, thank you. I'm not hungry.", "No, I can't.", "No, they aren't."], a: 0 },
        { q: "Shall we play a game after that?", o: ["Good idea! Let's play cards.", "Yes, I played it.", "It's my game."], a: 0 }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "rainy", pic: "🌧️" }, { w: "boots", pic: "🥾" }, { w: "jumped", pic: "🤸" },
        { w: "frog", pic: "🐸" }, { w: "umbrella", pic: "☂️" }, { w: "laughed", pic: "😂" },
        { w: "kitchen", pic: "🍳" }, { w: "wet", pic: "💧" }, { w: "bored", pic: "🥱" }
      ],
      text: "It was a {0} day and Kim couldn't play outside. She was very {1}. 'Can I go out, Mum?' she asked. 'Yes, but put on your {2} and take your umbrella,' said Mum.\n\nKim went into the garden. There were lots of puddles. She {3} into the biggest one. Splash! Then she saw something green next to the puddle. It was a small {4}! It jumped into the puddle too.\n\nKim {5} and ran inside to tell Mum. 'Mum! A frog likes jumping in puddles, just like me!'",
      ex: "rainy",
      ans: ["bored", "boots", "jumped", "frog", "laughed"],
      titles: ["Kim's new kitchen", "Fun on a rainy day", "A sunny day at the beach"],
      title: 1
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Whales",
      text: "Whales {0} in the sea, but they are not fish. They are animals like us and they need to breathe air. The blue whale is the {1} animal in the world. It is longer than two buses!\n\nWhales can't breathe under the water, so they come up to the top of the sea. They breathe through a hole {2} is on the top of their head.\n\nSome whales sing! Their songs are very long and they can hear {3} other from far away. Baby whales drink their mother's milk and they grow very {4}. Whales usually live in groups and they {5} long journeys every year.",
      gaps: [
        { o: ["live", "lives", "living"], a: 0 },
        { o: ["big", "bigger", "biggest"], a: 2 },
        { o: ["who", "which", "where"], a: 1 },
        { o: ["each", "every", "all"], a: 0 },
        { o: ["quick", "quickly", "quicker than"], a: 1 },
        { o: ["make", "makes", "making"], a: 0 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2 or 3 words.",
      title: "A day at the circus",
      pic: "🎪",
      story: "Last Sunday, Nam went to the circus with his aunt and his two cousins. The circus was in a big red and yellow tent in the city square. They bought their tickets and some popcorn.\n\nFirst, a funny clown came out. He had a big red nose and very long shoes. He fell over and everybody laughed. Then a woman rode a bicycle on a rope high above them. Nam's cousin Hoa closed her eyes because she was frightened.\n\nAt the end, a man did tricks with six dogs. One small dog could dance on its back legs. Nam liked the dogs best. When they got home, Nam drew a picture of the dancing dog and put it on his bedroom wall.",
      ex: { q: "Nam went to the circus with his aunt and ___.", a: "his two cousins" },
      qs: [
        { q: "The circus tent was in the ___.", a: ["city square", "square"] },
        { q: "They bought tickets and some ___.", a: ["popcorn"] },
        { q: "The clown had a big red nose and very ___.", a: ["long shoes"] },
        { q: "A woman rode ___ on a rope.", a: ["a bicycle", "a bike", "bicycle", "bike"] },
        { q: "Hoa closed her eyes because she was ___.", a: ["frightened", "afraid", "scared"] },
        { q: "One small dog could dance on ___.", a: ["its back legs", "back legs"] },
        { q: "Nam put his picture on ___.", a: ["his bedroom wall", "the wall", "his wall"] }
      ]
    },
    { // Part 6
      type: "picwrite",
      instr: "Look and read and write.",
      pic: { bg: "kitchen", s: "👩‍🍳🎂 👦🍽️ 👧🥛 🐈", vi: "Trong bếp: mẹ làm bánh, bé trai dọn bát đĩa, bé gái uống sữa, con mèo" },
      ex: { q: "The woman is making ___.", a: "a cake" },
      comp: [
        { q: "The girl is drinking ___.", a: ["milk", "some milk", "a glass of milk"] },
        { q: "The cat is under ___.", a: ["the table", "a table"] }
      ],
      ans: [
        { q: "Where are the people?", a: "They're in the kitchen.", k: ["kitchen", "home", "house"] },
        { q: "What is the boy holding?", a: "He's holding some plates.", k: ["plate", "dish", "bowl"] }
      ],
      free: 2,
      samples: ["The cake looks good.", "The boy is helping his mum.", "There is a cat in the kitchen.", "The girl is happy."]
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { W: "Woman", B: "Boy" },
      scene: { bg: "class", items: [
        { shape: "board", x: 50, y: 20, w: 36, h: 22 },
        { id: "p1", pic: "👩‍🏫", x: 22, y: 40, s: 1.2, lb: "cô giáo cạnh bảng" },
        { id: "p2", pic: "👦", p: "📖", x: 40, y: 64, lb: "cậu bé đọc sách" },
        { id: "p3", pic: "👧", p: "🎨", x: 60, y: 66, lb: "cô bé vẽ tranh" },
        { id: "p4", pic: "👦", p: "💻", x: 82, y: 56, lb: "cậu bé dùng máy tính" },
        { id: "p5", pic: "👧", p: "🐠", x: 82, y: 86, lb: "cô bé cho cá ăn" },
        { id: "p6", pic: "👦", p: "🎒", x: 18, y: 84, lb: "cậu bé mở cặp" },
        { id: "p7", pic: "👧", p: "✂️", x: 46, y: 88, lb: "cô bé cắt giấy" }
      ]},
      names: ["Miss Brown", "Alex", "Mary", "Bill", "Clare", "Daniel", "Sophia"],
      ex: "Miss Brown",
      ans: { "Miss Brown": "p1", Alex: "p2", Mary: "p3", Bill: "p4", Clare: "p5", Daniel: "p6" },
      script: [
        ["W", "Is this a picture of your class?"],
        ["B", "Yes. That's my teacher, Miss Brown. She's next to the board."],
        ["W", "Who's the boy who's reading?"],
        ["B", "That's Alex. He loves books about animals."],
        ["W", "And the girl who's painting?"],
        ["B", "Her name's Mary. She's very good at art."],
        ["W", "Who's using the computer?"],
        ["B", "That's Bill. He's looking for information about whales."],
        ["W", "There's a girl next to the fish tank."],
        ["B", "Yes, that's Clare. She feeds the fish every day."],
        ["W", "Is the girl with the scissors Sophia?"],
        ["B", "No, Sophia's ill today. I don't know that girl. She's new."],
        ["W", "What about the boy with the school bag?"],
        ["B", "That's Daniel. He's always late!"]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { W: "Mum", G: "Girl" },
      title: "Grace's birthday party",
      ex: { l: "Grace is:", v: "nine" },
      f: [
        { l: "Day:", a: ["Sunday"] },
        { l: "Place: the", post: "cafe", a: ["Park", "park"] },
        { l: "Address: ___ Hill Street", a: ["17", "seventeen"] },
        { l: "Food:", a: ["pizza", "pizzas"] },
        { l: "Game: play with", a: ["balloons", "balloon"] }
      ],
      script: [
        ["G", "Mum, Grace has invited me to her birthday party!"],
        ["W", "How old is she now?"],
        ["G", "She's nine."],
        ["W", "When is the party? Saturday?"],
        ["G", "No, it's on Sunday."],
        ["W", "Where is it? At her house?"],
        ["G", "No, it's at the Park Cafe. That's P-A-R-K."],
        ["W", "Where's that?"],
        ["G", "It's at number seventeen, Hill Street."],
        ["W", "Seventeen. OK. Are they having cake?"],
        ["G", "Yes, and pizza too! Grace loves pizza."],
        ["W", "Are there any games?"],
        ["G", "Yes, we're going to play games with balloons."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Jim is telling his dad about his classmates' pets. Which pet does each person have? Listen and write a letter in each box. There is one example.",
      who: { M: "Dad", B: "Jim" },
      people: ["Ella", "Harry", "Mia", "Oscar", "Ruby", "Leo"],
      ex: "Ella",
      pics: {
        A: { pic: "🦜", l: "parrot" }, B: { pic: "🐢", l: "tortoise" }, C: { pic: "🐇", l: "rabbit" },
        D: { pic: "🐹", l: "hamster" }, E: { pic: "🐟", l: "fish" }, F: { pic: "🐕", l: "dog" },
        G: { pic: "🐈", l: "cat" }, H: { pic: "🐍", l: "snake" }
      },
      ans: { Ella: "G", Harry: "B", Mia: "A", Oscar: "E", Ruby: "F", Leo: "D" },
      script: [
        ["M", "Jim, do your friends have pets?"],
        ["B", "Yes! Ella's got a cat. It's grey and white."],
        ["M", "And Harry? Has he got a dog?"],
        ["B", "No, his flat is too small for a dog. He's got a tortoise."],
        ["M", "What about Mia?"],
        ["B", "She's got a parrot. It can say 'Good morning'!"],
        ["M", "Does Oscar have a snake? He likes snakes."],
        ["B", "He wants one, but his mum said no. So he's got some fish."],
        ["M", "And Ruby?"],
        ["B", "Ruby's got a big dog. She walks it every evening."],
        ["M", "What about Leo?"],
        ["B", "He's got a hamster. It sleeps all day."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one example.",
      qs: [
        { q: "What did Sally do on Saturday?", who: { W: "Woman", G: "Sally" },
          o: [{ pic: "🏊", l: "swimming" }, { pic: "🛍️", l: "shopping" }, { pic: "🎬", l: "cinema" }], a: 0,
          script: [
            ["W", "Did you go shopping on Saturday, Sally?"],
            ["G", "No, that was on Friday. On Saturday I went swimming with my brother."]
          ] },
        { q: "What does Peter's dad do?", who: { G: "Girl", B: "Peter" },
          o: [{ pic: "🧑‍🌾", l: "farmer" }, { pic: "🧑‍⚕️", l: "nurse" }, { pic: "🧑‍🍳", l: "cook" }], a: 1,
          script: [
            ["G", "Is your dad a farmer, Peter?"],
            ["B", "No, my grandpa is a farmer. My dad's a nurse. He works at the hospital."]
          ] },
        { q: "How many fish did they catch?", who: { M: "Man", B: "Boy" },
          o: [{ pic: "🐟", l: "one" }, { pic: "🐟🐟", l: "two" }, { pic: "🐟🐟🐟", l: "three" }], a: 2,
          script: [
            ["M", "Did you catch any fish?"],
            ["B", "Yes! I caught two and Dad caught one. So that's three."]
          ] },
        { q: "Where are they going to have the picnic?", who: { W: "Mum", G: "Girl" },
          o: [{ pic: "🏞️", l: "by the lake" }, { pic: "🌲", l: "in the forest" }, { pic: "⛰️", l: "on the mountain" }], a: 0,
          script: [
            ["G", "Are we going to have the picnic in the forest?"],
            ["W", "No, it's too dark there. Let's have it by the lake. We can see the ducks."]
          ] },
        { q: "What's Fred going to be in the school play?", who: { W: "Woman", B: "Fred" },
          o: [{ pic: "🏴‍☠️", l: "pirate" }, { pic: "🤡", l: "clown" }, { pic: "🦁", l: "lion" }], a: 0,
          script: [
            ["W", "What are you in the school play, Fred? A lion?"],
            ["B", "No, Tom is the lion. I'm a pirate! I've got a big black hat."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { W: "Woman", G: "Girl" },
      scene: { bg: "room", items: [
        { shape: "win", x: 22, y: 26, w: 22, h: 28 }, { pic: "🌙", x: 22, y: 26, s: 1 },
        { id: "sofa", pic: "🛋️", x: 66, y: 74, s: 2, lb: "the sofa" },
        { id: "book", pic: "📕", x: 34, y: 82, s: .9, lb: "the book on the floor" },
        { id: "teddy", pic: "🧸", x: 60, y: 62, s: 1, lb: "the teddy on the sofa" },
        { id: "clock", pic: "🕰️", x: 52, y: 16, s: 1, lb: "the clock" },
        { id: "box", pic: "📦", x: 88, y: 84, s: 1, lb: "the box" },
        { id: "ball", pic: "🏐", x: 16, y: 84, s: .9, lb: "the ball" }
      ]},
      ex: { id: "sofa", c: "blue" },
      tasks: [
        { id: "teddy", c: "brown", d: "the teddy on the sofa" },
        { id: "book", c: "red", d: "the book on the floor" },
        { id: "box", w: "BOOKS", d: "the box" },
        { id: "clock", c: "yellow", d: "the clock" },
        { id: "ball", c: "orange", d: "the ball" }
      ],
      script: [
        ["W", "Look at this living room. Let's colour it."],
        ["G", "OK. Can I colour the sofa?"],
        ["W", "Yes. Colour it blue."],
        ["G", "Blue. Done."],
        ["W", "Can you see the teddy? It's on the sofa."],
        ["G", "Yes. Shall I colour it brown?"],
        ["W", "Yes, brown is good."],
        ["G", "OK."],
        ["W", "Now find the book. It's on the floor."],
        ["G", "I can see it. What colour?"],
        ["W", "Red, please."],
        ["W", "Now I'd like you to write something. Write 'books' on the box. B-O-O-K-S."],
        ["G", "OK. Books."],
        ["W", "Colour the clock. Make it green. No, sorry, make it yellow."],
        ["G", "Yellow. OK."],
        ["W", "And the ball. Colour it orange."],
        ["G", "Orange. Finished!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "class", items: [
        { shape: "board", x: 50, y: 20, w: 36, h: 22 }, { pic: "🔢", x: 50, y: 20, s: 1 },
        { pic: "👩‍🏫", x: 22, y: 44, s: 1.4 },
        { pic: "📚📚📚", x: 76, y: 60, s: .9 },
        { pic: "👦", p: "✏️", x: 44, y: 78, s: 1.2 },
        { pic: "🌵", x: 88, y: 80, s: 1 }
      ]},
      scB: { bg: "class", items: [
        { shape: "board", x: 50, y: 20, w: 36, h: 22 }, { pic: "🔤", x: 50, y: 20, s: 1 },
        { pic: "👨‍🏫", x: 22, y: 44, s: 1.4 },
        { pic: "📚", x: 76, y: 60, s: .9 },
        { pic: "👦", p: "✂️", x: 44, y: 78, s: 1.2 },
        { pic: "🌻", x: 88, y: 80, s: 1 }
      ]},
      lines: [
        { e: "In my picture, there are numbers on the board.", m: "In my picture, there are letters on the board." },
        { e: "In my picture, the teacher is a woman.", m: "In my picture, the teacher is a man." },
        { e: "In my picture, there are three books.", m: "In my picture, there's one book." },
        { e: "In my picture, the boy has got a pencil.", m: "In my picture, the boy has got some scissors." },
        { e: "In my picture, there's a cactus.", m: "In my picture, there's a sunflower." }
      ]
    },
    { // Part 2
      type: "story",
      instr: "These pictures tell a story. It's called 'Grandma's birthday cake'. Look at the pictures first. Then tell the story.",
      t: "Grandma's birthday cake",
      panels: [
        { s: "👦👩🎂", bg: "kitchen", m: "It's Grandma's birthday. Tom and his mum are making a big cake." },
        { s: "🎂🐕", bg: "kitchen", m: "They put the cake on the table. The dog wants to eat it!" },
        { s: "🐕💥🎂", bg: "kitchen", m: "The dog jumps up and the cake falls on the floor. Tom and Mum are angry." },
        { s: "👵🥞😄", bg: "room", m: "In the end, they make pancakes for Grandma. She's very happy." }
      ]
    },
    { // Part 3
      type: "oddone",
      instr: "Odd one out. Look at the pictures. Which one is different? Why?",
      sets: [
        { o: [{ pic: "🍎", l: "apple" }, { pic: "🍓", l: "strawberry" }, { pic: "🍅", l: "tomato" }, { pic: "🍌", l: "banana" }], a: 3, m: "The banana is different. The others are red." },
        { o: [{ pic: "🦅", l: "eagle" }, { pic: "🦜", l: "parrot" }, { pic: "🦇", l: "bat" }, { pic: "🐧", l: "penguin" }], a: 3, m: "The penguin is different. It can't fly. The others can fly." },
        { o: [{ pic: "🎸", l: "guitar" }, { pic: "🎹", l: "piano" }, { pic: "🥁", l: "drum" }, { pic: "🪑", l: "chair" }], a: 3, m: "The chair is different. You can play music with the others." },
        { o: [{ pic: "👟", l: "shoes" }, { pic: "🧦", l: "socks" }, { pic: "🥾", l: "boots" }, { pic: "🧢", l: "cap" }], a: 3, m: "The cap is different. You wear the others on your feet." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your free time.",
      qs: [
        { q: "What do you like doing at the weekend?", m: "I like riding my bike and playing with my cousins.", tip: "like + V-ing." },
        { q: "What sports can you play?", m: "I can play badminton and I can swim.", tip: "I can + động từ." },
        { q: "What did you do last Sunday?", m: "I went to the cinema with my dad.", tip: "Câu hỏi quá khứ → went, watched." },
        { q: "What's your favourite TV programme?", m: "My favourite programme is a cartoon about animals.", tip: "Nói tên chương trình và nó nói về gì." }
      ]
    }
  ]
});
