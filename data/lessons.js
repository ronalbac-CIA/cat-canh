// Bài học cách làm từng phần thi Flyers + lộ trình ôn 8 tuần + mẹo phòng thi — Cất Cánh tự biên soạn.
// Mỗi bài: look (đề trông thế nào), steps (các bước), example (ví dụ giải mẫu), traps (bẫy), tips (mẹo), try (thử ngay).
// try: có o = trắc nghiệm (a = vị trí đúng); không có o = tự viết (a = đáp án chấp nhận); say = đoạn nghe [người nói, câu].
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.lessons = [
  // ---------- ĐỌC & VIẾT ----------
  { id: "rw1", sk: "rw", n: 1, t: "Đọc định nghĩa, chọn từ",
    goal: "Hiểu định nghĩa bằng tiếng Anh và tìm đúng từ.",
    look: "Khung có khoảng 15 từ kèm tranh và 10 câu định nghĩa. Mỗi câu em chép một từ trong khung. Có 4–5 từ thừa.",
    steps: [
      "Đọc lướt khung từ và chia nhóm: người, con vật, nơi chốn, đồ vật.",
      "Đọc định nghĩa, gạch chân phần đầu câu: 'This person…' → nghề; 'This animal…' → con vật; 'This is a place…' → nơi chốn; 'You use this…' → đồ vật.",
      "Tìm chi tiết thứ hai để chốt đáp án: flies a plane, has eight arms…",
      "Chép đúng từ, kể cả a / an nếu trong khung có (a pilot, an envelope).",
      "Gạch từ đã dùng để còn ít lựa chọn hơn."
    ],
    example: { item: "This person helps animals that are ill.", think: [
      "'This person' → cần một nghề.",
      "Trong khung có: a farmer, a vet, a nurse.",
      "'animals that are ill' → bác sĩ thú y. Y tá giúp người, nông dân nuôi con vật.",
      "Viết: a vet."
    ], ans: "a vet" },
    traps: ["Nhiều từ cùng nhóm (nurse, doctor, dentist) — phải đọc hết câu.", "Quên a / an hoặc chép sai chính tả là mất điểm.", "'You wear these…' → cần từ số nhiều như gloves, sunglasses."],
    tips: ["'these' thường đi với danh từ số nhiều; 'this' với số ít.", "Làm câu chắc chắn trước, câu khó để sau.", "Mỗi từ chỉ dùng một lần."],
    try: [
      { q: "This person cuts your hair.", o: ["a hairdresser", "a dentist", "a waiter"], a: 0 },
      { q: "You wear these on your feet when it's snowing.", o: ["a scarf", "boots", "a ring"], a: 1 },
      { q: "This is a place where you can see lots of old things.", o: ["a museum", "a factory", "a hotel"], a: 0 }
    ] },

  { id: "rw2", sk: "rw", n: 2, t: "Hội thoại",
    goal: "Chọn câu đáp phù hợp trong một cuộc nói chuyện.",
    look: "Một đoạn hội thoại giữa hai người. Em đọc câu của người thứ nhất và chọn câu trả lời của người thứ hai trong danh sách A–H. Có câu thừa.",
    steps: [
      "Đọc câu giới thiệu và câu ví dụ để biết hai người đang nói về chuyện gì.",
      "Xác định loại câu: câu hỏi Wh- cần thông tin; câu hỏi Yes/No cần Yes/No; lời mời cần 'Yes, I'd love to' hoặc 'Sure'.",
      "Đọc cả câu tiếp theo của người hỏi — nó thường nối với câu trả lời đúng.",
      "Gạch những lựa chọn đã dùng."
    ],
    example: { item: "Kim: Where did you buy your new bike?  (A) Last Saturday.  (B) At the shop near the station.  (C) It's red.", think: [
      "'Where' hỏi về nơi chốn.",
      "A trả lời cho 'When', C trả lời cho 'What colour'.",
      "B có 'at the shop' → nơi chốn."
    ], ans: "B" },
    traps: ["Câu trả lời lặp lại từ trong câu hỏi chưa chắc đã đúng.", "Câu hỏi Yes/No đôi khi được trả lời bằng 'I think so' hoặc 'Not yet'."],
    tips: ["Where → nơi chốn · When / What time → thời gian · Who → người · How → cách thức · How long → bao lâu · Why → because…", "Đọc thầm lại cả cặp câu xem có tự nhiên không."],
    try: [
      { q: "'How often do you go swimming?' – ___", o: ["Twice a week.", "At the pool.", "With my dad."], a: 0 },
      { q: "'Would you like some juice?' – ___", o: ["Yes, please.", "Yes, I would like.", "No, I don't."], a: 0 },
      { q: "'Have you finished your homework?' – ___", o: ["Not yet.", "Tomorrow.", "Yes, I do."], a: 0 }
    ] },

  { id: "rw3", sk: "rw", n: 3, t: "Điền từ vào truyện",
    goal: "Chọn từ đúng loại và đúng nghĩa để điền vào truyện.",
    look: "Một câu chuyện có 5 chỗ trống và khung từ có tranh (có từ thừa). Câu 6 chọn tên hay nhất cho câu chuyện.",
    steps: [
      "Đọc cả câu chuyện một lần để hiểu nội dung.",
      "Đoán loại từ cho mỗi chỗ trống: sau a / the → danh từ; sau to / can / will → động từ; sau was / felt / very → tính từ; trước than → so sánh hơn.",
      "Chọn từ trong khung khớp cả loại từ và nghĩa.",
      "Đọc lại câu đã điền xem có hợp lý không.",
      "Câu 6: chọn tên nói về cả câu chuyện, không chỉ một chi tiết."
    ],
    example: { item: "Sara was very ___ because she lost her favourite toy.  (sad · sandwich · swim)", think: [
      "Sau 'very' cần một tính từ.",
      "sandwich là danh từ, swim là động từ → loại.",
      "'lost her favourite toy' → buồn."
    ], ans: "sad" },
    traps: ["Hai từ cùng loại (excited / bored) — đọc câu trước và sau để chọn đúng nghĩa.", "'some ___' thường cần danh từ số nhiều."],
    tips: ["Tranh cạnh từ giúp em nhớ nghĩa.", "Với câu chọn tên truyện, loại ngay tên có chi tiết không có trong truyện."],
    try: [
      { q: "The children were ___ because they were going to the zoo.", o: ["excited", "bored", "tired"], a: 0 },
      { q: "Dad put the cake in the ___.", o: ["oven", "happy", "quickly"], a: 0 },
      { q: "We need to ___ the bus at 8 o'clock.", o: ["catch", "bus stop", "fast"], a: 0 }
    ] },

  { id: "rw4", sk: "rw", n: 4, t: "Chọn từ đúng (A, B, C)",
    goal: "Dùng ngữ pháp để chọn từ đúng trong bài đọc thông tin.",
    look: "Bài đọc về con vật, nơi chốn hoặc khoa học, có 10 chỗ trống. Mỗi chỗ có 3 lựa chọn.",
    steps: [
      "Đọc tiêu đề và câu đầu để biết bài nói về gì.",
      "Đọc cả câu có chỗ trống, không chỉ vài từ bên cạnh.",
      "So sánh 3 lựa chọn: khác nhau ở thì động từ, số ít / số nhiều, giới từ hay so sánh?",
      "Áp dụng quy tắc ngữ pháp rồi đọc lại câu."
    ],
    example: { item: "Elephants ___ a lot of water every day.  (drink · drinks · drinking)", think: [
      "Ba lựa chọn khác nhau ở dạng động từ.",
      "Chủ ngữ 'Elephants' số nhiều, câu nói về sự thật → hiện tại đơn.",
      "Số nhiều thì không thêm -s → drink."
    ], ans: "drink" },
    traps: ["than / then / that rất giống nhau — sau so sánh hơn là than.", "its (của nó) khác it's (= it is).", "there / their / they're."],
    tips: ["Dạng hay gặp: chủ ngữ – động từ, giới từ, từ nối (because / so / but), đại từ, so sánh.", "Ôn mục Ngữ pháp trước khi luyện phần này."],
    try: [
      { q: "A cheetah is the ___ animal on land.", o: ["fast", "faster", "fastest"], a: 2 },
      { q: "The owl opens ___ eyes at night.", o: ["it's", "its", "it"], a: 1 },
      { q: "Penguins can't fly, ___ they can swim very well.", o: ["but", "so", "because"], a: 0 }
    ] },

  { id: "rw5", sk: "rw", n: 5, t: "Hoàn thành câu (1–4 từ)",
    goal: "Tìm thông tin trong truyện và viết ngắn gọn, đúng ngữ pháp.",
    look: "Một câu chuyện dài khoảng 3 đoạn kèm tranh. Em hoàn thành 7 câu, mỗi câu viết 1, 2, 3 hoặc 4 từ lấy từ truyện.",
    steps: [
      "Đọc câu hỏi trước để biết cần tìm thông tin gì.",
      "Tìm đoạn chứa thông tin — câu hỏi đi theo thứ tự câu chuyện.",
      "Chép từ trong truyện; có thể phải đổi một chút cho khớp câu (my → his / her).",
      "Đếm: không quá 4 từ. Đọc lại câu hoàn chỉnh xem đúng ngữ pháp."
    ],
    example: { item: "Truyện: 'Lucy's grandmother lives in a small village near the sea.'  Câu: Lucy's grandmother lives near ___.", think: [
      "Câu hỏi cần biết bà sống gần đâu.",
      "Truyện viết: 'near the sea'.",
      "Chép 'the sea' — 2 từ, câu đúng ngữ pháp."
    ], ans: "the sea" },
    traps: ["Viết quá 4 từ là sai, dù đúng ý.", "Thiếu a / the có thể làm câu sai ngữ pháp.", "Truyện viết 'my bag' nhưng câu hỏi về Tom → viết 'his bag'."],
    tips: ["Gạch chân tên người, con số, địa điểm trong truyện — câu hỏi hay hỏi vào đó.", "Chép cẩn thận, đúng chính tả."],
    tryText: "On Saturday, Ben went to the market with his aunt. They bought some apples and a big watermelon. Then they had lunch in a small café next to the river.",
    try: [
      { q: "Ben went to the market with ___.", a: ["his aunt"] },
      { q: "They bought some apples and ___.", a: ["a big watermelon", "a watermelon"] },
      { q: "They had lunch in a café next to ___.", a: ["the river"] }
    ] },

  { id: "rw6", sk: "rw", n: 6, t: "Viết 1 từ vào chỗ trống",
    goal: "Điền từ nhỏ nhưng quan trọng: giới từ, mạo từ, động từ, từ nối.",
    look: "Một lá thư, email hoặc nhật ký có 5 chỗ trống. Mỗi chỗ viết đúng 1 từ, không có khung gợi ý.",
    steps: [
      "Đọc cả đoạn trước khi viết.",
      "Nhìn từ đứng trước và sau chỗ trống: nhiều chỗ là cụm cố định (next to, a lot of, thank you for, good at).",
      "Nghĩ xem cần loại từ nào: giới từ, mạo từ, đại từ, động từ to be, từ nối.",
      "Viết đúng 1 từ, đúng chính tả."
    ],
    example: { item: "I'm very good ___ drawing.", think: [
      "Đây là cụm cố định: good at + V-ing.",
      "Viết: at."
    ], ans: "at" },
    traps: ["Viết 2 từ (ví dụ 'went to') là sai.", "Thì của động từ phải khớp cả đoạn — nhật ký thường dùng quá khứ."],
    tips: ["Học thuộc cụm hay gặp: thank you for, look at, listen to, wait for, next to, in front of, a lot of, interested in, afraid of, good at.", "Đếm chủ ngữ để chọn is / are, was / were."],
    try: [
      { q: "Thank you ___ the birthday card!", a: ["for"] },
      { q: "We waited ___ the bus for twenty minutes.", a: ["for"] },
      { q: "My sister is afraid ___ spiders.", a: ["of"] },
      { q: "Yesterday we ___ to the cinema.", a: ["went"] }
    ] },

  { id: "rw7", sk: "rw", n: 7, t: "Viết truyện theo tranh",
    goal: "Viết một câu chuyện ngắn, rõ ràng, từ 20 từ trở lên.",
    look: "Ba bức tranh nối tiếp nhau. Em viết câu chuyện về cả 3 tranh, từ 20 từ trở lên.",
    steps: [
      "Nhìn cả 3 tranh và tự hỏi: Ai? Ở đâu? Chuyện gì xảy ra? Kết thúc thế nào?",
      "Viết 1–2 câu cho mỗi tranh.",
      "Dùng thì quá khứ và từ nối: First, Then, Suddenly, After that, In the end.",
      "Đặt tên cho nhân vật để câu chuyện rõ ràng.",
      "Đọc lại: viết hoa, dấu chấm, chính tả, đủ 20 từ."
    ],
    example: { item: "Tranh: (1) cô bé cho mèo ăn · (2) mèo chạy lên cây · (3) bố lấy thang đưa mèo xuống.", think: [
      "Tranh 1: Last Sunday, Mai was giving her cat some fish.",
      "Tranh 2: Suddenly, the cat ran up a tall tree.",
      "Tranh 3: Mai's dad got a ladder and brought the cat down. Mai was very happy.",
      "Kiểm tra: hơn 30 từ ✓, thì quá khứ ✓, có từ nối ✓."
    ], ans: "Last Sunday, Mai was giving her cat some fish. Suddenly, the cat ran up a tall tree. Mai's dad got a ladder and brought the cat down. Mai was very happy." },
    traps: ["Chỉ kể tranh 1 rồi dừng — phải kể đủ 3 tranh.", "Lẫn thì hiện tại và quá khứ.", "Một câu rất dài không có dấu chấm."],
    tips: ["Câu mở đầu dễ: Last weekend, … / One day, …", "Thêm từ chỉ cảm xúc cho sinh động: happy, sad, surprised, worried, excited.", "Viết 30–40 từ là vừa: đủ ý mà ít lỗi."],
    try: [
      { q: "Câu mở đầu nào hay nhất?", o: ["One day, Nam went to the park with his dog.", "Nam park dog.", "Nam is go to park."], a: 0 },
      { q: "It started to rain, ___ they went home.", o: ["so", "because", "but"], a: 0 },
      { q: "Câu nào dùng đúng thì quá khứ?", o: ["She find a small bird.", "She found a small bird.", "She finding a small bird."], a: 1 }
    ] },

  // ---------- NGHE ----------
  { id: "ls1", sk: "ls", n: 1, t: "Nghe và nối tên",
    goal: "Nghe mô tả và nhận ra đúng người trong tranh.",
    look: "Một bức tranh có nhiều người, xung quanh có 7 tên. Em nghe hội thoại và nối 5 tên với người (có 1 ví dụ). Có tên thừa và người thừa.",
    steps: [
      "Trước khi nghe: nhìn tranh, nói thầm mỗi người đang làm gì, mặc gì, cầm gì.",
      "Đọc các tên — tên con trai hay con gái?",
      "Khi nghe, chú ý cụm mô tả: the girl who's…, the man with…, he's wearing…",
      "Nghe lần 2 để kiểm tra lại."
    ],
    example: { say: [["G", "Who's the boy with the umbrella?"], ["M", "That's David. He's waiting for the bus."]], think: [
      "Từ khóa: boy + umbrella.",
      "Tên được nói: David.",
      "Nối David với cậu bé cầm ô."
    ], ans: "David → cậu bé cầm ô" },
    traps: ["Người nói có thể nhắc một tên rồi nói người đó không có trong tranh.", "Hai người trông giống nhau, chỉ khác đồ vật — nghe kỹ phần 'with…'."],
    tips: ["Ôn động từ -ing: holding, carrying, wearing, riding, sitting, reading, eating.", "Ôn giới từ vị trí: next to, behind, in front of, under."],
    try: [
      { say: [["W", "Can you see the girl with the long hair?"], ["B", "The one who's reading?"], ["W", "No, the one who's riding a bike. That's Anna."]], q: "Anna là ai?", o: ["Cô bé đang đọc sách", "Cô bé đang đạp xe", "Cô bé tóc ngắn"], a: 1 },
      { say: [["B", "Is that your uncle? The man next to the tree?"], ["W", "No, my uncle is the man who's sitting on the bench."]], q: "Chú của bạn nữ ở đâu?", o: ["Cạnh cái cây", "Ngồi trên ghế dài", "Đứng sau xe buýt"], a: 1 }
    ] },

  { id: "ls2", sk: "ls", n: 2, t: "Nghe và điền thông tin",
    goal: "Nghe và viết đúng tên, số, ngày giờ.",
    look: "Một tờ ghi chú hoặc biểu mẫu có 5 chỗ trống. Em nghe và viết 1 từ hoặc 1 số.",
    steps: [
      "Đọc biểu mẫu trước: chỗ nào cần số, tên, ngày hay một từ?",
      "Đoán trước: 'Time' → giờ; 'Name' → có thể được đánh vần.",
      "Khi tên được đánh vần, viết từng chữ cái.",
      "Người nói hay nói sai trước rồi sửa: 'Not fifteen, it's fifty.' — lấy thông tin sau cùng."
    ],
    example: { say: [["B", "How old is your grandfather?"], ["G", "He's seventy. No, sorry, he's seventy-one now!"]], think: [
      "Câu đầu nói 70, sau đó sửa 'No, sorry'.",
      "Đáp án là số nói sau cùng."
    ], ans: "71" },
    traps: ["Số -teen và -ty: fifteen (15) – fifty (50). Số -teen nhấn ở cuối, số -ty nhấn ở đầu.", "Viết sai chính tả tên được đánh vần."],
    tips: ["Ôn bảng chữ cái tiếng Anh, nhất là A / E / I, G / J, B / V, M / N.", "Có thể viết số bằng chữ số (12) cho nhanh."],
    try: [
      { say: [["M", "My name's Mr Kent. That's K-E-N-T."]], q: "Ông ấy tên là Mr …", a: ["Kent"] },
      { say: [["W", "The bus leaves at fifteen minutes past nine."], ["B", "Sorry, did you say fifty?"], ["W", "No, fifteen. One, five."]], q: "Xe buýt chạy lúc 9 giờ … phút (viết số)", a: ["15", "fifteen"] },
      { say: [["G", "How many children are in your class?"], ["B", "There are thirty-two, but two are on holiday this week."]], q: "Lớp có bao nhiêu bạn? (viết số)", a: ["32", "thirty-two"] }
    ] },

  { id: "ls3", sk: "ls", n: 3, t: "Nghe và nối tranh",
    goal: "Nghe đến hết lượt nói để tìm đáp án thật, không mắc bẫy.",
    look: "Danh sách người (hoặc ngày) và 8 tranh A–H. Em nghe và viết chữ cái của tranh cho mỗi người. Có tranh thừa.",
    steps: [
      "Trước khi nghe: gọi tên tiếng Anh của 8 tranh.",
      "Đọc câu hỏi chung (What did each person buy?) để biết cần nghe gì.",
      "Nghe hết lượt nói về một người — đáp án thường ở sau 'but', 'so', 'in the end'.",
      "Tranh thừa thường là đồ được nhắc đến nhưng không được chọn."
    ],
    example: { say: [["W", "What did Peter get for his birthday? A bike?"], ["B", "He wanted a bike, but his parents gave him a camera."]], think: [
      "Bike được nhắc trước — đó là bẫy.",
      "Sau 'but' là đáp án → camera."
    ], ans: "camera" },
    traps: ["Chọn ngay đồ vật nghe thấy đầu tiên.", "Bỏ qua câu phủ định: 'She didn't like the hat.'"],
    tips: ["Luyện nghe từ đổi ý: but, actually, in the end, so, instead.", "Làm xong một người thì chuyển sang người tiếp theo, đừng quay lại khi băng đang chạy."],
    try: [
      { say: [["M", "Did Lily go to the beach on Saturday?"], ["G", "No, it was too cold. She went to the museum instead."]], q: "Lily đã đi đâu?", o: ["Bãi biển", "Bảo tàng", "Công viên"], a: 1 },
      { say: [["G", "What does Sam want to be? A pilot?"], ["B", "He wanted to be a pilot last year. Now he wants to be a doctor."]], q: "Bây giờ Sam muốn làm nghề gì?", o: ["Phi công", "Bác sĩ", "Giáo viên"], a: 1 }
    ] },

  { id: "ls4", sk: "ls", n: 4, t: "Nghe và chọn A, B, C",
    goal: "Nghe hội thoại ngắn và chọn tranh đúng.",
    look: "5 câu hỏi, mỗi câu có 3 tranh. Mỗi câu là một đoạn hội thoại ngắn.",
    steps: [
      "Đọc câu hỏi và nhìn 3 tranh trước, nói thầm tên tiếng Anh của từng tranh.",
      "Gạch chân từ để hỏi: What, Where, When, How, Which.",
      "Thường cả 3 tranh đều được nhắc đến — nghe xem cái nào là đáp án thật.",
      "Nghe lần 2 để chắc chắn."
    ],
    example: { say: [["B", "Mum, where's my football?"], ["W", "Is it under your bed?"], ["B", "No, I looked there."], ["W", "Then it's in the garden. I saw it next to the tree."]], think: [
      "Under the bed → bị loại vì 'I looked there'.",
      "In the garden, next to the tree → đáp án."
    ], ans: "Trong vườn, cạnh cái cây" },
    traps: ["Câu hỏi về tương lai khác quá khứ: 'What will they do?' khác 'What did they do?'.", "Tranh chỉ khác chi tiết nhỏ (giờ, số lượng)."],
    tips: ["Ôn cách nói giờ: half past, quarter to, quarter past.", "Ôn thời tiết, các ngày trong tuần, đồ vật trong nhà."],
    try: [
      { say: [["G", "Dad, is the party on Friday?"], ["M", "No, it's on Saturday. Friday is Grandma's birthday dinner."]], q: "Bữa tiệc vào ngày nào?", o: ["Thứ Sáu", "Thứ Bảy", "Chủ nhật"], a: 1 },
      { say: [["B", "What time does the train leave? Quarter past ten?"], ["W", "No, quarter to ten. We must hurry!"]], q: "Tàu chạy lúc mấy giờ?", o: ["10:15", "9:45", "10:45"], a: 1 }
    ] },

  { id: "ls5", sk: "ls", n: 5, t: "Nghe, tô màu và viết",
    goal: "Nghe vị trí và màu sắc để tô đúng đồ vật, nghe đánh vần để viết đúng.",
    look: "Một bức tranh lớn. Em nghe hướng dẫn để tô màu 3 đồ vật và viết 2 từ (có 1 ví dụ).",
    steps: [
      "Trước khi nghe: tìm những thứ có 2 cái giống nhau (2 con cá, 2 con chim) — đề sẽ hỏi cái nào.",
      "Nghe vị trí: in the bucket, on the roof, next to the door, behind the tree.",
      "Nghe màu — người nói hay đổi ý: 'Red? No, make it blue.'",
      "Khi viết, nghe đánh vần và viết đúng từng chữ.",
      "Trong phòng thi chỉ cần chấm màu nhỏ, đừng tô kỹ mất thời gian."
    ],
    example: { say: [["M", "Can you see the two birds?"], ["G", "Yes. One's on the roof and one's in the tree."], ["M", "Colour the bird on the roof. Make it yellow."]], think: [
      "Có 2 con chim → phải nghe vị trí.",
      "Vị trí: on the roof.",
      "Màu: yellow."
    ], ans: "Con chim trên mái nhà – màu vàng" },
    traps: ["Tô nhầm vật cùng loại ở vị trí khác.", "Viết sai chữ khi nghe đánh vần."],
    tips: ["Mang đủ bút màu: red, blue, green, yellow, orange, purple, pink, brown, grey, black.", "Ôn giới từ: in, on, under, next to, between, behind, in front of."],
    try: [
      { say: [["W", "Look at the two cats. Colour the cat under the table. Make it orange."]], q: "Tô con mèo nào?", o: ["Con mèo trên bàn", "Con mèo dưới bàn", "Con mèo cạnh cửa"], a: 1 },
      { say: [["M", "Colour the boat green. Sorry, no. Make it purple!"]], q: "Thuyền màu gì?", o: ["green", "purple", "blue"], a: 1 }
    ] },

  // ---------- NÓI ----------
  { id: "sp1", sk: "sp", n: 1, t: "Tìm điểm khác nhau",
    goal: "Nghe câu giám khảo và nói tranh của em khác thế nào.",
    look: "Giám khảo đưa 2 tranh gần giống nhau. Giám khảo nói về tranh của họ, em nói tranh của em khác ở đâu.",
    steps: [
      "Nhìn nhanh 2 tranh, tìm trước chỗ khác: số lượng, màu, đồ vật, hành động, thời tiết, giờ.",
      "Nghe câu giám khảo: 'In my picture, …'",
      "Trả lời bằng câu đầy đủ, bắt đầu 'In my picture, …' và nói phần khác."
    ],
    example: { item: "Giám khảo: 'In my picture, there are three apples on the table.'  (Tranh của em có 5 quả táo.)", think: [
      "Điểm khác: số lượng táo.",
      "Dùng 'In my picture' + số lượng của em."
    ], ans: "In my picture, there are five apples." },
    traps: ["Chỉ nói một từ ('Five.') — vẫn hiểu được, nhưng câu đầy đủ tốt hơn.", "Nhắc lại y nguyên câu của giám khảo."],
    tips: ["Mẫu câu: In my picture, there is / are … · the girl is …ing · it's sunny.", "Không nghe rõ? Nói: 'Sorry, can you say that again, please?'"],
    try: [
      { q: "Giám khảo: 'In my picture, the boy is reading.' Tranh em: cậu bé đang ngủ. Em nói:", o: ["In my picture, the boy is sleeping.", "Sleeping boy.", "In my picture, the boy is reading."], a: 0 },
      { q: "Giám khảo: 'In my picture, it's raining.' Tranh em: trời nắng. Em nói:", o: ["In my picture, it's sunny.", "In my picture, it's raining too.", "Yes."], a: 0 }
    ] },

  { id: "sp2", sk: "sp", n: 2, t: "Hỏi – đáp thông tin",
    goal: "Đặt câu hỏi đúng từ gợi ý và trả lời bằng câu ngắn, rõ ràng.",
    look: "Em hỏi giám khảo 5 câu dựa vào gợi ý ngắn (Name? How old?), rồi trả lời 5 câu giám khảo hỏi dựa vào thẻ thông tin của em.",
    steps: [
      "Đọc gợi ý và biến thành câu hỏi đầy đủ: 'Where / live?' → 'Where does he live?'",
      "Chú ý he / she và thì: thông tin về quá khứ → dùng did.",
      "Khi trả lời, nói câu ngắn có chủ ngữ: 'It's called Spot.'"
    ],
    example: { item: "Gợi ý: What / like doing?  (về một bạn gái)", think: [
      "Câu hỏi Wh- ở hiện tại, chủ ngữ she → dùng does.",
      "Sau does là động từ nguyên mẫu: like."
    ], ans: "What does she like doing?" },
    traps: ["Quên trợ động từ: 'Where she lives?' ✗.", "Trả lời bằng một từ đọc trên thẻ."],
    tips: ["Mẫu câu hỏi: What's his / her name? · How old is …? · Where does … live? · What does … like? · What time …?", "Nhìn giám khảo, nói to và rõ."],
    try: [
      { q: "Gợi ý 'How old?' (về Anna). Câu hỏi đúng:", o: ["How old is Anna?", "How old Anna?", "How old does Anna?"], a: 0 },
      { q: "Gợi ý 'Where / go / last summer?' Câu hỏi đúng:", o: ["Where did he go last summer?", "Where he went last summer?", "Where does he went last summer?"], a: 0 },
      { q: "Thẻ ghi 'Pet: a parrot'. Giám khảo hỏi 'What's her pet?' Em trả lời:", o: ["It's a parrot.", "Parrot is.", "She parrot."], a: 0 }
    ] },

  { id: "sp3", sk: "sp", n: 3, t: "Kể chuyện theo tranh",
    goal: "Kể tiếp câu chuyện qua 4 tranh, nối các tranh với nhau.",
    look: "Có 5 tranh. Giám khảo nói tên truyện và kể tranh 1, em kể tiếp tranh 2 đến 5.",
    steps: [
      "Nhìn cả 5 tranh trước để hiểu câu chuyện.",
      "Nghe tên nhân vật giám khảo dùng và dùng lại tên đó.",
      "Mỗi tranh nói 1–2 câu: ai, làm gì, cảm thấy thế nào.",
      "Nối các tranh bằng: then, suddenly, after that, in the end."
    ],
    example: { item: "Tranh 2: cậu bé Tom đánh rơi cây kem, trông buồn.", think: [
      "Ai: Tom (tên giám khảo đã dùng).",
      "Làm gì: drops his ice cream.",
      "Cảm xúc: sad."
    ], ans: "Then Tom drops his ice cream. He's very sad." },
    traps: ["Chỉ liệt kê đồ vật: 'Boy, ice cream, dog.'", "Đổi tên nhân vật giữa chừng."],
    tips: ["Có thể dùng hiện tại tiếp diễn (He's running) hoặc quá khứ (He ran) — giữ một thì từ đầu đến cuối.", "Nói thêm cảm xúc và thời tiết để câu chuyện dài hơn."],
    try: [
      { q: "Câu nào kể tranh tốt nhất? (Tranh: cô bé Sally tặng hoa cho mẹ, mẹ cười)", o: ["Then Sally gives her mum some flowers. Her mum is very happy.", "Flowers. Mum.", "Sally flowers mum happy."], a: 0 },
      { q: "Từ nào hợp để bắt đầu kể tranh cuối cùng?", o: ["In the end,", "First,", "Because"], a: 0 }
    ] },

  { id: "sp4", sk: "sp", n: 4, t: "Câu hỏi về bản thân",
    goal: "Trả lời tự nhiên, đúng thì, có thêm chi tiết.",
    look: "Giám khảo hỏi em về sở thích, trường lớp, gia đình, kỳ nghỉ…",
    steps: [
      "Nghe từ để hỏi và thì của câu hỏi.",
      "Trả lời bằng câu đầy đủ.",
      "Thêm một chi tiết: vì sao, với ai, ở đâu, khi nào."
    ],
    example: { item: "Giám khảo: 'What did you do last weekend?'", think: [
      "Câu hỏi có did → trả lời bằng thì quá khứ.",
      "Câu đầy đủ + một chi tiết."
    ], ans: "I went to the zoo with my cousins. We saw some baby monkeys." },
    traps: ["Chỉ trả lời 'Yes' hoặc 'No'.", "Sai thì: 'I go to the zoo' cho câu hỏi về cuối tuần trước."],
    tips: ["Chuẩn bị trước câu trả lời cho các chủ đề: gia đình, trường, sở thích, đồ ăn, kỳ nghỉ, cuối tuần.", "Không nhớ từ? Dùng từ đơn giản hơn để nói, đừng im lặng."],
    try: [
      { q: "'What's your favourite sport?' Câu trả lời tốt nhất:", o: ["Badminton. I play it with my dad every Sunday.", "Yes.", "I like."], a: 0 },
      { q: "'Where are you going to go next summer?' Câu trả lời đúng thì:", o: ["I'm going to visit my grandparents in Hue.", "I went to Hue.", "I go Hue."], a: 0 }
    ] }
];

// Lộ trình 8 tuần: mỗi việc trỏ tới một trang của website.
window.FLY.plan = [
  { w: 1, t: "Làm quen", items: [["vocab-animals", "Từ vựng: Animals"], ["vocab-food", "Từ vựng: Food & drink"], ["grammar-past-simple", "Ngữ pháp: Quá khứ đơn"], ["learn-rw1", "Bài học: Đọc & Viết Part 1"], ["rw1-t1", "Luyện Part 1 – Đề 1"]] },
  { w: 2, t: "Đọc hiểu cơ bản", items: [["vocab-health", "Từ vựng: Health"], ["vocab-clothes", "Từ vựng: Clothes"], ["grammar-past-continuous", "Ngữ pháp: Quá khứ tiếp diễn"], ["learn-rw2", "Bài học: Part 2"], ["rw2-t1", "Luyện Part 2 – Đề 1"], ["learn-rw3", "Bài học: Part 3"], ["rw3-t1", "Luyện Part 3 – Đề 1"]] },
  { w: 3, t: "Ngữ pháp trong bài đọc", items: [["vocab-weather", "Từ vựng: Weather"], ["vocab-places", "Từ vựng: Places"], ["grammar-compare", "Ngữ pháp: So sánh"], ["grammar-relative", "Ngữ pháp: who / which / where"], ["learn-rw4", "Bài học: Part 4"], ["rw4-t1", "Luyện Part 4 – Đề 1"], ["learn-rw5", "Bài học: Part 5"], ["rw5-t1", "Luyện Part 5 – Đề 1"]] },
  { w: 4, t: "Viết", items: [["vocab-travel", "Từ vựng: Travel"], ["grammar-present-perfect", "Ngữ pháp: Hiện tại hoàn thành"], ["grammar-time-prepositions", "Ngữ pháp: in / on / at"], ["learn-rw6", "Bài học: Part 6"], ["rw6-t1", "Luyện Part 6 – Đề 1"], ["learn-rw7", "Bài học: Part 7"], ["rw7-t1", "Luyện Part 7 – Đề 1"]] },
  { w: 5, t: "Nghe (1)", items: [["vocab-jobs", "Từ vựng: Jobs"], ["grammar-future", "Ngữ pháp: will / going to"], ["learn-ls1", "Bài học: Nghe Part 1"], ["ls1-t1", "Luyện Nghe Part 1 – Đề 1"], ["learn-ls2", "Bài học: Nghe Part 2"], ["ls2-t1", "Luyện Nghe Part 2 – Đề 1"], ["learn-ls3", "Bài học: Nghe Part 3"], ["ls3-t1", "Luyện Nghe Part 3 – Đề 1"]] },
  { w: 6, t: "Nghe (2)", items: [["vocab-school", "Từ vựng: School"], ["vocab-months", "Từ vựng: Months"], ["grammar-might", "Ngữ pháp: might / may"], ["grammar-if", "Ngữ pháp: Câu với if"], ["learn-ls4", "Bài học: Nghe Part 4"], ["ls4-t1", "Luyện Nghe Part 4 – Đề 1"], ["learn-ls5", "Bài học: Nghe Part 5"], ["ls5-t1", "Luyện Nghe Part 5 – Đề 1"]] },
  { w: 7, t: "Nói", items: [["vocab-sports", "Từ vựng: Sports & hobbies"], ["vocab-feelings", "Từ vựng: Feelings"], ["grammar-question-tags", "Ngữ pháp: Câu hỏi đuôi"], ["grammar-should-must", "Ngữ pháp: should / must"], ["learn-sp1", "Bài học: Nói Part 1"], ["learn-sp2", "Bài học: Nói Part 2"], ["learn-sp3", "Bài học: Nói Part 3"], ["learn-sp4", "Bài học: Nói Part 4"], ["sp3-t1", "Luyện kể chuyện cùng bố mẹ – Đề 1"]] },
  { w: 8, t: "Thi thử", items: [["grammar-linking", "Ngữ pháp: Từ nối"], ["grammar-verb-patterns", "Ngữ pháp: V-ing / to V"], ["mock-t2-rw", "Thi thử Đọc & Viết – Đề 2"], ["mock-t2-ls", "Thi thử Nghe – Đề 2"], ["mock-t3-rw", "Thi thử Đọc & Viết – Đề 3"], ["mock-t4-ls", "Thi thử Nghe – Đề 4"], ["tips", "Đọc Mẹo phòng thi"]] }
];

// Mẹo phòng thi.
window.FLY.tips = [
  { h: "Trước ngày thi", c: "#1d8ae0", items: [
    "Làm ít nhất 2 đề thi thử có tính giờ để quen thời gian.",
    "Xem lại các câu đã làm sai — đó là phần ôn có ích nhất.",
    "Chuẩn bị bút chì, tẩy và bút màu (Nghe Part 5 cần tô màu).",
    "Ngủ đủ giấc và ăn sáng trước khi thi."
  ]},
  { h: "Bài Nghe", c: "#ef6c3c", items: [
    "Mỗi đoạn được nghe 2 lần. Lần 1 chọn đáp án, lần 2 kiểm tra lại.",
    "Dùng thời gian trước khi nghe để nhìn tranh và đọc câu hỏi.",
    "Đáp án thường đến sau 'but', 'no', 'actually' — đừng chọn vội.",
    "Không bỏ trống: nếu không chắc, hãy đoán.",
    "Part 5 chỉ cần chấm màu nhỏ, không cần tô kín."
  ]},
  { h: "Bài Đọc & Viết", c: "#0f7d8c", items: [
    "Gợi ý chia 40 phút: Part 1–3 khoảng 12 phút, Part 4–6 khoảng 18 phút, Part 7 khoảng 7 phút, còn 3 phút kiểm tra.",
    "Chép đúng chính tả từ trong đề — sai chính tả là mất điểm.",
    "Part 5 không quá 4 từ, Part 6 đúng 1 từ.",
    "Viết chữ rõ ràng, dễ đọc. Không bỏ trống câu nào."
  ]},
  { h: "Bài Nói", c: "#8a4fd8", items: [
    "Chào giám khảo và mỉm cười: 'Hello. My name's …'",
    "Nói to, rõ và trả lời bằng câu đầy đủ.",
    "Không hiểu câu hỏi? Nói: 'Sorry, can you say that again, please?'",
    "Nói sai cũng không sao — cứ nói tiếp, đừng im lặng."
  ]},
  { h: "Dành cho bố mẹ", c: "#d6364a", items: [
    "Mỗi ngày 20–30 phút đều đặn hiệu quả hơn học dồn cuối tuần.",
    "Khen sự cố gắng của bé, không chỉ khen điểm số.",
    "Đóng vai giám khảo ở phần Nói, đọc chậm lời thoại nếu bé cần.",
    "Cho bé xem phim hoạt hình, đọc truyện tranh tiếng Anh để quen tai.",
    "Kỳ thi Flyers không có đậu hay trượt: bé nào cũng nhận chứng chỉ ghi số khiên của từng bài."
  ]}
];
