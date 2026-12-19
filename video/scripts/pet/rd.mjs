// PET (B1 Preliminary for Schools) Reading lesson scripts. Each list item: [on-screen English, narration (English), Vietnamese subtitle].
export default [
  {
    id: "rd1", sk: "rd", n: 1, en: "Short messages and notices", vi: "Thông báo và tin nhắn ngắn", mock: "signs",
    intro: [
      ["Hello, and welcome to our PET lessons!", "Xin chào, và chào mừng em đến với các bài học PET!"],
      ["We'll begin with Reading, Part 1.", "Chúng ta bắt đầu với phần Đọc, Part 1."],
    ],
    look: [
      ["5 short texts", "There are five short texts: notices, messages, notes or emails.", "Có năm đoạn ngắn: thông báo, tin nhắn, ghi chú hoặc email."],
      ["Choose A, B or C", "For each one, you choose A, B or C.", "Với mỗi đoạn, em chọn A, B hoặc C."],
      ["What's the purpose?", "You need to understand the purpose: why did somebody write this?", "Em cần hiểu mục đích: người ta viết đoạn này để làm gì?"],
    ],
    steps: [
      ["Who wrote it? Who is it for?", "First, who wrote it, and who is it for?", "Đầu tiên, ai viết, và viết cho ai?"],
      ["Find the purpose", "Is the writer reminding, warning, offering, apologising or asking?", "Người viết đang nhắc nhở, cảnh báo, đề nghị, xin lỗi hay hỏi?"],
      ["Check each detail", "Read A, B and C, and compare every detail with the text.", "Đọc A, B và C, so từng chi tiết với đoạn văn."],
      ["One wrong detail = wrong answer", "If one detail is wrong, the whole answer is wrong.", "Nếu một chi tiết sai thì cả đáp án sai."],
    ],
    ex: {
      card: "From: Coach Reed\nUnless it's raining, tomorrow's training will be at the park, not in the gym.\n\nA  Training will be in the gym if the weather is bad.\nB  Training won't take place if it rains.\nC  Training is always at the park.",
      intro: ["Read this message from a coach.", "Đọc tin nhắn này của một huấn luyện viên."],
      think: [
        ["unless it's raining = if it isn't raining", "Unless it's raining means, if it isn't raining. Then they go to the park.", "Unless it's raining nghĩa là nếu trời không mưa. Khi đó họ tập ở công viên."],
        ["If it rains → the gym", "So if it rains, they use the gym, as usual.", "Vậy nếu trời mưa, họ tập trong phòng gym như mọi khi."],
      ],
      ans: ["A", "Bad weather means the gym. The answer is A.", "Thời tiết xấu thì tập trong phòng gym. Đáp án là A."],
    },
    traps: [
      ["unless · except · at least · no later than", "Small words change everything: unless, except, at least, no later than.", "Những từ nhỏ đổi cả nghĩa: unless, except, at least, no later than."],
      ["all · always · never", "Be careful with strong words, like all, always and never. They are often wrong.", "Cẩn thận với từ tuyệt đối như all, always và never. Chúng thường sai."],
    ],
    tips: [
      ["Say it in your own words", "Say the message in your own words before you choose.", "Hãy tự nói lại ý của đoạn trước khi chọn."],
      ["About one minute each", "Spend about one minute on each text. Save time for the long ones.", "Mỗi đoạn khoảng một phút. Để dành thời gian cho bài dài."],
    ],
    try: {
      q: "LIBRARY: Return books no later than Friday.\nNew books can't be borrowed until old ones are back.\n\nWhat should students do?", o: ["wait until after Friday to return their books", "borrow new books before Friday", "take back their old books if they want new ones"], a: 2,
      ask: ["Your turn. Read the notice. What should students do?", "Đến lượt em. Đọc thông báo. Học sinh nên làm gì?"],
      answer: ["The answer is C. You can't get new books until the old ones are back.", "Đáp án là C. Phải trả sách cũ thì mới được mượn sách mới."],
    },
    recap: ["Who wrote it, and why?", "One wrong detail makes it wrong.", "Watch for unless, except and at least."],
  },
  {
    id: "rd2", sk: "rd", n: 2, en: "Match people to texts", vi: "Nối 5 người với 8 bài giới thiệu", mock: "people8",
    intro: [
      ["Hi! This is PET Reading, Part 2.", "Chào em! Đây là phần Đọc PET, Part 2."],
      ["You find the perfect thing for five different people.", "Em tìm thứ phù hợp nhất cho năm người khác nhau."],
    ],
    look: [
      ["5 people", "First, you read about five people and what they want.", "Đầu tiên, em đọc về năm người và điều họ muốn."],
      ["8 short texts", "Then there are eight short texts, about courses, books or places, for example.", "Sau đó là tám đoạn ngắn, ví dụ về khóa học, sách hoặc địa điểm."],
      ["3 texts are extra", "You match each person to one text. Three texts are extra.", "Em nối mỗi người với một đoạn. Ba đoạn bị thừa."],
    ],
    steps: [
      ["Underline what each person needs", "Underline what each person needs. There are usually three things.", "Gạch chân điều mỗi người cần. Thường có ba yêu cầu."],
      ["Read the 8 texts quickly", "Read the eight texts quickly, and make a short note next to each.", "Đọc nhanh tám đoạn, ghi chú ngắn bên cạnh."],
      ["Find a text with all 3", "For each person, find the text that has all three things.", "Với mỗi người, tìm đoạn có đủ cả ba yêu cầu."],
      ["What's missing in the others?", "Check the close ones. What is missing?", "Kiểm tra các đoạn gần đúng. Chúng thiếu gì?"],
    ],
    ex: {
      card: "Leo wants to play music with other people. He has no instrument, and he's free on Sundays.\n\nA  Guitar lessons, one to one. Sundays. Guitars provided.\nB  Drum group, Sundays at ten. We lend you a drum!\nC  City Orchestra, Sundays. Bring your own instrument.",
      intro: ["Let's help Leo choose.", "Cùng giúp Leo chọn nhé."],
      think: [
        ["with others · no instrument · Sundays", "Leo needs three things: other people, an instrument to use, and Sundays.", "Leo cần ba điều: chơi cùng người khác, có nhạc cụ để dùng và vào Chủ nhật."],
        ["A: alone ✗   C: own instrument ✗", "In A, he's alone with the teacher. In C, he needs his own instrument.", "Ở A, bạn ấy học một mình với giáo viên. Ở C, phải tự mang nhạc cụ."],
      ],
      ans: ["B", "B has all three. The answer is B.", "B có đủ cả ba. Đáp án là B."],
    },
    traps: [
      ["2 out of 3 is not enough", "Two out of three is not enough. That's the trap!", "Đúng hai trên ba là chưa đủ. Đó chính là bẫy!"],
      ["The same word isn't proof", "The right text often uses different words. Beginner can be, never tried before.", "Đoạn đúng thường dùng từ khác. Beginner có thể viết thành never tried before."],
    ],
    tips: [
      ["Start with the easiest person", "Start with the easiest person. Then you have fewer texts to check.", "Bắt đầu với người dễ nhất. Sau đó em còn ít đoạn phải xét hơn."],
      ["Make a small table", "Use ticks and crosses for each thing a person wants.", "Dùng dấu tích và dấu chéo cho từng yêu cầu."],
    ],
    try: {
      q: "Zoe wants a short book that will make her laugh.\nWhich book is best for her?", o: ["A funny story told in 600 pages.", "Ninety pages of pure fun. I couldn't stop giggling!", "A quick, sad tale you can finish in an hour."], a: 1,
      ask: ["Your turn. Which book is best for Zoe?", "Đến lượt em. Cuốn sách nào hợp với Zoe nhất?"],
      answer: ["The answer is B. Ninety pages is short, and giggling means laughing.", "Đáp án là B. Chín mươi trang là ngắn, và giggling nghĩa là cười khúc khích."],
    },
    recap: ["Underline 3 things for each person.", "The text must have all 3.", "Start with the easiest person."],
  },
  {
    id: "rd3", sk: "rd", n: 3, en: "Read a long text", vi: "Bài đọc dài, chọn A, B, C, D", mock: "article4",
    intro: [
      ["Hello! Today we're looking at PET Reading, Part 3.", "Xin chào! Hôm nay ta tìm hiểu phần Đọc PET, Part 3."],
      ["Here you read about somebody's experience and opinions.", "Ở đây em đọc về trải nghiệm và ý kiến của một người."],
    ],
    look: [
      ["1 long text", "You read one long text. Often, a person tells their own story.", "Em đọc một bài dài. Thường là một người kể chuyện của mình."],
      ["5 questions: A, B, C or D", "There are five questions, and now there are four choices.", "Có năm câu hỏi, và giờ có bốn lựa chọn."],
      ["The last question: the whole text", "The last question is often about the whole text.", "Câu cuối thường hỏi về ý của cả bài."],
    ],
    steps: [
      ["Read for the story", "Read the whole text once. Who is it about? What changed?", "Đọc cả bài một lần. Kể về ai? Điều gì đã thay đổi?"],
      ["Cover A, B, C, D", "Read the question, but cover the four answers.", "Đọc câu hỏi, nhưng che bốn lựa chọn lại."],
      ["Find it and answer it", "Find the right lines, and answer in your own words.", "Tìm đúng chỗ trong bài và tự trả lời."],
      ["Now choose", "Now uncover the answers, and choose the closest one.", "Giờ mở các lựa chọn ra và chọn câu gần nhất."],
    ],
    ex: {
      card: "\"Everyone warned me that the desert would be lonely. In fact, I'd never talked to so many strangers in my life.\"\n\nWhat surprised the writer?\nA  how hot it was      B  how friendly people were\nC  how lonely she felt      D  how far it was",
      intro: ["Here's a short example.", "Đây là một ví dụ ngắn."],
      think: [
        ["Everyone warned me… = other people's idea", "Lonely is what other people said. It isn't the writer's experience.", "Lonely là điều người khác nói, không phải trải nghiệm của người viết."],
        ["In fact → the real answer", "After, in fact, we get the truth: she talked to lots of people.", "Sau in fact là sự thật: cô ấy nói chuyện với rất nhiều người."],
      ],
      ans: ["B  how friendly people were", "So the people surprised her. The answer is B.", "Vậy con người ở đó làm cô ấy bất ngờ. Đáp án là B."],
    },
    traps: [
      ["Somebody else's opinion", "Be careful! Is it the writer's opinion, or somebody else's?", "Cẩn thận! Đó là ý của người viết hay của người khác?"],
      ["True in life, not in the text", "An answer can be true in real life, but the text doesn't say it.", "Một đáp án có thể đúng ngoài đời, nhưng bài không hề nói."],
    ],
    tips: [
      ["Do the last question last", "Do the question about the whole text last.", "Làm câu hỏi về cả bài sau cùng."],
      ["Look for but, in fact, actually", "The important idea often comes after but, in fact or actually.", "Ý quan trọng thường đến sau but, in fact hoặc actually."],
    ],
    try: {
      q: "\"I'd love to say I trained hard for the race. The truth is, I bought new shoes and hoped for the best.\"\nWhat is the writer saying?", o: ["I didn't prepare properly.", "My shoes were a bad choice.", "I trained more than other people."], a: 0,
      ask: ["Your turn. What is the writer really saying?", "Đến lượt em. Người viết thật sự muốn nói gì?"],
      answer: ["The answer is A. I'd love to say, means it isn't true.", "Đáp án là A. I'd love to say… nghĩa là điều đó không đúng."],
    },
    recap: ["Cover the answers first.", "Whose opinion is it?", "Look after but, in fact, actually."],
  },
  {
    id: "rd4", sk: "rd", n: 4, en: "Put the sentences back", vi: "Điền câu vào bài", mock: "gapped",
    intro: [
      ["Hi there! This is PET Reading, Part 4.", "Chào em! Đây là phần Đọc PET, Part 4."],
      ["It's like a puzzle, and the clues are small words.", "Phần này giống trò xếp hình, và manh mối là những từ nhỏ."],
    ],
    look: [
      ["A text with 5 gaps", "Five sentences are missing from a text.", "Một bài đọc bị thiếu năm câu."],
      ["8 sentences: A to H", "You get eight sentences, from A to H.", "Em có tám câu, từ A đến H."],
      ["3 sentences are extra", "You use five of them. Three are extra.", "Em dùng năm câu. Ba câu bị thừa."],
    ],
    steps: [
      ["Read the text without the gaps", "Read the whole text first, and jump over the gaps.", "Đọc cả bài trước, bỏ qua các chỗ trống."],
      ["Look before and after", "Read the sentence before the gap, and the sentence after it.", "Đọc câu ngay trước và ngay sau chỗ trống."],
      ["Find the link words", "Look for link words: this, they, it, however, another, instead.", "Tìm từ nối: this, they, it, however, another, instead."],
      ["Read all three together", "Put your sentence in, and read all three sentences together.", "Đặt câu vào rồi đọc liền cả ba câu."],
    ],
    ex: {
      card: "My uncle keeps bees on his roof. ____ He gives most of it to his neighbours.\n\nA  They are afraid of the insects.\nB  Last year they made thirty kilos of honey.\nC  He bought the house ten years ago.",
      intro: ["Look at this small puzzle.", "Nhìn câu đố nhỏ này."],
      think: [
        ["most of it → what is it?", "After the gap we read, most of it. What is it?", "Sau chỗ trống có most of it. It là cái gì?"],
        ["it = honey", "It must be something you can give away. Honey!", "It phải là thứ có thể đem cho. Mật ong!"],
      ],
      ans: ["B", "They, means the bees. It, means the honey. The answer is B.", "They là đàn ong. It là mật ong. Đáp án là B."],
    },
    traps: [
      ["The right topic, the wrong link", "A sentence can have the right topic, but the wrong link word.", "Một câu có thể đúng chủ đề nhưng sai từ nối."],
      ["Only reading one side", "Don't look only before the gap. The clue is often after it.", "Đừng chỉ nhìn phía trước. Manh mối thường nằm phía sau."],
    ],
    tips: [
      ["Ask: who are they? what is it?", "Every time you see they, it or this, ask: who, or what?", "Mỗi khi thấy they, it hay this, hãy hỏi: ai, hay cái gì?"],
      ["Change your mind", "If a sentence fits better later, change your answer.", "Nếu một câu hợp hơn ở chỗ sau, hãy đổi đáp án."],
    ],
    try: {
      q: "The museum was closed when we arrived. ____\nIt turned out to be the best part of the day.", o: ["The tickets were very expensive.", "It opens at nine every morning.", "So we went for a walk by the river instead."], a: 2,
      ask: ["Your turn. Which sentence goes in the gap?", "Đến lượt em. Câu nào hợp với chỗ trống?"],
      answer: ["The answer is C. The walk was the best part of the day.", "Đáp án là C. Chuyến đi dạo là phần vui nhất trong ngày."],
    },
    recap: ["Read before AND after the gap.", "They? It? This? Ask who or what.", "Read all three sentences together."],
  },
  {
    id: "rd5", sk: "rd", n: 5, en: "Choose the right word", vi: "Chọn từ đúng (A, B, C, D)", mock: "abcd",
    intro: [
      ["Hello! Let's study PET Reading, Part 5.", "Xin chào! Cùng học phần Đọc PET, Part 5."],
      ["It tests vocabulary: four words, and one right answer.", "Phần này kiểm tra từ vựng: bốn từ, một đáp án đúng."],
    ],
    look: [
      ["A short text with 6 gaps", "There is a short text with six gaps.", "Có một bài ngắn với sáu chỗ trống."],
      ["4 choices for each gap", "Each gap has four choices: A, B, C and D.", "Mỗi chỗ trống có bốn lựa chọn: A, B, C và D."],
      ["Close meanings", "The words are close in meaning, so grammar and partners matter.", "Các từ gần nghĩa nhau, nên phải xem ngữ pháp và từ đi kèm."],
    ],
    steps: [
      ["Read it all for the topic", "Read the whole text to understand the topic.", "Đọc cả bài để hiểu chủ đề."],
      ["Look at what follows the gap", "Look after the gap. Is there a preposition, an object, or to?", "Nhìn phía sau chỗ trống. Có giới từ, tân ngữ hay to không?"],
      ["Cross out what can't fit", "Cross out the words that can't go with it.", "Gạch những từ không thể đi cùng."],
      ["Choose by meaning", "Now choose by meaning, and read the sentence again.", "Giờ chọn theo nghĩa, rồi đọc lại câu."],
    ],
    ex: {
      card: "Maria ____ me to enter the competition. She said I was good enough.\nA  suggested     B  encouraged     C  made     D  said",
      intro: ["Let's try one together.", "Cùng làm thử một câu."],
      think: [
        ["____ me to enter", "The pattern is: verb, me, to do something.", "Cấu trúc là: động từ + me + to + động từ."],
        ["suggest ✗   make ✗   say ✗", "We can't say, suggest me to, make me to, or say me to.", "Ta không nói suggest me to, make me to hay say me to."],
      ],
      ans: ["B  encouraged", "Encourage somebody to do something. The answer is B.", "Encourage somebody to do something. Đáp án là B."],
    },
    traps: [
      ["It sounds right in Vietnamese", "All four can sound right in Vietnamese. Check the pattern in English.", "Cả bốn từ dịch ra đều xuôi. Hãy kiểm tra cấu trúc trong tiếng Anh."],
      ["remind / remember · rise / raise", "Learn pairs that look similar: remind and remember, rise and raise.", "Học các cặp dễ nhầm: remind và remember, rise và raise."],
    ],
    tips: [
      ["Write patterns, not just words", "In your notebook, write the pattern: depend on, good at, stop somebody from.", "Trong vở, hãy ghi cả cấu trúc: depend on, good at, stop somebody from."],
      ["Learn phrasal verbs", "Learn common phrasal verbs, like give up, put off and run out of.", "Học các cụm động từ thông dụng như give up, put off và run out of."],
    ],
    try: {
      q: "The match was ____ off because of the snow.", o: ["called", "taken", "turned", "gone"], a: 0,
      ask: ["Your turn. Which word is right?", "Đến lượt em. Từ nào đúng?"],
      answer: ["The answer is A. Call off means cancel.", "Đáp án là A. Call off nghĩa là hủy."],
    },
    recap: ["Look at what follows the gap.", "Cross out words that can't fit.", "Learn patterns, not just words."],
  },
  {
    id: "rd6", sk: "rd", n: 6, en: "Write one word", vi: "Điền một từ vào mỗi chỗ trống", mock: "onegap",
    intro: [
      ["Hi! This is the last reading part: PET Reading, Part 6.", "Chào em! Đây là phần Đọc cuối cùng: Part 6."],
      ["It's all about grammar, and you write the answers yourself.", "Phần này kiểm tra ngữ pháp, và em tự viết đáp án."],
    ],
    look: [
      ["A text with 6 gaps", "There is a short text with six gaps.", "Có một bài ngắn với sáu chỗ trống."],
      ["No choices!", "There are no choices. You think of the word.", "Không có lựa chọn sẵn. Em tự nghĩ ra từ."],
      ["One word only", "Write one word in each gap.", "Mỗi chỗ trống chỉ viết một từ."],
    ],
    steps: [
      ["Read for the meaning", "Read the whole text for the meaning first.", "Đọc cả bài để hiểu nghĩa trước."],
      ["What type of word?", "Is it a preposition, an article, a linking word, or part of a verb?", "Đó là giới từ, mạo từ, từ nối hay một phần của động từ?"],
      ["Look at the whole sentence", "Look at the whole sentence. The clue can be far away.", "Nhìn cả câu. Manh mối có thể ở khá xa."],
      ["Read it again and check", "Read the sentence with your word, and check the spelling.", "Đọc lại câu với từ của em và kiểm tra chính tả."],
    ],
    ex: {
      card: "It was ____ a cold day that nobody wanted to swim.\nThe girl ____ bike was stolen has just found it.",
      intro: ["Here are two sentences.", "Đây là hai câu."],
      think: [
        ["____ a cold day that…", "In the first one, we see, a cold day, and then, that. The pattern is, such a, that.", "Ở câu đầu có a cold day rồi đến that. Cấu trúc là such a… that."],
        ["The girl ____ bike", "In the second one, the bike belongs to the girl. We need, whose.", "Ở câu hai, chiếc xe là của cô bé. Ta cần whose."],
      ],
      ans: ["such · whose", "The answers are, such, and, whose.", "Đáp án là such và whose."],
    },
    traps: [
      ["A word with a big meaning", "Don't write a noun or an adjective if the gap needs a grammar word.", "Đừng viết danh từ hay tính từ nếu chỗ đó cần từ ngữ pháp."],
      ["has or have? was or were?", "Check the subject. Is it one, or more than one?", "Kiểm tra chủ ngữ. Số ít hay số nhiều?"],
    ],
    tips: [
      ["Learn the usual answers", "These come up again and again: who, which, if, so, such, than, been, as.", "Những từ này gặp rất nhiều: who, which, if, so, such, than, been, as."],
      ["More than one answer can be right", "Sometimes two words are possible. Write only one of them.", "Đôi khi có hai từ đều đúng. Em chỉ viết một từ thôi."],
    ],
    try: {
      q: "This is the best film I have ____ seen.", o: ["never", "ever", "yet"], a: 1,
      ask: ["Your turn. Which word is missing?", "Đến lượt em. Còn thiếu từ nào?"],
      answer: ["The answer is B. The best film I have ever seen.", "Đáp án là B. The best film I have ever seen."],
    },
    recap: ["What type of word is missing?", "The clue can be far away.", "Write only ONE word."],
  },
];
