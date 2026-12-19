// PET Speaking lesson scripts. Voices: E examiner, K student, B/G two candidates.
export default [
  {
    id: "sp1", sk: "sp", n: 1, en: "Talk about yourself", vi: "Trả lời câu hỏi về bản thân", mock: "chat",
    intro: [
      ["Hello! Let's begin with PET Speaking, Part 1.", "Xin chào! Ta bắt đầu với phần Nói PET, Part 1."],
      ["It's short, and it helps you relax before the next parts.", "Phần này ngắn và giúp em bình tĩnh trước các phần sau."],
    ],
    look: [
      ["About 2 minutes", "Part 1 takes about two minutes. You don't talk to your partner yet.", "Part 1 kéo dài khoảng hai phút. Em chưa phải nói với bạn cùng thi."],
      ["Questions about your life", "The examiner asks about your home, school, hobbies and plans.", "Giám khảo hỏi về nơi ở, trường học, sở thích và dự định."],
      ["Past, present and future", "Some questions are about the past, and some are about the future.", "Có câu hỏi về quá khứ, có câu hỏi về tương lai."],
    ],
    steps: [
      ["Listen for the time", "Did you…? Do you…? Would you like to…? Listen for the time.", "Did you…? Do you…? Would you like to…? Hãy nghe xem hỏi về thời gian nào."],
      ["Answer it directly", "Answer the question directly, in your first sentence.", "Trả lời thẳng câu hỏi ngay ở câu đầu."],
      ["Add a reason or an example", "Add one reason, or one example. Then stop.", "Thêm một lý do hoặc một ví dụ. Rồi dừng."],
    ],
    ex: {
      dlg: [["E", "What did you do last weekend?", "Cuối tuần trước em đã làm gì?"], ["K", "I went to my cousin's house because it was her birthday. We made a huge cake, but we forgot the sugar!", "Em đến nhà chị họ vì hôm đó là sinh nhật chị ấy. Tụi em làm một cái bánh thật to, nhưng quên cho đường!"]],
      intro: ["Listen to this student.", "Hãy nghe bạn này trả lời."],
      think: [
        ["did → went, made, forgot", "The question is in the past, so all the verbs are in the past.", "Câu hỏi ở quá khứ, nên mọi động từ đều ở quá khứ."],
        ["Answer + reason + a fun detail", "She answers, gives a reason, and adds a fun detail.", "Bạn ấy trả lời, nêu lý do và thêm một chi tiết vui."],
      ],
      ans: ["2 sentences, the right tense, a detail", "Two good sentences are enough.", "Hai câu tốt là đủ."],
    },
    traps: [
      ["The wrong tense", "Last weekend I go to the park. Oops! Say, I went.", "Last weekend I go to the park. Sai rồi! Phải nói I went."],
      ["Talking for too long", "Don't talk for two minutes about one question. Stop after two or three sentences.", "Đừng nói hai phút cho một câu hỏi. Dừng sau hai đến ba câu."],
    ],
    tips: [
      ["Ask again politely", "If you didn't hear it, say, sorry, could you say that again, please?", "Nếu không nghe rõ, hãy nói: Sorry, could you say that again, please?"],
      ["Prepare ideas, not speeches", "Prepare ideas about your hobbies, school and family. Don't learn speeches.", "Chuẩn bị ý về sở thích, trường lớp và gia đình. Đừng học thuộc lòng."],
    ],
    try: {
      q: "What would you like to do next summer?\nWhich answer is best?", o: ["I went to the beach with my family.", "I'd love to learn to surf, because my brother says it's amazing.", "Summer is hot and I like it."], a: 1,
      ask: ["Your turn. What would you like to do next summer? Which answer is best?", "Đến lượt em. Hè tới em muốn làm gì? Câu trả lời nào hay nhất?"],
      answer: ["The answer is B. It's about the future, and it gives a reason.", "Đáp án là B. Câu này nói về tương lai và có lý do."],
    },
    recap: ["Past, present or future?", "Answer + one reason or example.", "Two or three sentences. Then stop."],
  },
  {
    id: "sp2", sk: "sp", n: 2, en: "Describe a photo", vi: "Tả một bức ảnh trong 1 phút", mock: "photo",
    intro: [
      ["Hi! This is PET Speaking, Part 2.", "Chào em! Đây là phần Nói PET, Part 2."],
      ["You talk on your own about a photo for one minute.", "Em nói một mình về một bức ảnh trong một phút."],
    ],
    look: [
      ["1 colour photo", "The examiner gives you one colour photo.", "Giám khảo đưa em một bức ảnh màu."],
      ["Talk for about 1 minute", "You talk about it for about one minute. Nobody stops you.", "Em nói về ảnh khoảng một phút. Không ai ngắt lời em."],
      ["Your partner has another photo", "Your partner listens, and then talks about a different photo.", "Bạn cùng thi lắng nghe, rồi nói về một bức ảnh khác."],
    ],
    steps: [
      ["The big picture", "Start with the big picture: This photo shows a family in a kitchen.", "Bắt đầu với ý chung: This photo shows a family in a kitchen."],
      ["The place and the time", "Then the place and the time: I think it's the weekend.", "Rồi đến nơi chốn và thời gian: I think it's the weekend."],
      ["The people", "Now the people: who, what they're wearing, and what they're doing.", "Giờ đến con người: ai, mặc gì và đang làm gì."],
      ["Around the photo", "Go around the photo: on the left, on the right, in the background.", "Đi quanh bức ảnh: on the left, on the right, in the background."],
      ["Your ideas", "Finish with your ideas: They look happy. They might be on holiday.", "Kết bằng suy đoán: They look happy. They might be on holiday."],
    ],
    ex: {
      card: "Photo: two boys in the rain, next to a broken bicycle",
      dlg: [["K", "This photo shows two boys in the street. One of them is holding a bicycle, and I think it's broken because he looks worried. It's raining, so they might be cold.", "Bức ảnh cho thấy hai cậu bé trên đường. Một cậu đang giữ chiếc xe đạp, em nghĩ xe bị hỏng vì cậu ấy có vẻ lo lắng. Trời đang mưa nên có lẽ họ bị lạnh."]],
      intro: ["Listen to this student.", "Hãy nghe bạn này nói."],
      think: [
        ["What I see: is holding, it's raining", "First, what we can see. We use, is, and ing.", "Trước hết là điều ta thấy. Dùng is và động từ thêm ing."],
        ["What I think: looks, might be, because", "Then, what we think. Looks, might be, and because.", "Sau đó là điều ta nghĩ. Dùng looks, might be và because."],
      ],
      ans: ["What I see + what I think", "So say what you see, and then what you think.", "Vậy hãy nói điều em thấy, rồi điều em nghĩ."],
    },
    traps: [
      ["Stopping after 15 seconds", "Don't stop after fifteen seconds. Move to another part of the photo.", "Đừng dừng sau mười lăm giây. Chuyển sang góc khác của ảnh."],
      ["I don't know this word", "Forgot a word? Describe it: it's a thing you use to open bottles.", "Quên từ? Hãy tả nó: It's a thing you use to open bottles."],
    ],
    tips: [
      ["Use a timer", "Practise with a timer and any photo on your phone.", "Luyện với đồng hồ bấm giờ và bất kỳ ảnh nào trong điện thoại."],
      ["Record yourself", "Record yourself on our website, and listen. Did you speak for one minute?", "Ghi âm trên website rồi nghe lại. Em đã nói đủ một phút chưa?"],
    ],
    try: {
      q: "A girl in the photo is smiling and holding a cup.\nWhich sentence says what you THINK?", o: ["She's holding a silver cup.", "There's a girl in the photo.", "She might be happy because she's won a race."], a: 2,
      ask: ["Your turn. Which sentence says what you think?", "Đến lượt em. Câu nào nói điều em nghĩ, không chỉ điều em thấy?"],
      answer: ["The answer is C. Might be, shows that it's your idea.", "Đáp án là C. Might be cho thấy đó là suy đoán của em."],
    },
    recap: ["Big picture → people → places → ideas.", "What I see: is + ing", "What I think: looks, might be"],
  },
  {
    id: "sp3", sk: "sp", n: 3, en: "Discuss and decide", vi: "Thảo luận và chọn phương án", mock: "discuss",
    intro: [
      ["Hello! Today it's PET Speaking, Part 3.", "Xin chào! Hôm nay là phần Nói PET, Part 3."],
      ["You and your partner discuss some ideas and make a decision.", "Em và bạn cùng bàn vài ý tưởng rồi đưa ra quyết định."],
    ],
    look: [
      ["A situation", "The examiner tells you about a situation. For example, a friend is moving away.", "Giám khảo nêu một tình huống. Ví dụ, một người bạn sắp chuyển đi."],
      ["Pictures of ideas", "You get some pictures with different ideas.", "Em được xem tranh về các ý tưởng khác nhau."],
      ["2 to 3 minutes together", "You talk together for two or three minutes.", "Hai bạn cùng nói trong hai đến ba phút."],
    ],
    steps: [
      ["Shall we start with this one?", "One of you starts: Shall we start with this one?", "Một bạn mở đầu: Shall we start with this one?"],
      ["Good points and bad points", "Talk about the good points and the bad points of each idea.", "Nói về điểm tốt và điểm chưa tốt của từng ý."],
      ["Ask and answer", "Ask, what do you think? Then answer your partner's idea.", "Hỏi What do you think? rồi đáp lại ý của bạn."],
      ["So, which one shall we choose?", "Near the end, say: So, which one shall we choose?", "Gần cuối, hãy nói: So, which one shall we choose?"],
    ],
    ex: {
      card: "A present for a friend who is moving away:   a plant · a photo · a football",
      dlg: [["G", "Shall we start with the plant? It's pretty, but it's hard to carry.", "Mình bắt đầu với chậu cây nhé? Nó đẹp, nhưng khó mang theo."], ["B", "Good point. What about a photo of all of us?", "Ý hay. Thế còn ảnh chụp cả nhóm thì sao?"], ["G", "I love that idea, because he can keep it for ever.", "Mình thích ý đó, vì bạn ấy có thể giữ mãi."]],
      intro: ["Listen to these two.", "Hãy nghe hai bạn này."],
      think: [
        ["It's pretty, but… → good and bad", "She gives a good point, and a bad point, with but.", "Bạn nữ nêu điểm tốt và điểm chưa tốt, nối bằng but."],
        ["Good point. What about…?", "He answers her, and then he gives a new idea.", "Bạn nam đáp lại rồi đưa ra ý mới."],
      ],
      ans: ["Talk about 3 or 4 ideas. Then decide.", "Talk about three or four ideas, and then decide.", "Bàn ba, bốn ý rồi hãy quyết định."],
    },
    traps: [
      ["Deciding in 10 seconds", "Don't choose in the first ten seconds. You'll have nothing more to say!", "Đừng chọn ngay trong mười giây đầu. Em sẽ hết chuyện để nói!"],
      ["Not listening", "Don't just wait for your turn. Listen, and answer.", "Đừng chỉ chờ đến lượt mình. Hãy lắng nghe và đáp lại."],
    ],
    tips: [
      ["It's fine not to agree at the end", "It's fine if you don't agree at the end. The talking is what counts.", "Cuối cùng không đồng ý với nhau cũng không sao. Quan trọng là cuộc trò chuyện."],
      ["Help a quiet partner", "If your partner is quiet, ask an easy question: Do you like this one?", "Nếu bạn ít nói, hãy hỏi câu dễ: Do you like this one?"],
    ],
    try: {
      q: "Your partner says: \"A football is a good present.\"\nWhat's the best thing to say?", o: ["That's true, but does he like sport? What do you think about the book?", "No.", "I think the photo. Finish."], a: 0,
      ask: ["Your turn. What's the best thing to say?", "Đến lượt em. Nên nói gì là hay nhất?"],
      answer: ["The answer is A. It answers the idea, and moves to the next one.", "Đáp án là A. Câu này đáp lại ý của bạn rồi chuyển sang ý tiếp theo."],
    },
    recap: ["Good points and bad points.", "What do you think? Good point!", "Talk first. Decide at the end."],
  },
  {
    id: "sp4", sk: "sp", n: 4, en: "Give your opinion", vi: "Nói chuyện mở rộng, nêu ý kiến", mock: "chat",
    intro: [
      ["Hi! This is the last part of the test: PET Speaking, Part 4.", "Chào em! Đây là phần cuối của bài thi: phần Nói PET, Part 4."],
      ["You talk more about the topic of Part 3.", "Em nói thêm về chủ đề của Part 3."],
    ],
    look: [
      ["The same topic as Part 3", "The topic is the same as in Part 3.", "Chủ đề giống như Part 3."],
      ["Questions about your opinion", "The examiner asks what you think, and why.", "Giám khảo hỏi em nghĩ gì và vì sao."],
      ["Talk to your partner too", "You can talk to your partner, not only to the examiner.", "Em có thể nói với bạn cùng thi, không chỉ với giám khảo."],
    ],
    steps: [
      ["Say what you think", "Say what you think: In my opinion, or, I think that.", "Nêu ý kiến: In my opinion… hoặc I think that…"],
      ["Say why", "Say why: because, or, the main reason is.", "Nêu lý do: because… hoặc The main reason is…"],
      ["Give an example", "Give an example from your own life: For example, last year.", "Nêu ví dụ của chính em: For example, last year…"],
      ["Ask your partner", "Then ask your partner: How about you?", "Rồi hỏi bạn: How about you?"],
    ],
    ex: {
      dlg: [["E", "Is it important to have a lot of friends?", "Có nhiều bạn bè có quan trọng không?"], ["K", "I don't think so. In my opinion, two or three good friends are enough, because you can really trust them. For example, my friend Hoa always helps me when I'm sad.", "Em không nghĩ vậy. Theo em, hai ba người bạn tốt là đủ, vì mình có thể thật sự tin họ. Ví dụ, bạn Hoa luôn giúp em khi em buồn."]],
      intro: ["Listen to a strong answer.", "Hãy nghe một câu trả lời tốt."],
      think: [
        ["Opinion: two or three are enough", "First, her opinion: two or three good friends are enough.", "Trước hết là ý kiến: hai ba người bạn tốt là đủ."],
        ["Reason: because…  Example: Hoa", "Then a reason, and an example from her life.", "Rồi đến lý do và một ví dụ trong cuộc sống."],
      ],
      ans: ["Opinion + reason + example", "Opinion, reason, example. That's the secret!", "Ý kiến, lý do, ví dụ. Bí quyết là vậy!"],
    },
    traps: [
      ["I agree. (and stop)", "Don't just say, I agree, and stop. Say why.", "Đừng chỉ nói I agree rồi dừng. Hãy nói vì sao."],
      ["There is no right opinion", "Don't worry about the right opinion. There isn't one. They listen to your English.", "Đừng lo ý kiến đúng hay sai. Không có đáp án đúng. Họ nghe tiếng Anh của em."],
    ],
    tips: [
      ["Give yourself time", "Give yourself time: That's an interesting question. Let me think.", "Cho mình thêm thời gian: That's an interesting question. Let me think."],
      ["See both sides", "Show both sides: It depends. On the one hand, on the other hand.", "Nêu cả hai mặt: It depends. On the one hand… On the other hand…"],
    ],
    try: {
      q: "Is it better to live in a city or in the country?\nWhich answer is best?", o: ["City.", "I agree with my partner.", "I prefer the city because there's more to do. For example, I can go to the cinema by bus."], a: 2,
      ask: ["Your turn. Which answer is best?", "Đến lượt em. Câu trả lời nào hay nhất?"],
      answer: ["The answer is C. It has an opinion, a reason and an example.", "Đáp án là C. Câu này có ý kiến, lý do và ví dụ."],
    },
    recap: ["Opinion + reason + example.", "Let me think… is OK.", "How about you?"],
  },
];
