// Movers Listening lesson scripts. dlg lines: [speaker M/W/B/G, English line, Vietnamese subtitle].
export default [
  {
    id: "ls1", sk: "ls", n: 1, en: "Listen and draw lines", vi: "Nghe và nối tên", mock: "names",
    intro: [
      ["Hello! Today we will learn Listening, Part 1.", "Xin chào! Hôm nay chúng ta học phần Nghe, Part 1."],
      ["You listen and find people in a picture.", "Em nghe và tìm người trong tranh."],
    ],
    look: [
      ["A picture with people", "There is a big picture with lots of people.", "Có một bức tranh lớn với nhiều người."],
      ["Names around the picture", "There are names around the picture.", "Xung quanh bức tranh có các tên."],
      ["Draw 5 lines", "You listen and draw five lines from the names to the people. One name is extra.", "Em nghe và nối năm tên với năm người. Có một tên bị thừa."],
    ],
    steps: [
      ["Look before you listen", "Before you listen, look at the people. What are they doing? What are they wearing?", "Trước khi nghe, nhìn mọi người. Họ đang làm gì? Họ mặc gì?"],
      ["Read the names", "Read the names. Is it a boy's name or a girl's name?", "Đọc các tên. Đó là tên con trai hay con gái?"],
      ["Listen for describing words", "Listen for words like, the man with a beard, or, the girl who's skipping.", "Nghe những cụm như: người đàn ông có râu, hay cô bé đang nhảy dây."],
      ["Check the second time", "You hear everything twice. Use the second time to check.", "Em được nghe hai lần. Dùng lần thứ hai để kiểm tra."],
    ],
    ex: {
      dlg: [["G", "Who's the man with the beard?", "Người đàn ông có râu là ai thế?"], ["M", "That's Fred. He's reading a newspaper.", "Đó là Fred. Ông ấy đang đọc báo."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["Key words: man + beard", "The key words are, man, and beard.", "Từ khóa là man và beard, người đàn ông và bộ râu."],
        ["Name: Fred", "The name is Fred. He's reading a newspaper.", "Tên là Fred. Ông ấy đang đọc báo."],
      ],
      ans: ["Fred → the man with a beard", "So we draw a line from Fred to the man with the beard.", "Vậy ta nối Fred với người đàn ông có râu."],
    },
    traps: [
      ["A name that isn't there", "Sometimes they say a name, and then say that person isn't there.", "Đôi khi họ nói một tên, rồi nói người đó không có ở đó."],
      ["Two people look the same", "Two people can look the same. Listen for the small difference.", "Hai người có thể trông giống nhau. Hãy nghe điểm khác nhỏ."],
    ],
    tips: [
      ["Learn describing words", "Learn words like beard, moustache, curly and straight.", "Học các từ như râu, ria mép, tóc xoăn và tóc thẳng."],
      ["Learn ing verbs", "Learn verbs like holding, carrying, wearing and climbing.", "Học các động từ như holding, carrying, wearing và climbing."],
    ],
    try: {
      q: "Who is Jane?", o: ["the girl with curly hair", "the girl on the swing", "the girl who's skipping"], a: 1,
      dlg: [["B", "Is Jane the girl with curly hair?", "Jane có phải cô bé tóc xoăn không?"], ["W", "No, Jane's got straight hair. She's the one on the swing.", "Không, Jane tóc thẳng. Bạn ấy là người đang chơi xích đu."]],
      ask: ["Your turn. Listen. Who is Jane?", "Đến lượt em. Hãy nghe. Jane là ai?"],
      answer: ["The answer is B. Jane is the girl on the swing.", "Đáp án là B. Jane là cô bé đang chơi xích đu."],
    },
    recap: ["Look at the people before you listen.", "Listen for: the man with…, the girl who's…", "Check the second time."],
  },
  {
    id: "ls2", sk: "ls", n: 2, en: "Listen and write", vi: "Nghe và điền thông tin", mock: "form",
    intro: [
      ["Hi! This lesson is about Listening, Part 2.", "Chào các em! Bài này nói về phần Nghe, Part 2."],
      ["You listen and write words or numbers.", "Em nghe và viết từ hoặc số."],
    ],
    look: [
      ["A form with 5 gaps", "There is a form or some notes with five gaps.", "Có một tờ ghi chú hoặc biểu mẫu với năm chỗ trống."],
      ["Write a word or a number", "You write one word or a number in each gap.", "Em viết một từ hoặc một số vào mỗi chỗ trống."],
      ["Names are spelt", "Sometimes a name is spelt, letter by letter.", "Đôi khi tên được đánh vần từng chữ cái."],
    ],
    steps: [
      ["Read the form first", "First, read the form. Do you need a number, a name or a word?", "Đầu tiên, đọc biểu mẫu. Cần số, tên hay một từ?"],
      ["Write each letter", "When you hear a name spelt, write each letter.", "Khi nghe đánh vần tên, viết từng chữ cái."],
      ["Listen to the end", "People sometimes change the number. Write the last one.", "Người nói đôi khi đổi số. Hãy viết số cuối cùng."],
      ["Check your spelling", "The second time, check your spelling.", "Lần nghe thứ hai, kiểm tra chính tả."],
    ],
    ex: {
      card: "Teacher's name: Mr ________",
      dlg: [["W", "What's your teacher's name?", "Thầy giáo của con tên là gì?"], ["B", "Mr Lake. That's L, A, K, E.", "Thầy Lake. Đánh vần là L, A, K, E."]],
      intro: ["Listen to this example.", "Hãy nghe ví dụ này."],
      think: [
        ["The name is spelt", "The boy spells the name: L, A, K, E.", "Cậu bé đánh vần tên: L, A, K, E."],
      ],
      ans: ["Lake", "So we write, Lake.", "Vậy ta viết Lake."],
    },
    traps: [
      ["13 or 30? 14 or 40?", "Thirteen and thirty sound similar. Listen carefully.", "Mười ba và ba mươi nghe giống nhau. Hãy nghe kỹ."],
      ["The first number", "Don't write the first number if they change it.", "Đừng viết số đầu tiên nếu người nói sửa lại."],
    ],
    tips: [
      ["Practise the alphabet", "Practise the alphabet, especially A, E and I, and G and J.", "Luyện bảng chữ cái, nhất là A, E, I và G, J."],
      ["Practise numbers and days", "Practise numbers to one hundred and the days of the week.", "Luyện số đến một trăm và các ngày trong tuần."],
    ],
    try: {
      q: "How old is the cousin?", o: ["13", "14", "40"], a: 1,
      dlg: [["G", "How old is your cousin?", "Em họ của bạn bao nhiêu tuổi?"], ["B", "She's thirteen. No, sorry, she's fourteen now.", "Em ấy mười ba tuổi. À không, xin lỗi, giờ em ấy mười bốn tuổi rồi."]],
      ask: ["Your turn. Listen. How old is the cousin?", "Đến lượt em. Hãy nghe. Em họ bao nhiêu tuổi?"],
      answer: ["The answer is B, fourteen. The boy changed the number.", "Đáp án là B, mười bốn. Cậu bé đã sửa lại con số."],
    },
    recap: ["Read the form before you listen.", "Write each letter of a name.", "Write the last number you hear."],
  },
  {
    id: "ls3", sk: "ls", n: 3, en: "Listen and match the pictures", vi: "Nghe và nối tranh", mock: "match",
    intro: [
      ["Hello! Today we will learn Listening, Part 3.", "Xin chào! Hôm nay chúng ta học phần Nghe, Part 3."],
      ["You match people with pictures.", "Em nối người với tranh."],
    ],
    look: [
      ["A list of people", "There is a list of people's names.", "Có một danh sách tên người."],
      ["Pictures A to H", "There are pictures with letters, A to H.", "Có các tranh đánh chữ cái từ A đến H."],
      ["Write a letter", "You listen and write a letter next to each name. Some pictures are extra.", "Em nghe và viết chữ cái cạnh mỗi tên. Có tranh bị thừa."],
    ],
    steps: [
      ["Name the pictures", "Look at all the pictures. Say their names in English.", "Nhìn tất cả tranh. Nói tên chúng bằng tiếng Anh."],
      ["Read the question", "Read the first sentence. What is the question about?", "Đọc câu đầu tiên. Câu hỏi nói về điều gì?"],
      ["Listen to the end", "They talk about more than one picture. Listen to the end.", "Họ nói về nhiều hơn một tranh. Hãy nghe đến hết."],
      ["Listen after but", "The answer often comes after, but.", "Đáp án thường đến sau từ but."],
    ],
    ex: {
      dlg: [["W", "What did Grandma give Tom?", "Bà đã tặng Tom cái gì?"], ["B", "She wanted to give him a ball, but he's got lots of balls. So she gave him a comic.", "Bà muốn tặng bạn ấy quả bóng, nhưng bạn ấy có nhiều bóng rồi. Nên bà tặng bạn ấy truyện tranh."]],
      intro: ["Let's listen.", "Cùng nghe nhé."],
      think: [
        ["A ball → but…", "First we hear, a ball. But then we hear, but.", "Đầu tiên ta nghe a ball. Nhưng sau đó có từ but."],
        ["The present: a comic", "In the end, Grandma gave Tom a comic.", "Cuối cùng, bà tặng Tom một cuốn truyện tranh."],
      ],
      ans: ["Tom → the comic", "So we write the letter of the comic next to Tom.", "Vậy ta viết chữ cái của tranh truyện tranh cạnh tên Tom."],
    },
    traps: [
      ["The first thing you hear", "The first thing you hear is often not the answer.", "Thứ em nghe đầu tiên thường không phải đáp án."],
      ["Stopping too early", "Don't stop listening after the first picture.", "Đừng ngừng nghe sau khi nghe tranh đầu tiên."],
    ],
    tips: [
      ["Cross out used pictures", "Cross out the pictures you have used.", "Gạch bỏ những tranh đã dùng."],
      ["Missed one? Go on", "If you miss one, go on. You can hear it again.", "Nếu lỡ một câu, cứ nghe tiếp. Em sẽ được nghe lại."],
    ],
    try: {
      q: "Where did Sally go?", o: ["the cinema", "the library", "the park"], a: 1,
      dlg: [["G", "Where did Sally go on Saturday?", "Thứ Bảy Sally đã đi đâu?"], ["M", "She wanted to go to the cinema, but it was closed. So she went to the library.", "Bạn ấy muốn đi xem phim, nhưng rạp đóng cửa. Nên bạn ấy đến thư viện."]],
      ask: ["Your turn. Listen. Where did Sally go?", "Đến lượt em. Hãy nghe. Sally đã đi đâu?"],
      answer: ["The answer is B, the library. The cinema was closed.", "Đáp án là B, thư viện. Rạp phim đóng cửa."],
    },
    recap: ["Name the pictures first.", "Listen to the end.", "The answer often comes after but."],
  },
  {
    id: "ls4", sk: "ls", n: 4, en: "Listen and tick the box", vi: "Nghe và chọn tranh A, B, C", mock: "abcpics",
    intro: [
      ["Hi! This lesson is about Listening, Part 4.", "Chào các em! Bài này nói về phần Nghe, Part 4."],
      ["You listen and choose a picture.", "Em nghe và chọn một bức tranh."],
    ],
    look: [
      ["5 questions", "There are five questions.", "Có năm câu hỏi."],
      ["3 pictures each", "Each question has three pictures: A, B and C.", "Mỗi câu có ba tranh: A, B và C."],
      ["Tick the right one", "You listen to a short conversation and tick the right picture.", "Em nghe một đoạn hội thoại ngắn và đánh dấu tranh đúng."],
    ],
    steps: [
      ["Read the question first", "Read the question and look at the three pictures before you listen.", "Đọc câu hỏi và nhìn ba tranh trước khi nghe."],
      ["What's different?", "Think: how are the pictures different?", "Nghĩ xem: các tranh khác nhau ở điểm nào?"],
      ["All 3 are in the talk", "Often you hear about all three things. Which one answers the question?", "Thường em sẽ nghe cả ba thứ. Thứ nào trả lời đúng câu hỏi?"],
    ],
    ex: {
      card: "What's the weather like now?   A sunny   B cloudy   C rainy",
      dlg: [["G", "What's the weather like at the beach today?", "Hôm nay thời tiết ở biển thế nào ạ?"], ["M", "It was sunny this morning, but now it's cloudy. It isn't raining.", "Sáng nay trời nắng, nhưng giờ thì nhiều mây. Trời không mưa."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["Sunny was this morning", "Sunny was this morning. The question is about now.", "Nắng là buổi sáng. Câu hỏi là về bây giờ."],
        ["It isn't raining", "He says, it isn't raining. So not C.", "Ông ấy nói trời không mưa. Vậy không phải C."],
      ],
      ans: ["B  cloudy", "Now it's cloudy. The answer is B.", "Bây giờ trời nhiều mây. Đáp án là B."],
    },
    traps: [
      ["The first word you hear", "Don't choose the first thing you hear.", "Đừng chọn thứ em nghe thấy đầu tiên."],
      ["not, isn't, didn't", "Listen for small words like not, isn't and didn't.", "Nghe kỹ những từ nhỏ như not, isn't và didn't."],
    ],
    tips: [
      ["Underline the question word", "Underline the question word: what, where, when, which.", "Gạch chân từ để hỏi: what, where, when, which."],
      ["Practise times and places", "Practise times, like half past two, and place words, like under and behind.", "Luyện giờ, như hai giờ rưỡi, và từ chỉ vị trí như under và behind."],
    ],
    try: {
      q: "What did Mum have for lunch?", o: ["pasta", "soup", "a sandwich"], a: 1,
      dlg: [["B", "What did you have for lunch, Mum?", "Mẹ ăn trưa món gì ạ?"], ["W", "I wanted pasta, but there wasn't any. So I had soup.", "Mẹ muốn ăn mì Ý, nhưng hết rồi. Nên mẹ ăn súp."]],
      ask: ["Your turn. Listen. What did Mum have for lunch?", "Đến lượt em. Hãy nghe. Mẹ đã ăn gì?"],
      answer: ["The answer is B, soup. There wasn't any pasta.", "Đáp án là B, súp. Không còn mì Ý."],
    },
    recap: ["Read the question and look at A, B, C.", "You often hear all three things.", "Listen for not and but."],
  },
  {
    id: "ls5", sk: "ls", n: 5, en: "Listen, colour and write", vi: "Nghe, tô màu và viết", mock: "colour",
    intro: [
      ["Hello! This is the last listening part: Part 5.", "Xin chào! Đây là phần Nghe cuối cùng: Part 5."],
      ["You colour and write.", "Em tô màu và viết chữ."],
    ],
    look: [
      ["A picture", "There is a picture. One thing is already coloured.", "Có một bức tranh. Một đồ vật đã được tô màu sẵn."],
      ["Colour some things", "You listen and colour some things.", "Em nghe và tô màu một số đồ vật."],
      ["Write one word", "You also write a word on the picture.", "Em cũng viết một từ lên bức tranh."],
    ],
    steps: [
      ["Find things that are the same", "Look for things that are the same, like two birds or two balls.", "Tìm những thứ giống nhau, như hai con chim hay hai quả bóng."],
      ["Listen for the place", "Listen for the place: the bird in the tree, or the bird on the roof.", "Nghe vị trí: con chim trên cây hay con chim trên mái nhà."],
      ["Wait for the last colour", "Sometimes they change the colour. Use the last colour.", "Đôi khi người nói đổi màu. Hãy dùng màu sau cùng."],
      ["Write the word", "Write the word exactly as they spell it.", "Viết đúng từ theo cách người nói đánh vần."],
    ],
    ex: {
      dlg: [["W", "Can you see the two fish?", "Con có thấy hai con cá không?"], ["B", "Yes. One is in the water and one is in the boat.", "Có ạ. Một con ở dưới nước, một con ở trên thuyền."], ["W", "Colour the fish in the boat. Make it orange.", "Tô con cá trên thuyền nhé. Tô màu cam."]],
      intro: ["Let's listen.", "Cùng nghe nhé."],
      think: [
        ["Two fish → listen for the place", "There are two fish, so we listen for the place.", "Có hai con cá, nên ta nghe vị trí."],
        ["In the boat → orange", "The fish in the boat is orange.", "Con cá trên thuyền tô màu cam."],
      ],
      ans: ["the fish in the boat → orange", "So we colour the fish in the boat orange.", "Vậy ta tô con cá trên thuyền màu cam."],
    },
    traps: [
      ["The wrong one of two", "Don't colour the wrong one when there are two.", "Đừng tô nhầm khi có hai đồ vật giống nhau."],
      ["The first colour", "If they change the colour, don't use the first one.", "Nếu người nói đổi màu, đừng dùng màu đầu tiên."],
    ],
    tips: [
      ["Bring your pencils", "Bring colouring pencils: red, blue, green, yellow, orange, purple, pink, brown, grey and black.", "Mang bút chì màu: đỏ, xanh dương, xanh lá, vàng, cam, tím, hồng, nâu, xám và đen."],
      ["A small dot is OK", "In the exam, a small dot of colour is OK.", "Trong phòng thi, chỉ cần chấm một chấm màu nhỏ."],
    ],
    try: {
      q: "What colour is the kite?", o: ["blue", "yellow", "green"], a: 1,
      dlg: [["M", "Colour the kite. Make it blue. No, wait. Make it yellow.", "Tô con diều nhé. Tô màu xanh dương. À không, chờ chút. Tô màu vàng."]],
      ask: ["Your turn. Listen. What colour is the kite?", "Đến lượt em. Hãy nghe. Con diều màu gì?"],
      answer: ["The answer is B, yellow. He changed the colour.", "Đáp án là B, màu vàng. Ông ấy đã đổi màu."],
    },
    recap: ["Two the same? Listen for the place.", "Use the last colour you hear.", "Write the word they spell."],
  },
];
