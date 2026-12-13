// Reading & Writing lesson scripts. Each list item: [on-screen English, narration (English), Vietnamese subtitle].
export default [
  {
    id: "rw1", sk: "rw", n: 1, en: "Read and choose the word", vi: "Đọc định nghĩa, chọn từ", mock: "bank",
    intro: [
      ["Hello, everyone! Welcome to our Flyers lessons.", "Xin chào các em! Chào mừng đến với các bài học Flyers."],
      ["Today we will learn how to do Reading and Writing, Part 1.", "Hôm nay chúng ta học cách làm phần Đọc và Viết, Part 1."],
    ],
    look: [
      ["15 words with pictures", "In this part, there is a box with about fifteen words and pictures.", "Trong phần này có một khung với khoảng mười lăm từ kèm tranh."],
      ["10 definitions to read", "You read ten definitions, and you write the right word for each one.", "Em đọc mười câu định nghĩa và viết từ đúng cho mỗi câu."],
      ["Some words are extra", "Be careful! Some words in the box are extra. You do not need them.", "Cẩn thận nhé! Có vài từ trong khung bị thừa, em không cần dùng."],
    ],
    steps: [
      ["Put the words into groups", "First, read the words and put them into groups: people, animals, places and things.", "Đầu tiên, đọc các từ và chia nhóm: người, con vật, nơi chốn và đồ vật."],
      ["Look at the start of the sentence", "Next, look at the start of the definition. This person means a job. This animal means an animal.", "Tiếp theo, nhìn phần đầu câu định nghĩa. This person nghĩa là một nghề. This animal là một con vật."],
      ["Find a second clue", "Then find a second clue, for example, flies a plane, or has eight legs.", "Sau đó tìm thêm một manh mối nữa, ví dụ: lái máy bay, hay có tám chân."],
      ["Copy the word carefully", "Copy the word carefully. Check the spelling, and write a or an if it is in the box.", "Chép từ thật cẩn thận. Kiểm tra chính tả, và viết cả a hoặc an nếu trong khung có."],
      ["Cross out used words", "Finally, cross out the words you have used.", "Cuối cùng, gạch bỏ những từ em đã dùng."],
    ],
    ex: {
      card: "This person helps animals that are ill.",
      intro: ["Let's do one together. Read the sentence on the screen.", "Cùng làm một câu nhé. Em đọc câu trên màn hình."],
      think: [
        ["\"This person\" → a job", "It starts with, this person. So the answer is a job.", "Câu bắt đầu bằng this person. Vậy đáp án là một nghề."],
        ["Jobs in the box: farmer, vet, nurse", "In the box, we can see three jobs: a farmer, a vet and a nurse.", "Trong khung có ba nghề: nông dân, bác sĩ thú y và y tá."],
        ["\"animals that are ill\" → vet", "The second clue is, animals that are ill. A nurse helps people, not animals.", "Manh mối thứ hai là: con vật bị ốm. Y tá giúp người, không phải con vật."],
      ],
      ans: ["a vet", "So the answer is, a vet. Don't forget the word a!", "Vậy đáp án là a vet, bác sĩ thú y. Đừng quên chữ a nhé!"],
    },
    traps: [
      ["Words from the same group", "Some words are in the same group, like nurse, doctor and dentist. Read the whole sentence.", "Có những từ cùng nhóm, như y tá, bác sĩ và nha sĩ. Hãy đọc hết cả câu."],
      ["Spelling mistakes lose marks", "If you copy the word with a spelling mistake, you lose the mark.", "Nếu chép sai chính tả, em sẽ bị mất điểm."],
      ["\"these\" needs a plural word", "If the definition says, you wear these, the answer is plural, like boots or gloves.", "Nếu định nghĩa nói you wear these, đáp án là số nhiều, như boots hoặc gloves."],
    ],
    tips: [
      ["Easy ones first", "Do the easy definitions first. Then the hard ones are easier.", "Làm những câu dễ trước. Khi đó những câu khó sẽ dễ hơn."],
      ["Use each word only once", "You use each word only once.", "Mỗi từ chỉ dùng một lần."],
      ["Learn words by topic", "Learn new words by topic: jobs, animals, places and clothes.", "Học từ mới theo chủ đề: nghề nghiệp, con vật, nơi chốn và quần áo."],
    ],
    try: {
      q: "This person cuts your hair.", o: ["a hairdresser", "a dentist", "a waiter"], a: 0,
      ask: ["Now it's your turn. Read the definition and choose the word.", "Bây giờ đến lượt em. Đọc định nghĩa và chọn từ đúng."],
      answer: ["The answer is A, a hairdresser. A hairdresser cuts your hair.", "Đáp án là A, thợ cắt tóc. Thợ cắt tóc cắt tóc cho em."],
    },
    recap: ["This person = a job. This animal = an animal.", "Find two clues before you write.", "Copy the word with a or an. Check spelling."],
  },
  {
    id: "rw2", sk: "rw", n: 2, en: "Read the conversation", vi: "Đọc hội thoại, chọn câu trả lời", mock: "dialogue",
    intro: [
      ["Hello! In this lesson, we will learn Reading and Writing, Part 2.", "Xin chào! Trong bài này, chúng ta học phần Đọc và Viết, Part 2."],
      ["It's a conversation between two people.", "Đây là một đoạn hội thoại giữa hai người."],
    ],
    look: [
      ["One person speaks", "You read what the first person says.", "Em đọc câu người thứ nhất nói."],
      ["Choose the answer: A to H", "Then you choose what the second person says, from the answers A to H.", "Sau đó em chọn câu trả lời của người thứ hai, từ A đến H."],
      ["Some answers are extra", "There are more answers than questions, so some are not used.", "Có nhiều câu trả lời hơn câu hỏi, nên có câu không được dùng."],
    ],
    steps: [
      ["Read the example first", "First, read the introduction and the example. What are they talking about?", "Đầu tiên, đọc phần giới thiệu và câu ví dụ. Hai người đang nói về chuyện gì?"],
      ["What kind of question is it?", "Look at the question word. Where needs a place. When needs a time.", "Nhìn từ để hỏi. Where cần nơi chốn. When cần thời gian."],
      ["Yes or No questions", "If the question starts with Do, Did, Can or Have, the answer often starts with yes or no.", "Nếu câu hỏi bắt đầu bằng Do, Did, Can hay Have, câu trả lời thường bắt đầu bằng yes hoặc no."],
      ["Read the next line too", "Read the next line of the conversation. It must follow the answer.", "Đọc cả câu tiếp theo của hội thoại. Nó phải nối tiếp được câu trả lời."],
    ],
    ex: {
      card: "Kim: Where did you buy your new bike?   A) Last Saturday.   B) At the shop near the station.   C) It's red.",
      intro: ["Let's look at an example.", "Cùng xem một ví dụ nhé."],
      think: [
        ["Where → a place", "Kim asks, where. So we need a place.", "Kim hỏi where, ở đâu. Vậy ta cần một nơi chốn."],
        ["A = time, C = colour", "Answer A is a time, and answer C is a colour. They are wrong.", "Câu A là thời gian, câu C là màu sắc. Cả hai đều sai."],
      ],
      ans: ["B: At the shop near the station.", "So the answer is B. At the shop near the station.", "Vậy đáp án là B: Ở cửa hàng gần nhà ga."],
    },
    traps: [
      ["Same words ≠ right answer", "An answer with the same words as the question is not always right.", "Câu trả lời có từ giống câu hỏi chưa chắc đã đúng."],
      ["Not only yes or no", "Sometimes the answer is, I think so, or, not yet, instead of yes or no.", "Đôi khi câu trả lời là I think so hoặc not yet, thay vì yes hay no."],
    ],
    tips: [
      ["Who → a person · How long → time", "Remember: who needs a person, and how long needs an amount of time.", "Nhớ nhé: who cần một người, how long cần một khoảng thời gian."],
      ["Read the pair aloud in your head", "Read the question and your answer together in your head. Does it sound natural?", "Đọc thầm câu hỏi và câu trả lời cùng nhau. Nghe có tự nhiên không?"],
    ],
    try: {
      q: "\"How often do you go swimming?\"", o: ["Twice a week.", "At the pool.", "With my dad."], a: 0,
      ask: ["Your turn! Choose the best answer.", "Đến lượt em! Chọn câu trả lời đúng nhất."],
      answer: ["The answer is A, twice a week. How often asks about how many times.", "Đáp án là A, hai lần một tuần. How often hỏi về số lần."],
    },
    recap: ["Look at the question word first.", "Where = place · When = time · Who = person.", "Check that the next line follows."],
  },
  {
    id: "rw3", sk: "rw", n: 3, en: "Complete the story", vi: "Điền từ vào câu chuyện", mock: "story",
    intro: [
      ["Hello! Today it's Reading and Writing, Part 3.", "Xin chào! Hôm nay là phần Đọc và Viết, Part 3."],
      ["You complete a story with words from a box.", "Em điền từ trong khung vào một câu chuyện."],
    ],
    look: [
      ["A story with 5 gaps", "There is a story with five gaps.", "Có một câu chuyện với năm chỗ trống."],
      ["Words with pictures in a box", "You choose words from a box. Some words are extra.", "Em chọn từ trong khung. Có vài từ bị thừa."],
      ["Question 6: choose the best title", "In question six, you choose the best name for the story.", "Ở câu sáu, em chọn tên hay nhất cho câu chuyện."],
    ],
    steps: [
      ["Read the whole story first", "First, read the whole story once. What happens?", "Đầu tiên, đọc cả câu chuyện một lần. Chuyện gì xảy ra?"],
      ["What kind of word is missing?", "Then look at each gap. Do you need a noun, a verb or an adjective?", "Sau đó nhìn từng chỗ trống. Em cần danh từ, động từ hay tính từ?"],
      ["a / the → noun · very → adjective", "After a or the, we need a noun. After very, we need an adjective.", "Sau a hoặc the cần danh từ. Sau very cần tính từ."],
      ["Check the meaning", "Choose a word that is the right kind and has the right meaning.", "Chọn từ đúng loại và đúng nghĩa."],
      ["Title: about the whole story", "For the title, choose the one about the whole story, not one small part.", "Với tên truyện, chọn tên nói về cả câu chuyện, không chỉ một chi tiết."],
    ],
    ex: {
      card: "Sara was very ___ because she lost her favourite toy.   ( sad · sandwich · swim )",
      intro: ["Let's try this sentence.", "Cùng thử câu này nhé."],
      think: [
        ["very + adjective", "After very, we need an adjective.", "Sau very, ta cần một tính từ."],
        ["sandwich = noun, swim = verb", "Sandwich is a noun and swim is a verb. They don't fit.", "Sandwich là danh từ, swim là động từ. Chúng không hợp."],
        ["lost her toy → sad", "She lost her favourite toy, so she feels sad.", "Cô bé làm mất đồ chơi yêu thích, nên cô bé buồn."],
      ],
      ans: ["sad", "The answer is, sad.", "Đáp án là sad, buồn."],
    },
    traps: [
      ["Two words of the same kind", "Sometimes two adjectives fit, like excited and bored. Read the sentence before and after.", "Đôi khi có hai tính từ đều hợp, như excited và bored. Đọc câu trước và câu sau."],
      ["some + plural noun", "After some, we often need a plural noun.", "Sau some, ta thường cần danh từ số nhiều."],
    ],
    tips: [
      ["Pictures help you remember", "The pictures next to the words help you remember the meaning.", "Tranh bên cạnh từ giúp em nhớ nghĩa."],
      ["Read again with your word", "Read the sentence again with your word in it.", "Đọc lại câu với từ em đã điền."],
    ],
    try: {
      q: "The children were ___ because they were going to the zoo.", o: ["excited", "bored", "tired"], a: 0,
      ask: ["Your turn. Which word is right?", "Đến lượt em. Từ nào đúng?"],
      answer: ["The answer is A, excited. Going to the zoo is fun!", "Đáp án là A, háo hức. Đi sở thú rất vui mà!"],
    },
    recap: ["Read the whole story first.", "Noun, verb or adjective? Then check the meaning.", "The title is about the whole story."],
  },
  {
    id: "rw4", sk: "rw", n: 4, en: "Choose the right word", vi: "Chọn từ đúng A, B, C", mock: "abc",
    intro: [
      ["Hello! Let's learn Reading and Writing, Part 4.", "Xin chào! Cùng học phần Đọc và Viết, Part 4."],
      ["This part is about grammar.", "Phần này kiểm tra ngữ pháp."],
    ],
    look: [
      ["A text about animals, places or science", "You read a text about an animal, a place, or something in science.", "Em đọc một bài về con vật, nơi chốn hoặc khoa học."],
      ["10 gaps · 3 choices each", "There are ten gaps, and you choose A, B or C for each gap.", "Có mười chỗ trống, mỗi chỗ em chọn A, B hoặc C."],
    ],
    steps: [
      ["Read the title and first line", "First, read the title and the first sentence. What is the text about?", "Đầu tiên, đọc tiêu đề và câu đầu. Bài nói về gì?"],
      ["Read the whole sentence", "Read the whole sentence with the gap, not just the words next to it.", "Đọc cả câu có chỗ trống, không chỉ vài từ bên cạnh."],
      ["How are A, B, C different?", "Look at the three choices. Are they different verb forms, or prepositions, or comparatives?", "Nhìn ba lựa chọn. Chúng khác nhau về dạng động từ, giới từ hay so sánh?"],
      ["Use a grammar rule", "Use the grammar rule, then read the sentence again.", "Áp dụng quy tắc ngữ pháp, rồi đọc lại câu."],
    ],
    ex: {
      card: "Elephants ___ a lot of water every day.   A) drink   B) drinks   C) drinking",
      intro: ["Here is an example.", "Đây là một ví dụ."],
      think: [
        ["Three forms of the verb drink", "The three choices are forms of the verb, drink.", "Ba lựa chọn là các dạng của động từ drink."],
        ["Elephants = plural", "Elephants is plural, and it is a fact, so we use the present simple.", "Elephants là số nhiều, và đây là sự thật, nên dùng hiện tại đơn."],
        ["Plural → no -s", "With a plural subject, we don't add s.", "Với chủ ngữ số nhiều, ta không thêm s."],
      ],
      ans: ["A) drink", "So the answer is A, drink.", "Vậy đáp án là A, drink."],
    },
    traps: [
      ["than · then · that", "Than, then and that look similar. After a comparative, use than.", "Than, then và that trông giống nhau. Sau so sánh hơn, dùng than."],
      ["its ≠ it's", "Its means, belonging to it. It's means, it is.", "Its nghĩa là của nó. It's nghĩa là it is."],
    ],
    tips: [
      ["Common: verbs, prepositions, linking words", "Common questions test verbs, prepositions, linking words and comparatives.", "Câu hỏi thường kiểm tra động từ, giới từ, từ nối và so sánh."],
      ["Study the grammar section", "Study the grammar section on our website before you practise.", "Học mục Ngữ pháp trên website trước khi luyện."],
    ],
    try: {
      q: "A cheetah is the ___ animal on land.", o: ["fast", "faster", "fastest"], a: 2,
      ask: ["Your turn. Choose A, B or C.", "Đến lượt em. Chọn A, B hoặc C."],
      answer: ["The answer is C, fastest. After the, we use the superlative.", "Đáp án là C, fastest. Sau the, ta dùng so sánh nhất."],
    },
    recap: ["Read the whole sentence.", "Find how A, B and C are different.", "Use a grammar rule, then read again."],
  },
  {
    id: "rw5", sk: "rw", n: 5, en: "Complete the sentences", vi: "Hoàn thành câu (1–4 từ)", mock: "sentences",
    intro: [
      ["Hello! Today we learn Reading and Writing, Part 5.", "Xin chào! Hôm nay chúng ta học phần Đọc và Viết, Part 5."],
      ["You read a story and complete sentences about it.", "Em đọc một câu chuyện và hoàn thành các câu về nó."],
    ],
    look: [
      ["A story with pictures", "There is a story in three parts, with pictures.", "Có một câu chuyện ba đoạn, kèm tranh."],
      ["7 sentences to complete", "You complete seven sentences.", "Em hoàn thành bảy câu."],
      ["Write 1, 2, 3 or 4 words", "Use one, two, three or four words from the story. Never more than four!", "Dùng một, hai, ba hoặc bốn từ trong truyện. Không bao giờ quá bốn từ!"],
    ],
    steps: [
      ["Read the sentence first", "First, read the sentence. What information do you need?", "Đầu tiên, đọc câu cần hoàn thành. Em cần tìm thông tin gì?"],
      ["Find it in the story", "Find the information in the story. The questions follow the story in order.", "Tìm thông tin trong truyện. Các câu hỏi đi theo thứ tự câu chuyện."],
      ["Copy words from the story", "Copy the words from the story. Sometimes you change my to his or her.", "Chép từ trong truyện. Đôi khi em đổi my thành his hoặc her."],
      ["Count: 4 words or fewer", "Count the words. Four or fewer. Then read the full sentence again.", "Đếm số từ: bốn từ trở xuống. Rồi đọc lại cả câu."],
    ],
    ex: {
      card: "Story: \"Lucy's grandmother lives in a small village near the sea.\"   Sentence: Lucy's grandmother lives near ___ .",
      intro: ["Let's look at this example.", "Cùng xem ví dụ này."],
      think: [
        ["We need a place: near what?", "The sentence asks, near what? We need a place.", "Câu hỏi: gần cái gì? Ta cần một nơi chốn."],
        ["The story says: near the sea", "The story says, near the sea.", "Câu chuyện viết: near the sea, gần biển."],
        ["the sea = 2 words ✓", "The sea is two words, and the sentence is correct.", "The sea là hai từ, và câu hoàn chỉnh đúng ngữ pháp."],
      ],
      ans: ["the sea", "The answer is, the sea.", "Đáp án là the sea."],
    },
    traps: [
      ["More than 4 words = wrong", "If you write more than four words, it is wrong, even if the meaning is right.", "Nếu viết quá bốn từ là sai, dù ý đúng."],
      ["Don't forget a or the", "Without a or the, the sentence may be wrong.", "Thiếu a hoặc the, câu có thể bị sai."],
      ["my bag → his bag", "The story says, my bag, but the sentence is about Tom. Write, his bag.", "Truyện viết my bag, nhưng câu nói về Tom. Hãy viết his bag."],
    ],
    tips: [
      ["Underline names, numbers, places", "Underline names, numbers and places in the story. Questions often ask about them.", "Gạch chân tên người, con số và địa điểm. Câu hỏi hay hỏi vào đó."],
      ["Copy the spelling carefully", "Copy the spelling carefully from the story.", "Chép chính tả thật cẩn thận từ trong truyện."],
    ],
    try: {
      q: "Story: \"Ben went to the market with his aunt.\"   Ben went to the market with ___ .", o: ["his aunt", "the market", "Ben's aunt went"], a: 0,
      ask: ["Your turn. Which words complete the sentence?", "Đến lượt em. Những từ nào hoàn thành câu?"],
      answer: ["The answer is A, his aunt. Two words, and the sentence is correct.", "Đáp án là A, his aunt. Hai từ, và câu đúng ngữ pháp."],
    },
    recap: ["Find the answer in the story, in order.", "Write 1 to 4 words only.", "Read the full sentence again."],
  },
  {
    id: "rw6", sk: "rw", n: 6, en: "Write one word", vi: "Viết 1 từ vào chỗ trống", mock: "letter",
    intro: [
      ["Hello! It's time for Reading and Writing, Part 6.", "Xin chào! Đến lúc học phần Đọc và Viết, Part 6."],
      ["You write small but important words.", "Em viết những từ nhỏ nhưng quan trọng."],
    ],
    look: [
      ["A letter, email or diary", "You read a letter, an email or a diary.", "Em đọc một lá thư, email hoặc nhật ký."],
      ["5 gaps · no word box", "There are five gaps, and there is no word box.", "Có năm chỗ trống và không có khung từ."],
      ["Exactly one word", "You write exactly one word in each gap.", "Mỗi chỗ trống em viết đúng một từ."],
    ],
    steps: [
      ["Read the whole text", "First, read the whole text before you write.", "Đầu tiên, đọc cả đoạn trước khi viết."],
      ["Look before and after the gap", "Look at the words before and after the gap. Many gaps are fixed phrases.", "Nhìn các từ trước và sau chỗ trống. Nhiều chỗ là cụm từ cố định."],
      ["Which kind of word?", "Think: is it a preposition, an article, a pronoun, a verb, or a linking word?", "Nghĩ xem: đó là giới từ, mạo từ, đại từ, động từ hay từ nối?"],
      ["Write one word, spelt correctly", "Write one word, and spell it correctly.", "Viết một từ, đúng chính tả."],
    ],
    ex: {
      card: "I'm very good ___ drawing.",
      intro: ["Look at this sentence.", "Hãy nhìn câu này."],
      think: [
        ["good ___ drawing", "We say, good at something.", "Ta nói good at, giỏi về cái gì đó."],
        ["Fixed phrase: good at + -ing", "It's a fixed phrase: good at, plus a verb with ing.", "Đây là cụm cố định: good at cộng động từ thêm ing."],
      ],
      ans: ["at", "So the answer is, at.", "Vậy đáp án là at."],
    },
    traps: [
      ["Two words = wrong", "If you write two words, like went to, it is wrong.", "Nếu viết hai từ, như went to, là sai."],
      ["Diary → past tense", "A diary is often in the past tense. Check the verbs.", "Nhật ký thường dùng thì quá khứ. Kiểm tra các động từ."],
    ],
    tips: [
      ["Learn: thank you for, listen to, wait for", "Learn useful phrases: thank you for, listen to, wait for, afraid of, interested in.", "Học các cụm hay gặp: thank you for, listen to, wait for, afraid of, interested in."],
      ["is / are · was / were", "Look at the subject to choose is or are, was or were.", "Nhìn chủ ngữ để chọn is hay are, was hay were."],
    ],
    try: {
      q: "Thank you ___ the birthday card!", o: ["for", "to", "of"], a: 0,
      ask: ["Your turn. Which word goes in the gap?", "Đến lượt em. Từ nào điền vào chỗ trống?"],
      answer: ["The answer is A. We say, thank you for.", "Đáp án là A. Ta nói thank you for."],
    },
    recap: ["Exactly one word in each gap.", "Look before and after the gap.", "Learn fixed phrases: good at, thank you for."],
  },
  {
    id: "rw7", sk: "rw", n: 7, en: "Write a story", vi: "Viết truyện theo tranh", mock: "pics3",
    intro: [
      ["Hello! Today we learn Reading and Writing, Part 7.", "Xin chào! Hôm nay chúng ta học phần Đọc và Viết, Part 7."],
      ["You will write a short story!", "Em sẽ viết một câu chuyện ngắn!"],
    ],
    look: [
      ["Three pictures", "There are three pictures. They tell a story.", "Có ba bức tranh. Chúng kể một câu chuyện."],
      ["20 words or more", "You write the story in twenty words or more.", "Em viết câu chuyện từ hai mươi từ trở lên."],
    ],
    steps: [
      ["Who? Where? What happens?", "Look at all three pictures. Who is it? Where are they? What happens?", "Nhìn cả ba tranh. Ai? Ở đâu? Chuyện gì xảy ra?"],
      ["1 or 2 sentences per picture", "Write one or two sentences for each picture.", "Viết một hoặc hai câu cho mỗi tranh."],
      ["Past tense + linking words", "Use the past tense, and linking words: first, then, suddenly, in the end.", "Dùng thì quá khứ và từ nối: first, then, suddenly, in the end."],
      ["Give the person a name", "Give your character a name. It makes the story clear.", "Đặt tên cho nhân vật. Câu chuyện sẽ rõ ràng hơn."],
      ["Check: capitals, full stops, 20 words", "Check capital letters, full stops, spelling, and count your words.", "Kiểm tra chữ hoa, dấu chấm, chính tả và đếm số từ."],
    ],
    ex: {
      card: "Pictures: 1) a girl gives her cat some fish   2) the cat runs up a tree   3) Dad gets a ladder and brings the cat down",
      intro: ["Let's write a story together.", "Cùng viết một câu chuyện nhé."],
      think: [
        ["1: Last Sunday, Mai was giving her cat some fish.", "Picture one. Last Sunday, Mai was giving her cat some fish.", "Tranh một. Chủ nhật tuần trước, Mai đang cho mèo ăn cá."],
        ["2: Suddenly, the cat ran up a tall tree.", "Picture two. Suddenly, the cat ran up a tall tree.", "Tranh hai. Bỗng nhiên, con mèo chạy lên một cái cây cao."],
        ["3: Mai's dad got a ladder and brought the cat down.", "Picture three. Mai's dad got a ladder and brought the cat down.", "Tranh ba. Bố của Mai lấy thang và đưa con mèo xuống."],
        ["End: In the end, Mai was very happy.", "And to finish: In the end, Mai was very happy.", "Và kết thúc: Cuối cùng, Mai rất vui."],
      ],
      ans: ["Over 30 words · past tense · linking words ✓", "That's more than thirty words, in the past tense, with linking words. Great!", "Vậy là hơn ba mươi từ, thì quá khứ, có từ nối. Tuyệt vời!"],
    },
    traps: [
      ["Write about all 3 pictures", "Don't stop after picture one. Write about all three pictures.", "Đừng dừng ở tranh một. Hãy viết về cả ba tranh."],
      ["Don't mix present and past", "Don't mix the present and the past tense.", "Đừng trộn lẫn thì hiện tại và quá khứ."],
      ["Not one very long sentence", "Don't write one very long sentence with no full stops.", "Đừng viết một câu rất dài mà không có dấu chấm."],
    ],
    tips: [
      ["Start: One day, … / Last weekend, …", "Easy ways to start: One day, or, Last weekend.", "Cách mở đầu dễ: One day, hoặc Last weekend."],
      ["Add feelings: happy, worried, surprised", "Add feelings: happy, sad, worried, surprised.", "Thêm cảm xúc: vui, buồn, lo lắng, ngạc nhiên."],
      ["30 to 40 words is just right", "Thirty to forty words is just right. Enough ideas, and fewer mistakes.", "Ba mươi đến bốn mươi từ là vừa: đủ ý mà ít lỗi."],
    ],
    try: {
      q: "Which sentence uses the past tense correctly?", o: ["She find a small bird.", "She found a small bird.", "She finding a small bird."], a: 1,
      ask: ["Your turn. Choose the correct sentence.", "Đến lượt em. Chọn câu đúng."],
      answer: ["The answer is B. Find becomes found in the past.", "Đáp án là B. Find chuyển thành found ở thì quá khứ."],
    },
    recap: ["Write about all three pictures.", "Use the past tense and linking words.", "20 words or more. Check your writing."],
  },
];
