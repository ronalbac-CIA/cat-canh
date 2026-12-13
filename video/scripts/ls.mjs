// Listening lesson scripts. dlg lines: [speaker M/W/B/G, English line, Vietnamese subtitle].
export default [
  {
    id: "ls1", sk: "ls", n: 1, en: "Listen and draw lines", vi: "Nghe và nối tên", mock: "names",
    intro: [
      ["Hello! Today we learn Listening, Part 1.", "Xin chào! Hôm nay chúng ta học phần Nghe, Part 1."],
      ["You listen and find the right person in a picture.", "Em nghe và tìm đúng người trong tranh."],
    ],
    look: [
      ["A big picture with people", "There is a big picture with lots of people in it.", "Có một bức tranh lớn với nhiều người."],
      ["7 names around the picture", "There are seven names around the picture.", "Xung quanh tranh có bảy cái tên."],
      ["Draw lines from 5 names", "You listen and draw lines from five names to the right people. One name is extra.", "Em nghe và nối năm cái tên với đúng người. Có một tên bị thừa."],
    ],
    steps: [
      ["Before listening: look at the picture", "Before you listen, look at the picture. What is each person doing, wearing or holding?", "Trước khi nghe, nhìn tranh. Mỗi người đang làm gì, mặc gì hay cầm gì?"],
      ["Boy or girl names?", "Read the names. Are they boys' names or girls' names?", "Đọc các tên. Đó là tên con trai hay con gái?"],
      ["Listen for: the girl who…, the man with…", "When you listen, notice phrases like, the girl who is, or, the man with.", "Khi nghe, chú ý các cụm như the girl who is, hay the man with."],
      ["Listen again to check", "You hear everything twice. Use the second time to check.", "Em được nghe hai lần. Lần thứ hai dùng để kiểm tra."],
    ],
    ex: {
      card: "Who is David?",
      dlg: [["G", "Who's the boy with the umbrella?", "Cậu bé cầm ô là ai thế?"], ["M", "That's David. He's waiting for the bus.", "Đó là David. Cậu ấy đang đợi xe buýt."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["Key words: boy + umbrella", "The key words are, boy, and umbrella.", "Từ khóa là boy và umbrella, cậu bé và cái ô."],
        ["The name we hear: David", "Then we hear the name, David.", "Sau đó ta nghe thấy tên David."],
      ],
      ans: ["David → the boy with the umbrella", "So draw a line from David to the boy with the umbrella.", "Vậy nối David với cậu bé cầm ô."],
    },
    traps: [
      ["A name that is not in the picture", "Sometimes the speakers talk about a person who is not in the picture.", "Đôi khi người nói nhắc đến một người không có trong tranh."],
      ["Two people look the same", "Two people may look similar. Listen carefully to the part with, with.", "Hai người có thể trông giống nhau. Nghe kỹ phần có chữ with."],
    ],
    tips: [
      ["Learn -ing verbs: holding, carrying, riding", "Learn verbs with ing: holding, carrying, wearing, riding, sitting.", "Học các động từ thêm ing: holding, carrying, wearing, riding, sitting."],
      ["Learn: next to, behind, in front of", "Learn place words: next to, behind, in front of, under.", "Học từ chỉ vị trí: next to, behind, in front of, under."],
    ],
    try: {
      q: "Who is Anna?", o: ["The girl who's reading", "The girl who's riding a bike", "The girl with short hair"], a: 1,
      dlg: [["W", "Can you see the girl with the long hair?", "Con có thấy cô bé tóc dài không?"], ["B", "The one who's reading?", "Bạn đang đọc sách ấy ạ?"], ["W", "No, the one who's riding a bike. That's Anna.", "Không, bạn đang đạp xe cơ. Đó là Anna."]],
      ask: ["Your turn. Listen. Who is Anna?", "Đến lượt em. Hãy nghe. Anna là ai?"],
      answer: ["The answer is B. Anna is the girl who's riding a bike. The boy said, reading, but that was wrong.", "Đáp án là B. Anna là cô bé đang đạp xe. Cậu bé nói đọc sách, nhưng điều đó sai."],
    },
    recap: ["Look at the picture before you listen.", "Listen for: the girl who…, the man with…", "Use the second listening to check."],
  },
  {
    id: "ls2", sk: "ls", n: 2, en: "Listen and write", vi: "Nghe và điền thông tin", mock: "form",
    intro: [
      ["Hello! Let's learn Listening, Part 2.", "Xin chào! Cùng học phần Nghe, Part 2."],
      ["You listen and write words or numbers.", "Em nghe và viết từ hoặc con số."],
    ],
    look: [
      ["A form or notes with 5 gaps", "You see a form, or some notes, with five gaps.", "Em thấy một tờ phiếu hoặc ghi chú có năm chỗ trống."],
      ["Write one word or a number", "You write one word, or a number, in each gap.", "Mỗi chỗ trống em viết một từ hoặc một con số."],
    ],
    steps: [
      ["Read the form first", "First, read the form. Which gaps need a number, a name, a day, or a word?", "Đầu tiên, đọc phiếu. Chỗ nào cần số, tên, ngày hay một từ?"],
      ["Guess what you will hear", "Guess before you listen. Time needs a time. Name may be spelt.", "Đoán trước khi nghe. Time cần giờ. Name có thể được đánh vần."],
      ["Names are spelt: write each letter", "When a name is spelt, write each letter carefully.", "Khi tên được đánh vần, viết từng chữ cái thật cẩn thận."],
      ["People change their minds!", "Listen to the end. People often say one thing, then change it.", "Nghe đến hết. Người nói thường nói một điều rồi đổi lại."],
    ],
    ex: {
      card: "How old is Grandpa?   ___",
      dlg: [["B", "How old is your grandfather?", "Ông của bạn bao nhiêu tuổi?"], ["G", "He's seventy. No, sorry, he's seventy-one now!", "Ông bảy mươi tuổi. À không, xin lỗi, giờ ông bảy mươi mốt tuổi rồi!"]],
      intro: ["Listen to this example.", "Hãy nghe ví dụ này."],
      think: [
        ["First: seventy (70)", "First, the girl says, seventy.", "Đầu tiên, cô bé nói bảy mươi."],
        ["Then: No, sorry… seventy-one", "Then she says, no, sorry, and changes it to seventy-one.", "Sau đó cô bé nói à không, xin lỗi, và đổi thành bảy mươi mốt."],
      ],
      ans: ["71", "The answer is the last number: seventy-one.", "Đáp án là con số sau cùng: bảy mươi mốt."],
    },
    traps: [
      ["15 (fifteen) or 50 (fifty)?", "Fifteen and fifty sound similar. Fifteen is stressed at the end, fifty at the start.", "Fifteen và fifty nghe giống nhau. Fifteen nhấn ở cuối, fifty nhấn ở đầu."],
      ["Spelling mistakes in names", "A spelling mistake in a name loses the mark.", "Viết sai chính tả tên riêng là mất điểm."],
    ],
    tips: [
      ["Learn the alphabet: G/J, A/E/I, B/V", "Practise the alphabet, especially G and J, A, E and I, B and V.", "Luyện bảng chữ cái, nhất là G và J, A, E và I, B và V."],
      ["Write numbers as digits: 12, 15, 71", "You can write numbers in digits. It's quicker.", "Em có thể viết số bằng chữ số cho nhanh, như 12."],
    ],
    try: {
      q: "The bus leaves at 9: ___", o: ["15", "50", "55"], a: 0,
      dlg: [["W", "The bus leaves at fifteen minutes past nine.", "Xe buýt chạy lúc chín giờ mười lăm phút."], ["B", "Sorry, did you say fifty?", "Xin lỗi, cô nói năm mươi ạ?"], ["W", "No, fifteen. One, five.", "Không, mười lăm. Một, năm."]],
      ask: ["Your turn. Listen. What time does the bus leave?", "Đến lượt em. Hãy nghe. Xe buýt chạy lúc mấy giờ?"],
      answer: ["The answer is A, fifteen. The woman says, one, five.", "Đáp án là A, mười lăm. Người phụ nữ nói: một, năm."],
    },
    recap: ["Read the form and guess before you listen.", "Write each letter when a name is spelt.", "Listen to the end: people change their minds."],
  },
  {
    id: "ls3", sk: "ls", n: 3, en: "Listen and match", vi: "Nghe và nối tranh", mock: "match",
    intro: [
      ["Hello! Today it's Listening, Part 3.", "Xin chào! Hôm nay là phần Nghe, Part 3."],
      ["You match people or days with pictures.", "Em nối người hoặc ngày với tranh."],
    ],
    look: [
      ["A list of people or days", "There is a list of people, or days of the week.", "Có một danh sách người hoặc các ngày trong tuần."],
      ["8 pictures: A to H", "There are eight pictures, from A to H.", "Có tám bức tranh, từ A đến H."],
      ["Write a letter for each one", "You write the letter of the right picture. Some pictures are extra.", "Em viết chữ cái của tranh đúng. Có vài tranh bị thừa."],
    ],
    steps: [
      ["Name all 8 pictures in English", "Before you listen, say the English word for each picture.", "Trước khi nghe, nói từ tiếng Anh cho mỗi tranh."],
      ["Read the main question", "Read the main question. For example, what did each person buy?", "Đọc câu hỏi chung. Ví dụ: mỗi người đã mua gì?"],
      ["Wait for: but, so, in the end", "Listen to the whole turn. The answer often comes after but, so, or in the end.", "Nghe hết lượt nói. Đáp án thường đến sau but, so hoặc in the end."],
      ["Extra pictures are traps", "The extra pictures are often things they talk about but don't choose.", "Tranh thừa thường là thứ được nhắc đến nhưng không được chọn."],
    ],
    ex: {
      card: "What did Peter get for his birthday?",
      dlg: [["W", "What did Peter get for his birthday? A bike?", "Peter được tặng gì vào sinh nhật? Một chiếc xe đạp à?"], ["B", "He wanted a bike, but his parents gave him a camera.", "Cậu ấy muốn xe đạp, nhưng bố mẹ tặng cậu ấy một cái máy ảnh."]],
      intro: ["Let's listen.", "Cùng nghe nhé."],
      think: [
        ["bike → a trap", "We hear bike first. That is a trap.", "Ta nghe thấy bike trước. Đó là cái bẫy."],
        ["After but: a camera", "After the word but, we hear, a camera.", "Sau chữ but, ta nghe thấy a camera."],
      ],
      ans: ["camera", "So the answer is the picture of the camera.", "Vậy đáp án là tranh cái máy ảnh."],
    },
    traps: [
      ["Don't choose the first thing you hear", "Don't choose the first thing you hear.", "Đừng chọn thứ đầu tiên em nghe thấy."],
      ["Listen for not: She didn't like the hat", "Listen for not. She didn't like the hat means the hat is wrong.", "Chú ý chữ not. She didn't like the hat nghĩa là cái mũ sai."],
    ],
    tips: [
      ["Change words: but, actually, instead", "Learn words for changing ideas: but, actually, instead, in the end.", "Học các từ đổi ý: but, actually, instead, in the end."],
      ["Finish one, then move on", "Finish one person, then move on. Don't go back while the audio is playing.", "Xong một người thì chuyển sang người tiếp theo. Đừng quay lại khi băng đang chạy."],
    ],
    try: {
      q: "Where did Lily go on Saturday?", o: ["the beach", "the museum", "the park"], a: 1,
      dlg: [["M", "Did Lily go to the beach on Saturday?", "Lily có đi biển vào thứ Bảy không?"], ["G", "No, it was too cold. She went to the museum instead.", "Không, trời lạnh quá. Thay vào đó bạn ấy đi bảo tàng."]],
      ask: ["Your turn. Listen. Where did Lily go?", "Đến lượt em. Hãy nghe. Lily đã đi đâu?"],
      answer: ["The answer is B, the museum. The word instead tells us.", "Đáp án là B, bảo tàng. Chữ instead cho ta biết điều đó."],
    },
    recap: ["Name the pictures before you listen.", "The answer often comes after but or instead.", "Extra pictures are traps."],
  },
  {
    id: "ls4", sk: "ls", n: 4, en: "Listen and tick the box", vi: "Nghe và chọn A, B, C", mock: "abcpics",
    intro: [
      ["Hello! Let's learn Listening, Part 4.", "Xin chào! Cùng học phần Nghe, Part 4."],
      ["You listen to short conversations and choose a picture.", "Em nghe các đoạn hội thoại ngắn và chọn tranh."],
    ],
    look: [
      ["5 questions", "There are five questions.", "Có năm câu hỏi."],
      ["3 pictures for each question", "Each question has three pictures: A, B and C.", "Mỗi câu có ba tranh: A, B và C."],
      ["A short conversation for each", "You hear a short conversation for each question.", "Mỗi câu em nghe một đoạn hội thoại ngắn."],
    ],
    steps: [
      ["Read the question, look at A, B, C", "Read the question and look at the three pictures. Say their names in English.", "Đọc câu hỏi và nhìn ba tranh. Nói tên của chúng bằng tiếng Anh."],
      ["Underline the question word", "Underline the question word: what, where, when, how or which.", "Gạch chân từ để hỏi: what, where, when, how hay which."],
      ["All three are often mentioned", "Often you hear all three things. Listen for the real answer.", "Thường cả ba thứ đều được nhắc đến. Hãy nghe đáp án thật."],
      ["Check the second time", "Use the second listening to check your answer.", "Dùng lần nghe thứ hai để kiểm tra đáp án."],
    ],
    ex: {
      card: "Where is the boy's football?",
      dlg: [["B", "Mum, where's my football?", "Mẹ ơi, quả bóng của con đâu rồi?"], ["W", "Is it under your bed?", "Có phải nó ở dưới gầm giường không?"], ["B", "No, I looked there.", "Không ạ, con tìm ở đó rồi."], ["W", "Then it's in the garden. I saw it next to the tree.", "Vậy thì nó ở trong vườn. Mẹ thấy nó ở cạnh cái cây."]],
      intro: ["Listen to this conversation.", "Hãy nghe đoạn hội thoại này."],
      think: [
        ["Under the bed? No, I looked there.", "Under the bed is wrong. The boy says, I looked there.", "Dưới gầm giường là sai. Cậu bé nói con tìm ở đó rồi."],
        ["In the garden, next to the tree", "Then Mum says, in the garden, next to the tree.", "Sau đó mẹ nói: trong vườn, cạnh cái cây."],
      ],
      ans: ["In the garden, next to the tree", "So the answer is the picture of the ball in the garden.", "Vậy đáp án là tranh quả bóng trong vườn."],
    },
    traps: [
      ["Past or future?", "Check the question. What will they do, is different from, what did they do.", "Xem kỹ câu hỏi. What will they do khác với what did they do."],
      ["Small differences in pictures", "The pictures may be very similar. Look at the times and numbers.", "Các tranh có thể rất giống nhau. Hãy nhìn kỹ giờ và số lượng."],
    ],
    tips: [
      ["Times: quarter past, quarter to, half past", "Learn times: half past, quarter past, quarter to.", "Học cách nói giờ: half past, quarter past, quarter to."],
      ["Learn days, weather and things at home", "Learn days of the week, the weather, and things at home.", "Học các ngày trong tuần, thời tiết và đồ vật trong nhà."],
    ],
    try: {
      q: "What time does the train leave?", o: ["10:15", "9:45", "10:45"], a: 1,
      dlg: [["B", "What time does the train leave? Quarter past ten?", "Tàu chạy lúc mấy giờ ạ? Mười giờ mười lăm ạ?"], ["W", "No, quarter to ten. We must hurry!", "Không, mười giờ kém mười lăm. Chúng ta phải nhanh lên!"]],
      ask: ["Your turn. Listen. What time does the train leave?", "Đến lượt em. Hãy nghe. Tàu chạy lúc mấy giờ?"],
      answer: ["The answer is B. Quarter to ten is nine forty-five.", "Đáp án là B. Mười giờ kém mười lăm là chín giờ bốn mươi lăm."],
    },
    recap: ["Look at A, B and C before you listen.", "All three may be mentioned: wait for the real answer.", "Learn times: quarter past, quarter to."],
  },
  {
    id: "ls5", sk: "ls", n: 5, en: "Listen, colour and write", vi: "Nghe, tô màu và viết", mock: "colour",
    intro: [
      ["Hello! Today it's Listening, Part 5, the last part.", "Xin chào! Hôm nay là phần Nghe, Part 5, phần cuối cùng."],
      ["You need your coloured pencils!", "Em cần bút chì màu nhé!"],
    ],
    look: [
      ["One big picture", "There is one big picture.", "Có một bức tranh lớn."],
      ["Colour 3 things", "You listen and colour three things.", "Em nghe và tô màu ba đồ vật."],
      ["Write 2 words", "You also write two words in the picture.", "Em cũng viết hai từ vào tranh."],
    ],
    steps: [
      ["Find things that come in twos", "Before you listen, find things that come in twos, like two birds or two fish.", "Trước khi nghe, tìm những thứ có hai cái, như hai con chim hay hai con cá."],
      ["Listen for the place", "Listen for the place: in the bucket, on the roof, next to the door.", "Nghe vị trí: in the bucket, on the roof, next to the door."],
      ["Listen for the colour", "Listen for the colour. People sometimes change the colour!", "Nghe màu sắc. Đôi khi người nói đổi màu!"],
      ["Write: listen to the spelling", "When you write, listen to the spelling and write each letter.", "Khi viết, nghe đánh vần và viết từng chữ cái."],
      ["Just a small dot of colour", "In the exam, a small dot of colour is enough.", "Trong phòng thi, chỉ cần chấm một chút màu là đủ."],
    ],
    ex: {
      card: "Which bird? What colour?",
      dlg: [["M", "Can you see the two birds?", "Con có thấy hai con chim không?"], ["G", "Yes. One's on the roof and one's in the tree.", "Có ạ. Một con trên mái nhà và một con trên cây."], ["M", "Colour the bird on the roof. Make it yellow.", "Hãy tô con chim trên mái nhà. Tô màu vàng nhé."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["Two birds → listen for the place", "There are two birds, so we listen for the place.", "Có hai con chim, nên ta nghe vị trí."],
        ["Place: on the roof · Colour: yellow", "The place is, on the roof. The colour is yellow.", "Vị trí là trên mái nhà. Màu là màu vàng."],
      ],
      ans: ["The bird on the roof → yellow", "So colour the bird on the roof yellow.", "Vậy tô con chim trên mái nhà màu vàng."],
    },
    traps: [
      ["The wrong one of two things", "Don't colour the other bird, the one in the tree.", "Đừng tô nhầm con chim kia, con ở trên cây."],
      ["Spelling when you write", "Spelling mistakes in the writing task lose the mark.", "Viết sai chính tả ở phần viết là mất điểm."],
    ],
    tips: [
      ["Bring 10 colours", "Bring red, blue, green, yellow, orange, purple, pink, brown, grey and black.", "Mang đủ các màu đỏ, xanh dương, xanh lá, vàng, cam, tím, hồng, nâu, xám và đen."],
      ["Learn: between, behind, in front of", "Learn place words: between, behind, in front of.", "Học từ chỉ vị trí: between, behind, in front of."],
    ],
    try: {
      q: "What colour is the boat?", o: ["green", "purple", "blue"], a: 1,
      dlg: [["M", "Colour the boat green. Sorry, no. Make it purple!", "Tô chiếc thuyền màu xanh lá. À xin lỗi, không. Tô màu tím nhé!"]],
      ask: ["Your turn. Listen. What colour is the boat?", "Đến lượt em. Hãy nghe. Chiếc thuyền màu gì?"],
      answer: ["The answer is B, purple. The man changed his mind.", "Đáp án là B, màu tím. Người đàn ông đã đổi ý."],
    },
    recap: ["Find things that come in twos.", "Listen for the place, then the colour.", "A small dot of colour is enough."],
  },
];
