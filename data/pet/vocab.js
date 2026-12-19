// Từ vựng trình độ PET (B1 Preliminary) theo chủ đề — Cất Cánh tự biên soạn. Mỗi dòng: từ | nghĩa | hình | câu ví dụ.
(() => {
const P = window.PET = window.PET || { vocab: [], tests: [] };
const add = (id, en, vi, pic, list) => P.vocab.push({ id, en, vi, pic, words: list.trim().split('\n').map(l => { const [en, vi, pic, ex] = l.split('|').map(x => x.trim()); return { en, vi, pic, ex }; }) });
add('character', 'Personality', 'Tính cách', '🧑‍🤝‍🧑', `
confident | tự tin | 😎 | She felt confident about the speech because she had practised a lot.
generous | hào phóng | 🎁 | It was generous of him to pay for everyone's dinner.
reliable | đáng tin cậy | 🤝 | Ask Sam. He's reliable and always does what he promises.
patient | kiên nhẫn | 🧘 | You have to be patient when you teach small children.
selfish | ích kỷ | 🙅 | Don't be so selfish. Share the sweets with your sister.
cheerful | vui vẻ | 😄 | He's always cheerful, even on rainy Monday mornings.
sensible | biết suy nghĩ, hợp lý | 🧠 | It was sensible to take a coat because the weather changed.
rude | bất lịch sự | 😤 | It's rude to talk with your mouth full.
honest | trung thực | 💬 | To be honest, I didn't enjoy the film at all.
ambitious | có tham vọng | 🚀 | My sister is ambitious. She wants to run her own company.
talented | có tài | 🌟 | He's a talented musician who can play five instruments.
anxious | lo âu | 😰 | I always feel anxious before I go to the dentist.
lazy | lười biếng | 🦥 | I was too lazy to cook, so I ordered a pizza.
relationship | mối quan hệ | 💞 | She has a close relationship with her grandmother.
get on with | hòa thuận với | 👭 | Do you get on with your brother, or do you argue a lot?`);
add('education', 'Education', 'Giáo dục', '🎓', `
degree | bằng đại học | 📜 | She has a degree in chemistry from Oxford University.
research | nghiên cứu | 🔬 | Scientists are doing research into new medicines.
revise | ôn bài | 📖 | I need to revise for tomorrow's history exam.
qualification | bằng cấp | 🏅 | You need a teaching qualification to work at this school.
knowledge | kiến thức | 💡 | His knowledge of Roman history is amazing.
improve | cải thiện | 📈 | Reading in English will improve your vocabulary.
concentrate | tập trung | 🎯 | I can't concentrate when the TV is on.
attend | tham dự, theo học | 🏫 | More than 900 students attend this school.
deadline | hạn chót | ⏰ | The deadline for the essay is Friday at noon.
result | kết quả | 📊 | We'll get our exam result by email next week.
skill | kỹ năng | 🛠️ | Cooking is a useful skill that everyone should learn.
take notes | ghi chép | 📝 | Listen to the talk and take notes in your notebook.
hand in | nộp bài | 📥 | Please hand in your homework at the end of the lesson.
lecture | bài giảng | 🧑‍🏫 | The professor gave a lecture to two hundred students.
brilliant | xuất sắc, tuyệt vời | ✨ | What a brilliant idea! Nobody else thought of it.`);
add('work', 'Work', 'Công việc', '💼', `
employer | chủ, người thuê lao động | 🏢 | The hospital is the biggest employer in our town.
colleague | đồng nghiệp | 👥 | Mum is having lunch with a colleague from her office.
salary | tiền lương | 💰 | He has a good salary, so he can save money every month.
apply for | nộp đơn xin | 📨 | I'm going to apply for a summer job at the zoo.
interview | phỏng vấn | 🎙️ | Wear smart clothes to your job interview.
experience | kinh nghiệm | 🧭 | She has ten years' experience as a nurse.
volunteer | tình nguyện viên | 🙋 | I work as a volunteer at an animal centre, so I don't get paid.
part-time | bán thời gian | 🕐 | He has a part-time job on Saturday mornings.
retire | nghỉ hưu | 🌴 | Grandad is going to retire next year, when he's 65.
responsible | có trách nhiệm | ✅ | The manager is responsible for ordering the food.
career | sự nghiệp | 📶 | She had a long career as a newspaper journalist.
staff | nhân viên | 🧑‍💼 | All the staff at the hotel were very helpful.
earn | kiếm tiền | 💵 | How much do you earn in an hour?
career break | thời gian tạm nghỉ làm | ⏸️ | He took a career break to look after his baby.
successful | thành công | 🏆 | Her business is so successful that she has opened three more shops.`);
add('travel', 'Travel', 'Du lịch', '🧳', `
accommodation | chỗ ở | 🏨 | The price of the holiday includes flights and accommodation.
luggage | hành lý | 🧳 | You can leave your luggage at the hotel reception.
destination | điểm đến | 📍 | Paris is a popular destination for tourists.
reservation | đặt chỗ trước | 📅 | I'd like to make a reservation for two nights, please.
guidebook | sách hướng dẫn du lịch | 📘 | The guidebook says this is the best beach on the island.
sightseeing | tham quan | 📷 | We went sightseeing and saw all the famous buildings.
customs | hải quan | 🛃 | The officer at customs asked me to open my suitcase.
board | lên (tàu, máy bay) | 🛫 | Passengers can now board the plane at gate 12.
cancel | hủy | 🚫 | They had to cancel the flight because of the storm.
delayed | bị hoãn, trễ | ⌛ | Our train was delayed for two hours.
abroad | ở nước ngoài | 🌐 | Have you ever lived abroad?
ferry | phà | ⛴️ | We took the ferry across to the island.
exchange | đổi (tiền) | 💱 | You can exchange your dollars for euros at the bank.
set off | khởi hành | 🚗 | We'll set off at six in the morning to miss the traffic.
crew | phi hành đoàn, thủy thủ đoàn | 👩‍✈️ | The crew showed us how to put on a life jacket.`);
add('environment', 'Environment', 'Môi trường', '🌱', `
pollution | sự ô nhiễm | 🏭 | Air pollution in the city makes it hard to breathe.
recycle | tái chế | ♻️ | We recycle paper, glass and plastic at home.
rubbish | rác | 🗑️ | Please put your rubbish in the bin.
climate | khí hậu | 🌡️ | The climate is getting warmer every year.
energy | năng lượng | ⚡ | Turn off the lights to save energy.
protect | bảo vệ | 🛡️ | We must protect the forest and the animals that live in it.
endangered | có nguy cơ tuyệt chủng | 🐼 | Tigers are an endangered species. There are very few left.
waste | lãng phí | 🚰 | Don't waste water. Turn off the tap when you brush your teeth.
public transport | giao thông công cộng | 🚌 | If more people used public transport, there would be fewer cars.
flood | lũ lụt | 🌊 | After a week of heavy rain, there was a flood in the village.
plant | trồng | 🌳 | Every student is going to plant a tree in the park.
countryside | vùng nông thôn | 🌄 | I prefer the quiet countryside to the busy city.
solar | dùng năng lượng mặt trời | ☀️ | The solar panels on our roof make electricity from the sun.
drought | hạn hán | 🏜️ | There was no rain for months, and the drought killed the plants.
wildlife | động vật hoang dã | 🦌 | The park is full of wildlife, such as deer and foxes.`);
add('health', 'Health and lifestyle', 'Sức khỏe và lối sống', '🥗', `
injury | chấn thương | 🤕 | He couldn't play in the final because of a knee injury.
illness | bệnh tật | 🤒 | She missed two weeks of school because of illness.
treatment | sự điều trị | 🏥 | The best treatment for a cold is rest and hot drinks.
recover | hồi phục | 💪 | It took him three months to recover from the operation.
balanced | cân bằng | ⚖️ | A balanced diet includes lots of fruit and vegetables.
habit | thói quen | 🔁 | Eating late at night is a bad habit.
exhausted | kiệt sức | 😩 | After running the marathon, I was completely exhausted.
stress | căng thẳng | 😣 | Yoga helps me when I'm under a lot of stress.
give up | từ bỏ | 🚭 | My uncle wants to give up smoking.
work out | tập thể dục | 🏋️ | I work out at the gym three times a week.
ingredient | nguyên liệu | 🧂 | Salt is an important ingredient in bread.
sore | đau rát | 😖 | I've got a sore throat and I can't sing.
prescription | đơn thuốc | 📄 | The doctor gave me a prescription to take to the chemist.
avoid | tránh | ⛔ | You should avoid sugary drinks if you want healthy teeth.
relaxed | thư giãn | 😌 | I feel really relaxed after a hot bath.`);
add('media', 'Media and entertainment', 'Truyền thông và giải trí', '🎬', `
audience | khán giả | 👏 | The audience clapped when the singer came on stage.
review | bài đánh giá | ⭐ | I read a review that said the film was too long.
performance | buổi biểu diễn | 🎭 | The evening performance of the play starts at eight.
character | nhân vật | 🦸 | My favourite character in the book is a young detective.
plot | cốt truyện | 📖 | The plot was so complicated that I didn't understand the story.
scene | cảnh | 🎞️ | In the last scene, the hero finally goes home.
advertisement | quảng cáo | 📢 | I saw an advertisement for cheap flights in the newspaper.
celebrity | người nổi tiếng | 🤳 | A celebrity was taking photos with fans outside the hotel.
headline | tiêu đề báo | 📰 | The headline on the front page was about the election.
journalist | nhà báo | 🖊️ | A journalist from the local paper asked us some questions.
director | đạo diễn | 🎥 | The director told the actors where to stand.
series | loạt phim, loạt bài | 📺 | I watched the whole series in one weekend, all ten episodes.
recording | bản ghi âm | 🎧 | This is a recording of a concert from 1975.
broadcast | phát sóng | 📡 | The match will be broadcast live on TV tonight.
soundtrack | nhạc phim | 🎼 | I liked the music in the film so much that I bought the soundtrack.`);
add('technology', 'Technology', 'Công nghệ', '💻', `
device | thiết bị | 📱 | You can read this book on any device, such as a phone or a tablet.
invent | phát minh | 💡 | Engineers often invent new machines to solve old problems.
invention | phát minh (danh từ) | ⚙️ | The wheel was a very important invention.
update | cập nhật | 🔄 | You need to update the app to the newest version.
upload | tải lên | ⬆️ | I'm going to upload my holiday photos to the website.
connection | kết nối | 📶 | I can't watch the video because the internet connection is too slow.
delete | xóa | ❌ | Did you delete the email by mistake?
equipment | thiết bị, dụng cụ | 🎛️ | The school has bought new equipment for the science lab.
software | phần mềm | 💿 | This software helps you edit videos.
battery | pin | 🔋 | The battery is almost empty, so I need to charge it.
switch on | bật lên | 🔛 | Press this button to switch on the computer.
out of date | lỗi thời | 📟 | This map is out of date. The new road isn't on it.
print | in | 🖨️ | Could you print two copies of this letter, please?
account | tài khoản | 👤 | To buy things online, you first need to create an account.
search | tìm kiếm | 🔍 | I did an online search to find a good restaurant.`);
add('places', 'City and buildings', 'Thành phố và công trình', '🏙️', `
neighbourhood | khu phố | 🏘️ | There are lots of nice cafes in our neighbourhood.
suburb | vùng ngoại ô | 🚆 | They live in a quiet suburb and take the train to the city centre.
architecture | kiến trúc | 🏛️ | Barcelona is famous for its unusual architecture.
facilities | cơ sở tiện nghi | 🏊 | The sports centre has excellent facilities, including two pools.
located | nằm ở, tọa lạc | 📍 | The hotel is located next to the station.
historic | có tính lịch sử | 🏰 | The guide showed us the historic buildings in the old town.
lively | sôi động | 🎉 | It's a lively street with music and people everywhere.
convenient | tiện lợi | 👍 | It's convenient to live near school because I can walk there.
pedestrian | người đi bộ | 🚶 | The car stopped to let a pedestrian cross the road.
entrance | lối vào | 🚪 | Meet me at the main entrance of the museum.
fountain | đài phun nước | ⛲ | Children were playing in the water of the fountain.
view | quang cảnh | 🌆 | There is a wonderful view of the bay from our balcony.
ceiling | trần nhà | 🏠 | He's so tall that he can touch the ceiling.
apartment | căn hộ | 🏢 | Their apartment is on the tenth floor.
local | thuộc địa phương | 🥕 | We buy our vegetables from local farmers.`);
add('feelings', 'Feelings and opinions', 'Cảm xúc và ý kiến', '💭', `
disappointed | thất vọng | 😞 | I was disappointed when they cancelled the concert.
embarrassed | xấu hổ, ngượng | 😳 | I was so embarrassed when I forgot her name.
jealous | ghen tị | 😒 | He was jealous of his brother's new bike.
delighted | rất vui mừng | 🥳 | We were delighted to hear that you had won.
annoyed | bực mình | 😠 | Dad gets annoyed when we leave the lights on.
curious | tò mò | 🧐 | Cats are curious animals and look inside every box.
grateful | biết ơn | 🙏 | I'm very grateful for all your help.
lonely | cô đơn | 🥺 | She felt lonely when she first moved to the city and knew nobody.
opinion | ý kiến | 🗣️ | In my opinion, school should start later.
suggest | đề nghị | 💡 | I suggest going by train because it's faster.
persuade | thuyết phục | 🤝 | I tried to persuade my parents to buy a dog, and they finally said yes.
complain | phàn nàn | 📞 | The soup was cold, so we decided to complain to the waiter.
regret | hối tiếc | 😔 | I regret selling my old guitar. I miss it.
look forward to | mong đợi | 📆 | I look forward to seeing you next week.
fed up with | chán ngấy | 🙄 | I'm fed up with this rain. It hasn't stopped for days.`);
add('shopping', 'Shopping and money', 'Mua sắm và tiền bạc', '💳', `
afford | có đủ tiền cho | 💸 | I'd love that phone, but I can't afford it.
discount | giảm giá | 🏷️ | Students get a 10% discount with their card.
refund | hoàn tiền | ↩️ | The jacket was too small, so I took it back and got a refund.
borrow | mượn | 🙏 | Can I borrow your pen? I'll give it back in a minute.
lend | cho mượn | 🤲 | Could you lend me ten pounds until tomorrow?
owe | nợ | 📒 | I paid for your ticket, so you owe me five pounds.
save up | để dành tiền | 🐷 | I'm going to save up for a new bike.
second-hand | đã qua sử dụng | 👕 | She buys second-hand clothes because they're cheaper than new ones.
bargain | món hời | 🤑 | These shoes were only £5. What a bargain!
brand | nhãn hiệu | 👟 | What brand of trainers do you usually buy?
quality | chất lượng | 🥇 | The bag isn't cheap, but the quality is very good.
queue | xếp hàng | 🧍 | There was a long queue outside the shop on the first day of the sale.
order | đặt hàng | 📦 | If you order the book online today, it will arrive tomorrow.
available | có sẵn | 🟢 | I'm sorry, that shirt isn't available in your size.
complaint | lời phàn nàn | 📝 | She wrote a letter of complaint to the manager.`);
add('phrasal', 'Phrasal verbs', 'Cụm động từ', '🧩', `
look after | chăm sóc | 👶 | Could you look after my cat while I'm away?
find out | tìm ra, biết được | 🔎 | I want to find out what time the museum opens.
put off | hoãn lại | 📅 | Let's put off the meeting until next Monday.
turn down | từ chối, vặn nhỏ | 🔉 | Can you turn down the music? It's too loud.
take up | bắt đầu (sở thích) | 🎾 | I'd like to take up tennis this summer.
run out of | hết, cạn | 🥛 | We've run out of milk, so I'm going to the shop.
grow up | lớn lên | 🌱 | Children grow up so fast! My baby cousin is already at school.
break down | hỏng máy | 🚙 | Our old car will break down if we drive it that far.
bring up | nuôi dạy | 👨‍👧 | It isn't easy to bring up four children alone.
fill in | điền vào | 🖊️ | Please fill in this form with your name and address.
come across | tình cờ thấy | 📸 | You sometimes come across old photos when you tidy a cupboard.
throw away | vứt đi | 🗑️ | Don't throw away those bottles. We can use them again.
pick up | đón, nhặt | 🚕 | Dad will pick up Grandma from the airport at six.
carry on | tiếp tục | ▶️ | Don't stop. Carry on until you reach the bridge.
get rid of | bỏ đi, tống khứ | 🧹 | We need to get rid of this old sofa. Nobody wants it.`);
})();
