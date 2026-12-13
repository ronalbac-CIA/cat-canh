// Đề luyện Flyers 1 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Flyers.
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.tests.push({
  id: "t1",
  name: "Đề 1",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines.",
      bank: [
        { w: "a pilot", pic: "🧑‍✈️" }, { w: "a museum", pic: "🏛️" }, { w: "a dictionary", pic: "📖" },
        { w: "an envelope", pic: "✉️" }, { w: "a suitcase", pic: "🧳" }, { w: "gloves", pic: "🧤" },
        { w: "a helicopter", pic: "🚁" }, { w: "a calendar", pic: "📅" }, { w: "an astronaut", pic: "🧑‍🚀" },
        { w: "honey", pic: "🍯" }, { w: "a castle", pic: "🏰" }, { w: "a tortoise", pic: "🐢" },
        { w: "a scientist", pic: "🧑‍🔬" }, { w: "a passport", pic: "🛂" }, { w: "butter", pic: "🧈" }
      ],
      example: { q: "You wear these on your hands when it is cold.", a: "gloves" },
      qs: [
        { q: "This person flies a plane and takes people to other countries.", a: "a pilot" },
        { q: "You can look at old and interesting things in this building.", a: "a museum" },
        { q: "Bees make this sweet, yellow food.", a: "honey" },
        { q: "You use this book to find out what a word means.", a: "a dictionary" },
        { q: "You put a letter in this before you send it.", a: "an envelope" },
        { q: "This person travels into space in a rocket.", a: "an astronaut" },
        { q: "This shows all the days and months of the year.", a: "a calendar" },
        { q: "Kings and queens lived in this big, old building.", a: "a castle" },
        { q: "This animal moves very slowly and carries its house on its back.", a: "a tortoise" },
        { q: "You need to show this small book when you travel to another country.", a: "a passport" }
      ]
    },
    { // Part 2
      type: "dialogue",
      instr: "Lucy is talking to her friend Tom about a school trip. What does Tom say? Choose the best answer.",
      a: "Lucy", b: "Tom",
      options: {
        A: "We went by bus. It took two hours.",
        B: "No, I didn't. I forgot my camera.",
        C: "Yes, it was great, thanks!",
        D: "A big science museum in the city.",
        E: "My favourite was the robot that could talk.",
        F: "I'd love to. Can my brother come too?",
        G: "At about six o'clock in the evening.",
        H: "I'm sorry, I can't swim."
      },
      example: { q: "Hi Tom. Did you enjoy the school trip yesterday?", a: "C" },
      qs: [
        { q: "Where did you go?", a: "D" },
        { q: "How did you get there?", a: "A" },
        { q: "What did you like best?", a: "E" },
        { q: "Did you take any photos?", a: "B" },
        { q: "What time did you get home?", a: "G" },
        { q: "I'm going to the museum with my family on Saturday. Would you like to come?", a: "F" }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "grandfather", pic: "👴" }, { w: "lake", pic: "🏞️" }, { w: "forest", pic: "🌲" },
        { w: "sun", pic: "☀️" }, { w: "cloud", pic: "☁️" }, { w: "bored", pic: "🥱" },
        { w: "excited", pic: "🤩" }, { w: "longer", pic: "📏" }, { w: "shorter", pic: "🤏" },
        { w: "photo", pic: "📷" }, { w: "map", pic: "🗺️" }
      ],
      text: "Last Saturday, Jack and his {0} went to the {1} to go fishing. They took some sandwiches and a big bottle of water. When they arrived, the sky was blue and the {2} was shining.\n\nJack's grandfather showed him how to put the line in the water. For an hour, they didn't catch anything and Jack started to feel {3}. Then suddenly, something pulled the line very hard! 'Hold it tightly!' shouted Grandpa. Jack pulled and pulled and finally he saw a fish. It was {4} than his arm!\n\nGrandpa took a {5} of Jack with the fish, and then they put it back in the water. 'That was the best day ever,' said Jack.",
      ex: "grandfather",
      ans: ["lake", "sun", "bored", "longer", "photo"],
      titles: ["Jack's new bike", "A big fish for Jack", "Grandpa's day at the beach"],
      title: 1
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Penguins",
      text: "Penguins {0} birds, but they cannot fly. Most penguins live in the south of the world, {1} the weather is very cold. They {2} a lot of time in the sea because they are excellent swimmers. Their wings {3} like flippers and help them to move quickly through the water.\n\nPenguins eat fish and other small sea animals. Some penguins can {4} under the water for twenty minutes! On land, penguins walk slowly, but sometimes they lie on {5} fronts and slide across the ice.\n\nThe biggest penguin is the emperor penguin. It can be more {6} one metre tall. Emperor penguins live in very large groups. When it is very windy, they stand close to {7} other to stay warm. A mother penguin lays one egg, and the father keeps it warm {8} his feet for about two months. While he is doing this, he doesn't eat {9}!\n\nToday, many people are worried about penguins {10} the ice where they live is getting smaller.",
      gaps: [
        { o: ["are", "is", "be"], a: 0 },
        { o: ["where", "which", "who"], a: 0 },
        { o: ["spend", "spends", "spending"], a: 0 },
        { o: ["look", "looks", "looking"], a: 0 },
        { o: ["staying", "stay", "stayed"], a: 1 },
        { o: ["them", "they", "their"], a: 2 },
        { o: ["that", "than", "then"], a: 1 },
        { o: ["every", "all", "each"], a: 2 },
        { o: ["on", "at", "in"], a: 0 },
        { o: ["something", "anything", "nothing"], a: 1 },
        { o: ["so", "but", "because"], a: 2 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2, 3 or 4 words.",
      title: "Emma's birthday surprise",
      pic: "🎂",
      story: "Emma lives in a small town near the mountains with her parents and her little brother, Harry. Last month, it was Emma's eleventh birthday. In the morning, her mum said, 'Today we're going to visit your aunt in the city.' Emma was a bit sad because she wanted to have a party with her friends.\n\nThe family went to the city by train. The journey took three hours, and Emma read her favourite book about dinosaurs. When they arrived, Aunt Kate was waiting for them at the station. 'First, we're going to the zoo,' she said.\n\nAt the zoo, Emma saw some giraffes, a very old elephant and two baby lions. Harry liked the monkeys best because they were funny. Then Aunt Kate said, 'Now let's go back to my flat for lunch.'\n\nWhen Aunt Kate opened the door of her flat, Emma heard a loud noise: 'SURPRISE!' All her best friends from school were there! Her friend Sophie's dad drove them to the city in his car earlier that morning. There was a big chocolate cake with eleven candles on it. 'This is the best birthday ever!' said Emma.",
      ex: { q: "Emma lives in a small town near ___.", a: "the mountains" },
      qs: [
        { q: "Emma's little brother is called ___.", a: ["Harry"] },
        { q: "Emma was sad because she wanted to have ___ with her friends.", a: ["a party", "a birthday party"] },
        { q: "The family travelled to the city by ___.", a: ["train"] },
        { q: "On the journey, Emma read a book about ___.", a: ["dinosaurs"] },
        { q: "Aunt Kate met the family at ___.", a: ["the station", "the train station"] },
        { q: "Harry thought the ___ were funny.", a: ["monkeys"] },
        { q: "Sophie's dad brought Emma's friends to the city in ___.", a: ["his car", "a car", "the car"] }
      ]
    },
    { // Part 6
      type: "onegap",
      instr: "Read the letter and write the missing words. Write one word on each line.",
      title: "A letter to Grandma",
      text: "Dear Grandma,\n\nThank you {0} the lovely present. I love the book about planets! It is {1} best present ever.\n\nYesterday our class went {2} the science museum. We saw a real rocket and a big model {3} the moon. My friend Ben and I {4} lots of photos, and I'll send them to you.\n\nNext week, we're going {5} visit you. I can't wait!\n\nLove,\nMia",
      ex: "for",
      ans: [["the"], ["to"], ["of"], ["took"], ["to"]]
    },
    { // Part 7
      type: "write",
      instr: "Look at the three pictures. Write about this story. Write 20 or more words.",
      pics: [
        { s: "👦⚽🐕", bg: "park", vi: "Ben chơi bóng trong công viên" },
        { s: "⚽💥🪟", bg: "garden", vi: "Quả bóng làm vỡ cửa sổ" },
        { s: "👦🙏👴", bg: "garden", vi: "Ben xin lỗi và giúp ông dọn dẹp" }
      ],
      sample: "Last Sunday, Ben was playing football in the park with his dog. He kicked the ball very hard and it broke an old man's window. Ben felt very sorry. He said sorry to the man and helped him to clean up the glass."
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { M: "Dad", G: "Girl" },
      scene: { bg: "park", items: [
        { shape: "lake", x: 78, y: 70, w: 38, h: 26 },
        { pic: "🌳", x: 7, y: 42, s: 2.2 }, { pic: "🌳", x: 93, y: 34, s: 1.9 },
        { pic: "🦆", x: 84, y: 74, s: .8 }, { pic: "🪑", x: 56, y: 54, s: 1.3 },
        { id: "p1", pic: "👨", p: "📷", x: 70, y: 52, lb: "người đàn ông cầm máy ảnh" },
        { id: "p2", pic: "👧", p: "🪁", x: 24, y: 34, lb: "cô bé thả diều" },
        { id: "p3", pic: "👦", p: "🛹", x: 42, y: 80, lb: "cậu bé đi ván trượt" },
        { id: "p4", pic: "👩", p: "📖", x: 52, y: 44, lb: "người phụ nữ đọc sách trên ghế" },
        { id: "p5", pic: "👴", p: "🐕", x: 15, y: 72, lb: "ông cụ dắt chó" },
        { id: "p6", pic: "👧", p: "🍦", x: 90, y: 88, lb: "cô bé ăn kem" },
        { id: "p7", pic: "👦", p: "🎸", x: 34, y: 56, lb: "cậu bé chơi đàn" }
      ]},
      names: ["Michael", "Sarah", "Peter", "Helen", "William", "Emma", "Jack"],
      ex: "Michael",
      ans: { Michael: "p1", Sarah: "p2", Peter: "p3", Helen: "p4", William: "p5", Emma: "p6" },
      script: [
        ["M", "Look at this picture of the park. There are lots of people there today."],
        ["G", "Yes. Who's that man with the camera?"],
        ["M", "That's Michael. He's taking photos of the birds on the lake."],
        ["G", "And who's the girl with the kite?"],
        ["M", "Her name's Sarah. It's very windy today, so her kite's flying really high."],
        ["G", "There's a boy on a skateboard. What's his name?"],
        ["M", "That's Peter. He's going really fast! He's very good at skateboarding."],
        ["G", "Is the woman on the bench reading a newspaper?"],
        ["M", "No, it's a book. That's Helen. She loves stories about pirates."],
        ["G", "Who's the old man with the dog?"],
        ["M", "That's William. He walks his dog in the park every morning."],
        ["G", "What about the girl who's eating an ice cream?"],
        ["M", "Oh, that's Emma. She chose a strawberry one."],
        ["G", "And where's Jack?"],
        ["M", "Jack isn't in the park today. He's at home."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { W: "Mum", B: "Boy" },
      title: "Summer Adventure Camp",
      ex: { l: "Name of camp:", v: "Green Hill" },
      f: [
        { l: "Camp starts on:", post: "July", a: ["15th", "15", "fifteenth", "the 15th", "the fifteenth"] },
        { l: "Number of children:", a: ["48", "forty-eight"] },
        { l: "Children sleep in:", a: ["tents", "tent"] },
        { l: "Best activity:", a: ["climbing", "rock climbing"] },
        { l: "Bring a:", a: ["torch"] }
      ],
      script: [
        ["B", "Mum, can you tell me about the summer camp?"],
        ["W", "Of course. It's called Green Hill Camp."],
        ["B", "Green Hill? Is that near the river?"],
        ["W", "Yes, it is. Now, the camp starts on the fifteenth of July."],
        ["B", "The fifteenth? That's the day after my party, then."],
        ["W", "That's right."],
        ["B", "How many children go to the camp?"],
        ["W", "Let me look. Last year there were thirty, but this year there are forty-eight."],
        ["B", "Forty-eight! Wow. Where do we sleep? In a big house?"],
        ["W", "No, you sleep in tents. There are four children in each one."],
        ["B", "Cool! What can we do there?"],
        ["W", "You can go swimming and sailing, but the camp is most famous for its climbing. That's the best activity, they say."],
        ["B", "Climbing! Great. Do I need to take anything special?"],
        ["W", "Yes. You need to bring a torch, because there are no lights in the forest at night."],
        ["B", "OK. I'll put it in my bag now."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Lily is telling her dad about her friends' new hobbies. Which hobby does each friend have? Listen and write a letter in each box. There is one example.",
      who: { M: "Dad", G: "Lily" },
      people: ["Oliver", "Daisy", "Paul", "Grace", "Sam", "Anna"],
      ex: "Oliver",
      pics: {
        A: { pic: "🎣", l: "fishing" }, B: { pic: "🧗", l: "climbing" }, C: { pic: "♟️", l: "chess" },
        D: { pic: "📷", l: "photography" }, E: { pic: "🎻", l: "violin" }, F: { pic: "⛸️", l: "ice skating" },
        G: { pic: "🎨", l: "painting" }, H: { pic: "🤿", l: "diving" }
      },
      ans: { Oliver: "G", Daisy: "F", Paul: "A", Grace: "D", Sam: "C", Anna: "E" },
      script: [
        ["M", "Lily, your friends all have new hobbies this year, don't they?"],
        ["G", "Yes, Dad. Oliver's started painting. He paints pictures of animals."],
        ["M", "What about Daisy? Does she play chess like her brother?"],
        ["G", "No, she thinks chess is boring. She goes ice skating every Saturday now. She's really good!"],
        ["M", "And Paul? Is he still learning to dive?"],
        ["G", "He tried diving, but he didn't like it. Now he goes fishing with his grandpa at the lake."],
        ["M", "What does Grace do?"],
        ["G", "She got a camera for her birthday, so now she takes photos of everything. Flowers, birds, even me!"],
        ["M", "And Sam? I know he loves climbing."],
        ["G", "He did, but he hurt his leg. So now he plays chess. He's in the school chess club."],
        ["M", "What about Anna? Does she paint too?"],
        ["G", "No, she's learning the violin. She practises for an hour every evening."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one question for each conversation.",
      qs: [
        { q: "What did Jim buy at the shop?", who: { W: "Mum", B: "Jim" },
          o: [{ pic: "🍞", l: "bread" }, { pic: "🧀", l: "cheese" }, { pic: "🍯", l: "honey" }], a: 2,
          script: [
            ["W", "Jim, did you get the bread?"],
            ["B", "The shop didn't have any bread, Mum. I wanted to get some cheese, but it was very expensive. So I bought some honey."],
            ["W", "OK. Thank you."]
          ] },
        { q: "What's the weather going to be like tomorrow?", who: { G: "Girl", M: "Dad" },
          o: [{ pic: "🌧️", l: "rainy" }, { pic: "❄️", l: "snowy" }, { pic: "☀️", l: "sunny" }], a: 2,
          script: [
            ["G", "Dad, will it rain tomorrow? It rained all day today."],
            ["M", "No, the man on the radio said it's going to be sunny tomorrow. But it might snow next week!"]
          ] },
        { q: "Where is Katy's dictionary?", who: { W: "Mum", G: "Katy" },
          o: [{ pic: "🪑", l: "on the chair" }, { pic: "🛏️", l: "under the bed" }, { pic: "🎒", l: "in the schoolbag" }], a: 1,
          script: [
            ["W", "Katy, have you seen your dictionary?"],
            ["G", "I think it's in my schoolbag."],
            ["W", "I looked there. It's not in your bag, and it's not on your chair. Oh, here it is! It's under your bed."]
          ] },
        { q: "What job does Robert's uncle do?", who: { B: "Robert", G: "Girl" },
          o: [{ pic: "🧑‍✈️", l: "pilot" }, { pic: "🧑‍🍳", l: "cook" }, { pic: "🧑‍🚒", l: "firefighter" }], a: 1,
          script: [
            ["B", "My uncle works at the airport."],
            ["G", "Is he a pilot?"],
            ["B", "No, he's a cook. He makes food for the people on the planes. He wanted to be a firefighter when he was young."]
          ] },
        { q: "How did Sarah get to school today?", who: { M: "Dad", G: "Sarah" },
          o: [{ pic: "🚲", l: "by bike" }, { pic: "🚌", l: "by bus" }, { pic: "🚗", l: "by car" }], a: 2,
          script: [
            ["M", "Did you ride your bike to school today, Sarah?"],
            ["G", "No, Dad. It had a flat tyre. I wanted to take the bus, but I was late, so Mum took me in the car."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { M: "Man", G: "Girl" },
      scene: { bg: "beach", items: [
        { pic: "☀️", x: 90, y: 11, s: 1.6 },
        { id: "kite", pic: "🪁", x: 20, y: 14, s: 1.3, lb: "the kite" },
        { id: "boat", pic: "⛵", x: 62, y: 42, s: 1.5, lb: "the boat" },
        { id: "fish1", pic: "🐟", x: 34, y: 52, lb: "the fish in the sea" },
        { pic: "🪣", x: 74, y: 86, s: 1.2 },
        { id: "fish2", pic: "🐟", x: 74, y: 74, s: .9, lb: "the fish in the bucket" },
        { pic: "🪨", x: 14, y: 84, s: 1.8 },
        { id: "crab", pic: "🦀", x: 14, y: 72, lb: "the crab" },
        { id: "umbrella", pic: "⛱️", x: 44, y: 72, s: 1.7, lb: "the umbrella" },
        { id: "ball", pic: "⚽", x: 56, y: 88, s: .8, lb: "the ball" },
        { id: "castle", pic: "🏰", x: 90, y: 78, s: 1.3, lb: "the sandcastle" },
        { id: "shell", pic: "🐚", x: 30, y: 90, s: .8, lb: "the shell" }
      ]},
      ex: { id: "kite", c: "red" },
      tasks: [
        { id: "fish2", c: "green", d: "the fish in the bucket" },
        { id: "crab", c: "purple", d: "the crab on the rock" },
        { id: "boat", w: "MAY", d: "the boat" },
        { id: "ball", c: "blue", d: "the ball next to the umbrella" },
        { id: "castle", w: "BEN", d: "the sandcastle" }
      ],
      script: [
        ["M", "Look at the picture of the beach. Would you like to colour it?"],
        ["G", "Yes, please. I've got my pens."],
        ["M", "Can you see the kite in the sky? Colour it red."],
        ["G", "OK. That's easy."],
        ["M", "Now, can you see the two fish?"],
        ["G", "Yes. One's in the sea and one's in the bucket."],
        ["M", "Colour the one in the bucket. Make it green."],
        ["G", "Green. OK."],
        ["M", "Now look at the rock. There's a crab on it."],
        ["G", "Shall I colour it red?"],
        ["M", "No, colour it purple. That's a funny colour for a crab!"],
        ["G", "Ha ha! Yes."],
        ["M", "Now I'd like you to write something. Can you see the boat on the sea?"],
        ["G", "Yes."],
        ["M", "Write the name of the boat on it. It's called May. M-A-Y."],
        ["G", "OK. I've done that."],
        ["M", "Now find the ball. It's next to the umbrella."],
        ["G", "I can see it. What colour?"],
        ["M", "Blue, please."],
        ["G", "OK."],
        ["M", "And there's a sandcastle. Write Ben on it. That's the name of the boy who made it. B-E-N."],
        ["G", "Great. I love this picture now!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "room", items: [
        { shape: "win", x: 20, y: 28, w: 24, h: 30 }, { pic: "☀️", x: 20, y: 28, s: 1.4 },
        { pic: "🕒", x: 50, y: 14, s: 1.2 },
        { pic: "🌳", x: 82, y: 40, s: 2.6 }, { pic: "🐦🐦🐦", x: 82, y: 26, s: .8 },
        { pic: "🪑", x: 28, y: 76, s: 1.8 }, { pic: "🐈", x: 28, y: 64, s: 1 },
        { shape: "table", x: 62, y: 78, w: 30, h: 8 }, { pic: "🍎🍎🍎🍎", x: 62, y: 69, s: .8 }
      ]},
      scB: { bg: "room", items: [
        { shape: "win", x: 20, y: 28, w: 24, h: 30 }, { pic: "🌧️", x: 20, y: 28, s: 1.4 },
        { pic: "🕘", x: 50, y: 14, s: 1.2 },
        { pic: "🌳", x: 82, y: 40, s: 2.6 }, { pic: "🐦🐦", x: 82, y: 26, s: .8 },
        { pic: "🪑", x: 28, y: 76, s: 1.8 }, { pic: "🐕", x: 28, y: 64, s: 1 },
        { shape: "table", x: 62, y: 78, w: 30, h: 8 }, { pic: "🍌🍌🍌🍌", x: 62, y: 69, s: .8 }
      ]},
      lines: [
        { e: "In my picture, it's sunny.", m: "In my picture, it's raining." },
        { e: "In my picture, the clock says three o'clock.", m: "In my picture, it says nine o'clock." },
        { e: "In my picture, there are three birds in the tree.", m: "In my picture, there are two birds." },
        { e: "In my picture, there's a cat on the chair.", m: "In my picture, there's a dog on the chair." },
        { e: "In my picture, there are four apples on the table.", m: "In my picture, there are four bananas." }
      ]
    },
    { // Part 2
      type: "info",
      instr: "Information exchange. Ask the examiner questions, then answer the examiner's questions.",
      A: { t: "Anna's pet", prompts: [
        { p: "Name?", q: "What's the name of Anna's pet?", r: "It's called Rex." },
        { p: "What animal?", q: "What kind of animal is it?", r: "It's a parrot." },
        { p: "How old?", q: "How old is it?", r: "It's six years old." },
        { p: "What / eat?", q: "What does it eat?", r: "It eats fruit and seeds." },
        { p: "What / do?", q: "What can it do?", r: "It can say 'hello' and 'goodbye'." }
      ]},
      B: { t: "Tom's pet", card: [["Name", "Spot"], ["Animal", "a rabbit"], ["Age", "2 years old"], ["Eats", "carrots"], ["Likes", "playing in the garden"]],
        qs: [
          { q: "What's the name of Tom's pet?", m: "It's called Spot." },
          { q: "What kind of animal is it?", m: "It's a rabbit." },
          { q: "How old is it?", m: "It's two years old." },
          { q: "What does it eat?", m: "It eats carrots." },
          { q: "What does it like doing?", m: "It likes playing in the garden." }
        ]}
    },
    { // Part 3
      type: "story",
      instr: "These pictures tell a story. It's called 'Peter's kite'. Look at the pictures first. Then tell the story.",
      t: "Peter's kite",
      panels: [
        { s: "👦🪁🌬️", bg: "park", m: "Peter is in the park with his new kite. It's very windy and the kite is flying high." },
        { s: "🪁🌳", bg: "park", m: "Oh no! The wind is too strong. Peter's kite is stuck in a tall tree." },
        { s: "👦😢👨", bg: "park", m: "Peter is very sad. A man is walking past and he asks Peter what's wrong." },
        { s: "👨🪜🌳", bg: "park", m: "The man gets a ladder. He climbs up the tree and gets the kite." },
        { s: "👦😄🪁", bg: "park", m: "Peter says thank you to the man. He's very happy and he flies his kite again." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your free time.",
      qs: [
        { q: "What do you do after school?", m: "I usually do my homework, and then I play with my brother.", tip: "Trả lời đủ câu, thêm 1 chi tiết." },
        { q: "What's your favourite hobby?", m: "My favourite hobby is drawing. I draw animals and cartoons.", tip: "Nói tên sở thích + vì sao em thích." },
        { q: "Who do you play with at the weekend?", m: "I play with my cousins. We ride our bikes in the park.", tip: "Nói người cùng chơi và chơi gì." },
        { q: "Where did you go last summer?", m: "I went to Da Nang with my family. We swam in the sea every day.", tip: "Dùng thì quá khứ: went, swam, played." },
        { q: "What would you like to do next weekend?", m: "I'd like to go to the cinema with my friends.", tip: "Dùng 'I'd like to…' hoặc 'I'm going to…'." }
      ]
    }
  ]
});
