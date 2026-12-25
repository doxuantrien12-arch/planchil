// Each line is a bilingual sentence split into reusable phrases.
const lessons = `Gia đình|My sister/is/a nurse/at a hospital|Chị tôi/là/một y tá/tại bệnh viện|is|Chủ ngữ số ít đi với is
Nhà cửa|There are/two bedrooms/in/our flat|Có/hai phòng ngủ/trong/căn hộ của chúng tôi|are|There are giới thiệu nhiều vật
Đồ ăn|I/usually/have rice/for lunch|Tôi/thường/ăn cơm/vào bữa trưa|usually|Trạng từ tần suất đứng trước động từ thường
Mua sắm|How much/does/this shirt/cost|Bao nhiêu/trợ động từ số ít/chiếc áo này/có giá|does|Hỏi giá với How much does + vật số ít + cost?|Chiếc áo này giá bao nhiêu?
Thời gian|The train/leaves/at seven/every morning|Tàu/khởi hành/lúc bảy giờ/mỗi sáng|at|Dùng at trước giờ cụ thể
Sở thích|My friends/enjoy/playing chess/after school|Bạn bè tôi/thích/chơi cờ vua/sau giờ học|playing|Sau enjoy dùng V-ing
Chỉ đường|Turn left/at the corner/near/the bank|Rẽ trái/ở góc đường/gần/ngân hàng|Turn|Dùng động từ nguyên mẫu để chỉ dẫn
Thời tiết|It/is raining/heavily/outside|Trời/đang mưa/to/ở ngoài|is raining|Hiện tại tiếp diễn diễn tả việc đang xảy ra
Sức khỏe|You/should drink/enough water/every day|Bạn/nên uống/đủ nước/mỗi ngày|should|Should + động từ nguyên mẫu đưa lời khuyên
Kỳ nghỉ|We/visited/a small village/last summer|Chúng tôi/đã đến thăm/một ngôi làng nhỏ/mùa hè năm ngoái|visited|Quá khứ đơn với mốc thời gian đã kết thúc
Du lịch|Our flight/was delayed/by two hours/yesterday|Chuyến bay của chúng tôi/đã bị hoãn/hai tiếng/hôm qua|was delayed|Bị động quá khứ với was + phân từ II
Kế hoạch|I/am going to/start a course/next month|Tôi/dự định/bắt đầu một khóa học/tháng sau|am going to|Be going to + động từ chỉ dự định
Thành phố|This town/is quieter/than/the capital|Thị trấn này/yên tĩnh hơn/so với/thủ đô|quieter|So sánh hơn với tính từ ngắn và than
Thể thao|Swimming/is one of/the best ways/to stay fit|Bơi lội/là một trong/những cách tốt nhất/để giữ dáng|best|One of the + so sánh nhất + danh từ số nhiều
Việc làm|She/has worked/at this company/since April|Cô ấy/đã làm việc/tại công ty này/từ tháng Tư|has worked|Hiện tại hoàn thành với since + mốc bắt đầu
Kinh nghiệm|I/have never/tried/rock climbing|Tôi/chưa từng/thử/leo núi đá|never|Never đứng giữa have và phân từ II
Sự kiện|We/were cooking/when/the lights went out|Chúng tôi/đang nấu ăn/khi/đèn tắt|were cooking|Quá khứ tiếp diễn làm nền cho sự kiện ngắn
Giao thông|If you leave now,/you/will catch/the last bus|Nếu bạn đi ngay,/bạn/sẽ bắt kịp/chuyến xe buýt cuối|will catch|Điều kiện loại một dùng if + hiện tại, will + V
Bạn bè|A friend/who listens/can make/a difference|Một người bạn/biết lắng nghe/có thể tạo ra/sự khác biệt|who|Who bổ nghĩa cho danh từ chỉ người
Công nghệ|I use/an app/that tracks/my progress|Tôi dùng/một ứng dụng/theo dõi/tiến độ của tôi|that|That mở đầu mệnh đề quan hệ xác định
Âm nhạc|Although I was tired,/I/stayed for/the concert|Dù tôi mệt,/tôi/đã ở lại xem/buổi hòa nhạc|Although|Although nối hai ý tương phản
Đọc sách|Children/read more/when they have/access to books|Trẻ em/đọc nhiều hơn/khi có/cơ hội tiếp cận sách|when|When mở đầu mệnh đề thời gian
Chi tiêu|We/buy less food/to avoid/waste|Chúng tôi/mua ít đồ ăn hơn/để tránh/lãng phí|less|Less đi với danh từ không đếm được
Cộng đồng|Fewer people/drive to work/in/the city centre|Ít người hơn/lái xe đi làm/ở/trung tâm thành phố|Fewer|Fewer đi với danh từ đếm được số nhiều
Giáo dục|Online courses/allow students/to learn/at their own pace|Khóa học trực tuyến/cho phép học sinh/học/theo tốc độ riêng|to learn|Allow + người + to V
Kỹ năng|Regular practice/helps learners/build/confidence|Luyện tập đều đặn/giúp người học/xây dựng/sự tự tin|build|Help + người + động từ nguyên mẫu
Năng lượng|Solar power/can reduce/our dependence/on fossil fuels|Điện mặt trời/có thể giảm/sự phụ thuộc của ta/vào nhiên liệu hóa thạch|can reduce|Can + V chỉ khả năng
Khí hậu|Rising temperatures/may lead to/more frequent/heatwaves|Nhiệt độ tăng/có thể dẫn tới/thường xuyên hơn/các đợt nắng nóng|may|May diễn tả khả năng chưa chắc chắn|Nhiệt độ tăng có thể dẫn tới các đợt nắng nóng thường xuyên hơn.
Tái chế|Plastic bottles/can be recycled/into/new products|Chai nhựa/có thể được tái chế/thành/sản phẩm mới|be recycled|Bị động sau can dùng be + phân từ II
Y tế|Many illnesses/could be prevented/through/early intervention|Nhiều bệnh/có thể được ngăn ngừa/thông qua/can thiệp sớm|could|Could làm nhận định bớt tuyệt đối
Dinh dưỡng|Eating well/is essential/for/long-term health|Ăn uống lành mạnh/là cần thiết/cho/sức khỏe lâu dài|Eating|Cụm V-ing làm chủ ngữ số ít
Công việc từ xa|Working from home/saves time/because/people commute less|Làm việc tại nhà/tiết kiệm thời gian/vì/mọi người ít đi lại hơn|because|Because + mệnh đề nêu nguyên nhân
Nhà ở|Rents have risen/because of/a shortage/of housing|Tiền thuê đã tăng/do/sự thiếu hụt/về nhà ở|because of|Because of + cụm danh từ
Du lịch bền vững|Despite the cost,/many travellers/prefer/local accommodation|Dù chi phí cao,/nhiều du khách/ưa chuộng/chỗ ở địa phương|Despite|Despite đi với cụm danh từ
Văn hóa|Museums/preserve objects/which reflect/local traditions|Bảo tàng/bảo tồn hiện vật/phản ánh/truyền thống địa phương|which|Which thay danh từ chỉ vật
Truyền thông|People/should check sources/before sharing/news online|Mọi người/nên kiểm tra nguồn/trước khi chia sẻ/tin tức trên mạng|sharing|Before có thể đi với V-ing
Quảng cáo|Advertising/encourages consumers/to spend/more money|Quảng cáo/khuyến khích người tiêu dùng/chi tiêu/nhiều tiền hơn|to spend|Encourage + người + to V
Dữ liệu|The proportion/of older adults/rose steadily/over ten years|Tỷ lệ/người cao tuổi/tăng đều/trong mười năm|steadily|Trạng từ bổ nghĩa cho động từ chỉ xu hướng
Biểu đồ|Sales/increased/from fifty/to eighty units|Doanh số/tăng/từ năm mươi/lên tám mươi đơn vị|from|From A to B nêu điểm đầu và cuối
So sánh số liệu|Car use/fell by/a quarter/in five years|Việc sử dụng ô tô/giảm đi/một phần tư/trong năm năm|by|By nêu mức thay đổi, to nêu giá trị cuối
Quy trình|Once collected,/the material/is sorted/by hand|Sau khi được thu gom,/vật liệu/được phân loại/bằng tay|is sorted|Hiện tại đơn bị động mô tả quy trình
Bản đồ|A public park/has been built/next to/the river|Một công viên công cộng/đã được xây/bên cạnh/con sông|has been built|Bị động hiện tại hoàn thành nhấn mạnh kết quả
Quan điểm|I believe/that governments/should invest in/public transport|Tôi tin/rằng chính phủ các nước/nên đầu tư vào/giao thông công cộng|that|That đưa mệnh đề nội dung vào sau believe
Phản biện|While some disagree,/others/argue for/stricter rules|Trong khi một số người phản đối,/những người khác/ủng hộ/quy định nghiêm hơn|While|While đặt hai quan điểm cạnh nhau
Giải pháp|If fares were lower,/more people/would use/trains|Nếu giá vé thấp hơn,/nhiều người hơn/sẽ sử dụng/tàu hỏa|would use|Điều kiện loại hai giả định hiện tại
Bằng chứng|Research suggests/that sleep/plays a role/in memory|Nghiên cứu cho thấy/giấc ngủ/đóng vai trò/trong việc ghi nhớ|suggests|Research không đếm được nên động từ chia số ít
Lập luận|The more we practise,/the easier/it becomes/to speak fluently|Càng luyện tập,/càng dễ/việc đó trở nên/nói lưu loát|the easier|The + so sánh hơn ở cả hai vế|Càng luyện tập, chúng ta càng dễ nói lưu loát.
Kết luận|On balance,/the benefits/outweigh/the drawbacks|Xét tổng thể,/lợi ích/vượt trội so với/bất lợi|outweigh|Chủ ngữ số nhiều dùng động từ nguyên mẫu ở hiện tại đơn`.split('\n')
function loadCourse(){
 if(d.courseVersion===1)return
 lessons.forEach((line,i)=>{
 const [topic,en,vi,word,definition,full]=line.split('|'), parts=en.split('/'), meanings=vi.split('/')
 const base={topic,example:parts.join(' ')+(full?.endsWith('?')?'?':'.'),translation:full||meanings.join(' ')+'.',image:'📘'}
 parts.forEach((w,j)=>d.cards.push({...base,word:w,meaning:meanings[j],type:'Thành phần câu',grammar:false}))
 d.cards.push({...base,word,meaning:definition,definition,type:base.example.replace(word,'____'),grammar:true,image:'📝'})
 })
 d.courseVersion=1
}
const syllabus=[...topics,...lessons.map(l=>l.split('|')[0])]
const current=()=>Math.min(52,Math.floor(((d.lesson||1)-1)/7)+1)
const unit=w=>ids().filter(i=>d.cards[i].topic===syllabus[w-1])
function moveDay(n){
 d.lesson=Math.max(1,Math.min(365,n));save();home()
}
function plan(){
 const n=d.lesson||1,w=current(),k=(n-1)%7,stage=Math.floor((w-1)/13),minutes=d.minutes||30
 const lesson=unit(w), grammar=lesson.find(i=>d.cards[i].grammar),card=d.cards[grammar]
 const activities=[
 ['Khám phá','Đọc nghĩa rồi nói lại từng cụm từ. Gạch chân phần chưa nhớ.',1],
 ['Listening','Nghe câu mẫu hai lần, chép lại trước khi mở đáp án. Đánh dấu từ nghe thiếu.',4],
 ['Grammar','Điền chỗ trống rồi thay chủ ngữ hoặc thời gian để tạo câu mới.',5],
 ['Reading','Xếp lại câu, tìm chủ ngữ và động từ. Viết ý chính bằng tiếng Việt.',6],
 ['Speaking','Đọc theo câu mẫu, sau đó nói về chủ đề tuần này trong '+[20,40,60,120][stage]+' giây. Nêu một lý do và một ví dụ.',2],
 ['Writing',['Viết ba câu về bản thân theo mẫu.','Viết đoạn 60 từ có câu chủ đề và ví dụ.','Viết đoạn 100 từ, giải thích một nguyên nhân và hệ quả.','Lập dàn ý và viết bài 250 từ trong 40 phút nếu có đủ thời gian. Nêu quan điểm, hai lý do và ví dụ.'][stage],7],
 ['Ôn cuối tuần','Tự dịch lại câu không nhìn mẫu, rồi ôn các thẻ quên. Ghi một lỗi cần sửa tuần tới.',0]
 ]
 let [title,taskText,m]=activities[k]
 if(w%13===0&&k===6)taskText+=' Mốc 3 tháng • Làm bài mẫu IELTS tại liên kết bên dưới và ghi điểm từng kỹ năng.'
 if(n===365){title='Tổng kết năm';taskText='So sánh điểm thi thử với mục tiêu 6.0. Xác định kỹ năng thấp nhất và chọn bài luyện tiếp theo.';m=0}
 const time=minutes===15?[5,5,5]:minutes===30?[10,10,10]:[10,10,40]
 return `<section><em>NGÀY ${n} / 365 · TUẦN ${w} / 52</em><h2>${title} · ${syllabus[w-1]}</h2>
 ${bar(n-1,365)}
 <div class="wrap">${[15,30,60].map(x=>btn(x+' phút','d.minutes='+x+';save();home()',x===minutes?'active':'')).join('')}</div>
 <small>${time[0]}′ ôn FSRS · ${time[1]}′ học thẻ · ${time[2]}′ thực hành</small>
 <p>${taskText}</p>
 ${card?btn('🔊 Nghe câu mẫu','listen('+grammar+')')+'<details><summary>Câu mẫu và giải thích</summary><b>'+esc(card.example)+'</b><p>'+esc(card.translation)+'</p>'+esc(card.definition)+'</details>':''}
 <div class="wrap">${btn('Luyện bài này','begin('+([2,3,5].includes(k)&&card?'['+grammar+']':'unit('+w+')')+','+m+')','go')}${btn(n===365?(d.finished?'Đã hoàn thành ✓':'Hoàn thành năm'):'Xong ngày '+n+' →',n===365?'d.finished=true;save();home()':'moveDay('+(n+1)+')')}</div>
 <details><summary>Ghi bài làm và kết quả</summary><textarea placeholder="Bài viết, lỗi sai hoặc điểm thi thử…" onchange="d.notes??={};d.notes[${n}]=this.value;save()">${esc(d.notes?.[n])}</textarea><a href="https://ielts.org/take-a-test/preparation-resources/sample-test-questions" target="_blank" rel="noopener">Đề mẫu chính thức IELTS ↗</a></details>
 <details><summary>Lộ trình 12 tháng · Chọn ngày</summary>
 ${['Tháng 1–3 · Xây nền','Tháng 4–6 · Mở rộng câu','Tháng 7–9 · Chủ đề IELTS','Tháng 10–12 · Luyện thi'].map((s,j)=>'<h3>'+s+'</h3>'+syllabus.slice(j*13,j*13+13).map((t,i)=>{let a=j*13+i;return btn('Tuần '+(a+1)+' · '+t,'moveDay('+(a*7+1)+')',w===a+1?'active tile':'tile')}).join('')).join('')}
 Ngày học<input type="number" min="1" max="365" value="${n}" onchange="moveDay(Math.round(+this.value))"></details></section>`
}
function listen(i){let u=new SpeechSynthesisUtterance(d.cards[i].example);u.lang='en-GB';u.rate=.82;speechSynthesis.cancel();speechSynthesis.speak(u)}
