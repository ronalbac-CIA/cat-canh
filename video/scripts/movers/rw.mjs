// Movers Reading & Writing lesson scripts. Each list item: [on-screen English, narration (English), Vietnamese subtitle].
export default [
  {
    id: "rw1", sk: "rw", n: 1, en: "Read and choose the word", vi: "Đọc định nghĩa, chọn từ", mock: "bank8",
    intro: [
      ["Hello, everyone! Welcome to our Movers lessons.", "Xin chào các em! Chào mừng đến với các bài học Movers."],
      ["Today we will learn Reading and Writing, Part 1.", "Hôm nay chúng ta học phần Đọc và Viết, Part 1."],
    ],
    look: [
      ["Words with pictures", "In this part, there are some words with pictures.", "Trong phần này có một số từ kèm tranh."],
      ["5 definitions to read", "You read five short definitions, and you copy the right word.", "Em đọc năm câu định nghĩa ngắn và chép từ đúng."],
      ["Some words are extra", "There are more words than sentences, so some words are extra.", "Số từ nhiều hơn số câu, nên có vài từ bị thừa."],
    ],
    steps: [
      ["Read every word", "First, read every word in the box and look at the pictures.", "Đầu tiên, đọc từng từ trong khung và nhìn tranh."],
      ["Look at the start", "Next, look at the start of the sentence. A person, an animal, a place or a thing?", "Tiếp theo, nhìn phần đầu câu. Đó là người, con vật, nơi chốn hay đồ vật?"],
      ["Find a second clue", "Then find a second clue in the sentence.", "Sau đó tìm thêm một manh mối nữa trong câu."],
      ["Copy carefully", "Copy the word carefully, with a or an.", "Chép từ thật cẩn thận, kèm cả a hoặc an."],
    ],
    ex: {
      card: "This is a person who helps people when they are ill in hospital.",
      intro: ["Let's do one together. Read the sentence on the screen.", "Cùng làm một câu nhé. Em đọc câu trên màn hình."],
      think: [
        ["\"a person\" → a job", "It says, a person. So we need a job.", "Câu nói a person, một người. Vậy cần một nghề."],
        ["Jobs: a nurse, a cook, a farmer", "In the box, there are three jobs: a nurse, a cook and a farmer.", "Trong khung có ba nghề: y tá, đầu bếp và nông dân."],
        ["\"ill in hospital\" → nurse", "The second clue is, ill in hospital. A nurse works in a hospital.", "Manh mối thứ hai là: bị ốm ở bệnh viện. Y tá làm việc ở bệnh viện."],
      ],
      ans: ["a nurse", "So the answer is, a nurse.", "Vậy đáp án là a nurse, y tá."],
    },
    traps: [
      ["Same group, different meaning", "Some words are in the same group. Read the whole sentence.", "Có những từ cùng nhóm. Hãy đọc hết cả câu."],
      ["Spelling mistakes", "If you copy the word with a mistake, you lose the mark.", "Nếu chép sai chính tả, em sẽ mất điểm."],
    ],
    tips: [
      ["Learn words in groups", "Learn words in groups: people, animals, places and food.", "Học từ theo nhóm: người, con vật, nơi chốn và đồ ăn."],
      ["Use each word once", "You use each word only once.", "Mỗi từ chỉ dùng một lần."],
    ],
    try: {
      q: "You can borrow books from this place.", o: ["a market", "a library", "a cafe"], a: 1,
      ask: ["Now it's your turn. Read the definition and choose the word.", "Bây giờ đến lượt em. Đọc định nghĩa và chọn từ đúng."],
      answer: ["The answer is B, a library. You borrow books from a library.", "Đáp án là B, thư viện. Em mượn sách ở thư viện."],
    },
    recap: ["A person, an animal, a place or a thing?", "Find two clues in the sentence.", "Copy the word with a or an."],
  },
  {
    id: "rw2", sk: "rw", n: 2, en: "Read and choose A, B or C", vi: "Hội thoại, chọn A, B hoặc C", mock: "abc3",
    intro: [
      ["Hello! In this lesson, we will learn Reading and Writing, Part 2.", "Xin chào! Trong bài này, chúng ta học phần Đọc và Viết, Part 2."],
      ["Two people are talking.", "Có hai người đang nói chuyện."],
    ],
    look: [
      ["One person speaks", "You read what the first person says.", "Em đọc câu người thứ nhất nói."],
      ["Choose A, B or C", "Then you choose the best answer: A, B or C.", "Sau đó em chọn câu trả lời hay nhất: A, B hoặc C."],
      ["6 questions", "There are six questions and one example.", "Có sáu câu hỏi và một câu ví dụ."],
    ],
    steps: [
      ["Read the example", "First, read the example. What are they talking about?", "Đầu tiên, đọc câu ví dụ. Hai người đang nói về chuyện gì?"],
      ["Look at the question word", "Look at the question word. Where needs a place. When needs a time.", "Nhìn từ để hỏi. Where cần nơi chốn. When cần thời gian."],
      ["Yes or No questions", "For questions like, can you, or do you, the answer often starts with yes or no.", "Với câu hỏi như can you hay do you, câu trả lời thường bắt đầu bằng yes hoặc no."],
      ["Try each answer", "Try each answer. Which one sounds right?", "Thử từng câu trả lời. Câu nào nghe hợp lý nhất?"],
    ],
    ex: {
      card: "Sam: Where do you go swimming?   A  On Saturday.   B  At the sports centre.   C  Yes, I do.",
      intro: ["Let's look at an example.", "Cùng xem một ví dụ nhé."],
      think: [
        ["Where → a place", "The question word is, where. We need a place.", "Từ để hỏi là where. Chúng ta cần một nơi chốn."],
        ["A = time, C = yes / no", "A is a time. C is a yes or no answer.", "A là thời gian. C là câu trả lời có hoặc không."],
      ],
      ans: ["B  At the sports centre.", "So the answer is B. At the sports centre.", "Vậy đáp án là B. Ở trung tâm thể thao."],
    },
    traps: [
      ["Same words, wrong meaning", "Some answers have the same words as the question, but they are wrong.", "Có câu trả lời chứa từ giống câu hỏi nhưng lại sai."],
      ["Can you…? Yes, I can.", "Can you needs, yes, I can. Not, yes, I do.", "Can you cần trả lời yes, I can, không phải yes, I do."],
    ],
    tips: [
      ["Learn short answers", "Learn short answers like, good idea, me too, and sorry, I can't.", "Học các câu đáp ngắn như: ý hay đấy, mình cũng vậy, xin lỗi, mình không làm được."],
      ["Read from the start", "Read the conversation from the start, so you understand the story.", "Đọc đoạn hội thoại từ đầu để hiểu câu chuyện."],
    ],
    try: {
      q: "Ben: When is your birthday?", o: ["I'm nine.", "On Tuesday.", "At my house."], a: 1,
      ask: ["Your turn. Read Ben's question and choose the answer.", "Đến lượt em. Đọc câu hỏi của Ben và chọn câu trả lời."],
      answer: ["The answer is B, on Tuesday. When needs a time or a day.", "Đáp án là B, vào thứ Ba. When cần thời gian hoặc một ngày."],
    },
    recap: ["Look at the question word.", "Yes / No questions need yes or no.", "Try each answer: which sounds right?"],
  },
  {
    id: "rw3", sk: "rw", n: 3, en: "Read the story and choose words", vi: "Điền từ vào truyện", mock: "story",
    intro: [
      ["Hi! Today we will learn Reading and Writing, Part 3.", "Chào các em! Hôm nay chúng ta học phần Đọc và Viết, Part 3."],
      ["You read a story and choose words.", "Em đọc một câu chuyện và chọn từ."],
    ],
    look: [
      ["A story with 5 gaps", "There is a story with five gaps.", "Có một câu chuyện với năm chỗ trống."],
      ["Words with pictures", "You choose words from a box. The words have pictures.", "Em chọn từ trong khung. Các từ có tranh kèm theo."],
      ["Question 6: the title", "Then, in question six, you choose the best name for the story.", "Sau đó, ở câu sáu, em chọn tên hay nhất cho câu chuyện."],
    ],
    steps: [
      ["Read the whole story", "First, read the whole story once.", "Đầu tiên, đọc cả câu chuyện một lần."],
      ["What kind of word?", "At each gap, ask: do I need a noun, a verb, or an adjective?", "Ở mỗi chỗ trống, hỏi: cần danh từ, động từ hay tính từ?"],
      ["Read before and after", "Read the words before and after the gap.", "Đọc các từ trước và sau chỗ trống."],
      ["Choose a title for the whole story", "For the title, think about the whole story, not one part.", "Khi chọn tên, nghĩ về cả câu chuyện, không chỉ một đoạn."],
    ],
    ex: {
      card: "\"It was very ___, so Lily put on her coat and her scarf.\"   cold · hungry · funny",
      intro: ["Let's try this sentence.", "Cùng thử câu này nhé."],
      think: [
        ["very ___ → an adjective", "After the word very, we need an adjective.", "Sau từ very, chúng ta cần một tính từ."],
        ["coat and scarf → cold", "Lily put on her coat and her scarf. So the weather was cold.", "Lily mặc áo khoác và quàng khăn. Vậy trời lạnh."],
      ],
      ans: ["cold", "The answer is, cold.", "Đáp án là cold, lạnh."],
    },
    traps: [
      ["Right kind, wrong meaning", "Some words are the right kind of word, but the meaning is wrong.", "Có từ đúng loại nhưng sai nghĩa."],
      ["A title about one part only", "Some titles are only about the start of the story.", "Có tên truyện chỉ nói về phần đầu câu chuyện."],
    ],
    tips: [
      ["a / the + noun", "After a, an or the, you usually need a noun.", "Sau a, an hoặc the, thường cần một danh từ."],
      ["Read it again", "When you finish, read the whole story again.", "Làm xong, hãy đọc lại cả câu chuyện."],
    ],
    try: {
      q: "Tom was ___, so he had a big sandwich.", o: ["hungry", "tired", "loud"], a: 0,
      ask: ["Your turn. Which word is best?", "Đến lượt em. Từ nào hợp nhất?"],
      answer: ["The answer is A, hungry. He ate a big sandwich because he was hungry.", "Đáp án là A, đói. Cậu ấy ăn bánh mì to vì cậu ấy đói."],
    },
    recap: ["Read the whole story first.", "Noun, verb or adjective?", "The title is about the whole story."],
  },
  {
    id: "rw4", sk: "rw", n: 4, en: "Choose the right word", vi: "Chọn từ đúng A, B, C", mock: "abc",
    intro: [
      ["Hello! This lesson is about Reading and Writing, Part 4.", "Xin chào! Bài này nói về phần Đọc và Viết, Part 4."],
      ["It tests your grammar.", "Phần này kiểm tra ngữ pháp của em."],
    ],
    look: [
      ["A short text", "There is a short text about animals, places or people.", "Có một bài đọc ngắn về con vật, nơi chốn hoặc con người."],
      ["5 gaps", "There are five gaps.", "Có năm chỗ trống."],
      ["3 words for each gap", "For each gap, you choose one of three words.", "Mỗi chỗ trống, em chọn một trong ba từ."],
    ],
    steps: [
      ["Read the title and text", "First, read the title and the whole text.", "Đầu tiên, đọc tiêu đề và cả bài."],
      ["One or many?", "Look at the subject. Is it one thing, or many things?", "Nhìn chủ ngữ. Là một vật hay nhiều vật?"],
      ["Now or in the past?", "Is the sentence about now, or about the past?", "Câu nói về hiện tại hay quá khứ?"],
      ["Look for helper words", "Look for helper words. Than means bigger, or taller. Can needs a simple verb.", "Tìm từ gợi ý. Than đi với so sánh hơn. Can đi với động từ nguyên mẫu."],
    ],
    ex: {
      card: "\"Dolphins ___ very clever animals.\"   is · are · be",
      intro: ["Let's look at this sentence.", "Cùng xem câu này nhé."],
      think: [
        ["Dolphins = many", "Dolphins means many dolphins. It's plural.", "Dolphins là nhiều con cá heo, số nhiều."],
        ["Now + many → are", "The sentence is about now. So we use, are.", "Câu nói về hiện tại. Vậy ta dùng are."],
      ],
      ans: ["are", "The answer is, are. Dolphins are very clever animals.", "Đáp án là are. Cá heo là loài vật rất thông minh."],
    },
    traps: [
      ["Plural subject + is", "Don't use is or has with a plural subject.", "Đừng dùng is hoặc has với chủ ngữ số nhiều."],
      ["their, there, they", "Their, there and they sound similar. Check the meaning.", "Their, there và they nghe giống nhau. Hãy kiểm tra nghĩa."],
    ],
    tips: [
      ["Say it quietly", "Say the sentence quietly with each word. The right one often sounds best.", "Đọc thầm câu với từng từ. Từ đúng thường nghe tự nhiên nhất."],
      ["Practise grammar", "Practise comparatives, was and were, and who, which and where.", "Ôn so sánh, was và were, và who, which, where."],
    ],
    try: {
      q: "A whale is ___ than a shark.", o: ["big", "bigger", "biggest"], a: 1,
      ask: ["Your turn. Choose the right word.", "Đến lượt em. Chọn từ đúng."],
      answer: ["The answer is B, bigger. We use bigger with than.", "Đáp án là B, bigger. Ta dùng bigger với than."],
    },
    recap: ["One or many?", "Now or in the past?", "than → bigger, taller, better"],
  },
  {
    id: "rw5", sk: "rw", n: 5, en: "Complete sentences about a story", vi: "Hoàn thành câu theo truyện", mock: "sentences",
    intro: [
      ["Hi! Today we will learn Reading and Writing, Part 5.", "Chào các em! Hôm nay chúng ta học phần Đọc và Viết, Part 5."],
      ["You read a story and complete sentences.", "Em đọc một câu chuyện và hoàn thành câu."],
    ],
    look: [
      ["A story in 3 parts", "There is a story in three parts, with pictures.", "Có một câu chuyện chia ba đoạn, có tranh."],
      ["7 sentences", "You complete seven sentences about the story.", "Em hoàn thành bảy câu về câu chuyện."],
      ["1, 2 or 3 words", "You can write one, two or three words.", "Em có thể viết một, hai hoặc ba từ."],
    ],
    steps: [
      ["Read and look", "Read each part and look at the picture.", "Đọc từng đoạn và nhìn tranh."],
      ["Find the key words", "Read the sentence. Find the key words, like names and places.", "Đọc câu cần hoàn thành. Tìm từ khóa như tên người, nơi chốn."],
      ["Find them in the story", "Find the same words in the story. The questions are in story order.", "Tìm những từ đó trong truyện. Câu hỏi đi theo thứ tự câu chuyện."],
      ["Copy and check", "Copy the missing words. Then read the whole sentence again.", "Chép phần còn thiếu, rồi đọc lại cả câu."],
    ],
    ex: {
      card: "Story: \"On Saturday, Mia and her dad went to the lake by bike.\"   →   Mia and her dad went to the lake ___ .",
      intro: ["Let's do one together.", "Cùng làm một câu nhé."],
      think: [
        ["Key words: went to the lake", "The key words are, went to the lake.", "Từ khóa là went to the lake, đi đến hồ."],
        ["The story: … by bike", "In the story, they went to the lake, by bike.", "Trong truyện, họ đi đến hồ bằng xe đạp."],
      ],
      ans: ["by bike", "So the answer is, by bike. That's two words.", "Vậy đáp án là by bike, bằng xe đạp. Đó là hai từ."],
    },
    traps: [
      ["More than 3 words", "Don't write more than three words.", "Đừng viết quá ba từ."],
      ["The whole sentence", "Don't copy the whole sentence. Write only the missing words.", "Đừng chép cả câu. Chỉ viết phần còn thiếu."],
    ],
    tips: [
      ["The answer is in the story", "Most answers are words from the story.", "Hầu hết đáp án là những từ có trong truyện."],
      ["Check the grammar", "Read your sentence. Is the grammar right?", "Đọc lại câu của em. Ngữ pháp có đúng không?"],
    ],
    try: {
      q: "Story: \"They had a picnic next to the river.\"  →  The family had a picnic next to ___.", o: ["the river", "a picnic next to the river", "river family"], a: 0,
      ask: ["Your turn. Which answer is right?", "Đến lượt em. Đáp án nào đúng?"],
      answer: ["The answer is A, the river. B has too many words.", "Đáp án là A, the river. Câu B có quá nhiều từ."],
    },
    recap: ["Find the key words in the story.", "Write 1, 2 or 3 words.", "Read the sentence again."],
  },
  {
    id: "rw6", sk: "rw", n: 6, en: "Look at the picture and write", vi: "Nhìn tranh và viết", mock: "picwrite",
    intro: [
      ["Hello! This is the last part: Reading and Writing, Part 6.", "Xin chào! Đây là phần cuối: Đọc và Viết, Part 6."],
      ["You write about a picture.", "Em viết về một bức tranh."],
    ],
    look: [
      ["One big picture", "There is one big picture.", "Có một bức tranh lớn."],
      ["Complete and answer", "You complete two sentences and answer two questions.", "Em hoàn thành hai câu và trả lời hai câu hỏi."],
      ["Write 2 sentences", "Then you write two sentences of your own about the picture.", "Sau đó em tự viết hai câu về bức tranh."],
    ],
    steps: [
      ["Look carefully", "Look carefully: who is there, where are they, and what are they doing?", "Nhìn kỹ: có ai, ở đâu, đang làm gì?"],
      ["Complete the sentences", "Complete the sentences with a few words.", "Hoàn thành câu bằng vài từ."],
      ["Answer the questions", "Answer the questions. Use words from the question.", "Trả lời câu hỏi. Dùng từ trong câu hỏi."],
      ["Write simple sentences", "For your own sentences, use easy patterns like, there are, or, the boy is running.", "Khi tự viết câu, dùng mẫu dễ như there are, hay the boy is running."],
    ],
    ex: {
      card: "Picture: a boy is flying a kite in the park. It's sunny.   Question: What is the boy doing?",
      intro: ["Let's answer this question.", "Cùng trả lời câu hỏi này nhé."],
      think: [
        ["Look: the boy has a kite", "In the picture, the boy is holding a kite.", "Trong tranh, cậu bé đang cầm con diều."],
        ["is doing → is + ing", "The question says, is doing. So we answer with, is, and an ing word.", "Câu hỏi có is doing. Vậy ta trả lời bằng is và động từ thêm ing."],
      ],
      ans: ["He's flying a kite.", "The answer is: He's flying a kite.", "Câu trả lời là: Cậu ấy đang thả diều."],
    },
    traps: [
      ["Things not in the picture", "Don't write about things that aren't in the picture.", "Đừng viết về những thứ không có trong tranh."],
      ["No verb", "Every sentence needs a verb. The boy a kite is wrong.", "Câu nào cũng cần động từ. The boy a kite là sai."],
    ],
    tips: [
      ["Easy patterns", "Use patterns like: There is a dog under the table. The girl is wearing a hat.", "Dùng mẫu như: Có một con chó dưới bàn. Cô bé đang đội mũ."],
      ["Capital letter and full stop", "Start with a capital letter and end with a full stop.", "Viết hoa chữ đầu câu và có dấu chấm cuối câu."],
    ],
    try: {
      q: "Picture: two cats are sleeping on the sofa. Which sentence is right?", o: ["There are two cats on the sofa.", "There is two cat on the sofa.", "Two cats sofa sleeping."], a: 0,
      ask: ["Your turn. Which sentence is right?", "Đến lượt em. Câu nào đúng?"],
      answer: ["The answer is A. There are two cats on the sofa.", "Đáp án là A. Có hai con mèo trên ghế sofa."],
    },
    recap: ["Who? Where? What are they doing?", "Every sentence needs a verb.", "Capital letter. Full stop."],
  },
];
