// ====== SỬA NỘI DUNG Ở ĐÂY ======
// Chỉ thay chữ nằm giữa hai dấu " ". Lưu file rồi tải lại trang là thấy.

const NOI_DUNG = {
  // Tên hoặc biệt danh của bạn ấy. Để trống thì trang tự gọi là "cậu".
  tenBanAy: "",

  // Tên ký cuối thư.
  tenCuaBan: "Shin",

  // Nhạc riêng: chép file vào thư mục này rồi ghi tên, ví dụ "nhac.mp3".
  // Để trống thì trang tự chơi điệu hộp nhạc "Auld Lang Syne".
  nhac: "",

  phongThu: {
    tieuDe: "Có một lá thư gửi riêng cho cậu",
    moTa: "Bật loa lên một chút nhé, tớ có để nhạc bên trong.",
  },

  giaoThua: {
    truoc: "Năm 2027 đang trên đường tới",
    sau: "Chúc mừng năm mới 2027!",
    sauMoTa: "Pháo hoa này là của cậu. Chạm vào đâu, trời sáng ở đó.",
  },

  moDau: [
    "Năm cũ có ngày vui, có ngày mệt, có cả những ngày chẳng biết gọi tên là gì. Vậy mà cậu đã đi qua hết, từng ngày một.",
    "Tớ mong năm nay cậu ngẩng lên là thấy điều gì đó lấp lánh, dù chỉ là một điều nhỏ xíu.",
  ],

  // Mỗi ảnh: lời nhắn hiện ra khi lật lại (sau).
  album: [
    { anh: 4, moTaAnh: "Đứng trước bức tường thường xuân, tay xách túi",
      sau: "Mong năm nay cậu nhìn về đâu cũng thấy một con đường muốn đi, và đủ can đảm để bước bước đầu tiên." },
    { anh: 5, moTaAnh: "Ngồi trên ghế gỗ trước hàng tre",
      sau: "Cậu không cần lúc nào cũng phải cố. Mệt thì cứ ngồi xuống, nghỉ xong mình đi tiếp, chẳng ai trách cậu cả." },
    { anh: 6, moTaAnh: "Ngồi nghiêng người bên hàng tre",
      sau: "Chúc cậu có những khoảng lặng thật dễ chịu, kiểu yên tĩnh mà không thấy cô đơn." },
    { anh: 8, moTaAnh: "Chống cằm bên bàn ăn trong nhà hàng",
      sau: "Chúc cậu ăn ngon cả năm, gọi món nào trúng món đó, và luôn có người ngồi đối diện để kể chuyện." },
    { anh: 9, moTaAnh: "Mặc áo tím, đeo kính gọng mảnh",
      sau: "Mong năm mới dịu dàng với cậu, như cách cậu vẫn luôn dịu dàng với mọi người." },
    { anh: 12, moTaAnh: "Mặc đồ trắng, đứng cạnh bể cá và bình hoa loa kèn",
      sau: "Chúc cậu gặp thật nhiều nơi đẹp, và nơi nào cũng có một góc khiến cậu muốn nán lại." },
    { anh: 13, moTaAnh: "Mặc áo trắng trễ vai, mỉm cười cạnh bể cá",
      sau: "Giữ nụ cười này giúp tớ nhé. Hôm nào lỡ đánh rơi thì nhắn tớ, tớ đi tìm cùng." },
    { anh: 14, moTaAnh: "Mặc váy đen, ngồi trước cửa kính quán cà phê",
      sau: "Năm nay mình lại đi cà phê nhé. Bận mấy cũng phải chừa cho nhau một buổi." },
  ],
  albumGoiY: "Lật ảnh để xem những lời nhắn",
  albumXong: "Lật hết ảnh rồi, trời cũng vừa sáng.",

  lixi: [
    { ten: "Lộc sức khỏe", loi: "Chúc cậu ăn được, ngủ được, ít ốm vặt, và nhớ uống nước mà không cần ai nhắc." },
    { ten: "Lộc bình yên", loi: "Chúc cậu có những tối ngủ thật ngon và những sáng thức dậy không phải lo gì." },
    { ten: "Lộc công việc", loi: "Chúc cậu làm đâu trôi đó, công sức bỏ ra đều có người nhìn thấy và trân trọng." },
    { ten: "Lộc yêu thương", loi: "Chúc cậu luôn được yêu thương đúng cách: từ gia đình, từ bạn bè, và từ chính cậu nữa." },
    { ten: "Lộc tiền bạc", loi: "Chúc ví cậu luôn dày, giỏ hàng luôn được chốt, và cuối tháng vẫn còn dư." },
    { ten: "Lộc niềm vui", loi: "Chúc cậu có thật nhiều chuyện vui để kể, và nhớ kể cho tớ nghe đầu tiên." },
  ],

  // Góc bí mật. Muốn bỏ ảnh nào thì xóa nguyên dòng { ... } của ảnh đó
  // và xóa luôn file ảnh tương ứng trong thư mục "anh".
  biMat: [
    { anh: 7, moTaAnh: "Chụp cận mặt, đang lè lưỡi" },
    { anh: 11, moTaAnh: "Ngước lên lườm và lè lưỡi" },
    { anh: 10, moTaAnh: "Ngủ say bên gấu bông, tay vẫn cầm điện thoại" },
  ],
  biMatKet: "kkkk:))))",

  thu: [
    "Cảm ơn cậu vì đã đi qua một năm dài mà vẫn cười.",
    "Tớ không chúc cậu một năm hoàn hảo, vì chắc chẳng năm nào như thế. Tớ chúc cậu một năm mà ngày vui thì vui hết mình, còn ngày buồn thì qua thật nhanh. Chúc cậu tin mình hơn một chút, thương mình nhiều hơn một chút, và đừng quên là cậu đã làm tốt lắm rồi.",
    "Năm nay, nếu có ngày nào mệt quá, nhớ là luôn có tớ ở đây. Không cần lý do gì cả, cứ nhắn một câu là được.",
    "Chúc cậu và gia đình năm mới bình an, mạnh khỏe và thật nhiều yêu thương.",
  ],

  denTroi: {
    tieuDe: "Thả một điều ước lên trời",
    moTa: "Viết điều cậu mong nhất năm nay. Nó không được gửi đi đâu cả, chỉ mình cậu biết.",
    xong: "Điều ước đang bay lên rồi. Chúc cậu năm nay được toại nguyện.",
  },
};
