// Bài học cách làm từng phần thi Movers + lộ trình ôn 8 tuần + mẹo phòng thi — Cất Cánh tự biên soạn.
// Mỗi bài: look (đề trông thế nào), steps (các bước), example (ví dụ giải mẫu), traps (bẫy), tips (mẹo), try (thử ngay).
// try: có o = trắc nghiệm (a = vị trí đúng); không có o = tự viết (a = đáp án chấp nhận); say = đoạn nghe [người nói, câu].
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.lessons = [
  // ---------- ĐỌC & VIẾT ----------
  { id: "rw1", sk: "rw", n: 1, t: "Đọc định nghĩa, chọn từ",
    goal: "Hiểu câu định nghĩa ngắn và chép đúng từ.",
    look: "Có một khung từ, mỗi từ kèm một bức tranh. Em đọc 5 câu định nghĩa (và 1 câu ví dụ), rồi chép từ đúng vào chỗ trống. Có từ thừa.",
    steps: [
      "Nhìn khung từ, đọc to từng từ và nhìn tranh.",
      "Đọc phần đầu câu: 'This is a person…' → người; 'This animal…' → con vật; 'You can… here' → nơi chốn; 'You use this…' → đồ vật.",
      "Tìm chi tiết thứ hai trong câu để chọn đúng một từ.",
      "Chép từ cho đúng chính tả, kể cả a / an.",
      "Gạch từ đã dùng."
    ],
    example: { item: "This is a person who helps people when they are ill in hospital.", think: [
      "'a person' → cần một nghề.",
      "Trong khung có: a nurse, a cook, a farmer.",
      "'ill in hospital' → y tá.",
      "Viết: a nurse."
    ], ans: "a nurse" },
    traps: ["Có 2–3 từ cùng nhóm (cook, farmer, nurse) — đọc hết câu mới chọn.", "Chép sai chính tả hoặc quên a / an.", "'These' → từ số nhiều (glasses, teeth)."],
    tips: ["Học từ theo nhóm: người, con vật, nơi chốn, đồ ăn.", "Làm câu dễ trước, câu khó để sau.", "Mỗi từ chỉ dùng một lần."],
    try: [
      { q: "This animal lives in the sea and is very, very big.", o: ["a whale", "a parrot", "a snail"], a: 0 },
      { q: "You can borrow books from this place.", o: ["a market", "a library", "a cafe"], a: 1 },
      { q: "You use this to dry yourself after a shower.", o: ["a towel", "a blanket", "a bowl"], a: 0 }
    ] },

  { id: "rw2", sk: "rw", n: 2, t: "Hội thoại chọn A, B, C",
    goal: "Chọn câu đáp hợp lý trong một cuộc nói chuyện.",
    look: "Một đoạn hội thoại giữa hai người. Ở mỗi câu, em đọc lời người thứ nhất rồi chọn lời đáp đúng trong 3 câu A, B, C. Có 6 câu và 1 ví dụ.",
    steps: [
      "Đọc câu giới thiệu và ví dụ để biết hai người nói về chuyện gì.",
      "Nhìn từ để hỏi: Where → nơi chốn; When → thời gian; Who → người; Why → lý do (because…).",
      "Câu hỏi Yes/No (Do…? Can…? Is…?) thường cần Yes/No phù hợp: Do → Yes, I do; Can → Yes, I can.",
      "Thử ghép từng câu A, B, C vào. Câu nào nghe tự nhiên nhất thì chọn."
    ],
    example: { item: "Sam: Where do you go swimming?  (A) On Saturday.  (B) At the sports centre.  (C) Yes, I do.", think: [
      "Từ để hỏi: Where → cần nơi chốn.",
      "A là thời gian, C là câu trả lời Yes/No — không hợp.",
      "B: At the sports centre — một nơi chốn."
    ], ans: "B – At the sports centre." },
    traps: ["Câu có từ giống trong câu hỏi nhưng sai nghĩa.", "Trả lời Yes/No cho câu hỏi Wh-.", "Sai trợ động từ: 'Can you…?' – 'Yes, I do.' ✗"],
    tips: ["Ôn các câu đáp hay gặp: Good idea! · I don't know. · Me too. · That's OK. · Sorry, I can't.", "Đọc cả đoạn từ đầu để hiểu câu chuyện."],
    try: [
      { q: "Mum: Would you like some soup?", o: ["Yes, please.", "Yes, I would like.", "It's hot."], a: 0 },
      { q: "Ben: When is your birthday?", o: ["I'm nine.", "On Tuesday.", "At my house."], a: 1 },
      { q: "Lucy: Why are you sad?", o: ["Yes, I am.", "Because I lost my cat.", "To buy a cat."], a: 1 }
    ] },

  { id: "rw3", sk: "rw", n: 3, t: "Điền từ vào truyện",
    goal: "Chọn từ đúng nghĩa và đúng loại từ cho chỗ trống.",
    look: "Một câu chuyện có 5 chỗ trống và một khung từ có tranh. Em chọn từ trong khung để điền. Câu 6: chọn tên hay nhất cho câu chuyện.",
    steps: [
      "Đọc lướt cả câu chuyện một lần để biết chuyện gì xảy ra.",
      "Ở mỗi chỗ trống, hỏi: cần danh từ (a…, the…), động từ (She…) hay tính từ (very…)?",
      "Đọc câu trước và câu sau chỗ trống để chọn đúng nghĩa.",
      "Câu 6: chọn tên nói về cả câu chuyện, không chỉ một chi tiết."
    ],
    example: { item: "'It was very ___, so Lily put on her coat and her scarf.'  (cold / hungry / funny)", think: [
      "Sau 'very' → cần một tính từ.",
      "Mặc áo khoác và khăn → trời lạnh.",
      "Chọn: cold."
    ], ans: "cold" },
    traps: ["Từ đúng loại nhưng sai nghĩa.", "Chép thiếu -s, -ed nếu từ trong khung có sẵn dạng đó.", "Chọn tên truyện chỉ nói về câu đầu tiên."],
    tips: ["Sau a / an / the → danh từ. Sau very → tính từ. Sau he / she / they → động từ.", "Đọc lại cả đoạn sau khi điền xong."],
    try: [
      { q: "Tom was ___, so he had a big sandwich.", o: ["hungry", "tired", "loud"], a: 0 },
      { q: "They ___ to the river and saw a big fish.", o: ["walked", "slowly", "forest"], a: 0 },
      { q: "The ___ was very high and there was snow on the top.", o: ["mountain", "lake", "field"], a: 0 }
    ] },

  { id: "rw4", sk: "rw", n: 4, t: "Chọn từ đúng (A, B, C)",
    goal: "Dùng ngữ pháp để chọn đúng dạng từ trong bài đọc thông tin.",
    look: "Một bài đọc ngắn về một chủ đề (con vật, nơi chốn…). Có 5 chỗ trống, mỗi chỗ có 3 lựa chọn thường cùng một từ ở dạng khác nhau.",
    steps: [
      "Đọc tiêu đề và cả bài một lần.",
      "Ở mỗi chỗ trống, nhìn chủ ngữ: số ít (it, a whale) hay số nhiều (they, whales)?",
      "Nhìn thì của câu: hiện tại hay quá khứ?",
      "Để ý từ đi kèm: than → so sánh hơn; the …est → so sánh nhất; can → động từ nguyên mẫu."
    ],
    example: { item: "'Dolphins ___ very clever animals.'  (is / are / be)", think: [
      "Chủ ngữ: Dolphins — số nhiều.",
      "Hiện tại, số nhiều → are."
    ], ans: "are" },
    traps: ["Chủ ngữ số nhiều nhưng chọn is / has.", "Sau can / must vẫn chọn động từ có -s.", "Nhầm their / there / they."],
    tips: ["Đọc to câu với từng lựa chọn — câu đúng thường nghe tự nhiên nhất.", "Ôn ngữ pháp: so sánh, was/were, can/could, who/which/where."],
    try: [
      { q: "A whale is ___ than a shark.", o: ["big", "bigger", "biggest"], a: 1 },
      { q: "Pandas ___ bamboo every day.", o: ["eat", "eats", "eating"], a: 0 },
      { q: "Penguins can ___ very well.", o: ["swims", "swim", "swimming"], a: 1 }
    ] },

  { id: "rw5", sk: "rw", n: 5, t: "Hoàn thành câu theo truyện (1–3 từ)",
    goal: "Tìm thông tin trong truyện và viết ngắn gọn, đúng.",
    look: "Một câu chuyện chia 3 đoạn, mỗi đoạn có tranh. Em hoàn thành 7 câu về câu chuyện, mỗi chỗ trống viết 1, 2 hoặc 3 từ.",
    steps: [
      "Đọc từng đoạn, nhìn tranh để hiểu.",
      "Đọc câu cần hoàn thành, gạch từ khóa (tên người, nơi chốn).",
      "Tìm từ khóa trong đoạn truyện tương ứng — câu hỏi đi theo thứ tự câu chuyện.",
      "Chép từ trong truyện, tối đa 3 từ, rồi đọc lại cả câu xem đúng ngữ pháp chưa."
    ],
    example: { item: "Truyện: 'On Saturday, Mia and her dad went to the lake by bike.'  Câu: Mia and her dad went to the lake ___.", think: [
      "Từ khóa: went to the lake.",
      "Trong truyện: '…went to the lake by bike'.",
      "Cần viết: by bike (2 từ)."
    ], ans: "by bike" },
    traps: ["Viết quá 3 từ.", "Viết cả câu thay vì chỉ phần còn thiếu.", "Sai chính tả khi chép."],
    tips: ["Không cần nghĩ từ mới — hầu hết đáp án có sẵn trong truyện.", "Nhìn trước và sau chỗ trống: cần danh từ, động từ hay số?"],
    try: [
      { q: "Truyện: 'Jack's grandma gave him a red kite for his birthday.'  Câu: Jack got ___ for his birthday.", a: ["a red kite", "a kite", "red kite"] },
      { q: "Truyện: 'They had a picnic next to the river.'  Câu: The family had a picnic next to ___.", a: ["the river", "a river"] },
      { q: "Truyện: 'Lily was very tired, so she went to bed early.'  Câu: Lily went to bed early because she was ___.", a: ["tired", "very tired"] }
    ] },

  { id: "rw6", sk: "rw", n: 6, t: "Nhìn tranh và viết",
    goal: "Viết câu ngắn, đúng về một bức tranh.",
    look: "Một bức tranh lớn. Em hoàn thành 2 câu, trả lời 2 câu hỏi, rồi tự viết 2 câu về bức tranh.",
    steps: [
      "Nhìn kỹ tranh: ai, ở đâu, đang làm gì, có bao nhiêu, màu gì.",
      "Hoàn thành câu: thêm vài từ cho đúng với tranh.",
      "Trả lời câu hỏi: dùng từ trong câu hỏi, trả lời ngắn mà đủ ý.",
      "Tự viết 2 câu: dùng mẫu There is / There are…, The man is …ing…"
    ],
    example: { item: "Tranh: một cậu bé đang thả diều trong công viên, trời nắng.  Câu hỏi: What is the boy doing?", think: [
      "Nhìn tranh: cậu bé cầm dây diều.",
      "Câu hỏi dùng thì hiện tại tiếp diễn → trả lời bằng is …ing.",
      "Trả lời: He's flying a kite."
    ], ans: "He's flying a kite." },
    traps: ["Viết điều không có trong tranh.", "Viết câu không có động từ: 'The boy a kite.'", "Hai câu tự viết giống hệt câu đã cho."],
    tips: ["Dùng các mẫu dễ: There are two birds in the tree. · The girl is wearing a hat. · The dog is under the table.", "Kiểm tra chữ hoa đầu câu và dấu chấm cuối câu."],
    try: [
      { q: "Tranh: hai con mèo ngủ trên ghế sofa.  Câu nào đúng?", o: ["There are two cats on the sofa.", "There is two cat on the sofa.", "Two cats sofa sleeping."], a: 0 },
      { q: "Câu hỏi: 'Where is the dog?' (con chó nằm dưới bàn)", o: ["It's under the table.", "Yes, it is.", "The dog is brown."], a: 0 }
    ] },

  // ---------- NGHE ----------
  { id: "ls1", sk: "ls", n: 1, t: "Nghe và nối tên",
    goal: "Nghe mô tả và tìm đúng người trong tranh.",
    look: "Một bức tranh có nhiều người, xung quanh có các tên. Em nghe và nối 5 tên với 5 người (có 1 ví dụ). Có tên thừa.",
    steps: [
      "Trước khi nghe: nhìn mỗi người đang làm gì, mặc gì, tóc thế nào.",
      "Đọc các tên — tên con trai hay con gái?",
      "Khi nghe, chú ý cụm: the boy who's…, the woman with…, he's wearing…",
      "Nghe lần 2 để kiểm tra."
    ],
    example: { say: [["G", "Who's the man with the beard?"], ["M", "That's Fred. He's reading a newspaper."]], think: [
      "Từ khóa: man + beard + reading.",
      "Tên được nói: Fred.",
      "Nối Fred với người đàn ông có râu đang đọc báo."
    ], ans: "Fred → người đàn ông có râu đang đọc báo" },
    traps: ["Người nói nhắc một tên rồi nói người đó không có ở đây.", "Hai người giống nhau, chỉ khác tóc (curly / straight) hoặc đồ cầm theo."],
    tips: ["Ôn từ tả người: beard, moustache, curly, straight, fair, glasses.", "Ôn động từ -ing: holding, carrying, wearing, sitting, climbing."],
    try: [
      { say: [["B", "Is Jane the girl with curly hair?"], ["W", "No, Jane's got straight hair. She's the one on the swing."]], q: "Jane là ai?", o: ["Cô bé tóc xoăn", "Cô bé tóc thẳng đang chơi xích đu", "Cô bé đang nhảy dây"], a: 1 },
      { say: [["G", "Who's that man? The one next to the car?"], ["M", "That's my Uncle Peter. He's washing his car."]], q: "Uncle Peter đang làm gì?", o: ["Rửa xe", "Lái xe", "Đọc báo"], a: 0 }
    ] },

  { id: "ls2", sk: "ls", n: 2, t: "Nghe và điền thông tin",
    goal: "Nghe và viết đúng tên, số, từ ngắn.",
    look: "Một biểu mẫu hoặc ghi chú có 5 chỗ trống. Em nghe và viết 1 từ hoặc 1 số.",
    steps: [
      "Đọc biểu mẫu trước: chỗ nào cần số, tên, hay một từ?",
      "Tên thường được đánh vần — viết từng chữ cái.",
      "Số có thể bị nói sai rồi sửa: 'Fourteen? No, forty.' — lấy số cuối cùng.",
      "Nghe lần 2 để kiểm tra chính tả."
    ],
    example: { say: [["W", "What's your teacher's name?"], ["B", "Mr Lake. That's L-A-K-E."]], think: [
      "Biểu mẫu: Teacher's name: Mr ___.",
      "Tên được đánh vần: L-A-K-E.",
      "Viết: Lake."
    ], ans: "Lake" },
    traps: ["Nghe nhầm 13 và 30, 14 và 40, 15 và 50.", "Viết số đầu tiên nghe được thay vì số đã sửa."],
    tips: ["Ôn bảng chữ cái: nhất là A/E/I, G/J, Y/W.", "Ôn số đến 100 và tên ngày trong tuần."],
    try: [
      { say: [["G", "How old is your cousin?"], ["B", "She's thirteen. No, sorry, she's fourteen now."]], q: "Em họ bao nhiêu tuổi? (viết số)", a: ["14", "fourteen"] },
      { say: [["M", "What's the name of your dog?"], ["G", "It's Rex. R-E-X."]], q: "Tên con chó:", a: ["Rex"] }
    ] },

  { id: "ls3", sk: "ls", n: 3, t: "Nghe và nối tranh",
    goal: "Nghe và nối mỗi người với đúng bức tranh.",
    look: "Có một danh sách tên người và một nhóm tranh có chữ cái A–H. Em nghe rồi viết chữ cái của tranh đúng cạnh mỗi tên. Có tranh thừa.",
    steps: [
      "Nhìn tất cả tranh, nói thầm tên từng thứ bằng tiếng Anh.",
      "Đọc câu giới thiệu để biết đang hỏi gì (món quà, nơi đi, đồ bị mất…).",
      "Mỗi người, nhiều tranh sẽ được nhắc đến — nghe đến hết đoạn.",
      "Đáp án thường đến sau 'but', 'no', 'in the end'."
    ],
    example: { say: [["W", "What did Grandma give Tom?"], ["B", "She wanted to give him a ball, but he's got lots of balls. So she gave him a comic."]], think: [
      "Ball được nhắc trước — nhưng có 'but'.",
      "Món quà cuối cùng: a comic.",
      "Viết chữ cái của tranh truyện tranh cạnh tên Tom."
    ], ans: "Tom → tranh truyện tranh" },
    traps: ["Chọn thứ được nhắc đầu tiên.", "Không nghe hết câu sau 'but'."],
    tips: ["Gạch tranh đã dùng.", "Nếu lỡ một câu, bỏ qua và nghe câu tiếp, lần 2 sẽ nghe lại."],
    try: [
      { say: [["G", "Where did Sally go on Saturday?"], ["M", "She wanted to go to the cinema, but it was closed. So she went to the library."]], q: "Sally đi đâu?", o: ["Rạp phim", "Thư viện", "Công viên"], a: 1 }
    ] },

  { id: "ls4", sk: "ls", n: 4, t: "Nghe và chọn tranh A, B, C",
    goal: "Nghe đoạn hội thoại ngắn và chọn đúng tranh.",
    look: "Có 5 câu hỏi. Mỗi câu có 3 tranh A, B, C và một đoạn hội thoại ngắn. Em đánh dấu tranh đúng.",
    steps: [
      "Đọc câu hỏi và nhìn 3 tranh trước khi nghe.",
      "Nghĩ xem 3 tranh khác nhau ở điểm gì (thời gian, đồ vật, nơi chốn).",
      "Thường cả 3 thứ đều được nhắc đến — nghe xem thứ nào đúng với câu hỏi.",
      "Nghe lần 2 để chắc chắn."
    ],
    example: { say: [["G", "What's the weather like at the beach today?"], ["M", "It was sunny this morning, but now it's cloudy. It isn't raining."]], think: [
      "Câu hỏi: thời tiết bây giờ (today, now).",
      "Sunny là buổi sáng, raining thì không.",
      "Bây giờ: cloudy."
    ], ans: "Tranh nhiều mây" },
    traps: ["Chọn từ nghe thấy đầu tiên.", "Không để ý 'not', 'isn't', 'didn't'."],
    tips: ["Gạch chân từ để hỏi trong câu hỏi.", "Ôn giờ (half past, quarter to), giới từ vị trí và giá tiền."],
    try: [
      { say: [["B", "What did you have for lunch, Mum?"], ["W", "I wanted pasta, but there wasn't any. So I had soup."]], q: "Mẹ ăn gì?", o: ["Mì Ý", "Súp", "Bánh mì kẹp"], a: 1 },
      { say: [["G", "Where's my ball?"], ["M", "It isn't under the bed. Look — it's on the shelf."]], q: "Quả bóng ở đâu?", o: ["Dưới giường", "Trên kệ", "Trong hộp"], a: 1 }
    ] },

  { id: "ls5", sk: "ls", n: 5, t: "Nghe, tô màu và viết",
    goal: "Nghe vị trí và màu, tô đúng đồ vật, viết đúng chữ.",
    look: "Một bức tranh tô sẵn một ví dụ. Em nghe rồi tô màu 3–4 đồ vật và viết một từ vào tranh.",
    steps: [
      "Nhìn tranh: có những đồ vật nào giống nhau (2 con chim, 2 quả bóng)?",
      "Nghe vị trí để phân biệt: the bird in the tree / the bird on the roof.",
      "Người nói có thể đổi màu: 'Red? No, make it green.' — tô màu sau cùng.",
      "Phần viết: viết đúng từ được đọc hoặc đánh vần."
    ],
    example: { say: [["W", "Can you see the two fish?"], ["B", "Yes. One is in the water and one is in the boat."], ["W", "Colour the fish in the boat. Make it orange."]], think: [
      "Có 2 con cá → nghe vị trí.",
      "'in the boat' → con cá trên thuyền.",
      "Màu: orange."
    ], ans: "Tô con cá trên thuyền màu cam" },
    traps: ["Tô nhầm đồ vật giống nhau ở vị trí khác.", "Tô màu đầu tiên khi người nói đã đổi ý."],
    tips: ["Mang đủ bút màu: red, blue, green, yellow, orange, purple, pink, brown, grey, black.", "Trong phòng thi, chỉ cần chấm một chấm màu nhỏ, không cần tô kín."],
    try: [
      { say: [["M", "Colour the kite. Make it blue. No, wait — make it yellow."]], q: "Tô con diều màu gì?", o: ["blue", "yellow", "green"], a: 1 },
      { say: [["W", "Now write a word on the boat. Write 'SUN'. S-U-N."]], q: "Viết từ gì lên thuyền?", a: ["sun"] }
    ] },

  // ---------- NÓI ----------
  { id: "sp1", sk: "sp", n: 1, t: "Tìm điểm khác nhau",
    goal: "Nói được 4 điểm khác nhau giữa hai bức tranh.",
    look: "Giám khảo đưa em một tranh và có một tranh gần giống. Giám khảo nói về tranh của họ, em nói tranh của em khác thế nào. Có 4 điểm khác.",
    steps: [
      "Nghe câu giám khảo nói: 'In my picture, the cat is black.'",
      "Nhìn chỗ đó trong tranh của em.",
      "Nói điểm khác bằng câu đầy đủ: 'In my picture, the cat is white.'",
      "Các điểm khác thường là: màu, số lượng, vị trí, hành động, thời tiết."
    ],
    example: { item: "Giám khảo: 'In my picture, there are three apples on the table.' (Tranh của em: hai quả chuối.)", think: [
      "Nhìn bàn trong tranh của em: hai quả chuối.",
      "Nói câu đầy đủ, bắt đầu bằng 'In my picture'."
    ], ans: "In my picture, there are two bananas on the table." },
    traps: ["Chỉ nói một từ: 'Bananas.'", "Nói về điểm giống nhau."],
    tips: ["Mẫu câu: In my picture, there is / there are… · the … is …ing.", "Không biết từ? Chỉ vào tranh và nói bằng từ em biết."],
    try: [
      { q: "Giám khảo: 'In my picture, the boy is sleeping.' Tranh của em: cậu bé đang ăn. Em nói:", o: ["In my picture, the boy is eating.", "Eating.", "Yes, he is sleeping."], a: 0 }
    ] },

  { id: "sp2", sk: "sp", n: 2, t: "Kể chuyện theo 4 tranh",
    goal: "Kể một câu chuyện ngắn qua 4 tranh.",
    look: "Có 4 tranh. Giám khảo nói tên câu chuyện và kể tranh 1, em kể tiếp tranh 2, 3, 4.",
    steps: [
      "Nhìn cả 4 tranh để hiểu chuyện gì xảy ra.",
      "Nghe tên nhân vật giám khảo dùng và dùng lại tên đó.",
      "Mỗi tranh nói 1–2 câu: ai, đang làm gì, cảm thấy thế nào.",
      "Nối tranh bằng: then, after that, in the end."
    ],
    example: { item: "Tranh 2: Jim làm rơi quả bóng xuống hồ, cậu ấy buồn.", think: [
      "Ai: Jim.",
      "Làm gì: his ball falls into the lake.",
      "Cảm xúc: sad."
    ], ans: "Then Jim's ball falls into the lake. He's very sad." },
    traps: ["Chỉ liệt kê đồ vật: 'Boy. Ball. Lake.'", "Đổi tên nhân vật giữa chừng."],
    tips: ["Dùng hiện tại tiếp diễn (He's running) hoặc hiện tại đơn — giữ một thì.", "Thêm cảm xúc cho nhân vật: happy, sad, angry, tired, hungry."],
    try: [
      { q: "Câu nào kể tranh tốt nhất? (Tranh: Anna cho chú chó ăn, chú chó vui)", o: ["Then Anna gives the dog some food. The dog is happy.", "Anna dog food.", "Dog."], a: 0 },
      { q: "Từ nào hợp để bắt đầu tranh cuối?", o: ["In the end,", "Because", "First,"], a: 0 }
    ] },

  { id: "sp3", sk: "sp", n: 3, t: "Tìm hình khác loại",
    goal: "Chỉ ra hình khác loại và nói lý do.",
    look: "Có 4 bộ tranh, mỗi bộ 4 hình. Giám khảo làm mẫu bộ đầu tiên. Ở mỗi bộ còn lại, em nói hình nào khác và vì sao.",
    steps: [
      "Gọi tên cả 4 hình bằng tiếng Anh.",
      "Tìm nhóm của 3 hình: đồ ăn? con vật? quần áo? thứ dùng để viết?",
      "Hình không thuộc nhóm là hình khác loại.",
      "Nói lý do: 'The … is different. The others are … / You can eat the others.'"
    ],
    example: { item: "4 hình: quả táo, quả chuối, quả cam, cái mũ.", think: [
      "Táo, chuối, cam → đều là trái cây, ăn được.",
      "Cái mũ là quần áo, không ăn được."
    ], ans: "The hat is different. The others are fruit. You can eat them." },
    traps: ["Chỉ nói 'hat' mà không có lý do.", "Lý do quá chung chung: 'It's different.'"],
    tips: ["Mẫu câu: The … is different because… · You can … the others, but you can't … a …", "Lý do có thể là: màu, chỗ ở (in the sea), cách dùng (you wear them), loại (animals)."],
    try: [
      { q: "4 hình: cá voi, cá heo, cá mập, sư tử. Hình nào khác?", o: ["The lion — the others live in the sea.", "The whale — it's big.", "The shark — it's grey."], a: 0 },
      { q: "4 hình: bút chì, bút mực, bút sáp, quả bóng. Lý do đúng:", o: ["You can write with the others, but not with a ball.", "The ball is round.", "I like balls."], a: 0 }
    ] },

  { id: "sp4", sk: "sp", n: 4, t: "Câu hỏi về bản thân",
    goal: "Trả lời câu hỏi về em bằng câu đầy đủ.",
    look: "Giám khảo hỏi em vài câu về một chủ đề: trường, gia đình, thời gian rảnh, đồ ăn…",
    steps: [
      "Nghe từ để hỏi (What, Where, Who, When, How) và thì của câu hỏi.",
      "Trả lời bằng câu đầy đủ.",
      "Thêm một chi tiết: với ai, ở đâu, vì sao."
    ],
    example: { item: "Giám khảo: 'What do you do after school?'", think: [
      "Câu hỏi thì hiện tại → trả lời thì hiện tại.",
      "Câu đầy đủ + một chi tiết."
    ], ans: "I play football with my friends in the park." },
    traps: ["Chỉ trả lời 'Yes' hoặc một từ.", "Câu hỏi có did nhưng trả lời thì hiện tại."],
    tips: ["Chuẩn bị trước: gia đình, trường, sở thích, đồ ăn, cuối tuần, kỳ nghỉ.", "Không hiểu câu hỏi? Nói: 'Sorry, can you say that again, please?'"],
    try: [
      { q: "'Who do you play with at school?' Câu trả lời tốt nhất:", o: ["I play with my friend Minh. We play tag.", "Yes.", "School."], a: 0 },
      { q: "'What did you eat for breakfast?' Câu trả lời đúng thì:", o: ["I ate bread and an egg.", "I eat bread.", "Bread eat."], a: 0 }
    ] }
];

// Lộ trình 8 tuần: mỗi việc trỏ tới một trang của mục Movers.
window.MOV.plan = [
  { w: 1, t: "Làm quen", items: [["vocab-animals", "Từ vựng: Animals"], ["vocab-food", "Từ vựng: Food & drink"], ["grammar-past-be", "Ngữ pháp: was / were"], ["learn-rw1", "Bài học: Đọc & Viết Part 1"], ["rw1-t1", "Luyện Part 1 – Đề 1"]] },
  { w: 2, t: "Đọc hội thoại và truyện", items: [["vocab-home", "Từ vựng: The home"], ["vocab-describe", "Từ vựng: Describing words"], ["grammar-past-simple", "Ngữ pháp: Quá khứ đơn"], ["grammar-why-because", "Ngữ pháp: Why / because"], ["learn-rw2", "Bài học: Part 2"], ["rw2-t1", "Luyện Part 2 – Đề 1"], ["learn-rw3", "Bài học: Part 3"], ["rw3-t1", "Luyện Part 3 – Đề 1"]] },
  { w: 3, t: "Ngữ pháp trong bài đọc", items: [["vocab-nature", "Từ vựng: The world around us"], ["grammar-compare", "Ngữ pháp: So sánh"], ["grammar-relative", "Ngữ pháp: who / which / where"], ["learn-rw4", "Bài học: Part 4"], ["rw4-t1", "Luyện Part 4 – Đề 1"], ["learn-rw5", "Bài học: Part 5"], ["rw5-t1", "Luyện Part 5 – Đề 1"]] },
  { w: 4, t: "Viết", items: [["vocab-places", "Từ vựng: Places in town"], ["grammar-adverbs", "Ngữ pháp: Trạng từ"], ["grammar-purpose", "Ngữ pháp: to + V chỉ mục đích"], ["learn-rw6", "Bài học: Part 6"], ["rw6-t1", "Luyện Part 6 – Đề 1"], ["rw6-t2", "Luyện Part 6 – Đề 2"]] },
  { w: 5, t: "Nghe (1)", items: [["vocab-body", "Từ vựng: The body & face"], ["vocab-time", "Từ vựng: Time & days"], ["grammar-must", "Ngữ pháp: must / have to"], ["learn-ls1", "Bài học: Nghe Part 1"], ["ls1-t1", "Luyện Nghe Part 1 – Đề 1"], ["learn-ls2", "Bài học: Nghe Part 2"], ["ls2-t1", "Luyện Nghe Part 2 – Đề 1"], ["learn-ls3", "Bài học: Nghe Part 3"], ["ls3-t1", "Luyện Nghe Part 3 – Đề 1"]] },
  { w: 6, t: "Nghe (2)", items: [["vocab-weather", "Từ vựng: Weather"], ["vocab-health", "Từ vựng: Health"], ["grammar-could", "Ngữ pháp: can / could"], ["grammar-whose", "Ngữ pháp: Whose / mine"], ["learn-ls4", "Bài học: Nghe Part 4"], ["ls4-t1", "Luyện Nghe Part 4 – Đề 1"], ["learn-ls5", "Bài học: Nghe Part 5"], ["ls5-t1", "Luyện Nghe Part 5 – Đề 1"]] },
  { w: 7, t: "Nói", items: [["vocab-free", "Từ vựng: Free time & sports"], ["vocab-jobs", "Từ vựng: Jobs"], ["grammar-like-ing", "Ngữ pháp: V-ing / to V"], ["grammar-frequency", "Ngữ pháp: always / never"], ["learn-sp1", "Bài học: Nói Part 1"], ["learn-sp2", "Bài học: Nói Part 2"], ["learn-sp3", "Bài học: Nói Part 3"], ["learn-sp4", "Bài học: Nói Part 4"], ["sp3-t1", "Luyện tìm hình khác loại – Đề 1"]] },
  { w: 8, t: "Thi thử", items: [["grammar-shall", "Ngữ pháp: Let's / Shall we"], ["mock-t2-rw", "Thi thử Đọc & Viết – Đề 2"], ["mock-t2-ls", "Thi thử Nghe – Đề 2"], ["mock-t3-rw", "Thi thử Đọc & Viết – Đề 3"], ["mock-t4-ls", "Thi thử Nghe – Đề 4"], ["tips", "Đọc Mẹo phòng thi"]] }
];

// Mẹo phòng thi Movers.
window.MOV.tips = [
  { h: "Trước ngày thi", c: "#1d8ae0", items: [
    "Làm ít nhất 2 đề thi thử có tính giờ để quen thời gian.",
    "Xem lại các câu đã làm sai — đó là phần ôn có ích nhất.",
    "Chuẩn bị bút chì, tẩy và bút màu (Nghe Part 5 cần tô màu).",
    "Ngủ đủ giấc và ăn sáng trước khi thi."
  ]},
  { h: "Bài Nghe", c: "#ef6c3c", items: [
    "Mỗi đoạn được nghe 2 lần. Lần 1 chọn đáp án, lần 2 kiểm tra lại.",
    "Trước khi nghe, nhìn tranh và gọi tên mọi thứ bằng tiếng Anh.",
    "Đáp án thường đến sau 'but' hoặc sau khi người nói đổi ý.",
    "Không bỏ trống: nếu không chắc, hãy đoán.",
    "Part 5 chỉ cần chấm màu nhỏ, không cần tô kín."
  ]},
  { h: "Bài Đọc & Viết", c: "#0f7d8c", items: [
    "Gợi ý chia 30 phút: Part 1–3 khoảng 12 phút, Part 4–5 khoảng 10 phút, Part 6 khoảng 5 phút, còn 3 phút kiểm tra.",
    "Chép đúng chính tả từ trong đề — sai chính tả là mất điểm.",
    "Part 5 viết tối đa 3 từ.",
    "Part 6: viết câu ngắn, đúng, có chữ hoa đầu câu và dấu chấm cuối câu."
  ]},
  { h: "Bài Nói", c: "#8a4fd8", items: [
    "Chào giám khảo và mỉm cười: 'Hello. My name's …'",
    "Nói to, rõ và trả lời bằng câu đầy đủ.",
    "Part 3 (hình khác loại): luôn nói thêm lý do, bắt đầu bằng 'because' hoặc 'The others are…'.",
    "Không hiểu câu hỏi? Nói: 'Sorry, can you say that again, please?'"
  ]},
  { h: "Dành cho bố mẹ", c: "#d6364a", items: [
    "Mỗi ngày 20 phút đều đặn hiệu quả hơn học dồn cuối tuần.",
    "Khen sự cố gắng của bé, không chỉ khen điểm số.",
    "Chơi trò 'hình nào khác loại' với đồ vật trong nhà để luyện Nói Part 3.",
    "Cùng bé kể lại một ngày đã qua bằng tiếng Anh: 'Today I went…, I ate…'.",
    "Kỳ thi Movers không có đậu hay trượt: bé nào cũng nhận chứng chỉ ghi số khiên của từng bài."
  ]}
];
