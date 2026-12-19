// PET Writing lesson scripts.
export default [
  {
    id: "wr1", sk: "wr", n: 1, en: "Answer an email", vi: "Viết email trả lời (khoảng 100 từ)", mock: "mail4",
    intro: [
      ["Hello! Let's learn how to do PET Writing, Part 1.", "Xin chào! Cùng học cách làm phần Viết PET, Part 1."],
      ["Everybody has to write this email, so let's do it well.", "Ai cũng phải viết email này, nên ta hãy làm thật tốt."],
    ],
    look: [
      ["An email with 4 notes", "You read an email. Next to it, there are four notes.", "Em đọc một email. Bên cạnh có bốn ghi chú."],
      ["Use all 4 notes", "You write an answer, and you use all four notes.", "Em viết thư trả lời và dùng đủ cả bốn ghi chú."],
      ["About 100 words", "You write about one hundred words.", "Em viết khoảng một trăm từ."],
    ],
    steps: [
      ["Number the 4 notes", "Number the notes: one, two, three, four.", "Đánh số các ghi chú: một, hai, ba, bốn."],
      ["Start in a friendly way", "Start with, Hi, the name, and a friendly sentence.", "Mở đầu bằng Hi, tên người nhận và một câu thân thiện."],
      ["1 to 3 sentences for each note", "Write one to three sentences for each note, with a detail or a reason.", "Viết một đến ba câu cho mỗi ghi chú, thêm chi tiết hoặc lý do."],
      ["Finish: I can't wait to…", "Finish with, I can't wait to see you, and your name.", "Kết bằng I can't wait to see you và tên em."],
      ["Check for 4 minutes", "Keep four minutes to check your notes, your verbs and your spelling.", "Để dành bốn phút soát ghi chú, động từ và chính tả."],
    ],
    ex: {
      card: "\"We could go to the beach or to the mountains. Which would you prefer?\"\nYour note:  Say which and why",
      intro: ["Here is one line from an email, and one note.", "Đây là một dòng trong email và một ghi chú."],
      think: [
        ["I'd prefer to go to…", "First, answer: I'd prefer to go to the mountains.", "Trước hết, trả lời: I'd prefer to go to the mountains."],
        ["because…", "Then give a reason: because it's too hot at the beach in July.", "Rồi nêu lý do: because it's too hot at the beach in July."],
        ["+ one more detail", "And add a detail: We could go walking and take photos.", "Và thêm chi tiết: We could go walking and take photos."],
      ],
      ans: ["I'd prefer to go to the mountains because it's too hot at the beach in July. We could go walking and take lots of photos.", "One note, two good sentences!", "Một ghi chú, hai câu thật tốt!"],
    },
    traps: [
      ["Forgetting a note", "If you forget one note, you lose marks for content.", "Nếu quên một ghi chú, em mất điểm nội dung."],
      ["Hey dude! to a teacher", "Who are you writing to? For a teacher, write, Dear Mrs Lee, and be polite.", "Em viết cho ai? Với giáo viên, hãy viết Dear Mrs Lee và giữ lịch sự."],
    ],
    tips: [
      ["Learn useful phrases", "Learn phrases: That's great news! Why don't we…? If I were you, I'd…", "Học cụm hay dùng: That's great news! Why don't we…? If I were you, I'd…"],
      ["Write a new paragraph", "Start a new paragraph for a new idea. It's easier to read.", "Sang ý mới thì xuống đoạn mới. Như vậy dễ đọc hơn."],
    ],
    try: {
      q: "Email: \"What should I bring for the trip?\"   Note: Tell Jamie\nWhich answer is best?", o: ["You should bring something for the trip.", "I hope you enjoy the trip with us.", "Bring a warm jacket, because it gets cold at night."], a: 2,
      ask: ["Your turn. Which answer is best?", "Đến lượt em. Câu trả lời nào hay nhất?"],
      answer: ["The answer is C. It answers the question, and it gives a reason.", "Đáp án là C. Câu này trả lời đúng câu hỏi và có lý do."],
    },
    recap: ["Use all 4 notes.", "Answer + reason + detail.", "About 100 words. Then check!"],
  },
  {
    id: "wr2", sk: "wr", n: 2, en: "Write an article or a story", vi: "Viết bài báo hoặc truyện (khoảng 100 từ)", mock: "choice",
    intro: [
      ["Hi! This is PET Writing, Part 2.", "Chào em! Đây là phần Viết PET, Part 2."],
      ["Here you can choose: an article or a story.", "Ở đây em được chọn: viết bài báo hoặc viết truyện."],
    ],
    look: [
      ["Choose ONE question", "There are two questions. You choose only one.", "Có hai đề. Em chỉ chọn một."],
      ["Article: answer the questions", "For the article, there are some questions to answer.", "Với bài báo, có vài câu hỏi em phải trả lời."],
      ["Story: use the first sentence", "For the story, they give you the first sentence.", "Với truyện, đề cho sẵn câu mở đầu."],
    ],
    steps: [
      ["Choose in 1 minute", "Which one do you have more ideas for? Choose, and don't change.", "Em có nhiều ý hơn cho đề nào? Chọn rồi thì đừng đổi."],
      ["Make a quick plan", "Make a quick plan: beginning, middle and end.", "Lập dàn ý nhanh: mở, thân và kết."],
      ["Write about 100 words", "Write about one hundred words, in three short paragraphs.", "Viết khoảng một trăm từ, chia ba đoạn ngắn."],
      ["Check verbs and linking words", "Check your verbs, your linking words and your spelling.", "Soát động từ, từ nối và chính tả."],
    ],
    ex: {
      card: "Your story must begin with this sentence:\nEmma opened the letter and started to laugh.",
      intro: ["Let's plan a story together.", "Cùng lên ý cho một câu chuyện nhé."],
      think: [
        ["Beginning: who wrote it?", "Beginning: the letter was from Emma herself. She had written it five years before.", "Mở: lá thư do chính Emma viết. Bạn ấy đã viết nó năm năm trước."],
        ["Middle: what did it say?", "Middle: it said that she would be a famous singer by now.", "Thân: thư nói giờ này bạn ấy đã là ca sĩ nổi tiếng."],
        ["End: how did she feel?", "End: she couldn't sing at all, but she wrote a new letter for the future.", "Kết: bạn ấy chẳng biết hát, nhưng lại viết một lá thư mới cho tương lai."],
      ],
      ans: ["Beginning → middle → end, all about Emma (she)", "The sentence says Emma, so the whole story uses, she.", "Câu cho sẵn nói về Emma, nên cả truyện dùng she."],
    },
    traps: [
      ["Changing I and she", "If the first sentence says Emma, don't change to, I.", "Nếu câu đầu nói về Emma, đừng đổi sang I."],
      ["An article that misses a question", "In an article, answer every question. Count them first.", "Với bài báo, phải trả lời mọi câu hỏi. Hãy đếm trước."],
    ],
    tips: [
      ["Article: title + question", "Give your article a title, and begin with a question for the reader.", "Đặt tiêu đề cho bài báo và mở bằng một câu hỏi cho người đọc."],
      ["Story: mix past tenses", "In a story, mix past tenses: was walking, saw, had forgotten.", "Trong truyện, phối hợp các thì quá khứ: was walking, saw, had forgotten."],
    ],
    try: {
      q: "Which is the best first line for an article called \"My Perfect Day\"?", o: ["What would you do if you had a day with no school?", "I am writing to ask about your advert.", "Once upon a time there was a king."], a: 0,
      ask: ["Your turn. Which first line is best for an article?", "Đến lượt em. Câu mở đầu nào hay nhất cho một bài báo?"],
      answer: ["The answer is A. A question makes the reader want to read on.", "Đáp án là A. Câu hỏi khiến người đọc muốn đọc tiếp."],
    },
    recap: ["Choose ONE, and don't change.", "Plan: beginning, middle, end.", "Article: answer every question."],
  },
];
