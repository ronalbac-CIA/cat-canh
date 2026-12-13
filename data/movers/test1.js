// Đề luyện Movers 1 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Movers.
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.tests.push({
  id: "t1",
  name: "Đề 1",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      bank: [
        { w: "a nurse", pic: "🧑‍⚕️" }, { w: "a library", pic: "📚" }, { w: "a penguin", pic: "🐧" },
        { w: "a towel", pic: "🧺" }, { w: "an island", pic: "🏝️" }, { w: "a farmer", pic: "🧑‍🌾" },
        { w: "a bat", pic: "🦇" }, { w: "a blanket", pic: "🛌" }, { w: "a market", pic: "🛒" }
      ],
      example: { q: "This is a place where you can borrow books.", a: "a library" },
      qs: [
        { q: "This person works in a hospital and helps doctors.", a: "a nurse" },
        { q: "This bird can't fly, but it can swim very well.", a: "a penguin" },
        { q: "This animal sleeps in the day and flies at night.", a: "a bat" },
        { q: "You put this on your bed when you are cold.", a: "a blanket" },
        { q: "This is land with water all around it.", a: "an island" }
      ]
    },
    { // Part 2
      type: "dialogueabc",
      instr: "Read the text and choose the best answer.",
      a: "Mum", b: "Daisy",
      example: { q: "Hi Daisy. Did you have a good day at school?", o: ["Yes, I did, thanks.", "Yes, I do.", "It's my school."], a: 0 },
      qs: [
        { q: "What did you do in your English class?", o: ["We read a story about a pirate.", "It's on Monday.", "My teacher is nice."], a: 0 },
        { q: "Was the story funny?", o: ["Yes, it is a story.", "Yes, it was really funny!", "No, I can't."], a: 1 },
        { q: "What did you have for lunch?", o: ["At twelve o'clock.", "In the classroom.", "Pasta and some salad."], a: 2 },
        { q: "Have you got any homework?", o: ["Yes. I have to write about my family.", "Yes, I am.", "No, I don't like it."], a: 0 },
        { q: "Shall I help you with it after dinner?", o: ["Yes, please. That's a good idea.", "No, it isn't.", "I'm eating dinner."], a: 0 },
        { q: "OK. Why don't you go and play in the garden now?", o: ["Because it's raining.", "I'm in the garden.", "Yes, I would."], a: 0 }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "forest", pic: "🌲" }, { w: "hungry", pic: "🍽️" }, { w: "laughed", pic: "😂" },
        { w: "tent", pic: "⛺" }, { w: "noise", pic: "🔊" }, { w: "torch", pic: "🔦" },
        { w: "slept", pic: "😴" }, { w: "river", pic: "🛶" }, { w: "angry", pic: "😠" }
      ],
      text: "Last summer, Paul and his dad went camping in the {0}. They put up their {1} next to a small lake. In the evening, they cooked some sausages on a fire because they were very {2}.\n\nAt night, Paul heard a strange {3} outside. 'Dad! What's that?' he said. Dad took his {4} and looked outside. It was a small brown bear! It was eating their bread.\n\nThe bear looked at them and then it walked back into the trees. Paul and his dad {5} and laughed. 'What a great story for my friends at school!' said Paul.",
      ex: "forest",
      ans: ["tent", "hungry", "noise", "torch", "laughed"],
      titles: ["A visit to the zoo", "A bear at the camp", "Paul's new bike"],
      title: 1
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Kangaroos",
      text: "Kangaroos {0} in Australia. They are very good at jumping and they can jump {1} than most other animals. Kangaroos have very strong back legs and a long tail. They use {2} tail to help them stand.\n\nA mother kangaroo has a pocket on her stomach. Her baby lives {3} this pocket for many months. Baby kangaroos are very small when they are born. They are {4} than your finger!\n\nKangaroos eat grass and leaves. They usually sleep in the day and look for food in the evening, {5} it is cooler.",
      gaps: [
        { o: ["live", "lives", "living"], a: 0 },
        { o: ["far", "further", "furthest"], a: 1 },
        { o: ["they", "them", "their"], a: 2 },
        { o: ["in", "on", "at"], a: 0 },
        { o: ["small", "smaller", "smallest"], a: 1 },
        { o: ["who", "which", "when"], a: 2 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2 or 3 words.",
      title: "Mary's lost cat",
      pic: "🐈",
      story: "Mary lives in a flat in the city with her mum and her cat, Mimi. Mimi is black and white and she loves sleeping on the balcony. One Saturday morning, Mary looked on the balcony, but Mimi wasn't there!\n\nMary and her mum looked everywhere. They looked under the beds and behind the sofa. Then they went downstairs and asked their neighbour, Mr Brown. 'I haven't seen her,' he said, 'but I can help you look.' They walked to the park and called 'Mimi! Mimi!' but she didn't come.\n\nIn the afternoon, Mary was very sad. She went to her bedroom to get her jacket. Then she heard a small noise. It came from the cupboard. Mary opened the door and there was Mimi, sleeping on Mary's old sweater! Mary laughed and gave Mimi a big hug.",
      ex: { q: "Mary lives in a ___ in the city.", a: "flat" },
      qs: [
        { q: "Mimi is a black and white ___.", a: ["cat"] },
        { q: "Mimi loves sleeping on ___.", a: ["the balcony", "balcony"] },
        { q: "Mary and her mum looked under the beds and behind ___.", a: ["the sofa", "sofa"] },
        { q: "Mr Brown is Mary's ___.", a: ["neighbour", "neighbor"] },
        { q: "They walked to ___ and called Mimi.", a: ["the park", "park"] },
        { q: "Mary went to her bedroom to get ___.", a: ["her jacket", "a jacket", "jacket"] },
        { q: "Mimi was sleeping on Mary's ___.", a: ["old sweater", "sweater"] }
      ]
    },
    { // Part 6
      type: "picwrite",
      instr: "Look and read and write.",
      pic: { bg: "beach", s: "👨‍🦳🎣 👧🏖️ 👦🪁 🐕", vi: "Ở bãi biển: ông câu cá, bé gái xây lâu đài cát, bé trai thả diều, có một chú chó" },
      ex: { q: "The man with grey hair is ___.", a: "fishing" },
      comp: [
        { q: "The boy is flying ___.", a: ["a kite", "his kite", "a kite in the sky"] },
        { q: "The dog is next to ___.", a: ["the boy", "a boy", "the boy with the kite"] }
      ],
      ans: [
        { q: "Where are the people?", a: "They're at the beach.", k: ["beach", "sea", "seaside"] },
        { q: "What is the girl making?", a: "She's making a sandcastle.", k: ["sandcastle", "castle"] }
      ],
      free: 2,
      samples: ["The weather is sunny.", "The old man is sitting on a rock.", "There is a dog on the beach.", "The girl is playing in the sand."]
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { W: "Mum", B: "Boy" },
      scene: { bg: "park", items: [
        { pic: "🌳", x: 8, y: 40, s: 2.2 }, { pic: "🌳", x: 92, y: 36, s: 1.9 },
        { shape: "lake", x: 78, y: 72, w: 34, h: 24 },
        { id: "p1", pic: "🧔", p: "📰", x: 58, y: 52, lb: "người đàn ông có râu đọc báo" },
        { id: "p2", pic: "👧", p: "🪢", x: 26, y: 40, lb: "cô bé nhảy dây" },
        { id: "p3", pic: "👦", p: "🚲", x: 40, y: 78, lb: "cậu bé đạp xe" },
        { id: "p4", pic: "👩‍🦱", p: "🐕", x: 16, y: 72, lb: "cô tóc xoăn dắt chó" },
        { id: "p5", pic: "👴", p: "🦆", x: 82, y: 56, lb: "ông cụ cho vịt ăn" },
        { id: "p6", pic: "👧", p: "🍦", x: 64, y: 84, lb: "cô bé ăn kem" },
        { id: "p7", pic: "👦", p: "⚽", x: 40, y: 40, lb: "cậu bé đá bóng" }
      ]},
      names: ["Fred", "Jane", "Jim", "Lucy", "Grandpa Tom", "Vicky", "Peter"],
      ex: "Fred",
      ans: { Fred: "p1", Jane: "p2", Jim: "p3", Lucy: "p4", "Grandpa Tom": "p5", Vicky: "p6" },
      script: [
        ["B", "Mum, look at this picture of the park."],
        ["W", "Oh yes. Who's the man with the beard? He's reading a newspaper."],
        ["B", "That's Fred. He comes to the park every morning."],
        ["W", "And who's the girl who's skipping?"],
        ["B", "Her name's Jane. She's in my class. She can skip really fast."],
        ["W", "There's a boy on a bike. Is that Peter?"],
        ["B", "No, Peter isn't there today. That's Jim. He got that bike for his birthday."],
        ["W", "Who's the woman with curly hair? She's got a dog."],
        ["B", "That's Lucy. Her dog's called Spot."],
        ["W", "And the old man next to the lake?"],
        ["B", "That's Grandpa Tom. He's giving bread to the ducks."],
        ["W", "What about the girl who's eating an ice cream?"],
        ["B", "Oh, that's Vicky. She loves chocolate ice cream."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { W: "Teacher", G: "Girl" },
      title: "The school trip",
      ex: { l: "Going to:", v: "the zoo" },
      f: [
        { l: "Day:", a: ["Thursday"] },
        { l: "Go by:", a: ["bus"] },
        { l: "Number of children:", a: ["24", "twenty-four"] },
        { l: "Teacher's name: Mr", a: ["Hill"] },
        { l: "Bring:", a: ["sandwiches", "sandwich", "a sandwich", "some sandwiches"] }
      ],
      script: [
        ["G", "Excuse me, Miss Green. Can you tell me about the school trip?"],
        ["W", "Of course. We're going to the zoo."],
        ["G", "Great! When are we going? On Wednesday?"],
        ["W", "No, on Thursday. Wednesday is the music show."],
        ["G", "How are we going to get there? By train?"],
        ["W", "No, we're going by bus. It's not far."],
        ["G", "How many children are going?"],
        ["W", "Twenty-four. Two classes."],
        ["G", "Are you coming with us?"],
        ["W", "Yes, and Mr Hill is coming too. That's H-I-L-L."],
        ["G", "Do we need to bring any money?"],
        ["W", "No, but bring some sandwiches for lunch. And a bottle of water."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Mrs Brown is talking about her family's holidays. Where did each person go? Listen and write a letter in each box. There is one example.",
      who: { W: "Mrs Brown", B: "Boy" },
      people: ["Grandma", "Uncle Bill", "Sally", "Dad", "Jack", "Aunt May"],
      ex: "Grandma",
      pics: {
        A: { pic: "⛰️", l: "mountains" }, B: { pic: "🏝️", l: "island" }, C: { pic: "🏙️", l: "city" },
        D: { pic: "🎪", l: "circus" }, E: { pic: "🌾", l: "farm" }, F: { pic: "🏕️", l: "camping in a forest" },
        G: { pic: "💦", l: "waterfall" }, H: { pic: "🏖️", l: "beach" }
      },
      ans: { Grandma: "H", "Uncle Bill": "A", Sally: "E", Dad: "C", Jack: "F", "Aunt May": "B" },
      script: [
        ["B", "Mrs Brown, where did your family go on holiday this year?"],
        ["W", "Well, Grandma went to the beach. She loves swimming in the sea."],
        ["B", "And Uncle Bill? Did he go to the beach too?"],
        ["W", "No, he went to the mountains. He likes climbing."],
        ["B", "What about Sally?"],
        ["W", "She wanted to go to the city, but in the end she went to a farm. She fed the sheep every day."],
        ["B", "Did your husband go to the farm too?"],
        ["W", "No, Dad went to the city. He visited lots of museums."],
        ["B", "And Jack? Did he see a waterfall?"],
        ["W", "He wanted to, but there wasn't time. He went camping in the forest with his friends."],
        ["B", "What about Aunt May?"],
        ["W", "She went to an island. She went there by boat."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one example.",
      qs: [
        { q: "What's the matter with Ben?", who: { W: "Mum", B: "Ben" },
          o: [{ pic: "🤕", l: "headache" }, { pic: "🦷", l: "toothache" }, { pic: "🤧", l: "a cold" }], a: 1,
          script: [
            ["W", "What's the matter, Ben? Have you got a headache?"],
            ["B", "No, Mum. My head's fine. It's my tooth. I've got toothache."],
            ["W", "Oh dear. Let's go to the dentist."]
          ] },
        { q: "Where is Anna's hat?", who: { G: "Anna", M: "Dad" },
          o: [{ pic: "🛋️", l: "on the sofa" }, { pic: "🚪", l: "behind the door" }, { pic: "🧺", l: "in the basket" }], a: 2,
          script: [
            ["G", "Dad, have you seen my hat? It isn't on the sofa."],
            ["M", "Is it behind the door?"],
            ["G", "No... Oh, here it is! It's in the basket."]
          ] },
        { q: "What time does the film start?", who: { B: "Boy", W: "Woman" },
          o: [{ pic: "🕐", l: "1 o'clock" }, { pic: "🕝", l: "half past two" }, { pic: "🕓", l: "4 o'clock" }], a: 1,
          script: [
            ["B", "Does the film start at one o'clock?"],
            ["W", "No, that's the cartoon. The film starts at half past two and finishes at four."]
          ] },
        { q: "Which animal did Lily like best?", who: { M: "Dad", G: "Lily" },
          o: [{ pic: "🐼", l: "panda" }, { pic: "🦁", l: "lion" }, { pic: "🦘", l: "kangaroo" }], a: 2,
          script: [
            ["M", "Did you like the pandas at the zoo, Lily?"],
            ["G", "They were nice, but they were sleeping. And the lions were boring. I liked the kangaroos best. They jumped so high!"]
          ] },
        { q: "What is Tom going to drink?", who: { W: "Woman", B: "Tom" },
          o: [{ pic: "🥤", l: "milkshake" }, { pic: "🧃", l: "juice" }, { pic: "💧", l: "water" }], a: 0,
          script: [
            ["W", "Would you like some juice, Tom?"],
            ["B", "No, thank you. Can I have a milkshake, please?"],
            ["W", "Of course. And some water too?"],
            ["B", "No, just the milkshake."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { W: "Woman", B: "Boy" },
      scene: { bg: "garden", items: [
        { pic: "☀️", x: 90, y: 10, s: 1.4 },
        { pic: "🏠", x: 18, y: 34, s: 2.6 },
        { id: "bird1", pic: "🐦", x: 18, y: 12, lb: "the bird on the roof" },
        { pic: "🌳", x: 70, y: 36, s: 2.8 },
        { id: "bird2", pic: "🐦", x: 74, y: 28, s: .8, lb: "the bird in the tree" },
        { id: "car", pic: "🚗", x: 44, y: 70, s: 1.5, lb: "the car" },
        { id: "ball", pic: "⚽", x: 84, y: 84, s: .8, lb: "the ball" },
        { id: "flower", pic: "🌷", x: 30, y: 86, s: 1, lb: "the flower" },
        { id: "box", pic: "📦", x: 62, y: 84, s: 1, lb: "the box" },
        { id: "cat", pic: "🐈", x: 56, y: 62, s: .9, lb: "the cat on the car" }
      ]},
      ex: { id: "bird1", c: "blue" },
      tasks: [
        { id: "bird2", c: "yellow", d: "the bird in the tree" },
        { id: "cat", c: "grey", d: "the cat on the car" },
        { id: "box", w: "TOYS", d: "the box" },
        { id: "flower", c: "pink", d: "the flower" },
        { id: "ball", c: "green", d: "the ball" }
      ],
      script: [
        ["W", "Look at this garden. Would you like to colour it?"],
        ["B", "Yes, please."],
        ["W", "Can you see the bird on the roof? Colour it blue."],
        ["B", "OK. Blue."],
        ["W", "There's another bird. It's in the tree. Colour that one yellow."],
        ["B", "Yellow. OK, I've done it."],
        ["W", "Now find the cat. It's sitting on the car."],
        ["B", "Shall I colour it black?"],
        ["W", "No, make it grey, please."],
        ["B", "Grey. OK."],
        ["W", "Now I'd like you to write a word. Can you see the box?"],
        ["B", "Yes, it's next to the ball."],
        ["W", "Write 'toys' on it. T-O-Y-S."],
        ["B", "OK. Toys."],
        ["W", "Now colour the flower. Make it pink."],
        ["B", "Pink. That's my favourite colour!"],
        ["W", "And the last thing. Colour the ball green."],
        ["B", "Green. I've finished!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "kitchen", items: [
        { shape: "win", x: 22, y: 26, w: 22, h: 28 }, { pic: "☀️", x: 22, y: 26, s: 1.3 },
        { pic: "👩‍🍳", x: 46, y: 50, s: 1.8 },
        { shape: "table", x: 64, y: 80, w: 34, h: 8 }, { pic: "🍰", x: 56, y: 71, s: 1 }, { pic: "🥛🥛", x: 74, y: 71, s: .8 },
        { pic: "🐈", x: 88, y: 86, s: 1 }
      ]},
      scB: { bg: "kitchen", items: [
        { shape: "win", x: 22, y: 26, w: 22, h: 28 }, { pic: "🌧️", x: 22, y: 26, s: 1.3 },
        { pic: "👨‍🍳", x: 46, y: 50, s: 1.8 },
        { shape: "table", x: 64, y: 80, w: 34, h: 8 }, { pic: "🍕", x: 56, y: 71, s: 1 }, { pic: "🥛🥛🥛", x: 74, y: 71, s: .8 },
        { pic: "🐕", x: 88, y: 86, s: 1 }
      ]},
      lines: [
        { e: "In my picture, a woman is cooking.", m: "In my picture, a man is cooking." },
        { e: "In my picture, it's sunny.", m: "In my picture, it's raining." },
        { e: "In my picture, there's a cake on the table.", m: "In my picture, there's a pizza on the table." },
        { e: "In my picture, there are two glasses of milk.", m: "In my picture, there are three glasses of milk." },
        { e: "In my picture, there's a cat on the floor.", m: "In my picture, there's a dog on the floor." }
      ]
    },
    { // Part 2
      type: "story",
      instr: "These pictures tell a story. It's called 'Sam's sandwich'. Look at the pictures first. Then tell the story.",
      t: "Sam's sandwich",
      panels: [
        { s: "👦🥪🌳", bg: "park", m: "Sam is in the park. He's got a big sandwich for lunch." },
        { s: "🥪🐕💨", bg: "park", m: "Sam puts his sandwich on the grass. A dog takes it and runs away!" },
        { s: "👦😢", bg: "park", m: "Sam is very sad and hungry. He hasn't got any lunch now." },
        { s: "👧🍎👦😄", bg: "park", m: "In the end, his friend Kim gives him an apple. Sam is happy again." }
      ]
    },
    { // Part 3
      type: "oddone",
      instr: "Odd one out. Look at the pictures. Which one is different? Why?",
      sets: [
        { o: [{ pic: "🍎", l: "apple" }, { pic: "🍌", l: "banana" }, { pic: "🎩", l: "hat" }, { pic: "🍊", l: "orange" }], a: 2, m: "The hat is different. The others are fruit. You can eat them." },
        { o: [{ pic: "🐋", l: "whale" }, { pic: "🐬", l: "dolphin" }, { pic: "🦁", l: "lion" }, { pic: "🦈", l: "shark" }], a: 2, m: "The lion is different. The others live in the sea." },
        { o: [{ pic: "🚗", l: "car" }, { pic: "🚌", l: "bus" }, { pic: "🚲", l: "bike" }, { pic: "🛏️", l: "bed" }], a: 3, m: "The bed is different. You can travel in the others." },
        { o: [{ pic: "🧤", l: "gloves" }, { pic: "🧣", l: "scarf" }, { pic: "🩳", l: "shorts" }, { pic: "🧥", l: "coat" }], a: 2, m: "The shorts are different. You wear the others when it's cold." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your school.",
      qs: [
        { q: "How do you go to school?", m: "I go to school by bike with my brother.", tip: "Trả lời đủ câu: by bike / by bus / on foot." },
        { q: "What's your favourite subject?", m: "My favourite subject is English, because I like stories.", tip: "Thêm lý do với because." },
        { q: "What do you do at break time?", m: "I play football with my friends.", tip: "Nói em làm gì và với ai." },
        { q: "What did you have for lunch yesterday?", m: "I had rice and chicken.", tip: "Câu hỏi quá khứ → had, ate." }
      ]
    }
  ]
});
