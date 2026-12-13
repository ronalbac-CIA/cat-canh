// Đề luyện Movers 2 — nội dung do Cất Cánh tự biên soạn theo cấu trúc bài thi Movers.
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.tests.push({
  id: "t2",
  name: "Đề 2",

  // ================= READING & WRITING =================
  rw: [
    { // Part 1
      type: "definitions",
      instr: "Look and read. Choose the correct words and write them on the lines. There is one example.",
      bank: [
        { w: "a dentist", pic: "🪥" }, { w: "a shark", pic: "🦈" }, { w: "a waterfall", pic: "💦" },
        { w: "a lift", pic: "🛗" }, { w: "a clown", pic: "🤡" }, { w: "soup", pic: "🍲" },
        { w: "a parrot", pic: "🦜" }, { w: "a roof", pic: "🏠" }, { w: "a cook", pic: "🧑‍🍳" }
      ],
      example: { q: "This person looks after your teeth.", a: "a dentist" },
      qs: [
        { q: "You can see this person at the circus. He has a funny face and big shoes.", a: "a clown" },
        { q: "This big fish lives in the sea and has lots of sharp teeth.", a: "a shark" },
        { q: "This is the top part of a house.", a: "a roof" },
        { q: "This bird has lots of colours and can learn to say words.", a: "a parrot" },
        { q: "You can take this to go up or down in a tall building.", a: "a lift" }
      ]
    },
    { // Part 2
      type: "dialogueabc",
      instr: "Read the text and choose the best answer.",
      a: "Jack", b: "Mai",
      example: { q: "Hello Mai. Where are you going?", o: ["To the sports centre.", "It's eleven o'clock.", "Yes, I am."], a: 0 },
      qs: [
        { q: "What are you going to do there?", o: ["I'm going to play badminton.", "I played tennis.", "It's very big."], a: 0 },
        { q: "Who are you going with?", o: ["On the bus.", "With my cousin Linh.", "At two o'clock."], a: 1 },
        { q: "Are you good at badminton?", o: ["Yes, I do.", "Yes, it's good.", "Not really, but I love it!"], a: 2 },
        { q: "How often do you play?", o: ["Twice a week.", "For one hour.", "Next Monday."], a: 0 },
        { q: "Can I come with you?", o: ["Of course! Let's go.", "No, I can.", "Yes, you are."], a: 0 },
        { q: "Great. Have you got another racket?", o: ["Yes, they're mine.", "Yes, you can use my brother's.", "Yes, I've got a ball."], a: 1 }
      ]
    },
    { // Part 3
      type: "storygap",
      instr: "Read the story. Choose a word from the box. Write the correct word next to numbers 1–5.",
      bank: [
        { w: "grandmother", pic: "👵" }, { w: "village", pic: "🏘️" }, { w: "carried", pic: "🧺" },
        { w: "field", pic: "🌾" }, { w: "cows", pic: "🐄" }, { w: "cloudy", pic: "🌥️" },
        { w: "milk", pic: "🥛" }, { w: "afraid", pic: "😨" }, { w: "train", pic: "🚆" }
      ],
      text: "Every summer, Minh visits his {0} in the countryside. She lives in a small {1} near a river. This year, Minh went there by {2} with his mum.\n\nOn the first morning, Grandma said, 'Can you help me with the {3}?' Minh was a bit {4} because they were very big. But the cows were very quiet and friendly. Grandma showed him how to give them grass.\n\nLater, Minh {5} a bottle of fresh milk back to the house. They had milk and pancakes for breakfast. 'This is the best breakfast ever!' said Minh.",
      ex: "grandmother",
      ans: ["village", "train", "cows", "afraid", "carried"],
      titles: ["Minh's first day at school", "Minh helps on the farm", "A trip to the city"],
      title: 1
    },
    { // Part 4
      type: "mcqcloze",
      instr: "Read the text. Choose the right words and write them on the lines.",
      title: "Pandas",
      text: "Pandas {0} big black and white bears. They live in the mountains in China. Pandas eat bamboo, a kind of plant. They spend about twelve hours a day {1} bamboo!\n\nA panda is {2} than a person, and it can weigh more than 100 kilos. Pandas are good at climbing trees, and they {3} swim too.\n\nBaby pandas are very small. When they are born, they are pink and they {4} see. They stay with {5} mothers until they are about two years old.",
      gaps: [
        { o: ["are", "is", "be"], a: 0 },
        { o: ["eat", "eating", "eats"], a: 1 },
        { o: ["heavy", "heavier", "heaviest"], a: 1 },
        { o: ["can", "cans", "could to"], a: 0 },
        { o: ["can't", "doesn't", "isn't"], a: 0 },
        { o: ["they", "their", "there"], a: 1 }
      ]
    },
    { // Part 5
      type: "complete",
      instr: "Look at the pictures and read the story. Write some words to complete the sentences about the story. You can use 1, 2 or 3 words.",
      title: "The football match",
      pic: "⚽",
      story: "Ben is nine and he loves football. He plays for his school team every Saturday. Last week his team played against Green Hill School. Ben was very excited, but he was worried too, because the Green Hill players were bigger than him.\n\nThe weather was cold and windy. At half time, the score was 0–0. Ben's coach, Mrs Lee, said, 'Don't be afraid. Run fast and pass the ball!' Ben drank some water and ate a banana.\n\nIn the second half, Ben's friend Tim kicked the ball to him. Ben ran very fast and scored a goal! Everyone shouted and clapped. Ben's team won the match 1–0. After the match, Ben's dad took the whole team for a pizza.",
      ex: { q: "Ben plays football for ___ every Saturday.", a: "his school team" },
      qs: [
        { q: "Ben was worried because the Green Hill players were ___.", a: ["bigger than him", "bigger"] },
        { q: "The weather was cold and ___.", a: ["windy"] },
        { q: "Mrs Lee is Ben's ___.", a: ["coach"] },
        { q: "At half time, Ben drank some water and ate ___.", a: ["a banana", "banana"] },
        { q: "Ben's friend Tim kicked ___ to him.", a: ["the ball", "ball"] },
        { q: "Ben's team won the match ___.", a: ["1–0", "1-0", "one nil", "one-nil", "one to nil"] },
        { q: "After the match, the team had ___.", a: ["a pizza", "pizza"] }
      ]
    },
    { // Part 6
      type: "picwrite",
      instr: "Look and read and write.",
      pic: { bg: "class", s: "👩‍🏫📖 👦✏️ 👧🎨 🐠", vi: "Trong lớp học: cô giáo đọc sách, bé trai viết bài, bé gái vẽ tranh, có bể cá" },
      ex: { q: "The teacher is reading ___.", a: "a book" },
      comp: [
        { q: "The girl is ___ a picture.", a: ["painting", "drawing", "colouring"] },
        { q: "The fish is in ___.", a: ["the tank", "a tank", "the water", "the fish tank", "a fish tank"] }
      ],
      ans: [
        { q: "What is the boy doing?", a: "He's writing.", k: ["writ", "homework", "draw"] },
        { q: "Where are the children?", a: "They're at school / in the classroom.", k: ["school", "class"] }
      ],
      free: 2,
      samples: ["The boy has got a pencil.", "There is a fish in the classroom.", "The girl is using a paintbrush.", "The teacher is standing."]
    }
  ],

  // ================= LISTENING =================
  ls: [
    { // Part 1
      type: "lines",
      instr: "Listen and draw lines. There is one example.",
      who: { M: "Dad", G: "Girl" },
      scene: { bg: "beach", items: [
        { pic: "☀️", x: 90, y: 10, s: 1.4 },
        { id: "p1", pic: "👨", p: "🏄", x: 46, y: 46, lb: "người đàn ông lướt sóng" },
        { id: "p2", pic: "👧", p: "🏐", x: 18, y: 70, lb: "cô bé chơi bóng" },
        { id: "p3", pic: "👦", p: "🦀", x: 36, y: 84, lb: "cậu bé cầm con cua" },
        { id: "p4", pic: "👵", p: "📖", x: 62, y: 72, lb: "bà cụ đọc sách" },
        { id: "p5", pic: "🧔", p: "🎣", x: 86, y: 66, lb: "người đàn ông có râu câu cá" },
        { id: "p6", pic: "👧", p: "🍉", x: 76, y: 88, lb: "cô bé ăn dưa hấu" },
        { id: "p7", pic: "👦", p: "🏊", x: 22, y: 46, lb: "cậu bé bơi" }
      ]},
      names: ["Charlie", "Kim", "Nick", "Mrs Wood", "Uncle Dan", "Rosa", "Tony"],
      ex: "Charlie",
      ans: { Charlie: "p1", Kim: "p2", Nick: "p3", "Mrs Wood": "p4", "Uncle Dan": "p5", Rosa: "p6" },
      script: [
        ["G", "Dad, who's that man in the sea? He's surfing."],
        ["M", "That's Charlie. He's a very good surfer."],
        ["G", "And who's the girl with the ball?"],
        ["M", "That's Kim. She's playing volleyball, but her friends aren't here yet."],
        ["G", "Look at that boy. He's got a crab!"],
        ["M", "Yes, that's Nick. He found it under a rock."],
        ["G", "Who's the old woman? She's reading."],
        ["M", "That's Mrs Wood. She lives next to us."],
        ["G", "Is the man with the beard Tony?"],
        ["M", "No, Tony's at home today. That's Uncle Dan. He's fishing."],
        ["G", "What about the girl who's eating a watermelon?"],
        ["M", "That's Rosa. It's her favourite fruit."]
      ]
    },
    { // Part 2
      type: "notes",
      instr: "Listen and write. There is one example.",
      who: { M: "Man", B: "Boy" },
      title: "Swimming lessons",
      ex: { l: "Place:", v: "Sun Park Pool" },
      f: [
        { l: "Day:", a: ["Saturday"] },
        { l: "Time: ___ o'clock", a: ["10", "ten"] },
        { l: "Teacher's name:", a: ["Molly"] },
        { l: "Price: £", a: ["15", "fifteen"] },
        { l: "Bring a:", a: ["towel"] }
      ],
      script: [
        ["B", "Hello. I'd like to learn to swim. Can you tell me about the lessons?"],
        ["M", "Sure. The lessons are here, at Sun Park Pool."],
        ["B", "When are they? On Friday?"],
        ["M", "No, the lessons for children are on Saturday."],
        ["B", "What time do they start?"],
        ["M", "At ten o'clock. They finish at eleven."],
        ["B", "Who's the teacher?"],
        ["M", "Her name's Molly. M-O-L-L-Y. She's very kind."],
        ["B", "How much are the lessons?"],
        ["M", "They're fifteen pounds a month."],
        ["B", "Fifteen. OK. What do I need to bring?"],
        ["M", "Your swimsuit, of course, and a towel. You can have a shower after the lesson."]
      ]
    },
    { // Part 3
      type: "matchpics",
      instr: "Paul is telling his mum what his friends want for their birthdays. What does each friend want? Listen and write a letter in each box. There is one example.",
      who: { W: "Mum", B: "Paul" },
      people: ["Anna", "Fred", "Lucy", "Matt", "Zoe", "Sam"],
      ex: "Anna",
      pics: {
        A: { pic: "📚", l: "books" }, B: { pic: "⛸️", l: "ice skates" }, C: { pic: "🎸", l: "guitar" },
        D: { pic: "🐇", l: "rabbit" }, E: { pic: "🚲", l: "bike" }, F: { pic: "📷", l: "camera" },
        G: { pic: "🪁", l: "kite" }, H: { pic: "🎮", l: "computer game" }
      },
      ans: { Anna: "D", Fred: "C", Lucy: "B", Matt: "G", Zoe: "F", Sam: "A" },
      script: [
        ["W", "Paul, what does Anna want for her birthday?"],
        ["B", "She wants a pet. She'd like a rabbit."],
        ["W", "And Fred? Does he want a bike?"],
        ["B", "He's got a bike. He wants a guitar. He wants to be in a band."],
        ["W", "What about Lucy?"],
        ["B", "She loves skating, so she wants some new ice skates."],
        ["W", "And Matt? A computer game?"],
        ["B", "His mum says he plays too many computer games. He wants a kite."],
        ["W", "What does Zoe want?"],
        ["B", "A camera. She wants to take photos of animals."],
        ["W", "And Sam?"],
        ["B", "Sam loves reading. He wants some books about dinosaurs."]
      ]
    },
    { // Part 4
      type: "mcqpics",
      instr: "Listen and tick the box. There is one example.",
      qs: [
        { q: "What's the weather like today?", who: { G: "Girl", M: "Dad" },
          o: [{ pic: "🌧️", l: "rainy" }, { pic: "🌬️", l: "windy" }, { pic: "❄️", l: "snowy" }], a: 1,
          script: [
            ["G", "Is it raining, Dad?"],
            ["M", "No, it stopped raining. But it's very windy now. Hold your hat!"]
          ] },
        { q: "Where's Grandpa?", who: { B: "Boy", W: "Mum" },
          o: [{ pic: "🪴", l: "in the garden" }, { pic: "🛏️", l: "upstairs" }, { pic: "🔦", l: "in the basement" }], a: 2,
          script: [
            ["B", "Mum, where's Grandpa? He isn't in the garden."],
            ["W", "He was upstairs, but now he's in the basement. He's looking for his old bike."]
          ] },
        { q: "How did Kim get to the party?", who: { G: "Girl", B: "Kim" },
          o: [{ pic: "🚶", l: "walked" }, { pic: "🚕", l: "taxi" }, { pic: "🚌", l: "bus" }], a: 1,
          script: [
            ["G", "Did you walk to the party, Kim?"],
            ["B", "No, it's too far. We wanted to take the bus, but it didn't come. So we took a taxi."]
          ] },
        { q: "What is Mum buying?", who: { W: "Mum", G: "Girl" },
          o: [{ pic: "🧀", l: "cheese" }, { pic: "🥚", l: "eggs" }, { pic: "🍝", l: "pasta" }], a: 0,
          script: [
            ["G", "Mum, are you buying eggs?"],
            ["W", "No, we've got lots of eggs. And we've got pasta. I'm just buying some cheese for the pizza."]
          ] },
        { q: "Which is Tom's T-shirt?", who: { W: "Woman", B: "Tom" },
          o: [{ pic: "🦁", l: "lion T-shirt" }, { pic: "🦈", l: "shark T-shirt" }, { pic: "⭐", l: "star T-shirt" }], a: 1,
          script: [
            ["W", "Is this your T-shirt, Tom? The one with the lion on it?"],
            ["B", "No, that's my brother's. Mine has got a shark on it."]
          ] }
      ]
    },
    { // Part 5
      type: "colour",
      instr: "Listen and colour and write. There is one example.",
      who: { M: "Man", G: "Girl" },
      scene: { bg: "beach", items: [
        { pic: "☀️", x: 90, y: 10, s: 1.4 },
        { id: "boat1", pic: "⛵", x: 30, y: 44, s: 1.4, lb: "the big boat" },
        { id: "boat2", pic: "⛵", x: 64, y: 46, s: .8, lb: "the small boat" },
        { id: "fish", pic: "🐟", x: 48, y: 54, lb: "the fish" },
        { id: "umbrella", pic: "⛱️", x: 18, y: 74, s: 1.7, lb: "the umbrella" },
        { id: "bucket", pic: "🪣", x: 54, y: 84, s: 1, lb: "the bucket" },
        { id: "shell", pic: "🐚", x: 74, y: 88, s: .8, lb: "the shell" },
        { id: "towel", pic: "🧺", x: 86, y: 74, s: 1, lb: "the basket" }
      ]},
      ex: { id: "boat1", c: "red" },
      tasks: [
        { id: "boat2", c: "orange", d: "the small boat" },
        { id: "fish", c: "purple", d: "the fish" },
        { id: "bucket", w: "SAND", d: "the bucket" },
        { id: "umbrella", c: "green", d: "the umbrella" },
        { id: "shell", c: "pink", d: "the shell" }
      ],
      script: [
        ["M", "Let's colour this picture of the beach."],
        ["G", "OK. What shall I colour first?"],
        ["M", "Can you see the big boat? Colour it red."],
        ["G", "Red. OK."],
        ["M", "Now the small boat. Colour that one orange."],
        ["G", "The small one? OK, orange."],
        ["M", "There's a fish jumping out of the water. Make it purple."],
        ["G", "A purple fish! That's funny."],
        ["M", "Now I'd like you to write something on the bucket."],
        ["G", "What shall I write?"],
        ["M", "Write 'sand'. S-A-N-D."],
        ["G", "OK, I've written it."],
        ["M", "Colour the umbrella blue. Oh, no, wait. Make it green."],
        ["G", "Green. OK."],
        ["M", "And last, colour the shell pink."],
        ["G", "Pink. Done!"]
      ]
    }
  ],

  // ================= SPEAKING =================
  sp: [
    { // Part 1
      type: "diff",
      instr: "Find the differences. The examiner talks about their picture. Tell the examiner how your picture is different.",
      scA: { bg: "park", items: [
        { pic: "☀️", x: 88, y: 12, s: 1.3 },
        { pic: "🌳", x: 14, y: 40, s: 2.4 }, { pic: "🐿️", x: 14, y: 34, s: .8 },
        { pic: "👧", p: "🪁", x: 46, y: 50, s: 1.3 },
        { pic: "🦆🦆", x: 76, y: 78, s: .9 },
        { pic: "🚲", x: 30, y: 84, s: 1.2 }
      ]},
      scB: { bg: "park", items: [
        { pic: "🌙", x: 88, y: 12, s: 1.3 },
        { pic: "🌳", x: 14, y: 40, s: 2.4 }, { pic: "🦉", x: 14, y: 34, s: .8 },
        { pic: "👦", p: "🪁", x: 46, y: 50, s: 1.3 },
        { pic: "🦆🦆🦆", x: 76, y: 78, s: .9 },
        { pic: "🛴", x: 30, y: 84, s: 1.2 }
      ]},
      lines: [
        { e: "In my picture, it's daytime. I can see the sun.", m: "In my picture, it's night. I can see the moon." },
        { e: "In my picture, there's a squirrel in the tree.", m: "In my picture, there's an owl in the tree." },
        { e: "In my picture, a girl is flying a kite.", m: "In my picture, a boy is flying a kite." },
        { e: "In my picture, there are two ducks.", m: "In my picture, there are three ducks." },
        { e: "In my picture, there's a bike.", m: "In my picture, there's a scooter." }
      ]
    },
    { // Part 2
      type: "story",
      instr: "These pictures tell a story. It's called 'The lost kitten'. Look at the pictures first. Then tell the story.",
      t: "The lost kitten",
      panels: [
        { s: "👧🌳🐈", bg: "garden", m: "Lily is in the garden. She can hear a kitten. It's in a tall tree." },
        { s: "👧👨🪜", bg: "garden", m: "Lily runs to get her dad. Dad brings a ladder." },
        { s: "👨🪜🐈", bg: "garden", m: "Dad climbs up the ladder and gets the kitten. The kitten is frightened." },
        { s: "👧🐈🥛", bg: "room", m: "In the end, Lily gives the kitten some milk. It's happy now." }
      ]
    },
    { // Part 3
      type: "oddone",
      instr: "Odd one out. Look at the pictures. Which one is different? Why?",
      sets: [
        { o: [{ pic: "✏️", l: "pencil" }, { pic: "🖊️", l: "pen" }, { pic: "🖍️", l: "crayon" }, { pic: "⚽", l: "ball" }], a: 3, m: "The ball is different. You can write with the others." },
        { o: [{ pic: "🐄", l: "cow" }, { pic: "🐑", l: "sheep" }, { pic: "🐐", l: "goat" }, { pic: "🦈", l: "shark" }], a: 3, m: "The shark is different. The others live on a farm." },
        { o: [{ pic: "☕", l: "tea" }, { pic: "🥛", l: "milk" }, { pic: "🧃", l: "juice" }, { pic: "🍞", l: "bread" }], a: 3, m: "The bread is different. You can drink the others." },
        { o: [{ pic: "🌧️", l: "rain" }, { pic: "❄️", l: "snow" }, { pic: "🌬️", l: "wind" }, { pic: "🚗", l: "car" }], a: 3, m: "The car is different. The others are kinds of weather." }
      ]
    },
    { // Part 4
      type: "personal",
      instr: "Now let's talk about your family.",
      qs: [
        { q: "How many people are there in your family?", m: "There are four people: my mum, my dad, my sister and me.", tip: "Nói số người và kể ra từng người." },
        { q: "What does your mum like doing?", m: "She likes cooking and reading books.", tip: "likes + V-ing." },
        { q: "Where did your family go last weekend?", m: "We went to my grandparents' house.", tip: "Câu hỏi quá khứ → went." },
        { q: "What do you and your family do on Sundays?", m: "We have a big lunch and then we go to the park.", tip: "Nói hai việc, nối bằng and then." }
      ]
    }
  ]
});
