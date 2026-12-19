// KET (A2 Key for Schools) Reading & Writing lesson scripts. Each list item: [on-screen English, narration (English), Vietnamese subtitle].
export default [
  {
    id: "rw1", sk: "rw", n: 1, en: "Short messages and signs", vi: "Biển báo và tin nhắn ngắn", mock: "signs",
    intro: [
      ["Hello, and welcome to our KET lessons!", "Xin chào, và chào mừng em đến với các bài học KET!"],
      ["Today we're looking at Reading and Writing, Part 1.", "Hôm nay chúng ta tìm hiểu phần Đọc và Viết, Part 1."],
    ],
    look: [
      ["6 short texts", "There are six short texts. They can be signs, notices, messages or emails.", "Có sáu đoạn rất ngắn. Đó có thể là biển báo, thông báo, tin nhắn hoặc email."],
      ["Choose A, B or C", "For each one, you choose A, B or C.", "Với mỗi đoạn, em chọn A, B hoặc C."],
      ["Find the same meaning", "The right answer means the same as the text, but it uses different words.", "Đáp án đúng có cùng nghĩa với đoạn văn, nhưng dùng từ khác."],
    ],
    steps: [
      ["What is it? Where is it?", "First, ask yourself: what is this text, and where could you see it?", "Đầu tiên, tự hỏi: đây là loại gì, và em có thể thấy nó ở đâu?"],
      ["What does the writer want?", "Then ask: what does the writer want? To tell, to ask, to invite or to say no?", "Rồi hỏi: người viết muốn gì? Thông báo, nhờ vả, mời hay cấm?"],
      ["Check every word of A, B, C", "Read A, B and C slowly. One small word can make an answer wrong.", "Đọc chậm A, B và C. Một từ nhỏ cũng có thể làm đáp án sai."],
      ["Read the text again", "Finally, read the text once more with your answer.", "Cuối cùng, đọc lại đoạn văn một lần nữa cùng đáp án em chọn."],
    ],
    ex: {
      card: "LIFT NOT WORKING\nPlease use the stairs until Friday.\n\nA  You can't use the stairs this week.\nB  The lift should work again after Friday.\nC  The lift only works on Fridays.",
      intro: ["Look at this sign. What does it tell us?", "Nhìn tấm biển này. Nó cho ta biết điều gì?"],
      think: [
        ["until Friday = from now to Friday", "Until Friday means from now to Friday. We use the stairs.", "Until Friday nghĩa là từ giờ đến thứ Sáu. Ta đi cầu thang bộ."],
        ["A and C use the same words", "A and C use words from the sign, but they change the meaning.", "A và C dùng lại từ trên biển, nhưng đổi nghĩa đi."],
      ],
      ans: ["B", "So after Friday, the lift should work again. The answer is B.", "Vậy sau thứ Sáu, thang máy sẽ chạy lại. Đáp án là B."],
    },
    traps: [
      ["The same words, a different meaning", "A wrong answer often repeats words from the text. Don't choose it just for that.", "Đáp án sai thường lặp lại từ trong bài. Đừng chọn chỉ vì thấy từ giống."],
      ["only · until · before · except", "Be careful with small words like only, until, before and except.", "Cẩn thận với những từ nhỏ như only, until, before và except."],
    ],
    tips: [
      ["must · mustn't · don't have to", "Learn the difference between must, mustn't and don't have to.", "Học cách phân biệt must, mustn't và don't have to."],
      ["One minute for each text", "Spend about one minute on each text, then go on.", "Dành khoảng một phút cho mỗi đoạn, rồi làm tiếp."],
    ],
    try: {
      q: "From: Leo\nI can't find my maths book. Is it in your bag?\nCan you look, please?\n\nWhat does Leo want his friend to do?", o: ["buy a new maths book", "check if the book is in his or her bag", "help with some maths homework"], a: 1,
      ask: ["Your turn. Read the message from Leo. What does he want his friend to do?", "Đến lượt em. Đọc tin nhắn của Leo. Leo muốn bạn mình làm gì?"],
      answer: ["The answer is B. Can you look? means, can you check your bag?", "Đáp án là B. Can you look? nghĩa là nhờ bạn xem trong cặp."],
    },
    recap: ["Ask: what does the writer want?", "The same words can be a trap.", "Watch for only, until, must and mustn't."],
  },
  {
    id: "rw2", sk: "rw", n: 2, en: "Match questions to three texts", vi: "Nối câu hỏi với ba bài đọc", mock: "match3",
    intro: [
      ["Hi! This lesson is about Reading and Writing, Part 2.", "Chào em! Bài này nói về phần Đọc và Viết, Part 2."],
      ["You read about three people and answer seven questions.", "Em đọc về ba người và trả lời bảy câu hỏi."],
    ],
    look: [
      ["3 texts: A, B and C", "There are three short texts about the same topic.", "Có ba bài đọc ngắn về cùng một chủ đề."],
      ["7 questions", "There are seven questions. Each one asks, which person?", "Có bảy câu hỏi. Câu nào cũng hỏi: người nào?"],
      ["Use A, B, C again and again", "You can use each letter more than once.", "Mỗi chữ cái có thể dùng nhiều lần."],
    ],
    steps: [
      ["Read the questions first", "Read the seven questions first, and underline the key words.", "Đọc bảy câu hỏi trước và gạch chân từ khóa."],
      ["Read text A, then B, then C", "Read one text at a time. Which questions could it answer?", "Đọc từng bài một. Bài đó có thể trả lời câu nào?"],
      ["Find the sentence", "For every answer, put your finger on the sentence that proves it.", "Với mỗi đáp án, hãy chỉ ra câu văn chứng minh."],
      ["Say no to the other two", "Then check the other two texts. Why are they wrong?", "Sau đó kiểm tra hai bài kia. Vì sao chúng sai?"],
    ],
    ex: {
      card: "Who went on holiday without their parents?\n\nA  Nina: Mum and Dad love the beach, so we went there again.\nB  Max: My aunt took me camping. My parents had to work.\nC  Eva: I missed my friends, but my parents were good fun.",
      intro: ["Let's look at an example. Who went on holiday without their parents?", "Cùng xem ví dụ. Ai đi nghỉ mà không có bố mẹ?"],
      think: [
        ["All three talk about parents", "All three people talk about their parents. So we read carefully.", "Cả ba đều nhắc đến bố mẹ. Nên ta phải đọc kỹ."],
        ["My parents had to work → not there", "Max's parents had to work, so they didn't go with him.", "Bố mẹ Max phải đi làm, nên không đi cùng bạn ấy."],
      ],
      ans: ["B  Max", "He went with his aunt. The answer is B, Max.", "Bạn ấy đi với dì. Đáp án là B, Max."],
    },
    traps: [
      ["The same word in all three texts", "You can often find the same word in all three texts. Only one answers the question.", "Một từ thường có ở cả ba bài. Chỉ một bài trả lời đúng câu hỏi."],
      ["Different words, the same idea", "The question and the text use different words. Cheap can become, it didn't cost much.", "Câu hỏi và bài đọc dùng từ khác nhau. Cheap có thể thành: it didn't cost much."],
    ],
    tips: [
      ["Write A, B or C in the margin", "Write small letters next to the questions while you read.", "Ghi chữ cái nhỏ cạnh câu hỏi trong lúc đọc."],
      ["Leave a hard one and come back", "If one question is hard, leave it and come back later.", "Nếu một câu khó quá, bỏ qua rồi quay lại sau."],
    ],
    try: {
      q: "Who learned to cook from a video?", o: ["Tom: Grandma showed me, and I made a video of her.", "Ivy: I watched a film about a famous cook.", "Raj: I found a clip online and just copied it."], a: 2,
      ask: ["Your turn. Who learned to cook from a video?", "Đến lượt em. Ai học nấu ăn từ một video?"],
      answer: ["The answer is C, Raj. A clip is a short video, and he copied it.", "Đáp án là C, Raj. Clip là video ngắn, và bạn ấy làm theo."],
    },
    recap: ["Read the questions first.", "Find the sentence that proves it.", "Look for ideas, not just the same word."],
  },
  {
    id: "rw3", sk: "rw", n: 3, en: "Read a long text", vi: "Bài đọc dài, chọn A, B, C", mock: "article3",
    intro: [
      ["Hello! Today it's Reading and Writing, Part 3.", "Xin chào! Hôm nay là phần Đọc và Viết, Part 3."],
      ["This is the longest text, but don't worry. There's a good way to do it.", "Đây là bài đọc dài nhất, nhưng đừng lo. Có cách làm rất hay."],
    ],
    look: [
      ["1 long text", "You read one long text, often about a young person.", "Em đọc một bài dài, thường kể về một bạn trẻ."],
      ["5 questions: A, B or C", "There are five questions with three answers each.", "Có năm câu hỏi, mỗi câu có ba lựa chọn."],
      ["Facts and feelings", "Some questions are about facts, and some are about feelings.", "Có câu hỏi về thông tin, có câu hỏi về cảm xúc."],
    ],
    steps: [
      ["Read it all once, quickly", "First, read the whole text once, quickly. What's the story?", "Đầu tiên, đọc nhanh cả bài một lần. Chuyện kể về điều gì?"],
      ["Find the right paragraph", "Read question one, and find the paragraph with the answer.", "Đọc câu hỏi một, rồi tìm đoạn có câu trả lời."],
      ["Answer in your own words", "Answer in your head before you look at A, B and C.", "Tự trả lời trong đầu trước khi nhìn A, B và C."],
      ["Choose the closest one", "Now choose the answer that is closest to your idea.", "Giờ chọn đáp án gần với ý của em nhất."],
    ],
    ex: {
      card: "I was sure I'd hate the school play. But when people started to laugh at my jokes, I didn't want it to end.\n\nHow did the writer feel during the play?\nA  bored      B  happy      C  angry",
      intro: ["Let's read a short piece together.", "Cùng đọc một đoạn ngắn nhé."],
      think: [
        ["hate → before the play", "The word hate is there, but that was before the play.", "Có từ hate, nhưng đó là trước vở kịch."],
        ["didn't want it to end → good feeling", "During the play, the writer didn't want it to end. That's a good feeling.", "Trong vở kịch, người viết không muốn nó kết thúc. Đó là cảm xúc vui."],
      ],
      ans: ["B  happy", "So the writer was happy. The answer is B.", "Vậy người viết thấy vui. Đáp án là B."],
    },
    traps: [
      ["True, but at a different time", "Some answers are true at the beginning, but not later. Check the time in the question.", "Có đáp án đúng lúc đầu, nhưng về sau thì không. Hãy xem câu hỏi nói về lúc nào."],
      ["Your own ideas", "Don't use your own ideas. Use only the text.", "Đừng dùng suy nghĩ riêng của em. Chỉ dựa vào bài đọc."],
    ],
    tips: [
      ["The questions follow the text", "The questions usually follow the order of the text.", "Các câu hỏi thường theo đúng thứ tự trong bài."],
      ["Don't stop at a new word", "Don't stop at a new word. Read on, and guess.", "Đừng dừng lại vì một từ mới. Đọc tiếp và đoán nghĩa."],
    ],
    try: {
      q: "\"I only went to the club because my sister asked me. Now I'm there more often than she is!\"\n\nWhy did the writer first go to the club?", o: ["because of a family member", "because it was near home", "because the writer loved it"], a: 0,
      ask: ["Your turn. Why did the writer first go to the club?", "Đến lượt em. Vì sao lúc đầu người viết đến câu lạc bộ?"],
      answer: ["The answer is A. My sister asked me. She's a family member.", "Đáp án là A. Chị gái rủ đi. Chị là người trong nhà."],
    },
    recap: ["Read the whole text once, quickly.", "Answer first, then look at A, B, C.", "Check the time: before, during or after?"],
  },
  {
    id: "rw4", sk: "rw", n: 4, en: "Choose the right word", vi: "Chọn từ đúng để điền vào bài", mock: "abc",
    intro: [
      ["Hi there! This is Reading and Writing, Part 4.", "Chào em! Đây là phần Đọc và Viết, Part 4."],
      ["It's all about vocabulary and words that go together.", "Phần này kiểm tra từ vựng và những từ hay đi với nhau."],
    ],
    look: [
      ["A short text with 6 gaps", "There is a short text with six gaps.", "Có một bài ngắn với sáu chỗ trống."],
      ["3 words for each gap", "For each gap, you choose A, B or C.", "Với mỗi chỗ trống, em chọn A, B hoặc C."],
      ["The words look similar", "The three words have similar meanings, but only one fits.", "Ba từ có nghĩa gần giống nhau, nhưng chỉ một từ hợp."],
    ],
    steps: [
      ["Read the whole text first", "Read the whole text first. Don't fill in anything yet.", "Đọc cả bài trước. Chưa điền gì vội."],
      ["Look left and right", "Look at the words just before and just after the gap.", "Nhìn những từ ngay trước và ngay sau chỗ trống."],
      ["Try each word", "Try each word in the sentence. Does it go with the words next to it?", "Thử từng từ vào câu. Nó có đi được với từ bên cạnh không?"],
      ["Read the sentence again", "Read the whole sentence again with your answer.", "Đọc lại cả câu với đáp án của em."],
    ],
    ex: {
      card: "Can you ____ me your pen? I'll give it back after class.\nA  borrow      B  lend      C  take",
      intro: ["Look at this sentence.", "Nhìn câu này nhé."],
      think: [
        ["____ me your pen", "After the gap we have, me, and then, your pen.", "Sau chỗ trống có me, rồi đến your pen."],
        ["lend somebody something", "We say, lend somebody something. We borrow something from somebody.", "Ta nói lend ai đó cái gì. Còn borrow là mượn cái gì từ ai."],
      ],
      ans: ["B  lend", "So it's, can you lend me your pen? The answer is B.", "Vậy câu đúng là: can you lend me your pen? Đáp án là B."],
    },
    traps: [
      ["The same word in Vietnamese", "Sometimes all three words are the same in Vietnamese. Look at how we use them.", "Đôi khi cả ba từ dịch ra tiếng Việt giống nhau. Hãy nhìn cách dùng."],
      ["say / tell · do / make", "Be careful with pairs: say and tell, do and make, look and watch.", "Cẩn thận với các cặp: say và tell, do và make, look và watch."],
    ],
    tips: [
      ["Learn words in groups", "Learn words together: make a mistake, do homework, spend time.", "Học từ theo cụm: make a mistake, do homework, spend time."],
      ["Never leave a gap empty", "Never leave a gap empty. A guess can be right.", "Đừng bao giờ để trống. Đoán cũng có thể đúng."],
    ],
    try: {
      q: "She ____ a lot of photos on holiday.", o: ["did", "made", "took"], a: 2,
      ask: ["Your turn. Which word goes with photos?", "Đến lượt em. Từ nào đi với photos?"],
      answer: ["The answer is C. In English, we take photos.", "Đáp án là C. Trong tiếng Anh, ta nói take photos."],
    },
    recap: ["Read the whole text first.", "Look at the words next to the gap.", "Learn words in groups."],
  },
  {
    id: "rw5", sk: "rw", n: 5, en: "Write one word", vi: "Điền một từ vào mỗi chỗ trống", mock: "letter",
    intro: [
      ["Hello again! Today we're doing Reading and Writing, Part 5.", "Chào em lần nữa! Hôm nay ta học phần Đọc và Viết, Part 5."],
      ["There are no choices here. You think of the word!", "Phần này không có lựa chọn sẵn. Em phải tự nghĩ ra từ!"],
    ],
    look: [
      ["An email or a message", "You read an email or a message with six gaps.", "Em đọc một email hoặc tin nhắn với sáu chỗ trống."],
      ["One word in each gap", "You write one word in each gap. Only one!", "Em viết một từ vào mỗi chỗ trống. Chỉ một thôi!"],
      ["Small grammar words", "Most answers are small grammar words, like at, the, was or than.", "Đa số đáp án là từ ngữ pháp nhỏ, như at, the, was hay than."],
    ],
    steps: [
      ["Who is writing? Why?", "Read the whole text. Who is writing, and why?", "Đọc cả bài. Ai viết, và viết để làm gì?"],
      ["What kind of word is missing?", "At each gap, ask: what kind of word is missing?", "Ở mỗi chỗ trống, hỏi: đang thiếu loại từ gì?"],
      ["Write it and read it", "Write your word, and read the whole sentence again.", "Viết từ của em, rồi đọc lại cả câu."],
      ["Check the spelling", "Check the spelling. It must be correct.", "Kiểm tra chính tả. Phải viết đúng mới có điểm."],
    ],
    ex: {
      card: "We ____ having a great time here. The hotel is bigger ____ our house!",
      intro: ["Let's fill in these two gaps.", "Cùng điền hai chỗ trống này."],
      think: [
        ["We ____ having → be + ing", "We, something, having. Before an ing verb, we need the verb be. We are having.", "We, chỗ trống, having. Trước động từ thêm ing cần động từ be: We are having."],
        ["bigger ____ → than", "After bigger, we compare. We need than.", "Sau bigger là so sánh. Ta cần từ than."],
      ],
      ans: ["are · than", "The answers are, are, and, than.", "Đáp án là are và than."],
    },
    traps: [
      ["Two words = no mark", "If you write two words, you get no mark.", "Nếu viết hai từ, em không được điểm."],
      ["Past or present?", "Check the time. Is the sentence in the past or the present?", "Kiểm tra thời gian. Câu ở quá khứ hay hiện tại?"],
    ],
    tips: [
      ["Make a list of small words", "Make a list: in, on, at, to, for, the, a, some, is, was, have, than.", "Lập danh sách: in, on, at, to, for, the, a, some, is, was, have, than."],
      ["Learn phrases", "Learn phrases like, thanks for, look forward to, and interested in.", "Học các cụm như thanks for, look forward to và interested in."],
    ],
    try: {
      q: "I'm really interested ____ old trains.", o: ["in", "on", "for"], a: 0,
      ask: ["Your turn. Which word is missing?", "Đến lượt em. Còn thiếu từ nào?"],
      answer: ["The answer is A. We say, interested in.", "Đáp án là A. Ta nói interested in."],
    },
    recap: ["What kind of word is missing?", "Write only ONE word.", "Check the time and the spelling."],
  },
  {
    id: "rw6", sk: "rw", n: 6, en: "Write a short email", vi: "Viết email ngắn (từ 25 từ)", mock: "email3",
    intro: [
      ["Hi! In this lesson, we're going to write a short email.", "Chào em! Trong bài này, ta sẽ viết một email ngắn."],
      ["This is Reading and Writing, Part 6.", "Đây là phần Đọc và Viết, Part 6."],
    ],
    look: [
      ["An email to a friend", "You write an email or a note to a friend.", "Em viết email hoặc lời nhắn cho một người bạn."],
      ["3 things to write about", "The question gives you three things to write about.", "Đề bài cho em ba ý cần viết."],
      ["25 words or more", "You write twenty-five words or more.", "Em viết từ hai mươi lăm từ trở lên."],
    ],
    steps: [
      ["Number the 3 points", "First, number the three points: one, two, three.", "Đầu tiên, đánh số ba ý: một, hai, ba."],
      ["Start with Hi + name", "Start with, Hi, and your friend's name.", "Mở đầu bằng Hi và tên người bạn."],
      ["One sentence for each point", "Write at least one sentence for each point. Add a small detail.", "Viết ít nhất một câu cho mỗi ý. Thêm một chi tiết nhỏ."],
      ["Finish and count", "Finish with, See you soon, and your name. Then count your words.", "Kết bằng See you soon và tên em. Rồi đếm số từ."],
    ],
    ex: {
      card: "Invite your English friend Kim to your house. Write an email:\n• invite Kim   • say what you will do   • say how to get there",
      intro: ["Here is a question. Let's plan the answer.", "Đây là một đề bài. Cùng lên ý nhé."],
      think: [
        ["Would you like to come…?", "Point one: Would you like to come to my house on Sunday?", "Ý một: Would you like to come to my house on Sunday?"],
        ["We can… because…", "Point two: We can make pizza, because my mum has a new oven.", "Ý hai: We can make pizza, kèm lý do với because."],
        ["Take bus 12 to…", "Point three: Take bus twelve to the park. I'll wait for you there.", "Ý ba: Take bus 12 to the park. I'll wait for you there."],
      ],
      ans: ["Hi Kim, Would you like to come to my house on Sunday? We can make pizza because my mum has a new oven. Take bus 12 to the park. I'll wait for you there. See you soon, Mai", "Now we put it all together. All three points are there!", "Giờ ta ghép lại. Đủ cả ba ý rồi!"],
    },
    traps: [
      ["Only 2 of the 3 points", "If you forget one point, you lose marks. Check all three.", "Nếu quên một ý, em mất điểm. Hãy kiểm tra đủ ba ý."],
      ["Copying the question", "Don't copy sentences from the question. Use your own words.", "Đừng chép câu trong đề. Hãy viết bằng lời của em."],
    ],
    tips: [
      ["Learn 3 useful starts", "Learn these: Would you like to…? Let's…, and, How about…?", "Học thuộc: Would you like to…? Let's… và How about…?"],
      ["30 to 40 words is great", "Thirty to forty words is great. Longer emails have more mistakes.", "Ba mươi đến bốn mươi từ là đẹp. Viết dài dễ sai hơn."],
    ],
    try: {
      q: "The point is: say what time you will arrive.\nWhich sentence is best?", o: ["I like your house very much.", "What time do you want me to arrive?", "I'll be there at about four o'clock."], a: 2,
      ask: ["Your turn. Which sentence says what time you will arrive?", "Đến lượt em. Câu nào nói em sẽ đến lúc mấy giờ?"],
      answer: ["The answer is C. It gives a time. B only asks a question.", "Đáp án là C. Câu này nêu giờ đến. Còn B chỉ là câu hỏi."],
    },
    recap: ["Number the 3 points.", "Hi + name … See you soon + name.", "25 words or more. Count them!"],
  },
  {
    id: "rw7", sk: "rw", n: 7, en: "Write a story from 3 pictures", vi: "Viết truyện theo 3 tranh (từ 35 từ)", mock: "pics3",
    intro: [
      ["Hello! This is the last writing part: Part 7.", "Xin chào! Đây là phần Viết cuối cùng: Part 7."],
      ["You look at three pictures and tell the story.", "Em nhìn ba bức tranh và kể lại câu chuyện."],
    ],
    look: [
      ["3 pictures", "There are three pictures. Together, they make a story.", "Có ba bức tranh. Ghép lại thành một câu chuyện."],
      ["35 words or more", "You write thirty-five words or more.", "Em viết từ ba mươi lăm từ trở lên."],
      ["Tell the story", "You don't just describe. You tell what happened.", "Em không chỉ tả tranh. Em kể chuyện gì đã xảy ra."],
    ],
    steps: [
      ["Look at all 3 pictures", "Look at all three pictures first. How does the story end?", "Xem cả ba tranh trước. Câu chuyện kết thúc thế nào?"],
      ["Give people names", "Give the people names. It makes the story easier to write.", "Đặt tên cho nhân vật. Như vậy sẽ dễ viết hơn."],
      ["1 or 2 sentences per picture", "Write one or two sentences for each picture. Use past verbs.", "Viết một đến hai câu cho mỗi tranh. Dùng động từ quá khứ."],
      ["Join with One day, Then, so…", "Join them with words like, One day, Then, Suddenly, so and because.", "Nối câu bằng One day, Then, Suddenly, so và because."],
    ],
    ex: {
      card: "1  A boy is flying a kite.     2  The kite is in a tree.     3  A tall man helps him.",
      intro: ["Imagine these three pictures. Let's write.", "Hãy tưởng tượng ba bức tranh này. Cùng viết nhé."],
      think: [
        ["One day, Nam was flying…", "Picture one: One day, Nam was flying his kite in the park.", "Tranh một: One day, Nam was flying his kite in the park."],
        ["Suddenly, it flew into…", "Picture two: Suddenly, it flew into a tree, and he couldn't reach it.", "Tranh hai: Suddenly, it flew into a tree, and he couldn't reach it."],
        ["Then a tall man…, so…", "Picture three: Then a tall man got it down for him, so Nam was very happy.", "Tranh ba: Then a tall man got it down for him, so Nam was very happy."],
      ],
      ans: ["One day, Nam was flying his kite in the park. Suddenly, it flew into a tree, and he couldn't reach it. Then a tall man got it down for him, so Nam was very happy.", "Three pictures, three sentences, and one good story!", "Ba tranh, ba câu, và một câu chuyện hay!"],
    },
    traps: [
      ["There is a boy…", "Don't just write, there is a boy, there is a tree. Tell us what happened.", "Đừng chỉ viết there is a boy, there is a tree. Hãy kể chuyện gì đã xảy ra."],
      ["Missing a picture", "Write about all three pictures, not just one or two.", "Viết về cả ba tranh, không phải chỉ một hay hai."],
    ],
    tips: [
      ["Learn irregular verbs", "Learn past verbs: went, saw, took, found, fell, gave.", "Học động từ quá khứ: went, saw, took, found, fell, gave."],
      ["Add a feeling at the end", "Finish with a feeling: They were tired, but happy.", "Kết bằng cảm xúc: They were tired, but happy."],
    ],
    try: {
      q: "Picture: it's raining and a girl is running to a bus.\nWhich sentence tells a story best?", o: ["It was raining, so Lan ran to catch the bus.", "There is a girl and there is a bus.", "Lan is run to the bus yesterday."], a: 0,
      ask: ["Your turn. Which sentence tells a story best?", "Đến lượt em. Câu nào kể chuyện hay nhất?"],
      answer: ["The answer is A. It uses past verbs, a name, and the word so.", "Đáp án là A. Câu này dùng động từ quá khứ, có tên và từ nối so."],
    },
    recap: ["Look at all 3 pictures first.", "Use past verbs and names.", "One day… Suddenly… Then… so…"],
  },
];
