// Đề luyện Flyers 3 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Flyers.
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.tests.push({
  id: "t3",
  name: "Đề 3",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines.",
      bank: [
        { w: "a desert", pic: "🏜️" }, { w: "a post office", pic: "🏤" }, { w: "a mechanic", pic: "🧑‍🔧" },
        { w: "a helicopter", pic: "🚁" }, { w: "a suitcase", pic: "🧳" }, { w: "a factory", pic: "🏭" },
        { w: "a waiter", pic: "🤵" }, { w: "a ticket", pic: "🎫" }, { w: "a beetle", pic: "🪲" },
        { w: "a rainbow", pic: "🌈" }, { w: "a crown", pic: "👑" }, { w: "a bank", pic: "🏦" },
        { w: "a farmer", pic: "🧑‍🌾" }, { w: "an eagle", pic: "🦅" }, { w: "a necklace", pic: "📿" }
      ],
      example: { q: "This is a hot, dry place with lots of sand.", a: "a desert" },
      qs: [
        { q: "You can buy stamps and send letters and parcels here.", a: "a post office" },
        { q: "This person repairs cars and motorbikes.", a: "a mechanic" },
        { q: "This can fly without wings and it can land on the top of a building.", a: "a helicopter" },
        { q: "You put your clothes in this when you go on holiday.", a: "a suitcase" },
        { q: "This is a big building where people make things like cars or toys.", a: "a factory" },
        { q: "This person brings food and drinks to your table in a restaurant.", a: "a waiter" },
        { q: "You need one of these to travel on a train or a bus.", a: "a ticket" },
        { q: "This insect has a hard back and six legs.", a: "a beetle" },
        { q: "You can sometimes see this in the sky after rain. It has lots of colours.", a: "a rainbow" },
        { q: "Kings and queens wear this on their heads.", a: "a crown" }
      ]
    },
    { // Part 2
      type: "dialogue",
      instr: "Harry is talking to his grandma about his new school. What does Harry say? Choose the best answer.",
      a: "Grandma", b: "Harry",
      options: {
        A: "Mr Green. He's very funny.",
        B: "It was really good, thanks.",
        C: "Yes, I sat next to a boy called Max.",
        D: "About fifteen minutes.",
        E: "Science, because we did an experiment.",
        F: "No, it's bigger than my old one.",
        G: "I'd like that. Can we have pizza?",
        H: "I'm going to the cinema."
      },
      example: { q: "Hello Harry! How was your first day at your new school?", a: "B" },
      qs: [
        { q: "Who's your teacher?", a: "A" },
        { q: "Did you make any new friends?", a: "C" },
        { q: "What was your favourite lesson?", a: "E" },
        { q: "Is the school small?", a: "F" },
        { q: "How long does it take you to walk there?", a: "D" },
        { q: "Shall I come and cook dinner for you on Friday?", a: "G" }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "uncle", pic: "👨" }, { w: "island", pic: "🏝️" }, { w: "desert", pic: "🏜️" },
        { w: "shells", pic: "🐚" }, { w: "trees", pic: "🌳" }, { w: "picnic", pic: "🧺" },
        { w: "bath", pic: "🛁" }, { w: "dolphin", pic: "🐬" }, { w: "camel", pic: "🐫" },
        { w: "tired", pic: "😴" }, { w: "angry", pic: "😠" }
      ],
      text: "Last Sunday, Tom and his {0} took a small boat to an {1} near their town. The sea was calm and they could see lots of fish swimming under the boat.\n\nWhen they arrived, they walked along the beach and looked for {2}. Tom found a big white one and put it in his pocket. Then they sat under a tree and had a {3}. Suddenly, Tom saw something grey in the water. 'Look! It's a {4}!' he shouted. It jumped out of the water three times.\n\nOn the way home, Tom felt very {5}, so he slept in the boat. 'That was a wonderful day,' said his uncle.",
      ex: "uncle",
      ans: ["island", "shells", "picnic", "dolphin", "tired"],
      titles: ["Tom's day on the island", "A trip to the zoo", "Tom's uncle buys a boat"],
      title: 0
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Bees",
      text: "Bees {0} insects that live in many parts of the world. There are thousands of different kinds of bees, but the honey bee is the most famous. Honey bees live in big groups {1} colonies. One colony can have more {2} fifty thousand bees!\n\nEvery colony has one queen. She is {3} than the other bees and she lays all the eggs. Most of the other bees are workers. They fly from flower to flower {4} collect food.\n\nBees talk to {5} other by dancing. When a bee finds some good flowers, it does a special dance to show the other bees {6} the flowers are. Bees make honey in their home, {7} is called a hive. People {8} eaten honey for thousands of years.\n\nBees are very important because they help plants {9} fruit and seeds. So next time you see a bee, {10} be afraid!",
      gaps: [
        { o: ["are", "is", "be"], a: 0 },
        { o: ["call", "called", "calling"], a: 1 },
        { o: ["than", "that", "then"], a: 0 },
        { o: ["big", "bigger", "biggest"], a: 1 },
        { o: ["but", "or", "and"], a: 2 },
        { o: ["each", "every", "all"], a: 0 },
        { o: ["what", "where", "who"], a: 1 },
        { o: ["who", "where", "which"], a: 2 },
        { o: ["have", "has", "having"], a: 0 },
        { o: ["making", "to make", "made"], a: 1 },
        { o: ["doesn't", "didn't", "don't"], a: 2 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.",
      title: "The cake sale",
      pic: "🧁",
      story: "Every year, Oak Hill School has a fair in June. This year, Class 5 decided to sell cakes to get money for new books for the school library. Their teacher, Miss Rose, said, 'Everyone can make something at home and bring it to school on Friday.'\n\nLucy and her best friend, Ella, made chocolate biscuits together in Lucy's kitchen. Lucy's dad helped them, but he ate three biscuits before they finished! Ben made a lemon cake with his grandmother. It was yellow and it smelled delicious.\n\nOn Friday morning, it was raining, so the class put their table inside the school hall. Lots of parents came. By eleven o'clock, they had sold everything except one small banana cake. In the end, Miss Rose bought it for the teachers. The class got enough money to buy forty new books.",
      ex: { q: "Oak Hill School has a fair every year in ___.", a: "June" },
      qs: [
        { q: "Class 5 wanted to get money for ___ for the library.", a: ["new books", "books", "forty new books"] },
        { q: "Lucy and Ella made chocolate biscuits in ___.", a: ["Lucy's kitchen"] },
        { q: "Lucy's dad ate ___ before they finished.", a: ["three biscuits", "3 biscuits", "three"] },
        { q: "Ben made a lemon cake with ___.", a: ["his grandmother", "his grandma"] },
        { q: "Because it was raining, the class put their table in ___.", a: ["the school hall", "the hall"] },
        { q: "At eleven o'clock, there was only one small ___ left.", a: ["banana cake"] },
        { q: "Miss Rose bought the last cake for ___.", a: ["the teachers"] }
      ]
    },
    { // Part 6
      type: "onegap",
      instr: "Read the email and write the missing words. Write one word on each line.",
      title: "An email from Sam",
      text: "Hi Jack,\n\nHow {0} you? I'm writing {1} tell you about my holiday. We're staying in a hotel next {2} the sea.\n\nYesterday I went sailing {3} the first time. It was difficult but really fun! My sister was afraid, {4} she stayed on the beach with Mum. Tomorrow we're going to visit a castle. Have you ever {5} a castle?\n\nSee you soon,\nSam",
      ex: "are",
      ans: [["to"], ["to"], ["for"], ["so"], ["seen", "visited"]]
    },
    { // Part 7
      type: "write",
      instr: "Look at the three pictures. Write about this story. Write 20 or more words.",
      pics: [
        { s: "👧🚲🌳", bg: "park", vi: "Lily đạp xe trong công viên" },
        { s: "🚲💥🪨", bg: "park", vi: "Xe đâm vào hòn đá, Lily bị ngã" },
        { s: "👩🩹🍦", bg: "park", vi: "Mẹ dán băng và mua kem cho Lily" }
      ],
      sample: "On Saturday, Lily was riding her new bike in the park. She went too fast, hit a big stone and fell off. Her knee hurt. Her mum put a plaster on it and bought her an ice cream. Then Lily felt better."
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { M: "Man", G: "Girl" },
      scene: { bg: "garden", items: [
        { pic: "🌳", x: 8, y: 40, s: 2.4 }, { pic: "🎉", x: 50, y: 12, s: 1.2 },
        { shape: "table", x: 50, y: 64, w: 26, h: 6 },
        { id: "p1", pic: "👩", p: "🎂", x: 50, y: 48, lb: "người phụ nữ bưng bánh kem" },
        { id: "p2", pic: "👦", p: "🎈", x: 22, y: 30, lb: "cậu bé cầm bóng bay" },
        { id: "p3", pic: "👧", p: "🎁", x: 78, y: 40, lb: "cô bé mở quà" },
        { id: "p4", pic: "👨", p: "🎸", x: 88, y: 72, lb: "người đàn ông chơi đàn" },
        { id: "p5", pic: "👧", p: "🐈", x: 18, y: 76, lb: "cô bé ôm con mèo" },
        { id: "p6", pic: "👦", p: "🥤", x: 40, y: 86, lb: "cậu bé uống nước ép" },
        { id: "p7", pic: "👧", p: "🧁", x: 64, y: 84, lb: "cô bé ăn bánh nướng nhỏ" }
      ]},
      names: ["Jane", "Fred", "Vicky", "Paul", "Alice", "Harry", "Mary"],
      ex: "Jane",
      ans: { Jane: "p1", Fred: "p2", Vicky: "p3", Paul: "p4", Alice: "p5", Harry: "p6" },
      script: [
        ["M", "What a great party! Is it your birthday?"],
        ["G", "No, it's my sister's birthday."],
        ["M", "Who's the woman with the cake?"],
        ["G", "That's my aunt, Jane. She made the cake herself."],
        ["M", "And the girl who's opening a present?"],
        ["G", "That's Vicky, my sister. She's eleven today."],
        ["M", "Who's the boy with the balloons?"],
        ["G", "That's Fred. He brought ten balloons, but one flew away!"],
        ["M", "There's a man who's playing the guitar. Is that your dad?"],
        ["G", "No, my dad's taking photos. That's Paul. He's my music teacher."],
        ["M", "And the girl with the cat?"],
        ["G", "That's Alice. She lives next door. It's her cat."],
        ["M", "What about the boy who's drinking juice? Is that Harry?"],
        ["G", "Yes, that's Harry. He's my cousin."],
        ["M", "Is Mary here?"],
        ["G", "No. Mary's on holiday."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { B: "Boy", W: "Woman" },
      title: "Blue Lake Sports Centre — Swimming lessons",
      ex: { l: "Day:", v: "Saturday" },
      f: [
        { l: "Lessons start at:", post: "o'clock", a: ["10", "ten"] },
        { l: "Teacher: Mr", a: ["Fisher"] },
        { l: "Each lesson:", post: "minutes", a: ["45", "forty-five"] },
        { l: "After the lesson, have a drink in the:", a: ["café", "cafe"] },
        { l: "Bring a:", a: ["towel"] }
      ],
      script: [
        ["B", "Hello. I'd like to have swimming lessons."],
        ["W", "Great. Our lessons for children are on Saturday."],
        ["B", "Saturday. Good. What time?"],
        ["W", "They start at ten o'clock. Not nine o'clock. That's the lesson for babies!"],
        ["B", "Ten o'clock. Who's the teacher?"],
        ["W", "Mr Fisher. That's F-I-S-H-E-R. He's very good."],
        ["B", "How long is each lesson?"],
        ["W", "Forty-five minutes. Then you can have a drink in our café."],
        ["B", "Cool. Do I need to bring anything?"],
        ["W", "Yes, bring a towel. We've got swimming hats here for you."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Daniel is telling his mum about the jobs his friends want to do. What does each friend want to be? Listen and write a letter in each box. There is one example.",
      who: { W: "Mum", B: "Daniel" },
      people: ["Michael", "Emma", "David", "Sophia", "George", "Lily"],
      ex: "Michael",
      pics: {
        A: { pic: "🧑‍🚀", l: "astronaut" }, B: { pic: "🧑‍⚕️", l: "doctor" }, C: { pic: "🧑‍🍳", l: "cook" },
        D: { pic: "🧑‍✈️", l: "pilot" }, E: { pic: "🧑‍🎨", l: "artist" }, F: { pic: "🧑‍🔬", l: "scientist" },
        G: { pic: "🧑‍🌾", l: "farmer" }, H: { pic: "🧑‍🚒", l: "firefighter" }
      },
      ans: { Michael: "D", Emma: "F", David: "H", Sophia: "C", George: "G", Lily: "A" },
      script: [
        ["W", "Daniel, your class talked about jobs today, didn't they?"],
        ["B", "Yes, Mum. Michael wants to be a pilot, because he loves planes."],
        ["W", "What about Emma? Her mother's a doctor, isn't she?"],
        ["B", "Yes, but Emma doesn't want to be a doctor. She wants to be a scientist and work in a lab."],
        ["W", "And David?"],
        ["B", "He wanted to be an astronaut when he was little. But now he wants to be a firefighter, like his uncle."],
        ["W", "What does Sophia want to be?"],
        ["B", "She loves making food. She wants to be a cook in a big hotel."],
        ["W", "And George? He's very good at painting, isn't he?"],
        ["B", "Yes, but he wants to be a farmer. He loves animals and tractors."],
        ["W", "What about Lily?"],
        ["B", "Lily wants to go into space! She's going to be an astronaut."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one question for each conversation.",
      qs: [
        { q: "What did Katy lose at the park?", who: { W: "Mum", G: "Katy" },
          o: [{ pic: "👛", l: "purse" }, { pic: "🧤", l: "gloves" }, { pic: "🔑", l: "keys" }], a: 2,
          script: [
            ["W", "Katy, did you lose your purse at the park?"],
            ["G", "No, Mum. I've got my purse, and I'm wearing my gloves. But I can't find the keys to the house!"]
          ] },
        { q: "What time does the film start?", who: { B: "Boy", M: "Dad" },
          o: [{ pic: "🕕", l: "six o'clock" }, { pic: "🕡", l: "half past six" }, { pic: "🕗", l: "eight o'clock" }], a: 1,
          script: [
            ["B", "Dad, does the film start at six o'clock?"],
            ["M", "No, it starts at half past six. We need to leave home at six. It finishes at eight o'clock."]
          ] },
        { q: "What did Paul draw?", who: { G: "Girl", B: "Paul" },
          o: [{ pic: "🦉", l: "an owl" }, { pic: "🦇", l: "a bat" }, { pic: "🦅", l: "an eagle" }], a: 2,
          script: [
            ["G", "Is that a picture of an owl, Paul?"],
            ["B", "No, it's an eagle. I saw one at the zoo. I wanted to draw a bat, but they're very difficult to draw."]
          ] },
        { q: "Where is Grandpa now?", who: { B: "Boy", M: "Dad" },
          o: [{ pic: "🏦", l: "bank" }, { pic: "🏤", l: "post office" }, { pic: "📚", l: "library" }], a: 2,
          script: [
            ["B", "Dad, where's Grandpa?"],
            ["M", "He went to the bank this morning, and then he went to the post office to send a parcel. Now he's at the library. He's reading the newspapers there."]
          ] },
        { q: "What's the weather like today on Sophie's holiday?", who: { M: "Dad", G: "Sophie" },
          o: [{ pic: "🌫️", l: "foggy" }, { pic: "🌬️", l: "windy" }, { pic: "🌧️", l: "rainy" }], a: 1,
          script: [
            ["M", "Hello, Sophie! How's your holiday? What's the weather like?"],
            ["G", "On Monday it was foggy and we couldn't see the mountains. Today it isn't raining, but it's very windy!"]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { M: "Man", B: "Boy" },
      scene: { bg: "park", items: [
        { pic: "🌳", x: 20, y: 46, s: 3 },
        { id: "balloon", pic: "🎈", x: 48, y: 16, s: 1.1, lb: "the balloon" },
        { id: "bird", pic: "🐦", x: 74, y: 14, s: .9, lb: "the bird" },
        { id: "dog1", pic: "🐕", x: 22, y: 82, s: 1, lb: "the dog under the tree" },
        { id: "dog2", pic: "🐕", x: 56, y: 84, s: 1, lb: "the running dog" },
        { id: "bench", pic: "🪑", x: 66, y: 66, s: 1.3, lb: "the bench" },
        { id: "sign", pic: "🪧", x: 42, y: 58, s: 1.3, lb: "the sign" },
        { pic: "👦", x: 87, y: 68, s: 1.3 },
        { id: "cap", pic: "🧢", x: 87, y: 52, s: .8, lb: "the boy's cap" },
        { id: "skate", pic: "🛹", x: 87, y: 88, s: .9, lb: "the skateboard" }
      ]},
      ex: { id: "balloon", c: "purple" },
      tasks: [
        { id: "dog1", c: "grey", d: "the dog under the tree" },
        { id: "sign", w: "PARK", d: "the sign" },
        { id: "cap", c: "green", d: "the boy's cap" },
        { id: "bench", c: "orange", d: "the bench" },
        { id: "skate", w: "MAX", d: "the skateboard" }
      ],
      script: [
        ["M", "Look at this picture of the park."],
        ["B", "Oh, I like it! There's a balloon in the sky."],
        ["M", "Yes. Colour the balloon purple."],
        ["B", "Purple. OK."],
        ["M", "Now, can you see the dogs?"],
        ["B", "Yes. One's running and one's sleeping under the tree."],
        ["M", "Colour the dog that's sleeping. Make it grey."],
        ["B", "Grey? OK."],
        ["M", "Now there's a sign. I'd like you to write a word on it."],
        ["B", "What word?"],
        ["M", "Write park. P-A-R-K."],
        ["B", "OK."],
        ["M", "Can you see the boy? Colour his cap."],
        ["B", "Can I colour it red?"],
        ["M", "No, colour it green, please."],
        ["B", "Green. Done."],
        ["M", "Now find the bench."],
        ["B", "The bench next to the running dog?"],
        ["M", "That's right. Colour it orange."],
        ["B", "OK. I've done that."],
        ["M", "And last, write the boy's name on his skateboard. His name's Max. M-A-X."],
        ["B", "Great. That was fun!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "kitchen", items: [
        { shape: "win", x: 18, y: 28, w: 22, h: 28 }, { pic: "🐦", x: 18, y: 28, s: 1.1 },
        { pic: "🕐", x: 50, y: 14, s: 1.1 },
        { pic: "👩‍🍳", x: 84, y: 48, s: 2 },
        { shape: "table", x: 46, y: 70, w: 34, h: 6 },
        { pic: "🍉", x: 38, y: 61, s: 1 }, { pic: "☕☕", x: 56, y: 62, s: .7 },
        { pic: "🐈", x: 46, y: 86, s: 1 }
      ]},
      scB: { bg: "kitchen", items: [
        { shape: "win", x: 18, y: 28, w: 22, h: 28 }, { pic: "🦋", x: 18, y: 28, s: 1.1 },
        { pic: "🕓", x: 50, y: 14, s: 1.1 },
        { pic: "👨‍🍳", x: 84, y: 48, s: 2 },
        { shape: "table", x: 46, y: 70, w: 34, h: 6 },
        { pic: "🍍", x: 38, y: 61, s: 1 }, { pic: "☕☕☕", x: 56, y: 62, s: .7 },
        { pic: "🐕", x: 46, y: 86, s: 1 }
      ]},
      lines: [
        { e: "In my picture, a woman is cooking.", m: "In my picture, a man is cooking." },
        { e: "In my picture, it's one o'clock.", m: "In my picture, it's four o'clock." },
        { e: "In my picture, there's a watermelon on the table.", m: "In my picture, there's a pineapple." },
        { e: "In my picture, there are two cups on the table.", m: "In my picture, there are three cups." },
        { e: "In my picture, there's a bird at the window.", m: "In my picture, there's a butterfly." },
        { e: "In my picture, there's a cat under the table.", m: "In my picture, there's a dog under the table." }
      ]
    },
    { // Part 2
      type: "info",
      instr: "Information exchange. Ask the examiner questions, then answer the examiner's questions.",
      A: { t: "Sarah's holiday", prompts: [
        { p: "Where / go?", q: "Where did Sarah go on holiday?", r: "She went to the mountains." },
        { p: "Who / with?", q: "Who did she go with?", r: "She went with her grandparents." },
        { p: "How / travel?", q: "How did they travel?", r: "They went by train." },
        { p: "Where / stay?", q: "Where did they stay?", r: "They stayed in a small hotel." },
        { p: "What / do?", q: "What did they do there?", r: "They went climbing and saw a waterfall." }
      ]},
      B: { t: "David's holiday", card: [["Where", "the beach"], ["With", "his parents"], ["Travel", "by car"], ["Stayed", "in a tent"], ["Did", "swimming and sailing"]],
        qs: [
          { q: "Where did David go on holiday?", m: "He went to the beach." },
          { q: "Who did he go with?", m: "He went with his parents." },
          { q: "How did they travel?", m: "They went by car." },
          { q: "Where did they stay?", m: "They stayed in a tent." },
          { q: "What did they do there?", m: "They went swimming and sailing." }
        ]}
    },
    { // Part 3
      type: "story",
      instr: "These pictures tell a story. It's called 'Where's Snowy?'. Look at the pictures first. Then tell the story.",
      t: "Where's Snowy?",
      panels: [
        { s: "👧🐈🛏️", bg: "room", m: "Jane has a white cat called Snowy. Every morning, Snowy sleeps on Jane's bed." },
        { s: "🚪🐈🌳", bg: "garden", m: "One day, Jane's mum leaves the door open and Snowy runs outside." },
        { s: "👧😟🔎", bg: "garden", m: "Jane can't find Snowy. She's very worried. She looks in the garden and in the street." },
        { s: "🧑‍🚒🪜🌳", bg: "garden", m: "Then she hears a noise. Snowy is at the top of a tall tree! A firefighter climbs a ladder and gets her down." },
        { s: "👧🐈😊", bg: "room", m: "Jane is very happy. She says thank you to the firefighter and gives Snowy a big hug." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about food.",
      qs: [
        { q: "What's your favourite food?", m: "My favourite food is fried rice, because it's delicious.", tip: "Nói món ăn + 'because…'." },
        { q: "What do you usually have for breakfast?", m: "I usually have noodle soup and a glass of milk.", tip: "Dùng 'usually' và 'have' cho bữa ăn." },
        { q: "Who cooks in your family?", m: "My mum cooks most days, but my dad cooks at the weekend.", tip: "Nói ai nấu và khi nào." },
        { q: "Can you cook?", m: "Yes, I can make pancakes. My grandmother taught me.", tip: "Trả lời Yes/No rồi thêm một chi tiết." },
        { q: "What did you eat for dinner yesterday?", m: "I ate chicken and vegetables with rice.", tip: "Dùng thì quá khứ: ate, had, drank." }
      ]
    }
  ]
});
