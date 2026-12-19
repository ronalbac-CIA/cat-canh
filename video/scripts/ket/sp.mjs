// KET Speaking lesson scripts. Voices: E examiner, K student, B/G two candidates.
export default [
  {
    id: "sp1", sk: "sp", n: 1, en: "Talk about yourself", vi: "Trả lời câu hỏi về bản thân", mock: "chat",
    intro: [
      ["Hello! Let's get ready for KET Speaking, Part 1.", "Xin chào! Cùng chuẩn bị cho phần Nói KET, Part 1."],
      ["You can do this. It's all about you!", "Em làm được mà. Phần này nói về chính em!"],
    ],
    look: [
      ["You and a partner", "You take the test with a partner. Two examiners are in the room.", "Em thi cùng một bạn khác. Trong phòng có hai giám khảo."],
      ["Easy questions about you", "The examiner asks about your name, your home and your daily life.", "Giám khảo hỏi về tên, nơi ở và cuộc sống hằng ngày của em."],
      ["Tell me something about…", "Then you hear, tell me something about. Here you say more.", "Sau đó em nghe câu Tell me something about… Lúc này hãy nói nhiều hơn."],
    ],
    steps: [
      ["Listen for the question word", "Listen for the question word: what, where, who, or how often.", "Nghe từ để hỏi: what, where, who hay how often."],
      ["Answer in a sentence", "Answer in a full sentence, not just one word.", "Trả lời cả câu, không chỉ một từ."],
      ["Add one more thing", "Add one more thing: because, with, or usually.", "Thêm một ý nữa, dùng because, with hoặc usually."],
      ["Tell me something = 3 sentences", "For, tell me something about, say at least three sentences.", "Với câu Tell me something about…, hãy nói ít nhất ba câu."],
    ],
    ex: {
      dlg: [["E", "What do you do after school?", "Em làm gì sau giờ học?"], ["K", "I usually go to the park with my brother because we love football. We play for about an hour.", "Em thường ra công viên với anh trai vì tụi em mê bóng đá. Tụi em chơi khoảng một tiếng."]],
      intro: ["Listen to a good answer.", "Hãy nghe một câu trả lời tốt."],
      think: [
        ["Answer: I usually go to the park", "First, the student answers the question.", "Trước hết, bạn ấy trả lời đúng câu hỏi."],
        ["+ who, why, how long", "Then we hear who, why and how long. That's a great answer.", "Rồi có thêm đi với ai, vì sao và bao lâu. Câu trả lời rất tốt."],
      ],
      ans: ["One answer + one or two details", "So remember: one answer, and one or two details.", "Vậy hãy nhớ: một câu trả lời, kèm một hoặc hai chi tiết."],
    },
    traps: [
      ["Yes. No. Football.", "One-word answers are too short. Always say a little more.", "Trả lời một từ là quá ngắn. Luôn nói thêm một chút."],
      ["A long speech you learned", "Don't learn a long speech. The examiner wants a real answer.", "Đừng học thuộc một đoạn dài. Giám khảo muốn nghe câu trả lời thật."],
    ],
    tips: [
      ["Can you repeat that, please?", "If you don't understand, say, can you repeat that, please?", "Nếu không hiểu, hãy nói: Can you repeat that, please?"],
      ["Practise out loud", "Practise out loud for five minutes every day.", "Luyện nói thành tiếng năm phút mỗi ngày."],
    ],
    try: {
      q: "What food do you like?\nWhich answer is best?", o: ["Noodles.", "I like noodles because my mum makes them on Sundays.", "Yes, I do. Food is good."], a: 1,
      ask: ["Your turn. What food do you like? Which answer is best?", "Đến lượt em. Em thích món gì? Câu trả lời nào hay nhất?"],
      answer: ["The answer is B. It's a full sentence, with a reason.", "Đáp án là B. Đó là một câu đầy đủ, có lý do."],
    },
    recap: ["Answer in a full sentence.", "Add because, with or usually.", "Can you repeat that, please?"],
  },
  {
    id: "sp2", sk: "sp", n: 2, en: "Talk with your partner", vi: "Thảo luận với bạn theo tranh", mock: "discuss",
    intro: [
      ["Hi! Now it's KET Speaking, Part 2.", "Chào em! Giờ là phần Nói KET, Part 2."],
      ["This time, you talk to your partner, not just to the examiner.", "Lần này, em nói chuyện với bạn cùng thi, không chỉ với giám khảo."],
    ],
    look: [
      ["Some pictures", "You get some pictures of activities or places.", "Em được xem tranh về các hoạt động hoặc địa điểm."],
      ["Talk together", "You and your partner talk about them. Do you like them? Why?", "Em và bạn nói về các tranh đó. Có thích không? Vì sao?"],
      ["More questions", "After that, the examiner asks you some more questions.", "Sau đó, giám khảo hỏi thêm vài câu nữa."],
    ],
    steps: [
      ["Choose a picture and say why", "Choose one picture. Say if you like it, and why.", "Chọn một tranh. Nói em có thích không và vì sao."],
      ["Ask your partner", "Then ask your partner: What about you?", "Rồi hỏi bạn: What about you?"],
      ["Listen and answer", "Listen, and answer: Me too, or, I don't agree, because.", "Lắng nghe rồi đáp lại: Me too, hoặc I don't agree because…"],
      ["Go to the next picture", "Go to the next one: What do you think about this one?", "Chuyển sang tranh tiếp theo: What do you think about this one?"],
    ],
    ex: {
      card: "Do you like these different free-time activities?",
      dlg: [["G", "I like reading because it's quiet and I can do it anywhere. What about you?", "Mình thích đọc sách vì yên tĩnh và đọc ở đâu cũng được. Còn bạn?"], ["B", "I think reading is a bit boring. I prefer swimming because it's good for you. Do you agree?", "Mình thấy đọc sách hơi chán. Mình thích bơi hơn vì tốt cho sức khỏe. Bạn có đồng ý không?"], ["G", "Yes, I do. But I can't swim very well!", "Có chứ. Nhưng mình bơi không giỏi lắm!"]],
      intro: ["Listen to these two students.", "Hãy nghe hai bạn này nói chuyện."],
      think: [
        ["Idea + because", "They both give an idea and a reason, with because.", "Cả hai đều nêu ý kiến kèm lý do, dùng because."],
        ["What about you? Do you agree?", "And they both ask a question. It's a real conversation.", "Và cả hai đều đặt câu hỏi. Đó là một cuộc trò chuyện thật."],
      ],
      ans: ["Idea + reason + question", "So: an idea, a reason, and a question.", "Vậy công thức là: ý kiến, lý do và câu hỏi."],
    },
    traps: [
      ["Talking alone", "Don't talk alone all the time. Give your partner a turn.", "Đừng nói một mình suốt. Hãy nhường lượt cho bạn."],
      ["This is a park", "Don't just say what's in the picture. Say what you think.", "Đừng chỉ nói trong tranh có gì. Hãy nói em nghĩ gì."],
    ],
    tips: [
      ["Look at your partner", "Look at your partner, and smile. It helps both of you.", "Nhìn bạn và mỉm cười. Cả hai sẽ bớt run."],
      ["It's OK not to agree", "It's OK to have different ideas. Just say why.", "Khác ý kiến cũng không sao. Chỉ cần nói vì sao."],
    ],
    try: {
      q: "Your partner says: \"I love camping.\"\nWhat's the best thing to say?", o: ["OK.", "This is a picture of a tent.", "Me too, because I like sleeping outside. Where do you go?"], a: 2,
      ask: ["Your turn. Your partner says, I love camping. What do you say?", "Đến lượt em. Bạn em nói: I love camping. Em đáp lại thế nào?"],
      answer: ["The answer is C. It has an idea, a reason and a question.", "Đáp án là C. Câu này có ý kiến, lý do và câu hỏi."],
    },
    recap: ["Idea + reason + question.", "Listen to your partner.", "What about you? Do you agree?"],
  },
];
