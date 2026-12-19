/* ==========================================================
   ĐẢO TIẾNG VIỆT 4 — ôn Luyện từ và câu + Đọc hiểu
   Chia đảo theo 8 chủ điểm trong mục lục SGK Tiếng Việt 4 –
   Kết nối tri thức (tập một, tập hai). Câu ví dụ và bài đọc là
   bài viết mới để ôn tập, không chép từ sách.
   ========================================================== */
const TVB={
 "1:1":["Danh từ",9],"1:3":["Danh từ chung, danh từ riêng",18],"1:5":["Luyện tập về danh từ",24],"1:7":["Quy tắc viết tên cơ quan, tổ chức",32],
 "1:9":["Động từ",41],"1:11":["Luyện tập về động từ",49],"1:13":["Luyện tập về động từ",57],"1:15":["Cách dùng và công dụng của từ điển",64],
 "1:17":["Biện pháp nhân hoá",78],"1:19":["Luyện tập về biện pháp nhân hoá",87],"1:21":["Tính từ",94],"1:23":["Luyện tập về tính từ",103],
 "1:25":["Luyện tập về tính từ",111],"1:27":["Dấu gạch ngang",119],"1:29":["Luyện tập về dấu gạch ngang",127],"1:31":["Luyện tập về danh từ, động từ, tính từ",133],
 "2:1":["Câu",9],"2:3":["Hai thành phần chính của câu",18],"2:5":["Luyện tập về chủ ngữ",26],
 "2:7":["Luyện tập về vị ngữ",32],"2:9":["Luyện tập về hai thành phần chính của câu",42],"2:11":["Trạng ngữ",49],"2:13":["Trạng ngữ chỉ thời gian, nơi chốn",57],"2:15":["Trạng ngữ chỉ nguyên nhân, mục đích",65],
 "2:17":["Trạng ngữ chỉ phương tiện",82],"2:19":["Dấu ngoặc kép",90],"2:21":["Dấu ngoặc đơn",100],"2:23":["Luyện tập viết tên cơ quan, tổ chức",107],
 "2:25":["Lựa chọn từ ngữ",114],"2:27":["Luyện tập lựa chọn từ ngữ",121],"2:29":["Luyện tập về dấu câu",129]
};
/* Ghi nhớ ngắn (lời người soạn, để HS nhắc lại kiến thức) */
const TVNHO={
 "1:1":"Danh từ là từ chỉ sự vật: người, đồ vật, con vật, cây cối, hiện tượng tự nhiên, thời gian…",
 "1:3":"Danh từ chung là tên gọi chung của một loại sự vật (sông, núi, thành phố). Danh từ riêng là tên riêng của một sự vật, phải viết hoa (Hà Nội, Kim Đồng).",
 "1:7":"Tên cơ quan, tổ chức: viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên đó. VD: Trường Tiểu học Kim Đồng.",
 "1:9":"Động từ là từ chỉ hoạt động (chạy, viết, tưới) hoặc trạng thái (ngủ, nhớ, yêu, thích) của người, sự vật.",
 "1:15":"Từ điển xếp các từ theo thứ tự bảng chữ cái. Từ điển giúp em biết nghĩa của từ, cách viết đúng chính tả và cách dùng từ.",
 "1:17":"Nhân hoá: gọi hoặc tả con vật, đồ vật, cây cối… bằng từ ngữ vốn dùng cho người, hoặc nói với chúng như nói với người. Sự vật trở nên sinh động, gần gũi.",
 "1:21":"Tính từ là từ chỉ đặc điểm của sự vật (màu sắc, hình dáng, kích thước, tính nết…), của hoạt động, trạng thái.",
 "1:27":"Dấu gạch ngang dùng để: đánh dấu lời nói của nhân vật trong đối thoại; đánh dấu các ý liệt kê; nối các từ ngữ trong một liên danh (tàu Hà Nội – Lào Cai).",
 "2:1":"Câu diễn đạt một ý trọn vẹn. Đầu câu viết hoa; cuối câu có dấu chấm, dấu chấm hỏi hoặc dấu chấm than.",
 "2:3":"Câu thường có hai thành phần chính: chủ ngữ (trả lời câu hỏi Ai? Cái gì? Con gì?) và vị ngữ (trả lời câu hỏi Làm gì? Thế nào? Là gì?).",
 "2:11":"Trạng ngữ là thành phần phụ, nói thêm về thời gian, nơi chốn, nguyên nhân, mục đích, phương tiện… Trạng ngữ thường đứng đầu câu và ngăn cách với chủ ngữ, vị ngữ bằng dấu phẩy.",
 "2:13":"Trạng ngữ chỉ thời gian trả lời câu hỏi Khi nào?; trạng ngữ chỉ nơi chốn trả lời câu hỏi Ở đâu?",
 "2:15":"Trạng ngữ chỉ nguyên nhân trả lời câu hỏi Vì sao? (vì, do, nhờ, tại…); trạng ngữ chỉ mục đích trả lời câu hỏi Để làm gì? (để, nhằm…).",
 "2:17":"Trạng ngữ chỉ phương tiện trả lời câu hỏi Bằng gì? Với cái gì? (thường mở đầu bằng bằng, với).",
 "2:19":"Dấu ngoặc kép dùng để đánh dấu lời nói trực tiếp của nhân vật, tên tác phẩm, hoặc từ ngữ được dùng với nghĩa đặc biệt.",
 "2:21":"Dấu ngoặc đơn dùng để đánh dấu phần chú thích, giải thích thêm.",
 "2:25":"Trong những từ có nghĩa gần giống nhau, chọn từ hợp nhất với ý muốn nói và với câu văn.",
 "2:29":"Dấu chấm kết thúc câu kể; dấu chấm hỏi kết thúc câu hỏi; dấu chấm than kết thúc câu cảm, câu khiến; dấu phẩy ngăn cách các từ cùng loại, ngăn trạng ngữ với chủ ngữ và vị ngữ; dấu hai chấm báo hiệu lời nói hoặc phần liệt kê."
};

/* ---------- KHO TỪ ---------- */
const VDT={nguoi:["học sinh","cô giáo","bác sĩ","nông dân","bộ đội","ông nội","em bé","kĩ sư","thợ mộc","bạn bè","công nhân","thầy giáo","bà ngoại","anh trai","phi công","cô y tá"],
 vat:["quyển vở","bút chì","cái bàn","chiếc ô","ngôi nhà","cây cầu","cặp sách","chiếc nón","cái gùi","tấm thổ cẩm","quả bóng","chiếc thuyền","cái chổi","đôi dép","con diều","cái nồi"],
 convat:["con mèo","con trâu","gà trống","đàn cá","con ong","chim sẻ","con dê","con ngựa","con thỏ","chú voi","con bướm","con sóc"],
 cay:["cây lúa","bông hoa","cây ngô","rặng tre","cây đào","cây chè","cây phượng","cây bàng","khóm trúc"],
 hientuong:["cơn mưa","sấm","cầu vồng","cơn gió","bão","sương mù","tuyết","sấm sét","mưa phùn","nắng","lũ lụt","sóng thần"],
 thoigian:["buổi sáng","mùa xuân","ngày mai","tuần trước","mùa hè","năm học","buổi chiều","giờ ra chơi","mùa đông","buổi tối","năm ngoái","thế kỉ","hôm qua"]};
const VDTL={nguoi:"người",vat:"đồ vật",convat:"con vật",cay:"cây cối",hientuong:"hiện tượng tự nhiên",thoigian:"thời gian"};
const VDT_ALL=Object.values(VDT).flat();
const VDTR=["Hà Nội","Huế","Đà Nẵng","Cần Thơ","Việt Nam","Kim Đồng","Võ Thị Sáu","Lê Lợi","Phú Quốc","Hạ Long","Trường Sơn","Hồ Gươm","Mèo Vạc","Tuyên Quang","Trần Quốc Toản","Hai Bà Trưng","Lý Thái Tổ","Sa Pa","Côn Đảo","Mê Kông","Đồng Văn","Lũng Cú","Hội An"];
const VDTC=["thành phố","dòng sông","ngọn núi","hòn đảo","đất nước","anh hùng","thủ đô","cô giáo","con đường","ngôi trường","vị vua","hòn núi","cánh đồng","con suối","thị trấn","bãi biển"];
const VDG={hd:["chạy","nhảy","đọc","viết","hát","múa","nấu","quét","tưới","gieo","bơi","leo","vẽ","ném","giặt","phơi","dệt","cày","nhặt","gánh","bế","ôm","khâu","rửa","trồng","hái","đếm","kéo","ngồi","lau"],
 tt:["ngủ","thức","nhớ","yêu","thương","mong","ghét","sợ","thích","muốn","lo lắng","vui mừng","giận","mơ ước","ngưỡng mộ","kính trọng"]};
const VDG_ALL=[...VDG.hd,...VDG.tt];
const VTT=["đỏ thắm","xanh biếc","cao","thấp","dài","ngắn","to","nặng","nhẹ","tròn","ngọt","chua","thơm","mềm","cứng","nhanh nhẹn","chăm chỉ","hiền lành","dũng cảm","thật thà","vui vẻ","rộng","hẹp","ấm áp","rực rỡ","xinh xắn","mảnh mai","béo tròn","sạch sẽ","gọn gàng","lấp lánh","trong veo","mát rượi","cao lớn","khéo léo","tốt bụng","ngoan ngoãn","thông minh","hiền hậu"];
/* câu có gắn từ loại */
const VPOS=[
 {s:"Bà em hái chè trên đồi xanh.",n:["bà","chè","đồi"],v:["hái"],a:["xanh"]},
 {s:"Đàn trâu thong thả gặm cỏ non.",n:["trâu","cỏ"],v:["gặm"],a:["thong thả","non"]},
 {s:"Cô giáo giảng bài rất say sưa.",n:["cô giáo","bài"],v:["giảng"],a:["say sưa"]},
 {s:"Em bé ngủ ngon trong chiếc nôi nhỏ.",n:["em bé","nôi"],v:["ngủ"],a:["ngon","nhỏ"]},
 {s:"Chú bộ đội dũng cảm canh giữ biên cương.",n:["chú bộ đội","biên cương"],v:["canh giữ"],a:["dũng cảm"]},
 {s:"Mẹ dệt tấm vải thổ cẩm rực rỡ.",n:["mẹ","vải thổ cẩm"],v:["dệt"],a:["rực rỡ"]},
 {s:"Con suối nhỏ chảy róc rách qua bản.",n:["suối","bản"],v:["chảy"],a:["nhỏ"]},
 {s:"Các bạn học sinh chăm chỉ đọc sách ở thư viện.",n:["học sinh","sách","thư viện"],v:["đọc"],a:["chăm chỉ"]},
 {s:"Gió lạnh thổi qua những mái nhà.",n:["gió","mái nhà"],v:["thổi"],a:["lạnh"]},
 {s:"Anh trai em rất yêu những chú ngựa non.",n:["anh trai","ngựa"],v:["yêu"],a:["non"]},
 {s:"Ông kể những câu chuyện cổ tích hay.",n:["ông","câu chuyện"],v:["kể"],a:["hay"]},
 {s:"Chim sơn ca hót véo von trên cành cao.",n:["chim sơn ca","cành"],v:["hót"],a:["cao"]},
 {s:"Bạn Lan nhanh nhẹn quét sạch lớp học.",n:["Lan","lớp học"],v:["quét"],a:["nhanh nhẹn","sạch"]}
];
const VCQ=[
 ["Trường Tiểu học Kim Đồng",["Trường tiểu học Kim Đồng","Trường Tiểu Học Kim Đồng","trường Tiểu học kim Đồng"]],
 ["Bộ Giáo dục và Đào tạo",["Bộ giáo dục và đào tạo","Bộ Giáo Dục Và Đào Tạo","bộ Giáo dục và Đào tạo"]],
 ["Hội Chữ thập đỏ Việt Nam",["Hội chữ thập đỏ Việt Nam","Hội Chữ Thập Đỏ Việt Nam","hội Chữ thập đỏ việt nam"]],
 ["Đội Thiếu niên Tiền phong Hồ Chí Minh",["Đội thiếu niên tiền phong Hồ Chí Minh","Đội Thiếu Niên Tiền Phong Hồ Chí Minh","đội Thiếu niên Tiền phong hồ Chí Minh"]],
 ["Bệnh viện Nhi Trung ương",["Bệnh viện nhi trung ương","Bệnh Viện Nhi Trung Ương","bệnh viện Nhi Trung ương"]],
 ["Thư viện Quốc gia Việt Nam",["Thư viện quốc gia Việt Nam","Thư Viện Quốc Gia Việt Nam","thư viện Quốc gia việt nam"]],
 ["Nhà văn hoá Thiếu nhi",["Nhà văn hoá thiếu nhi","Nhà Văn Hoá Thiếu Nhi","nhà văn hoá Thiếu nhi"]],
 ["Uỷ ban nhân dân xã Mèo Vạc",["Uỷ ban nhân dân xã mèo vạc","Uỷ Ban Nhân Dân Xã Mèo Vạc","uỷ ban nhân dân xã Mèo Vạc"]],
 ["Nhà xuất bản Giáo dục Việt Nam",["Nhà xuất bản giáo dục Việt Nam","Nhà Xuất Bản Giáo Dục Việt Nam","nhà xuất bản Giáo dục việt nam"]],
 ["Đoàn Thanh niên Cộng sản Hồ Chí Minh",["Đoàn thanh niên cộng sản Hồ Chí Minh","Đoàn Thanh Niên Cộng Sản Hồ Chí Minh","đoàn Thanh niên Cộng sản hồ chí minh"]]
];
/* chủ ngữ | vị ngữ — kiểu: lg làm gì, tn thế nào, lag là gì */
const VCN=[
 ["Bà ngoại|đang hái chè trên đồi.","lg"],["Những em bé|chơi đùa dưới gốc đa.","lg"],["Đàn trâu|thong thả gặm cỏ ven suối.","lg"],
 ["Cô giáo|giảng bài cho cả lớp.","lg"],["Bầu trời mùa thu|cao và trong xanh.","tn"],["Chú bộ đội|giúp dân bản sửa lại mái nhà.","lg"],
 ["Em|là học sinh lớp 4.","lag"],["Những thửa ruộng bậc thang|vàng óng dưới nắng.","tn"],["Mẹ em|dệt vải bên khung cửi.","lg"],
 ["Anh trai em|là bộ đội biên phòng.","lag"],["Các bạn trong lớp|cùng nhau trang trí lớp học.","lg"],["Bạn Lan|rất chăm chỉ và thật thà.","tn"],
 ["Ông em|kể chuyện ngày xưa cho cả nhà nghe.","lg"],["Con đường lên bản|quanh co và dốc.","tn"],["Chiếc áo mới của em|rất đẹp.","tn"],
 ["Hà Nội|là thủ đô của nước Việt Nam.","lag"],["Chú mèo mướp|là bạn thân của em.","lag"],
 ["Đàn gà con|chạy theo mẹ kiếm mồi.","lg"],["Bố em|sửa lại chiếc xe đạp cũ.","lg"],["Cả lớp|chăm chú nghe cô giảng bài.","lg"],["Chú chó nhỏ|vẫy đuôi mừng em đi học về.","lg"],
 ["Những đám mây|trôi lững lờ trên bầu trời.","lg"],["Những chú ong|cần mẫn hút mật.","lg"],["Bà em|là thợ dệt giỏi nhất bản.","lag"],["Bố em|là kĩ sư xây cầu.","lag"],["Mùa xuân|là mùa hoa đào nở.","lag"],
 ["Lớp trưởng|là người hát hay nhất lớp.","lag"],["Con sông quê em|hiền hoà và trong xanh.","tn"],["Đôi mắt của bé|đen láy.","tn"],["Mái tóc của bà|bạc trắng như cước.","tn"],["Sân trường|rộng và sạch sẽ.","tn"],["Bầu trời đêm|lấp lánh ánh sao.","tn"]
];
const VCNL={lg:"Ai (cái gì, con gì) làm gì?",tn:"Ai (cái gì, con gì) thế nào?",lag:"Ai (cái gì, con gì) là gì?"};
const VKIEU=[
 ["Bạn đã làm xong bài tập chưa","hoi"],["Hôm nay em được điểm mười","ke"],["Ôi, bông hoa này đẹp quá","cam"],["Các em hãy giữ trật tự","khien"],
 ["Mẹ em là giáo viên","ke"],["Ai là người vẽ bức tranh này","hoi"],["Chà, con diều bay cao quá","cam"],["Con hãy đội mũ khi ra nắng","khien"],
 ["Quê bạn ở đâu","hoi"],["Bà em trồng rất nhiều rau","ke"],["Trời ơi, nước suối mát quá","cam"],["Các bạn nhớ tắt điện khi ra về nhé","khien"],
 ["Nhà bạn có mấy người","hoi"],["Vì sao bạn đi học muộn","hoi"],["Bao giờ lớp mình đi tham quan","hoi"],["Em thích nhất là môn Toán","ke"],["Sáng nay trời nắng đẹp","ke"],["Cây xoài nhà em đã ra quả","ke"],
 ["Ôi, chiếc diều đẹp quá","cam"],["A, mẹ về rồi","cam"],["Chao ôi, biển rộng quá","cam"],["Bạn hãy giúp mình với","khien"],["Các em hãy làm bài tập về nhà","khien"]
];
const VKIEUL={ke:"câu kể",hoi:"câu hỏi",cam:"câu cảm",khien:"câu khiến"};
const VKIEUD={ke:".",hoi:"?",cam:"!",khien:"!"};
const VDAUN={".":"dấu chấm","?":"dấu chấm hỏi","!":"dấu chấm than"};
const VCAU_OK=["Đàn chim bay về tổ.","Em thích đọc truyện cổ tích.","Ngọn núi cao sừng sững.","Mùa xuân, hoa mận nở trắng đồi.","Bố em là thợ mộc.","Chú gà trống gáy vang.","Lớp em có ba mươi bạn.","Trời hôm nay rất đẹp.","Bé Na đang tập viết.","Con sông quê em hiền hoà."];
const VCAU_NO=["Những chú chim nhỏ trên cành","Chiếc cặp sách mới của em","Vào buổi sáng mùa đông","Ở bên bờ suối trong xanh","Những bông hoa đào hồng thắm","Chiếc nón lá của mẹ","Trên con đường đến trường","Những chú gà con lông vàng","Khi mặt trời vừa lên","Con mèo tam thể nhà bà"];
/* trạng ngữ: [trạng ngữ, chủ ngữ|vị ngữ] */
const VTN={
 tg:[["Sáng sớm","bà em|đã lên nương."],["Mùa xuân","hoa mận|nở trắng sườn đồi."],["Hôm qua","lớp em|đi lao động trồng cây."],["Tối nào","ông|cũng kể chuyện cho em nghe."],["Đúng bảy giờ","tiếng trống trường|vang lên."],["Chiều chủ nhật","cả nhà em|đi chợ phiên."],["Mỗi buổi sáng","mẹ|đưa em đến trường."],["Tết năm nay","cả nhà em|về quê ngoại."],["Lúc hoàng hôn","đàn chim|bay về tổ."],["Năm ngoái","bản em|có thêm trạm y tế."]],
 nc:[["Trên cành cây","chim|hót líu lo."],["Ở sân trường","các bạn|đang chơi đá cầu."],["Dưới gốc đa","mấy cụ già|ngồi trò chuyện."],["Trong lớp học","chúng em|chăm chú nghe giảng."],["Bên bờ suối","đàn dê|thong thả gặm cỏ."],["Trước cửa nhà","bố|trồng một hàng rào hoa."],["Giữa sân trường","cây phượng|toả bóng mát."],["Trên nương","bà con|đang thu hoạch ngô."],["Ngoài đồng","các bác nông dân|đang cày ruộng."],["Trong vườn","hoa mận|nở trắng."]],
 nn:[["Vì trời mưa to","chúng em|phải tập thể dục trong lớp."],["Nhờ chăm chỉ luyện viết","Nam|đã viết chữ đẹp hơn."],["Tại mải chơi","Tí|bị lỡ chuyến xe."],["Do sương mù dày đặc","xe|đi rất chậm."],["Vì bị ốm","bạn Hoa|phải nghỉ học."],["Nhờ cô giáo động viên","em|đã tự tin hơn."],["Vì trời rét","em|phải mặc áo ấm."],["Do mưa lũ","con đường lên bản|bị sạt lở."],["Nhờ siêng năng","Hoa|đạt giải cuộc thi vẽ."],["Tại không đội mũ","em|bị cảm nắng."]],
 md:[["Để có sức khoẻ tốt","em|tập thể dục mỗi sáng."],["Để học giỏi","chúng em|chăm chỉ ôn bài."],["Để cây mau lớn","bà|tưới nước mỗi ngày."],["Để chuẩn bị đón Tết","mẹ|gói bánh chưng."],["Để không bị muộn học","em|dậy từ rất sớm."],["Nhằm giữ gìn trường lớp sạch đẹp","chúng em|nhặt rác quanh sân trường."],["Để đón khách","các bạn|trang trí lớp thật đẹp."],["Để có nước tưới cây","bố|đào một con mương nhỏ."],["Để bảo vệ môi trường","chúng em|trồng thêm cây xanh."],["Để mua quà tặng mẹ","em|tiết kiệm tiền."]],
 pt:[["Bằng đôi tay khéo léo","mẹ|đã dệt nên tấm thổ cẩm."],["Với chiếc xe đạp cũ","anh ấy|đi khắp các bản."],["Bằng giọng nói ấm áp","cô giáo|kể chuyện cho cả lớp."],["Bằng chiếc kéo nhỏ","em|cắt hình ngôi sao."],["Với chiếc gùi tre","chị|lên đồi hái chè."],["Bằng xe khách","gia đình em|về thăm quê nội."],["Bằng đôi chân trần","các em|lội qua con suối."],["Với chiếc bút chì màu","Mai|vẽ bức tranh ngôi nhà."],["Bằng thuyền","người dân|chở lúa về nhà."],["Bằng điện thoại","bố|gọi về hỏi thăm bà."]]
};
const VTNL={tg:"thời gian",nc:"nơi chốn",nn:"nguyên nhân",md:"mục đích",pt:"phương tiện"};
const VTNH={tg:"Khi nào?",nc:"Ở đâu?",nn:"Vì sao?",md:"Để làm gì?",pt:"Bằng gì? Với cái gì?"};
/* nhân hoá */
const VNH=[
 {s:"Chị gió dạo chơi khắp cánh đồng.",a:"chị",no:["gió","cánh đồng","khắp"],c:"goi"},
 {s:"Mặt trời vươn vai thức dậy sau dãy núi.",a:"vươn vai",no:["mặt trời","dãy núi","sau"],c:"ta"},
 {s:"Cây bàng đứng trầm ngâm giữa sân trường.",a:"trầm ngâm",no:["cây bàng","sân trường","giữa"],c:"ta"},
 {s:"Dòng suối hát suốt ngày đêm.",a:"hát",no:["dòng suối","ngày đêm","suốt"],c:"ta"},
 {s:"Những bông hoa hồng mỉm cười trong nắng sớm.",a:"mỉm cười",no:["bông hoa","nắng sớm","trong"],c:"ta"},
 {s:"Mây ơi, mây bay đi đâu thế?",a:"Mây ơi",no:["bay","đi đâu","thế"],c:"noi"},
 {s:"Gió ơi, đừng thổi mạnh làm gãy cây nhé!",a:"Gió ơi",no:["thổi","gãy","cây"],c:"noi"},
 {s:"Cô chổi rơm nằm ở góc nhà.",a:"cô",no:["chổi rơm","góc nhà","nằm"],c:"goi"},
 {s:"Chú ếch con ngồi trên lá sen.",a:"chú",no:["ếch con","lá sen","trên"],c:"goi"},
 {s:"Chiếc cặp sách ngủ ngon lành trên bàn học.",a:"ngủ ngon lành",no:["cặp sách","bàn học","trên"],c:"ta"},
 {s:"Trăng ơi, trăng có lạnh không?",a:"Trăng ơi",no:["lạnh","có","không"],c:"noi"},
 {s:"Bà mặt trăng toả ánh sáng xuống bản làng.",a:"bà",no:["mặt trăng","ánh sáng","toả"],c:"goi"},
 {s:"Anh mặt trời chiếu sáng khắp nơi.",a:"anh",no:["mặt trời","khắp nơi","chiếu sáng"],c:"goi"},
 {s:"Chị mây trôi lững lờ trên núi.",a:"chị",no:["mây","núi","trôi"],c:"goi"},
 {s:"Cô mưa rơi tí tách ngoài hiên.",a:"cô",no:["mưa","hiên","rơi"],c:"goi"},
 {s:"Bác trống trường vang lên giòn giã.",a:"bác",no:["trống trường","vang lên","giòn giã"],c:"goi"},
 {s:"Những ngôi sao nháy mắt trên bầu trời.",a:"nháy mắt",no:["ngôi sao","bầu trời","trên"],c:"ta"},
 {s:"Cánh đồng lúa thì thầm trong gió.",a:"thì thầm",no:["cánh đồng","gió","lúa"],c:"ta"},
 {s:"Hàng tre nghiêng mình soi bóng xuống dòng sông.",a:"nghiêng mình",no:["hàng tre","dòng sông","bóng"],c:"ta"},
 {s:"Ngọn núi đứng hiên ngang giữa trời.",a:"hiên ngang",no:["ngọn núi","trời","đứng"],c:"ta"},
 {s:"Những chiếc lá vàng nhảy múa trong gió.",a:"nhảy múa",no:["chiếc lá","gió","vàng"],c:"ta"},
 {s:"Hoa ơi, hoa nở đẹp quá!",a:"Hoa ơi",no:["nở","đẹp","quá"],c:"noi"},
 {s:"Suối ơi, chảy chậm thôi nhé!",a:"Suối ơi",no:["chảy","chậm","nhé"],c:"noi"}
];
const VNH_NO=["Mặt trời mọc ở đằng đông.","Gió thổi mạnh làm cây nghiêng ngả.","Dòng sông chảy qua làng em.","Cây bàng có nhiều lá to.","Mây trắng bay trên bầu trời.","Bông hoa hồng nở trong vườn.","Đàn trâu gặm cỏ bên bờ suối.","Chiếc cặp sách nằm trên bàn học.","Ngôi sao sáng trên bầu trời đêm.","Cánh đồng lúa chín vàng.","Hàng tre mọc bên bờ sông.","Ngọn núi cao vút giữa mây.","Những chiếc lá vàng rơi xuống sân.","Mưa rơi ngoài hiên.","Trống trường vang lên.","Mặt trời chiếu sáng khắp nơi."];
const VNHL={goi:"gọi sự vật bằng từ ngữ dùng để gọi người",ta:"tả sự vật bằng từ ngữ dùng để tả người",noi:"nói với sự vật như nói với người"};
/* dấu gạch ngang */
const VGN={
 loi:["– Bạn ơi, chờ mình với!","– Cháu chào bà ạ!","– Mai bạn có đi thả diều không?","– Con nhớ mang áo mưa nhé!","– Mẹ ơi, con đi học đây ạ!","– Bạn đã làm xong bài chưa?","– Cảm ơn bạn nhiều nhé!"],
 liet:["Mẹ dặn em mang theo: – áo ấm; – mũ len; – khăn quàng.","Nội quy thư viện: – giữ trật tự; – để sách đúng chỗ.","Đồ dùng đi cắm trại: – lều; – nước uống; – đèn pin.","Lớp em trực nhật: – tổ 1 quét lớp; – tổ 2 lau bảng.","Mẹ giao em ba việc: – quét nhà; – cho gà ăn; – tưới rau.","Bạn Lan có ba sở thích: – vẽ; – hát; – đọc truyện.","Bữa cơm nhà em có: – canh rau; – cá kho; – đậu rán."],
 noi:["Chuyến tàu Hà Nội – Lào Cai khởi hành lúc tối.","Trận đấu Việt Nam – Thái Lan thật hấp dẫn.","Tuyến đường Hà Nội – Hải Phòng rất rộng.","Chuyến bay Hà Nội – Đà Nẵng cất cánh đúng giờ.","Trận kéo co lớp 4A – 4B rất sôi nổi.","Tuyến xe Mèo Vạc – Đồng Văn chạy mỗi ngày.","Chuyến xe Tuyên Quang – Hà Nội xuất phát lúc sáng sớm."]
};
const VGNL={loi:"đánh dấu lời nói của nhân vật",liet:"đánh dấu các ý liệt kê",noi:"nối các từ ngữ trong một liên danh"};
/* ngoặc kép, ngoặc đơn (▢ là chỗ đặt dấu) */
const VNK=[["Mẹ dặn: ▢Con nhớ đội mũ khi ra nắng nhé!▢","loi"],["Bạn Minh nói: ▢Mình sẽ cố gắng hơn.▢","loi"],["Cô giáo hỏi: ▢Ai xung phong lên bảng?▢","loi"],
 ["Em rất thích đọc truyện ▢Dế Mèn phiêu lưu kí▢.","tp"],["Lớp em đang tập bài hát ▢Em yêu trường em▢.","tp"],
 ["Chú mèo nhà em là ▢người gác cổng▢ chăm chỉ nhất.","db"],["Cây bàng già là ▢chiếc ô khổng lồ▢ của sân trường em.","db"],
 ["Em reo lên: ▢Mẹ về rồi!▢","loi"],["Bà bảo: ▢Ăn quả nhớ kẻ trồng cây con ạ.▢","loi"],["Bố đọc cho em nghe truyện ▢Thạch Sanh▢.","tp"],["Cả lớp hát vang bài ▢Ngày đầu tiên đi học▢.","tp"],["Chú gà trống là ▢chiếc đồng hồ báo thức▢ của cả nhà.","db"],["Chiếc máy tính bỏ túi là ▢người bạn thân▢ của anh trai em.","db"]];
const VNKL={loi:"đánh dấu lời nói trực tiếp của nhân vật",tp:"đánh dấu tên tác phẩm",db:"đánh dấu từ ngữ được dùng với nghĩa đặc biệt"};
const VND=["Hội Lim ▢Bắc Ninh▢ thường diễn ra vào mùa xuân.","Thổ cẩm ▢vải dệt nhiều màu▢ là sản phẩm của đồng bào vùng cao.","Mèo Vạc ▢Tuyên Quang▢ có nhiều đồi đá.","Cá heo ▢một loài thú sống dưới nước▢ rất thông minh.","Bánh chưng ▢bánh làm từ gạo nếp▢ thường có trong ngày Tết.","Thầy Hùng ▢giáo viên Thể dục▢ dạy chúng em đá cầu.","Hoa tam giác mạch ▢loài hoa của vùng cao nguyên đá▢ nở vào cuối thu.","Chè Shan tuyết ▢loại chè mọc trên núi cao▢ rất thơm.","Lớp em có 32 bạn ▢16 bạn nam, 16 bạn nữ▢."];
const VGN_BOX=VGN.noi.map(s=>s.replace("–","▢"));
/* dấu câu tổng hợp */
const VDAU=[["Vườn nhà em có cam▢ quýt▢ bưởi và na.","dấu phẩy"],["Sáng nay▢ em dậy rất sớm.","dấu phẩy"],["Trên đồi▢ những bông hoa tam giác mạch nở tím.","dấu phẩy"],
 ["Bố dặn em▢ “Con đi học đúng giờ nhé!”","dấu hai chấm"],["Chợ phiên bán đủ thứ▢ gạo, ngô, vải, gà.","dấu hai chấm"],["Lớp em có ba bạn giỏi vẽ▢ Hoa, Minh và Tú.","dấu hai chấm"],
 ["Bạn tên là gì▢","dấu chấm hỏi"],["Bạn có thích đi chợ phiên không▢","dấu chấm hỏi"],
 ["Ôi, cảnh hoàng hôn đẹp quá▢","dấu chấm than"],["Chao ôi, ngọn núi cao quá▢","dấu chấm than"],
 ["Em học lớp Bốn ở trường Tiểu học Kim Đồng▢","dấu chấm"],["Mẹ em dậy từ lúc gà gáy▢","dấu chấm"],
 ["Nhà em nuôi gà▢ vịt và ngan.","dấu phẩy"],["Mùa đông▢ sương mù phủ kín núi đồi.","dấu phẩy"],["Mẹ hỏi▢ “Con đã ăn cơm chưa?”","dấu hai chấm"],["Trong cặp em có▢ sách, vở, bút và thước kẻ.","dấu hai chấm"],["Vì sao bầu trời có màu xanh▢","dấu chấm hỏi"],["Ai đã giúp em sửa chiếc xe▢","dấu chấm hỏi"],["Ôi, chú mèo con đáng yêu quá▢","dấu chấm than"],["Bố em làm nghề trồng chè▢","dấu chấm"],["Hôm qua lớp em đi tham quan bảo tàng▢","dấu chấm"]];
const VDAU_ALL=["dấu phẩy","dấu chấm","dấu hai chấm","dấu chấm hỏi","dấu chấm than"];
/* lựa chọn từ ngữ */
const VCHON=[
 ["Cánh đồng lúa chín … dưới nắng.","vàng óng",["vàng vọt","vàng ệch","vàng khè"]],
 ["Bầu trời mùa thu … không một gợn mây.","xanh ngắt",["xanh lè","xanh xao","xanh rờn"]],
 ["Những đám mây trắng … trôi trên bầu trời.","bồng bềnh",["lênh đênh","chênh vênh","lềnh bềnh"]],
 ["Bà cụ đã già yếu nên … bước từng bước lên dốc.","chậm rãi",["vội vàng","hối hả","nhanh nhẹn"]],
 ["Bạn Minh rất …, gặp ai cũng chào hỏi.","lễ phép",["kiêu căng","nhút nhát","nghịch ngợm"]],
 ["Con suối nhỏ chảy … qua bản.","róc rách",["ào ào","ầm ầm","ì ầm"]],
 ["Ngọn núi đá … giữa mây trời.","sừng sững",["lom khom","lủng lẳng","lắc lư"]],
 ["Tuy đã ngoài tám mươi tuổi nhưng ông em vẫn rất ….","minh mẫn",["non nớt","lú lẫn","ngây thơ"]],
 ["Những bông hoa … khoe sắc trong vườn.","rực rỡ",["nhợt nhạt","úa tàn","héo hon"]],
 ["Đôi mắt em bé … như hai hòn bi ve.","long lanh",["lờ đờ","nhắm nghiền","cay xè"]],
 ["Cả lớp … lắng nghe cô giáo kể chuyện.","chăm chú",["lơ đãng","ồn ào","uể oải"]],
 ["Giữa đêm đông giá lạnh, chú bộ đội vẫn … đứng gác.","kiên cường",["yếu ớt","rụt rè","lười biếng"]],
 ["Mặt hồ … như một tấm gương khổng lồ.","phẳng lặng",["gồ ghề","nhấp nhô","lởm chởm"]],
 ["Tiếng chim hót … trong vòm lá.","líu lo",["ầm ầm","ồm ồm","khàn khàn"]],
 ["Chú mèo con có bộ lông … như nhung.","mượt mà",["xơ xác","cứng đơ","thô ráp"]],
 ["Cô giáo nhìn chúng em bằng ánh mắt ….","trìu mến",["giận dữ","lạnh lùng","hờ hững"]],
 ["Em bé ngủ … trong vòng tay mẹ.","ngon lành",["thao thức","chập chờn","trằn trọc"]],
 ["Ngọn lửa trong bếp cháy ….","bập bùng",["lạnh lẽo","ướt át","âm u"]],
 ["Nước suối mùa hè …, nhìn rõ cả những viên sỏi dưới đáy.","trong vắt",["đục ngầu","đen ngòm","vẩn đục"]],
 ["Bạn Nam … nhận lỗi với cô giáo.","thành thật",["giả dối","quanh co","lấp liếm"]]
];
const VGIONG=[["siêng năng","chăm chỉ"],["thật thà","trung thực"],["dũng cảm","gan dạ"],["xinh đẹp","xinh xắn"],["to lớn","khổng lồ"],["hiền lành","hiền hậu"],["bao la","mênh mông"],["vui vẻ","vui tươi"],["chăm sóc","săn sóc"],["đất nước","Tổ quốc"],["chăm chỉ","cần cù"],["nhanh nhẹn","lanh lợi"],["hoà bình","bình yên"],["quê hương","quê nhà"],["giúp đỡ","hỗ trợ"],["vui mừng","phấn khởi"],["rộng rãi","rộng lớn"]];
const VTRAI=[["siêng năng","lười biếng"],["dũng cảm","hèn nhát"],["thật thà","gian dối"],["cao","thấp"],["vui vẻ","buồn bã"],["chiến tranh","hoà bình"],["nhanh nhẹn","chậm chạp"],["sạch sẽ","bẩn thỉu"],["hiền lành","dữ tợn"],["rộng rãi","chật hẹp"],["đoàn kết","chia rẽ"],["trung thực","dối trá"],["khen","chê"],["ồn ào","yên tĩnh"],["giàu","nghèo"],["mới","cũ"],["thông minh","ngốc nghếch"],["đẹp","xấu"]];
/* từ điển */
const VABC="aăâbcdđeêghiklmnoôơpqrstuưvxy";
const VTD=["ăn","âm thanh","bút","cây","dòng sông","đồi núi","em bé","êm đềm","gà","hoa","im lặng","kẹo","lá","mèo","nón","ong","ô tô","ơn","phố","quê","rừng","sách","trăng","uống","ước mơ","vở","xe","yêu"];
const VTD_Q=[
 ["Trong từ điển, các từ được sắp xếp theo ___.","thứ tự bảng chữ cái",["độ dài của từ","số nét chữ","chủ đề bài học"]],
 ["Muốn biết nghĩa của một từ khó, em có thể tra ___.","từ điển",["bản đồ","lịch","thời khoá biểu"]],
 ["Từ điển KHÔNG giúp em biết ___.","điểm kiểm tra của mình",["nghĩa của từ","cách viết đúng chính tả của từ","cách dùng từ"]],
 ["Từ điển giúp em biết ___ của từ.","nghĩa",["giá tiền","cân nặng","màu sắc"]],
 ["Trong từ điển, từ «ăn» đứng trước từ ___.","«bút»",["«ạ»"].concat(["«a»","«ác»"])]
];

/* ---------- ĐỌC HIỂU: bài viết mới để ôn tập ---------- */
const TVDOC={
1:[{ti:"Chiếc sáo của Pao",tx:`Lớp 4A chuẩn bị tiết mục cho buổi liên hoan cuối tuần. Bạn Mai hát hay nên được chọn hát đơn ca. Bạn Tú khéo tay nên nhận việc làm bông hoa giấy trang trí. Riêng Pao cứ ngồi lặng im một góc. Cậu nghĩ mình không biết hát, cũng chẳng biết vẽ.
Hôm liên hoan, khi các tiết mục đã xong, cô giáo hỏi: “Pao có muốn góp gì không?”. Pao rụt rè lấy trong túi ra chiếc sáo trúc nhỏ. Tiếng sáo vút lên, lúc trong trẻo như tiếng chim, lúc êm như gió thổi qua rừng. Cả lớp ngồi im phăng phắc. Bài sáo vừa dứt, tiếng vỗ tay vang lên rộn rã.
Cô giáo mỉm cười: “Mỗi bạn có một vẻ riêng. Điều quan trọng là các em dám cho mọi người thấy điều mình làm tốt.”`,
 qs:[["Vì sao lúc đầu Pao ngồi lặng im một góc?","Vì Pao nghĩ mình không biết hát, không biết vẽ.",["Vì Pao bị ốm.","Vì Pao giận các bạn.","Vì Pao không thích liên hoan."]],
  ["Pao đã góp tiết mục gì?","Thổi sáo trúc",["Hát đơn ca","Làm hoa giấy","Kể chuyện cổ tích"]],
  ["Lời cô giáo muốn nói điều gì?","Mỗi người có điểm mạnh riêng, hãy tự tin thể hiện.",["Ai cũng phải biết hát.","Chỉ bạn giỏi mới được biểu diễn.","Không nên tham gia liên hoan."]],
  ["Trong câu «Bạn Tú khéo tay nên nhận việc làm bông hoa giấy trang trí.», danh từ là:","bông hoa",["khéo tay","nhận","trang trí"]],
  ["Danh từ riêng có trong bài là:","Pao",["sáo trúc","cô giáo","liên hoan"]]]},
 {ti:"Hai chị em",tx:`Chị Hoa và em Tú là hai chị em ruột nhưng chẳng giống nhau chút nào. Chị Hoa ít nói, thích ngồi đọc sách bên cửa sổ. Tú thì nhanh nhảu, lúc nào cũng chạy nhảy khắp sân.
Một chiều, mẹ đi nương về muộn. Chị Hoa lặng lẽ vo gạo, nấu cơm, còn tìm trong sách cách luộc rau cho xanh. Tú chạy ra suối gánh nước, lùa đàn gà vào chuồng rồi quét sạch sân. Khi mẹ về, bữa cơm đã dọn sẵn, nhà cửa gọn gàng.
Mẹ ôm hai chị em vào lòng: “Mỗi đứa một tính, nhưng đứa nào cũng biết thương mẹ.” Hai chị em nhìn nhau cười. Từ hôm ấy, Tú hay mượn sách của chị, còn chị Hoa thỉnh thoảng lại cùng em chạy thi ra đầu ngõ.`,
 qs:[["Chị Hoa có tính nết thế nào?","Ít nói, thích đọc sách",["Nhanh nhảu, thích chạy nhảy","Hay cáu giận","Lười làm việc nhà"]],
  ["Khi mẹ về muộn, Tú đã làm những việc gì?","Gánh nước, lùa gà vào chuồng, quét sân",["Nấu cơm, luộc rau","Đọc sách bên cửa sổ","Đi nương cùng mẹ"]],
  ["Câu chuyện muốn nói điều gì?","Mỗi người một tính nhưng đều biết yêu thương, giúp đỡ nhau.",["Chị em phải giống nhau mọi thứ.","Chỉ người ít nói mới ngoan.","Trẻ em không cần làm việc nhà."]],
  ["Trong câu «Một chiều, mẹ đi nương về muộn.», danh từ chỉ thời gian là:","chiều",["mẹ","đi","muộn"]],
  ["Danh từ chỉ con vật có trong bài là:","gà",["sách","suối","sân"]]]}],
2:[{ti:"Hang đá kì diệu",tx:`Sáng thứ bảy, lớp em được cô giáo đưa đi tham quan một hang đá gần trường. Vừa bước vào cửa hang, cả lớp đã thấy hơi lạnh phả vào mặt. Bác hướng dẫn viên bật đèn pin. Trước mắt chúng em hiện ra những khối đá lấp lánh, có khối giống đàn voi đang đi, có khối như bông sen khổng lồ.
Bác giải thích: “Những khối đá này gọi là thạch nhũ. Nước thấm qua đá, nhỏ xuống từng giọt suốt hàng nghìn năm mới tạo nên chúng.” Chúng em trầm trồ thán phục. Bạn Sơn giơ tay định chạm vào, bác vội nhắc: “Các cháu đừng chạm vào nhé, tay người làm thạch nhũ ngừng lớn đấy!”
Ra khỏi hang, em ghi vào sổ tay: “Thiên nhiên thật kì diệu. Mình phải giữ gìn nó.”`,
 qs:[["Lớp em đi tham quan ở đâu?","Một hang đá gần trường",["Một khu vườn","Một nhà máy","Một bãi biển"]],
  ["Thạch nhũ được tạo nên như thế nào?","Do nước nhỏ từng giọt qua đá suốt hàng nghìn năm",["Do người thợ đẽo gọt","Do gió thổi bụi bám lại","Do cây cối mọc thành"]],
  ["Vì sao bác hướng dẫn viên nhắc các bạn không chạm vào thạch nhũ?","Vì tay người làm thạch nhũ ngừng lớn",["Vì thạch nhũ rất nóng","Vì thạch nhũ có điện","Vì sợ các bạn bị lạc"]],
  ["Động từ trong câu «Bác hướng dẫn viên bật đèn pin.» là:","bật",["bác","đèn pin","hướng dẫn viên"]],
  ["Từ nào dưới đây là động từ?","tham quan",["hang đá","lấp lánh","khổng lồ"]]]},
 {ti:"Hạt đậu nảy mầm",tx:`Cô giáo giao cho mỗi bạn một việc: gieo một hạt đậu và quan sát nó lớn lên. Em đặt hạt đậu lên miếng bông ẩm trong chiếc cốc nhựa, để cạnh cửa sổ.
Ngày thứ hai, vỏ hạt đậu nứt ra. Ngày thứ ba, một chiếc rễ trắng nhỏ xíu nhú ra, bám xuống bông. Đến ngày thứ năm, hai chiếc lá non xanh mởn đã xoè ra như đôi bàn tay bé xíu. Sáng nào em cũng tưới vài giọt nước và ghi chép cẩn thận vào sổ.
Có hôm em quên tưới, cây đậu nhỏ héo rũ. Em vội tưới nước, chỉ một lát sau lá đã tươi lại. Em hiểu rằng cây cũng cần được chăm sóc mỗi ngày, giống như chúng ta vậy.`,
 qs:[["Bạn nhỏ gieo hạt đậu ở đâu?","Trên miếng bông ẩm trong cốc nhựa",["Trong vườn rau","Trong chậu đất lớn","Trên nương ngô"]],
  ["Ngày thứ ba, hạt đậu thay đổi thế nào?","Một chiếc rễ trắng nhú ra",["Vỏ hạt bắt đầu nứt","Hai lá non xoè ra","Cây ra hoa"]],
  ["Khi bạn nhỏ quên tưới nước, cây đậu thế nào?","Héo rũ",["Lớn nhanh hơn","Ra quả","Vẫn tươi tốt"]],
  ["Trong câu «Sáng nào em cũng tưới vài giọt nước.», động từ là:","tưới",["sáng","giọt nước","em"]],
  ["Từ «quên» trong bài thuộc từ loại nào?","động từ",["danh từ","tính từ","danh từ riêng"]]]}],
3:[{ti:"Chiếc đèn ông sao",tx:`Gần đến Tết Trung thu, em quyết định tự làm một chiếc đèn ông sao. Bố chẻ giúp em mấy nan tre mỏng. Em buộc năm nan tre thành một ngôi sao, rồi làm thêm một ngôi sao nữa, ghép hai ngôi sao lại với nhau bằng những thanh tre ngắn.
Khó nhất là lúc dán giấy bóng kính. Tờ giấy đỏ cứ trơn tuột, mấy lần bị rách. Em kiên nhẫn cắt lại từng mảnh, phết hồ thật mỏng rồi dán từng cánh sao. Cuối cùng, em gắn thêm một chiếc cán dài và cắm ngọn nến nhỏ ở giữa.
Đêm rằm, ánh nến lung linh làm ngôi sao đỏ rực lên. Chiếc đèn như đang mỉm cười cùng em. Đèn của em không đẹp bằng đèn ngoài chợ, nhưng em yêu nó nhất vì đó là chiếc đèn do chính tay em làm.`,
 qs:[["Bạn nhỏ làm đèn ông sao bằng những gì?","Nan tre, giấy bóng kính, hồ dán",["Vải và kim chỉ","Nhựa và bóng điện","Gỗ và đinh"]],
  ["Việc nào khó nhất khi làm đèn?","Dán giấy bóng kính",["Chẻ nan tre","Cắm nến","Gắn cán đèn"]],
  ["Vì sao bạn nhỏ yêu chiếc đèn của mình nhất?","Vì đó là chiếc đèn do chính tay mình làm",["Vì nó đẹp nhất chợ","Vì nó đắt tiền nhất","Vì bố mua tặng"]],
  ["Câu văn có dùng biện pháp nhân hoá là:","Chiếc đèn như đang mỉm cười cùng em.",["Bố chẻ giúp em mấy nan tre mỏng.","Tờ giấy đỏ cứ trơn tuột.","Em gắn thêm một chiếc cán dài."]],
  ["Từ nào dưới đây là tính từ?","kiên nhẫn",["nan tre","dán","ngôi sao"]]]},
 {ti:"Bức tranh lá khô",tx:`Giờ Mĩ thuật, cô cho cả lớp tự chọn cách làm tranh. Ly không có nhiều bút màu, bạn bèn nghĩ ra một cách khác. Chiều hôm trước, Ly đã nhặt một túi lá khô dưới gốc cây bàng và cây phượng.
Ly xếp những chiếc lá bàng đỏ au thành mái nhà, lá phượng li ti thành bãi cỏ, mấy cánh hoa giấy hồng thành đàn bướm đang bay. Bạn cẩn thận dán từng chiếc lá lên tờ bìa. Chẳng mấy chốc, một ngôi nhà nhỏ giữa vườn hoa đã hiện ra.
Cả lớp xúm lại xem. Cô giáo khen: “Ly đã biến những chiếc lá bình thường thành một bức tranh thật sinh động. Sáng tạo là như thế đấy!” Ly đỏ mặt, sung sướng. Bức tranh lá khô được treo ở góc học tập của lớp.`,
 qs:[["Vì sao Ly nghĩ ra cách làm tranh bằng lá khô?","Vì Ly không có nhiều bút màu",["Vì cô giáo bắt buộc","Vì Ly không thích vẽ","Vì lá khô có sẵn trong lớp"]],
  ["Ly dùng lá bàng để làm gì trong tranh?","Làm mái nhà",["Làm bãi cỏ","Làm đàn bướm","Làm ông mặt trời"]],
  ["Cô giáo khen bức tranh của Ly thế nào?","Sinh động, sáng tạo",["Có nhiều màu sắc đắt tiền","Giống hệt ảnh chụp","Làm nhanh nhất lớp"]],
  ["Trong cụm từ «những chiếc lá bàng đỏ au», tính từ là:","đỏ au",["lá bàng","những","chiếc"]],
  ["Từ nào dưới đây là động từ?","nhặt",["tờ bìa","sinh động","li ti"]]]}],
4:[{ti:"Ước mơ của Sùng",tx:`Sùng sống ở một bản nhỏ trên núi cao. Năm ngoái, bà của Sùng bị ốm nặng. Bố phải cõng bà đi bộ hơn hai tiếng đồng hồ mới đến trạm y tế. Ở đó, cô bác sĩ trẻ đã tận tình chăm sóc bà suốt mấy ngày liền. Khi bà khỏi bệnh, Sùng nắm tay cô bác sĩ, nói nhỏ: “Lớn lên cháu cũng muốn làm bác sĩ như cô.”
Từ đó, Sùng học hành chăm chỉ hơn. Tối nào cậu cũng ngồi bên ngọn đèn đọc sách. Sùng mơ một ngày sẽ có trạm y tế ngay giữa bản, để không ai phải đi xa khi ốm đau.
Cô giáo nghe Sùng kể, xoa đầu cậu: “Ước mơ của em đẹp lắm. Muốn ước mơ thành sự thật, em hãy cố gắng từng ngày nhé!”`,
 qs:[["Vì sao Sùng mơ ước trở thành bác sĩ?","Vì Sùng cảm phục cô bác sĩ đã chữa bệnh cho bà",["Vì bố bắt Sùng làm bác sĩ","Vì Sùng thích mặc áo trắng","Vì bác sĩ không phải đi học"]],
  ["Sùng đã làm gì để thực hiện ước mơ?","Học hành chăm chỉ hơn",["Bỏ học đi làm","Chỉ mải chơi","Chuyển ra thành phố"]],
  ["Sùng mong điều gì cho bản của mình?","Có trạm y tế ngay giữa bản",["Có chợ thật lớn","Có sân bóng","Có nhiều ô tô"]],
  ["Từ nào dưới đây là tính từ?","tận tình",["bác sĩ","chăm sóc","trạm y tế"]],
  ["Từ «chăm chỉ» trong bài thuộc từ loại nào?","tính từ",["danh từ","động từ","danh từ riêng"]]]},
 {ti:"Cánh diều ước mơ",tx:`Chiều nào, bọn trẻ trong xóm cũng rủ nhau lên đồi thả diều. Cánh diều của Vũ màu xanh như bầu trời, đuôi dài thướt tha. Gió thổi mạnh, cánh diều vút lên cao, cao mãi.
Vũ ngửa cổ nhìn theo, hỏi bạn:
– Nếu được ước, cậu sẽ ước gì?
Khánh nheo mắt suy nghĩ rồi đáp:
– Tớ ước làm phi công, được bay cao hơn cả cánh diều này.
– Còn tớ muốn làm kĩ sư, xây những cây cầu thật dài qua sông. – Vũ nói.
Hai bạn cười vang. Cánh diều vẫn lơ lửng trên trời như đang mang ước mơ của các bạn bay đi thật xa.`,
 qs:[["Cánh diều của Vũ có đặc điểm gì?","Màu xanh, đuôi dài",["Màu đỏ, đuôi ngắn","Hình con bướm vàng","Rất nhỏ và nặng"]],
  ["Khánh ước mơ làm nghề gì?","Phi công",["Kĩ sư","Bác sĩ","Giáo viên"]],
  ["Vũ muốn làm gì khi lớn lên?","Làm kĩ sư xây cầu",["Làm phi công","Làm nông dân","Làm ca sĩ"]],
  ["Dấu gạch ngang ở đầu dòng «– Nếu được ước, cậu sẽ ước gì?» dùng để:","Đánh dấu lời nói của nhân vật",["Đánh dấu các ý liệt kê","Nối các từ ngữ trong một liên danh","Đánh dấu phần chú thích"]],
  ["Từ nào dưới đây là tính từ?","thướt tha",["cánh diều","thả","bầu trời"]]]}],
5:[{ti:"Chiếc khăn len của bà",tx:`Mùa đông năm nay lạnh hơn mọi năm. Sáng nào sương cũng phủ trắng các mái nhà. Bà ngoại ngồi bên bếp lửa, đôi tay gầy guộc thoăn thoắt đan len. Em hỏi bà đan gì, bà chỉ cười hiền: “Bí mật!”
Mấy hôm sau, đúng ngày sinh nhật em, bà đưa cho em một chiếc khăn len màu đỏ. Chiếc khăn mềm mại và ấm áp. Em quàng khăn lên cổ, thấy như có vòng tay của bà ôm lấy mình.
Em biết mắt bà đã yếu, mỗi mũi đan là bao nhiêu công sức. Em ôm chầm lấy bà, nói khẽ: “Cháu yêu bà nhiều lắm!” Từ đó, mùa đông nào em cũng quàng chiếc khăn ấy đến trường. Chiếc khăn đã cũ nhưng tình thương của bà thì vẫn còn nguyên.`,
 qs:[["Bà ngoại đan khăn len để làm gì?","Tặng em vào ngày sinh nhật",["Bán ở chợ phiên","Tặng cô giáo","Để bà quàng"]],
  ["Khi quàng khăn, em cảm thấy thế nào?","Như có vòng tay của bà ôm lấy mình",["Thấy khăn quá chật","Thấy ngứa cổ","Thấy không thích màu đỏ"]],
  ["Chi tiết nào cho thấy em rất quý chiếc khăn?","Mùa đông nào em cũng quàng khăn ấy đến trường",["Em cất khăn vào tủ","Em tặng khăn cho bạn","Em đổi khăn lấy đồ chơi"]],
  ["Chủ ngữ của câu «Chiếc khăn mềm mại và ấm áp.» là:","Chiếc khăn",["mềm mại và ấm áp","ấm áp","Chiếc khăn mềm mại"]],
  ["Câu «Cháu yêu bà nhiều lắm!» là:","câu cảm",["câu hỏi","câu kể","câu khiến"]]]},
 {ti:"Người bạn mới",tx:`Đầu học kì hai, lớp em có thêm một bạn mới tên là Mỷ. Nhà Mỷ vừa chuyển từ bản bên kia núi đến. Mỷ nói tiếng phổ thông còn chưa sõi nên rất ít khi phát biểu. Giờ ra chơi, bạn thường đứng một mình bên gốc cây.
Thấy vậy, Linh rủ mấy bạn cùng đến làm quen. Linh dạy Mỷ chơi ô ăn quan, còn Mỷ dạy cả nhóm cách tết vòng tay bằng sợi lanh. Những buổi chiều, Linh kèm Mỷ đọc bài, chỗ nào khó, hai bạn cùng tra từ điển.
Chỉ một tháng sau, Mỷ đã tự tin giơ tay phát biểu. Cô giáo khen cả lớp biết yêu thương, giúp đỡ bạn. Còn Mỷ thì nói nhỏ với Linh: “Ở lớp mình, tớ thấy như ở nhà vậy.”`,
 qs:[["Lúc mới đến lớp, Mỷ thế nào?","Ít phát biểu, hay đứng một mình",["Nói rất nhiều","Hay trêu bạn","Luôn đi học muộn"]],
  ["Mỷ dạy các bạn điều gì?","Cách tết vòng tay bằng sợi lanh",["Chơi ô ăn quan","Tra từ điển","Đọc bài"]],
  ["Câu nói cuối bài của Mỷ cho thấy điều gì?","Mỷ thấy được yêu thương, gần gũi như ở nhà",["Mỷ muốn về nhà","Mỷ không thích lớp mới","Mỷ nhớ bản cũ"]],
  ["Vị ngữ của câu «Linh dạy Mỷ chơi ô ăn quan.» là:","dạy Mỷ chơi ô ăn quan",["Linh","Linh dạy","chơi ô ăn quan"]],
  ["Trong câu «Cô giáo khen cả lớp.», bộ phận trả lời câu hỏi Ai? là:","Cô giáo",["khen","cả lớp","khen cả lớp"]]]}],
6:[{ti:"Lời ông dặn",tx:`Ngày mùng mười tháng Ba âm lịch, ông đưa em đi dự lễ dâng hương ở nhà văn hoá xã. Trên bàn thờ, khói hương toả nghi ngút. Ông kể: “Ngày này là ngày giỗ Tổ Hùng Vương. Các vua Hùng có công dựng nước, nên con cháu đời đời phải nhớ ơn.”
Trên đường về, ông dắt em qua con mương dẫn nước vào ruộng bậc thang. Ông bảo con mương do các cụ ngày trước đào bằng tay, mất mấy mùa mới xong. Nhờ có con mương, ruộng bậc thang của cả bản mới đủ nước cấy lúa.
Em chợt hiểu vì sao ông hay nhắc câu “Ăn quả nhớ kẻ trồng cây”. Em tự hứa sẽ chăm học, giữ gìn những gì ông bà, tổ tiên đã để lại.`,
 qs:[["Ngày giỗ Tổ Hùng Vương là ngày nào?","Mùng mười tháng Ba âm lịch",["Mùng một Tết","Rằm tháng Tám","Mùng hai tháng Chín"]],
  ["Con mương dẫn nước được làm ra như thế nào?","Các cụ ngày trước đào bằng tay, mất mấy mùa",["Máy xúc đào trong một ngày","Nước suối tự chảy thành","Bố em đào năm ngoái"]],
  ["Câu «Ăn quả nhớ kẻ trồng cây» khuyên chúng ta điều gì?","Biết ơn người đã làm ra những điều tốt đẹp cho mình",["Chỉ nên ăn quả chín","Phải trồng thật nhiều cây","Không được ăn quả của người khác"]],
  ["Trạng ngữ «Nhờ có con mương» trong bài chỉ:","nguyên nhân",["thời gian","nơi chốn","mục đích"]],
  ["Chủ ngữ của câu «Trên bàn thờ, khói hương toả nghi ngút.» là:","khói hương",["Trên bàn thờ","toả nghi ngút","nghi ngút"]]]},
 {ti:"Thăm nghĩa trang liệt sĩ",tx:`Nhân ngày Thương binh – Liệt sĩ 27 tháng 7, Liên đội trường em tổ chức đi viếng nghĩa trang liệt sĩ của xã. Để chuẩn bị, chúng em đã làm những bông hoa giấy trắng. Sáng sớm, cả đoàn đã có mặt ở cổng nghĩa trang.
Nghĩa trang nằm trên một quả đồi lộng gió. Những hàng bia mộ thẳng tắp, phía sau là rừng thông xanh rì. Cô Tổng phụ trách kể cho chúng em nghe về những người chiến sĩ đã ngã xuống để bảo vệ quê hương. Có những người khi hi sinh mới mười tám, đôi mươi.
Chúng em xếp hàng, lặng lẽ thắp từng nén hương. Em đặt bông hoa trắng lên một ngôi mộ không có tên và thầm nói: “Chúng cháu xin cảm ơn các chú.” Gió thổi qua rừng thông nghe như tiếng ai đang hát.`,
 qs:[["Liên đội đi viếng nghĩa trang liệt sĩ vào dịp nào?","Ngày Thương binh – Liệt sĩ 27 tháng 7",["Ngày Nhà giáo Việt Nam","Tết Trung thu","Ngày Quốc tế Thiếu nhi"]],
  ["Để chuẩn bị, các bạn đã làm gì?","Làm những bông hoa giấy trắng",["Mua bánh kẹo","Tập văn nghệ","Trồng rừng thông"]],
  ["Việc làm của các bạn thể hiện điều gì?","Lòng biết ơn các anh hùng liệt sĩ",["Thích đi chơi xa","Muốn được khen thưởng","Tò mò về nghĩa trang"]],
  ["Trạng ngữ «Để chuẩn bị» trong bài chỉ:","mục đích",["nguyên nhân","thời gian","nơi chốn"]],
  ["Câu có trạng ngữ chỉ thời gian là:","Sáng sớm, cả đoàn đã có mặt ở cổng nghĩa trang.",["Nghĩa trang nằm trên một quả đồi lộng gió.","Chúng em xếp hàng, lặng lẽ thắp từng nén hương.","Những hàng bia mộ thẳng tắp."]]]}],
7:[{ti:"Mùa hoa tam giác mạch",tx:`Quê em ở vùng cao nguyên đá. Cuối thu, khi gió heo may bắt đầu se lạnh, những cánh đồng tam giác mạch nở rộ. Hoa nhỏ li ti, lúc mới nở màu trắng, sau chuyển sang hồng phớt rồi tím biếc. Cả thung lũng như được phủ một tấm thảm khổng lồ nhiều màu.
Du khách khắp nơi tìm về ngắm hoa, chụp ảnh. Bà em bảo ngày xưa người ta trồng tam giác mạch để lấy hạt làm bánh, vì đất đá khô cằn, ít trồng được lúa. Bánh tam giác mạch (bánh làm từ bột hạt tam giác mạch) có vị bùi bùi, thơm thơm.
Bằng đôi bàn tay chăm chỉ, người dân quê em đã biến những sườn đồi đá thành vườn hoa. Em tự hào khoe với bạn bè: “Quê mình đẹp nhất vào mùa hoa đấy!”`,
 qs:[["Hoa tam giác mạch nở vào mùa nào?","Cuối thu",["Đầu xuân","Giữa hè","Cuối xuân"]],
  ["Màu hoa tam giác mạch thay đổi thế nào?","Trắng, rồi hồng phớt, rồi tím biếc",["Đỏ rồi vàng","Lúc nào cũng màu trắng","Xanh rồi tím"]],
  ["Ngày xưa, người dân trồng tam giác mạch để làm gì?","Lấy hạt làm bánh",["Để bán hoa","Để làm thuốc","Làm thức ăn cho trâu"]],
  ["Phần trong dấu ngoặc đơn ở câu nói về bánh tam giác mạch dùng để:","Giải thích thêm về bánh tam giác mạch",["Đánh dấu lời nói của nhân vật","Đánh dấu tên tác phẩm","Liệt kê các loại bánh"]],
  ["Trạng ngữ «Bằng đôi bàn tay chăm chỉ» chỉ:","phương tiện",["thời gian","nơi chốn","nguyên nhân"]]]},
 {ti:"Chợ phiên",tx:`Chủ nhật này là phiên chợ của xã. Từ tờ mờ sáng, người các bản đã gùi hàng đi chợ. Những bộ váy áo sặc sỡ của các cô gái làm con đường như bừng sáng.
Chợ họp ở một bãi đất rộng dưới chân núi. Nào là rau cải ngồng, măng rừng, mật ong, nào là gà, lợn, những tấm thổ cẩm rực rỡ. Bà con gặp nhau, chuyện trò rôm rả. Mẹ dắt em đi khắp chợ, mua cho em một chiếc vòng bạc nhỏ.
Lúc ra về, mẹ hỏi: “Con thích nhất điều gì ở chợ phiên?”. Em nghĩ một lúc rồi đáp: “Con thích nhất lúc mọi người gặp nhau, cười nói vui vẻ ạ.” Mẹ mỉm cười. Với người vùng cao, chợ phiên không chỉ để mua bán mà còn là nơi gặp gỡ, sẻ chia.`,
 qs:[["Chợ phiên họp ở đâu?","Bãi đất rộng dưới chân núi",["Trong nhà văn hoá","Bên bờ biển","Giữa thành phố"]],
  ["Mẹ mua cho em món gì?","Một chiếc vòng bạc nhỏ",["Một tấm thổ cẩm","Một con gà","Một hũ mật ong"]],
  ["Với người vùng cao, chợ phiên có ý nghĩa gì?","Vừa để mua bán, vừa là nơi gặp gỡ, sẻ chia",["Chỉ để mua bán","Chỉ để chụp ảnh","Chỉ để thi hát"]],
  ["Dấu ngoặc kép trong câu «Mẹ hỏi: “Con thích nhất điều gì ở chợ phiên?”» dùng để:","Đánh dấu lời nói trực tiếp của nhân vật",["Đánh dấu phần chú thích","Nối các từ ngữ trong một liên danh","Đánh dấu các ý liệt kê"]],
  ["Trạng ngữ chỉ thời gian trong câu «Từ tờ mờ sáng, người các bản đã gùi hàng đi chợ.» là:","Từ tờ mờ sáng",["người các bản","gùi hàng đi chợ","đi chợ"]]]}],
8:[{ti:"Những chú rùa biển",tx:`Hè vừa rồi, em được theo bố ra đảo thăm chú Hải, một cán bộ bảo vệ rùa biển. Đêm ấy, trăng sáng vằng vặc. Chú dẫn em ra bãi cát, chỉ cho em xem một chú rùa mẹ đang đào hố đẻ trứng. Rùa mẹ to bằng cái nong, bò chậm chạp trên cát. Chú dặn em phải thật im lặng và không được soi đèn vào rùa.
Chú Hải kể: “Mỗi năm, rùa mẹ bơi hàng nghìn ki-lô-mét để trở về đúng bãi biển nơi nó được sinh ra. Nhưng rác thải nhựa đang làm nhiều chú rùa chết vì tưởng túi ni lông là sứa.”
Sáng hôm sau, em cùng các cô chú nhặt rác trên bãi biển. Em tự nhủ: về nhà, mình sẽ dùng ít túi ni lông hơn, để biển xanh mãi là ngôi nhà bình yên của rùa.`,
 qs:[["Chú Hải làm công việc gì?","Bảo vệ rùa biển",["Đánh cá","Lái tàu","Dạy học"]],
  ["Khi xem rùa đẻ trứng, chú Hải dặn em điều gì?","Phải thật im lặng, không soi đèn vào rùa",["Phải chạm vào rùa","Phải chụp thật nhiều ảnh","Phải lấy trứng rùa mang về"]],
  ["Điều gì đang đe doạ những chú rùa biển?","Rác thải nhựa, túi ni lông",["Trăng quá sáng","Cát quá nóng","Sóng quá nhỏ"]],
  ["Từ có nghĩa trái ngược với «chậm chạp» là:","nhanh nhẹn",["từ từ","chậm rãi","thong thả"]],
  ["Dấu hai chấm trong câu «Chú Hải kể: “Mỗi năm, …”» dùng để:","Báo hiệu lời nói của nhân vật",["Kết thúc câu","Ngăn cách các từ cùng loại","Đánh dấu câu hỏi"]]]},
 {ti:"Lá thư gửi bạn phương xa",tx:`Tuyên Quang, ngày 2 tháng 6
Bạn Ka-ri thân mến!
Mình là Dua, học sinh lớp 4 ở một trường vùng cao của Việt Nam. Cô giáo cho lớp mình viết thư kết bạn với các bạn nhỏ ở nước khác, và mình được nhận địa chỉ của bạn.
Quê mình có những ngọn núi cao, mùa xuân hoa đào, hoa mận nở trắng sườn đồi. Ở đây, mọi người sống hiền hoà, yêu thương nhau. Cô giáo kể ngày xưa đất nước mình từng có chiến tranh, nhiều bạn nhỏ không được đến trường. Bây giờ, chúng mình được học hành, vui chơi trong hoà bình. Mình mong ở nơi bạn sống, các bạn nhỏ cũng được bình yên như thế.
Bạn kể cho mình nghe về quê hương bạn nhé! Mình sẽ gửi tặng bạn một chiếc vòng tết bằng chỉ màu.
Bạn mới của bạn, Dua`,
 qs:[["Dua viết thư cho Ka-ri để làm gì?","Để kết bạn",["Để xin quà","Để mời đi du lịch","Để hỏi bài tập"]],
  ["Dua kể gì về quê hương mình?","Núi cao, hoa đào, hoa mận nở, mọi người sống hiền hoà",["Có biển rộng, nhiều tàu thuyền","Có nhiều nhà cao tầng","Có tuyết rơi quanh năm"]],
  ["Dua mong điều gì cho các bạn nhỏ ở nơi Ka-ri sống?","Được sống bình yên",["Được nghỉ học","Được đi chơi xa","Được nhiều đồ chơi"]],
  ["Từ có nghĩa trái ngược với «chiến tranh» là:","hoà bình",["xung đột","đánh nhau","giặc giã"]],
  ["Câu «Bạn kể cho mình nghe về quê hương bạn nhé!» là:","câu khiến (lời đề nghị)",["câu hỏi","câu kể","câu chưa trọn ý"]]]}]
};

/* ---------- ĐỌC HIỂU: thêm 2 bài mỗi chủ điểm (bài viết mới để ôn tập) ---------- */
[
[1,{ti:"Đôi bàn tay của mẹ",tx:`Mẹ em không có đôi bàn tay mềm mại như các cô trên ti vi. Bàn tay mẹ chai sạn vì cầm cuốc lên nương, vì gùi ngô, gánh nước. Ngón tay mẹ có nhiều vết xước nhỏ do kim chỉ khi mẹ thêu váy.
Thế nhưng, đôi bàn tay ấy làm được bao nhiêu điều kì diệu. Bàn tay mẹ nhóm bếp lửa hồng mỗi sáng. Bàn tay mẹ khâu lại chiếc áo rách của em, thêu lên tấm vải những bông hoa rực rỡ. Đêm em sốt, bàn tay mẹ đặt lên trán em, mát rượi.
Có lần bạn em hỏi: “Sao tay mẹ cậu thô ráp thế?”. Em mỉm cười: “Vì tay mẹ tớ làm ra mọi thứ trong nhà mình đấy.”`,
 qs:[["Vì sao bàn tay mẹ chai sạn?","Vì mẹ làm nương, gùi ngô, gánh nước",["Vì mẹ hay chơi thể thao","Vì mẹ bị bỏng","Vì mẹ ít làm việc"]],
  ["Bàn tay mẹ có vết xước nhỏ là do đâu?","Do kim chỉ khi thêu váy",["Do mèo cào","Do ngã xe","Do hái chè"]],
  ["Câu trả lời của bạn nhỏ cho thấy điều gì?","Bạn nhỏ tự hào và biết ơn đôi bàn tay của mẹ",["Bạn nhỏ xấu hổ về mẹ","Bạn nhỏ giận bạn mình","Bạn nhỏ muốn mẹ nghỉ làm"]],
  ["Danh từ chỉ đồ vật có trong bài là:","chiếc áo",["chai sạn","nhóm","rực rỡ"]],
  ["Trong câu «Bàn tay mẹ nhóm bếp lửa hồng mỗi sáng.», danh từ chỉ thời gian là:","sáng",["bàn tay","nhóm","hồng"]]]}],
[1,{ti:"Bạn Nhím lớp em",tx:`Lớp em ai cũng gọi bạn Khải là “Nhím” vì mái tóc cắt ngắn dựng đứng của bạn. Nhím ít nói, hay ngồi bàn cuối, nhiều bạn còn nghĩ Nhím khó gần.
Một hôm, chiếc đồng hồ treo tường của lớp bị chết. Cô giáo định mang đi sửa thì Nhím rụt rè xin xem thử. Bạn mượn chiếc tua vít nhỏ, tháo nắp sau, lau sạch bụi, chỉnh lại viên pin. Chỉ một lát sau, kim giây lại chạy tích tắc. Cả lớp ồ lên thích thú.
Từ hôm đó, các bạn hay rủ Nhím cùng làm đồ chơi. Nhím chỉ cho cả nhóm cách làm chiếc xe chạy bằng dây chun. Hoá ra, người bạn ít nói ấy lại có đôi tay khéo léo và một tấm lòng rất tốt.`,
 qs:[["Vì sao các bạn gọi Khải là “Nhím”?","Vì mái tóc ngắn dựng đứng",["Vì Khải thích nuôi nhím","Vì Khải hay cáu","Vì Khải chạy nhanh"]],
  ["Khải đã làm gì giúp lớp?","Sửa chiếc đồng hồ treo tường",["Lau bảng","Trang trí lớp","Sửa bàn ghế"]],
  ["Câu chuyện cho em hiểu điều gì?","Không nên đánh giá bạn chỉ qua vẻ bề ngoài",["Người ít nói thì không giỏi","Chỉ nên chơi với bạn nói nhiều","Không nên sửa đồ vật"]],
  ["Danh từ riêng có trong bài là:","Khải",["đồng hồ","tua vít","lớp"]],
  ["Trong câu «Bạn mượn chiếc tua vít nhỏ.», danh từ là:","tua vít",["mượn","nhỏ","chiếc"]]]}],
[2,{ti:"Đêm ngắm sao",tx:`Tối hôm ấy, trời quang mây. Bố trải tấm chiếu ra sân rồi gọi em: “Ra đây, bố con mình ngắm sao!”. Em nằm cạnh bố, ngước nhìn bầu trời đầy sao lấp lánh.
Bố chỉ cho em một dải sáng mờ vắt ngang trời: “Đó là dải Ngân Hà, có hàng tỉ ngôi sao đấy.” Rồi bố chỉ ngôi sao sáng nhất phía tây, bảo đó không phải ngôi sao mà là sao Kim, một hành tinh giống Trái Đất của chúng ta. Em tròn mắt ngạc nhiên.
Bỗng một vệt sáng vụt qua bầu trời. Em reo lên. Bố cười: “Sao băng đấy, con ước đi!”. Em nhắm mắt ước sau này sẽ được bay vào vũ trụ. Đêm ấy, em mơ thấy mình đang lái tàu giữa những vì sao.`,
 qs:[["Bố và em ngắm sao ở đâu?","Ngoài sân nhà",["Trên nóc nhà","Trong lớp học","Ở bờ biển"]],
  ["Dải sáng mờ vắt ngang trời là gì?","Dải Ngân Hà",["Cầu vồng","Sao băng","Mây trắng"]],
  ["Khi thấy sao băng, bạn nhỏ ước điều gì?","Được bay vào vũ trụ",["Có nhiều đồ chơi","Được đi chơi xa","Được điểm mười"]],
  ["Trong câu «Em nằm cạnh bố, ngước nhìn bầu trời.», động từ là:","ngước nhìn",["bố","bầu trời","cạnh"]],
  ["Trong câu «Bố chỉ cho em một dải sáng mờ.», động từ là:","chỉ",["bố","dải sáng","mờ"]]]}],
[2,{ti:"Chuyến tham quan xưởng gốm",tx:`Cuối tuần, lớp em được đến thăm một xưởng làm gốm. Bác thợ già đặt một cục đất sét lên chiếc bàn xoay. Chân bác đạp đều, bàn xoay quay tít. Đôi tay bác vuốt nhẹ, cục đất sét vươn lên thành chiếc bình cao cổ chỉ trong chớp mắt.
Bác cho mỗi bạn một nắm đất để tự nặn. Em nặn một chú trâu, nhưng sừng trâu cứ gãy mãi. Bác chỉ em nhúng tay vào nước rồi miết thật nhẹ. Lần này, chú trâu đứng vững trên bàn.
Bác kể đồ gốm phải được phơi khô rồi nung trong lò thật nóng mới cứng chắc. Trước khi về, mỗi bạn được ghi tên vào sản phẩm của mình để tuần sau bác nung xong sẽ gửi đến trường. Em háo hức chờ ngày nhận chú trâu đầu tiên do mình làm ra.`,
 qs:[["Bác thợ dùng gì để làm chiếc bình?","Đất sét và bàn xoay",["Gỗ và dao","Nhựa và khuôn","Giấy và hồ dán"]],
  ["Khi sừng trâu bị gãy, bác chỉ em làm gì?","Nhúng tay vào nước rồi miết thật nhẹ",["Dán bằng băng dính","Bỏ đi nặn con khác","Phơi nắng thật lâu"]],
  ["Vì sao đồ gốm cần nung trong lò?","Để cứng chắc",["Để có mùi thơm","Để nhẹ hơn","Để đổi màu xanh"]],
  ["Từ nào dưới đây là động từ chỉ hoạt động?","nặn",["háo hức","đất sét","cao"]],
  ["Trong câu «Em nặn một chú trâu.», động từ là:","nặn",["em","chú trâu","một"]]]}],
[3,{ti:"Cây bút chì biết kể chuyện",tx:`Trên bàn học của Minh có một cây bút chì nhỏ. Bút chì đã ngắn đi nhiều, đầu bút mòn vẹt. Một tối, Minh nghe thấy bút chì thủ thỉ: “Cậu có nhớ tớ đã cùng cậu vẽ bao nhiêu bức tranh không?”
Bút chì kể nó đã vẽ ngôi nhà sàn có khói bếp bay lên, vẽ đàn trâu đi trên bờ ruộng, vẽ cả khuôn mặt cười của mẹ. Mỗi lần được gọt, nó lại ngắn đi một chút, nhưng nó vui vì mỗi nét vẽ là một điều đẹp đẽ.
Minh giật mình tỉnh dậy, hoá ra đó là giấc mơ. Cậu cầm cây bút chì lên, cẩn thận cất vào hộp. Từ hôm ấy, Minh giữ gìn đồ dùng học tập cẩn thận hơn và dùng bút chì đến tận khúc cuối cùng.`,
 qs:[["Cây bút chì của Minh trông thế nào?","Ngắn, đầu bút mòn vẹt",["Dài và mới","Bị gãy đôi","Có nhiều màu"]],
  ["Bút chì đã cùng Minh vẽ những gì?","Ngôi nhà sàn, đàn trâu, khuôn mặt cười của mẹ",["Ô tô và máy bay","Biển và tàu thuyền","Rô-bốt và tên lửa"]],
  ["Sau giấc mơ, Minh thay đổi thế nào?","Giữ gìn đồ dùng học tập cẩn thận hơn",["Vứt bút chì đi","Không vẽ nữa","Mua thật nhiều bút mới"]],
  ["Câu văn có dùng biện pháp nhân hoá là:","Một tối, Minh nghe thấy bút chì thủ thỉ.",["Trên bàn học của Minh có một cây bút chì nhỏ.","Đầu bút mòn vẹt.","Minh giật mình tỉnh dậy."]],
  ["Từ nào dưới đây là tính từ?","đẹp đẽ",["bút chì","gọt","ngôi nhà"]]]}],
[3,{ti:"Ngày hội sáng tạo",tx:`Trường em tổ chức ngày hội “Đồ dùng từ vật cũ”. Lớp em quyết tâm làm một chiếc đèn ngủ từ vỏ chai nhựa. Bạn Hà cắt chai thành những dải nhỏ, uốn cong như cánh hoa. Bạn Phong sơn các cánh hoa màu vàng và hồng. Em xin bố một bóng đèn nhỏ chạy bằng pin.
Lúc đầu, cánh hoa cứ bung ra, không chịu đứng yên. Cả nhóm loay hoay mãi. Rồi Hà nghĩ ra cách dùng dây thép mảnh buộc các cánh lại. Chiếc đèn hình bông sen dần hiện ra.
Hôm trưng bày, khi bóng đèn bật sáng, bông sen toả ánh sáng dịu dàng. Thầy hiệu trưởng khen lớp em vừa khéo tay vừa biết bảo vệ môi trường. Cả nhóm vui sướng ôm nhau nhảy cẫng lên.`,
 qs:[["Lớp em làm sản phẩm gì cho ngày hội?","Chiếc đèn ngủ từ vỏ chai nhựa",["Con diều giấy","Chiếc túi vải","Bình hoa bằng gốm"]],
  ["Khi cánh hoa cứ bung ra, nhóm đã làm gì?","Dùng dây thép mảnh buộc các cánh lại",["Bỏ cuộc","Mua đèn mới","Nhờ thầy làm hộ"]],
  ["Thầy hiệu trưởng khen lớp em điều gì?","Khéo tay và biết bảo vệ môi trường",["Hát hay nhất trường","Làm nhanh nhất","Có nhiều tiền"]],
  ["Từ nào dưới đây là tính từ?","dịu dàng",["chai nhựa","uốn","bóng đèn"]],
  ["Trong câu «Bạn Phong sơn các cánh hoa màu vàng và hồng.», các tính từ là:","vàng, hồng",["sơn, cánh hoa","Phong, sơn","cánh hoa, màu"]]]}],
[4,{ti:"Cô bé muốn làm cô giáo",tx:`Chiều nào đi học về, Pà cũng xếp mấy chiếc ghế gỗ thành hàng ngay ngắn. Mấy đứa em ngồi ngoan trên ghế, còn Pà cầm que gỗ chỉ lên tấm bảng nhỏ bố làm cho. Pà dạy các em đọc chữ, đếm số, hát bài hát cô dạy ở trường.
Có hôm thằng Sính không chịu học, chạy ra sân. Pà không quát mà kể cho em nghe chuyện con thỏ chăm chỉ. Sính nghe xong, tự quay về chỗ ngồi.
Mẹ đứng ở cửa nhìn, khẽ hỏi: “Lớn lên con muốn làm gì?”. Pà đáp ngay: “Con muốn làm cô giáo, về dạy học ở bản mình.” Mẹ xoa đầu Pà, đôi mắt mẹ ánh lên niềm vui.`,
 qs:[["Pà thường chơi trò gì sau giờ học?","Làm cô giáo dạy các em",["Thả diều","Nhảy dây","Đá cầu"]],
  ["Khi Sính không chịu học, Pà đã làm gì?","Kể cho em nghe một câu chuyện",["Quát em thật to","Mách mẹ","Cho em nghỉ luôn"]],
  ["Ước mơ của Pà là gì?","Làm cô giáo dạy học ở bản",["Làm bác sĩ","Làm ca sĩ","Làm phi công"]],
  ["Từ nào dưới đây là tính từ?","ngay ngắn",["ghế gỗ","dạy","tấm bảng"]],
  ["Từ «chăm chỉ» trong cụm «con thỏ chăm chỉ» là:","tính từ",["danh từ","động từ","danh từ riêng"]]]}],
[4,{ti:"Cuộc trò chuyện về ước mơ",tx:`Giờ sinh hoạt lớp, cô giáo hỏi về ước mơ của mỗi bạn. Cả lớp nhao nhao giơ tay.
– Em muốn làm kĩ sư nông nghiệp để giúp bản em trồng nhiều lúa hơn ạ! – Tú nói.
– Còn em muốn làm hoạ sĩ, vẽ thật nhiều tranh về quê hương. – Lan tiếp lời.
Cô mỉm cười rồi viết lên bảng ba điều cần có để ước mơ thành sự thật:
– chăm chỉ học tập;
– rèn luyện sức khoẻ;
– không bỏ cuộc khi gặp khó khăn.
Cô nói: “Ước mơ giống như hạt giống. Các em phải chăm sóc mỗi ngày thì nó mới lớn lên được.” Cả lớp lặng đi một lúc, rồi ai nấy đều cầm bút ghi lại lời cô vào sổ tay.`,
 qs:[["Tú mơ ước làm nghề gì?","Kĩ sư nông nghiệp",["Hoạ sĩ","Giáo viên","Bác sĩ"]],
  ["Cô giáo so sánh ước mơ với gì?","Hạt giống",["Ngôi sao","Cánh diều","Dòng sông"]],
  ["Theo cô giáo, điều nào KHÔNG nằm trong ba điều cần có?","Chờ người khác giúp",["Chăm chỉ học tập","Rèn luyện sức khoẻ","Không bỏ cuộc khi gặp khó khăn"]],
  ["Dấu gạch ngang ở đầu dòng «– chăm chỉ học tập;» dùng để:","Đánh dấu các ý liệt kê",["Đánh dấu lời nói của nhân vật","Nối các từ ngữ trong một liên danh","Đánh dấu phần chú thích"]],
  ["Dấu gạch ngang ở đầu dòng «– Em muốn làm kĩ sư nông nghiệp…» dùng để:","Đánh dấu lời nói của nhân vật",["Đánh dấu các ý liệt kê","Nối các từ ngữ trong một liên danh","Đánh dấu phần chú thích"]]]}],
[5,{ti:"Bát cháo hành",tx:`Hôm ấy bố đi làm xa, mẹ bị cảm, nằm trên giường mệt lả. Chị Mai mới học lớp Bốn nhưng đã biết lo cho mẹ. Chị vo một nắm gạo, bắc nồi lên bếp nấu cháo. Chị nhớ lời bà dặn: cháo hành phải thật nóng, thêm chút gừng cho ấm bụng.
Em Bin cũng không chịu ngồi yên. Bin rót cốc nước ấm mang đến cho mẹ, rồi lấy chiếc khăn nhỏ lau mồ hôi trên trán mẹ.
Bát cháo hành nóng hổi được đặt bên giường. Mẹ ăn từng thìa, mồ hôi toát ra. Mẹ nhìn hai chị em, giọng nghẹn ngào: “Các con của mẹ lớn thật rồi!”. Chiều hôm đó, mẹ đã ngồi dậy được và cười rất tươi.`,
 qs:[["Vì sao chị Mai phải nấu cháo?","Vì mẹ bị cảm, bố đi làm xa",["Vì chị đói bụng","Vì cô giáo giao bài","Vì nhà có khách"]],
  ["Bin đã làm gì để chăm sóc mẹ?","Rót nước ấm, lau mồ hôi cho mẹ",["Nấu cháo","Đi mua thuốc","Gọi bác sĩ"]],
  ["Câu «Các con của mẹ lớn thật rồi!» thể hiện cảm xúc gì của mẹ?","Xúc động, vui mừng",["Tức giận","Lo sợ","Buồn chán"]],
  ["Chủ ngữ của câu «Bát cháo hành nóng hổi được đặt bên giường.» là:","Bát cháo hành nóng hổi",["được đặt bên giường","Bát cháo","bên giường"]],
  ["Câu «Chiều hôm đó, mẹ đã ngồi dậy được.» là:","câu kể",["câu hỏi","câu cảm","câu khiến"]]]}],
[5,{ti:"Chú chó Mực",tx:`Nhà em có chú chó tên là Mực. Mực có bộ lông đen tuyền, đôi mắt tròn xoe. Sáng nào Mực cũng theo em ra đầu dốc rồi đứng nhìn theo cho đến khi em khuất sau rặng tre.
Một chiều mưa to, em về muộn. Đường trơn, em trượt chân ngã, đầu gối rớm máu. Mực chạy vụt về nhà, sủa vang ầm ĩ. Bố nghe thấy liền cầm đèn pin chạy theo Mực ra đón em.
Tối hôm ấy, em ôm Mực vào lòng, thì thầm cảm ơn. Mực vẫy đuôi, liếm tay em. Em hiểu rằng tình yêu thương không chỉ có giữa người với người, mà còn có giữa con người với những con vật thân thiết.`,
 qs:[["Mực có đặc điểm gì?","Lông đen tuyền, mắt tròn xoe",["Lông vàng, tai dài","Lông trắng, đuôi ngắn","Lông xám, mắt nâu"]],
  ["Khi em bị ngã, Mực đã làm gì?","Chạy về nhà sủa vang báo cho bố",["Nằm cạnh em ngủ","Chạy đi chơi","Đứng im một chỗ"]],
  ["Bài đọc muốn nói điều gì?","Con người và con vật cũng có tình yêu thương gắn bó",["Chó rất nguy hiểm","Không nên nuôi chó","Trời mưa thì không nên đi học"]],
  ["Vị ngữ của câu «Mực vẫy đuôi, liếm tay em.» là:","vẫy đuôi, liếm tay em",["Mực","Mực vẫy đuôi","tay em"]],
  ["Câu «Mực có bộ lông đen tuyền.» thuộc mẫu câu:","Ai (cái gì, con gì) thế nào?",["Ai (cái gì, con gì) là gì?","Ai (cái gì, con gì) làm gì?","Câu hỏi"]]]}],
[6,{ti:"Chiếc khèn của ông",tx:`Ông nội em có một chiếc khèn đã cũ, được treo trang trọng trên vách nhà. Ông bảo chiếc khèn ấy do ông cố làm từ những ống trúc trên núi, đã truyền qua ba đời.
Mỗi dịp Tết đến, ông lại lấy khèn xuống, lau thật sạch. Ông vừa thổi vừa múa, tiếng khèn lúc trầm lúc bổng, vang khắp bản. Ông dạy em: “Tiếng khèn là tiếng nói của tổ tiên. Người Mông đi đâu xa, nghe tiếng khèn là nhớ về quê.”
Để giữ tiếng khèn của dân tộc, mỗi tối ông đều dạy em thổi những bài đơn giản. Em tập mãi, môi đau rát nhưng không bỏ cuộc. Em mong một ngày sẽ thổi khèn hay như ông.`,
 qs:[["Chiếc khèn của ông được làm từ gì?","Ống trúc trên núi",["Gỗ thông","Sắt","Nhựa"]],
  ["Theo ông, tiếng khèn có ý nghĩa gì?","Là tiếng nói của tổ tiên, giúp người đi xa nhớ quê",["Chỉ để vui chơi","Để gọi trâu về","Để báo trời mưa"]],
  ["Vì sao em tập thổi khèn dù môi đau rát?","Vì em muốn giữ tiếng khèn của dân tộc",["Vì bị ông bắt","Vì muốn được quà","Vì bạn bè trêu"]],
  ["Trạng ngữ «Mỗi dịp Tết đến» trong bài chỉ:","thời gian",["nơi chốn","nguyên nhân","mục đích"]],
  ["Trạng ngữ «Để giữ tiếng khèn của dân tộc» chỉ:","mục đích",["nguyên nhân","thời gian","nơi chốn"]]]}],
[6,{ti:"Cây đa đầu bản",tx:`Ở đầu bản em có một cây đa cổ thụ. Rễ đa buông xuống như những sợi dây thừng, thân cây to đến mấy người ôm không xuể. Các cụ già kể cây đa do những người đầu tiên lập bản trồng nên.
Dưới gốc đa, bà con thường ngồi nghỉ sau buổi làm nương. Trẻ con chúng em hay chơi đuổi bắt quanh gốc cây. Mùa hè, tán đa xanh mát che kín cả một khoảng sân rộng.
Năm ngoái, một cơn bão làm gãy mấy cành lớn. Cả bản cùng nhau dọn dẹp, chống đỡ những cành còn lại. Nhờ bàn tay chăm sóc của mọi người, cây đa lại đâm chồi xanh tốt. Bố bảo em: “Giữ cây đa là giữ cái gốc của bản mình đấy con ạ.”`,
 qs:[["Ai đã trồng cây đa đầu bản?","Những người đầu tiên lập bản",["Bố em","Các bạn học sinh","Một người khách lạ"]],
  ["Sau cơn bão, người dân trong bản đã làm gì?","Cùng nhau dọn dẹp, chống đỡ cành cây",["Chặt bỏ cây đa","Không ai để ý","Trồng cây khác thay thế"]],
  ["Câu nói của bố cho thấy cây đa có ý nghĩa gì?","Cây đa gắn với nguồn cội của bản",["Cây đa cho nhiều quả ngon","Cây đa để làm củi","Cây đa rất nguy hiểm"]],
  ["Trạng ngữ «Dưới gốc đa» trong bài chỉ:","nơi chốn",["thời gian","nguyên nhân","mục đích"]],
  ["Trạng ngữ «Nhờ bàn tay chăm sóc của mọi người» chỉ:","nguyên nhân",["mục đích","nơi chốn","thời gian"]]]}],
[7,{ti:"Ruộng bậc thang mùa lúa chín",tx:`Tháng Chín, những thửa ruộng bậc thang quê em chuyển sang màu vàng óng. Nhìn từ xa, các thửa ruộng như những bậc cầu thang khổng lồ nối từ chân núi lên tận mây.
Bằng chiếc liềm nhỏ, mẹ cắt từng khóm lúa, bó lại thành từng bó. Bố dùng chiếc gùi lớn cõng lúa về nhà. Em được giao việc nhặt những bông lúa rơi để không phí một hạt nào.
Ông kể ngày xưa, để có những thửa ruộng ấy, người dân đã phải đào đất, xếp đá suốt nhiều đời. Chiều về, em đứng trên bờ ruộng nhìn xuống thung lũng. Gió thổi mùi lúa chín thơm ngát. Em thầm cảm ơn những người đã làm nên cánh đồng đẹp như tranh này.`,
 qs:[["Ruộng bậc thang chuyển màu vàng óng vào tháng nào?","Tháng Chín",["Tháng Giêng","Tháng Tư","Tháng Mười hai"]],
  ["Em được giao việc gì?","Nhặt những bông lúa rơi",["Cắt lúa","Cõng lúa về nhà","Đập lúa"]],
  ["Để có ruộng bậc thang, người dân ngày xưa đã làm gì?","Đào đất, xếp đá suốt nhiều đời",["Mua đất ở xa về","Dùng máy móc hiện đại","Chờ nước lũ bồi đắp"]],
  ["Trạng ngữ «Bằng chiếc liềm nhỏ» chỉ:","phương tiện",["thời gian","nơi chốn","mục đích"]],
  ["Câu «Bố dùng chiếc gùi lớn cõng lúa về nhà.» có chủ ngữ là:","Bố",["chiếc gùi lớn","cõng lúa về nhà","Bố dùng"]]]}],
[7,{ti:"Tiếng hát bên bếp lửa",tx:`Mùa đông ở quê em rất lạnh. Tối nào, cả nhà cũng quây quần bên bếp lửa. Bà ngồi giữa, vừa tước sợi lanh vừa hát những bài dân ca (bài hát truyền miệng từ xưa) của người Mông.
Giọng bà trầm ấm. Bà hát về con suối trong, về ngọn núi cao, về những mùa hoa đào nở. Em hỏi bà: “Bà ơi, ai dạy bà những bài hát này?”. Bà cười: “Mẹ của bà dạy, giờ bà dạy lại cho cháu.”
Ánh lửa bập bùng soi đỏ khuôn mặt mọi người. Em ngồi sát vào bà, khe khẽ hát theo. Em biết rằng những bài hát ấy chứa đựng cả tình yêu quê hương mà bà muốn trao lại cho em.`,
 qs:[["Cả nhà quây quần bên bếp lửa vào lúc nào?","Những tối mùa đông",["Những sáng mùa hè","Những trưa mùa xuân","Những chiều mùa thu"]],
  ["Bà hát về những điều gì?","Con suối, ngọn núi, mùa hoa đào",["Biển cả và tàu thuyền","Thành phố đông vui","Những trận đá bóng"]],
  ["Ai đã dạy bà những bài hát?","Mẹ của bà",["Cô giáo","Bạn của bà","Ông nội"]],
  ["Phần trong dấu ngoặc đơn «(bài hát truyền miệng từ xưa)» dùng để:","Giải thích thêm về dân ca",["Đánh dấu lời nói của nhân vật","Đánh dấu tên tác phẩm","Liệt kê các bài hát"]],
  ["Dấu ngoặc kép trong câu hỏi của em dùng để:","Đánh dấu lời nói trực tiếp của nhân vật",["Đánh dấu tên tác phẩm","Đánh dấu phần chú thích","Nối các từ ngữ trong một liên danh"]]]}],
[8,{ti:"Ngày hội trồng cây",tx:`Sáng chủ nhật, trường em tổ chức Tết trồng cây. Mỗi lớp nhận chăm sóc một khoảnh đất trên sườn đồi sau trường. Thầy giáo hướng dẫn chúng em đào hố, đặt cây non xuống, lấp đất rồi tưới nước.
Bạn Tuấn hỏi: “Thưa thầy, sao mình phải trồng nhiều cây thế ạ?”. Thầy giải thích: cây xanh giữ đất khi mưa lũ, cho không khí trong lành và là ngôi nhà của chim chóc. Đồi trọc thì dễ sạt lở, rất nguy hiểm.
Cuối buổi, cả lớp cắm một tấm biển nhỏ: “Rừng của lớp 4A”. Chúng em hứa sẽ thay nhau tưới cây mỗi tuần. Nhìn những cây non đung đưa trong gió, em thấy quê mình sẽ xanh hơn, bình yên hơn.`,
 qs:[["Các bạn trồng cây ở đâu?","Sườn đồi sau trường",["Sân trường","Ven biển","Trong công viên"]],
  ["Theo thầy giáo, cây xanh có ích lợi gì?","Giữ đất, cho không khí trong lành, là nhà của chim chóc",["Chỉ để làm đẹp","Chỉ để lấy gỗ","Làm đường đi khó hơn"]],
  ["Lớp 4A hứa sẽ làm gì?","Thay nhau tưới cây mỗi tuần",["Chặt cây khi lớn","Trồng thêm hoa","Xây nhà trên đồi"]],
  ["Từ có nghĩa trái ngược với «nguy hiểm» là:","an toàn",["hiểm nguy","nguy cấp","đáng sợ"]],
  ["Dấu ngoặc kép trong «Rừng của lớp 4A» dùng để:","Đánh dấu tên riêng được viết trên tấm biển",["Đánh dấu lời nói của nhân vật","Đánh dấu phần chú thích","Đánh dấu các ý liệt kê"]]]}],
[8,{ti:"Chú chim bồ câu trắng",tx:`Trong giờ Mĩ thuật, cô giáo bảo cả lớp vẽ một bức tranh về hoà bình. Em loay hoay mãi chưa biết vẽ gì. Cô gợi ý: “Từ lâu, chim bồ câu trắng đã là biểu tượng của hoà bình.”
Em vẽ một chú bồ câu trắng đang bay trên bầu trời xanh. Dưới cánh chim là trái đất tròn với những bạn nhỏ đủ màu da nắm tay nhau. Bạn Hùng vẽ ngôi trường có lá cờ bay phấp phới. Bạn Thảo vẽ cánh đồng lúa và đàn trâu thong thả gặm cỏ.
Cô treo tất cả tranh lên tường. Cô nói: “Hoà bình là khi các em được đến trường, được vui chơi, không phải sợ hãi.” Cả lớp nhìn những bức tranh, ai cũng thấy lòng mình ấm áp và bình yên.`,
 qs:[["Cô giáo giao cho cả lớp vẽ tranh về chủ đề gì?","Hoà bình",["Mùa xuân","Gia đình","Thể thao"]],
  ["Chim bồ câu trắng là biểu tượng của điều gì?","Hoà bình",["Sức mạnh","Giàu có","Mùa đông"]],
  ["Theo cô giáo, hoà bình là khi nào?","Khi các em được đến trường, vui chơi, không phải sợ hãi",["Khi có nhiều đồ chơi","Khi được nghỉ học","Khi trời không mưa"]],
  ["Từ có nghĩa giống với «hoà bình» là:","bình yên",["chiến tranh","xung đột","sợ hãi"]],
  ["Từ hợp nhất điền vào chỗ trống «Lá cờ bay … trước sân trường.» là:","phấp phới",["lủng lẳng","rũ rượi","ủ rũ"]]]}]
].forEach(([c,d])=>TVDOC[c].push(d));


/* ---------- MÁY SINH CÂU HỎI TIẾNG VIỆT ---------- */
const vOne=a=>a[Math.floor(rnd()*a.length)];
const vSome=(a,n)=>mix(a).slice(0,n);
const qq=s=>"«"+s+"»";
const vQ=(t,a,w)=>({t,a,w});
const vSplit=s=>{const [c,v]=s.split("|");return{c,v,vn:v.replace(/[.!?]$/,""),full:c.charAt(0).toUpperCase()+c.slice(1)+" "+v};};
const vTNs=types=>types.flatMap(k=>VTN[k].map(([tn,r])=>{const p=vSplit(r);return{k,tn,c:p.c,vn:p.vn,s:tn+", "+p.c+" "+p.v};}));
const vMarks=(s,k)=>{let i=0;return s.replace(/▢/g,()=>k==="kep"?(i++%2?"”":"“"):k==="don"?(i++%2?")":"("):"–");};
const vFirst=w=>{const c=w.normalize("NFC").charAt(0).toLowerCase();return c;};
/* cấm làm nhiễu: mọi từ cùng nghĩa với x và mọi từ ghép cặp với chúng */
function vBan(x){const grp=new Set([x]);VGIONG.forEach(p=>{if(p.includes(x))p.forEach(w=>grp.add(w));});
  const ban=new Set(grp);[...VGIONG,...VTRAI].forEach(p=>{if(p.some(w=>grp.has(w)))p.forEach(w=>ban.add(w));});return ban;}
const VG={
 /* chủ điểm 1 */
 dtLoai(){const k=vOne(Object.keys(VDT));return vQ(`Từ ${qq(vOne(VDT[k]))} là danh từ chỉ ___.`,VDTL[k],vSome(Object.keys(VDTL).filter(x=>x!==k).map(x=>VDTL[x]),3));},
 dtTim(){const k=vOne(Object.keys(VDT));return vQ(`Danh từ chỉ ${VDTL[k]} là: ___`,vOne(VDT[k]),vSome(Object.keys(VDT).filter(x=>x!==k),3).map(x=>vOne(VDT[x])));},
 dtLa(){return vQ("Từ ___ là danh từ.",vOne(VDT_ALL),[vOne(VDG_ALL),vOne(VTT),vOne(VDG_ALL)]);},
 dtRieng(){return rnd()<.5?vQ("Từ ___ là danh từ riêng.",vOne(VDTR),vSome(VDTC,3)):vQ("Từ ___ là danh từ chung.",vOne(VDTC),vSome(VDTR,3));},
 vietHoa(){const n=vOne(VDTR.filter(x=>x.includes(" "))),ws=n.split(" "),w=ws.map((_,i)=>ws.map((x,j)=>j===i?x.toLowerCase():x).join(" "));w.push(n.toLowerCase());return vQ("Tên riêng được viết đúng là: ___",n,vSome(w,3));},
 coQuan(){const [a,w]=vOne(VCQ);return vQ("Tên cơ quan, tổ chức được viết đúng là: ___",a,w);},
 quyTac(){return vQ("Khi viết tên cơ quan, tổ chức, ta viết hoa ___.","chữ cái đầu của mỗi bộ phận tạo thành tên đó",["tất cả các chữ cái","chữ cái đầu của mọi tiếng","chỉ chữ cái đầu tiên của cả tên"]);},
 posN(){const s=vOne(VPOS);return vQ(`Trong câu ${qq(s.s)}, từ ___ là danh từ.`,vOne(s.n),vSome([...s.v,...s.a],3));},
 /* chủ điểm 2 */
 dgLa(){return vQ("Từ ___ là động từ.",vOne(VDG_ALL),[vOne(VDT_ALL),vOne(VTT),vOne(VDT_ALL)]);},
 dgLoai(){const hd=rnd()<.5,x=vOne(hd?VDG.hd:VDG.tt);return vQ(`Động từ ${qq(x)} chỉ ___.`,hd?"hoạt động":"trạng thái",[hd?"trạng thái":"hoạt động","đặc điểm","tên gọi sự vật"]);},
 dgTim(){const hd=rnd()<.5;return vQ(`Động từ chỉ ${hd?"hoạt động":"trạng thái"} là: ___`,vOne(hd?VDG.hd:VDG.tt),[...vSome(hd?VDG.tt:VDG.hd,2),vOne(VTT)]);},
 posV(){const s=vOne(VPOS);return vQ(`Trong câu ${qq(s.s)}, từ ___ là động từ.`,vOne(s.v),vSome([...s.n,...s.a],3));},
 khongCung(){const L=[["danh từ",VDT_ALL],["động từ",VDG_ALL],["tính từ",VTT]],[A,B]=vSome(L,2),g=vSome(A[1],3),o=vOne(B[1]),all=mix([...g,o]);
   return vQ(`Trong nhóm từ: ${all.join(", ")} — từ không cùng loại với các từ còn lại là: ___`,o,g);},
 tdThuTu(){const seen=new Set(),ws=mix(VTD).filter(w=>{const c=vFirst(w);if(seen.has(c))return false;seen.add(c);return true;}).slice(0,4);
   const a=ws.slice().sort((x,y)=>VABC.indexOf(vFirst(x))-VABC.indexOf(vFirst(y)))[0];
   return vQ(`Trong các từ ${ws.map(qq).join(", ")}, từ được xếp trước nhất trong từ điển là: ___`,a,ws.filter(x=>x!==a));},
 tdCongDung(){const [t,a,w]=vOne(VTD_Q.slice(0,4));return vQ(t,a,w);},
 tdChu(){const w=vOne(VTD),c=vFirst(w);return vQ(`Để tra từ ${qq(w)} trong từ điển, em tìm ở phần các từ bắt đầu bằng chữ ___.`,c,vSome(VABC.split("").filter(x=>x!==c),3));},
 /* chủ điểm 3 */
 nhCo(){return vQ("Câu có dùng biện pháp nhân hoá là: ___",vOne(VNH).s,vSome(VNH_NO,3));},
 nhTu(){const x=vOne(VNH);return vQ(`Trong câu ${qq(x.s)}, từ ngữ cho thấy sự vật được nhân hoá là: ___`,x.a,x.no);},
 nhCach(){const x=vOne(VNH);return vQ(`Câu ${qq(x.s)} nhân hoá bằng cách ___.`,VNHL[x.c],[...Object.keys(VNHL).filter(k=>k!==x.c).map(k=>VNHL[k]),"so sánh sự vật này với sự vật khác"]);},
 ttLa(){return vQ("Từ ___ là tính từ.",vOne(VTT),[vOne(VDT_ALL),vOne(VDG_ALL),vOne(VDG_ALL)]);},
 posA(){const s=vOne(VPOS);return vQ(`Trong câu ${qq(s.s)}, từ ___ là tính từ.`,vOne(s.a),vSome([...s.n,...s.v],3));},
 ttDacDiem(){const x=vOne(["đỏ thắm","xanh biếc","tròn","cao","dài","chăm chỉ","hiền lành","thơm","ngọt"]);return vQ(`Tính từ ${qq(x)} chỉ ___.`,"đặc điểm",["hoạt động","tên gọi sự vật","thời gian"]);},
 /* chủ điểm 4 */
 gnTacDung(){const k=vOne(Object.keys(VGN)),s=vOne(VGN[k]);return vQ(`Dấu gạch ngang trong ${qq(s)} dùng để ___.`,VGNL[k],[...Object.keys(VGNL).filter(x=>x!==k).map(x=>VGNL[x]),"đánh dấu phần chú thích"]);},
 gnCau(){const k=vOne(Object.keys(VGN));return vQ(`Câu có dấu gạch ngang dùng để ${VGNL[k]} là: ___`,vOne(VGN[k]),Object.keys(VGN).filter(x=>x!==k).flatMap(x=>vSome(VGN[x],2)).slice(0,3));},
 tuLoai(){const L={"danh từ":VDT_ALL,"động từ":VDG_ALL,"tính từ":VTT},k=vOne(Object.keys(L));return vQ(`Từ ${qq(vOne(L[k]))} là ___.`,k,Object.keys(L).filter(x=>x!==k));},
 /* chủ điểm 5 */
 cauTron(){return vQ("Dòng diễn đạt một ý trọn vẹn (là một câu) là: ___",vOne(VCAU_OK),vSome(VCAU_NO,3));},
 cauKieu(){const [s,k]=vOne(VKIEU);return vQ(`Câu ${qq(s+VKIEUD[k])} là ___.`,VKIEUL[k],Object.keys(VKIEUL).filter(x=>x!==k).map(x=>VKIEUL[x]));},
 cauDau(){const [s,k]=vOne(VKIEU.filter(x=>x[1]!=="khien")),d=VDAUN[VKIEUD[k]];return vQ(`Cuối câu ${qq(s+"▢")} cần đặt ___.`,d,[...Object.values(VDAUN).filter(x=>x!==d),"dấu phẩy"]);},
 cn(){const [s]=vOne(VCN),p=vSplit(s),w=p.vn.split(" ");return vQ(`Chủ ngữ của câu ${qq(p.full)} là: ___`,p.c.charAt(0).toUpperCase()+p.c.slice(1),[p.vn,(p.c.charAt(0).toUpperCase()+p.c.slice(1))+" "+w[0],w.slice(0,2).join(" ")]);},
 vn(){const [s]=vOne(VCN),p=vSplit(s),C=p.c.charAt(0).toUpperCase()+p.c.slice(1),w=p.vn.split(" ");return vQ(`Vị ngữ của câu ${qq(p.full)} là: ___`,p.vn,[C,C+" "+w[0],w.slice(1).join(" ")||C]);},
 cnHoi(){return rnd()<.5?vQ("Chủ ngữ trả lời cho câu hỏi ___","Ai? Cái gì? Con gì?",["Làm gì? Thế nào? Là gì?","Khi nào?","Ở đâu?"]):vQ("Vị ngữ trả lời cho câu hỏi ___","Làm gì? Thế nào? Là gì?",["Ai? Cái gì? Con gì?","Khi nào?","Vì sao?"]);},
 mauCau(){const [s,k]=vOne(VCN),p=vSplit(s);return vQ(`Câu ${qq(p.full)} thuộc mẫu câu ___`,VCNL[k],Object.keys(VCNL).filter(x=>x!==k).map(x=>VCNL[x]));},
 /* chủ điểm 6, 7 */
 tnTim(types){const x=vOne(vTNs(types));return vQ(`Trạng ngữ của câu ${qq(x.s)} là: ___`,x.tn,[x.c,x.vn,x.tn+", "+x.c]);},
 tnLoai(types){const x=vOne(vTNs(types)),wp=types.length<3?tnA:types;return vQ(`Trạng ngữ ${qq(x.tn)} trong câu ${qq(x.s)} chỉ ___.`,VTNL[x.k],vSome(wp.filter(k=>k!==x.k).map(k=>VTNL[k]),3));},
 tnHoi(types){const k=vOne(types);return vQ(`Trạng ngữ chỉ ${VTNL[k]} trả lời cho câu hỏi ___`,VTNH[k],vSome(Object.keys(VTNH).filter(x=>x!==k).map(x=>VTNH[x]),3));},
 tnCau(types){const k=vOne(types),all=vTNs(types);return vQ(`Câu có trạng ngữ chỉ ${VTNL[k]} là: ___`,vOne(all.filter(x=>x.k===k)).s,vSome(all.filter(x=>x.k!==k),3).map(x=>x.s));},
 nkTacDung(){const [s,k]=vOne(VNK);return vQ(`Dấu ngoặc kép trong câu ${qq(vMarks(s,"kep"))} dùng để ___.`,VNKL[k],[...Object.keys(VNKL).filter(x=>x!==k).map(x=>VNKL[x]),"đánh dấu phần chú thích"]);},
 ndTacDung(){const s=vOne(VND);return vQ(`Phần đặt trong dấu ngoặc đơn ở câu ${qq(vMarks(s,"don"))} dùng để ___.`,"chú thích, giải thích thêm",["đánh dấu lời nói của nhân vật","đánh dấu tên tác phẩm","đánh dấu các ý liệt kê"]);},
 dauDien(){const r=rnd(),s=r<.4?vOne(VNK)[0]:r<.75?vOne(VND):vOne(VGN_BOX),a=r<.4?"dấu ngoặc kép":r<.75?"dấu ngoặc đơn":"dấu gạch ngang";
   return vQ(`Dấu cần điền vào ô ▢ trong câu ${qq(s)} là: ___`,a,["dấu ngoặc kép","dấu ngoặc đơn","dấu gạch ngang","dấu chấm hỏi"].filter(x=>x!==a));},
 /* chủ điểm 8 */
 chonTu(){const [s,a,w]=vOne(VCHON);return vQ(`Từ hợp nhất để điền vào chỗ «…» trong câu ${qq(s)} là: ___`,a,w);},
 giong(){const [x,a]=vOne(VGIONG),ban=vBan(x),tr=VTRAI.find(p=>p.includes(x)),ant=tr?tr.find(w=>w!==x):null,pool=[...VGIONG,...VTRAI].flat().filter(w=>!ban.has(w));
   return vQ(`Từ có nghĩa giống với ${qq(x)} là: ___`,a,[...(ant?[ant]:[]),...vSome(pool,3)].slice(0,3));},
 trai(){const [x,a]=vOne(VTRAI),ban=vBan(x),gi=VGIONG.find(p=>p.includes(x)),syn=gi?gi.find(w=>w!==x):null,pool=[...VGIONG,...VTRAI].flat().filter(w=>!ban.has(w));
   return vQ(`Từ có nghĩa trái ngược với ${qq(x)} là: ___`,a,[...(syn?[syn]:[]),...vSome(pool,3)].slice(0,3));},
 dauCau(){const [s,a]=vOne(VDAU);return vQ(`Dấu cần điền vào ô ▢ trong câu ${qq(s)} là: ___`,a,vSome(VDAU_ALL.filter(x=>x!==a),3));}
};
const tnA=["tg","nc","nn","md"], tnB=["tg","nc","nn","md","pt"];

/* ---------- NHỚ CÂU ĐÃ RA (để lượt sau không lặp) ---------- */
const SEENK="tvDaRa.v1"; let VSEEN={}; try{VSEEN=JSON.parse(localStorage.getItem(SEENK)||"{}")}catch(e){VSEEN={}}
let VSEEN_CUR=new Set(), VSEEN_ID=null;
function seenLoad(id){VSEEN_ID=id; VSEEN_CUR=new Set(STILL?[]:(VSEEN[id]||[]));}
function seenAdd(k){ if(STILL||VSEEN_ID==null)return; VSEEN_CUR.add(k); const a=[...VSEEN_CUR].slice(-400); VSEEN[VSEEN_ID]=a; try{localStorage.setItem(SEENK,JSON.stringify(VSEEN))}catch(e){} }
function seenReset(){ VSEEN_CUR=new Set(); if(VSEEN_ID!=null){VSEEN[VSEEN_ID]=[]; try{localStorage.setItem(SEENK,JSON.stringify(VSEEN))}catch(e){}} }
const VNUM=[5,10,20]; const vNum=()=>{const n=+store["vn"]; return VNUM.includes(n)?n:10;};

/* ---------- TRÒ NHẶT VÀO GIỎ ---------- */
const vU=(s,part)=>esc(s).replace(esc(part),`<u>${esc(part)}</u>`);
let VSORT_N=0;
function vSort(ask,cats,pools,n){ /* n: số lượt lấy từ dạng này */
  if(VSORT_N<0) return {size:new Set(pools.flat()).size,items:[]}; /* chỉ đếm kho */
  n=n||VSORT_N||(V&&V.n)||10; const used=pools.map(()=>new Set()),items=[], sk=x=>"s|"+x;
  for(let i=0;i<n;i++){const c=i%cats.length,free=pools[c].filter(x=>!used[c].has(x));
    let fresh=free.filter(x=>!VSEEN_CUR.has(sk(x)));
    if(!fresh.length){ pools[c].forEach(x=>VSEEN_CUR.delete(sk(x))); fresh=free; } /* hết từ mới ở giỏ này → vòng mới */
    const x=fresh.length?vOne(fresh):vOne(pools[c]);used[c].add(x);seenAdd(sk(x));items.push({x,c});}
  return {ask,cats,items:items.map(it=>({...it,ask,cats}))};
}
const vCNVNhtml=(full,c,isCN)=>{const C=c.charAt(0).toUpperCase()+c.slice(1),rest=full.slice(C.length);return isCN?`<u>${esc(C)}</u>${esc(rest)}`:`${esc(C)} <u>${esc(rest.trim().replace(/[.!?]$/,""))}</u>${esc(full.slice(-1))}`;};
const VSORT={
 1:[n=>vSort("Từ này là danh từ chung hay danh từ riêng?",["Danh từ chung","Danh từ riêng"],[VDTC.map(esc),VDTR.map(esc)]),
    n=>vSort("Danh từ này chỉ gì?",["Chỉ người","Chỉ đồ vật","Chỉ hiện tượng","Chỉ thời gian"],[VDT.nguoi,VDT.vat,VDT.hientuong,VDT.thoigian].map(a=>a.map(esc)))],
 2:[n=>vSort("Động từ này chỉ hoạt động hay trạng thái?",["Hoạt động","Trạng thái"],[VDG.hd,VDG.tt].map(a=>a.map(esc))),
    n=>vSort("Từ này là danh từ hay động từ?",["Danh từ","Động từ"],[VDT_ALL,VDG_ALL].map(a=>a.map(esc)))],
 3:[n=>vSort("Câu này có dùng biện pháp nhân hoá không?",["Có nhân hoá","Không nhân hoá"],[VNH.map(x=>esc(x.s)),VNH_NO.map(esc)]),
    n=>vSort("Từ này thuộc từ loại nào?",["Danh từ","Động từ","Tính từ"],[VDT_ALL,VDG_ALL,VTT].map(a=>a.map(esc)))],
 4:[n=>vSort("Từ này thuộc từ loại nào?",["Danh từ","Động từ","Tính từ"],[VDT_ALL,VDG_ALL,VTT].map(a=>a.map(esc))),
    n=>vSort("Dấu gạch ngang (tô đỏ) dùng để làm gì?",["Lời nói nhân vật","Ý liệt kê","Nối liên danh"],["loi","liet","noi"].map(k=>VGN[k].map(s=>esc(s).replace(/–/g,'<b class="mk">–</b>'))))],
 5:[n=>vSort("Bộ phận gạch chân là chủ ngữ hay vị ngữ?",["Chủ ngữ","Vị ngữ"],[VCN.map(([s])=>{const p=vSplit(s);return vCNVNhtml(p.full,p.c,true);}),VCN.map(([s])=>{const p=vSplit(s);return vCNVNhtml(p.full,p.c,false);})]),
    n=>vSort("Đây là kiểu câu gì?",["Câu kể","Câu hỏi","Câu cảm","Câu khiến"],["ke","hoi","cam","khien"].map(k=>VKIEU.filter(x=>x[1]===k).map(x=>esc(x[0]+VKIEUD[k]))))],
 6:[n=>vSort("Trạng ngữ gạch chân chỉ gì?",["Thời gian","Nơi chốn","Nguyên nhân","Mục đích"],tnA.map(k=>vTNs([k]).map(x=>vU(x.s,x.tn)))),
    n=>vSort("Bộ phận gạch chân là thành phần gì của câu?",["Trạng ngữ","Chủ ngữ","Vị ngữ"],[vTNs(tnA).map(x=>vU(x.s,x.tn)),vTNs(tnA).map(x=>esc(x.tn+", ")+`<u>${esc(x.c)}</u> `+esc(x.vn)+"."),vTNs(tnA).map(x=>esc(x.tn+", "+x.c+" ")+`<u>${esc(x.vn)}</u>.`)])],
 7:[n=>vSort("Ô ▢ cần điền dấu gì?",["Ngoặc kép","Ngoặc đơn","Gạch ngang"],[VNK.map(x=>x[0]),VND,VGN_BOX].map(a=>a.map(esc))),
    n=>vSort("Trạng ngữ gạch chân chỉ gì?",["Thời gian","Nơi chốn","Phương tiện"],["tg","nc","pt"].map(k=>vTNs([k]).map(x=>vU(x.s,x.tn))))],
 8:[n=>vSort("Hai từ này có nghĩa giống nhau hay trái ngược nhau?",["Giống nghĩa","Trái nghĩa"],[VGIONG,VTRAI].map(a=>a.map(p=>esc(p[0]+" – "+p[1])))),
    n=>vSort("Ô ▢ cuối câu cần điền dấu gì?",["Dấu chấm","Dấu chấm hỏi","Dấu chấm than"],[".","?","!"].map(d=>VKIEU.filter(x=>x[1]!=="khien"&&VKIEUD[x[1]]===d).map(x=>esc(x[0]+"▢"))))]
};

/* ---------- CHỦ ĐIỂM ---------- */
const TVT=[
 {id:1,name:"Mỗi người một vẻ",icon:"🌈",color:"#ec4899",tap:1,tuan:"1–4",tr:7,bai:["1:1","1:3","1:5","1:7"],gens:[["1:1",VG.dtLoai],["1:1",VG.dtTim],["1:1",VG.dtLa],["1:3",VG.dtRieng],["1:3",VG.vietHoa],["1:5",VG.posN],["1:7",VG.coQuan],["1:7",VG.quyTac]]},
 {id:2,name:"Trải nghiệm và khám phá",icon:"🔭",color:"#0ea5e9",tap:1,tuan:"5–8",tr:38,bai:["1:9","1:11","1:13","1:15"],gens:[["1:9",VG.dgLa],["1:9",VG.dgLoai],["1:11",VG.dgTim],["1:11",VG.posV],["1:13",VG.khongCung],["1:13",VG.posV],["1:15",VG.tdThuTu],["1:15",VG.tdCongDung],["1:15",VG.tdChu]]},
 {id:3,name:"Niềm vui sáng tạo",icon:"🎨",color:"#8b5cf6",tap:1,tuan:"10–13",tr:76,bai:["1:17","1:19","1:21","1:23"],gens:[["1:17",VG.nhCo],["1:17",VG.nhCach],["1:19",VG.nhTu],["1:19",VG.nhCach],["1:21",VG.ttLa],["1:21",VG.ttDacDiem],["1:23",VG.posA]]},
 {id:4,name:"Chắp cánh ước mơ",icon:"🪁",color:"#f59e0b",tap:1,tuan:"14–17",tr:108,bai:["1:25","1:27","1:29","1:31"],gens:[["1:25",VG.posA],["1:25",VG.ttLa],["1:27",VG.gnTacDung],["1:29",VG.gnCau],["1:29",VG.gnTacDung],["1:31",VG.tuLoai],["1:31",VG.khongCung],["1:31",VG.posN]]},
 {id:5,name:"Sống để yêu thương",icon:"💗",color:"#ef4444",tap:2,tuan:"19–22",tr:7,bai:["2:1","2:3","2:5","2:7"],gens:[["2:7",VG.vn],["2:1",VG.cauTron],["2:1",VG.cauKieu],["2:1",VG.cauDau],["2:3",VG.cn],["2:3",VG.vn],["2:3",VG.cnHoi],["2:5",VG.cn],["2:5",VG.mauCau]]},
 {id:6,name:"Uống nước nhớ nguồn",icon:"🏯",color:"#16a34a",tap:2,tuan:"23–26",tr:39,bai:["2:9","2:11","2:13","2:15"],gens:[["2:9",VG.mauCau],["2:9",VG.cn],["2:11",()=>VG.tnTim(tnA)],["2:13",()=>VG.tnLoai(["tg","nc"])],["2:13",()=>VG.tnCau(["tg","nc"])],["2:15",()=>VG.tnLoai(tnA)],["2:15",()=>VG.tnHoi(tnA)]]},
 {id:7,name:"Quê hương trong tôi",icon:"🏞️",color:"#14b8a6",tap:2,tuan:"28–31",tr:79,bai:["2:17","2:19","2:21","2:23"],gens:[["2:17",()=>VG.tnLoai(tnB)],["2:17",()=>VG.tnTim(["pt"])],["2:17",()=>VG.tnCau(tnB)],["2:19",VG.nkTacDung],["2:19",VG.dauDien],["2:21",VG.ndTacDung],["2:23",VG.coQuan]]},
 {id:8,name:"Vì một thế giới bình yên",icon:"🕊️",color:"#6366f1",tap:2,tuan:"32–34",tr:112,bai:["2:25","2:27","2:29"],gens:[["2:25",VG.chonTu],["2:25",VG.giong],["2:27",VG.chonTu],["2:27",VG.trai],["2:29",VG.dauCau],["2:29",VG.cauDau]]}
];
const tvById=id=>TVT.find(t=>t.id===+id)||TVT[0];
const VGAMES=[
 {k:"mc",ic:"🎯",n:"Chọn đáp án",d:"chọn A, B, C, D",bg:"linear-gradient(135deg,#06b6d4,#3b82f6)"},
 {k:"sort",ic:"🧺",n:"Nhặt vào giỏ",d:"bấm đúng giỏ",bg:"linear-gradient(135deg,#f59e0b,#f97316)"},
 {k:"ds",ic:"⚖️",n:"Đúng hay Sai",d:"chọn Đ hoặc S",bg:"linear-gradient(135deg,#10b981,#0ea5e9)"},
 {k:"doc",ic:"📖",n:"Đọc hiểu",d:"Đọc bài · trả lời 5 câu",bg:"linear-gradient(135deg,#f43f5e,#a855f7)"},
 {k:"viet",ic:"✍️",n:"Luyện viết",d:"Xếp câu, dựng đoạn · viết tự do",bg:"linear-gradient(135deg,#16a34a,#0d9488)"}
];
const vStars=id=>VGAMES.reduce((t,g)=>t+starsOf("v"+id,g.k),0);
const tvTotal=()=>TVT.reduce((t,x)=>t+vStars(x.id),0);
const baiLabel=k=>{const [t,b]=k.split(":");return `Bài ${b} (tập ${t==="1"?"một":"hai"}). ${TVB[k][0]}`;};

/* hiển thị chữ: ___ → ô trống, ▢ → ô dấu */
function vT(s,fill){
  let h=esc(s).replace(/▢/g,'<span class="box"></span>');
  return fill==null?h.replace("___",'<b class="blank">?</b>'):h.replace("___",`<b class="fillw">${esc(fill)}</b>`);
}
const vPassage=d=>`<div class="passage tv"><p class="pt">📖 ${esc(d.ti)}</p>${d.tx.split("\n").map(p=>`<p>${esc(p)}</p>`).join("")}<p class="src">Bài viết để ôn tập</p></div>`;

/* ---------- KHUNG CHƠI TIẾNG VIỆT ---------- */
let V=null;
function vMake(T){
  for(let t=0;t<600;t++){
    if(t===200) seenReset(); /* đã chơi hết kho câu của đảo → bắt đầu vòng mới */
    const [b,f]=T.gens[V.gi++%T.gens.length], q=f(); if(!q) continue;
    q.w=[...new Set(q.w.filter(x=>x&&x!==q.a))].slice(0,3); if(q.w.length<2) continue;
    const key=q.t+"|"+q.a; if(V.used.has(key)&&t<590) continue; if(VSEEN_CUR.has(key)&&t<200) continue;
    const stem=q.t; if(V.stems.has(stem)&&t<400) continue; /* trong một lượt không lặp cùng một đề */
    V.used.add(key); V.stems.add(stem); seenAdd(key);
    q.bai=b; q.opts=mix([q.a,...q.w]); q.sv=rnd()<.5?q.a:q.w[0]; q.truth=q.sv===q.a; return q;
  }
}
function vStart(cid,k){
  const T=tvById(cid);
  V={T,k,i:0,ok:0,n:vNum(),gi:STILL?0:R(0,T.gens.length-1),used:new Set(),stems:new Set(),lock:false}; seenLoad(T.id);
  if(k==="sort"){ VSORT_N=-1; const sA=VSORT[T.id][0]().size, sB=VSORT[T.id][1]().size; /* chia số lượt theo độ lớn kho của từng dạng */
    let nA=Math.round(V.n*sA/(sA+sB)); nA=Math.min(V.n-2,Math.max(2,nA)); if(V.n<=5) nA=Math.ceil(V.n/2);
    VSORT_N=nA; const A=VSORT[T.id][0]().items; VSORT_N=V.n-nA; const B=VSORT[T.id][1]().items; VSORT_N=0; V.set={items:STILL?[...A,...B]:mix([...A,...B])}; V.n=V.set.items.length; }
  else if(k==="doc"){ const ds=TVDOC[T.id], di=STILL?0:((store["vdl"+T.id]==null?R(0,ds.length-1):+store["vdl"+T.id])+1)%ds.length; store["vdl"+T.id]=di; try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}
    V.doc=ds[di]; V.n=V.doc.qs.length; V.dq=mix(V.doc.qs).map(([q,a,w])=>({q,a,opts:mix([a,...w])})); }
  else if(k==="viet"){ V.w=vwMake(T,V.n); V.n=V.w.length; }
  else V.q=vMake(T);
  vRender();
}
function vFinish(){
  const s=V.ok,t=V.n,st=s>=t?3:s>=Math.ceil(t*.7)?2:s>=Math.ceil(t*.4)?1:0;
  saveStars("v"+V.T.id,V.k,st);
  go(`#v-kq&c=${V.T.id}&g=${V.k}&s=${s}&t=${t}&st=${st}`);
}
function vNext(){ if(V.i>=V.n) return; V.i++; V.lock=false; if(V.i>=V.n) return vFinish(); if(V.k==="mc"||V.k==="ds") V.q=vMake(V.T); vRender(); }
function vRender(){
  if(V.k==="viet") return vwRender();
  const g=VGAMES.find(x=>x.k===V.k), L="ABCD";
  const bar=`<div class="bar"><button class="back" onclick="go('#tvcd&c=${V.T.id}')">← Chủ điểm</button><div class="title">${g.ic} ${g.n}</div><div class="prog"><i style="width:${V.i/V.n*100}%"></i></div><div class="score">✔ ${V.ok}</div></div>`;
  let body="", right="";
  if(V.k==="sort"){
    const it=V.set.items[V.i]; right=it.cats[it.c];
    body=`<div class="chip">🧺 ${esc(V.T.name)}</div><div class="q" style="font-weight:800;color:#475569">${esc(it.ask)}</div>
      <div class="sitem">${it.x.replace(/▢/g,'<span class="box"></span>')}</div>
      <div class="bins">${it.cats.map((c,k)=>`<button class="bin" data-c="${k}" style="background:${["#0ea5e9","#f97316","#22c55e","#a855f7"][k]}">${esc(c)}</button>`).join("")}</div>`;
  } else if(V.k==="doc"){
    const q=V.dq[V.i]; right=q.a;
    body=`<div class="chip">📖 Đọc hiểu · câu ${V.i+1}/${V.n}</div>${vPassage(V.doc)}<div class="mq tvq">${esc(q.q)}</div>
      <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt tvopt" data-k="${k}"><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  } else {
    const q=V.q; right=q.a;
    body=`<div class="chip">📗 ${esc(baiLabel(q.bai))}</div>`+(V.k==="ds"
      ?`<div class="mq tvq">${vT(q.t,q.sv)}</div><div class="q" style="text-align:center;color:#475569;font-weight:800">Câu trên đúng hay sai?</div>
        <div class="dsrow"><button class="dsb d" data-v="1">Đ<small>Đúng</small></button><button class="dsb s" data-v="0">S<small>Sai</small></button></div>`
      :`<div class="mq tvq">${vT(q.t)}</div><div class="aopts">${q.opts.map((o,k)=>`<button class="aopt tvopt" data-k="${k}"><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`);
  }
  $("#app").innerHTML=`${bar}<div class="panel mpanel">${body}</div><div class="feedback" id="fb"></div><div id="nx"></div>`;
  const done=ok=>{
    V.lock=true; if(ok){V.ok++;beep(true);} else beep(false);
    $("#fb").className="feedback "+(ok?"ok":"bad");
    let msg="🎉 Đúng rồi!";
    if(!ok){ if(V.k==="ds") msg=V.q.truth?"Chưa đúng rồi. Câu trên là câu <b>ĐÚNG</b>.":`Chưa đúng rồi. Viết đúng là: <span class="rightans">${esc(V.q.a)}</span>`;
      else msg=`Chưa đúng rồi. Đáp án đúng: <span class="rightans">${esc(right)}</span>`; }
    $("#fb").innerHTML=msg; const sc=document.querySelector(".score"); if(sc) sc.textContent="✔ "+V.ok;
    $("#nx").innerHTML=`<button class="next" id="go">${V.i+1>=V.n?"Xem kết quả 🏁":"Câu tiếp ▶"}</button>`; $("#go").onclick=vNext;
  };
  if(V.k==="sort") document.querySelectorAll(".bin").forEach(b=>b.onclick=()=>{ if(V.lock||!V.set.items[V.i])return; const ok=+b.dataset.c===V.set.items[V.i].c; b.classList.add(ok?"ok":"bad");
      if(!ok) document.querySelectorAll(".bin")[V.set.items[V.i].c].classList.add("ok"); done(ok); });
  else if(V.k==="ds") document.querySelectorAll(".dsb").forEach(b=>b.onclick=()=>{ if(V.lock)return; const ok=(b.dataset.v==="1")===V.q.truth; b.classList.add(ok?"ok":"bad"); done(ok); });
  else { const opts=V.k==="doc"?V.dq[V.i].opts:V.q.opts;
    document.querySelectorAll(".aopt").forEach(b=>b.onclick=()=>{ if(V.lock)return; const ok=opts[+b.dataset.k]===right; b.classList.add(ok?"ok":"bad");
      if(!ok) document.querySelectorAll(".aopt").forEach(x=>{ if(opts[+x.dataset.k]===right) x.classList.add("ok"); }); done(ok); }); }
}

