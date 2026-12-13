// Đề luyện Flyers 4 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Flyers.
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.tests.push({
  id: "t4",
  name: "Đề 4",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines.",
      bank: [
        { w: "an octopus", pic: "🐙" }, { w: "a kangaroo", pic: "🦘" }, { w: "a farmer", pic: "🧑‍🌾" },
        { w: "a scarf", pic: "🧣" }, { w: "an airport", pic: "🛫" }, { w: "scissors", pic: "✂️" },
        { w: "an artist", pic: "🧑‍🎨" }, { w: "a mountain", pic: "⛰️" }, { w: "a rocket", pic: "🚀" },
        { w: "a plaster", pic: "🩹" }, { w: "snow", pic: "❄️" }, { w: "a nurse", pic: "🧑‍⚕️" },
        { w: "gloves", pic: "🧤" }, { w: "a station", pic: "🚉" }, { w: "a ruler", pic: "📏" }
      ],
      example: { q: "This animal has eight arms and lives in the sea.", a: "an octopus" },
      qs: [
        { q: "This animal jumps on its strong back legs and carries its baby in a pocket.", a: "a kangaroo" },
        { q: "This person grows vegetables and looks after animals.", a: "a farmer" },
        { q: "You wear this around your neck when it is cold.", a: "a scarf" },
        { q: "This is a place where planes take off and land.", a: "an airport" },
        { q: "You use these to cut paper.", a: "scissors" },
        { q: "This person paints pictures.", a: "an artist" },
        { q: "This is much higher than a hill. Some people like to climb it.", a: "a mountain" },
        { q: "This can take astronauts into space.", a: "a rocket" },
        { q: "You put this on a small cut to keep it clean.", a: "a plaster" },
        { q: "This is white and cold, and it falls from the sky in winter.", a: "snow" }
      ]
    },
    { // Part 2
      type: "dialogue",
      instr: "Anna is talking to her friend Jim about his weekend. What does Jim say? Choose the best answer.",
      a: "Anna", b: "Jim",
      options: {
        A: "By the river, near a big forest.",
        B: "No, it was really cold at night!",
        C: "I went camping with my family.",
        D: "We cooked sausages on a fire.",
        E: "Two nights. We came back on Sunday.",
        F: "Yes, please! I'd love to see them.",
        G: "My dad did. It took an hour.",
        H: "I don't like swimming."
      },
      example: { q: "Hi Jim! What did you do at the weekend?", a: "C" },
      qs: [
        { q: "Where did you stay?", a: "A" },
        { q: "How long were you there?", a: "E" },
        { q: "Was it warm in the tent?", a: "B" },
        { q: "What did you have for dinner?", a: "D" },
        { q: "Who put up the tent?", a: "G" },
        { q: "I took some photos of the forest last year. Do you want to see them?", a: "F" }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "exciting", pic: "🤩" }, { w: "museum", pic: "🏛️" }, { w: "airport", pic: "🛫" },
        { w: "dinosaur", pic: "🦕" }, { w: "rabbit", pic: "🐇" }, { w: "planets", pic: "🪐" },
        { w: "flowers", pic: "🌸" }, { w: "sandwiches", pic: "🥪" }, { w: "shoes", pic: "👟" },
        { w: "notebook", pic: "📒" }, { w: "umbrella", pic: "☂️" }
      ],
      text: "Last Tuesday was a very {0} day for Peter. His class went to the {1} in the city. First, they saw the bones of a huge {2}. It was taller than a house!\n\nThen they went into a dark room with stars on the ceiling and learned about the {3}. Peter's favourite was Saturn because it has beautiful rings.\n\nAt lunchtime, Peter opened his bag, but his {4} weren't there. He left them at home! His friend Ella was very kind and gave him half of her lunch. On the bus back to school, Peter wrote about the trip in his {5}. 'I want to be an astronaut,' he wrote.",
      ex: "exciting",
      ans: ["museum", "dinosaur", "planets", "sandwiches", "notebook"],
      titles: ["Peter's lunch at home", "A great day at the museum", "Ella's new bag"],
      title: 1
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Volcanoes",
      text: "A volcano is a mountain {0} a hole at the top. Deep under the ground it is very hot, {1} some rocks become liquid. When a volcano erupts, this hot liquid rock {2} out of the hole. It is called lava. Lava is much {3} than boiling water, and it burns everything in its way.\n\nThere are more than one thousand active volcanoes in the world. Some of {4} are under the sea. Many volcanoes are around the Pacific Ocean, in a place {5} people call the Ring of Fire.\n\nVolcanoes can be dangerous, but they are also useful. The ground near a volcano is very good {6} growing fruit and vegetables. In some countries, people {7} the heat from under the ground to make electricity.\n\nScientists study volcanoes to find out when they {8} erupt. If they think a volcano is going to erupt, people {9} leave their homes. Would you like to see a volcano? Remember to {10} far away!",
      gaps: [
        { o: ["with", "of", "for"], a: 0 },
        { o: ["but", "so", "or"], a: 1 },
        { o: ["come", "coming", "comes"], a: 2 },
        { o: ["hotter", "hot", "hottest"], a: 0 },
        { o: ["they", "them", "their"], a: 1 },
        { o: ["who", "what", "which"], a: 2 },
        { o: ["for", "to", "at"], a: 0 },
        { o: ["uses", "use", "using"], a: 1 },
        { o: ["might", "mustn't", "shouldn't"], a: 0 },
        { o: ["has to", "have to", "having to"], a: 1 },
        { o: ["staying", "stayed", "stay"], a: 2 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.",
      title: "The biggest pumpkin",
      pic: "🎃",
      story: "Sam's grandpa lives in a village near a big lake. He has a garden with lots of vegetables and an old apple tree. Every summer holiday, Sam stays with him for two weeks.\n\nThis year, Grandpa said, 'I'd like to win the prize for the biggest pumpkin at the village show. Can you help me?' Sam was excited. Every morning, he gave the pumpkin water, and every evening he checked it for insects. The pumpkin grew bigger and bigger. By August, it was too heavy for Sam to carry!\n\nOn the day of the show, Grandpa and Sam put the pumpkin in Grandpa's car and drove to the village hall. There were twelve pumpkins in the competition. A woman with a red hat measured them all. 'And the winner is… Grandpa Joe!' she said. Grandpa won a silver cup. That evening, they made pumpkin soup for all their neighbours.",
      ex: { q: "Sam's grandpa lives in a village near ___.", a: "a big lake" },
      qs: [
        { q: "In Grandpa's garden, there are lots of vegetables and ___.", a: ["an old apple tree", "an apple tree", "a tree"] },
        { q: "Every summer, Sam stays with Grandpa for ___.", a: ["two weeks", "2 weeks"] },
        { q: "Grandpa wanted to win the prize for the ___ at the village show.", a: ["biggest pumpkin"] },
        { q: "Every evening, Sam checked the pumpkin for ___.", a: ["insects"] },
        { q: "Grandpa and Sam took the pumpkin to the show in ___.", a: ["Grandpa's car", "his car", "the car", "a car"] },
        { q: "The woman who measured the pumpkins was wearing ___.", a: ["a red hat"] },
        { q: "At the show, Grandpa won ___.", a: ["a silver cup", "a cup", "the prize"] }
      ]
    },
    { // Part 6
      type: "onegap",
      instr: "Read the diary and write the missing words. Write one word on each line.",
      title: "My first karate lesson",
      text: "Monday\n\nThis morning I woke up early {0} it was my first karate lesson. My mum took me {1} the sports centre by car. The teacher's name is Mr Kim. He is very strong, but he is also very kind.\n\nThere were twelve children in my class, and I was the youngest {2} all! First, we learned how to stand and how to say hello in karate. Then we {3} some kicks. It was harder {4} I thought, but I loved it. I'm going to practise every day {5} I can get my yellow belt.",
      ex: "because",
      ans: [["to"], ["of"], ["did", "practised", "practiced", "learned", "learnt", "tried"], ["than"], ["so", "until"]]
    },
    { // Part 7
      type: "write",
      instr: "Look at the three pictures. Write about this story. Write 20 or more words.",
      pics: [
        { s: "👦🏰🏖️", bg: "beach", vi: "Tom xây lâu đài cát gần biển" },
        { s: "🌊💥🏰", bg: "beach", vi: "Một con sóng lớn làm sập lâu đài" },
        { s: "👦😄🏰🏰", bg: "beach", vi: "Tom xây lâu đài mới xa nước hơn" }
      ],
      sample: "Last summer, Tom and his parents went to the beach. Tom built a big sandcastle near the sea. Then a big wave came and broke it! Tom was sad, but he built a new castle far from the water. It was even better."
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { W: "Mum", B: "Boy" },
      scene: { bg: "beach", items: [
        { pic: "🪨", x: 10, y: 66, s: 1.6 }, { pic: "☀️", x: 90, y: 10, s: 1.3 },
        { id: "p1", pic: "👨", p: "🎣", x: 16, y: 54, lb: "người đàn ông câu cá" },
        { id: "p2", pic: "👧", p: "🏐", x: 36, y: 76, lb: "cô bé chơi bóng chuyền" },
        { id: "p3", pic: "🏄", x: 62, y: 44, s: 1.4, lb: "cậu bé lướt sóng" },
        { id: "p4", pic: "👩", p: "🕶️", x: 60, y: 82, lb: "người phụ nữ đeo kính râm" },
        { id: "p5", pic: "👦", p: "🏰", x: 82, y: 72, lb: "cậu bé xây lâu đài cát" },
        { id: "p6", pic: "👧", p: "🍉", x: 14, y: 88, lb: "cô bé ăn dưa hấu" },
        { id: "p7", pic: "👴", p: "⛱️", x: 88, y: 92, lb: "ông cụ ngồi dưới ô" }
      ]},
      names: ["Uncle Bill", "Katy", "Jim", "Sally", "Daniel", "Grace", "Tony"],
      ex: "Uncle Bill",
      ans: { "Uncle Bill": "p1", Katy: "p2", Jim: "p3", Sally: "p4", Daniel: "p5", Grace: "p6" },
      script: [
        ["B", "Mum, look at all the people on the beach!"],
        ["W", "Yes. Can you see Uncle Bill? He's fishing near the rocks."],
        ["B", "Oh yes. He never catches anything!"],
        ["W", "Who's the girl who's playing volleyball?"],
        ["B", "That's Katy. She's in my class. She's really good at sports."],
        ["W", "And the boy in the sea? Is that Jim?"],
        ["B", "Yes, that's Jim. He's surfing. He's learning this summer."],
        ["W", "Who's the woman with the sunglasses?"],
        ["B", "That's Sally. She's Katy's mum. She's sleeping in the sun."],
        ["W", "What about the boy who's building a sandcastle?"],
        ["B", "That's Daniel. His castle is really big!"],
        ["W", "And who's eating watermelon?"],
        ["B", "That's Grace. She loves watermelon."],
        ["W", "Where's Tony?"],
        ["B", "He's at home today. He's got a cold."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { G: "Girl", M: "Mr Grey" },
      title: "Class 5 trip to Sunny Farm",
      ex: { l: "Day:", v: "Thursday" },
      f: [
        { l: "Leave school at:", a: ["8.15", "8:15", "quarter past eight", "a quarter past eight", "eight fifteen"] },
        { l: "Travel by:", a: ["train", "the train"] },
        { l: "Farmer's name: Mrs", a: ["Barker"] },
        { l: "Children can feed the:", a: ["goats"] },
        { l: "Bring a:", a: ["raincoat", "rain coat"] }
      ],
      script: [
        ["G", "Mr Grey, can you tell me about our school trip?"],
        ["M", "Of course. We're going to Sunny Farm on Thursday."],
        ["G", "What time do we leave school?"],
        ["M", "At a quarter past eight. Please don't be late! We come back at three o'clock."],
        ["G", "Are we going by bus?"],
        ["M", "No, we're going by train. The farm is next to the station."],
        ["G", "Who's the farmer?"],
        ["M", "Her name's Mrs Barker. That's B-A-R-K-E-R."],
        ["G", "What will we do there?"],
        ["M", "You'll see cows and horses, and you can feed the goats. They're very friendly."],
        ["G", "Do I need to bring anything?"],
        ["M", "Yes, bring a raincoat. It might rain on Thursday."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Mary is telling her dad where everyone went last weekend. Where did each person go? Listen and write a letter in each box. There is one example.",
      who: { M: "Dad", G: "Mary" },
      people: ["Grandma", "Uncle Jack", "Helen", "Paul", "Robert", "Mum"],
      ex: "Grandma",
      pics: {
        A: { pic: "🏛️", l: "museum" }, B: { pic: "🏟️", l: "stadium" }, C: { pic: "🏰", l: "castle" },
        D: { pic: "🏊", l: "swimming pool" }, E: { pic: "🎬", l: "cinema" }, F: { pic: "🏥", l: "hospital" },
        G: { pic: "🛒", l: "supermarket" }, H: { pic: "🏞️", l: "lake" }
      },
      ans: { Grandma: "E", "Uncle Jack": "B", Helen: "C", Paul: "H", Robert: "A", Mum: "F" },
      script: [
        ["M", "Mary, everyone was busy last weekend, weren't they?"],
        ["G", "Yes, Dad. Grandma went to the cinema. She saw a film about penguins."],
        ["M", "And Uncle Jack? Did he go swimming, like every Saturday?"],
        ["G", "Not this time. He went to the stadium to watch a football match."],
        ["M", "What about Helen?"],
        ["G", "Helen went to an old castle with her friend's family. She took lots of photos."],
        ["M", "And Paul? I think he went to the museum."],
        ["G", "No, Robert went to the museum. Paul went to the lake with his grandpa."],
        ["M", "Oh, right. And your mum? Did she go to the supermarket?"],
        ["G", "No, Dad! She went to the hospital to visit her friend. Her friend had a baby!"]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one question for each conversation.",
      qs: [
        { q: "What does Fred want for his birthday?", who: { W: "Mum", B: "Fred" },
          o: [{ pic: "🛹", l: "a skateboard" }, { pic: "📷", l: "a camera" }, { pic: "🎸", l: "a guitar" }], a: 1,
          script: [
            ["W", "Fred, would you like a skateboard for your birthday?"],
            ["B", "I've already got one, Mum. I'd like a camera, please. Not a guitar. I can't play it!"]
          ] },
        { q: "Where will Mary and Jim meet?", who: { G: "Mary", B: "Jim" },
          o: [{ pic: "🚉", l: "at the station" }, { pic: "🏦", l: "at the bank" }, { pic: "📚", l: "at the library" }], a: 2,
          script: [
            ["G", "Jim, shall we meet at the station?"],
            ["B", "It's always very busy there. Let's meet outside the library. It's next to the bank."],
            ["G", "OK. See you there."]
          ] },
        { q: "How many people are coming to dinner?", who: { G: "Girl", W: "Mum" },
          o: [{ pic: "4", l: "four" }, { pic: "6", l: "six" }, { pic: "8", l: "eight" }], a: 1,
          script: [
            ["G", "Mum, how many people are coming to dinner? Eight?"],
            ["W", "It was eight, but Uncle Tom and Aunt Sue can't come now. So it's six."]
          ] },
        { q: "What is Lucy going to do this afternoon?", who: { W: "Mum", G: "Lucy" },
          o: [{ pic: "🎾", l: "play tennis" }, { pic: "🛍️", l: "go shopping" }, { pic: "📝", l: "do homework" }], a: 2,
          script: [
            ["W", "Are you going to play tennis this afternoon, Lucy?"],
            ["G", "No, it's too hot. I wanted to go shopping with Kim, but I've got lots of homework. So I'm going to do that."]
          ] },
        { q: "Which is Mr Black's car?", who: { B: "Boy", M: "Dad" },
          o: [{ pic: "🚗", l: "the red car" }, { pic: "🚙", l: "the blue car" }, { pic: "🚕", l: "the taxi" }], a: 1,
          script: [
            ["B", "Dad, is that Mr Black's car? The red one?"],
            ["M", "No, his car is blue. Look, it's next to the taxi."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { W: "Woman", B: "Boy" },
      scene: { bg: "room", items: [
        { shape: "win", x: 82, y: 28, w: 22, h: 28 },
        { id: "clock", pic: "🕰️", x: 46, y: 18, s: 1.1, lb: "the clock" },
        { id: "sofa", pic: "🛋️", x: 28, y: 72, s: 2, lb: "the sofa" },
        { id: "cat1", pic: "🐈", x: 30, y: 58, s: .9, lb: "the cat on the sofa" },
        { shape: "table", x: 68, y: 76, w: 30, h: 6 },
        { id: "book", pic: "📕", x: 62, y: 67, s: .8, lb: "the book" },
        { id: "flowers", pic: "🌷", x: 76, y: 66, s: .9, lb: "the flowers" },
        { id: "cat2", pic: "🐈", x: 68, y: 89, s: .9, lb: "the cat under the table" },
        { id: "present", pic: "🎁", x: 8, y: 84, s: 1.1, lb: "the present" }
      ]},
      ex: { id: "sofa", c: "blue" },
      tasks: [
        { id: "cat2", c: "black", d: "the cat under the table" },
        { id: "book", w: "STARS", d: "the book" },
        { id: "clock", c: "yellow", d: "the clock" },
        { id: "present", c: "pink", d: "the present" },
        { id: "present", w: "MUM", d: "the present (viết chữ)" }
      ],
      script: [
        ["W", "Look at this picture. It's a living room."],
        ["B", "There's a sofa! Can I colour it?"],
        ["W", "Yes. Colour the sofa blue."],
        ["B", "OK. Blue."],
        ["W", "Now, can you see the two cats?"],
        ["B", "Yes. One's on the sofa and one's under the table."],
        ["W", "Colour the cat under the table. Make it black."],
        ["B", "Black. Done."],
        ["W", "There's a book on the table. Can you see it?"],
        ["B", "Yes, I can."],
        ["W", "Write the name of the book on it. It's called Stars. S-T-A-R-S."],
        ["B", "OK."],
        ["W", "Now find the clock."],
        ["B", "The one on the wall?"],
        ["W", "Yes. Colour it yellow."],
        ["B", "Yellow. OK."],
        ["W", "And there's a present next to the sofa. Colour it pink."],
        ["B", "Pink! Who's it for?"],
        ["W", "It's for Mum. Write Mum on it, please. M-U-M."],
        ["B", "OK. Finished!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "beach", items: [
        { pic: "☀️", x: 88, y: 12, s: 1.3 }, { pic: "🐦", x: 40, y: 14, s: .9 },
        { pic: "⛵⛵", x: 60, y: 44, s: 1 },
        { pic: "👧", p: "🍦", x: 24, y: 76, s: 1.3 },
        { pic: "🦀", x: 56, y: 84, s: 1 }, { pic: "🐚🐚🐚", x: 82, y: 86, s: .7 }
      ]},
      scB: { bg: "beach", items: [
        { pic: "☁️", x: 88, y: 12, s: 1.3 }, { pic: "🚁", x: 40, y: 14, s: .9 },
        { pic: "⛵", x: 60, y: 44, s: 1 },
        { pic: "👧", p: "🍉", x: 24, y: 76, s: 1.3 },
        { pic: "🐙", x: 56, y: 84, s: 1 }, { pic: "🐚🐚🐚🐚🐚", x: 82, y: 86, s: .7 }
      ]},
      lines: [
        { e: "In my picture, there are two boats on the sea.", m: "In my picture, there's one boat." },
        { e: "In my picture, the sun is shining.", m: "In my picture, it's cloudy." },
        { e: "In my picture, there's a bird in the sky.", m: "In my picture, there's a helicopter in the sky." },
        { e: "In my picture, the girl is eating an ice cream.", m: "In my picture, she's eating a watermelon." },
        { e: "In my picture, there's a crab on the sand.", m: "In my picture, there's an octopus." },
        { e: "In my picture, there are three shells.", m: "In my picture, there are five shells." }
      ]
    },
    { // Part 2
      type: "info",
      instr: "Information exchange. Ask the examiner questions, then answer the examiner's questions.",
      A: { t: "Lucy's best friend", prompts: [
        { p: "Name?", q: "What's the name of Lucy's best friend?", r: "Her name's Kim." },
        { p: "How old?", q: "How old is she?", r: "She's eleven." },
        { p: "Where / live?", q: "Where does she live?", r: "She lives in a flat near the park." },
        { p: "Favourite sport?", q: "What's her favourite sport?", r: "Her favourite sport is badminton." },
        { p: "What / like doing?", q: "What does she like doing?", r: "She likes reading comics." }
      ]},
      B: { t: "Ben's best friend", card: [["Name", "Leo"], ["Age", "10"], ["Lives", "in a house near the river"], ["Favourite sport", "basketball"], ["Likes", "playing computer games"]],
        qs: [
          { q: "What's the name of Ben's best friend?", m: "His name's Leo." },
          { q: "How old is he?", m: "He's ten." },
          { q: "Where does he live?", m: "He lives in a house near the river." },
          { q: "What's his favourite sport?", m: "His favourite sport is basketball." },
          { q: "What does he like doing?", m: "He likes playing computer games." }
        ]}
    },
    { // Part 3
      type: "story",
      instr: "These pictures tell a story. It's called 'No school today!'. Look at the pictures first. Then tell the story.",
      t: "No school today!",
      panels: [
        { s: "👦😴⏰", bg: "room", m: "It's seven o'clock in the morning. Jack's alarm clock is ringing, but he's still asleep." },
        { s: "👦🏃🚌", bg: "park", m: "Jack wakes up late. He runs to the bus stop, but the school bus is leaving." },
        { s: "👨🚲👦", bg: "park", m: "Jack's dad takes him to school on his bike. They ride very fast." },
        { s: "🏫🚪🔒", bg: "park", m: "When they arrive, the school is closed. There's nobody there." },
        { s: "👦📅😂", bg: "room", m: "Jack looks at the calendar. It's Saturday! There's no school today. Jack and his dad laugh." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your weekends and holidays.",
      qs: [
        { q: "What do you usually do on Sundays?", m: "I usually visit my grandparents and we have lunch together.", tip: "Dùng 'usually' cho việc thường làm." },
        { q: "Where do you like going with your family?", m: "I like going to the beach, because I can swim in the sea.", tip: "Nơi chốn + 'because…'." },
        { q: "What did you do last weekend?", m: "I went to the cinema with my cousin. We watched a funny film.", tip: "Dùng thì quá khứ: went, watched, played." },
        { q: "What's your favourite season? Why?", m: "My favourite season is summer, because there's no school!", tip: "spring / summer / autumn / winter + lý do." },
        { q: "What are you going to do in your next holiday?", m: "I'm going to visit Ha Long Bay with my family.", tip: "Dùng 'I'm going to…' cho kế hoạch." }
      ]
    }
  ]
});
