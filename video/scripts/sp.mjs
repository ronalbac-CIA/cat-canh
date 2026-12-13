// Speaking lesson scripts. Examiner lines use voice E, model answers use voice K (a child).
export default [
  {
    id: "sp1", sk: "sp", n: 1, en: "Find the differences", vi: "Tìm điểm khác nhau", mock: "twopics",
    intro: [
      ["Hello! Today we learn Speaking, Part 1.", "Xin chào! Hôm nay chúng ta học phần Nói, Part 1."],
      ["You talk about two pictures that are nearly the same.", "Em nói về hai bức tranh gần giống nhau."],
    ],
    look: [
      ["Two pictures", "The examiner shows you two pictures. They are almost the same.", "Giám khảo cho em xem hai bức tranh gần giống nhau."],
      ["The examiner talks about one picture", "The examiner says something about their picture.", "Giám khảo nói một điều về tranh của họ."],
      ["You say what is different", "You say how your picture is different.", "Em nói tranh của em khác ở chỗ nào."],
    ],
    steps: [
      ["Look quickly for differences", "Look quickly at both pictures. Find differences in numbers, colours, things and actions.", "Nhìn nhanh hai tranh. Tìm chỗ khác về số lượng, màu sắc, đồ vật và hành động."],
      ["Listen: In my picture, …", "Listen to the examiner. They start with, in my picture.", "Nghe giám khảo. Họ bắt đầu bằng in my picture."],
      ["Answer: In my picture, …", "Answer with a full sentence, and start with, in my picture.", "Trả lời bằng câu đầy đủ, bắt đầu bằng in my picture."],
    ],
    ex: {
      card: "Your picture: five apples on the table.",
      dlg: [["E", "In my picture, there are three apples on the table.", "Trong tranh của thầy, có ba quả táo trên bàn."], ["K", "In my picture, there are five apples.", "Trong tranh của em, có năm quả táo."]],
      intro: ["Listen to the examiner, and then to a good answer.", "Nghe giám khảo, rồi nghe một câu trả lời tốt."],
      think: [
        ["Difference: the number of apples", "The difference is the number of apples.", "Điểm khác là số lượng quả táo."],
        ["In my picture + your number", "She says, in my picture, and then her number.", "Bạn ấy nói in my picture, rồi nói số lượng của mình."],
      ],
      ans: ["In my picture, there are five apples.", "That's a great answer. A full sentence!", "Đó là câu trả lời rất tốt. Một câu đầy đủ!"],
    },
    traps: [
      ["Only one word: Five.", "Saying only one word, like five, is OK, but a full sentence is better.", "Chỉ nói một từ như five thì vẫn hiểu, nhưng câu đầy đủ tốt hơn."],
      ["Repeating the examiner", "Don't repeat the examiner's sentence. Say what is different.", "Đừng lặp lại câu của giám khảo. Hãy nói điểm khác."],
    ],
    tips: [
      ["there is / there are · is + -ing", "Useful patterns: there is, there are, and, the girl is running.", "Mẫu câu hữu ích: there is, there are, và the girl is running."],
      ["Sorry, can you say that again, please?", "If you don't hear, say: Sorry, can you say that again, please?", "Nếu không nghe rõ, hãy nói: Sorry, can you say that again, please?"],
    ],
    try: {
      q: "Examiner: \"In my picture, the boy is reading.\"  Your picture: the boy is sleeping.", o: ["In my picture, the boy is sleeping.", "Sleeping boy.", "In my picture, the boy is reading."], a: 0,
      ask: ["Your turn. What do you say?", "Đến lượt em. Em sẽ nói gì?"],
      answer: ["The answer is A. In my picture, the boy is sleeping.", "Đáp án là A. Trong tranh của em, cậu bé đang ngủ."],
    },
    recap: ["Start with: In my picture, …", "Say a full sentence.", "Not sure? Ask: Can you say that again?"],
  },
  {
    id: "sp2", sk: "sp", n: 2, en: "Ask and answer questions", vi: "Hỏi – đáp thông tin", mock: "cards",
    intro: [
      ["Hello! Let's learn Speaking, Part 2.", "Xin chào! Cùng học phần Nói, Part 2."],
      ["You ask questions and answer questions.", "Em đặt câu hỏi và trả lời câu hỏi."],
    ],
    look: [
      ["You ask 5 questions", "First, you ask the examiner five questions, using short prompts.", "Đầu tiên, em hỏi giám khảo năm câu, dựa vào gợi ý ngắn."],
      ["You answer 5 questions", "Then the examiner asks you five questions about your card.", "Sau đó giám khảo hỏi em năm câu về thẻ thông tin của em."],
    ],
    steps: [
      ["Turn the prompt into a question", "Turn the prompt into a full question. Where, live, becomes, where does he live?", "Biến gợi ý thành câu hỏi đầy đủ. Where, live, thành where does he live?"],
      ["he / she → does · past → did", "For he or she, use does. For the past, use did.", "Với he hoặc she, dùng does. Với quá khứ, dùng did."],
      ["Answer with a short sentence", "When you answer, use a short sentence, like, it's called Spot.", "Khi trả lời, dùng câu ngắn, như it's called Spot."],
    ],
    ex: {
      card: "Prompt:  What / like doing?   (about a girl)",
      dlg: [["K", "What does she like doing?", "Bạn ấy thích làm gì?"], ["E", "She likes painting.", "Bạn ấy thích vẽ tranh."]],
      intro: ["Let's make a question from this prompt.", "Cùng đặt câu hỏi từ gợi ý này nhé."],
      think: [
        ["Present + she → does", "It's about now, and the subject is she, so we use does.", "Câu hỏi về hiện tại, chủ ngữ là she, nên ta dùng does."],
        ["does + like (no -s)", "After does, the verb has no s: like.", "Sau does, động từ không thêm s: like."],
      ],
      ans: ["What does she like doing?", "So the question is, what does she like doing?", "Vậy câu hỏi là: What does she like doing? Bạn ấy thích làm gì?"],
    },
    traps: [
      ["Where she lives? ✗ → Where does she live?", "Don't forget the helping verb. Say, where does she live?", "Đừng quên trợ động từ. Hãy nói where does she live?"],
      ["Reading one word from the card", "Don't read only one word from your card. Make a short sentence.", "Đừng chỉ đọc một từ trên thẻ. Hãy nói thành câu ngắn."],
    ],
    tips: [
      ["What's his name? · How old is she?", "Useful questions: what's his name? how old is she? where does he live?", "Câu hỏi hay dùng: what's his name? how old is she? where does he live?"],
      ["Look at the examiner and speak clearly", "Look at the examiner, and speak loudly and clearly.", "Nhìn giám khảo, nói to và rõ ràng."],
    ],
    try: {
      q: "Prompt: Where / go / last summer?", o: ["Where did he go last summer?", "Where he went last summer?", "Where does he went last summer?"], a: 0,
      ask: ["Your turn. Which question is correct?", "Đến lượt em. Câu hỏi nào đúng?"],
      answer: ["The answer is A. Last summer is the past, so we use did, and then go.", "Đáp án là A. Last summer là quá khứ, nên dùng did, rồi đến go."],
    },
    recap: ["Make full questions: Where does she live?", "Use did for the past.", "Answer with a short sentence."],
  },
  {
    id: "sp3", sk: "sp", n: 3, en: "Tell the story", vi: "Kể chuyện theo tranh", mock: "strip",
    intro: [
      ["Hello! Today it's Speaking, Part 3.", "Xin chào! Hôm nay là phần Nói, Part 3."],
      ["You tell a story from pictures.", "Em kể một câu chuyện theo tranh."],
    ],
    look: [
      ["5 pictures tell a story", "There are five pictures that tell a story.", "Có năm bức tranh kể một câu chuyện."],
      ["The examiner tells picture 1", "The examiner tells you the name of the story and talks about picture one.", "Giám khảo nói tên câu chuyện và kể tranh một."],
      ["You tell pictures 2 to 5", "Then you continue the story with pictures two to five.", "Sau đó em kể tiếp tranh hai đến năm."],
    ],
    steps: [
      ["Look at all 5 pictures first", "First, look at all five pictures. Understand the story.", "Đầu tiên, nhìn cả năm tranh. Hiểu câu chuyện."],
      ["Use the examiner's names", "Listen for the names the examiner uses, and use the same names.", "Nghe tên nhân vật giám khảo dùng và dùng lại tên đó."],
      ["1 or 2 sentences per picture", "Say one or two sentences for each picture: who, what, and how they feel.", "Mỗi tranh nói một hoặc hai câu: ai, làm gì, cảm thấy thế nào."],
      ["Join: then, suddenly, in the end", "Join the pictures with then, suddenly, after that, in the end.", "Nối các tranh bằng then, suddenly, after that, in the end."],
    ],
    ex: {
      card: "Picture 2: Tom drops his ice cream. He looks sad.",
      dlg: [["K", "Then Tom drops his ice cream. He's very sad.", "Rồi Tom làm rơi cây kem. Cậu ấy rất buồn."]],
      intro: ["Listen to a good answer for picture two.", "Nghe một câu trả lời tốt cho tranh hai."],
      think: [
        ["Who: Tom (the examiner's name)", "Who? Tom. That's the name the examiner used.", "Ai? Tom. Đó là tên giám khảo đã dùng."],
        ["What: drops his ice cream", "What happens? He drops his ice cream.", "Chuyện gì xảy ra? Cậu ấy làm rơi cây kem."],
        ["Feeling: very sad", "How does he feel? Very sad.", "Cậu ấy cảm thấy thế nào? Rất buồn."],
      ],
      ans: ["Then Tom drops his ice cream. He's very sad.", "Who, what, and a feeling, joined with then. Excellent!", "Ai, làm gì, và cảm xúc, nối bằng then. Xuất sắc!"],
    },
    traps: [
      ["Only a list: boy, ice cream, dog", "Don't just list things, like, boy, ice cream, dog.", "Đừng chỉ liệt kê đồ vật, như boy, ice cream, dog."],
      ["Changing the name", "Don't change the character's name in the middle of the story.", "Đừng đổi tên nhân vật giữa chừng."],
    ],
    tips: [
      ["Keep one tense: He's running / He ran", "You can use, he's running, or, he ran. Keep the same tense from start to end.", "Có thể dùng he's running hoặc he ran. Giữ một thì từ đầu đến cuối."],
      ["Add feelings and weather", "Add feelings and the weather to make the story longer.", "Thêm cảm xúc và thời tiết để câu chuyện dài hơn."],
    ],
    try: {
      q: "Picture: Sally gives her mum some flowers. Mum smiles. What do you say?", o: ["Then Sally gives her mum some flowers. Her mum is very happy.", "Flowers. Mum.", "Sally flowers mum happy."], a: 0,
      ask: ["Your turn. Which is the best way to tell this picture?", "Đến lượt em. Cách nào kể tranh này hay nhất?"],
      answer: ["The answer is A. It has who, what, a feeling, and the word then.", "Đáp án là A. Có ai, làm gì, cảm xúc và từ then."],
    },
    recap: ["Use the examiner's names.", "Who + what + feeling for each picture.", "Join pictures: then, suddenly, in the end."],
  },
  {
    id: "sp4", sk: "sp", n: 4, en: "Talk about yourself", vi: "Câu hỏi về bản thân", mock: "chat",
    intro: [
      ["Hello! Let's learn Speaking, Part 4, the last part.", "Xin chào! Cùng học phần Nói, Part 4, phần cuối cùng."],
      ["The examiner asks about you!", "Giám khảo hỏi về chính em!"],
    ],
    look: [
      ["Questions about you", "The examiner asks questions about your life.", "Giám khảo hỏi về cuộc sống của em."],
      ["School, hobbies, family, holidays", "For example, your school, your hobbies, your family and your holidays.", "Ví dụ: trường học, sở thích, gia đình và kỳ nghỉ của em."],
    ],
    steps: [
      ["Listen to the question word and tense", "Listen to the question word, and the tense.", "Nghe từ để hỏi và thì của câu hỏi."],
      ["Answer with a full sentence", "Answer with a full sentence.", "Trả lời bằng câu đầy đủ."],
      ["Add one more detail", "Add one more detail: why, who with, where or when.", "Thêm một chi tiết: vì sao, với ai, ở đâu hoặc khi nào."],
    ],
    ex: {
      card: "What did you do last weekend?",
      dlg: [["E", "What did you do last weekend?", "Cuối tuần trước em đã làm gì?"], ["K", "I went to the zoo with my cousins. We saw some baby monkeys.", "Em đi sở thú với các anh chị họ. Chúng em đã thấy mấy chú khỉ con."]],
      intro: ["Listen to a question and a good answer.", "Nghe một câu hỏi và một câu trả lời tốt."],
      think: [
        ["did → answer in the past", "The question has did, so we answer in the past: I went.", "Câu hỏi có did, nên ta trả lời ở thì quá khứ: I went."],
        ["Full sentence + one more detail", "A full sentence, plus one more detail about the monkeys.", "Một câu đầy đủ, thêm một chi tiết về những chú khỉ."],
      ],
      ans: ["I went to the zoo with my cousins. We saw some baby monkeys.", "That's a great answer!", "Đó là một câu trả lời rất hay!"],
    },
    traps: [
      ["Only yes or no", "Don't answer only yes or no. Say a bit more.", "Đừng chỉ trả lời yes hoặc no. Hãy nói thêm một chút."],
      ["Wrong tense: I go to the zoo ✗", "Use the right tense. Last weekend needs the past.", "Dùng đúng thì. Last weekend cần thì quá khứ."],
    ],
    tips: [
      ["Prepare: family, school, hobbies, food", "Prepare answers about your family, school, hobbies, food and holidays.", "Chuẩn bị trước câu trả lời về gia đình, trường, sở thích, đồ ăn và kỳ nghỉ."],
      ["Forget a word? Use easier words", "If you forget a word, use easier words. Don't stop talking.", "Nếu quên từ, hãy dùng từ đơn giản hơn. Đừng im lặng."],
    ],
    try: {
      q: "Examiner: \"What's your favourite sport?\"", o: ["Badminton. I play it with my dad every Sunday.", "Yes.", "I like."], a: 0,
      ask: ["Your turn. Which is the best answer?", "Đến lượt em. Câu trả lời nào tốt nhất?"],
      answer: ["The answer is A. It answers the question and adds a detail.", "Đáp án là A. Câu này trả lời đúng câu hỏi và thêm một chi tiết."],
    },
    recap: ["Listen for the tense of the question.", "Answer with a full sentence.", "Add one detail: why, who with, where."],
  },
];
