// PET Listening lesson scripts. dlg lines: [speaker M/W/B/G, English line, Vietnamese subtitle].
export default [
  {
    id: "ls1", sk: "ls", n: 1, en: "Listen and choose a picture", vi: "Nghe và chọn tranh", mock: "abcpics",
    intro: [
      ["Hello! Welcome to PET Listening, Part 1.", "Xin chào! Chào mừng em đến với phần Nghe PET, Part 1."],
      ["You listen to short recordings and choose a picture.", "Em nghe các đoạn ngắn và chọn tranh."],
    ],
    look: [
      ["7 questions", "There are seven short recordings, with one question each.", "Có bảy đoạn ngắn, mỗi đoạn một câu hỏi."],
      ["3 pictures: A, B, C", "For each one, there are three pictures.", "Mỗi câu có ba bức tranh."],
      ["One or two speakers", "You hear one person, or two people talking. You hear it twice.", "Em nghe một người nói hoặc hai người trò chuyện. Mỗi đoạn nghe hai lần."],
    ],
    steps: [
      ["Underline the time word", "Underline words like first, now, tomorrow, or in the end.", "Gạch chân những từ như first, now, tomorrow hay in the end."],
      ["Name the pictures", "Say the name of each picture in English.", "Nói tên từng tranh bằng tiếng Anh."],
      ["First time: cross out", "The first time, cross out the pictures that don't fit.", "Lần đầu, gạch bỏ tranh không khớp."],
      ["Second time: match the question", "The second time, match your answer with the exact question.", "Lần hai, đối chiếu đáp án với đúng câu hỏi."],
    ],
    ex: {
      card: "What will the girl do first this evening?     A  homework     B  dinner     C  phone a friend",
      dlg: [["W", "Dinner's at seven, Kate. Have you finished your homework?", "Bảy giờ ăn tối nhé Kate. Con làm xong bài tập chưa?"], ["G", "Not yet. I'll do it after we eat. I've got to ring Lucy before that, or she'll go out.", "Chưa ạ. Ăn xong con sẽ làm. Con phải gọi cho Lucy trước đã, không thì bạn ấy đi mất."]],
      intro: ["Let's listen to an example.", "Cùng nghe một ví dụ nhé."],
      think: [
        ["first = before everything else", "The key word is first. What comes before everything else?", "Từ khóa là first. Việc nào làm trước tất cả?"],
        ["ring Lucy → dinner → homework", "She rings Lucy, then she has dinner, and then she does her homework.", "Bạn ấy gọi Lucy, rồi ăn tối, rồi mới làm bài tập."],
      ],
      ans: ["C  phone a friend", "So the first thing is the phone call. The answer is C.", "Vậy việc đầu tiên là gọi điện. Đáp án là C."],
    },
    traps: [
      ["The old plan", "I was going to, means the plan has changed.", "I was going to… nghĩa là kế hoạch đã thay đổi."],
      ["Right thing, wrong time", "All three things may happen, but at different times.", "Cả ba việc có thể đều xảy ra, nhưng vào lúc khác nhau."],
    ],
    tips: [
      ["before · after · until · by then", "Learn time words very well: before, after, until, by then.", "Học thật kỹ từ chỉ thời gian: before, after, until, by then."],
      ["Don't write the answer too soon", "Wait until the end of the recording before you decide.", "Đợi hết đoạn rồi hãy quyết định."],
    ],
    try: {
      q: "What did the boy lose?", o: ["his phone", "his jacket", "his keys"], a: 2,
      dlg: [["B", "I thought I'd left my phone on the bus, but it was in my jacket. Then I got home and couldn't open the door!", "Mình tưởng để quên điện thoại trên xe buýt, nhưng nó nằm trong áo khoác. Rồi về đến nhà thì mình không mở được cửa!"]],
      ask: ["Your turn. Listen. What did the boy lose?", "Đến lượt em. Hãy nghe. Bạn nam làm mất gì?"],
      answer: ["The answer is C. He couldn't open the door, so he lost his keys.", "Đáp án là C. Bạn ấy không mở được cửa, tức là mất chìa khóa."],
    },
    recap: ["Underline first, now, in the end.", "I was going to… = a changed plan.", "Wait until the end to decide."],
  },
  {
    id: "ls2", sk: "ls", n: 2, en: "Short conversations", vi: "Hội thoại ngắn, hiểu ý chính", mock: "talk",
    intro: [
      ["Hi! Today it's PET Listening, Part 2.", "Chào em! Hôm nay là phần Nghe PET, Part 2."],
      ["You listen for feelings, opinions and reasons.", "Em nghe để nhận ra cảm xúc, ý kiến và lý do."],
    ],
    look: [
      ["6 short conversations", "There are six short conversations between two people.", "Có sáu đoạn hội thoại ngắn giữa hai người."],
      ["1 question each: A, B or C", "Each one has one question with three choices.", "Mỗi đoạn có một câu hỏi với ba lựa chọn."],
      ["What do they both think?", "Often the question is: what do they agree about?", "Câu hỏi hay gặp là: hai người đồng ý về điều gì?"],
    ],
    steps: [
      ["Read the situation", "Read the first line: who is talking, and about what?", "Đọc dòng đầu: ai đang nói, và nói về chuyện gì?"],
      ["He, she or both?", "Look at the question. Is it about him, about her, or about both?", "Nhìn câu hỏi. Hỏi về bạn nam, bạn nữ hay cả hai?"],
      ["Listen for yes and no", "Listen for agreeing and disagreeing: You're right. Really? I'm not sure.", "Nghe câu đồng ý và phản đối: You're right. Really? I'm not sure."],
      ["Check the wrong answers", "The second time, check why the other two are wrong.", "Lần hai, kiểm tra vì sao hai câu kia sai."],
    ],
    ex: {
      card: "What do they agree about the new teacher?\nA  She's funny.     B  She's strict.     C  She explains things well.",
      dlg: [["G", "Miss Hall is so funny!", "Cô Hall vui tính ghê!"], ["B", "Is she? Her jokes are awful. But I finally understand maths.", "Thế à? Cô đùa dở lắm. Nhưng cuối cùng mình cũng hiểu toán."], ["G", "Me too. She makes it so clear.", "Mình cũng vậy. Cô giảng rất rõ."]],
      intro: ["Listen to two students.", "Hãy nghe hai bạn học sinh."],
      think: [
        ["funny → he doesn't agree", "She says funny, but he says her jokes are awful. They don't agree.", "Bạn nữ bảo vui tính, nhưng bạn nam nói cô đùa dở. Họ không đồng ý."],
        ["Me too. → they agree", "Then he says he understands maths, and she says, me too.", "Rồi bạn nam nói đã hiểu toán, và bạn nữ nói: me too."],
      ],
      ans: ["C  She explains things well.", "They agree that she explains things well. The answer is C.", "Cả hai cùng thấy cô giảng dễ hiểu. Đáp án là C."],
    },
    traps: [
      ["One person says it, the other doesn't", "If only one person says it, it's not, they both.", "Nếu chỉ một người nói thì không phải cả hai."],
      ["A word from the answer", "You hear a word from the answer. Stop! What did they say about it?", "Em nghe thấy một từ trong đáp án. Khoan! Họ nói gì về nó?"],
    ],
    tips: [
      ["Learn ways to agree", "Learn ways to agree: So do I. Me neither. That's true.", "Học cách nói đồng ý: So do I. Me neither. That's true."],
      ["Listen to the voice", "Really? can mean, I don't think so. Listen to the voice.", "Really? có thể nghĩa là mình không nghĩ vậy. Hãy nghe giọng nói."],
    ],
    try: {
      q: "Why doesn't the girl want to see the film?", o: ["It's too long.", "She has seen it before.", "The tickets are expensive."], a: 1,
      dlg: [["B", "Shall we see Moon Race tonight? It's three hours long, but the tickets are cheap.", "Tối nay mình xem Moon Race nhé? Phim dài ba tiếng, nhưng vé rẻ lắm."], ["G", "I don't mind long films. I just don't want to watch the same one twice.", "Phim dài mình không ngại. Chỉ là mình không muốn xem một phim hai lần."]],
      ask: ["Your turn. Listen. Why doesn't the girl want to see the film?", "Đến lượt em. Hãy nghe. Vì sao bạn nữ không muốn xem phim?"],
      answer: ["The answer is B. She doesn't want to watch it twice, so she's seen it.", "Đáp án là B. Bạn ấy không muốn xem lại, tức là đã xem rồi."],
    },
    recap: ["He, she or both?", "Listen for Me too, That's true, Really?", "One word is not enough."],
  },
  {
    id: "ls3", sk: "ls", n: 3, en: "Listen and fill in the gaps", vi: "Nghe và điền thông tin", mock: "form",
    intro: [
      ["Hello! This lesson is about PET Listening, Part 3.", "Xin chào! Bài này nói về phần Nghe PET, Part 3."],
      ["You listen to one speaker and complete the notes.", "Em nghe một người nói và điền vào ghi chú."],
    ],
    look: [
      ["Notes with 6 gaps", "You see notes with six gaps.", "Em thấy ghi chú với sáu chỗ trống."],
      ["One or two words", "You write one or two words, or a number, a date or a time.", "Em viết một hoặc hai từ, hoặc một số, ngày hay giờ."],
      ["One speaker", "One person gives a talk, or some information.", "Một người thuyết trình hoặc cung cấp thông tin."],
    ],
    steps: [
      ["Read all the notes", "You have some time before the recording. Read all the notes.", "Trước khi nghe có chút thời gian. Hãy đọc hết ghi chú."],
      ["Guess the type of word", "Guess: is it a place, an animal, a number, or an adjective?", "Đoán xem: đó là nơi chốn, con vật, con số hay tính từ?"],
      ["Write exactly what you hear", "Write the words that you hear. Don't change them.", "Viết đúng từ em nghe được. Đừng đổi sang từ khác."],
      ["Does it fit the sentence?", "At the end, read the note. Does your word fit?", "Cuối cùng, đọc lại ghi chú. Từ của em có hợp không?"],
    ],
    ex: {
      card: "Night walk in the forest:   bring a ____",
      dlg: [["M", "A lot of people bring their cameras, but it's too dark for photos. A torch, on the other hand, is something you can't do without.", "Nhiều người mang máy ảnh, nhưng trời quá tối để chụp. Còn đèn pin thì không thể thiếu được."]],
      intro: ["Listen to this guide.", "Hãy nghe anh hướng dẫn viên này."],
      think: [
        ["camera → too dark ✗", "He talks about cameras, but it's too dark for photos.", "Anh ấy nhắc đến máy ảnh, nhưng trời quá tối để chụp."],
        ["can't do without = you need it", "Something you can't do without is something you need.", "Thứ you can't do without là thứ em bắt buộc phải có."],
      ],
      ans: ["torch", "So we write, torch.", "Vậy ta viết torch."],
    },
    traps: [
      ["An extra answer nearby", "There is often a wrong answer just before or after the right one.", "Thường có một đáp án sai ngay trước hoặc ngay sau đáp án đúng."],
      ["Writing too much", "Don't write a word that is already in the notes.", "Đừng viết lại từ đã có sẵn trong ghi chú."],
    ],
    tips: [
      ["One or more than one?", "Is it one, or more than one? Listen for the s at the end.", "Số ít hay số nhiều? Hãy nghe âm s ở cuối."],
      ["Learn topic words", "Learn words for trips, sports, food, animals and weather.", "Học từ về chuyến đi, thể thao, đồ ăn, động vật và thời tiết."],
    ],
    try: {
      q: "Meet outside the ____", o: ["station", "bank", "museum"], a: 1,
      dlg: [["W", "We usually meet at the station, but it's very busy on Saturdays. So please wait for me outside the bank, opposite the museum.", "Chúng ta thường gặp ở nhà ga, nhưng thứ Bảy ở đó rất đông. Vậy các em hãy đợi cô bên ngoài ngân hàng, đối diện bảo tàng nhé."]],
      ask: ["Your turn. Listen. Where should they meet?", "Đến lượt em. Hãy nghe. Các bạn gặp nhau ở đâu?"],
      answer: ["The answer is B, outside the bank. The museum is opposite.", "Đáp án là B, bên ngoài ngân hàng. Bảo tàng ở phía đối diện."],
    },
    recap: ["Read all the notes first.", "Write exactly what you hear.", "Does your word fit the sentence?"],
  },
  {
    id: "ls4", sk: "ls", n: 4, en: "Listen to an interview", vi: "Nghe phỏng vấn, chọn A, B, C", mock: "talk",
    intro: [
      ["Hi there! This is PET Listening, Part 4, the last one.", "Chào em! Đây là phần Nghe PET cuối cùng, Part 4."],
      ["You listen to a long interview.", "Em nghe một cuộc phỏng vấn dài."],
    ],
    look: [
      ["One long interview", "You hear one interview, with an interviewer and a guest.", "Em nghe một cuộc phỏng vấn giữa người dẫn và khách mời."],
      ["6 questions: A, B or C", "There are six questions with three choices.", "Có sáu câu hỏi với ba lựa chọn."],
      ["Questions in order", "The questions follow the order of the interview.", "Câu hỏi theo đúng thứ tự cuộc phỏng vấn."],
    ],
    steps: [
      ["Read and underline", "Read the six questions, and underline the key words.", "Đọc sáu câu hỏi và gạch chân từ khóa."],
      ["Use the interviewer", "When the interviewer asks something new, go to the next question.", "Khi người dẫn hỏi chuyện mới, chuyển sang câu tiếp theo."],
      ["First time: choose lightly", "The first time, choose with a small mark.", "Lần đầu, đánh dấu nhẹ lựa chọn của em."],
      ["Second time: be sure", "The second time, be sure about every answer.", "Lần hai, chắc chắn với từng đáp án."],
    ],
    ex: {
      card: "Why did Jake become a chef?\nA  His parents were chefs.     B  He had a lucky chance.     C  He loved eating.",
      dlg: [["W", "Did you always want to be a chef, Jake?", "Cậu luôn muốn làm đầu bếp phải không, Jake?"], ["M", "People think my parents had a restaurant. Actually, I was washing dishes in one when the cook got ill. They asked me to help, and I never left!", "Mọi người tưởng bố mẹ tôi có nhà hàng. Thật ra tôi đang rửa bát thuê thì đầu bếp bị ốm. Họ nhờ tôi giúp, thế là tôi làm luôn đến giờ!"]],
      intro: ["Listen to a part of an interview.", "Hãy nghe một đoạn phỏng vấn."],
      think: [
        ["People think… = not true", "People think, tells us it isn't true. So not A.", "People think… cho biết điều đó không đúng. Vậy không phải A."],
        ["Actually… = the truth", "After, actually, we hear the real story. The cook got ill, and he got a chance.", "Sau actually là chuyện thật. Đầu bếp ốm và anh ấy có cơ hội."],
      ],
      ans: ["B  He had a lucky chance.", "The answer is B.", "Đáp án là B."],
    },
    traps: [
      ["Everyone thinks… People say…", "What everyone thinks is usually not the answer.", "Điều mọi người nghĩ thường không phải đáp án."],
      ["Getting stuck", "If you get stuck on one question, you can lose the next two.", "Nếu mắc kẹt ở một câu, em có thể lỡ luôn hai câu sau."],
    ],
    tips: [
      ["actually · in fact · to be honest", "Listen well after, actually, in fact, and, to be honest.", "Nghe thật kỹ sau actually, in fact và to be honest."],
      ["Listen to real interviews", "Practise with short interviews in English, two or three minutes long.", "Luyện với các đoạn phỏng vấn tiếng Anh ngắn, hai đến ba phút."],
    ],
    try: {
      q: "What does the swimmer find hardest?", o: ["training alone", "the cold water", "getting up early"], a: 0,
      dlg: [["M", "What's the hardest thing about your sport?", "Điều khó nhất trong môn của bạn là gì?"], ["G", "Everyone says it must be the early mornings, but I love them. To be honest, it's having nobody to talk to for hours.", "Ai cũng nói chắc là dậy sớm, nhưng mình lại thích. Thật lòng thì đó là nhiều giờ liền không có ai để nói chuyện."]],
      ask: ["Your turn. Listen. What does the swimmer find hardest?", "Đến lượt em. Hãy nghe. Bạn vận động viên bơi thấy điều gì khó nhất?"],
      answer: ["The answer is A. She has nobody to talk to, so she trains alone.", "Đáp án là A. Bạn ấy không có ai nói chuyện cùng, tức là tập một mình."],
    },
    recap: ["Use the interviewer's questions.", "People think… is not the answer.", "Listen after actually and in fact."],
  },
];
