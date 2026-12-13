// Ngữ pháp thường gặp ở trình độ Flyers (A2) — Cất Cánh tự biên soạn.
// Mỗi chủ điểm: use (khi nào dùng), form (cấu trúc), ex (ví dụ [en, vi]), mistake, exam, qs (bài luyện).
// Câu hỏi có o = trắc nghiệm (a là vị trí đáp án đúng); không có o = tự viết (a là danh sách đáp án chấp nhận).
window.FLY = window.FLY || { vocab: [], tests: [] };
window.FLY.grammar = [
  { id: "past-simple", t: "Quá khứ đơn", en: "Past simple",
    use: ["Việc đã xảy ra và đã kết thúc trong quá khứ.", "Hay đi với: yesterday, last week, last year, two days ago, in 2020, when I was young."],
    form: [["Khẳng định", "I / He / They played … · went …"], ["Phủ định", "I didn't play … · didn't go …"], ["Câu hỏi", "Did you play …? – Yes, I did. / No, I didn't."], ["Động từ be", "I / He / She / It was · You / We / They were"]],
    note: "Có quy tắc: thêm -ed (play → played, stop → stopped, carry → carried). Bất quy tắc phải học thuộc: go → went, eat → ate, see → saw, buy → bought, take → took, make → made, have → had, write → wrote, swim → swam, catch → caught, fall → fell, fly → flew.",
    ex: [["We went to the zoo last Sunday.", "Chủ nhật tuần trước chúng tôi đi sở thú."], ["She didn't eat breakfast this morning.", "Sáng nay cô ấy không ăn sáng."], ["Did you see the dolphin?", "Bạn có thấy con cá heo không?"], ["It was very cold yesterday.", "Hôm qua trời rất lạnh."]],
    mistake: "Sau did và didn't dùng động từ nguyên mẫu: I didn't went ✗ → I didn't go ✓.",
    exam: "Đọc & Viết Part 5 và Part 7 (viết truyện), Nói Part 3 (kể chuyện).",
    qs: [
      { q: "Yesterday we ___ to the beach.", o: ["go", "went", "gone"], a: 1 },
      { q: "I ___ my homework last night.", o: ["did", "do", "does"], a: 0 },
      { q: "She didn't ___ the bus this morning.", o: ["caught", "catch", "catches"], a: 1 },
      { q: "___ you see the film last week?", o: ["Do", "Did", "Were"], a: 1 },
      { q: "The children ___ very tired after the trip.", o: ["was", "were", "are"], a: 1 },
      { q: "My grandparents ___ to Da Nang in 2015.", o: ["move", "moved", "moving"], a: 1 },
      { q: "Tom ___ (buy) a new bike two days ago.", a: ["bought"] },
      { q: "We ___ (swim) in the sea last summer.", a: ["swam"] }
    ] },

  { id: "past-continuous", t: "Quá khứ tiếp diễn", en: "Past continuous",
    use: ["Việc đang diễn ra tại một lúc trong quá khứ: At 8 o'clock yesterday, I was reading.", "Một việc đang diễn ra thì việc khác xen vào: I was walking home when it started to rain.", "Hai việc cùng đang diễn ra: While Mum was cooking, Dad was washing the car."],
    form: [["Khẳng định", "I / He / She / It was + V-ing · You / We / They were + V-ing"], ["Phủ định", "wasn't / weren't + V-ing"], ["Câu hỏi", "Was she sleeping? – Yes, she was."]],
    note: "when + quá khứ đơn cho việc ngắn xen vào; while + quá khứ tiếp diễn cho việc kéo dài.",
    ex: [["At nine o'clock last night, I was watching TV.", "Lúc 9 giờ tối qua, mình đang xem ti vi."], ["We were playing football when it started to rain.", "Chúng tôi đang đá bóng thì trời bắt đầu mưa."], ["While Lucy was reading, her brother was singing.", "Trong khi Lucy đang đọc sách thì em trai cô ấy đang hát."], ["What were you doing at 7 o'clock?", "Lúc 7 giờ bạn đang làm gì?"]],
    mistake: "Đừng quên was / were: I playing ✗ → I was playing ✓.",
    exam: "Đọc & Viết Part 5, Nói Part 3 (kể chuyện theo tranh).",
    qs: [
      { q: "At 7 o'clock, I ___ dinner.", o: ["was having", "were having", "had having"], a: 0 },
      { q: "They ___ football when it started to rain.", o: ["was playing", "were playing", "are playing"], a: 1 },
      { q: "What ___ you doing at ten o'clock yesterday?", o: ["was", "were", "did"], a: 1 },
      { q: "I was walking to school ___ I saw a fox.", o: ["while", "when", "so"], a: 1 },
      { q: "___ Mum was cooking, I was doing my homework.", o: ["While", "So", "Then"], a: 0 },
      { q: "She ___ (sleep) when the phone rang.", a: ["was sleeping"] },
      { q: "We ___ (not / watch) TV at 8 o'clock.", a: ["weren't watching", "were not watching"] }
    ] },

  { id: "present-perfect", t: "Hiện tại hoàn thành", en: "Present perfect",
    use: ["Kể trải nghiệm từ trước đến nay, không nói rõ lúc nào: Have you ever been to Hue?", "Việc vừa mới xảy ra (just), đã xong rồi (already), chưa xong (yet)."],
    form: [["Khẳng định", "I / You / We / They have + V3 · He / She / It has + V3"], ["Phủ định", "haven't / hasn't + V3"], ["Câu hỏi", "Have you ever …? – Yes, I have. / No, I haven't."]],
    note: "V3 (quá khứ phân từ): be → been, see → seen, eat → eaten, do → done, write → written, break → broken, buy → bought, finish → finished. ever dùng trong câu hỏi; never = chưa bao giờ; just và already đứng giữa have và V3; yet đứng cuối câu phủ định hoặc câu hỏi.",
    ex: [["Have you ever eaten sushi?", "Bạn đã bao giờ ăn sushi chưa?"], ["I've never seen snow.", "Mình chưa bao giờ thấy tuyết."], ["She has just finished her homework.", "Cô ấy vừa làm xong bài tập."], ["We haven't visited the museum yet.", "Chúng tôi chưa đi thăm bảo tàng."]],
    mistake: "Không dùng với thời gian cụ thể trong quá khứ: I have seen him yesterday ✗ → I saw him yesterday ✓.",
    exam: "Đọc & Viết Part 2, 4, 6; Nói Part 4 (Have you ever …?).",
    qs: [
      { q: "Have you ever ___ a camel?", o: ["ride", "rode", "ridden"], a: 2 },
      { q: "She ___ just finished her lunch.", o: ["have", "has", "is"], a: 1 },
      { q: "I've ___ been to London.", o: ["ever", "never", "yet"], a: 1 },
      { q: "We haven't done our homework ___.", o: ["already", "just", "yet"], a: 2 },
      { q: "I ___ the film last Saturday.", o: ["have seen", "saw", "have saw"], a: 1 },
      { q: "My brother has ___ (break) his leg.", a: ["broken"] },
      { q: "___ you ever been to Ha Long Bay?", a: ["Have"] }
    ] },

  { id: "future", t: "Tương lai: will và be going to", en: "Future",
    use: ["be going to: kế hoạch đã định trước, hoặc thấy dấu hiệu sắp xảy ra: Look at those clouds! It's going to rain.", "will: đoán về tương lai (I think …), hoặc quyết định ngay lúc nói: I'm thirsty. – I'll get you some water."],
    form: [["be going to", "am / is / are + going to + V"], ["will", "will ('ll) + V"], ["Phủ định", "won't + V · isn't / aren't going to + V"], ["Câu hỏi", "Will you …? · Are you going to …?"]],
    ex: [["We're going to visit Grandma on Sunday.", "Chủ nhật này chúng tôi sẽ đi thăm bà."], ["I think it will be sunny tomorrow.", "Mình nghĩ ngày mai trời sẽ nắng."], ["The phone is ringing. I'll answer it.", "Điện thoại đang reo. Để mình nghe."], ["Robots won't do our homework in the future.", "Trong tương lai, rô-bốt sẽ không làm bài tập giúp chúng ta đâu."]],
    mistake: "Sau will dùng động từ nguyên mẫu: She will goes ✗ → She will go ✓. Nhớ có am / is / are trước going to: I going to ✗ → I'm going to ✓.",
    exam: "Nghe Part 2 và Part 4; Nói Part 4 (What are you going to do …?).",
    qs: [
      { q: "Next summer, we ___ visit our cousins in Hanoi.", o: ["are going to", "is going to", "going to"], a: 0 },
      { q: "I think robots ___ cook our food in the future.", o: ["will", "are", "going"], a: 0 },
      { q: "Look at the sky! It ___ rain.", o: ["will to", "is going to", "are going to"], a: 1 },
      { q: "I'm cold. – I ___ close the window.", o: ["'ll", "'m going", "won't"], a: 0 },
      { q: "She ___ come to the party. She's ill.", o: ["won't", "will", "isn't"], a: 0 },
      { q: "Tomorrow ___ be my birthday!", o: ["will", "is going", "are"], a: 0 },
      { q: "What ___ you going to do this weekend?", a: ["are"] }
    ] },

  { id: "might", t: "Might và may", en: "Might / may",
    use: ["Nói điều có thể xảy ra nhưng chưa chắc chắn.", "may còn dùng để xin phép lịch sự: May I come in?"],
    form: [["Khẳng định", "might / may + V (nguyên mẫu)"], ["Phủ định", "might not / may not + V"]],
    ex: [["Take an umbrella. It might rain.", "Mang ô đi. Trời có thể mưa đấy."], ["I may go to the park later, but I'm not sure.", "Lát nữa mình có thể ra công viên, nhưng chưa chắc."], ["We might not have time to finish.", "Có thể chúng ta không đủ thời gian để làm xong."], ["May I borrow your pencil?", "Mình mượn bút chì của bạn được không?"]],
    mistake: "Không thêm to và không chia động từ: He might to come ✗ · He might comes ✗ → He might come ✓.",
    exam: "Nghe Part 4 (người nói hay dùng: it might snow next week), Đọc & Viết Part 4.",
    qs: [
      { q: "Take a coat. It ___ be cold later.", o: ["might", "might to", "mights"], a: 0 },
      { q: "I'm not sure. I may ___ to the cinema.", o: ["going", "go", "goes"], a: 1 },
      { q: "___ I open the window, please?", o: ["May", "Might", "Did"], a: 0 },
      { q: "She ___ come today. She's very busy.", o: ["might not", "not might", "doesn't might"], a: 0 },
      { q: "Câu nào nghĩa là: Ngày mai có thể có tuyết?", o: ["It might snow tomorrow.", "It snowed tomorrow.", "It must snow tomorrow."], a: 0 },
      { q: "We ___ (might / visit) the castle tomorrow.", a: ["might visit"] }
    ] },

  { id: "should-must", t: "Should, must và have to", en: "Should / must / have to",
    use: ["should / shouldn't: lời khuyên nên hoặc không nên làm.", "must / have to: việc bắt buộc phải làm.", "mustn't: cấm, không được làm.", "don't have to: không cần phải làm."],
    form: [["Lời khuyên", "should / shouldn't + V"], ["Bắt buộc", "must + V · have to / has to + V"], ["Cấm", "mustn't + V"], ["Không cần", "don't / doesn't have to + V"]],
    ex: [["You've got a temperature. You should stay in bed.", "Con bị sốt rồi. Con nên nằm nghỉ."], ["Students must be quiet in the library.", "Học sinh phải giữ trật tự trong thư viện."], ["She has to wear a uniform at school.", "Bạn ấy phải mặc đồng phục ở trường."], ["You mustn't swim here. It's dangerous.", "Không được bơi ở đây. Nguy hiểm lắm."], ["We don't have to go to school on Sunday.", "Chủ nhật chúng ta không phải đi học."]],
    mistake: "mustn't (cấm) khác hẳn don't have to (không cần): You don't have to bring food = không cần mang đồ ăn, mang cũng được.",
    exam: "Nghe Part 2 (lời dặn: You must bring …), Đọc & Viết Part 4.",
    qs: [
      { q: "You've got toothache. You ___ see a dentist.", o: ["should", "shouldn't", "mustn't"], a: 0 },
      { q: "You ___ touch the fire. It's very hot!", o: ["mustn't", "don't have to", "should"], a: 0 },
      { q: "He ___ get up early tomorrow. It's Saturday.", o: ["doesn't have to", "mustn't", "has to"], a: 0 },
      { q: "My sister ___ to wear glasses.", o: ["have", "has", "must"], a: 1 },
      { q: "You ___ eat so many sweets. They're bad for your teeth.", o: ["should", "shouldn't", "have to"], a: 1 },
      { q: "Students ___ wear a uniform. It's a school rule.", o: ["must", "mustn't", "might"], a: 0 }
    ] },

  { id: "compare", t: "So sánh hơn, so sánh nhất", en: "Comparatives & superlatives",
    use: ["So sánh hơn (2 người hoặc vật): A is bigger than B.", "So sánh nhất (từ 3 trở lên): the biggest, the most beautiful.", "as … as: bằng nhau · not as … as: không bằng."],
    form: [["Tính từ ngắn", "tall → taller → the tallest"], ["Tận cùng -y", "happy → happier → the happiest"], ["Gấp đôi phụ âm", "big → bigger → the biggest"], ["Tính từ dài", "beautiful → more beautiful → the most beautiful"], ["Bất quy tắc", "good → better → the best · bad → worse → the worst · far → further → the furthest"]],
    ex: [["An elephant is heavier than a horse.", "Con voi nặng hơn con ngựa."], ["This is the most exciting book in the library.", "Đây là cuốn sách hấp dẫn nhất trong thư viện."], ["My brother is as tall as my dad.", "Anh trai mình cao bằng bố mình."], ["Today isn't as hot as yesterday.", "Hôm nay không nóng bằng hôm qua."]],
    mistake: "Không dùng cả more và -er: more bigger ✗ → bigger ✓. Sau so sánh hơn là than, không phải then.",
    exam: "Đọc & Viết Part 3 và Part 4; Nói Part 1.",
    qs: [
      { q: "A giraffe is ___ than a zebra.", o: ["tall", "taller", "tallest"], a: 1 },
      { q: "This is the ___ day of the year!", o: ["happier", "happiest", "most happy"], a: 1 },
      { q: "My test was ___ than yours.", o: ["worse", "badder", "worst"], a: 0 },
      { q: "Cats are not ___ big as dogs.", o: ["more", "as", "than"], a: 1 },
      { q: "Which is the ___ interesting subject?", o: ["more", "most", "much"], a: 1 },
      { q: "Mount Everest is the ___ (high) mountain in the world.", a: ["highest"] },
      { q: "My bag is ___ (heavy) than your bag.", a: ["heavier"] }
    ] },

  { id: "relative", t: "Who, which, where", en: "Relative clauses",
    use: ["who: nói thêm về người.", "which: nói thêm về đồ vật hoặc con vật.", "where: nói thêm về nơi chốn."],
    form: [["Người", "a person / the girl + who + …"], ["Vật, con vật", "a thing / an animal + which + …"], ["Nơi chốn", "a place / the park + where + …"]],
    ex: [["A pilot is a person who flies a plane.", "Phi công là người lái máy bay."], ["A dictionary is a book which tells you what words mean.", "Từ điển là cuốn sách cho em biết nghĩa của từ."], ["A library is a place where you can borrow books.", "Thư viện là nơi em có thể mượn sách."], ["That's the girl who won the race.", "Đó là cô bé đã thắng cuộc đua."]],
    mistake: "Không dùng which cho người: the man which … ✗ → the man who … ✓.",
    exam: "Đọc & Viết Part 1 (các câu định nghĩa), Nghe Part 1 (the girl who's …).",
    qs: [
      { q: "A nurse is a person ___ helps doctors.", o: ["who", "which", "where"], a: 0 },
      { q: "This is the park ___ I play football.", o: ["who", "which", "where"], a: 2 },
      { q: "A key is something ___ opens a door.", o: ["who", "which", "where"], a: 1 },
      { q: "The boy ___ is wearing glasses is my brother.", o: ["which", "who", "where"], a: 1 },
      { q: "A kangaroo is an animal ___ can jump very far.", o: ["who", "which", "where"], a: 1 },
      { q: "A hospital is a place ___ doctors help sick people.", o: ["where", "which", "who"], a: 0 }
    ] },

  { id: "question-tags", t: "Câu hỏi đuôi", en: "Question tags",
    use: ["Hỏi lại cho chắc, hoặc mong người nghe đồng ý: It's cold, isn't it?"],
    form: [["Câu khẳng định", "→ đuôi phủ định: You're tired, aren't you?"], ["Câu phủ định", "→ đuôi khẳng định: He can't swim, can he?"], ["Có trợ động từ", "lặp lại nó: is, are, was, can, will, have …"], ["Không có trợ động từ", "dùng do / does / did: You like pizza, don't you?"]],
    ex: [["It's a lovely day, isn't it?", "Hôm nay đẹp trời nhỉ?"], ["You can ride a bike, can't you?", "Bạn đi được xe đạp, đúng không?"], ["They live near the park, don't they?", "Họ sống gần công viên, phải không?"], ["Sam didn't come, did he?", "Sam đã không đến, đúng không?"]],
    mistake: "Phần đuôi dùng đại từ, không lặp lại tên: Anna is nice, isn't Anna? ✗ → isn't she? ✓.",
    exam: "Nghe (người nói dùng rất nhiều), Đọc & Viết Part 2.",
    qs: [
      { q: "It's hot today, ___?", o: ["is it", "isn't it", "doesn't it"], a: 1 },
      { q: "You like chocolate, ___?", o: ["don't you", "aren't you", "do you"], a: 0 },
      { q: "She can't swim, ___?", o: ["can she", "can't she", "does she"], a: 0 },
      { q: "They went to the zoo, ___?", o: ["don't they", "didn't they", "did they"], a: 1 },
      { q: "Tom is your cousin, ___?", o: ["isn't Tom", "isn't he", "is he"], a: 1 },
      { q: "We haven't got any milk, ___?", o: ["have we", "haven't we", "do we"], a: 0 }
    ] },

  { id: "if", t: "Câu điều kiện với if", en: "If sentences",
    use: ["Điều luôn đúng: If you heat ice, it melts.", "Điều có thể xảy ra trong tương lai: If it rains tomorrow, we'll stay at home."],
    form: [["Luôn đúng", "If + hiện tại đơn, hiện tại đơn"], ["Có thể xảy ra", "If + hiện tại đơn, will + V"], ["Đảo vị trí", "We'll stay at home if it rains. (không cần dấu phẩy)"]],
    ex: [["If you mix red and yellow, you get orange.", "Nếu trộn màu đỏ với màu vàng, em sẽ được màu cam."], ["If I finish my homework, I'll watch TV.", "Nếu làm xong bài tập, mình sẽ xem ti vi."], ["If you don't hurry, you'll miss the bus.", "Nếu không nhanh lên, bạn sẽ lỡ xe buýt."], ["Plants die if they don't get water.", "Cây sẽ chết nếu không được tưới nước."]],
    mistake: "Không dùng will sau if: If it will rain ✗ → If it rains ✓.",
    exam: "Đọc & Viết Part 4, Nghe Part 2 và Part 4.",
    qs: [
      { q: "If it ___ sunny tomorrow, we'll go to the beach.", o: ["is", "will be", "was"], a: 0 },
      { q: "If you heat water to 100°C, it ___.", o: ["boils", "will boiling", "boiled"], a: 0 },
      { q: "If I see Lucy, I ___ her the news.", o: ["tell", "'ll tell", "told"], a: 1 },
      { q: "If you ___ hard, you'll pass the test.", o: ["study", "will study", "studied"], a: 0 },
      { q: "Plants die if they ___ get water.", o: ["don't", "won't", "doesn't"], a: 0 },
      { q: "If we ___ (be) late, the teacher will be angry.", a: ["are"] }
    ] },

  { id: "linking", t: "Từ nối", en: "Linking words",
    use: ["Từ nối giúp câu văn liền mạch, đặc biệt khi viết truyện ở Part 7."],
    form: [["and", "thêm ý: I like apples and bananas."], ["but", "ý trái ngược: It was sunny but cold."], ["so", "kết quả (vì thế): I was tired, so I went to bed."], ["because", "lý do (vì): I went to bed because I was tired."], ["then / after that", "rồi, sau đó"], ["when / while", "khi / trong khi"]],
    ex: [["It was raining, so we stayed at home.", "Trời mưa nên chúng tôi ở nhà."], ["We stayed at home because it was raining.", "Chúng tôi ở nhà vì trời mưa."], ["I wanted to go out, but it was too cold.", "Mình muốn ra ngoài nhưng trời lạnh quá."], ["First we had lunch, then we went to the park.", "Đầu tiên chúng tôi ăn trưa, rồi đi công viên."]],
    mistake: "so đứng trước kết quả, because đứng trước lý do — đừng đảo ngược: I was hungry because I ate ✗.",
    exam: "Đọc & Viết Part 4, 6 và Part 7 (bài viết hay hơn khi có từ nối).",
    qs: [
      { q: "I was hungry, ___ I made a sandwich.", o: ["so", "because", "but"], a: 0 },
      { q: "She stayed in bed ___ she was ill.", o: ["so", "because", "then"], a: 1 },
      { q: "I like swimming, ___ I don't like diving.", o: ["and", "so", "but"], a: 2 },
      { q: "We had dinner. ___ we watched a film.", o: ["Then", "Because", "But"], a: 0 },
      { q: "___ I was doing my homework, my brother was playing games.", o: ["While", "So", "But"], a: 0 },
      { q: "Lucy can sing ___ dance.", o: ["and", "so", "because"], a: 0 }
    ] },

  { id: "time-prepositions", t: "Giới từ chỉ thời gian", en: "In, on, at",
    use: ["Dùng at, on, in để nói khi nào việc gì xảy ra."],
    form: [["at", "giờ và dịp: at 7 o'clock, at night, at the weekend, at lunchtime"], ["on", "thứ và ngày: on Monday, on 15th July, on my birthday, on Saturday morning"], ["in", "tháng, mùa, năm, buổi: in May, in summer, in 2025, in the morning"]],
    ex: [["School starts at half past seven.", "Trường bắt đầu học lúc 7 giờ 30."], ["We have art on Tuesdays.", "Thứ Ba nào chúng mình cũng có giờ mỹ thuật."], ["My birthday is in October.", "Sinh nhật mình vào tháng Mười."], ["I do my homework in the evening.", "Mình làm bài tập vào buổi tối."]],
    mistake: "in the morning nhưng on Monday morning; in the evening nhưng at night.",
    exam: "Nghe Part 2 (ngày, giờ), Đọc & Viết Part 6.",
    qs: [
      { q: "The film starts ___ 8 o'clock.", o: ["at", "on", "in"], a: 0 },
      { q: "We go swimming ___ Saturdays.", o: ["in", "at", "on"], a: 2 },
      { q: "Leaves fall from the trees ___ autumn.", o: ["on", "in", "at"], a: 1 },
      { q: "I was born ___ 2016.", o: ["in", "on", "at"], a: 0 },
      { q: "What do you do ___ the weekend?", o: ["at", "in", "to"], a: 0 },
      { q: "Her party is ___ 3rd June.", o: ["in", "at", "on"], a: 2 },
      { q: "I brush my teeth ___ the morning.", o: ["on", "in", "at"], a: 1 }
    ] },

  { id: "verb-patterns", t: "Động từ + V-ing hay to + V", en: "Verb patterns",
    use: ["Sau một số động từ phải dùng V-ing, sau một số khác phải dùng to + V.", "Sau giới từ (good at, interested in, before, after) luôn dùng V-ing."],
    form: [["+ V-ing", "enjoy, love, like, hate, finish, stop · go swimming / go fishing"], ["+ to V", "want, would like, need, decide, learn, hope, forget, try"], ["Giới từ + V-ing", "good at drawing · interested in reading · before eating"]],
    ex: [["I enjoy reading comics.", "Mình thích đọc truyện tranh."], ["She wants to be a vet.", "Bạn ấy muốn làm bác sĩ thú y."], ["Would you like to come to my party?", "Bạn có muốn đến bữa tiệc của mình không?"], ["He's good at drawing animals.", "Bạn ấy vẽ con vật rất giỏi."], ["Don't forget to bring your towel.", "Đừng quên mang khăn tắm nhé."]],
    mistake: "would like + to V: I'd like go ✗ → I'd like to go ✓. like dùng được cả V-ing và to V, nhưng enjoy chỉ đi với V-ing.",
    exam: "Đọc & Viết Part 2, 4, 5; Nói Part 4 (What do you enjoy doing?).",
    qs: [
      { q: "I enjoy ___ in the sea.", o: ["swim", "swimming", "to swim"], a: 1 },
      { q: "She wants ___ a pilot.", o: ["be", "being", "to be"], a: 2 },
      { q: "Would you like ___ some cake?", o: ["to have", "having", "have"], a: 0 },
      { q: "My brother is good at ___ football.", o: ["play", "playing", "to play"], a: 1 },
      { q: "We decided ___ by train.", o: ["travelling", "to travel", "travel"], a: 1 },
      { q: "Have you finished ___ your book?", o: ["reading", "to read", "read"], a: 0 },
      { q: "Don't forget ___ (close) the door.", a: ["to close"] }
    ] }
];
