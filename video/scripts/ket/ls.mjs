// KET Listening lesson scripts. dlg lines: [speaker M/W/B/G, English line, Vietnamese subtitle].
export default [
  {
    id: "ls1", sk: "ls", n: 1, en: "Listen and choose a picture", vi: "Nghe và chọn tranh", mock: "abcpics",
    intro: [
      ["Hello! Welcome to KET Listening, Part 1.", "Xin chào! Chào mừng em đến với phần Nghe KET, Part 1."],
      ["You listen to short talks and choose a picture.", "Em nghe các đoạn ngắn và chọn một bức tranh."],
    ],
    look: [
      ["5 questions", "There are five short conversations, and one question for each.", "Có năm đoạn hội thoại ngắn, mỗi đoạn một câu hỏi."],
      ["3 pictures: A, B, C", "Each question has three pictures. Only one is right.", "Mỗi câu có ba tranh. Chỉ một tranh đúng."],
      ["You hear it twice", "You hear everything twice. That's true for every listening part.", "Em được nghe hai lần. Phần Nghe nào cũng vậy."],
    ],
    steps: [
      ["Underline the key word", "Read the question, and underline the key word: where, when, who, or yesterday.", "Đọc câu hỏi và gạch chân từ khóa: where, when, who hay yesterday."],
      ["Say the pictures in English", "Look at the pictures, and say the words in English in your head.", "Nhìn các tranh và nói thầm tên chúng bằng tiếng Anh."],
      ["First time: cross out", "The first time you listen, cross out the wrong pictures.", "Lần nghe đầu, gạch bỏ những tranh sai."],
      ["Second time: check", "The second time, check your answer with the question.", "Lần nghe thứ hai, đối chiếu đáp án với câu hỏi."],
    ],
    ex: {
      card: "What will they buy for Dad?     A  a hat     B  a book     C  a cup",
      dlg: [["G", "Shall we get Dad a hat for his birthday?", "Mình mua mũ tặng sinh nhật bố nhé?"], ["B", "He's got three! And he never finishes a book. What about a nice cup for his coffee?", "Bố có ba cái rồi! Và bố chẳng bao giờ đọc hết cuốn sách nào. Hay là một cái cốc đẹp để uống cà phê?"], ["G", "Perfect!", "Tuyệt vời!"]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["hat ✗   book ✗", "We hear hat and book, but there's a problem with both of them.", "Ta nghe thấy mũ và sách, nhưng cả hai đều không ổn."],
        ["Perfect! = yes", "Then we hear a cup, and the girl says, perfect!", "Rồi ta nghe thấy cái cốc, và bạn nữ nói: tuyệt vời!"],
      ],
      ans: ["C  a cup", "They will buy a cup. The answer is C.", "Họ sẽ mua cái cốc. Đáp án là C."],
    },
    traps: [
      ["You hear all 3 things", "You often hear all three things. That's normal. Keep listening.", "Em thường nghe thấy cả ba thứ. Chuyện đó bình thường. Cứ nghe tiếp."],
      ["They change their minds", "People change their minds. Listen for, actually, or, let's do this instead.", "Người nói hay đổi ý. Hãy chú ý actually hoặc instead."],
    ],
    tips: [
      ["Practise times and prices", "Practise times, prices and dates. They come up a lot.", "Luyện giờ, giá tiền và ngày tháng. Chúng xuất hiện rất nhiều."],
      ["Missed one? Let it go", "If you miss one, let it go and get ready for the next.", "Nếu lỡ một câu, bỏ qua và chuẩn bị cho câu sau."],
    ],
    try: {
      q: "How did the boy get to school today?", o: ["by bike", "by bus", "on foot"], a: 2,
      dlg: [["W", "Did you come by bike today, Sam?", "Hôm nay em đi xe đạp đến à, Sam?"], ["B", "No, it's broken. And the bus was full, so I had to walk.", "Không ạ, xe hỏng rồi. Còn xe buýt thì đầy người, nên em phải đi bộ."]],
      ask: ["Your turn. Listen. How did the boy get to school today?", "Đến lượt em. Hãy nghe. Hôm nay bạn nam đến trường bằng cách nào?"],
      answer: ["The answer is C. The bus was full, so he had to walk.", "Đáp án là C. Xe buýt đầy người nên bạn ấy phải đi bộ."],
    },
    recap: ["Underline the key word.", "You often hear all three things.", "Listen for actually, but and instead."],
  },
  {
    id: "ls2", sk: "ls", n: 2, en: "Listen and complete the notes", vi: "Nghe và điền ghi chú", mock: "form",
    intro: [
      ["Hi! This is KET Listening, Part 2.", "Chào em! Đây là phần Nghe KET, Part 2."],
      ["One person speaks, and you complete some notes.", "Một người nói, và em điền vào ghi chú."],
    ],
    look: [
      ["Notes with 5 gaps", "You see some notes with five gaps.", "Em thấy bản ghi chú với năm chỗ trống."],
      ["One word, a number, a date or a time", "In each gap, you write one word, a number, a date or a time.", "Mỗi chỗ trống viết một từ, một số, ngày hoặc giờ."],
      ["One speaker", "You hear one person, for example, a teacher or a guide.", "Em nghe một người nói, ví dụ giáo viên hoặc hướng dẫn viên."],
    ],
    steps: [
      ["Read the notes first", "Read the title and the notes before you listen.", "Đọc tiêu đề và ghi chú trước khi nghe."],
      ["Guess what's missing", "Guess what is missing. A price? A day? A name?", "Đoán xem thiếu gì. Giá tiền? Ngày? Hay tên?"],
      ["Write while you listen", "The first time, write quickly. Don't worry about perfect writing.", "Lần đầu, viết thật nhanh. Chưa cần viết đẹp."],
      ["Check the second time", "The second time, check your spelling and your numbers.", "Lần hai, kiểm tra chính tả và con số."],
    ],
    ex: {
      card: "ART CLUB       Cost: £ ____       Teacher: Mr ____",
      dlg: [["W", "The art club was ten pounds last year, but now it's twelve.", "Câu lạc bộ mỹ thuật năm ngoái giá mười bảng, nhưng giờ là mười hai bảng."], ["W", "Your teacher will be Mr Pike. That's P, I, K, E.", "Giáo viên của các em là thầy Pike. Đánh vần là P, I, K, E."]],
      intro: ["Listen to this example.", "Hãy nghe ví dụ này."],
      think: [
        ["10 last year, 12 now", "We hear two prices. Ten was last year. Now it's twelve.", "Ta nghe hai mức giá. Mười là năm ngoái. Bây giờ là mười hai."],
        ["P – I – K – E", "The name is spelt, letter by letter: P, I, K, E.", "Tên được đánh vần từng chữ cái: P, I, K, E."],
      ],
      ans: ["12 · Pike", "So we write twelve, and Pike.", "Vậy ta viết 12 và Pike."],
    },
    traps: [
      ["Two numbers, one answer", "You often hear two numbers or two days. Only one is the answer.", "Em thường nghe hai con số hoặc hai ngày. Chỉ một là đáp án."],
      ["13 or 30? 15 or 50?", "Thirteen or thirty? Listen to which part is stronger.", "Mười ba hay ba mươi? Hãy nghe xem phần nào được nhấn mạnh."],
    ],
    tips: [
      ["Practise spelling names", "Practise the alphabet with a friend. Spell your names.", "Luyện bảng chữ cái với bạn. Đánh vần tên của nhau."],
      ["Learn days and months", "Learn to spell the days and the months.", "Học viết đúng chính tả các thứ và các tháng."],
    ],
    try: {
      q: "What should they bring?", o: ["some lunch", "some water", "a camera"], a: 1,
      dlg: [["M", "We'll give you lunch, so don't bring any food. But it's going to be hot, so you'll need a bottle of water.", "Chúng tôi sẽ lo bữa trưa, nên đừng mang đồ ăn. Nhưng trời sẽ nóng, nên các em cần một chai nước."]],
      ask: ["Your turn. Listen. What should they bring?", "Đến lượt em. Hãy nghe. Các bạn nên mang gì?"],
      answer: ["The answer is B, some water. Lunch is already there.", "Đáp án là B, nước. Bữa trưa đã có sẵn."],
    },
    recap: ["Read the notes and guess.", "Two numbers? Only one is right.", "Check your spelling the second time."],
  },
  {
    id: "ls3", sk: "ls", n: 3, en: "Listen to a long conversation", vi: "Nghe hội thoại dài, chọn A, B, C", mock: "talk",
    intro: [
      ["Hello! Today we're doing KET Listening, Part 3.", "Xin chào! Hôm nay ta học phần Nghe KET, Part 3."],
      ["You listen to two people talking for a longer time.", "Em nghe hai người nói chuyện dài hơn."],
    ],
    look: [
      ["One long conversation", "You hear one long conversation between two people.", "Em nghe một cuộc trò chuyện dài giữa hai người."],
      ["5 questions: A, B or C", "There are five questions with three choices.", "Có năm câu hỏi với ba lựa chọn."],
      ["Questions in order", "The questions are in the same order as the conversation.", "Câu hỏi theo đúng thứ tự của cuộc trò chuyện."],
    ],
    steps: [
      ["Who? About what?", "Read the first line. Who is talking, and about what?", "Đọc dòng đầu. Ai đang nói, và nói về chuyện gì?"],
      ["Underline the questions", "Read the five questions, and underline the key words.", "Đọc năm câu hỏi và gạch chân từ khóa."],
      ["Follow the questions", "When the topic changes, go to the next question.", "Khi đổi sang chuyện khác, chuyển sang câu hỏi tiếp theo."],
      ["Check with the second listening", "Use the second time for the ones you weren't sure about.", "Dùng lần nghe thứ hai cho những câu em chưa chắc."],
    ],
    ex: {
      card: "Why did Ben like the sports camp?     A  the food     B  the new friends     C  the weather",
      dlg: [["G", "Did you enjoy the sports camp, Ben?", "Bạn có thích trại hè thể thao không, Ben?"], ["B", "It rained every day, and the meals were terrible! But I met some really nice people, so I was sad to leave.", "Ngày nào cũng mưa, và đồ ăn thì dở tệ! Nhưng mình gặp nhiều bạn rất dễ thương, nên lúc về mình buồn lắm."]],
      intro: ["Let's listen to a short piece.", "Cùng nghe một đoạn ngắn."],
      think: [
        ["rained ✗   terrible meals ✗", "It rained, and the meals were terrible. So not A and not C.", "Trời mưa và đồ ăn dở. Vậy không phải A, cũng không phải C."],
        ["nice people = new friends", "Nice people means new friends. The words are different, but the idea is the same.", "Nice people chính là những người bạn mới. Từ khác nhưng ý giống nhau."],
      ],
      ans: ["B  the new friends", "The answer is B.", "Đáp án là B."],
    },
    traps: [
      ["What they thought before", "People say what they thought before, and then what really happened.", "Người nói kể điều họ nghĩ lúc đầu, rồi mới đến chuyện xảy ra thật."],
      ["Who is it about?", "Is the question about the boy, the girl, or another person?", "Câu hỏi nói về bạn nam, bạn nữ hay một người khác?"],
    ],
    tips: [
      ["Don't stop at one question", "If you miss a question, jump to the next one at once.", "Nếu lỡ một câu, nhảy ngay sang câu tiếp theo."],
      ["Learn words for the same idea", "Learn pairs: cheap, not expensive. Boring, not interesting.", "Học theo cặp cùng nghĩa: cheap, not expensive. Boring, not interesting."],
    ],
    try: {
      q: "What does the girl want to change about her room?", o: ["the colour", "the size", "the bed"], a: 0,
      dlg: [["B", "Is your new room bigger?", "Phòng mới của bạn có rộng hơn không?"], ["G", "Yes, it's huge, and the bed is lovely. But the walls are dark brown! I'm going to paint them white.", "Có, rộng lắm, và giường thì rất đẹp. Nhưng tường màu nâu sẫm! Mình sẽ sơn lại màu trắng."]],
      ask: ["Your turn. Listen. What does the girl want to change about her room?", "Đến lượt em. Hãy nghe. Bạn nữ muốn đổi gì trong phòng?"],
      answer: ["The answer is A, the colour. She's going to paint the walls.", "Đáp án là A, màu sắc. Bạn ấy sẽ sơn lại tường."],
    },
    recap: ["The questions are in order.", "Missed one? Go to the next.", "Different words, the same idea."],
  },
  {
    id: "ls4", sk: "ls", n: 4, en: "Listen for the main idea", vi: "Nghe đoạn ngắn, hiểu ý chính", mock: "talk",
    intro: [
      ["Hi! This lesson is about KET Listening, Part 4.", "Chào em! Bài này nói về phần Nghe KET, Part 4."],
      ["Here, the big idea is more important than small details.", "Ở phần này, ý chính quan trọng hơn chi tiết nhỏ."],
    ],
    look: [
      ["5 short recordings", "You hear five short recordings. They are all different.", "Em nghe năm đoạn ngắn. Mỗi đoạn một chuyện khác nhau."],
      ["1 question each: A, B or C", "Each one has one question with three choices.", "Mỗi đoạn có một câu hỏi với ba lựa chọn."],
      ["Why? How? What about?", "The question asks for the topic, the reason or the feeling.", "Câu hỏi thường hỏi chủ đề, lý do hoặc cảm xúc."],
    ],
    steps: [
      ["Read the situation", "Read the first line. It tells you who is talking.", "Đọc dòng đầu. Nó cho biết ai đang nói."],
      ["Listen to the whole thing", "Listen to the whole thing. Don't try to catch every word.", "Nghe trọn cả đoạn. Đừng cố bắt từng từ."],
      ["Ask: what's the message?", "Ask yourself: what is the real message?", "Tự hỏi: người nói thật sự muốn nói gì?"],
      ["Check with the second listening", "Listen again, and make sure the other two are wrong.", "Nghe lại và chắc chắn hai lựa chọn kia sai."],
    ],
    ex: {
      card: "Why is Amy calling her friend?\nA  to invite her to lunch     B  to say sorry     C  to ask for a book",
      dlg: [["G", "Hi, it's Amy. I know we had lunch plans today, but I was reading and I forgot the time. I feel terrible! Next time I'm paying.", "Chào bạn, mình là Amy đây. Mình biết hôm nay tụi mình hẹn ăn trưa, nhưng mình mải đọc sách nên quên giờ. Mình thấy có lỗi quá! Lần sau mình mời nhé."]],
      intro: ["Listen to this message.", "Hãy nghe tin nhắn này."],
      think: [
        ["lunch, reading → just words", "We hear lunch and reading, but they are only details.", "Ta nghe thấy lunch và reading, nhưng đó chỉ là chi tiết."],
        ["I forgot. I feel terrible!", "She forgot, and she feels terrible. She wants to say sorry.", "Bạn ấy quên, và thấy có lỗi. Bạn ấy muốn xin lỗi."],
      ],
      ans: ["B  to say sorry", "She never says the word sorry, but the answer is B.", "Bạn ấy không hề nói từ sorry, nhưng đáp án vẫn là B."],
    },
    traps: [
      ["One word is not enough", "Don't choose an answer because you heard one word from it.", "Đừng chọn đáp án chỉ vì nghe thấy một từ trong đó."],
      ["I'd love to, but…", "I'd love to, but, means no. It's a polite no!", "I'd love to, but… nghĩa là không. Đó là cách từ chối lịch sự!"],
    ],
    tips: [
      ["Listen to the voice", "Listen to the voice too. Is the person happy, worried or angry?", "Nghe cả giọng nói. Người đó vui, lo hay giận?"],
      ["Learn feeling words", "Learn feeling words: excited, worried, surprised, bored, proud.", "Học từ chỉ cảm xúc: excited, worried, surprised, bored, proud."],
    ],
    try: {
      q: "How does the boy feel about the match?", o: ["bored", "proud", "sorry"], a: 1,
      dlg: [["B", "We didn't win, but that team is the best in the city, and we scored three goals! I can't wait to tell my dad.", "Tụi em không thắng, nhưng đội kia giỏi nhất thành phố, mà tụi em ghi được ba bàn! Em nóng lòng muốn kể cho bố nghe."]],
      ask: ["Your turn. Listen. How does the boy feel about the match?", "Đến lượt em. Hãy nghe. Bạn nam thấy thế nào về trận đấu?"],
      answer: ["The answer is B, proud. He can't wait to tell his dad.", "Đáp án là B, tự hào. Bạn ấy nóng lòng muốn kể cho bố."],
    },
    recap: ["Listen for the big idea.", "One word is not enough.", "I'd love to, but… means no."],
  },
  {
    id: "ls5", sk: "ls", n: 5, en: "Listen and match", vi: "Nghe và nối người với thông tin", mock: "names8",
    intro: [
      ["Hello! This is the last listening part: KET Listening, Part 5.", "Xin chào! Đây là phần Nghe cuối cùng: Part 5."],
      ["You match five people with the right information.", "Em nối năm người với thông tin đúng."],
    ],
    look: [
      ["5 people", "There is a list of five people, places or days.", "Có danh sách năm người, năm nơi hoặc năm ngày."],
      ["8 choices: A to H", "There are eight choices, from A to H.", "Có tám lựa chọn, từ A đến H."],
      ["3 choices are extra", "You use five. Three are extra.", "Em dùng năm. Ba lựa chọn bị thừa."],
    ],
    steps: [
      ["Read both lists", "Read both lists before you listen.", "Đọc cả hai danh sách trước khi nghe."],
      ["Follow the names", "You hear the names in the same order as on your paper.", "Em nghe tên theo đúng thứ tự trên giấy."],
      ["Wait for the last idea", "Don't write too early. Wait for the last idea about that person.", "Đừng viết quá sớm. Chờ đến ý cuối cùng về người đó."],
      ["Write the letter", "Write the letter, and cross it out from the list.", "Viết chữ cái và gạch nó khỏi danh sách."],
    ],
    ex: {
      card: "What will Dad bring to the party?     A  drinks     B  music     C  chairs",
      dlg: [["W", "Dad says he'll bring the music.", "Bố nói sẽ mang nhạc đến."], ["B", "Oh no! Not his old songs! Uncle Joe's doing that. Can't Dad bring some chairs?", "Ôi không! Đừng là mấy bài cũ của bố! Chú Joe lo phần đó rồi. Bố mang ghế được không ạ?"], ["W", "OK. I'll tell him.", "Được. Mẹ sẽ bảo bố."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["music → Uncle Joe", "First we hear music, but Uncle Joe is doing that.", "Đầu tiên ta nghe music, nhưng chú Joe lo phần đó."],
        ["OK. I'll tell him. → chairs", "Then the mother says, OK. So Dad will bring chairs.", "Rồi mẹ nói OK. Vậy bố sẽ mang ghế."],
      ],
      ans: ["Dad → C  chairs", "The answer is C, chairs.", "Đáp án là C, ghế."],
    },
    traps: [
      ["Two things for one person", "You often hear two things for one person. One of them is wrong.", "Em thường nghe hai thứ cho một người. Một trong hai là sai."],
      ["Extra choices are in the talk", "You can hear the extra choices too. Don't let them catch you.", "Em cũng có thể nghe thấy các lựa chọn thừa. Đừng mắc bẫy."],
    ],
    tips: [
      ["Use a pencil", "Use a pencil. You can change your answer the second time.", "Dùng bút chì. Lần hai em có thể sửa đáp án."],
      ["One mistake can make two", "If you use a wrong letter, you can lose two marks. So check it.", "Nối nhầm một chữ cái có thể mất hai điểm. Vì vậy hãy kiểm tra."],
    ],
    try: {
      q: "What does Grandma want to do at the weekend?", o: ["go shopping", "watch a film", "work in the garden"], a: 2,
      dlg: [["G", "Grandma wanted to go shopping on Saturday, didn't she?", "Thứ Bảy này bà muốn đi mua sắm đúng không ạ?"], ["M", "She did, but the weather's so nice that she'd rather work in the garden.", "Đúng thế, nhưng trời đẹp quá nên bà thích làm vườn hơn."]],
      ask: ["Your turn. Listen. What does Grandma want to do at the weekend?", "Đến lượt em. Hãy nghe. Cuối tuần bà muốn làm gì?"],
      answer: ["The answer is C. She'd rather work in the garden.", "Đáp án là C. Bà thích làm vườn hơn."],
    },
    recap: ["Read both lists first.", "Wait for the last idea.", "Three choices are extra."],
  },
];
