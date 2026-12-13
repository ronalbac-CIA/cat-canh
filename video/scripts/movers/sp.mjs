// Movers Speaking lesson scripts. Examiner lines use voice E, model answers use voice K (a child).
export default [
  {
    id: "sp1", sk: "sp", n: 1, en: "Find the differences", vi: "Tìm điểm khác nhau", mock: "twopics",
    intro: [
      ["Hello! Today we learn Speaking, Part 1.", "Xin chào! Hôm nay chúng ta học phần Nói, Part 1."],
      ["You talk about two pictures.", "Em nói về hai bức tranh."],
    ],
    look: [
      ["Two pictures", "There are two pictures. They are nearly the same.", "Có hai bức tranh gần giống nhau."],
      ["The examiner talks first", "The examiner talks about their picture.", "Giám khảo nói về tranh của họ."],
      ["Find 4 differences", "You say how your picture is different. There are four differences.", "Em nói tranh của em khác thế nào. Có bốn điểm khác."],
    ],
    steps: [
      ["Listen to the examiner", "Listen to the examiner. They start with, in my picture.", "Nghe giám khảo. Họ bắt đầu bằng in my picture."],
      ["Look at the same place", "Look at the same place in your picture.", "Nhìn vào chỗ đó trong tranh của em."],
      ["Say a full sentence", "Say a full sentence: In my picture, …", "Nói một câu đầy đủ: In my picture, …"],
    ],
    ex: {
      card: "Your picture: two bananas on the table.",
      dlg: [["E", "In my picture, there are three apples on the table.", "Trong tranh của thầy, có ba quả táo trên bàn."], ["K", "In my picture, there are two bananas on the table.", "Trong tranh của em, có hai quả chuối trên bàn."]],
      intro: ["Listen to the examiner, and then to a good answer.", "Nghe giám khảo, rồi nghe một câu trả lời tốt."],
      think: [
        ["Apples → bananas", "The difference is the fruit, and the number.", "Điểm khác là loại quả và số lượng."],
        ["In my picture, …", "The child starts with, in my picture.", "Bạn nhỏ bắt đầu bằng in my picture."],
      ],
      ans: ["In my picture, there are two bananas on the table.", "That's a great answer!", "Đó là câu trả lời rất tốt!"],
    },
    traps: [
      ["Only one word", "Only one word, like, bananas, is not enough. Say a sentence.", "Chỉ nói một từ như bananas là chưa đủ. Hãy nói cả câu."],
      ["Talking about the same things", "Don't talk about things that are the same.", "Đừng nói về những thứ giống nhau."],
    ],
    tips: [
      ["there is, there are", "Useful patterns: there is, there are, the man is cooking.", "Mẫu câu hữu ích: there is, there are, the man is cooking."],
      ["Ask again", "If you don't hear, say: Sorry, can you say that again, please?", "Nếu không nghe rõ, hãy nói: Sorry, can you say that again, please?"],
    ],
    try: {
      q: "Examiner: \"In my picture, the boy is sleeping.\"  Your picture: the boy is eating.", o: ["In my picture, the boy is eating.", "Eating.", "Yes, he is sleeping."], a: 0,
      ask: ["Your turn. What do you say?", "Đến lượt em. Em sẽ nói gì?"],
      answer: ["The answer is A. In my picture, the boy is eating.", "Đáp án là A. Trong tranh của em, cậu bé đang ăn."],
    },
    recap: ["Start with: In my picture, …", "Say a full sentence.", "Not sure? Ask: Can you say that again?"],
  },
  {
    id: "sp2", sk: "sp", n: 2, en: "Tell a picture story", vi: "Kể chuyện theo 4 tranh", mock: "pics4",
    intro: [
      ["Hi! This lesson is about Speaking, Part 2.", "Chào các em! Bài này nói về phần Nói, Part 2."],
      ["You tell a story with pictures.", "Em kể một câu chuyện theo tranh."],
    ],
    look: [
      ["4 pictures", "There are four pictures. They tell a story.", "Có bốn bức tranh kể một câu chuyện."],
      ["The examiner starts", "The examiner tells you the name of the story and talks about picture one.", "Giám khảo nói tên câu chuyện và kể tranh một."],
      ["You tell 2, 3 and 4", "Then you tell the story in pictures two, three and four.", "Sau đó em kể tiếp tranh hai, ba và bốn."],
    ],
    steps: [
      ["Look at all 4 pictures", "First, look at all four pictures. What happens?", "Đầu tiên, nhìn cả bốn tranh. Chuyện gì xảy ra?"],
      ["Use the same name", "Use the names the examiner uses.", "Dùng tên nhân vật mà giám khảo đã dùng."],
      ["Who, what, how", "For each picture, say who is there, what they are doing, and how they feel.", "Mỗi tranh, nói ai ở đó, đang làm gì, cảm thấy thế nào."],
      ["Join the pictures", "Join the pictures with words like, then, and, in the end.", "Nối các tranh bằng then và in the end."],
    ],
    ex: {
      card: "Picture 2: Jim's ball falls into the lake. He looks sad.",
      dlg: [["K", "Then Jim's ball falls into the lake. He's very sad.", "Sau đó quả bóng của Jim rơi xuống hồ. Cậu ấy rất buồn."]],
      intro: ["Listen to a good answer for picture two.", "Nghe một câu kể tốt cho tranh hai."],
      think: [
        ["Who: Jim", "Who? Jim.", "Ai? Jim."],
        ["What: the ball falls into the lake", "What happens? His ball falls into the lake.", "Chuyện gì xảy ra? Quả bóng rơi xuống hồ."],
        ["How: sad", "How does he feel? Sad.", "Cậu ấy cảm thấy thế nào? Buồn."],
      ],
      ans: ["Then Jim's ball falls into the lake. He's very sad.", "Two short sentences. Very good!", "Hai câu ngắn. Rất tốt!"],
    },
    traps: [
      ["Only a list of things", "Don't just say a list: boy, ball, lake.", "Đừng chỉ liệt kê: boy, ball, lake."],
      ["A new name", "Don't change the name of the person.", "Đừng đổi tên nhân vật."],
    ],
    tips: [
      ["Keep one tense", "Use one tense: he's running, or he runs.", "Giữ một thì: he's running hoặc he runs."],
      ["Say how they feel", "Say how people feel: happy, sad, angry, tired.", "Nói cảm xúc của nhân vật: vui, buồn, tức giận, mệt."],
    ],
    try: {
      q: "Picture: Anna gives the dog some food. The dog is happy.", o: ["Then Anna gives the dog some food. The dog is happy.", "Anna dog food.", "Dog."], a: 0,
      ask: ["Your turn. Which is the best way to tell this picture?", "Đến lượt em. Cách kể nào tốt nhất cho tranh này?"],
      answer: ["The answer is A. It's a full sentence, and it says how the dog feels.", "Đáp án là A. Đó là câu đầy đủ và có nói cảm xúc của chú chó."],
    },
    recap: ["Look at all four pictures first.", "Who? What? How do they feel?", "Join with then and in the end."],
  },
  {
    id: "sp3", sk: "sp", n: 3, en: "Odd one out", vi: "Tìm hình khác loại", mock: "odd",
    intro: [
      ["Hello! Today we learn Speaking, Part 3.", "Xin chào! Hôm nay chúng ta học phần Nói, Part 3."],
      ["It's called, odd one out.", "Phần này gọi là tìm hình khác loại."],
    ],
    look: [
      ["4 sets of 4 pictures", "There are four sets of pictures. Each set has four pictures.", "Có bốn bộ tranh, mỗi bộ có bốn hình."],
      ["One is different", "In each set, one picture is different.", "Trong mỗi bộ, có một hình khác loại."],
      ["Say which and why", "You say which one is different, and why.", "Em nói hình nào khác và vì sao."],
    ],
    steps: [
      ["Name the pictures", "First, say the names of the four pictures in your head.", "Đầu tiên, gọi tên bốn hình trong đầu."],
      ["Find the group of 3", "Find three pictures that go together. Food? Animals? Clothes?", "Tìm ba hình cùng nhóm. Đồ ăn? Con vật? Quần áo?"],
      ["Say which one", "The picture that doesn't go with them is the odd one out.", "Hình không cùng nhóm là hình khác loại."],
      ["Say why", "Say why: The others are fruit. Or: you can eat the others.", "Nói lý do: The others are fruit. Hoặc: you can eat the others."],
    ],
    ex: {
      card: "an apple · a banana · a hat · an orange",
      dlg: [["E", "Which one is different?", "Hình nào khác loại?"], ["K", "The hat. The others are fruit. You can eat them.", "Cái mũ ạ. Những hình kia là trái cây. Mình ăn được chúng."]],
      intro: ["Listen to the examiner, and then to a good answer.", "Nghe giám khảo, rồi nghe một câu trả lời tốt."],
      think: [
        ["apple, banana, orange = fruit", "An apple, a banana and an orange are fruit.", "Táo, chuối và cam là trái cây."],
        ["a hat = clothes", "A hat is clothes. You can't eat it.", "Cái mũ là đồ để mặc. Em không ăn được."],
      ],
      ans: ["The hat. The others are fruit.", "The hat is the odd one out, and she says why.", "Cái mũ là hình khác loại, và bạn ấy nói được lý do."],
    },
    traps: [
      ["No reason", "Don't only say the picture. Always say why.", "Đừng chỉ nói tên hình. Luôn nói lý do."],
      ["It's different", "It's different, is not a reason. Say how it is different.", "It's different chưa phải lý do. Hãy nói nó khác ở điểm nào."],
    ],
    tips: [
      ["Useful reasons", "Reasons can be: colour, where it lives, what you do with it, or the group.", "Lý do có thể là: màu sắc, nơi sống, cách dùng, hoặc nhóm."],
      ["Useful sentences", "Say: The others are animals. Or: You can wear the others.", "Hãy nói: The others are animals. Hoặc: You can wear the others."],
    ],
    try: {
      q: "a whale · a dolphin · a shark · a lion — Which one is different?", o: ["The lion. The others live in the sea.", "The whale. It's big.", "The shark. It's grey."], a: 0,
      ask: ["Your turn. Which one is different, and why?", "Đến lượt em. Hình nào khác loại và vì sao?"],
      answer: ["The answer is A. The lion is different, because the others live in the sea.", "Đáp án là A. Sư tử khác loại, vì những con kia sống dưới biển."],
    },
    recap: ["Find the group of three.", "Say which one is different.", "Always say why: The others are…"],
  },
  {
    id: "sp4", sk: "sp", n: 4, en: "Talk about you", vi: "Câu hỏi về bản thân", mock: "chat",
    intro: [
      ["Hi! This is the last speaking part: Part 4.", "Chào các em! Đây là phần Nói cuối cùng: Part 4."],
      ["The examiner asks you some questions about you.", "Giám khảo hỏi em vài câu về bản thân."],
    ],
    look: [
      ["Questions about you", "The examiner asks about your school, family, free time or home.", "Giám khảo hỏi về trường, gia đình, thời gian rảnh hoặc ngôi nhà của em."],
      ["Short answers are OK", "Short answers are OK, but full sentences are better.", "Trả lời ngắn cũng được, nhưng câu đầy đủ thì tốt hơn."],
      ["No wrong ideas", "There are no wrong ideas. Just tell the truth about you.", "Không có ý nào sai. Em cứ nói thật về mình."],
    ],
    steps: [
      ["Listen to the question word", "Listen to the question word: what, where, who, when or how.", "Nghe từ để hỏi: what, where, who, when hoặc how."],
      ["Listen for the tense", "Is the question about now, or the past? Did means the past.", "Câu hỏi về hiện tại hay quá khứ? Did là quá khứ."],
      ["Add one more thing", "Add one more thing: who with, where, or why.", "Thêm một chi tiết: với ai, ở đâu, hoặc vì sao."],
    ],
    ex: {
      dlg: [["E", "What do you do after school?", "Sau giờ học em làm gì?"], ["K", "I play football with my friends in the park.", "Em đá bóng với các bạn trong công viên."]],
      intro: ["Listen to a question and a good answer.", "Nghe một câu hỏi và một câu trả lời tốt."],
      think: [
        ["Now → present tense", "The question is about now. So she uses, I play.", "Câu hỏi về hiện tại. Nên bạn ấy dùng I play."],
        ["+ who with, + where", "She adds, with my friends, and, in the park.", "Bạn ấy thêm với các bạn và ở công viên."],
      ],
      ans: ["I play football with my friends in the park.", "A full sentence with extra information. Great!", "Câu đầy đủ, có thêm thông tin. Tuyệt vời!"],
    },
    traps: [
      ["Only yes or no", "Don't only say yes or no.", "Đừng chỉ nói yes hoặc no."],
      ["The wrong tense", "If the question has did, don't answer with, I go. Say, I went.", "Nếu câu hỏi có did, đừng trả lời I go. Hãy nói I went."],
    ],
    tips: [
      ["Prepare topics", "Practise talking about your family, school, food and hobbies.", "Luyện nói về gia đình, trường lớp, đồ ăn và sở thích."],
      ["Don't stop", "If you don't know a word, use easy words. Don't stop.", "Nếu không biết từ, hãy dùng từ dễ hơn. Đừng dừng lại."],
    ],
    try: {
      q: "Examiner: \"What did you eat for breakfast?\"", o: ["I ate bread and an egg.", "I eat bread.", "Bread eat."], a: 0,
      ask: ["Your turn. Which answer is best?", "Đến lượt em. Câu trả lời nào tốt nhất?"],
      answer: ["The answer is A. The question has did, so we say, I ate.", "Đáp án là A. Câu hỏi có did, nên ta nói I ate."],
    },
    recap: ["Listen to the question word.", "did → past: I went, I ate.", "Add one more thing."],
  },
];
