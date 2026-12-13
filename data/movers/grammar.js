// Ngữ pháp thường gặp ở trình độ Movers (A1) — Cất Cánh tự biên soạn.
// Mỗi chủ điểm: use (khi nào dùng), form (cấu trúc), ex (ví dụ [en, vi]), mistake, exam, qs (bài luyện).
// Câu hỏi có o = trắc nghiệm (a là vị trí đáp án đúng); không có o = tự viết (a là danh sách đáp án chấp nhận).
window.MOV = window.MOV || { vocab: [], tests: [] };
window.MOV.grammar = [
  { id: "past-be", t: "Quá khứ của be: was / were", en: "Past simple: was / were",
    use: ["Nói về trạng thái, vị trí, cảm xúc trong quá khứ.", "Hay đi với: yesterday, last week, last Saturday, this morning."],
    form: [["Khẳng định", "I / He / She / It was · You / We / They were"], ["Phủ định", "wasn't · weren't"], ["Câu hỏi", "Was it fun? – Yes, it was. · Were they at home? – No, they weren't."], ["There", "There was a cat. · There were two dogs."]],
    ex: [["I was at the park yesterday.", "Hôm qua mình ở công viên."], ["The children were very hungry.", "Bọn trẻ rất đói."], ["Was the film funny?", "Bộ phim có vui không?"], ["There were lots of people at the market.", "Có rất nhiều người ở chợ."]],
    mistake: "Chủ ngữ số nhiều đi với were: The books was ✗ → The books were ✓.",
    exam: "Đọc & Viết Part 3 và Part 5 (truyện ở thì quá khứ), Nghe Part 1 và 4.",
    qs: [
      { q: "Yesterday I ___ at my grandma's house.", o: ["was", "were", "am"], a: 0 },
      { q: "My friends ___ at the cinema last night.", o: ["was", "were", "is"], a: 1 },
      { q: "___ the weather sunny on Saturday?", o: ["Were", "Did", "Was"], a: 2 },
      { q: "There ___ three cakes on the table.", o: ["was", "were", "be"], a: 1 },
      { q: "The film ___ boring. It was really funny!", o: ["wasn't", "weren't", "didn't"], a: 0 },
      { q: "Where ___ you last Sunday?", o: ["was", "did", "were"], a: 2 },
      { q: "It ___ (be) very cold this morning.", a: ["was"] }
    ] },

  { id: "past-simple", t: "Quá khứ đơn", en: "Past simple",
    use: ["Việc đã xảy ra và đã kết thúc trong quá khứ.", "Kể lại một câu chuyện: First…, then…, after that…"],
    form: [["Khẳng định", "I played … · She went …"], ["Phủ định", "I didn't play … · She didn't go …"], ["Câu hỏi", "Did you play …? – Yes, I did. / No, I didn't."]],
    note: "Có quy tắc thêm -ed: play → played, jump → jumped, stop → stopped, carry → carried. Bất quy tắc phải học thuộc: go → went, see → saw, have → had, eat → ate, drink → drank, get → got, take → took, make → made, buy → bought, give → gave, come → came, run → ran, swim → swam, sing → sang, fall → fell, fly → flew, catch → caught, find → found, lose → lost, say → said.",
    ex: [["We went to the zoo last weekend.", "Cuối tuần trước chúng tôi đi sở thú."], ["She saw a big whale.", "Cô ấy thấy một con cá voi lớn."], ["I didn't eat the fish.", "Mình đã không ăn con cá."], ["Did you find your ball?", "Bạn đã tìm thấy quả bóng chưa?"]],
    mistake: "Sau did / didn't dùng động từ nguyên mẫu: Did you saw…? ✗ → Did you see…? ✓.",
    exam: "Đọc & Viết Part 3, 5 và 6; Nói Part 2 (kể chuyện theo tranh).",
    qs: [
      { q: "Last Sunday we ___ to the beach.", o: ["go", "went", "goes"], a: 1 },
      { q: "Ben ___ a big fish in the river.", o: ["catch", "catched", "caught"], a: 2 },
      { q: "I didn't ___ my homework yesterday.", o: ["do", "did", "done"], a: 0 },
      { q: "___ you see the clown at the circus?", o: ["Do", "Did", "Was"], a: 1 },
      { q: "The baby ___ all night.", o: ["cried", "cryed", "cry"], a: 0 },
      { q: "Mum ___ (buy) some bread at the market.", a: ["bought"] },
      { q: "We ___ (swim) in the lake last summer.", a: ["swam"] },
      { q: "The bird ___ (fly) into the classroom!", a: ["flew"] }
    ] },

  { id: "compare", t: "So sánh hơn và so sánh nhất", en: "Comparatives & superlatives",
    use: ["So sánh 2 người/vật: bigger than, more beautiful than.", "Nói người/vật đứng đầu trong một nhóm: the biggest, the most beautiful."],
    form: [["Từ ngắn", "tall → taller → the tallest · big → bigger → the biggest · happy → happier → the happiest"], ["Từ dài", "beautiful → more beautiful → the most beautiful"], ["Bất quy tắc", "good → better → the best · bad → worse → the worst"]],
    ex: [["A whale is bigger than a dolphin.", "Cá voi to hơn cá heo."], ["My sister is taller than me.", "Chị mình cao hơn mình."], ["This is the best day of my life!", "Đây là ngày tuyệt nhất đời mình!"], ["The red dress is more beautiful than the blue one.", "Chiếc váy đỏ đẹp hơn chiếc váy xanh."]],
    mistake: "Không dùng cả more và -er: more bigger ✗ → bigger ✓. Nhớ than sau so sánh hơn.",
    exam: "Đọc & Viết Part 4 (chọn từ đúng), Nghe Part 4, Nói Part 1 (tìm điểm khác).",
    qs: [
      { q: "An elephant is ___ than a horse.", o: ["big", "bigger", "biggest"], a: 1 },
      { q: "Ken is the ___ boy in our class.", o: ["tall", "taller", "tallest"], a: 2 },
      { q: "My drawing is ___ than yours.", o: ["gooder", "better", "best"], a: 1 },
      { q: "This is the ___ beautiful flower in the garden.", o: ["more", "most", "much"], a: 1 },
      { q: "Today is ___ than yesterday.", o: ["hotter", "hoter", "more hot"], a: 0 },
      { q: "That was the ___ film I have ever seen. It was terrible!", o: ["worse", "baddest", "worst"], a: 2 },
      { q: "A cheetah is ___ (fast) than a lion.", a: ["faster"] },
      { q: "Sally is ___ (happy) than her brother today.", a: ["happier"] }
    ] },

  { id: "adverbs", t: "Trạng từ chỉ cách thức", en: "Adverbs (quickly, well…)",
    use: ["Nói ai đó làm việc gì như thế nào: She runs quickly.", "Đứng sau động từ (hoặc sau tân ngữ)."],
    form: [["Thêm -ly", "quick → quickly · slow → slowly · loud → loudly · quiet → quietly · careful → carefully"], ["-y → -ily", "easy → easily · happy → happily"], ["Bất quy tắc", "good → well · fast → fast · hard → hard"]],
    ex: [["The tortoise walks slowly.", "Con rùa đi chậm."], ["Please talk quietly in the library.", "Hãy nói nhỏ trong thư viện."], ["Tom plays the guitar very well.", "Tom chơi ghi-ta rất hay."], ["She did her homework carefully.", "Cô ấy làm bài tập cẩn thận."]],
    mistake: "Tính từ đi với danh từ, trạng từ đi với động từ: He sings good ✗ → He sings well ✓ (nhưng: He is a good singer ✓).",
    exam: "Đọc & Viết Part 4, Nói Part 2 (kể chuyện: The boy is running quickly…).",
    qs: [
      { q: "The snail is moving very ___.", o: ["slow", "slowly", "slower"], a: 1 },
      { q: "Anna speaks English very ___.", o: ["good", "well", "best"], a: 1 },
      { q: "The baby is sleeping. Please talk ___.", o: ["quiet", "quietly", "quieter"], a: 1 },
      { q: "He is a ___ swimmer.", o: ["good", "well", "goodly"], a: 0 },
      { q: "The rabbit ran ___ into the forest.", o: ["quick", "quickly", "quicker"], a: 1 },
      { q: "Carry the eggs ___ (careful).", a: ["carefully"] },
      { q: "The band played ___ (loud) and everyone danced.", a: ["loudly"] }
    ] },

  { id: "must", t: "must / have to / had to", en: "must, have to, had to",
    use: ["must / have to: việc bắt buộc, cần phải làm.", "mustn't: không được làm.", "had to: phải làm (trong quá khứ)."],
    form: [["must", "You must wear a helmet. · You mustn't run here."], ["have to / has to", "I have to go to bed at nine. · She has to help her mum."], ["Câu hỏi", "Do you have to wear a uniform? – Yes, I do."], ["Quá khứ", "We had to wait for the bus. · Did you have to walk?"]],
    ex: [["You must brush your teeth every day.", "Con phải đánh răng mỗi ngày."], ["You mustn't swim here. It's dangerous.", "Không được bơi ở đây. Nguy hiểm lắm."], ["My brother has to do his homework now.", "Anh mình phải làm bài tập bây giờ."], ["We had to stay at home because it was raining.", "Chúng tôi phải ở nhà vì trời mưa."]],
    mistake: "Sau must không có to: You must to go ✗ → You must go ✓. He/She dùng has to.",
    exam: "Đọc & Viết Part 2 (hội thoại), Nghe Part 2 và 4.",
    qs: [
      { q: "You ___ wear a coat. It's very cold.", o: ["must", "must to", "musts"], a: 0 },
      { q: "You ___ eat in the library. It isn't allowed.", o: ["must", "mustn't", "have to"], a: 1 },
      { q: "Sam ___ to feed the cat every morning.", o: ["have", "has", "had"], a: 1 },
      { q: "Yesterday we ___ to walk home because the bus didn't come.", o: ["have", "must", "had"], a: 2 },
      { q: "Do you ___ to wear a uniform at school?", o: ["have", "has", "must"], a: 0 },
      { q: "I ___ (have to) help my dad yesterday.", a: ["had to"] }
    ] },

  { id: "could", t: "can / could", en: "can, could",
    use: ["can: có thể, biết làm (bây giờ).", "could: có thể, biết làm (trong quá khứ).", "Can I…? / Could I…?: xin phép lịch sự."],
    form: [["Bây giờ", "I can swim. · She can't ride a bike."], ["Quá khứ", "When I was five, I could swim. · I couldn't find my pen."], ["Câu hỏi", "Could you see the stars? – Yes, I could."]],
    ex: [["My little brother can't read yet.", "Em trai mình chưa biết đọc."], ["When she was three, she could sing lots of songs.", "Lúc 3 tuổi, em ấy đã hát được nhiều bài."], ["We couldn't play outside because it was raining.", "Chúng tôi không ra ngoài chơi được vì trời mưa."], ["Could I have some water, please?", "Cho con xin chút nước ạ?"]],
    mistake: "Sau can / could là động từ nguyên mẫu: She can swims ✗ → She can swim ✓.",
    exam: "Đọc & Viết Part 4 và 5, Nói Part 4 (What can you do?).",
    qs: [
      { q: "Last year I ___ swim, but now I can.", o: ["can't", "couldn't", "don't"], a: 1 },
      { q: "Penguins ___ fly.", o: ["can't", "couldn't", "doesn't"], a: 0 },
      { q: "When Grandpa was young, he ___ run very fast.", o: ["can", "could", "cans"], a: 1 },
      { q: "___ I borrow your pencil, please?", o: ["Could", "Did", "Must"], a: 0 },
      { q: "I looked everywhere, but I ___ find my key.", o: ["can't", "couldn't", "not could"], a: 1 },
      { q: "My sister can ___ the piano.", o: ["play", "plays", "playing"], a: 0 }
    ] },

  { id: "like-ing", t: "Động từ + V-ing / + to V", en: "Verb + -ing / verb + to",
    use: ["like, love, hate, enjoy, (don't) mind, start + V-ing: thích, ghét làm gì.", "want, would like, need, learn, try + to V: muốn, cần, học làm gì.", "go + V-ing cho hoạt động: go swimming, go shopping, go fishing."],
    form: [["+ V-ing", "I love swimming. · She enjoys reading comics."], ["+ to V", "I want to be a doctor. · He's learning to ride a bike."], ["go + V-ing", "Let's go skating! · We went camping."]],
    ex: [["My dad likes cooking.", "Bố mình thích nấu ăn."], ["I don't like getting up early.", "Mình không thích dậy sớm."], ["She wants to go to the circus.", "Cô ấy muốn đi xem xiếc."], ["We went fishing last weekend.", "Cuối tuần trước chúng tôi đi câu cá."]],
    mistake: "want + to V: I want go ✗ → I want to go ✓. enjoy + V-ing: I enjoy to swim ✗ → I enjoy swimming ✓.",
    exam: "Đọc & Viết Part 4, Nói Part 4 (What do you like doing?).",
    qs: [
      { q: "I love ___ comics.", o: ["read", "reading", "reads"], a: 1 },
      { q: "She wants ___ a film star.", o: ["be", "being", "to be"], a: 2 },
      { q: "We went ___ in the lake.", o: ["swim", "swimming", "to swimming"], a: 1 },
      { q: "My brother is learning ___ the guitar.", o: ["to play", "playing", "play"], a: 0 },
      { q: "Do you enjoy ___ to music?", o: ["listen", "to listening", "listening"], a: 2 },
      { q: "Peter hates ___ (wash) the dishes.", a: ["washing"] },
      { q: "Would you like ___ (come) to my party?", a: ["to come"] }
    ] },

  { id: "purpose", t: "to + V chỉ mục đích", en: "Infinitive of purpose",
    use: ["Nói lý do làm việc gì: đi đâu để làm gì.", "Trả lời câu hỏi Why…?"],
    form: [["Cấu trúc", "Hành động + to + động từ nguyên mẫu"], ["Ví dụ", "I went to the shop to buy some milk."]],
    ex: [["We went to the library to find a book about sharks.", "Chúng tôi đến thư viện để tìm sách về cá mập."], ["Mum turned on the light to read.", "Mẹ bật đèn để đọc sách."], ["He climbed the tree to get his kite.", "Cậu ấy trèo cây để lấy con diều."], ["I'm saving money to buy a bike.", "Mình đang để dành tiền để mua xe đạp."]],
    mistake: "Không dùng for + động từ: I went to the shop for buy ✗ → to buy ✓.",
    exam: "Đọc & Viết Part 5 (hoàn thành câu), Nghe Part 3.",
    qs: [
      { q: "She went to the market ___ some fruit.", o: ["for buy", "to buy", "buying"], a: 1 },
      { q: "We went to the park ___ football.", o: ["to play", "for playing", "play"], a: 0 },
      { q: "He opened the window ___ in some air.", o: ["let", "to let", "letting"], a: 1 },
      { q: "I'm going to the sports centre ___ badminton.", o: ["play", "to play", "for play"], a: 1 },
      { q: "Grandma put on her glasses ___ (read) the letter.", a: ["to read"] },
      { q: "They went to the river ___ (catch) some fish.", a: ["to catch"] }
    ] },

  { id: "relative", t: "who / which / where", en: "Relative clauses",
    use: ["Nối thêm thông tin cho danh từ ngay phía trước.", "who cho người, which cho đồ vật/con vật, where cho nơi chốn."],
    form: [["who", "the girl who has a kite"], ["which", "the bike which is in the garden"], ["where", "the park where we play football"]],
    ex: [["The man who is wearing a hat is my uncle.", "Người đàn ông đang đội mũ là chú mình."], ["This is the book which I bought yesterday.", "Đây là quyển sách mình mua hôm qua."], ["That's the cafe where we had pancakes.", "Đó là quán cà phê nơi chúng mình ăn bánh kếp."], ["A dentist is a person who looks after your teeth.", "Nha sĩ là người chăm sóc răng của bạn."]],
    mistake: "Không dùng which cho người: the boy which ✗ → the boy who ✓.",
    exam: "Đọc & Viết Part 1 (định nghĩa: a person who…, a place where…), Nghe Part 1.",
    qs: [
      { q: "A cook is a person ___ makes food.", o: ["who", "which", "where"], a: 0 },
      { q: "This is the house ___ my grandma lives.", o: ["who", "which", "where"], a: 2 },
      { q: "I like the T-shirt ___ has a lion on it.", o: ["who", "which", "where"], a: 1 },
      { q: "The girl ___ is skipping is my sister.", o: ["who", "which", "where"], a: 0 },
      { q: "A library is a place ___ you can borrow books.", o: ["who", "which", "where"], a: 2 },
      { q: "A kangaroo is an animal ___ can jump very far.", o: ["who", "which", "where"], a: 1 }
    ] },

  { id: "why-because", t: "Why…? – Because…", en: "Why? / because",
    use: ["Why…? hỏi lý do.", "because nối lý do vào câu.", "Hay gặp: What's the matter? – I've got a headache."],
    form: [["Câu hỏi", "Why are you sad? · Why did she go home?"], ["Trả lời", "Because I lost my ball. · because + câu đầy đủ"], ["Nối câu", "I'm hungry because I didn't eat breakfast."]],
    ex: [["Why are you wearing a coat? – Because it's cold.", "Sao bạn mặc áo khoác? – Vì trời lạnh."], ["Tom is tired because he played football all day.", "Tom mệt vì cả ngày đá bóng."], ["Why did you go to the shop? – To buy some bread.", "Sao bạn ra cửa hàng? – Để mua bánh mì."], ["What's the matter? – I've got a cold.", "Có chuyện gì vậy? – Mình bị cảm."]],
    mistake: "Sau because cần đủ chủ ngữ + động từ: because hungry ✗ → because I'm hungry ✓.",
    exam: "Đọc & Viết Part 2 (hội thoại), Nói Part 3 (giải thích vì sao hình khác loại).",
    qs: [
      { q: "___ are you crying? – Because I fell off my bike.", o: ["What", "Why", "Where"], a: 1 },
      { q: "I can't go out ___ I've got a temperature.", o: ["so", "because", "but"], a: 1 },
      { q: "What's the ___? – I've got toothache.", o: ["wrong", "problem is", "matter"], a: 2 },
      { q: "Why did Sam go to the library? – ___ find a book.", o: ["To", "For", "Because"], a: 0 },
      { q: "She's happy ___ it's her birthday.", o: ["because", "why", "to"], a: 0 },
      { q: "Why is Dad angry? – ___ the dog ate his sandwich.", o: ["So", "Because", "And"], a: 1 }
    ] },

  { id: "frequency", t: "Trạng từ tần suất", en: "always, often, sometimes, never",
    use: ["Nói một việc xảy ra thường xuyên đến mức nào.", "How often…? hỏi bao lâu một lần."],
    form: [["Thứ tự", "always (100%) → usually → often → sometimes → never (0%)"], ["Vị trí", "Đứng trước động từ thường: I always walk to school."], ["Với be", "Đứng sau be: She is never late."], ["How often", "How often do you go swimming? – Once a week. / Twice a week. / Every day."]],
    ex: [["I always brush my teeth before bed.", "Mình luôn đánh răng trước khi ngủ."], ["We sometimes have pizza on Friday.", "Thỉnh thoảng thứ Sáu chúng mình ăn pizza."], ["My cat is never hungry in the morning.", "Con mèo của mình không bao giờ đói vào buổi sáng."], ["How often do you play tennis? – Twice a week.", "Bạn chơi quần vợt bao lâu một lần? – Hai lần một tuần."]],
    mistake: "Đặt sai vị trí: I go always ✗ → I always go ✓. Nhưng với be: She always is ✗ → She is always ✓.",
    exam: "Nói Part 4 (câu hỏi về bản thân), Nghe Part 2.",
    qs: [
      { q: "I ___ to school by bus.", o: ["go always", "always go", "always goes"], a: 1 },
      { q: "She is ___ happy on Saturdays.", o: ["always", "never always", "usually is"], a: 0 },
      { q: "___ do you go to the cinema? – Once a month.", o: ["How many", "How often", "When often"], a: 1 },
      { q: "Penguins ___ live in hot places.", o: ["never", "always", "every"], a: 0 },
      { q: "I play football ___ a week: on Monday and Thursday.", o: ["once", "twice", "never"], a: 1 },
      { q: "Tom ___ late for school. He's always on time!", o: ["is never", "never is", "is always"], a: 0 }
    ] },

  { id: "whose", t: "Whose…? và mine, yours…", en: "Whose? Possessive pronouns",
    use: ["Whose…? hỏi đồ vật là của ai.", "Đại từ sở hữu thay cho 'tính từ sở hữu + danh từ': It's my bag → It's mine."],
    form: [["Bảng", "my → mine · your → yours · his → his · her → hers · our → ours · their → theirs"], ["Câu hỏi", "Whose hat is this? – It's Tom's. / It's his."], ["Số nhiều", "Whose shoes are these? – They're mine."]],
    ex: [["Whose kite is that? – It's Lucy's.", "Con diều kia của ai? – Của Lucy."], ["This pencil isn't mine. It's yours.", "Bút chì này không phải của mình. Của bạn đấy."], ["Those bikes are ours.", "Mấy chiếc xe đạp kia là của chúng mình."], ["Is this umbrella hers?", "Cái ô này của cô ấy phải không?"]],
    mistake: "Không thêm danh từ sau mine, yours…: It's mine bag ✗ → It's mine ✓ / It's my bag ✓. Đừng nhầm Whose với Who's.",
    exam: "Nghe Part 1 và 4, Đọc & Viết Part 2.",
    qs: [
      { q: "___ jacket is this? – It's Ben's.", o: ["Who", "Who's", "Whose"], a: 2 },
      { q: "This isn't your ball. It's ___.", o: ["my", "mine", "me"], a: 1 },
      { q: "Are these sandwiches ___? – Yes, they're ours.", o: ["your", "yours", "you"], a: 1 },
      { q: "That's Anna's bag. It's ___.", o: ["her", "hers", "she"], a: 1 },
      { q: "The big house is the Smiths'. It's ___.", o: ["their", "theirs", "them"], a: 1 },
      { q: "Is this Tom's hat? – Yes, it's ___.", o: ["his", "him", "he's"], a: 0 }
    ] },

  { id: "shall", t: "Let's… / Shall we…? / What about…?", en: "Suggestions",
    use: ["Rủ ai đó cùng làm gì.", "Đề nghị giúp đỡ: Shall I help you?"],
    form: [["Let's", "Let's + V: Let's go to the beach."], ["Shall", "Shall we play a game? · Shall I open the window?"], ["What about", "What about + V-ing / danh từ: What about going to the zoo?"], ["Trả lời", "Good idea! · OK! · Sorry, I can't."]],
    ex: [["Let's have a picnic!", "Đi dã ngoại đi!"], ["Shall we watch a film? – Good idea!", "Mình xem phim nhé? – Ý hay đấy!"], ["Shall I carry your bag?", "Để mình xách túi giúp nhé?"], ["What about playing tennis?", "Chơi quần vợt thì sao?"]],
    mistake: "Sau What about dùng V-ing: What about go ✗ → What about going ✓. Sau Let's dùng nguyên mẫu: Let's going ✗ → Let's go ✓.",
    exam: "Đọc & Viết Part 2 (hội thoại), Nghe Part 4.",
    qs: [
      { q: "Let's ___ to the circus!", o: ["go", "going", "to go"], a: 0 },
      { q: "What about ___ a cake for Mum?", o: ["make", "making", "to make"], a: 1 },
      { q: "___ I help you with your homework?", o: ["Shall", "Let's", "What about"], a: 0 },
      { q: "Shall we play in the garden? – ___", o: ["Yes, I do.", "Good idea!", "No, it isn't."], a: 1 },
      { q: "It's hot. ___ go swimming!", o: ["Let's", "Shall", "Why"], a: 0 },
      { q: "What about ___ (ride) our bikes?", a: ["riding"] }
    ] }
];
