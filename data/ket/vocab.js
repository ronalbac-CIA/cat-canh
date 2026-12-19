// Từ vựng trình độ KET (A2 Key) theo chủ đề — Cất Cánh tự biên soạn. Mỗi dòng: từ | nghĩa | hình | câu ví dụ.
(() => {
const K = window.KET = window.KET || { vocab: [], tests: [] };
const add = (id, en, vi, pic, list) => K.vocab.push({ id, en, vi, pic, words: list.trim().split('\n').map(l => { const [en, vi, pic, ex] = l.split('|').map(x => x.trim()); return { en, vi, pic, ex }; }) });
add('people', 'People and family', 'Con người và gia đình', '👨‍👩‍👧', `
guest | khách mời | 🙋 | We had a guest for dinner, so Mum cooked something special.
neighbour | hàng xóm | 🏘️ | Our neighbour lives next door and has two cats.
teenager | thanh thiếu niên | 🧑 | My brother is thirteen, so now he is a teenager.
grandparent | ông hoặc bà | 👵 | A grandparent is your mother's or father's mum or dad.
twin | anh/chị/em sinh đôi | 👯 | Leo and his twin were born on the same day.
age | tuổi | 🎂 | What age did you start school?
surname | họ | 📛 | My first name is Anna and my surname is Brown.
single | độc thân | 🧍 | My uncle isn't married. He's single.
married | đã kết hôn | 💍 | My parents got married in a small church.
born | được sinh ra | 👶 | I was born in Hue in 2013.
friendly | thân thiện | 😊 | The new girl is friendly and says hello to everyone.
shy | nhút nhát | 🫣 | He is too shy to speak in front of the class.
kind | tốt bụng | 🤗 | It was kind of you to help me with my bags.
clever | thông minh | 🧠 | She is so clever that she always gets the best marks.
quiet | trầm lặng, yên tĩnh | 🤫 | Please be quiet. The baby is sleeping.`);
add('school', 'School', 'Trường học', '🏫', `
subject | môn học | 📚 | My favourite subject is history.
timetable | thời khóa biểu | 🗓️ | Look at the timetable to see when your next lesson starts.
exam | kỳ thi | 📝 | I have to study tonight because I have an exam tomorrow.
mark | điểm số | 💯 | I got a good mark in my maths test.
project | dự án, bài tập lớn | 📊 | We made a poster for our science project.
dictionary | từ điển | 📖 | If you don't know a word, look it up in a dictionary.
board | bảng | 🧑‍🏫 | The teacher wrote the answer on the board.
desk | bàn học | 🪑 | Put your books on your desk and sit down.
break | giờ nghỉ | ⏰ | We play football in the playground at break.
term | học kỳ | 🍂 | The first term starts in September and ends in December.
uniform | đồng phục | 👔 | Students at my school wear a blue uniform.
geography | môn địa lý | 🌍 | In geography we learned about rivers and mountains.
pass | thi đỗ | ✅ | She studied hard and hopes to pass the test.
fail | thi trượt | ❌ | If you don't study, you will fail the exam.
mistake | lỗi sai | ✏️ | There is a spelling mistake in this word.`);
add('food', 'Food and drink', 'Đồ ăn thức uống', '🍽️', `
menu | thực đơn | 📋 | The waiter gave us the menu and we chose fish.
meal | bữa ăn | 🍱 | Breakfast is the first meal of the day.
dish | món ăn | 🍲 | Pho is the most famous dish in Vietnam.
snack | đồ ăn vặt | 🍿 | I had a small snack because dinner was late.
dessert | món tráng miệng | 🍮 | We had ice cream for dessert after the main course.
vegetarian | người ăn chay | 🥗 | Tom is a vegetarian, so he doesn't eat meat.
hungry | đói | 😋 | I didn't have lunch, so I'm really hungry.
thirsty | khát | 🥤 | Can I have some water? I'm thirsty.
delicious | rất ngon | 😍 | This cake is delicious. Can I have another piece?
fresh | tươi | 🥬 | The bread is fresh. It came out of the oven this morning.
spicy | cay | 🌶️ | This curry is too spicy for me. My mouth is burning!
slice | lát | 🍕 | Would you like a slice of pizza?
bill | hóa đơn | 🧾 | After the meal, Dad asked for the bill and paid.
recipe | công thức nấu ăn | 👩‍🍳 | Follow the recipe and you will make a perfect cake.
boil | luộc, đun sôi | ♨️ | First, boil the eggs for ten minutes.`);
add('home', 'House and home', 'Nhà cửa', '🏠', `
flat | căn hộ | 🏢 | We live in a flat on the fifth floor.
furniture | đồ nội thất | 🛋️ | They bought new furniture: a sofa, a table and some chairs.
fridge | tủ lạnh | 🧊 | Put the milk in the fridge to keep it cold.
cooker | bếp nấu | 🍳 | The pan is on the cooker, so be careful. It's hot.
shelf | cái kệ | 🗄️ | The dictionary is on the top shelf.
curtain | rèm cửa | 🪟 | Close the curtain. The sun is in my eyes.
pillow | gối | 🛏️ | I can't sleep without a soft pillow under my head.
blanket | chăn | 🧣 | It was cold, so she put another blanket on the bed.
key | chìa khóa | 🔑 | I can't open the door because I've lost my key.
downstairs | ở tầng dưới | 🪜 | The bedrooms are upstairs and the kitchen is downstairs.
rent | thuê | 💶 | They don't own the house. They rent it.
tidy | gọn gàng | 🧹 | My room is never tidy. My clothes are everywhere.
towel | khăn tắm | 🧖 | Take a towel if you are going to have a shower.
lamp | đèn bàn | 💡 | I turn on the lamp next to my bed to read at night.
repair | sửa chữa | 🔧 | The washing machine is broken. Can you repair it?`);
add('shopping', 'Clothes and shopping', 'Quần áo và mua sắm', '🛍️', `
size | cỡ | 📏 | These shoes are too small. Do you have a bigger size?
try on | mặc thử | 👗 | Can I try on this jacket before I buy it?
jumper | áo len chui đầu | 🧶 | It's cold today, so wear a warm jumper.
belt | thắt lưng | 👖 | My trousers are too big. I need a belt.
pocket | túi quần, túi áo | 🧥 | He put the coins in his pocket.
trainers | giày thể thao | 👟 | Wear your trainers for the running race.
receipt | biên lai | 🧾 | Keep the receipt if you want to change the shirt later.
cash | tiền mặt | 💵 | I paid in cash because I didn't have a card.
price | giá tiền | 🏷️ | What's the price of this watch?
sale | đợt giảm giá | 🔖 | Everything is half price because the shop has a sale.
cheap | rẻ | 🪙 | It was very cheap. It only cost two pounds.
expensive | đắt | 💎 | That phone is too expensive. I can't buy it.
customer | khách hàng | 🧍‍♀️ | The shop assistant is helping a customer.
spend | tiêu tiền | 💸 | I spend most of my money on books.
fashionable | hợp thời trang | 🕶️ | She always wears fashionable clothes from the latest magazines.`);
add('travel', 'Travel and transport', 'Du lịch và giao thông', '✈️', `
platform | sân ga | 🚉 | The train to London leaves from platform 4.
passenger | hành khách | 💺 | Every passenger on the plane must wear a seat belt.
passport | hộ chiếu | 🛂 | You must show your passport when you enter the country.
suitcase | va li | 🧳 | I packed my clothes in a suitcase.
return ticket | vé khứ hồi | 🎫 | I'd like a return ticket, please. I'm coming back on Sunday.
delay | sự chậm trễ | ⏳ | There was a two-hour delay because of the snow.
flight | chuyến bay | 🛫 | Our flight to Da Nang takes about an hour.
journey | chuyến đi, hành trình | 🛣️ | The journey to school takes twenty minutes by bus.
map | bản đồ | 🗺️ | We got lost, so we looked at the map.
traffic | giao thông, xe cộ | 🚦 | There is a lot of traffic in the city at 8 a.m.
tourist | khách du lịch | 📸 | A tourist asked me the way to the museum.
abroad | ở nước ngoài | 🌏 | My sister is studying abroad, in Australia.
miss | lỡ (tàu, xe) | 🏃 | Hurry up or we will miss the bus!
arrive | đến nơi | 🛬 | What time does the plane arrive in Hanoi?
get off | xuống xe | 🚌 | You should get off the bus at the next stop.`);
add('town', 'Places in town', 'Nơi chốn trong thị trấn', '🏙️', `
bridge | cây cầu | 🌉 | Walk over the bridge to cross the river.
corner | góc đường | ↩️ | The cafe is on the corner of King Street and Park Road.
crossroads | ngã tư | ➕ | Turn left at the crossroads, where the two roads meet.
roundabout | vòng xoay | 🔄 | Drive round the roundabout and take the second road.
chemist | hiệu thuốc | 💊 | You can buy medicine at the chemist.
library | thư viện | 📚 | I borrowed two books from the library.
post office | bưu điện | 🏤 | I went to the post office to send a parcel.
police station | đồn cảnh sát | 🚓 | He found a wallet and took it to the police station.
museum | bảo tàng | 🏛️ | We saw some very old paintings at the museum.
car park | bãi đỗ xe | 🅿️ | Dad left the car in the car park behind the shops.
castle | lâu đài | 🏰 | A king lived in this old castle 500 years ago.
square | quảng trường | ⛲ | There is a market in the main square every Friday.
straight on | đi thẳng | ⬆️ | Don't turn. Go straight on for 200 metres.
opposite | đối diện | ↔️ | The bank is opposite the school, on the other side of the road.
crowded | đông đúc | 👥 | The market is always crowded on Saturdays.`);
add('sport', 'Sports and hobbies', 'Thể thao và sở thích', '⚽', `
team | đội | 👕 | There are eleven players in a football team.
match | trận đấu | 🏟️ | Our team won the match 3–1.
goal | bàn thắng | 🥅 | She scored a goal in the last minute.
prize | giải thưởng | 🏆 | The winner got a prize of £50.
race | cuộc đua | 🏁 | Ten people ran in the race and I came third.
coach | huấn luyện viên | 🧢 | Our coach teaches us how to play better.
member | thành viên | 🪪 | You must be a member of the club to use the pool.
practise | luyện tập | 🎹 | I practise the piano for an hour every day.
join | tham gia | 🙌 | Would you like to join our chess club?
camping | cắm trại | 🏕️ | We went camping and slept in a tent.
climbing | leo núi | 🧗 | You need strong arms and a rope for climbing.
sailing | chèo thuyền buồm | ⛵ | There was no wind, so we couldn't go sailing.
skateboard | ván trượt | 🛹 | He fell off his skateboard in the park.
collect | sưu tầm | 🪙 | I collect old coins. I have more than a hundred.
guitar | đàn ghi-ta | 🎸 | My guitar has six strings.`);
add('health', 'Health and body', 'Sức khỏe và cơ thể', '🩺', `
headache | đau đầu | 🤕 | I have a headache from looking at the screen all day.
toothache | đau răng | 🦷 | She went to the dentist because she had toothache.
temperature | nhiệt độ, sốt | 🌡️ | He feels very hot. I think he has a temperature.
cough | ho | 😷 | I have a bad cough and my throat hurts.
medicine | thuốc | 💊 | Take this medicine three times a day.
appointment | cuộc hẹn | 📅 | I have an appointment with the doctor at 10.30.
accident | tai nạn | 🚑 | There was an accident, but no one was hurt.
broken | bị gãy, bị hỏng | 🦴 | He can't write because he has a broken arm.
hurt | đau, làm đau | 🩹 | My feet hurt after the long walk.
stomach | bụng, dạ dày | 🤢 | I ate too much and now my stomach hurts.
shoulder | vai | 🎒 | She carries her bag on her shoulder.
knee | đầu gối | 🦵 | I fell and cut my knee, so I can't bend my leg.
fit | khỏe khoắn | 💪 | I go running every day to keep fit.
rest | nghỉ ngơi | 🛌 | You're tired. Lie down and rest.
feel better | thấy khỏe hơn | 🙂 | Drink this hot tea and you'll soon feel better.`);
add('nature', 'Weather and nature', 'Thời tiết và thiên nhiên', '🌦️', `
storm | cơn bão | ⛈️ | The storm broke some trees last night.
foggy | có sương mù | 🌫️ | It was so foggy that we couldn't see the road.
cloud | đám mây | ☁️ | There isn't a cloud in the sky. It's going to be sunny.
thunder | sấm | 🌩️ | The dog is afraid of the loud noise of thunder.
ice | băng, nước đá | 🧊 | Be careful! There is ice on the road and you may fall.
wet | ướt | 💧 | I forgot my umbrella and got wet.
island | hòn đảo | 🏝️ | You can only get to the island by boat.
forest | khu rừng | 🌲 | There are thousands of trees in the forest.
hill | đồi | ⛰️ | We walked up the hill to see the view.
lake | hồ | 🏞️ | In winter people skate on the frozen lake.
desert | sa mạc | 🏜️ | It almost never rains in the desert.
field | cánh đồng | 🌾 | The farmer has ten cows in his field.
grass | cỏ | 🌱 | Let's sit on the grass and have our picnic.
wild | hoang dã | 🦁 | Lions are wild animals. You can't keep them as pets.
sunset | hoàng hôn | 🌇 | We sat on the beach in the evening and watched the sunset.`);
add('media', 'Technology and free time', 'Công nghệ và giải trí', '📱', `
screen | màn hình | 🖥️ | My phone fell and the screen broke.
keyboard | bàn phím | ⌨️ | You use a keyboard to type words on a computer.
password | mật khẩu | 🔐 | Never tell other people your password.
download | tải xuống | ⬇️ | You can download this game for free.
website | trang web | 🌐 | Visit our website to buy tickets online.
message | tin nhắn | 💬 | I sent you a message, but you didn't answer.
charge | sạc pin | 🔋 | My phone is dead. I need to charge it.
turn off | tắt đi | 📴 | Please turn off your phones before the film starts.
programme | chương trình | 📺 | There's a good programme about animals on TV tonight.
cartoon | phim hoạt hình | 🎬 | My little brother watches a cartoon before bed.
concert | buổi hòa nhạc | 🎤 | The band is giving a concert in the park.
stage | sân khấu | 🎭 | The actors came onto the stage and everyone clapped.
magazine | tạp chí | 📰 | I read about it in a fashion magazine.
drum | cái trống | 🥁 | He hits the drum with two sticks.
exhibition | triển lãm | 🖼️ | There is an exhibition of modern paintings at the gallery.`);
add('feelings', 'Feelings and opinions', 'Cảm xúc và ý kiến', '💭', `
bored | thấy chán | 🥱 | I had nothing to do, so I was bored.
boring | nhàm chán | 😑 | The film was so boring that I fell asleep.
excited | hào hứng | 🤩 | I'm so excited because we're flying to Japan tomorrow!
worried | lo lắng | 😟 | Mum gets worried when I come home late.
angry | tức giận | 😠 | Dad was angry because I broke his camera.
surprised | ngạc nhiên | 😲 | I was surprised to see snow in April.
afraid | sợ | 😨 | She is afraid of spiders.
sure | chắc chắn | 👍 | Are you sure the shop is open? Please check.
important | quan trọng | ❗ | It is important to drink enough water every day.
useful | hữu ích | 🧰 | This map is useful when you visit the city.
amazing | tuyệt vời, kinh ngạc | 🌟 | The view from the top was amazing!
strange | kỳ lạ | 👽 | I heard a strange noise outside. What was it?
favourite | yêu thích nhất | ❤️ | Blue is my favourite colour.
agree | đồng ý | 🤝 | I agree with you. It's a great idea.
prefer | thích hơn | ⚖️ | I prefer tea to coffee.`);
})();
