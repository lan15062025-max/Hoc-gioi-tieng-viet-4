/* ==========================================================
   ✍️ LUYỆN VIẾT — bám các bài Viết trong mục lục SGK Tiếng Việt 4
   (Kết nối tri thức, tập một tr. 4–6, tập hai tr. 3–6).
   Câu, đoạn văn, đề bài là bài viết mới để ôn tập, không chép SGK.
   ========================================================== */
const VW_TY={tu:"🧱 Xếp từ thành câu",doan:"📑 Sắp xếp câu thành đoạn",mo:"🚪 Chọn câu mở đoạn / kết đoạn",hay:"💎 Chọn câu hay hơn",bc:"🏗️ Bố cục bài viết",lac:"🔍 Bỏ câu lạc ý"};
const MTK=["Mở bài","Thân bài","Kết bài"];
/* dàn ý + bảng tự kiểm dùng chung */
const VDY={
 yk:{min:[5,"câu"],dan:["Câu mở đầu: nêu rõ ý kiến của em (Theo em, … / Em cho rằng …)","Lí do thứ nhất","Lí do thứ hai (có thể kèm ví dụ em đã thấy, đã làm)","Câu kết: khẳng định lại ý kiến hoặc lời khuyên các bạn"],
   kiem:["Có câu mở đầu nêu rõ ý kiến","Có ít nhất hai lí do","Có câu kết khẳng định lại ý kiến","Các câu cùng nói về một ý, không lạc đề","Không lặp một từ quá nhiều lần"]},
 sv:{min:[10,"câu"],dan:["Mở bài: sự việc gì? diễn ra khi nào, ở đâu?","Thân bài – lúc bắt đầu: có những ai, chuẩn bị gì?","Thân bài – diễn biến: việc nào trước, việc nào sau (đầu tiên, tiếp theo, sau đó, cuối cùng)","Thân bài – điều em nhớ nhất, thú vị nhất","Kết bài: cảm nghĩ của em về sự việc"],
   kiem:["Có đủ mở bài, thân bài, kết bài","Thuật lại đúng trình tự thời gian","Có dùng từ chỉ trình tự (đầu tiên, sau đó…)","Có câu nêu cảm nghĩ của em","Mỗi phần xuống dòng rõ ràng"]},
 kc:{min:[10,"câu"],dan:["Mở bài: giới thiệu câu chuyện (tên truyện, em đọc hay nghe ở đâu)","Thân bài – mở đầu câu chuyện: nhân vật, hoàn cảnh","Thân bài – diễn biến: các sự việc chính theo thứ tự","Thân bài – kết thúc câu chuyện","Kết bài: điều em học được, cảm nghĩ của em"],
   kiem:["Có đủ mở bài, thân bài, kết bài","Kể đủ các sự việc chính","Kể đúng thứ tự trước – sau","Có lời nhân vật hoặc chi tiết hấp dẫn","Nêu được bài học hoặc cảm nghĩ"]},
 tt:{min:[6,"câu"],dan:["Câu mở đầu: em tưởng tượng điều gì?","Diễn biến: chuyện gì xảy ra (theo thứ tự)","Chi tiết lạ, thú vị: em thấy gì, nghe gì, làm gì?","Câu kết: cảm xúc hoặc mong ước của em"],
   kiem:["Có câu mở đầu giới thiệu điều tưởng tượng","Có chi tiết mới lạ, thú vị","Các ý nối với nhau hợp lí","Có câu kết nêu cảm xúc, mong ước","Có ít nhất một hình ảnh so sánh hoặc nhân hoá"]},
 cx:{min:[6,"câu"],dan:["Câu mở đầu: người (nhân vật) đó là ai? em có tình cảm gì?","Vài nét nổi bật: dáng vẻ, tính tình, việc làm","Một kỉ niệm hoặc chi tiết khiến em xúc động","Cảm xúc của em: yêu quý, biết ơn, khâm phục, thương…","Câu kết: mong muốn, lời hứa"],
   kiem:["Có câu mở đầu giới thiệu người (nhân vật)","Có kỉ niệm hoặc việc làm cụ thể","Dùng từ ngữ chỉ tình cảm, cảm xúc","Có câu kết","Cảm xúc chân thật, không chép văn mẫu"]},
 cv:{min:[10,"câu"],dan:["Mở bài: giới thiệu con vật (con gì, của ai, có từ bao giờ)","Thân bài – hình dáng: bộ lông, đầu, mắt, tai, mõm, chân, đuôi…","Thân bài – hoạt động, thói quen: ăn, ngủ, chơi, giúp ích gì","Dùng từ ngữ gợi tả, so sánh, nhân hoá","Kết bài: tình cảm của em, em chăm sóc con vật thế nào"],
   kiem:["Có đủ mở bài, thân bài, kết bài","Tả được những nét nổi bật về hình dáng","Tả được hoạt động, thói quen","Có ít nhất một hình ảnh so sánh hoặc nhân hoá","Có câu nêu tình cảm của em"]},
 cc:{min:[10,"câu"],dan:["Mở bài: giới thiệu cây (cây gì, ở đâu, ai trồng)","Thân bài – tả bao quát: dáng cây, độ cao, tán lá","Thân bài – tả chi tiết: thân, cành, lá, hoa, quả (hoặc sự thay đổi theo mùa)","Ích lợi của cây; tả bằng mắt, mũi, tai…","Kết bài: tình cảm của em, em chăm sóc cây thế nào"],
   kiem:["Có đủ mở bài, thân bài, kết bài","Có tả bao quát và tả chi tiết","Tả bằng nhiều giác quan (nhìn, ngửi, nghe, sờ)","Có ít nhất một hình ảnh so sánh hoặc nhân hoá","Có câu nêu tình cảm của em"]},
 thu:{min:[6,"dòng"],dan:["Địa điểm, ngày … tháng … năm …","Lời xưng hô (VD: Ông bà kính yêu! / Bạn … thân mến!)","Hỏi thăm sức khoẻ, cuộc sống của người nhận","Kể về em: học tập, niềm vui, quê hương…","Lời chúc, lời hứa hoặc lời hẹn","Chữ kí và tên"],
   kiem:["Có địa điểm, ngày tháng","Có lời xưng hô phù hợp","Có hỏi thăm người nhận","Có lời chúc, lời hứa","Có chữ kí, tên người viết"]},
 hd:{min:[5,"dòng"],dan:["Tên công việc (hoặc tên sản phẩm)","Cần chuẩn bị gì?","Bước 1, Bước 2, Bước 3…: mỗi bước một câu ngắn, rõ ràng","Kết quả đạt được","Lưu ý để làm an toàn (sử dụng, bảo quản đúng cách)"],
   kiem:["Có tên công việc / sản phẩm","Các bước theo đúng thứ tự","Mỗi bước rõ ràng, người khác làm theo được","Có phần lưu ý","Dùng từ ngữ ngắn gọn, dễ hiểu"]}
};
const TVW={
1:{the:[["1:1","Tìm hiểu đoạn văn và câu chủ đề",10],["1:2","Tìm hiểu cách viết đoạn văn nêu ý kiến",14],["1:3","Tìm ý cho đoạn văn nêu ý kiến",19],["1:4","Viết đoạn văn nêu ý kiến",21],["1:5","Trả bài viết đoạn văn nêu ý kiến",25],["1:6","Tìm hiểu cách viết báo cáo thảo luận nhóm",28],["1:7","Lập dàn ý cho báo cáo thảo luận nhóm",33],["1:8","Viết báo cáo thảo luận nhóm",36]],
 tu:["Mỗi bạn trong lớp em đều có một nét đáng yêu riêng.","Em thích đọc sách vì sách giúp em hiểu biết thêm nhiều điều.","Theo em, bạn bè cần biết lắng nghe và giúp đỡ nhau.","Nhóm em đã thảo luận về cách giữ lớp học sạch đẹp.","Câu chủ đề nêu ý chính của cả đoạn văn.","Bạn Hưng có giọng hát trong trẻo như tiếng chim."],
 doan:[["Đoạn văn về giờ đọc sách",["Em thích những giờ đọc sách ở thư viện trường.","Thư viện có rất nhiều truyện tranh, sách khoa học và truyện cổ tích.","Mỗi lần đọc, em như được đi đến những vùng đất mới.","Đọc sách còn giúp em viết văn hay hơn.","Vì vậy, em luôn mong đến giờ thư viện mỗi tuần."]],
  ["Đoạn văn nêu ý kiến",["Theo em, học sinh nên tập thể dục buổi sáng.","Trước hết, tập thể dục giúp cơ thể khoẻ mạnh, ít ốm vặt.","Bên cạnh đó, sau khi tập, em thấy đầu óc tỉnh táo, học bài nhanh thuộc hơn.","Mỗi sáng chỉ cần tập khoảng mười lăm phút là đủ.","Vì thế, các bạn hãy cùng tập thể dục mỗi ngày nhé!"]],
  ["Báo cáo thảo luận nhóm",["Sáng thứ Hai, nhóm 2 họp tại lớp học.","Cả nhóm thảo luận về kế hoạch chăm sóc bồn hoa trước lớp.","Các bạn thống nhất chia việc: hai bạn tưới cây, hai bạn nhổ cỏ.","Nhóm trưởng sẽ theo dõi và nhắc nhở các bạn hằng tuần.","Buổi thảo luận kết thúc lúc 7 giờ 15 phút."]]],
 mo:[["mo",["Bạn ấy luôn nở nụ cười tươi khi gặp mọi người.","Giờ ra chơi, bạn thường rủ các bạn cùng chơi nhảy dây.","Ai gặp chuyện buồn, bạn đều đến hỏi han, an ủi."],"Ngân là người bạn vui vẻ và tốt bụng nhất lớp em.",["Lớp em có ba mươi lăm bạn.","Hôm qua trời mưa rất to.","Em rất thích ăn kem."]],
  ["ket",["Theo em, mỗi bạn nên có một góc học tập gọn gàng.","Khi sách vở được xếp ngăn nắp, em tìm đồ rất nhanh.","Góc học tập sạch sẽ cũng giúp em ngồi học lâu mà không chán."],"Vì vậy, em sẽ luôn giữ góc học tập của mình thật gọn gàng.",["Bàn học của em màu nâu.","Em thích chơi đá cầu.","Mẹ mua cho em chiếc cặp mới."]],
  ["mo",["Bạn Hùng chạy nhanh nhất lớp.","Bạn Mai vẽ tranh rất đẹp.","Còn bạn Tú thì kể chuyện cười làm cả lớp vui vẻ."],"Mỗi bạn trong lớp em có một tài năng riêng.",["Bạn Hùng ngồi bàn đầu.","Cả lớp em đi tham quan.","Em đã ăn sáng xong."]],
  ["ket",["Nhóm em thảo luận về việc trồng cây xanh ở sân trường.","Các bạn đồng ý mỗi tổ sẽ chăm sóc một chậu cây.","Bạn Hà nhận viết bảng tên cho từng chậu."],"Cả nhóm hứa sẽ thực hiện tốt kế hoạch đã thống nhất.",["Sân trường em rất rộng.","Em thích màu xanh lá cây.","Hôm nay em đi học sớm."]]],
 hay:[["Mái tóc của bà bạc trắng như cước, lúc nào cũng thơm mùi bồ kết.",["Tóc bà màu trắng.","Bà có tóc."],"Câu có hình ảnh so sánh và tả cả mùi thơm."],
  ["Theo em, đọc sách mỗi ngày giúp chúng ta hiểu biết rộng hơn.",["Đọc sách thì được.","Sách có nhiều trang."],"Câu nêu rõ ý kiến và có lí do."],
  ["Đôi mắt bạn Nam sáng lấp lánh mỗi khi bạn kể về những vì sao.",["Bạn Nam có mắt.","Mắt bạn Nam to."],"Câu có hình ảnh, cho thấy nét riêng của bạn Nam."],
  ["Nhóm em thống nhất: mỗi bạn mang một cuốn sách để góp vào tủ sách lớp.",["Nhóm em nói chuyện về sách.","Nhóm em có sách."],"Câu nêu rõ kết quả thảo luận – đúng cách viết báo cáo."]],
 bc:[["Báo cáo thảo luận nhóm",["Phần đầu","Nội dung báo cáo","Phần cuối"],[["BÁO CÁO KẾT QUẢ THẢO LUẬN NHÓM",0],["Kính gửi: Cô giáo chủ nhiệm lớp 4A",0],["Thời gian, địa điểm: 15 giờ ngày 10 tháng 9, tại lớp học",1],["Nội dung: bàn cách trang trí góc học tập của lớp",1],["Kết quả: cả nhóm thống nhất làm một tờ báo tường nhỏ",1],["Người viết báo cáo: Nhóm trưởng nhóm 3",2]]],
  ["Đoạn văn nêu ý kiến",["Câu nêu ý kiến","Các câu nêu lí do","Câu kết"],[["Theo em, học sinh nên giúp bố mẹ làm việc nhà.",0],["Làm việc nhà giúp em biết tự chăm sóc bản thân.",1],["Bố mẹ sẽ đỡ vất vả hơn sau giờ làm việc.",1],["Cả nhà cùng làm thì thêm vui, thêm gắn bó.",1],["Vì vậy, mỗi ngày em đều cố gắng làm một việc nhà.",2]]]],
 lac:[["Đoạn văn về người bạn thân",["Hoa là bạn thân nhất của em.","Bạn có mái tóc dài buộc gọn gàng.","Nhà em nuôi một con mèo tam thể.","Hoa học giỏi và hay giảng bài cho em.","Em rất quý Hoa."],2],
  ["Đoạn văn nêu ý kiến",["Theo em, chúng ta nên tiết kiệm nước.","Nước sạch không phải là vô tận.","Mỗi ngày, gia đình nào cũng cần nước để nấu ăn, tắm giặt.","Hôm qua em được điểm mười môn Toán.","Vì vậy, hãy khoá vòi nước khi không dùng."],3],
  ["Đoạn văn về bố",["Bố em là người rất khéo tay.","Bố có thể sửa quạt, sửa xe đạp.","Bố còn đóng cho em một chiếc giá sách xinh xắn.","Trường em có hai dãy nhà tầng.","Em rất tự hào về bố."],3]],
 de:[{ti:"Viết đoạn văn nêu ý kiến: Vì sao em thích đọc sách (hoặc thích một môn thể thao)?",...VDY.yk},
  {ti:"Viết đoạn văn giới thiệu một người bạn có nét riêng đáng quý. Nhớ mở đầu bằng câu chủ đề.",min:[5,"câu"],dan:["Câu chủ đề: Bạn … là người …","Nét riêng về ngoại hình hoặc sở thích","Một việc làm cho thấy nét riêng đó","Tình cảm của em với bạn"],kiem:["Có câu chủ đề nêu ý chính","Các câu sau đều làm rõ câu chủ đề","Có việc làm cụ thể của bạn","Có câu nêu tình cảm của em","Không lặp một từ quá nhiều lần"]},
  {ti:"Viết báo cáo về một buổi thảo luận nhóm (VD: chăm sóc cây xanh của lớp, trang trí lớp học).",min:[5,"dòng"],dan:["Tên báo cáo","Kính gửi: người nhận báo cáo","Thời gian, địa điểm, thành phần","Nội dung thảo luận","Kết quả, việc mỗi bạn sẽ làm","Người viết báo cáo"],kiem:["Có tên báo cáo và người nhận","Ghi rõ thời gian, địa điểm","Nêu được nội dung thảo luận","Nêu được kết quả","Có tên người viết báo cáo"]}]},

2:{the:[["1:9","Tìm hiểu cách viết bài văn thuật lại một sự việc",42],["1:10","Lập dàn ý cho bài văn thuật lại một sự việc",46],["1:11","Viết bài văn thuật lại một sự việc",50],["1:12","Tìm hiểu cách viết bài văn kể lại một câu chuyện",52],["1:13","Luyện viết mở bài, kết bài cho bài văn kể lại một câu chuyện",57],["1:14","Lập dàn ý cho bài văn kể lại một câu chuyện",61],["1:15","Viết bài văn kể lại một câu chuyện",65],["1:16","Trả bài văn kể lại một câu chuyện",68]],
 tu:["Sáng Chủ nhật, lớp em đi tham quan vườn rau sạch.","Đầu tiên, cô hướng dẫn chúng em cách gieo hạt.","Sau đó, cả lớp cùng tưới nước cho luống rau.","Ngày xưa, có một chàng trai rất chăm chỉ và tốt bụng.","Câu chuyện khuyên chúng ta phải biết giữ lời hứa.","Buổi trải nghiệm hôm ấy để lại cho em nhiều kỉ niệm."],
 doan:[["Thuật lại ngày hội trồng cây",["Sáng thứ Bảy, trường em tổ chức ngày hội trồng cây.","Đầu tiên, thầy hiệu trưởng phát động ngày hội.","Tiếp theo, các lớp nhận cây giống và dụng cụ.","Chúng em cùng đào hố, đặt cây và vun đất.","Cuối cùng, cả lớp tưới nước rồi cắm biển tên cho từng cây."]],
  ["Kể lại câu chuyện Cậu bé chăn cừu",["Ngày xưa, có một cậu bé chăn cừu ở gần làng.","Một hôm, vì buồn chán, cậu hét lên: “Sói đến!” để trêu mọi người.","Dân làng vội chạy đến nhưng chẳng thấy sói đâu.","Mấy hôm sau, sói đến thật, cậu kêu cứu mà không ai tin nữa.","Từ đó, cậu bé hiểu rằng nói dối sẽ làm mất lòng tin của mọi người."]],
  ["Thuật lại việc làm diều",["Chiều qua, em cùng bố làm một chiếc diều giấy.","Bố chẻ tre làm khung, còn em cắt giấy màu.","Hai bố con dán giấy lên khung và buộc dây thật chắc.","Ra đến bãi cỏ, chiếc diều bay vút lên cao.","Em reo lên sung sướng vì chiếc diều do mình làm đã bay được."]]],
 mo:[["mo",["Cô giáo dẫn chúng em đi xem những thửa ruộng bậc thang.","Các bác nông dân chỉ cho chúng em cách cấy lúa.","Bạn nào cũng lội xuống ruộng, chân lấm bùn mà vẫn cười vui."],"Tuần trước, lớp em được đi trải nghiệm ở một cánh đồng lúa.",["Lúa là cây lương thực.","Em thích ăn cơm trắng.","Cánh đồng có màu xanh."]],
  ["ket",["Thỏ chủ quan, nằm ngủ một giấc dưới gốc cây.","Rùa vẫn kiên trì bò từng bước.","Khi Thỏ tỉnh dậy thì Rùa đã về tới đích."],"Câu chuyện giúp em hiểu: kiên trì sẽ thành công, còn chủ quan thì dễ thất bại.",["Thỏ có đôi tai dài.","Rùa có cái mai cứng.","Cuộc thi diễn ra vào buổi sáng."]],
  ["mo",["Ngày xưa, có hai anh em được cha mẹ để lại một ít của cải.","Người anh tham lam chiếm hết phần tốt.","Người em hiền lành chỉ nhận một cây khế nhỏ."],"Em đã được nghe bà kể câu chuyện Cây khế, một câu chuyện về lòng tốt và sự tham lam.",["Cây khế có quả chua.","Em thích ăn khế.","Nhà em có vườn rộng."]],
  ["ket",["Buổi sáng, cả lớp em đến thăm bảo tàng.","Chúng em được xem nhiều hiện vật cổ.","Cô hướng dẫn viên kể cho chúng em nghe về lịch sử quê hương."],"Chuyến tham quan giúp em thêm hiểu và yêu quê hương mình.",["Bảo tàng mở cửa lúc 8 giờ.","Em đi bằng xe buýt.","Hôm đó em mặc áo trắng."]]],
 hay:[["Tiếng trống vừa dứt, cả sân trường rộn lên những tiếng reo hò cổ vũ.",["Trống đánh xong, mọi người reo.","Có tiếng trống."],"Câu tả được không khí sôi nổi của sự việc."],
  ["Đầu tiên, chúng em xếp hàng ngay ngắn; sau đó, từng bạn lên nhận phần quà.",["Chúng em xếp hàng, nhận quà, xếp hàng, nhận quà.","Chúng em nhận quà."],"Có từ chỉ trình tự (đầu tiên, sau đó), không lặp từ."],
  ["Nghe tiếng kêu cứu, chàng trai vội vàng lao xuống dòng nước xiết.",["Chàng trai xuống nước.","Chàng trai đi xuống."],"Câu cho thấy rõ hành động và sự dũng cảm của nhân vật."],
  ["Khi chiếc diều chao nghiêng rồi vút lên cao, em hồi hộp đến nín thở.",["Diều bay lên, em thấy vui.","Diều bay."],"Câu kể sự việc kèm cảm xúc của em."]],
 bc:[["Bài văn thuật lại một sự việc",MTK,[["Ngày hội đọc sách của trường em diễn ra vào sáng thứ Sáu.",0],["Lúc bắt đầu, cô Tổng phụ trách giới thiệu chương trình.",1],["Các lớp trưng bày sách, giới thiệu cuốn sách yêu thích.",1],["Phần thú vị nhất là cuộc thi kể chuyện theo sách.",1],["Em thấy yêu sách hơn và mong năm sau lại có ngày hội.",2]]],
  ["Bài văn kể lại một câu chuyện",MTK,[["Em đã đọc câu chuyện Rùa và Thỏ trong một cuốn truyện tranh.",0],["Thỏ chế giễu Rùa chậm chạp, Rùa thách Thỏ thi chạy.",1],["Thỏ ngủ quên, Rùa kiên trì bò về đích trước.",1],["Thỏ tỉnh dậy, xấu hổ vì đã thua.",1],["Câu chuyện dạy em không được chủ quan, coi thường người khác.",2]]]],
 lac:[["Thuật lại chuyến tham quan",["Sáng nay, lớp em đi tham quan nhà máy giấy.","Chú bảo vệ dẫn chúng em vào xưởng.","Con mèo nhà em rất thích sưởi nắng.","Em được xem máy cuộn những cuộn giấy khổng lồ.","Chuyến đi giúp em biết quý từng trang vở."],2],
  ["Kể lại một câu chuyện",["Ngày xưa, có một bà lão nghèo sống một mình.","Bà nuôi một con chim sẻ bị thương.","Năm nay em đã học lớp Bốn.","Chim khỏi bệnh, ngậm về cho bà một hạt bí.","Hạt bí lớn lên, cho bà rất nhiều quả to."],2],
  ["Thuật lại buổi thả diều",["Cuối tuần, gia đình em đi thả diều.","Bố mang theo chiếc diều hình con cá.","Gió thổi mạnh, diều bay lên rất cao.","Bài toán hôm qua rất khó.","Cả nhà em cười vui vẻ suốt buổi chiều."],3]],
 de:[{ti:"Viết bài văn thuật lại một sự việc em đã tham gia (buổi lao động, ngày hội, chuyến tham quan…).",...VDY.sv},
  {ti:"Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe.",...VDY.kc}]},

3:{the:[["1:17","Tìm hiểu cách viết đoạn văn tưởng tượng",79],["1:18","Tìm ý cho đoạn văn tưởng tượng",83],["1:19","Viết đoạn văn tưởng tượng",88],["1:20","Trả bài viết đoạn văn tưởng tượng",91],["1:21","Tìm hiểu cách viết hướng dẫn thực hiện một công việc",95],["1:22","Viết hướng dẫn thực hiện một công việc",99],["1:23","Tìm hiểu cách viết đơn",104],["1:24","Viết đơn",107]],
 tu:["Nếu có phép màu, em sẽ biến chiếc bàn học thành con tàu vũ trụ.","Chiếc bút chì nhỏ bỗng cất tiếng chào em.","Bước một, em gấp đôi tờ giấy theo đường chéo.","Em viết đơn xin tham gia câu lạc bộ vẽ.","Người viết đơn cần ghi rõ lí do và lời hứa.","Trong giấc mơ, em được bay cùng đàn chim di cư."],
 doan:[["Hướng dẫn trồng cây đậu",["Muốn trồng cây đậu, em chuẩn bị hạt đậu, đất và một chiếc cốc nhựa.","Đầu tiên, cho đất vào cốc đến gần đầy.","Tiếp theo, vùi hai hạt đậu xuống đất sâu khoảng một đốt ngón tay.","Sau đó, tưới nước nhẹ cho đất ẩm.","Hằng ngày, đặt cốc ở nơi có nắng và tưới nước đều đặn."]],
  ["Đoạn văn tưởng tượng",["Đêm ấy, em mơ thấy mình bé tí như hạt đậu.","Em leo lên một chiếc lá và trôi theo dòng suối.","Một chú ếch xanh tốt bụng nhảy đến chở em qua ghềnh đá.","Em cùng chú ếch ngắm đàn cá bơi tung tăng dưới nước.","Khi tỉnh dậy, em vẫn còn nhớ mãi chuyến phiêu lưu kì thú ấy."]],
  ["Hướng dẫn rửa tay",["Rửa tay đúng cách giúp em phòng tránh bệnh tật.","Đầu tiên, làm ướt hai bàn tay dưới vòi nước sạch.","Tiếp theo, xoa xà phòng khắp lòng bàn tay, mu bàn tay và các kẽ ngón.","Sau đó, rửa lại tay bằng nước sạch.","Cuối cùng, lau khô tay bằng khăn sạch."]]],
 mo:[["ket",["Tớ là một chiếc cặp sách màu xanh.","Mỗi sáng, cô chủ nhỏ đeo tớ trên lưng đến trường.","Tớ giữ giúp cô chủ sách vở, bút thước thật cẩn thận."],"Tớ mong cô chủ luôn giữ gìn tớ để tớ được đi cùng cô thật lâu.",["Cặp sách có hai quai đeo.","Sách vở rất nặng.","Trường học ở gần nhà."]],
  ["mo",["Bước một, rửa sạch quả và gọt vỏ.","Bước hai, cắt quả thành những miếng vừa ăn.","Bước ba, xếp các miếng quả lên đĩa cho đẹp mắt."],"Sau đây, mình sẽ hướng dẫn các bạn cách làm một đĩa hoa quả trang trí.",["Hoa quả có nhiều vi-ta-min.","Hôm qua mẹ đi chợ.","Chiếc đĩa này màu trắng."]],
  ["mo",["Nó đưa em bay qua những cánh đồng lúa vàng.","Rồi nó lượn quanh những ngọn núi phủ mây trắng.","Em nhìn thấy cả ngôi trường nhỏ bé của mình ở dưới xa."],"Một hôm, chiếc diều của em bỗng biết nói và rủ em cùng bay lên trời.",["Chiếc diều được làm bằng giấy.","Em thích chơi thả diều.","Gió thổi rất mạnh."]],
  ["ket",["Đầu tiên, cắt tờ giấy màu thành hình vuông.","Tiếp theo, cắt bốn đường từ bốn góc vào gần tâm.","Sau đó, gập xen kẽ các góc vào giữa rồi ghim lại vào một que tre."],"Thế là chúng ta đã có một chiếc chong chóng quay tít trong gió.",["Giấy màu có nhiều màu.","Que tre rất dài.","Em thích màu đỏ."]]],
 hay:[["Chiếc bút chì nhỏ khẽ nhún mình rồi nhảy múa trên trang giấy trắng.",["Bút chì viết lên giấy.","Bút chì ở trên giấy."],"Câu dùng nhân hoá, thể hiện trí tưởng tượng."],
  ["Bước hai: gấp mép giấy vào giữa sao cho hai cạnh khít nhau.",["Rồi gấp cái này vào cái kia.","Gấp tiếp."],"Câu hướng dẫn rõ ràng, người đọc làm theo được."],
  ["Em viết đơn này kính mong cô cho em được tham gia đội văn nghệ của lớp.",["Cho em vào đội văn nghệ đi.","Em muốn văn nghệ."],"Câu lễ phép, nêu rõ nguyện vọng – đúng cách viết đơn."],
  ["Nếu có một cây bút thần, em sẽ vẽ những ngôi trường khang trang cho các bạn vùng cao.",["Em sẽ vẽ.","Em có bút."],"Câu tưởng tượng có ý nghĩa tốt đẹp, ý rõ ràng."]],
 bc:[["Lá đơn",["Phần đầu đơn","Phần nội dung","Phần cuối đơn"],[["CỘNG HOÀ XÃ HỘI CHỦ NGHĨA VIỆT NAM – Độc lập – Tự do – Hạnh phúc",0],["ĐƠN XIN THAM GIA CÂU LẠC BỘ VẼ",0],["Kính gửi: Thầy phụ trách câu lạc bộ Vẽ",0],["Em tên là …, học sinh lớp 4A.",1],["Em viết đơn này xin được tham gia câu lạc bộ vì em rất thích vẽ tranh.",1],["Em xin hứa sẽ sinh hoạt đầy đủ và giữ gìn đồ dùng chung.",1],["Người làm đơn (kí và ghi rõ họ tên)",2]]],
  ["Bài hướng dẫn thực hiện một công việc",["Chuẩn bị","Các bước thực hiện","Kết quả, lưu ý"],[["Cần có: một tờ giấy màu, kéo, hồ dán.",0],["Bước 1: Gấp tờ giấy làm đôi.",1],["Bước 2: Vẽ nửa hình trái tim sát mép gấp.",1],["Bước 3: Cắt theo nét vẽ rồi mở ra.",1],["Lưu ý: cầm kéo cẩn thận, dùng xong cất kéo đúng chỗ.",2]]]],
 lac:[["Hướng dẫn tưới cây",["Muốn tưới cây đúng cách, em làm như sau.","Đầu tiên, lấy nước sạch vào bình tưới.","Tiếp theo, tưới nhẹ quanh gốc cây cho đất ẩm.","Con gà trống nhà em gáy rất to.","Không nên tưới vào buổi trưa nắng gắt."],3],
  ["Đoạn văn tưởng tượng",["Đêm qua, em mơ mình được lên Mặt Trăng.","Em đi trên mặt đất xốp, nhẹ như bông.","Chị Hằng mời em ăn bánh nướng thơm phức.","Bài tập Toán hôm nay có năm câu.","Lúc trở về, em mang theo một ngôi sao nhỏ làm quà."],3],
  ["Nội dung lá đơn",["Em viết đơn này xin được mượn sách của thư viện về nhà đọc.","Em rất thích đọc truyện khoa học.","Sân trường có cây bàng rất to.","Em xin hứa sẽ giữ sách cẩn thận và trả đúng hẹn."],2]],
 de:[{ti:"Viết đoạn văn tưởng tượng: Em trở thành một đồ vật trong lớp học (bàn, bảng, cặp sách…) và kể chuyện của mình.",...VDY.tt},
  {ti:"Viết hướng dẫn thực hiện một công việc em biết làm (gấp thuyền giấy, trồng cây, quét nhà…).",...VDY.hd},
  {ti:"Viết đơn xin tham gia một câu lạc bộ của trường.",min:[7,"dòng"],dan:["Quốc hiệu, tiêu ngữ","Địa điểm, ngày … tháng … năm …","Tên đơn (VD: ĐƠN XIN THAM GIA CÂU LẠC BỘ …)","Kính gửi: …","Giới thiệu: Em tên là …, học sinh lớp …","Lí do viết đơn","Lời hứa","Người làm đơn kí tên"],kiem:["Có quốc hiệu, tiêu ngữ","Có tên đơn và người nhận","Nêu rõ lí do, nguyện vọng","Có lời hứa","Có chữ kí, họ tên"]}]},

4:{the:[["1:25","Tìm hiểu cách viết bài văn miêu tả con vật",112],["1:26","Quan sát con vật",116],["1:27","Luyện viết đoạn văn miêu tả con vật",120],["1:28","Lập dàn ý cho bài văn miêu tả con vật",123],["1:29","Viết bài văn miêu tả con vật",128],["1:30","Trả bài văn miêu tả con vật",130],["1:31","Tìm hiểu cách viết thư",134],["1:32","Viết thư",136]],
 tu:["Chú mèo nhà em có bộ lông màu vàng óng.","Đôi mắt chú tròn xoe như hai hòn bi ve.","Mỗi sáng, chú gà trống gáy vang gọi cả xóm thức dậy.","Em viết thư thăm hỏi ông bà ở quê.","Chú chó Mực luôn vẫy đuôi mừng khi em đi học về.","Cuối thư, em chúc ông bà luôn mạnh khoẻ."],
 doan:[["Tả chú mèo",["Nhà em có nuôi một chú mèo mướp.","Chú có bộ lông vằn đen xen lẫn xám tro.","Đôi tai nhỏ lúc nào cũng dỏng lên nghe ngóng.","Ban ngày, chú hay nằm sưởi nắng bên hiên nhà.","Em rất yêu chú mèo nhỏ của mình."]],
  ["Tả hoạt động của gà trống",["Mỗi sáng, chú gà trống thức dậy từ rất sớm.","Chú nhảy lên đống rơm cao nhất.","Chú vỗ cánh phành phạch mấy cái.","Rồi chú ngẩng cao đầu, gáy vang: “Ò ó o…”.","Tiếng gáy của chú đánh thức cả xóm nhỏ."]],
  ["Lá thư gửi ông bà",["Ông bà kính yêu của cháu!","Đã lâu rồi cháu chưa được về quê thăm ông bà.","Dạo này ông bà có khoẻ không ạ?","Ở nhà, cháu vẫn ngoan và học tập chăm chỉ.","Cháu chúc ông bà luôn mạnh khoẻ và vui vẻ ạ."]]],
 mo:[["mo",["Bé Na có bộ lông trắng muốt như bông.","Đôi tai dài lúc nào cũng vểnh lên.","Chiếc mũi hồng hồng cứ khịt khịt liên tục."],"Nhà em nuôi một chú thỏ trắng rất đáng yêu tên là Na.",["Thỏ thích ăn cà rốt.","Hôm nay trời nắng.","Em có một quyển truyện."]],
  ["ket",["Chú chó Vàng là người bạn thân của em.","Chiều nào em đi học về, Vàng cũng chạy ra cổng đón.","Đêm đến, Vàng nằm canh nhà rất cẩn thận."],"Em rất quý Vàng và sẽ chăm sóc chú thật chu đáo.",["Chó có bốn chân.","Nhà em có cổng sắt.","Em đi học bằng xe đạp."]],
  ["mo",["Dạo này bạn học có tốt không?","Lớp mình vừa tổ chức một buổi văn nghệ rất vui.","Mình nhớ bạn nhiều lắm."],"Minh thân mến!",["Mình là học sinh lớp 4.","Hôm nay là thứ Hai.","Chúc bạn học thật giỏi."]],
  ["ket",["Ông bà kính yêu!","Cháu đã thi xong học kì một rồi ạ.","Cháu được cô khen vì chữ viết tiến bộ."],"Cuối thư, cháu kính chúc ông bà mạnh khoẻ, sống lâu.",["Ông bà kính yêu!","Nhà ông bà ở gần sông.","Cháu đang học lớp 4."]]],
 hay:[["Bộ lông của chú mèo mượt như nhung, sờ vào thấy êm và ấm.",["Lông mèo đẹp.","Con mèo có lông."],"Câu dùng so sánh và tả bằng cảm nhận khi sờ."],
  ["Chú gà trống ngẩng cao đầu, cái mào đỏ chót rung rinh trong nắng sớm.",["Gà trống có mào đỏ.","Con gà ở trong sân."],"Câu tả hình dáng kết hợp hoạt động, có màu sắc."],
  ["Mỗi lần thấy em, cún con lại vẫy đuôi rối rít, chạy quấn quýt bên chân.",["Cún con chạy.","Con chó vẫy đuôi."],"Câu tả hoạt động và cho thấy tình cảm của con vật."],
  ["Cháu nhớ nhất những buổi chiều được cùng ông ra vườn tưới cây.",["Cháu nhớ ông.","Ông có vườn."],"Câu trong thư có kỉ niệm cụ thể, thể hiện tình cảm."]],
 bc:[["Bài văn miêu tả con vật",MTK,[["Nhà em nuôi một chú chó tên là Mực.",0],["Mực có bộ lông đen tuyền, đôi mắt sáng.",1],["Chiều nào Mực cũng chạy ra đón em, đêm thì canh nhà.",1],["Mực thích nằm ở bậc cửa sưởi nắng.",1],["Em rất yêu Mực và coi Mực như một người bạn.",2]]],
  ["Lá thư",["Phần đầu thư","Phần chính","Phần cuối thư"],[["Bản Mới, ngày 15 tháng 12 năm 2026",0],["Bà kính yêu!",0],["Hỏi thăm sức khoẻ của bà.",1],["Kể về việc học tập của cháu.",1],["Lời chúc và lời hứa của cháu.",2],["Cháu của bà (kí tên)",2]]]],
 lac:[["Tả chú vịt con",["Nhà em nuôi một chú vịt con.","Chú có bộ lông vàng như tơ.","Cái mỏ nhỏ xinh màu cam nhạt.","Lớp em có bốn tổ.","Chú lạch bạch theo mẹ ra ao mỗi sáng."],3],
  ["Tả chú trâu",["Chú trâu nhà em rất khoẻ.","Hai chiếc sừng cong cong như lưỡi liềm.","Ngày mùa, chú kéo cày giúp bố từ sáng sớm.","Em thích ăn bánh chưng.","Chiều chiều, em dắt trâu ra bãi cỏ ven suối."],3],
  ["Lá thư gửi bạn",["Bạn Mai thân mến!","Lâu rồi mình chưa viết thư cho bạn.","Cái bút chì của mình dài mười lăm xăng-ti-mét.","Bạn có khoẻ không?","Mình mong sớm được gặp lại bạn."],2]],
 de:[{ti:"Viết bài văn miêu tả một con vật em yêu thích.",...VDY.cv},
  {ti:"Viết đoạn văn tả hoạt động của một con vật nuôi trong nhà.",min:[5,"câu"],dan:["Câu mở đầu: giới thiệu con vật","Hoạt động khi ăn, khi chơi","Hoạt động khi ngủ hoặc khi giúp người","Câu kết: tình cảm của em"],kiem:["Có câu mở đầu giới thiệu con vật","Tả ít nhất hai hoạt động","Dùng từ ngữ chỉ hoạt động sinh động","Có hình ảnh so sánh hoặc nhân hoá","Có câu kết nêu tình cảm"]},
  {ti:"Viết thư cho người thân ở xa để thăm hỏi và kể về việc học của em.",...VDY.thu}]},

5:{the:[["2:1","Tìm hiểu cách viết đoạn văn nêu tình cảm, cảm xúc",10],["2:2","Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết",14],["2:3","Viết đoạn văn nêu tình cảm, cảm xúc về một người gần gũi, thân thiết",19],["2:4","Tìm ý cho đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học",22],["2:5","Viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học",27],["2:6","Trả bài viết đoạn văn nêu tình cảm, cảm xúc về một nhân vật trong văn học",29],["2:7","Tìm hiểu cách viết hướng dẫn sử dụng một sản phẩm",33],["2:8","Viết hướng dẫn sử dụng một sản phẩm",37]],
 tu:["Em rất yêu quý người mẹ hiền hậu của mình.","Mỗi khi em ốm, bà lại thức suốt đêm bên em.","Em khâm phục Thánh Gióng vì lòng yêu nước.","Đọc truyện, em thương cô Tấm hiền lành, chịu nhiều vất vả.","Trước khi dùng, bạn hãy đọc kĩ hướng dẫn.","Ấn nút nguồn để bật chiếc đèn bàn."],
 doan:[["Đoạn văn về bà nội",["Người em yêu quý nhất là bà nội.","Bà có mái tóc bạc và nụ cười hiền hậu.","Tối nào bà cũng kể cho em nghe những câu chuyện cổ tích.","Có lần em ốm, bà ngồi quạt cho em suốt đêm.","Em mong bà luôn mạnh khoẻ để ở bên em mãi."]],
  ["Đoạn văn về nhân vật Thạch Sanh",["Trong các truyện cổ tích, em thích nhất nhân vật Thạch Sanh.","Thạch Sanh mồ côi, sống nghèo khổ dưới gốc đa.","Chàng dũng cảm diệt chằn tinh, cứu công chúa.","Dù bị Lý Thông lừa nhiều lần, chàng vẫn rộng lòng tha thứ.","Em rất khâm phục và muốn sống tốt bụng như Thạch Sanh."]],
  ["Hướng dẫn sử dụng bình giữ nhiệt",["Trước khi dùng, rửa sạch bình bằng nước ấm.","Rót nước vào bình, không đổ quá vạch giới hạn.","Vặn chặt nắp để nước giữ nóng được lâu.","Khi uống, mở nắp từ từ để tránh bị bỏng.","Dùng xong, rửa bình và úp ngược cho khô."]]],
 mo:[["ket",["Mẹ là người dậy sớm nhất nhà.","Mẹ chuẩn bị bữa sáng rồi đưa em đến trường.","Tối về, dù mệt, mẹ vẫn kèm em học bài."],"Em thương mẹ vô cùng và tự hứa sẽ học thật giỏi để mẹ vui lòng.",["Mẹ em đi làm bằng xe máy.","Bữa sáng có bánh mì.","Trường em có cổng màu xanh."]],
  ["mo",["Cô Tấm hiền lành, chăm chỉ nhưng luôn bị mẹ con Cám hãm hại.","Dù vậy, cô vẫn không oán trách ai.","Cuối cùng, cô đã được sống hạnh phúc."],"Đọc truyện Tấm Cám, em rất thương nhân vật cô Tấm.",["Truyện Tấm Cám rất dài.","Cám là em của Tấm.","Em đọc truyện vào buổi tối."]],
  ["mo",["Bước 1: Cắm phích điện vào ổ.","Bước 2: Bấm nút để bật quạt, chọn số gió phù hợp.","Bước 3: Dùng xong, tắt quạt và rút phích cắm."],"Sau đây là cách sử dụng chiếc quạt điện nhỏ để bàn.",["Quạt có màu xanh.","Mùa hè trời rất nóng.","Em thích ngủ trưa."]],
  ["ket",["Thầy giáo cũ của em rất nghiêm khắc nhưng cũng rất hiền.","Thầy kiên nhẫn giảng lại bài khi em chưa hiểu.","Thầy còn dạy em biết lễ phép, thật thà."],"Dù đã lên lớp Bốn, em vẫn luôn nhớ và biết ơn thầy.",["Thầy đi dạy bằng xe đạp.","Lớp em có bảng đen.","Hôm nay em học bài mới."]]],
 hay:[["Đôi bàn tay mẹ tuy gầy guộc nhưng luôn ấm áp mỗi khi nắm lấy tay em.",["Tay mẹ gầy.","Mẹ có hai bàn tay."],"Câu tả chi tiết và thể hiện tình cảm."],
  ["Em khâm phục Thánh Gióng vì cậu bé sẵn sàng ra trận đánh giặc cứu nước.",["Gióng là nhân vật.","Gióng lớn nhanh."],"Câu nêu rõ cảm xúc và lí do."],
  ["Lưu ý: không cắm điện khi tay còn ướt để tránh bị điện giật.",["Đừng làm thế.","Cẩn thận nhé."],"Lưu ý cụ thể, có lí do rõ ràng."],
  ["Mỗi lần nhìn nụ cười móm mém của bà, lòng em lại thấy ấm áp lạ thường.",["Bà cười.","Em nhìn bà."],"Câu gắn hình ảnh với cảm xúc của em."]],
 bc:[["Đoạn văn nêu tình cảm, cảm xúc",["Câu mở đầu","Các câu triển khai","Câu kết"],[["Người em yêu quý nhất là ông ngoại.",0],["Ông thường dạy em chơi cờ mỗi chiều.",1],["Ông kể cho em nghe về những ngày ông còn trẻ.",1],["Khi em buồn, ông luôn động viên em.",1],["Em mong ông sống thật lâu bên con cháu.",2]]],
  ["Hướng dẫn sử dụng một sản phẩm",["Tên sản phẩm","Cách sử dụng","Lưu ý, bảo quản"],[["Hướng dẫn sử dụng đèn học để bàn",0],["Cắm phích điện vào ổ.",1],["Bấm nút trên thân đèn để bật, chỉnh độ sáng.",1],["Xoay đầu đèn chiếu vào trang sách.",1],["Không để đèn gần nước, lau đèn bằng khăn khô.",2]]]],
 lac:[["Đoạn văn về bố",["Bố là người em kính yêu nhất.","Bố làm việc vất vả để lo cho cả nhà.","Cuối tuần, bố thường cùng em sửa xe đạp.","Con đường đến trường dài hai cây số.","Em thương bố và mong bố luôn khoẻ mạnh."],3],
  ["Đoạn văn về nhân vật Sọ Dừa",["Em thương nhân vật Sọ Dừa trong truyện cổ tích.","Dù hình dạng kì lạ, Sọ Dừa vẫn chăn bò rất giỏi.","Sọ Dừa thông minh, học giỏi và đỗ trạng nguyên.","Bạn Nam lớp em đá bóng rất hay.","Câu chuyện giúp em hiểu không nên đánh giá ai qua vẻ bề ngoài."],3],
  ["Hướng dẫn dùng hộp bút có khoá số",["Xoay các vòng số đến đúng mật mã.","Ấn nút bên cạnh để mở nắp hộp.","Bút chì màu xanh là bút em thích nhất.","Đóng nắp rồi xoay lệch các vòng số để khoá lại."],2]],
 de:[{ti:"Viết đoạn văn nêu tình cảm, cảm xúc của em về một người gần gũi, thân thiết.",...VDY.cx},
  {ti:"Viết đoạn văn nêu tình cảm, cảm xúc của em về một nhân vật trong câu chuyện em đã đọc.",...VDY.cx},
  {ti:"Viết hướng dẫn sử dụng một đồ dùng quen thuộc (bình nước, đèn học, quạt điện…).",...VDY.hd}]},

6:{the:[["2:9","Lập dàn ý cho bài văn kể lại một câu chuyện",43],["2:10","Viết bài văn kể lại một câu chuyện",45],["2:11","Trả bài văn kể lại một câu chuyện",50],["2:12","Viết đoạn văn nêu ý kiến",53],["2:13","Trả bài viết đoạn văn nêu ý kiến",58],["2:14","Lập dàn ý cho bài văn thuật lại một sự việc",61],["2:15","Viết bài văn thuật lại một sự việc",66],["2:16","Trả bài văn thuật lại một sự việc",68]],
 tu:["Truyện Sự tích Hồ Gươm kể về việc vua Lê Lợi trả gươm thần.","Theo em, chúng ta cần biết ơn những người đã hi sinh vì Tổ quốc.","Sáng hôm ấy, trường em tổ chức viếng nghĩa trang liệt sĩ.","Mỗi dịp Tết, cả nhà em đều đi thăm ông bà.","Các bạn đội viên dâng hoa lên đài tưởng niệm.","Uống nước nhớ nguồn là truyền thống tốt đẹp của dân tộc ta."],
 doan:[["Kể lại truyện Bánh chưng, bánh giầy",["Ngày xưa, vua Hùng muốn chọn người nối ngôi.","Vua bảo các con tìm món ngon để dâng lên tổ tiên.","Lang Liêu nghèo, chỉ có gạo nếp, đậu xanh và lá dong.","Chàng nghĩ ra cách làm bánh chưng, bánh giầy để dâng vua.","Vua khen bánh ngon, có ý nghĩa và truyền ngôi cho Lang Liêu."]],
  ["Thuật lại chuyến thăm khu di tích",["Ngày 22 tháng 12, trường em tổ chức đi thăm khu di tích lịch sử.","Đến nơi, chúng em xếp hàng ngay ngắn trước cổng.","Cô hướng dẫn viên kể về những trận đánh oanh liệt năm xưa.","Sau đó, chúng em dâng hoa và xem các hiện vật.","Chuyến đi giúp em thêm biết ơn các anh hùng."]],
  ["Đoạn văn nêu ý kiến",["Theo em, giữ gìn trò chơi dân gian là việc làm cần thiết.","Trước hết, trò chơi dân gian giúp chúng em rèn luyện sức khoẻ.","Hơn nữa, khi chơi, chúng em biết đoàn kết với bạn bè.","Những trò chơi ấy còn gắn với tuổi thơ của ông bà, cha mẹ.","Vì vậy, chúng em nên chơi và giới thiệu chúng cho mọi người."]]],
 mo:[["mo",["Chú bé ăn bao nhiêu cũng không no, lớn nhanh như thổi.","Khi giặc đến, chú vươn vai thành tráng sĩ, cưỡi ngựa sắt ra trận.","Đánh tan giặc, tráng sĩ cưỡi ngựa bay về trời."],"Em rất thích câu chuyện Thánh Gióng mà cô giáo đã kể.",["Ngựa sắt rất to.","Tráng sĩ rất khoẻ.","Em đi học lúc 7 giờ."]],
  ["ket",["Theo em, mỗi học sinh nên tìm hiểu về lịch sử quê hương.","Hiểu lịch sử giúp chúng em biết quê mình có những người anh hùng nào.","Từ đó, chúng em thêm yêu và tự hào về quê hương."],"Vì vậy, các bạn hãy cùng đọc sách và tham quan di tích để hiểu thêm về quê mình nhé!",["Quê em có con sông dài.","Sách lịch sử có nhiều tranh.","Em thích ăn xôi."]],
  ["ket",["Sáng 20 tháng 11, lớp em tổ chức chúc mừng thầy cô.","Các bạn tặng hoa và đọc những bài thơ về thầy cô.","Tiết mục múa của tổ em được cả lớp vỗ tay khen ngợi."],"Buổi lễ giúp em thêm hiểu và biết ơn công lao của thầy cô.",["Hoa hồng có nhiều gai.","Lớp em có bốn tổ.","Tháng 11 trời se lạnh."]],
  ["mo",["Một hôm, nhà vua đi thuyền dạo chơi trên hồ.","Rùa Vàng nổi lên, đòi lại thanh gươm thần.","Nhà vua hiểu ý, trao trả gươm cho Rùa Vàng."],"Truyện Sự tích Hồ Gươm kể về việc vua Lê Lợi trả lại gươm thần sau khi đánh thắng giặc.",["Rùa sống rất lâu.","Gươm thần rất sắc.","Mặt hồ rất rộng."]]],
 hay:[["Đứng trước đài tưởng niệm, em xúc động nghĩ đến những người đã ngã xuống vì quê hương.",["Em đứng ở đài tưởng niệm.","Có đài tưởng niệm."],"Câu kể việc kèm suy nghĩ, cảm xúc."],
  ["Theo em, ai cũng nên nhớ ơn những người đã giúp đỡ mình, vì đó là lối sống đẹp.",["Nên nhớ ơn.","Nhớ ơn thì tốt."],"Câu nêu ý kiến kèm lí do."],
  ["Lang Liêu cẩn thận gói từng chiếc bánh vuông vức tượng trưng cho mặt đất.",["Lang Liêu gói bánh.","Bánh hình vuông."],"Câu kể chi tiết, gợi được ý nghĩa của chiếc bánh."],
  ["Tiếng trống vang lên, hàng trăm học sinh đứng nghiêm chào cờ trong bầu không khí trang nghiêm.",["Chúng em chào cờ.","Có tiếng trống."],"Câu tả được không khí của sự việc."]],
 bc:[["Bài văn kể lại một câu chuyện",MTK,[["Em đã đọc truyện Bánh chưng, bánh giầy trong sách truyện cổ tích.",0],["Vua Hùng muốn truyền ngôi, ra điều kiện cho các con.",1],["Lang Liêu nghĩ ra cách làm bánh từ gạo nếp, đậu xanh, lá dong.",1],["Vua chọn bánh của Lang Liêu và truyền ngôi cho chàng.",1],["Câu chuyện giúp em hiểu vì sao ngày Tết có bánh chưng.",2]]],
  ["Đoạn văn nêu ý kiến",["Câu nêu ý kiến","Các lí do","Câu kết"],[["Em cho rằng học sinh nên tham gia chăm sóc nghĩa trang liệt sĩ ở địa phương.",0],["Đó là cách thể hiện lòng biết ơn các anh hùng.",1],["Việc làm ấy giúp nghĩa trang luôn sạch đẹp.",1],["Khi tham gia, chúng em hiểu thêm về lịch sử quê hương.",1],["Vì thế, em mong các bạn cùng tham gia nhé!",2]]]],
 lac:[["Thuật lại lễ hội làng",["Hằng năm, quê em tổ chức lễ hội đền làng.","Mọi người mặc áo đẹp đi dự lễ.","Đoàn rước kiệu đi qua những con đường rợp cờ hoa.","Bài kiểm tra Toán của em được tám điểm.","Lễ hội nhắc mọi người nhớ công ơn người xưa."],3],
  ["Đoạn văn nêu ý kiến",["Theo em, chúng ta cần giữ gìn những bài hát ru.","Lời ru giúp em bé ngủ ngon.","Lời ru còn chứa đựng tình yêu thương của bà, của mẹ.","Con mèo đang đuổi theo con chuột.","Vì vậy, đừng để những lời ru bị lãng quên."],3],
  ["Kể lại một câu chuyện",["Ngày xưa, có hai vợ chồng nghèo nhưng rất chăm chỉ.","Họ cần cù làm lụng từ sáng đến tối.","Sân trường em có nhiều cây phượng.","Nhờ chăm chỉ, cuộc sống của họ ngày càng sung túc.","Câu chuyện khuyên chúng ta phải siêng năng lao động."],2]],
 de:[{ti:"Viết bài văn kể lại một câu chuyện về lòng biết ơn hoặc về truyền thống của dân tộc mà em đã đọc, đã nghe.",...VDY.kc},
  {ti:"Viết đoạn văn nêu ý kiến của em về một việc làm thể hiện lòng biết ơn (thăm gia đình thương binh, chăm sóc nghĩa trang liệt sĩ…).",...VDY.yk},
  {ti:"Viết bài văn thuật lại một hoạt động em đã tham gia nhân một ngày lễ (20/11, 22/12, 26/3…).",...VDY.sv}]},

7:{the:[["2:17","Tìm hiểu cách viết bài văn miêu tả cây cối",83],["2:18","Tìm hiểu cách viết bài văn miêu tả cây cối (tiếp theo)",87],["2:19","Quan sát cây cối",91],["2:20","Luyện viết đoạn văn miêu tả cây cối",95],["2:21","Luyện viết mở bài, kết bài cho bài văn miêu tả cây cối",101],["2:22","Lập dàn ý cho bài văn miêu tả cây cối",104],["2:23","Viết bài văn miêu tả cây cối",108],["2:24","Trả bài văn miêu tả cây cối",110]],
 tu:["Trước sân nhà em có một cây bưởi sai trĩu quả.","Thân cây xù xì, nổi lên những đường gân.","Mùa hè, hoa phượng nở đỏ rực cả sân trường.","Những chiếc lá bàng to như cái quạt nan.","Em thường cùng bà tưới nước cho cây mỗi chiều.","Ở đầu bản em có một cây đa cổ thụ."],
 doan:[["Tả cây đa đầu bản",["Đầu bản em có một cây đa đã hơn trăm tuổi.","Thân cây to đến mấy người ôm không xuể.","Những chiếc rễ phụ buông xuống như bộ râu của ông cụ.","Tán lá xum xuê toả bóng mát cả một khoảng sân rộng.","Chiều chiều, chúng em thường rủ nhau ra gốc đa chơi đùa."]],
  ["Tả cây gạo theo thời gian",["Mùa xuân, cây gạo đầu làng bắt đầu nở hoa.","Ban đầu chỉ lấm tấm vài bông đỏ trên cành.","Ít ngày sau, cả cây rực lên như một ngọn đuốc khổng lồ.","Chim chóc kéo về ríu rít trên các cành cây.","Khi hoa rụng hết, cây lại khoác lên mình bộ áo lá xanh non."]],
  ["Tả cây xoài",["Em rất thích cây xoài trong vườn nhà.","Cây do ông em trồng từ ngày em còn bé.","Lá xoài dài, xanh thẫm, khi non có màu tím nhạt.","Mùa hè, những chùm quả chín vàng thơm lừng.","Em sẽ chăm sóc cây xoài thật tốt để nhớ ơn ông."]]],
 mo:[["mo",["Thân cây cao, vỏ màu nâu xám.","Lá bàng to bản, xanh mướt vào mùa hè.","Mùa đông, lá chuyển sang màu đỏ rồi rụng xuống sân."],"Giữa sân trường em có một cây bàng toả bóng mát.",["Sân trường em lát gạch.","Em học ở lớp 4A.","Mùa đông rất lạnh."]],
  ["ket",["Hoa mận nở trắng muốt cả sườn đồi.","Những cánh hoa mỏng manh rung rinh trong gió xuân.","Ong bướm bay đến hút mật suốt ngày."],"Em yêu những cây mận vì chúng làm cho mùa xuân quê em thêm tươi đẹp.",["Quả mận có vị chua.","Ong có cánh mỏng.","Ngọn đồi rất cao."]],
  ["mo",["Đó là cây hoa ban trước cửa nhà em.","Mỗi độ tháng Ba, hoa ban nở trắng cả một góc trời.","Hương hoa thoang thoảng, dịu nhẹ."],"Quê em có nhiều loài cây đẹp, nhưng em thích nhất một loài cây.",["Hoa ban màu trắng.","Nhà em có ba người.","Tháng Ba trời ấm."]],
  ["ket",["Cây ngô vươn cao quá đầu người.","Những bắp ngô mập mạp nằm gọn trong lớp áo lá.","Râu ngô chuyển màu nâu báo hiệu ngô đã chín."],"Nhìn nương ngô trĩu bắp, em thấy thương những giọt mồ hôi của bố mẹ.",["Ngô có thể luộc hoặc nướng.","Nương ngô ở trên núi.","Bố em đi làm từ sớm."]]],
 hay:[["Những bông hoa gạo đỏ rực như hàng ngàn ngọn lửa nhỏ thắp sáng trên cành.",["Hoa gạo màu đỏ.","Cây gạo có hoa."],"Câu dùng so sánh, gợi hình ảnh rực rỡ."],
  ["Tán cây xoè rộng như chiếc ô khổng lồ che mát cả góc sân.",["Cây có tán to.","Cây ở góc sân."],"Có hình ảnh so sánh, nêu được ích lợi của cây."],
  ["Mỗi khi gió thổi, những tàu lá chuối lại vẫy vẫy như đang chào em.",["Lá chuối bị gió thổi.","Cây chuối có lá."],"Dùng nhân hoá, làm cây cối sinh động."],
  ["Hương hoa bưởi thoang thoảng, ngọt ngào lan khắp khu vườn.",["Hoa bưởi thơm.","Vườn có hoa bưởi."],"Tả bằng khứu giác, dùng từ ngữ gợi tả."]],
 bc:[["Bài văn tả cây phượng",MTK,[["Sân trường em có một cây phượng già.",0],["Nhìn từ xa, cây cao lớn, tán rộng như chiếc ô xanh.",1],["Thân cây sần sùi, cành vươn dài, lá nhỏ li ti.",1],["Mùa hè, hoa phượng nở đỏ rực cả một góc trời.",1],["Em yêu cây phượng như một người bạn của tuổi học trò.",2]]],
  ["Bài văn tả cây theo mùa",MTK,[["Đầu bản em có cây gạo, em rất yêu cây ấy.",0],["Mùa xuân, cây nở hoa đỏ rực.",1],["Mùa hè, lá xanh um, bông gạo bay trắng trời.",1],["Mùa đông, cây trơ cành, chờ xuân về.",1],["Cây gạo như người bạn gắn bó với tuổi thơ em.",2]]]],
 lac:[["Tả cây cam",["Vườn nhà em có một cây cam.","Lá cam xanh bóng, vò nát có mùi thơm.","Hoa cam trắng muốt, nhỏ xíu.","Em đi học bằng xe đạp.","Mùa thu, quả cam chín vàng trên cành."],3],
  ["Tả cây tre",["Cây tre là loài cây quen thuộc ở quê em.","Thân tre thẳng, có nhiều đốt.","Lá tre nhỏ, dài và nhọn.","Hôm qua, em được mẹ đưa đi chợ phiên.","Tre được dùng làm nhà, làm rổ rá và nhiều đồ dùng khác."],3],
  ["Tả đồi chè",["Đồi chè quê em xanh mướt.","Những búp chè non nhú lên mơn mởn.","Chiếc ti vi nhà em rất to.","Các cô hái chè rất khéo léo.","Hương chè thơm ngát lan khắp đồi."],2]],
 de:[{ti:"Viết bài văn miêu tả một cây em yêu thích (cây ăn quả, cây bóng mát hoặc cây hoa).",...VDY.cc},
  {ti:"Viết đoạn văn tả một bộ phận của cây (lá, hoa hoặc quả) mà em thích.",min:[5,"câu"],dan:["Câu mở đầu: giới thiệu bộ phận em tả","Hình dáng, màu sắc","Mùi hương, vị (nếu có)","Sự thay đổi theo thời gian","Câu kết: cảm nghĩ của em"],kiem:["Có câu mở đầu giới thiệu","Tả hình dáng, màu sắc","Tả bằng ít nhất hai giác quan","Có hình ảnh so sánh hoặc nhân hoá","Có câu kết nêu cảm nghĩ"]},
  {ti:"Viết mở bài và kết bài cho bài văn tả một cây ở trường em.",min:[4,"câu"],dan:["Mở bài trực tiếp: giới thiệu ngay cây định tả","(hoặc) Mở bài gián tiếp: nói chuyện khác có liên quan rồi mới giới thiệu cây","Kết bài: tình cảm của em với cây","(hoặc) Kết bài mở rộng: kỉ niệm, ích lợi, mong ước về cây"],kiem:["Mở bài giới thiệu được cây định tả","Kết bài nêu được tình cảm","Mở bài, kết bài viết thành hai đoạn riêng","Câu văn đủ ý, dùng dấu câu đúng"]}]},

8:{the:[["2:25","Viết đoạn văn tưởng tượng",116],["2:26","Trả bài viết đoạn văn tưởng tượng",118],["2:27","Viết đoạn văn tưởng tượng",122],["2:28","Hướng dẫn cách viết thư",125],["2:29","Viết thư",130],["2:30","Viết giấy mời",132]],
 tu:["Nếu em là một chú chim bồ câu, em sẽ bay khắp thế giới.","Em mơ ước mọi trẻ em đều được đến trường.","Chúng em trân trọng kính mời cô đến dự buổi liên hoan.","Giấy mời cần ghi rõ thời gian và địa điểm.","Em viết thư cho một bạn nhỏ ở đất nước xa xôi.","Hãy cùng nhau bảo vệ những loài động vật hoang dã."],
 doan:[["Đoạn văn tưởng tượng",["Năm 2050, em trở thành một nhà khoa học.","Em chế tạo ra một chiếc máy biến rác thải thành phân bón cho cây.","Chiếc máy được đặt ở khắp các thành phố.","Chẳng bao lâu, Trái Đất được phủ một màu xanh mát.","Mọi người đều sống vui vẻ, khoẻ mạnh và bình yên."]],
  ["Lá thư làm quen",["Bạn Ki-ra thân mến!","Mình là học sinh lớp 4 ở Việt Nam.","Mình được biết đất nước bạn có nhiều lễ hội rất đẹp.","Quê mình cũng có hội xuân với nhiều trò chơi vui.","Mong bạn sớm viết thư kể cho mình nghe về quê hương của bạn nhé!"]],
  ["Giấy mời",["Kính gửi: Cô giáo chủ nhiệm lớp 4A.","Lớp 4A trân trọng kính mời cô đến dự buổi liên hoan cuối năm.","Thời gian: 15 giờ, thứ Sáu, ngày 28 tháng 5.","Địa điểm: phòng học lớp 4A.","Sự có mặt của cô là niềm vui của cả lớp."]]],
 mo:[["mo",["Ở đó, không còn chiến tranh và đói nghèo.","Trẻ em nào cũng được đến trường, được vui chơi.","Mọi người đối xử với nhau bằng tình yêu thương."],"Em tưởng tượng về một thế giới bình yên trong tương lai.",["Thế giới có năm châu lục.","Em đang học bài.","Trời hôm nay nhiều mây."]],
  ["ket",["Bạn Mi-a thân mến!","Mình rất vui khi nhận được thư của bạn.","Ở trường, mình vừa tham gia cuộc thi vẽ tranh về hoà bình."],"Chúc bạn luôn mạnh khoẻ, học giỏi. Mong sớm nhận được thư bạn!",["Mình là học sinh lớp 4.","Bạn Mi-a thân mến!","Cuộc thi có nhiều bạn tham gia."]],
  ["ket",["Một ngày, em thu nhỏ lại và lạc vào khu rừng nhiệt đới.","Chú voi con dẫn em đi thăm các bạn hươu, khỉ, vẹt.","Các con vật kể rằng nhà của chúng đang bị chặt phá."],"Tỉnh dậy, em tự hứa sẽ cùng mọi người trồng cây, bảo vệ rừng.",["Voi là con vật to lớn.","Khỉ thích ăn chuối.","Khu rừng rất rộng."]],
  ["mo",["Đến dự buổi trưng bày sản phẩm “Vì môi trường xanh”.","Thời gian: 8 giờ, thứ Bảy, ngày 15 tháng 5.","Địa điểm: sân trường."],"Lớp 4B trân trọng kính mời: Bác Trưởng bản.",["Môi trường cần được bảo vệ.","Sân trường có nhiều cây.","Thứ Bảy em được nghỉ học."]]],
 hay:[["Chú chim bồ câu trắng dang rộng đôi cánh, mang thông điệp hoà bình đến khắp năm châu.",["Chim bồ câu bay.","Chim bồ câu màu trắng."],"Câu giàu hình ảnh, thể hiện ước mơ hoà bình."],
  ["Lớp 4A trân trọng kính mời thầy đến dự buổi văn nghệ chào mừng ngày 26 tháng 3.",["Thầy đến xem văn nghệ nhé.","Mời thầy."],"Lời mời lễ phép, nêu rõ sự kiện."],
  ["Mình rất muốn biết các bạn ở nước bạn thường chơi những trò chơi gì.",["Bạn chơi gì?","Mình chơi."],"Câu hỏi thăm thân mật, đầy đủ ý."],
  ["Nếu có phép màu, em sẽ biến những khu đồi trọc thành rừng xanh đầy tiếng chim hót.",["Em sẽ làm rừng xanh.","Đồi bị trọc."],"Tưởng tượng cụ thể, gợi hình ảnh đẹp."]],
 bc:[["Giấy mời",["Phần đầu","Nội dung mời","Phần cuối"],[["GIẤY MỜI",0],["Kính gửi: Cô Hiệu trưởng",0],["Lớp 4A trân trọng kính mời cô đến dự buổi tổng kết năm học của lớp.",1],["Thời gian: 9 giờ, ngày 20 tháng 5.",1],["Địa điểm: phòng học lớp 4A.",1],["Thay mặt lớp – Lớp trưởng (kí tên)",2]]],
  ["Lá thư",["Phần đầu thư","Phần chính","Phần cuối thư"],[["Bản Mới, ngày 10 tháng 4 năm 2027",0],["Bạn Lu-ka thân mến!",0],["Giới thiệu bản thân và lí do viết thư.",1],["Kể về trường lớp, quê hương của mình.",1],["Hỏi thăm về cuộc sống của bạn.",1],["Lời chúc, lời hẹn và chữ kí",2]]]],
 lac:[["Đoạn văn tưởng tượng",["Em mơ ước thế giới không còn chiến tranh.","Ở đâu trẻ em cũng được sống trong hoà bình.","Các bạn được học tập, vui chơi thoả thích.","Hôm nay mẹ nấu canh chua rất ngon.","Em mong ước ấy sẽ sớm thành hiện thực."],3],
  ["Giấy mời",["Kính gửi: Cô giáo chủ nhiệm.","Lớp 4C trân trọng kính mời cô đến dự lễ ra mắt câu lạc bộ đọc sách.","Thời gian: 15 giờ, thứ Năm.","Con mèo nhà em vừa đẻ ba con.","Địa điểm: thư viện trường."],3],
  ["Đoạn văn tưởng tượng",["Năm 2040, em là một bác sĩ.","Em cùng các đồng nghiệp chữa bệnh cho trẻ em ở nhiều nước.","Bạn Tùng lớp em bị mất cục tẩy.","Em vui vì thấy các bạn nhỏ khoẻ mạnh trở lại.","Ước mơ ấy giúp em cố gắng học tập mỗi ngày."],2]],
 de:[{ti:"Viết đoạn văn tưởng tượng về một thế giới bình yên, xanh sạch trong tương lai.",...VDY.tt},
  {ti:"Viết thư cho một bạn nhỏ ở nước khác để làm quen và giới thiệu về quê hương em.",...VDY.thu},
  {ti:"Viết giấy mời người thân hoặc thầy cô đến dự một hoạt động của lớp em.",min:[5,"dòng"],dan:["GIẤY MỜI (tên giấy)","Kính gửi: người được mời","Lời mời: mời đến dự hoạt động gì","Thời gian","Địa điểm","Người mời (kí tên)"],kiem:["Có tên giấy mời","Ghi rõ người được mời","Nêu rõ hoạt động","Có thời gian, địa điểm","Lời lẽ lễ phép, có người mời kí tên"]}]}
};

/* ---------- ✍️ LUYỆN VIẾT: KHUNG CHƠI ---------- */
function vwPool(T){
  const W=TVW[T.id], P={tu:[],doan:[],mo:[],hay:[],bc:[],lac:[]};
  W.tu.forEach((s,i)=>P.tu.push({ty:"tu",id:"tu"+i,s}));
  W.doan.forEach(([ti,cs],i)=>P.doan.push({ty:"doan",id:"dn"+i,ti,cs}));
  W.mo.forEach(([h,cs,a,w],i)=>P.mo.push({ty:"mo",id:"mo"+i,h,cs,a,w}));
  W.hay.forEach(([a,w,gt],i)=>P.hay.push({ty:"hay",id:"hy"+i,a,w,gt}));
  W.bc.forEach(([ti,cats,parts],i)=>P.bc.push({ty:"bc",id:"bc"+i,ti,cats,parts}));
  W.lac.forEach(([ti,cs,x],i)=>P.lac.push({ty:"lac",id:"lc"+i,ti,cs,x}));
  return P;
}
function vwMake(T,n){
  const P=vwPool(T), tys=Object.keys(VW_TY), fresh={}, out=[], sk=x=>"w|"+x.id;
  /* câu chưa làm xếp trước, câu đã làm xếp sau → trong một lượt không lặp câu */
  tys.forEach(t=>{ const m=a=>STILL?a.slice():mix(a), nw=P[t].filter(x=>!VSEEN_CUR.has(sk(x))), cu=P[t].filter(x=>VSEEN_CUR.has(sk(x)));
    if(!nw.length) cu.forEach(x=>VSEEN_CUR.delete(sk(x))); fresh[t]=[...m(nw),...m(cu)]; });
  const order=STILL?tys:mix(tys);
  for(let i=0;out.length<n&&i<300;i++){ const t=order[i%order.length], x=fresh[t].shift(); if(!x) continue;
    out.push(vwPrep(x)); seenAdd(sk(x)); }
  return out;
}
/* chuẩn bị từng câu: xáo thứ tự, ghi đáp án */
function vwPrep(x){
  x={...x, done:false};
  const shuf=(a)=>{ if(STILL) return a.slice().reverse(); for(let t=0;t<8;t++){ const b=mix(a); if(b.join("|")!==a.join("|")) return b; } return a.slice().reverse(); };
  if(x.ty==="tu"){ const m=x.s.match(/[.!?…]+$/); x.end=m?m[0]:""; const body=x.s.slice(0,x.s.length-x.end.length);
    x.words=body.split(" "); const w0=x.words[0]; x.tw=x.words.slice(); x.tw[0]=w0.charAt(0).toLowerCase()+w0.slice(1);
    x.tiles=shuf(x.tw.map((w,k)=>k)).map(k=>({w:x.tw[k],k})); x.pick=[]; }
  if(x.ty==="doan"){ x.ord=shuf(x.cs.map((c,k)=>k)); x.pick=[]; }
  if(x.ty==="mo"||x.ty==="hay"){ x.opts=mix([x.a,...x.w]); }
  if(x.ty==="bc"){ x.rows=(STILL?x.parts.map((p,k)=>k).reverse():mix(x.parts.map((p,k)=>k))); x.sel={}; }
  return x;
}
const vwJoin=a=>{ let s=a.join(" "); return s.charAt(0).toUpperCase()+s.slice(1); };
function vwRender(){
  const g=VGAMES.find(x=>x.k==="viet"), it=V.w[V.i], L="ABCD", CC=["#0ea5e9","#f97316","#22c55e","#a855f7"];
  const bar=`<div class="bar"><button class="back" onclick="go('#vviet&c=${V.T.id}')">← Luyện viết</button><div class="title">${g.ic} ${g.n}</div><div class="prog"><i style="width:${V.i/V.n*100}%"></i></div><div class="score">✔ ${V.ok}</div></div>`;
  let body=`<div class="chip">${VW_TY[it.ty]} · câu ${V.i+1}/${V.n}</div>`;
  if(it.ty==="tu"){
    body+=`<div class="q wask">Bấm các thẻ từ theo thứ tự để xếp thành câu đúng. Bấm vào từ đã chọn để bỏ ra.</div>
      <div class="wans" id="wans">${it.pick.length?it.pick.map((ti,j)=>`<button class="wtile in" data-j="${j}">${esc(j===0?vwJoin([it.tiles[ti].w]):it.tiles[ti].w)}</button>`).join("")+(it.pick.length===it.tiles.length?`<b class="wend">${esc(it.end)}</b>`:""):`<span class="wph">Câu của em sẽ hiện ở đây…</span>`}</div>
      <div class="wtiles">${it.tiles.map((t,k)=>`<button class="wtile ${it.pick.includes(k)?"used":""}" data-k="${k}">${esc(t.w)}</button>`).join("")}</div>`;
  } else if(it.ty==="doan"){
    body+=`<div class="q wask">📑 <b>${esc(it.ti)}</b> — bấm lần lượt các câu theo đúng thứ tự để tạo thành đoạn văn. Bấm lại câu đã đánh số để bỏ.</div>
      <div class="wcards">${it.ord.map(k=>{const p=it.pick.indexOf(k);return `<button class="wcard ${p>=0?"on":""}" data-k="${k}"><span class="no">${p>=0?p+1:"?"}</span><span>${esc(it.cs[k])}</span></button>`;}).join("")}</div>`;
  } else if(it.ty==="mo"){
    const blank=`<span class="wblank">❓ ${it.h==="mo"?"câu mở đoạn":"câu kết đoạn"}</span>`;
    body+=`<div class="q wask">Chọn câu <b>${it.h==="mo"?"mở đoạn":"kết đoạn"}</b> phù hợp nhất với đoạn văn dưới đây.</div>
      <div class="wdoan">${it.h==="mo"?blank+" ":""}${it.cs.map(esc).join(" ")}${it.h==="ket"?" "+blank:""}</div>
      <div class="aopts">${it.opts.map((o,k)=>`<button class="aopt tvopt" data-k="${k}"><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  } else if(it.ty==="hay"){
    body+=`<div class="q wask">💎 Câu nào <b>hay hơn</b> (đủ ý, có hình ảnh, cảm xúc hoặc rõ ràng hơn)?</div>
      <div class="aopts">${it.opts.map((o,k)=>`<button class="aopt tvopt" data-k="${k}"><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}</div>`;
  } else if(it.ty==="bc"){
    body+=`<div class="q wask">🏗️ <b>${esc(it.ti)}</b> — mỗi ý dưới đây thuộc phần nào? Chọn cho đủ rồi bấm <b>Kiểm tra</b>.</div>
      ${it.rows.map(r=>`<div class="wrow" data-r="${r}"><div class="tx">${esc(it.parts[r][0])}</div><div class="cs">${it.cats.map((c,ci)=>`<button class="wc ${it.sel[r]===ci?"on":""}" data-r="${r}" data-c="${ci}" style="${it.sel[r]===ci?"background:"+CC[ci]:""}">${esc(c)}</button>`).join("")}</div></div>`).join("")}
      <button class="next" id="wchk" ${Object.keys(it.sel).length<it.parts.length?"disabled style='opacity:.45'":""}>✔ Kiểm tra</button>`;
  } else if(it.ty==="lac"){
    body+=`<div class="q wask">🔍 <b>${esc(it.ti)}</b> — có một câu <b>lạc ý</b> (không cùng nói về nội dung của đoạn). Bấm vào câu đó.</div>
      <div class="wcards">${it.cs.map((c,k)=>`<button class="wcard" data-x="${k}"><span class="no">${k+1}</span><span>${esc(c)}</span></button>`).join("")}</div>`;
  }
  $("#app").innerHTML=`${bar}<div class="panel mpanel">${body}</div><div class="feedback" id="fb"></div><div id="nx"></div>`;
  const done=(ok,extra)=>{
    V.lock=true; it.done=true; if(ok){V.ok++;beep(true);} else beep(false);
    $("#fb").className="feedback "+(ok?"ok":"bad");
    $("#fb").innerHTML=(ok?"🎉 Đúng rồi!":"Chưa đúng rồi.")+(extra?`<div class="wgt">${extra}</div>`:"");
    const sc=document.querySelector(".score"); if(sc) sc.textContent="✔ "+V.ok;
    $("#nx").innerHTML=`<button class="next" id="go">${V.i+1>=V.n?"Xem kết quả 🏁":"Câu tiếp ▶"}</button>`; $("#go").onclick=vNext;
  };
  if(it.ty==="tu"){
    if(it.pick.length===it.tiles.length&&!V.lock){ const got=it.pick.map(k=>it.tiles[k].w).join(" "), ok=got===it.tw.join(" ");
      $("#wans").classList.add(ok?"ok":"bad"); done(ok, ok?`Câu hoàn chỉnh: <b>${esc(it.s)}</b>`:`Câu đúng là: <span class="rightans">${esc(it.s)}</span><br><small>Nhớ: viết hoa chữ đầu câu, cuối câu có dấu câu.</small>`); }
    if(!V.lock){ document.querySelectorAll(".wtiles .wtile").forEach(b=>b.onclick=()=>{ it.pick.push(+b.dataset.k); vwRender(); });
      document.querySelectorAll(".wans .wtile").forEach(b=>b.onclick=()=>{ it.pick.splice(+b.dataset.j,1); vwRender(); }); }
  } else if(it.ty==="doan"){
    if(it.pick.length===it.cs.length&&!V.lock){ const ok=it.pick.every((k,j)=>k===j);
      document.querySelectorAll(".wcard").forEach(b=>{const k=+b.dataset.k; b.classList.add(it.pick.indexOf(k)===k?"ok":"bad");});
      done(ok, ok?"Đoạn văn đã đúng thứ tự.":`Thứ tự đúng:<div class="wout">${esc(it.cs.join(" "))}</div>`); }
    if(!V.lock) document.querySelectorAll(".wcard").forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, p=it.pick.indexOf(k); if(p>=0) it.pick.splice(p,1); else it.pick.push(k); vwRender(); });
  } else if(it.ty==="mo"||it.ty==="hay"){
    document.querySelectorAll(".aopt").forEach(b=>b.onclick=()=>{ if(V.lock)return; const ok=it.opts[+b.dataset.k]===it.a; b.classList.add(ok?"ok":"bad");
      if(!ok) document.querySelectorAll(".aopt").forEach(x=>{ if(it.opts[+x.dataset.k]===it.a) x.classList.add("ok"); });
      const why=it.ty==="hay"?"💡 "+esc(it.gt):(it.h==="mo"?"💡 Câu mở đoạn giới thiệu ý chính của cả đoạn.":"💡 Câu kết đoạn khép lại, nêu cảm nghĩ hoặc khẳng định lại ý chính.");
      done(ok, (ok?"":`Đáp án đúng: <span class="rightans">${esc(it.a)}</span><br>`)+why); });
  } else if(it.ty==="bc"){
    document.querySelectorAll(".wc").forEach(b=>b.onclick=()=>{ if(V.lock)return; it.sel[+b.dataset.r]=+b.dataset.c; vwRender(); });
    const ck=$("#wchk"); if(ck) ck.onclick=()=>{ if(V.lock||Object.keys(it.sel).length<it.parts.length)return; let ok=true;
      document.querySelectorAll(".wrow").forEach(row=>{ const r=+row.dataset.r, good=it.sel[r]===it.parts[r][1]; if(!good){ ok=false; row.insertAdjacentHTML("beforeend",`<div class="wfix">→ thuộc: <b>${esc(it.cats[it.parts[r][1]])}</b></div>`);} row.classList.add(good?"ok":"bad"); });
      ck.remove(); done(ok, ok?`Đúng bố cục: ${it.cats.map(esc).join(" → ")}.`:"Xem lại các dòng tô đỏ nhé."); };
  } else if(it.ty==="lac"){
    document.querySelectorAll(".wcard").forEach(b=>b.onclick=()=>{ if(V.lock)return; const k=+b.dataset.x, ok=k===it.x; b.classList.add(ok?"ok":"bad");
      if(!ok) document.querySelectorAll(".wcard")[it.x].classList.add("ok");
      done(ok, `Câu lạc ý: <span class="rightans">${esc(it.cs[it.x])}</span><br>💡 Bỏ câu này đi, các câu còn lại cùng nói về một ý.`); });
  }
}

/* ---------- MÀN: ✍️ LUYỆN VIẾT CỦA ĐẢO ---------- */
function viewVViet(id){
  const T=tvById(id), W=TVW[T.id];
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#tvcd&c=${T.id}')">← Chủ điểm</button><div class="title">✍️ Luyện viết</div></div>
  <div class="panel">
    <div class="unit-head"><div class="big">✍️</div><div><h2>Luyện viết · ${esc(T.name)}</h2><div class="sub">Tiếng Việt 4 · ${T.tap===1?"tập một":"tập hai"} · tuần ${T.tuan} · ${starTxt(starsOf("v"+T.id,"viet"))}</div></div></div>
    <button class="exam-banner" style="margin:0 0 12px" onclick="go('#vchoi&c=${T.id}&g=viet&r='+Date.now())"><span class="eb-ic">🧩</span><span><b>Luyện kĩ năng viết · ${vNum()} câu</b><br><small>${Object.values(VW_TY).join(" · ")}</small></span><span class="eb-go">Chơi ▶</span></button>
    <div class="patterns"><h3>📝 Viết tự do — có dàn ý gợi ý và bảng tự kiểm</h3>${W.de.map((d,i)=>`<button class="wde" onclick="go('#vtudo&c=${T.id}&d=${i}')"><span class="wdn">Đề ${i+1}</span><span>${esc(d.ti)}</span><span class="wdg">${vwDraft(T.id,i).tx?"✏️ Viết tiếp":"Bắt đầu ▶"}</span></button>`).join("")}</div>
    <div class="patterns"><h3>📚 Các bài Viết trong chủ điểm (SGK)</h3>${W.the.map(([k,n,tr])=>`<div class="pat"><b style="color:#0369a1;white-space:nowrap">Bài ${k.split(":")[1]}</b><span>${esc(n)}</span><span style="margin-left:auto;color:#64748b;font-size:.85rem;white-space:nowrap">tr. ${tr}</span></div>`).join("")}</div>
  </div>`;
}
/* bài viết tự do: lưu nháp trên máy này */
const WKEY="tvVietNhap.v1"; let WD={}; try{WD=JSON.parse(localStorage.getItem(WKEY)||"{}")}catch(e){WD={}}
const vwDraft=(c,d)=>WD[c+":"+d]||{tx:"",ck:[]};
function vwSave(c,d,o){ WD[c+":"+d]={...vwDraft(c,d),...o}; try{localStorage.setItem(WKEY,JSON.stringify(WD))}catch(e){} }
function vwCount(tx,unit){
  const t=tx.trim(); if(!t) return {n:0,words:0,hoa:false};
  const words=t.split(/\s+/).length;
  if(unit==="dòng"){ const ls=t.split(/\n/).map(s=>s.trim()).filter(Boolean); return {n:ls.length,words,hoa:ls.every(s=>!/^\p{Ll}/u.test(s))}; }
  const cs=t.split(/(?<=[.!?…])\s+/).map(s=>s.trim()).filter(s=>/\p{L}/u.test(s));
  return {n:cs.filter(s=>/[.!?…]["”»)]?$/.test(s)).length,words,hoa:cs.every(s=>!/^["“«(–-]?\s*\p{Ll}/u.test(s))};
}
function viewVTudo(id,d){
  const T=tvById(id), W=TVW[T.id], D=W.de[+d]||W.de[0]; d=W.de.indexOf(D);
  const dr=vwDraft(T.id,d);
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#vviet&c=${T.id}')">← Luyện viết</button><div class="title">📝 Viết tự do</div></div>
  <div class="panel wpanel">
    <div class="wdebox"><b>Đề ${d+1}.</b> ${esc(D.ti)}</div>
    <details class="wdan" open><summary>🧭 Dàn ý gợi ý (bấm để ẩn / hiện)</summary><ol class="dan">${D.dan.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></details>
    <textarea class="wtext" id="wtx" placeholder="Em viết bài vào đây nhé… (mỗi phần xuống dòng)">${esc(dr.tx)}</textarea>
    <div class="wcount" id="wcnt"></div>
    <div class="patterns"><h3>✅ Bảng tự kiểm — đọc lại bài rồi tích vào điều em đã làm được</h3><div id="wauto"></div>
      ${D.kiem.map((k,i)=>`<label class="wcheck"><input type="checkbox" data-i="${i}" ${dr.ck.includes(i)?"checked":""}><span>${esc(k)}</span></label>`).join("")}</div>
    <div class="rowbtn"><button class="next" id="wxong">📸 Xong — tạo màn gửi cô</button></div>
    <div class="note" style="color:#64748b">Bài viết chỉ lưu trên máy này, không gửi đi đâu.</div>
  </div>`;
  const tx=$("#wtx");
  const upd=()=>{ const c=vwCount(tx.value,D.min[1]), okN=c.n>=D.min[0];
    $("#wcnt").innerHTML=`<span>✏️ ${c.words} chữ</span><span>${D.min[1]==="câu"?"📏":"📄"} ${c.n} ${D.min[1]}</span>`;
    $("#wauto").innerHTML=`<div class="wcheck auto ${okN?"y":""}"><span class="wb">${okN?"✔":"○"}</span><span>Viết được ít nhất ${D.min[0]} ${D.min[1]} <small>(máy tự đếm)</small></span></div>
      <div class="wcheck auto ${c.n&&c.hoa?"y":""}"><span class="wb">${c.n&&c.hoa?"✔":"○"}</span><span>Viết hoa chữ đầu ${D.min[1]==="câu"?"mỗi câu":"mỗi dòng"} <small>(máy tự xem)</small></span></div>`; };
  tx.oninput=()=>{ vwSave(T.id,d,{tx:tx.value}); upd(); }; upd();
  document.querySelectorAll(".wcheck input").forEach(b=>b.onchange=()=>{ vwSave(T.id,d,{ck:[...document.querySelectorAll(".wcheck input:checked")].map(x=>+x.dataset.i)}); });
  $("#wxong").onclick=()=>{ if(!tx.value.trim()){ tx.focus(); tx.classList.add("wwarn"); return; } go(`#vtudo-kq&c=${T.id}&d=${d}`); };
}
function viewVTudoKq(p){
  const T=tvById(p.c), W=TVW[T.id], D=W.de[+p.d]||W.de[0], d=W.de.indexOf(D);
  const dr=p.mau&&!vwDraft(T.id,d).tx?{tx:"(Bài viết mẫu để chụp màn hình thử)",ck:[0,1]}:vwDraft(T.id,d), c=vwCount(dr.tx,D.min[1]);
  const day=(x=>`${x.getDate()}/${x.getMonth()+1}/${x.getFullYear()}`)(new Date()), nk=dr.ck.length+(c.n>=D.min[0])+(c.n&&c.hoa?1:0), tot=D.kiem.length+2;
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#vtudo&c=${T.id}&d=${d}')">← Sửa bài</button><div class="title">📸 Gửi cô</div></div>
  <div class="panel result">
    <div class="receipt wrec">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Tiếng Việt 4 – Chủ điểm ${T.id}: ${esc(T.name)}<br>✍️ Viết tự do · Đề ${d+1}: ${esc(D.ti)}
      <div class="wout">${esc(dr.tx)}</div>
      <div>✏️ ${c.words} chữ · ${c.n} ${D.min[1]} · tự kiểm: <b>${nk}/${tot}</b> điều đã làm được</div>
      <ul class="wkl">${D.kiem.map((k,i)=>`<li>${dr.ck.includes(i)?"✅":"⬜"} ${esc(k)}</li>`).join("")}</ul>
      Ngày: ${day}</div>
    <div class="rowbtn"><button class="next" onclick="go('#vtudo&c=${T.id}&d=${d}')">✏️ Sửa tiếp</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#vviet&c=${T.id}')">Đề khác</button></div>
  </div>`;
}

/* ---------- MÀN: BẢN ĐỒ TIẾNG VIỆT ---------- */
function viewTV(){
  const isl=t=>`<button class="island" onclick="go('#tvcd&c=${t.id}')" aria-label="${esc(t.name)}">${islandSVG(t.color,t.icon,t.id)}
     <div class="lab"><div class="u">TUẦN ${t.tuan}</div><div class="t">${esc(t.name)}</div><div class="s">⭐ ${vStars(t.id)}/${VGAMES.length*3}</div></div></button>`;
  $("#app").innerHTML=`
  <header class="top"><button class="back" onclick="go('#home')" aria-label="Trang chủ">🏠</button><div><h1>Đảo Tiếng Việt 4</h1><p>Luyện từ và câu · Đọc hiểu · Luyện viết — chọn một chủ điểm nhé!</p></div><div class="totalstar">⭐ ${tvTotal()}</div></header>
  <button class="exam-banner" onclick="go('#vthi')"><span class="eb-ic">🏆</span><span><b>Thi thử Tiếng Việt</b><br><small>Đọc hiểu + Luyện từ và câu · giữa kì, cuối kì — 20 câu, chấm điểm 10</small></span><span class="eb-go">Vào thi ▶</span></button>
  <div class="sea">
    <div class="vol">📘 TẬP MỘT</div><div class="islands">${TVT.filter(t=>t.tap===1).map(isl).join("")}</div>
    <div class="vol">📗 TẬP HAI</div><div class="islands">${TVT.filter(t=>t.tap===2).map(isl).join("")}</div>
    <div class="note">Bám mục lục SGK Tiếng Việt 4 – Kết nối tri thức · Mỗi lần chơi máy ra câu mới · Sao chỉ lưu trên máy này</div>
  </div>`;
}
function viewTVCD(id){
  const T=tvById(id);
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#tv')">← Bản đồ</button><div class="title">Chủ điểm ${T.id}</div></div>
  <div class="panel">
    <div class="unit-head"><div class="big">${T.icon}</div><div><h2>${esc(T.name)}</h2><div class="sub">Tiếng Việt 4 · ${T.tap===1?"tập một":"tập hai"} · tuần ${T.tuan} · tr. ${T.tr} · ⭐ ${vStars(T.id)}/${VGAMES.length*3}</div></div></div>
    <div class="numpick"><b>🔢 Mỗi lượt chơi:</b>${VNUM.map(n=>`<button class="nb ${vNum()===n?"on":""}" onclick="vSetNum(${n},${T.id})">${n} câu</button>`).join("")}<span class="nbnote">Mỗi lần vào là câu mới, không lặp câu đã làm</span></div>
    <div class="games">${VGAMES.map(g=>`<button class="game" style="background:${g.bg}" onclick="go(${g.k==="viet"?`'#vviet&c=${T.id}'`:`'#vchoi&c=${T.id}&g=${g.k}&r='+Date.now()`})"><span class="ic">${g.ic}</span><b>${g.n}</b><span>${g.k==="doc"||g.k==="viet"?g.d:vNum()+" câu · "+g.d}</span><span class="gs">${starTxt(starsOf("v"+T.id,g.k))}</span></button>`).join("")}</div>
    <div class="patterns"><h3>📚 Luyện từ và câu trong chủ điểm — ghi nhớ nhanh</h3>${T.bai.map(k=>`<div class="pat" style="display:block"><div style="display:flex;gap:8px"><b style="color:#0369a1">Bài ${k.split(":")[1]}</b><span style="font-weight:800">${esc(TVB[k][0])}</span><span style="margin-left:auto;color:#64748b;font-size:.85rem;white-space:nowrap">tr. ${TVB[k][1]}</span></div>${TVNHO[k]?`<div class="rule">💡 ${esc(TVNHO[k])}</div>`:""}</div>`).join("")}</div>
    <div class="patterns"><h3>📖 Bài đọc hiểu của đảo</h3>${TVDOC[T.id].map(d=>`<div class="pat">📄 ${esc(d.ti)}</div>`).join("")}</div>
  </div>`;
}
function vSetNum(n,id){ store["vn"]=n; try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){} viewTVCD(id); }
function viewVResult(p){
  const T=tvById(p.c), g=VGAMES.find(x=>x.k===p.g)||VGAMES[0], s=+p.s||0, t=+p.t||0, st=Math.min(3,+p.st||0);
  const msg=["Cố lên, chơi lại nhé! 💪","Khá lắm! 👍","Giỏi quá! 🌟","Xuất sắc! 🏆"][st];
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  $("#app").innerHTML=`
  <div class="bar"><button class="back" onclick="go('#tvcd&c=${T.id}')">← Chủ điểm</button><div class="title">Kết quả</div></div>
  <div class="panel result">${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
    <div class="pic lg">${T.icon}</div><h2>${msg}</h2>
    <div class="stars">${[0,1,2].map(i=>`<span class="${i<st?"":"off"}">⭐</span>`).join("")}</div>
    <div class="line">Đúng ${s} / ${t} câu</div>
    <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Tiếng Việt 4 – Chủ điểm ${T.id}: ${esc(T.name)}<br>Trò: ${g.ic} ${g.n}<br>Kết quả: ${s}/${t} · ${"⭐".repeat(st)||"—"}<br>Ngày: ${day}</div>
    <div class="rowbtn"><button class="next" onclick="go('#vchoi&c=${T.id}&g=${g.k}&r=${Date.now()}')">↻ Chơi lại</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#tvcd&c=${T.id}')">Trò khác</button></div>
  </div>`;
  if(st>=2) confetti();
}

/* ---------- THI THỬ TIẾNG VIỆT ---------- */
const VEXAMS=[
 {id:"v1",name:"Giữa học kì I",range:"Chủ điểm 1–2 (tuần 1–8)",cds:[1,2],color:"linear-gradient(135deg,#06b6d4,#3b82f6)"},
 {id:"v2",name:"Cuối học kì I",range:"Chủ điểm 1–4 (tuần 1–17)",cds:[1,2,3,4],color:"linear-gradient(135deg,#8b5cf6,#ec4899)"},
 {id:"v3",name:"Giữa học kì II",range:"Chủ điểm 5–6 (tuần 19–26)",cds:[5,6],color:"linear-gradient(135deg,#10b981,#0ea5e9)"},
 {id:"v4",name:"Cuối học kì II",range:"Chủ điểm 5–8 (tuần 19–34)",cds:[5,6,7,8],color:"linear-gradient(135deg,#f59e0b,#ef4444)"}
];
let VX=null;
function viewVExams(){
  stopTick();
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#tv')">← Bản đồ</button><div class="title">🏆 Thi thử Tiếng Việt</div></div>
  <div class="panel">
   <div class="unit-head"><div class="big">📝</div><div><h2>Chọn đề thi thử</h2><div class="sub">Phần A: Đọc hiểu (5 câu) · Phần B: Luyện từ và câu (15 câu) · 40 phút · thang điểm 10</div></div></div>
   <div class="exams">${VEXAMS.map(e=>`<button class="excard" style="background:${e.color}" onclick="go('#vthi-lam&e=${e.id}')"><span style="font-size:1.8rem">📝</span><b>${e.name}</b><span>${e.range}</span><span class="best">${store["vexam:"+e.id]!=null?"Điểm cao nhất: "+String(store["vexam:"+e.id]).replace(".",","):"Chưa làm"}</span></button>`).join("")}</div>
   <div class="patterns"><h3>📋 Cách làm bài</h3>
    <div class="pat">📖 Đọc kĩ bài đọc trước khi trả lời 5 câu đầu</div>
    <div class="pat">✏️ Mỗi câu chọn một đáp án · mỗi câu đúng được 0,5 điểm</div>
    <div class="pat">↔️ Bấm số câu ở dưới để quay lại sửa trước khi nộp · hết 40 phút máy tự nộp</div>
    <div class="pat">🖊️ Phần Viết (viết đoạn văn, bài văn) em làm trên giấy theo đề của cô — luyện trước ở trò ✍️ Luyện viết của mỗi đảo</div></div>
  </div>`;
}
function startVExam(id){
  const e=VEXAMS.find(x=>x.id===id)||VEXAMS[0];
  const docs=e.cds.flatMap(c=>TVDOC[c]), doc=STILL?docs[0]:vOne(docs);
  const qs=doc.qs.map(([q,a,w])=>({t:q,a,opts:mix([a,...w]),ans:null,part:"A",doc:true}));
  V={gi:0,used:new Set(),stems:new Set()}; const pool=mix(e.cds.flatMap(c=>tvById(c).gens));
  for(let i=0;qs.length<20&&i<500;i++){ const [b,f]=pool[i%pool.length], q=f(); if(!q) continue; q.w=[...new Set(q.w.filter(x=>x&&x!==q.a))].slice(0,3); if(q.w.length<2) continue;
    const key=q.t+"|"+q.a; if(V.used.has(key)) continue; V.used.add(key); qs.push({t:q.t,a:q.a,opts:mix([q.a,...q.w]),ans:null,part:"B",bai:b}); }
  VX={e,doc,qs,i:0,left:40*60,done:false}; renderVExam();
  stopTick(); if(!STILL) TICK=setInterval(()=>{VX.left--; const t=document.getElementById("tm"); if(t){t.textContent="⏱ "+fmt(VX.left); t.classList.toggle("low",VX.left<300);} if(VX.left<=0){stopTick(); submitVExam();}},1000);
}
function renderVExam(){
  const q=VX.qs[VX.i], n=VX.qs.length, L="ABCD";
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#vthi')">← Đề</button><div class="title">📝 ${VX.e.name}</div><div class="prog"><i style="width:${VX.qs.filter(x=>x.ans!=null).length/n*100}%"></i></div></div>
  <div class="exhead"><span class="part">${q.part==="A"?"A. Đọc hiểu":"B. Luyện từ và câu"}</span><span class="qnum" style="color:#fff">Câu ${VX.i+1}/${n}</span><span class="timer ${VX.left<300?"low":""}" id="tm">⏱ ${fmt(VX.left)}</span></div>
  <div class="panel mpanel">${q.doc?vPassage(VX.doc):`<div class="chip">📗 ${esc(baiLabel(q.bai))}</div>`}<div class="mq tvq">${q.doc?esc(q.t):vT(q.t)}</div>
   <div class="aopts">${q.opts.map((o,k)=>`<button class="aopt tvopt ${q.ans===k?"sel":""}" data-k="${k}"><span class="L">${L[k]}</span><span>${esc(o)}</span></button>`).join("")}</div></div>
  <div class="rowbtn"><button class="navb" id="prev" ${VX.i?"":"disabled style='opacity:.4'"}>◀ Câu trước</button>${VX.i<n-1?`<button class="navb" id="nxt">Câu sau ▶</button>`:`<button class="next" id="sub" style="margin:0">📤 Nộp bài</button>`}</div>
  <div class="dots">${VX.qs.map((x,k)=>`<button class="dot ${x.ans!=null?"done":""} ${k===VX.i?"cur":""}" data-j="${k}">${k+1}</button>`).join("")}</div>`;
  document.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{q.ans=+b.dataset.k; if(VX.i<n-1)VX.i++; renderVExam();});
  document.querySelectorAll(".dot").forEach(b=>b.onclick=()=>{VX.i=+b.dataset.j;renderVExam();});
  $("#prev").onclick=()=>{if(VX.i){VX.i--;renderVExam();}};
  if($("#nxt"))$("#nxt").onclick=()=>{VX.i++;renderVExam();};
  if($("#sub"))$("#sub").onclick=()=>{const miss=VX.qs.filter(x=>x.ans==null).length; if(!miss) return submitVExam();
    const m=document.createElement("div");m.className="modal";m.innerHTML=`<div><div style="font-size:2rem">🤔</div><p style="font-weight:800">Còn ${miss} câu chưa làm. Nộp luôn không?</p><div class="rowbtn"><button class="navb" id="mk">Làm tiếp</button><button class="next" id="mo" style="margin:0">Nộp bài</button></div></div>`;
    document.body.appendChild(m);$("#mk").onclick=()=>{m.remove();VX.i=VX.qs.findIndex(x=>x.ans==null);renderVExam();};$("#mo").onclick=()=>{m.remove();submitVExam();};};
}
const vRight=q=>q.ans!=null&&q.opts[q.ans]===q.a;
function submitVExam(){
  stopTick(); VX.done=true; const sc=VX.qs.filter(vRight).length*0.5, k="vexam:"+VX.e.id;
  if(store[k]==null||store[k]<sc){store[k]=sc;try{localStorage.setItem(KEY,JSON.stringify(store))}catch(e){}}
  go("#vthi-kq&e="+VX.e.id);
}
function viewVExamResult(p){
  if(!VX||!VX.done){ if(!p.mau) return go("#vthi"); startVExam(p.e); stopTick(); VX.qs.forEach((q,i)=>{const r=q.opts.indexOf(q.a); q.ans=i%6===4?(r+1)%q.opts.length:r;}); VX.left=18*60+5; VX.done=true; }
  const ok=VX.qs.filter(vRight).length, sc=ok*0.5, used=40*60-VX.left, n=VX.qs.length;
  const okA=VX.qs.filter(q=>q.part==="A"&&vRight(q)).length, okB=ok-okA;
  const msg=sc>=9?"Xuất sắc! 🏆":sc>=7?"Giỏi lắm! 🌟":sc>=5?"Khá rồi, cố thêm nhé! 👍":"Ôn lại rồi thi tiếp nhé! 💪";
  const d=new Date(), day=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`;
  const wrong=VX.qs.map((q,i)=>({q,i})).filter(o=>!vRight(o.q));
  $("#app").innerHTML=`<div class="bar"><button class="back" onclick="go('#vthi')">← Đề</button><div class="title">Kết quả thi thử Tiếng Việt</div></div>
  <div class="panel result">${p.mau?`<div class="demo">DỮ LIỆU THỬ</div>`:""}
   <h2>${msg}</h2><div class="score10">${String(sc).replace(".",",")}<span style="font-size:1.4rem;color:#64748b"> / 10</span></div>
   <div class="line">Đọc hiểu: ${okA}/5 · Luyện từ và câu: ${okB}/${n-5} · làm trong ${fmt(Math.max(0,used))}</div>
   <div class="receipt">📸 <b>Chụp màn hình này gửi cô nhé!</b><br>Tiếng Việt 4 – đề ${VX.e.name} (${VX.e.range})<br>Bài đọc: ${esc(VX.doc.ti)}<br>Điểm: <b>${String(sc).replace(".",",")} / 10</b> · đúng ${ok}/${n}<br>Ngày: ${day}</div>
   ${wrong.length?`<div class="wrong"><h3 style="margin:6px 0">🔎 Xem lại câu sai</h3>${wrong.map(({q,i})=>`<div><b>Câu ${i+1}</b> ${q.doc?esc(q.t):vT(q.t)}<br>em chọn: <span style="color:#dc2626">${q.ans==null?"(bỏ trống)":esc(q.opts[q.ans])}</span> · đúng: <span style="color:#16a34a;font-weight:800">${esc(q.a)}</span></div>`).join("")}</div>`:""}
   <div class="rowbtn"><button class="next" onclick="go('#vthi-lam&e=${VX.e.id}&r=${Date.now()}')">↻ Làm đề mới</button><button class="next" style="background:#0ea5e9;box-shadow:0 4px 0 #0369a1" onclick="go('#vthi')">Đề khác</button></div>
  </div>`;
  if(sc>=7) confetti();
}

/* ---------- TRANG CHỦ ---------- */
