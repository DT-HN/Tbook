const PHAM_VI = ["Công khai", "Bạn bè", "Chỉ mình tôi"];
const CHU_DE_HOC_TAP = [
  "Lập trình", "Toán học", "Ngoại ngữ", "Kinh tế học", "Vật lý",
  "Hóa học", "Sinh học", "Lịch sử", "Ngữ văn", "Kỹ năng học tập"
];

function soHaiChuSo(so){
    return String(so).padStart(2, "0");
}

const taoTaiKhoan = (ma, ho, ten, ngaySinh, gioiTinh, lienHe, vaiTro, tieuSu) => ({
  ma,
  ho,
  ten,
  hoTen: `${ho} ${ten}`,
  ngaySinh,
  gioiTinh,
  lienHe,
  matKhau: "123",
  vaiTro,
  tieuSu,
  anhDaiDien: ""
});

const TAI_KHOAN_MAC_DINH = [
  taoTaiKhoan("tk_admin", "Người", "Kiểm Duyệt", "01/01/1998", "Nam", "admin@tbook.vn", "admin", "Người kiểm duyệt nội dung & quản trị cộng đồng học tập Tbook."),
  taoTaiKhoan("tk_nguoi_dung_1", "Nguyễn", "Văn An", "15/08/2005", "Nam", "an@tbook.vn", "user", "Sinh viên CNTT yêu thích HTML, CSS và JavaScript thuần."),
  taoTaiKhoan("tk_ban_be_1", "Trần", "Quốc Bảo", "12/04/2004", "Nam", "bao@tbook.vn", "user", "Đam mê lập trình và thuật toán."),
  taoTaiKhoan("tk_ban_be_2", "Lê", "Minh Châu", "25/11/2006", "Nữ", "chau@tbook.vn", "user", "Học thiết kế UI/UX và phát triển giao diện Web."),
  taoTaiKhoan("tk_ban_be_3", "Phạm", "Hoàng Dũng", "03/09/2003", "Nam", "dung@tbook.vn", "user", "Chuyên gia về C++ và cấu trúc dữ liệu."),
  taoTaiKhoan("tk_ban_be_4", "Đặng", "Thu Hà", "19/02/2005", "Nữ", "ha@tbook.vn", "user", "Yêu thích phân tích dữ liệu và Python.")
];

const BAI_NEN = {
  laBanBe: true,
  daThich: false,
  daDangLai: false,
  daLuu: false,
  huuIch: true,
  trangThai: "da_duyet",
  hinhAnh: "",
  binhLuan: []
};

const BAI_VIET_MAC_DINH = [
  Object.assign({}, BAI_NEN, {
    ma: 101,
    maTacGia: "tk_nguoi_dung_1",
    tacGia: "Nguyễn Văn An",
    thoiGian: "2 ngày trước",
    tieuDe: "Tổng hợp công thức đạo hàm và tích phân cơ bản",
    noiDung: "Mình tổng hợp lại các quy tắc đạo hàm, nguyên hàm thường gặp để ôn giải tích. Khi tính tích phân xác định, hãy tìm nguyên hàm F rồi tính F(b) − F(a). Nên làm thêm các bài đổi biến và tích phân từng phần để hiểu phương pháp thay vì chỉ nhớ công thức.",
    chuDe: "Toán học",
    phamVi: "Công khai",
    luotThich: 32,
    luotDangLai: 7,
    luotChiaSe: 14,
    daLuu: true,
    tenTaiLieu: "Cong_Thuc_Giai_Tich.pdf",
    binhLuan: [{"ma": 1, "tacGia": "Lê Minh Châu", "noiDung": "Cảm ơn bạn! Mình sẽ luyện thêm phần đổi biến và tích phân từng phần."}]
  }),
  Object.assign({}, BAI_NEN, {
    ma: 102,
    maTacGia: "tk_ban_be_1",
    tacGia: "Trần Quốc Bảo",
    thoiGian: "2 ngày trước",
    tieuDe: "Ôn tiếng Anh: Phân biệt 3 thì thường gặp",
    noiDung: "Hiện tại đơn dùng cho thói quen và sự thật; hiện tại tiếp diễn dùng cho hành động đang diễn ra; quá khứ đơn dùng cho hành động đã kết thúc trong quá khứ. Mình có bảng so sánh cách dùng, dấu hiệu nhận biết và bài tập chia động từ để cả nhóm cùng luyện.",
    chuDe: "Ngoại ngữ",
    phamVi: "Bạn bè",
    luotThich: 16,
    luotDangLai: 3,
    luotChiaSe: 5,
    daThich: true,
    tenTaiLieu: "On_Tap_Cac_Thi_Tieng_Anh.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 103,
    maTacGia: "tk_ban_be_2",
    tacGia: "Lê Minh Châu",
    thoiGian: "1 ngày trước",
    tieuDe: "Cung, cầu và giá cân bằng thị trường",
    noiDung: "Nếu các yếu tố khác không đổi, khi giá tăng thì lượng cầu thường giảm và lượng cung thường tăng. Điểm giao của hai đường cung và cầu xác định giá và lượng cân bằng trong mô hình cạnh tranh. Mọi người thử vẽ đồ thị khi thu nhập người tiêu dùng tăng nhé!",
    chuDe: "Kinh tế học",
    phamVi: "Công khai",
    luotThich: 21,
    luotDangLai: 4,
    luotChiaSe: 6,
    tenTaiLieu: "So_Do_Cung_Cau.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 104,
    maTacGia: "tk_ban_be_3",
    tacGia: "Phạm Hoàng Dũng",
    thoiGian: "1 ngày trước",
    tieuDe: "Nhập môn C++: Vòng lặp for và while",
    noiDung: "Cả hai đều giúp lặp lại một khối lệnh. Dùng for khi biết trước số lần lặp; while tiện khi lặp đến lúc một điều kiện không còn đúng. Bài tập nhỏ: nhập n, tính tổng từ 1 đến n, sau đó viết lại bằng cả hai cách.",
    chuDe: "Lập trình",
    phamVi: "Công khai",
    luotThich: 45,
    luotDangLai: 12,
    luotChiaSe: 8,
    tenTaiLieu: "Bai_Tap_Vong_Lap_Cpp.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 105,
    maTacGia: "tk_ban_be_4",
    tacGia: "Đặng Thu Hà",
    thoiGian: "1 ngày trước",
    tieuDe: "So sánh nguyên phân và giảm phân",
    noiDung: "Nguyên phân tạo hai tế bào con có bộ nhiễm sắc thể như tế bào mẹ; giảm phân thông thường tạo bốn tế bào đơn bội qua hai lần phân bào. Mình tóm tắt các giai đoạn và vai trò của mỗi quá trình để dễ ôn phần di truyền.",
    chuDe: "Sinh học",
    phamVi: "Công khai",
    luotThich: 58,
    luotDangLai: 20,
    luotChiaSe: 15,
    daLuu: true,
    daThich: true,
    tenTaiLieu: "So_Sanh_Nguyen_Phan_Giam_Phan.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 106,
    maTacGia: "tk_ban_be_2",
    tacGia: "Lê Minh Châu",
    thoiGian: "8 giờ trước",
    tieuDe: "Sơ đồ ôn tập Cách mạng tháng Tám năm 1945",
    noiDung: "Mình gợi ý ôn theo bốn phần: bối cảnh, thời cơ, diễn biến khái quát và ý nghĩa lịch sử. Khi học, hãy lập trục thời gian và giải thích mối liên hệ giữa các sự kiện thay vì chỉ học thuộc ngày tháng.",
    chuDe: "Lịch sử",
    phamVi: "Công khai",
    luotThich: 27,
    luotDangLai: 5,
    luotChiaSe: 9,
    tenTaiLieu: "So_Do_Lich_Su_1945.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 107,
    maTacGia: "tk_ban_be_4",
    tacGia: "Đặng Thu Hà",
    thoiGian: "5 giờ trước",
    tieuDe: "Cách cân bằng phương trình hóa học",
    noiDung: "Đếm số nguyên tử của từng nguyên tố ở hai vế, đặt hệ số phù hợp trước công thức hóa học rồi kiểm tra lại. Không thay chỉ số trong công thức chất. Ví dụ: 2H₂ + O₂ → 2H₂O. Mình có thêm vài bài tập từ dễ đến khó.",
    chuDe: "Hóa học",
    phamVi: "Công khai",
    luotThich: 24,
    luotDangLai: 3,
    luotChiaSe: 7,
    tenTaiLieu: "Bai_Tap_Can_Bang_Hoa_Hoc.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 108,
    maTacGia: "tk_ban_be_1",
    tacGia: "Trần Quốc Bảo",
    thoiGian: "3 giờ trước",
    tieuDe: "Ôn tập định luật Newton qua ví dụ thực tế",
    noiDung: "Định luật II Newton liên hệ hợp lực với gia tốc: F = ma. Khi giải bài, hãy chọn vật khảo sát, vẽ các lực tác dụng và chiếu lực lên từng trục. Thử áp dụng với một vật trên mặt phẳng nghiêng để luyện cách phân tích lực.",
    chuDe: "Vật lý",
    phamVi: "Công khai",
    luotThich: 39,
    luotDangLai: 8,
    luotChiaSe: 11,
    tenTaiLieu: "Bai_Tap_Dinh_Luat_Newton.pdf",
    binhLuan: [{"ma": 2, "tacGia": "Đặng Thu Hà", "noiDung": "Vẽ sơ đồ các lực trước giúp mình làm bài dễ hơn hẳn."}]
  }),
  Object.assign({}, BAI_NEN, {
    ma: 109,
    maTacGia: "tk_ban_be_3",
    tacGia: "Phạm Hoàng Dũng",
    thoiGian: "1 giờ trước",
    tieuDe: "Cách lập dàn ý bài nghị luận xã hội",
    noiDung: "Một bài nghị luận cần nêu vấn đề, giải thích, phân tích bằng lập luận và dẫn chứng phù hợp, rồi rút ra bài học hoặc kết luận. Mình thường dành vài phút lập dàn ý trước để tránh lặp ý và giữ bài viết mạch lạc.",
    chuDe: "Ngữ văn",
    phamVi: "Công khai",
    luotThich: 18,
    luotDangLai: 2,
    luotChiaSe: 4,
    tenTaiLieu: "Mau_Dan_Y_Nghi_Luan.pdf"
  }),
  Object.assign({}, BAI_NEN, {
    ma: 110,
    maTacGia: "tk_nguoi_dung_1",
    tacGia: "Nguyễn Văn An",
    thoiGian: "15 phút trước",
    tieuDe: "Học hiệu quả bằng phương pháp tự kiểm tra",
    noiDung: "Sau mỗi buổi học, hãy đóng tài liệu và tự trả lời câu hỏi bằng trí nhớ, rồi đối chiếu và ghi lại phần còn sai. Lặp lại việc ôn ở các ngày khác nhau. Mình thấy cách này giúp nhận ra phần chưa hiểu thay vì chỉ đọc lại nhiều lần.",
    chuDe: "Kỹ năng học tập",
    phamVi: "Công khai",
    luotThich: 41,
    luotDangLai: 11,
    luotChiaSe: 12,
    tenTaiLieu: "Mau_Ke_Hoach_On_Tap.pdf"
  })
];

const TAI_LIEU_MAC_DINH = [
  {
    ma: 201,
    maTacGia: "tk_nguoi_dung_1",
    tacGia: "Nguyễn Văn An",
    laBanBe: true,
    trangThai: "da_duyet",
    tieuDe: "Tổng hợp 50 bài tập JavaScript DOM & Sự kiện",
    danhMuc: "JavaScript",
    dinhDang: "PDF",
    tenTep: "50_Bai_Tap_JS_DOM.pdf",
    phamVi: "Công khai",
    luotTai: 142,
    luotThich: 45
  },
  {
    ma: 202,
    maTacGia: "tk_ban_be_2",
    tacGia: "Lê Minh Châu",
    laBanBe: true,
    trangThai: "da_duyet",
    tieuDe: "Slide bài giảng Lập trình Web căn bản (HTML5 & CSS3)",
    danhMuc: "HTML/CSS",
    dinhDang: "Slide",
    tenTep: "Slide_HTML5_CSS3_Full.pptx",
    phamVi: "Bạn bè",
    luotTai: 89,
    luotThich: 31
  },
  {
    ma: 203,
    maTacGia: "tk_ban_be_4",
    tacGia: "Đặng Thu Hà",
    laBanBe: true,
    trangThai: "da_duyet",
    tieuDe: "Giáo trình nhập môn Python và xử lý dữ liệu",
    danhMuc: "Python",
    dinhDang: "PDF",
    tenTep: "Python_Co_Ban_2026.pdf",
    phamVi: "Công khai",
    luotTai: 118,
    luotThich: 39
  }
];

const BAN_BE_MAC_DINH = [
  { ma: 301, ten: "Trần Quốc Bảo", chuyenNganh: "Kỹ thuật Phần mềm", banChung: 12, trangThai: "ban_be" },
  { ma: 302, ten: "Lê Minh Châu", chuyenNganh: "Hệ thống Thông tin", banChung: 8, trangThai: "ban_be" },
  { ma: 303, ten: "Phạm Hoàng Dũng", chuyenNganh: "Khoa học Máy tính", banChung: 5, trangThai: "loi_moi" },
  { ma: 304, ten: "Đặng Thu Hà", chuyenNganh: "Công nghệ Đa phương tiện", banChung: 9, trangThai: "loi_moi" },
  { ma: 305, ten: "Vũ Phương Thảo", chuyenNganh: "An toàn Thông tin", banChung: 4, trangThai: "goi_y" },
  { ma: 306, ten: "Hoàng Gia Huy", chuyenNganh: "Trí tuệ Nhân tạo", banChung: 7, trangThai: "goi_y" }
];

const THONG_BAO_MAC_DINH = [
  {
    ma: 901,
    tenBanBe: "Trần Quốc Bảo",
    hanhDong: "vừa đăng một bài thảo luận mới:",
    tieuDeBai: "Ôn tiếng Anh: Phân biệt 3 thì thường gặp",
    maBaiViet: 102,
    thoiGian: "2 ngày trước",
    chuaDoc: true
  },
  {
    ma: 902,
    tenBanBe: "Lê Minh Châu",
    hanhDong: "vừa chia sẻ một bài viết kèm tài liệu mới:",
    tieuDeBai: "Cung, cầu và giá cân bằng thị trường",
    maBaiViet: 103,
    thoiGian: "1 ngày trước",
    chuaDoc: true
  },
  {
    ma: 903,
    tenBanBe: "Lê Minh Châu",
    hanhDong: "đã bình luận trong bài viết của bạn:",
    tieuDeBai: "Tổng hợp công thức đạo hàm và tích phân cơ bản",
    maBaiViet: 101,
    thoiGian: "1 ngày trước",
    chuaDoc: false
  }
];

const BAO_CAO_MAC_DINH = [
  {
    ma: 501,
    loaiMucTieu: "Bài thảo luận",
    maMucTieu: 102,
    tieuDe: "Ôn tiếng Anh: Phân biệt 3 thì thường gặp",
    tacGia: "Trần Quốc Bảo",
    lyDo: "Cần kiểm tra đáp án bài tập trong tài liệu trước khi phổ biến rộng rãi",
    nguoiBaoCao: "Phạm Hoàng Dũng",
    mucUuTien: "Cao",
    trangThai: "cho_xu_ly"
  }
];

// Hàm dùng chung: vận dụng vòng lặp, mảng, DOM và chuỗi.
function timTheoThuocTinh(ds, tenThuocTinh, giaTri) {
  for (let i = 0; i < ds.length; i++) {
    if (ds[i][tenThuocTinh] === giaTri) return ds[i];
  }
}

function giaTriO(id) {
  const o = document.getElementById(id);
  return o ? o.value : "";
}

function batTatLopTheoId(id, lop, bat) {
  const el = document.getElementById(id);
  if (!el) return;
  if (bat) el.classList.add(lop);
  else el.classList.remove(lop);
}

function themLopTheoId(id, lop) {
  const el = document.getElementById(id);
  if (el) el.classList.add(lop);
}

function boLopTheoId(id, lop) {
  const el = document.getElementById(id);
  if (el) el.classList.remove(lop);
}

function datThuocTinhTheoId(id, ten, giaTri) {
  const el = document.getElementById(id);
  if (el) el.setAttribute(ten, giaTri);
}

function boLopCacPhanTu(selector, lop) {
  const ds = document.querySelectorAll(selector);
  for (let i = 0; i < ds.length; i++) ds[i].classList.remove(lop);
}

function chiCoChuSo(chuoi) {
  if (!chuoi.length) return false;
  for (let i = 0; i < chuoi.length; i++) {
    if (chuoi.charAt(i) < "0" || chuoi.charAt(i) > "9") return false;
  }
  return true;
}

function laSoDienThoaiHopLe(chuoi) {
  return chuoi.length >= 9 && chuoi.length <= 11 && chiCoChuSo(chuoi);
}

function laEmailHopLe(chuoi) {
  // Tách email thành hai phần, kiểm tra khoảng trắng, dấu @ và dấu chấm.
  const cacPhan = chuoi.split("@");
  if (cacPhan.length !== 2 || !cacPhan[0] || !cacPhan[1]) return false;
  for (let i = 0; i < chuoi.length; i++) {
    if (!chuoi.charAt(i).trim()) return false;
  }
  const tenMien = cacPhan[1];
  const dauCham = tenMien.indexOf(".", 1);
  return dauCham > 0 && dauCham < tenMien.length - 1;
}

function lienHeDaTonTai(ds, lienHe, maBoQua) {
  for (let i = 0; i < ds.length; i++) {
    const tk = ds[i];
    const laTaiKhoanCanBoQua = maBoQua != null && String(tk.ma) === String(maBoQua);
    if (!laTaiKhoanCanBoQua && tk.lienHe.toLowerCase() === lienHe.toLowerCase()) return true;
  }
  return false;
}

// Dùng API URL của trình duyệt để đọc đường dẫn có dấu tiếng Việt đúng chuẩn.
function layThamSoUrl(ten) {
  return new URLSearchParams(location.search).get(ten);
}

function saoChepDuLieu(duLieu) {
  return JSON.parse(JSON.stringify(duLieu));
}

function taoKho(khoa, macDinh) {
  return {
    lay: function () {
      // Xử lý dữ liệu lưu bị lỗi để trang vẫn hoạt động.
      try {
        const duLieu = localStorage.getItem(khoa);
        return duLieu ? JSON.parse(duLieu) : saoChepDuLieu(macDinh);
      } catch (loi) {
        return saoChepDuLieu(macDinh);
      }
    },
    luu: function (danhSach) {
      localStorage.setItem(khoa, JSON.stringify(danhSach));
    }
  };
}

// Chuyển danh sách mẫu cũ sang quan hệ giữa các mã tài khoản.
// Danh sách cũ thuộc tài khoản Nguyễn Văn An; không dùng chung cho tất cả tài khoản.
function taoKetNoiBanDau() {
  const khoCu = taoKho("ban_be", BAN_BE_MAC_DINH).lay();
  const taiKhoan = taoKho("tai_khoan", TAI_KHOAN_MAC_DINH).lay();
  const daThem = [];
  const ketQua = [];
  if (!Array.isArray(khoCu)) return ketQua;
  for (let i = 0; i < khoCu.length; i++) {
    const ban = khoCu[i];
    const tk = timTheoThuocTinh(taiKhoan, "hoTen", ban.ten);
    if (!tk || tk.ma === "tk_nguoi_dung_1" || daThem.includes(String(tk.ma))) continue;
    if (ban.trangThai !== "ban_be" && ban.trangThai !== "loi_moi") continue;
    daThem.push(String(tk.ma));
    ketQua.push({
      maNguoiGui: tk.ma,
      maNguoiNhan: "tk_nguoi_dung_1",
      trangThai: ban.trangThai === "ban_be" ? "da_ket_ban" : "cho_xu_ly"
    });
  }
  return ketQua;
}

const KHOA_NGUOI_DUNG = "nguoi_dung";

const KhoDuLieu = {
  taiKhoan: taoKho("tai_khoan", TAI_KHOAN_MAC_DINH),
  baiViet: taoKho("bai_viet", BAI_VIET_MAC_DINH),
  taiLieu: taoKho("tai_lieu", TAI_LIEU_MAC_DINH),
  ketNoi: taoKho("ket_noi", taoKetNoiBanDau()),
  thongBao: taoKho("thong_bao", THONG_BAO_MAC_DINH),
  baoCao: taoKho("bao_cao", BAO_CAO_MAC_DINH),
  nguoiDung: {
    lay: () => {
      try {
        return JSON.parse(localStorage.getItem(KHOA_NGUOI_DUNG));
      } catch {
        return null;
      }
    },
    dat: (nguoiDung) =>
      nguoiDung
        ? localStorage.setItem(KHOA_NGUOI_DUNG, JSON.stringify(nguoiDung))
        : localStorage.removeItem(KHOA_NGUOI_DUNG)
  }
};

if (localStorage.getItem("ket_noi") === null) {
  KhoDuLieu.ketNoi.luu(KhoDuLieu.ketNoi.lay());
}

// Đổi email của tài khoản mẫu đã lưu, không sửa email của tài khoản tự đăng ký.
function capNhatThuongHieuTaiKhoanMau() {
  const ds = KhoDuLieu.taiKhoan.lay();
  let daDoi = false;
  for (let i = 0; i < ds.length; i++) {
    const tk = ds[i];
    const mau = timTheoThuocTinh(TAI_KHOAN_MAC_DINH, "ma", tk.ma);
    if (!mau) continue;
    const emailCu = mau.lienHe.replace("@tbook.vn", "@edu.vn");
    let trungEmail = false;
    for (let j = 0; j < ds.length; j++) {
      const item = ds[j];
      if (item.ma !== tk.ma && item.lienHe && item.lienHe.toLowerCase() === mau.lienHe) {
        trungEmail = true;
        break;
      }
    }
    if (tk.lienHe === emailCu && !trungEmail) {
      tk.lienHe = mau.lienHe;
      daDoi = true;
    }
    if (tk.tieuSu && tk.tieuSu === mau.tieuSu.replace("Tbook", "Edu") && tk.tieuSu !== mau.tieuSu) {
      tk.tieuSu = mau.tieuSu;
      daDoi = true;
    }
  }
  if (daDoi) {
    KhoDuLieu.taiKhoan.luu(ds);
    const dangNhap = KhoDuLieu.nguoiDung.lay();
    const tk = dangNhap && timTheoThuocTinh(ds, "ma", dangNhap.ma);
    if (tk) KhoDuLieu.nguoiDung.dat(tk);
  }
}
capNhatThuongHieuTaiKhoanMau();

// Cập nhật nội dung mẫu một lần; không xóa bài tự đăng, tài khoản hoặc tương tác đã lưu.
function capNhatBaiVietMauDaMon() {
  const khoa = "tbook_mau_da_mon_v1";
  if (localStorage.getItem(khoa)) return;
  const tieuDeCu = {"101": "Chia sẻ Sơ đồ tư duy CSS Grid & Flexbox Responsive toàn tập", "102": "Cách tổ chức LocalStorage cho đồ án JavaScript thuần", "103": "Tổng hợp câu hỏi ôn tập thực hành HTML5, CSS3 & DOM", "104": "Hướng dẫn cài đặt môi trường C++ với MinGW", "105": "Tài liệu tự học Python cơ bản"};
  if (localStorage.getItem("bai_viet") !== null) {
    const ds = KhoDuLieu.baiViet.lay();
    if (Array.isArray(ds)) {
      for (let i = 0; i < ds.length; i++) {
        const b = ds[i];
        const mau = timTheoThuocTinh(BAI_VIET_MAC_DINH, "ma", b.ma);
        if (!mau || b.tieuDe !== tieuDeCu[b.ma] || b.maTacGia !== mau.maTacGia) continue;
        const binhLuan = b.binhLuan || [];
        for (let j = 0; j < binhLuan.length; j++) {
          const bl = binhLuan[j];
          if (b.ma === 101 && bl.ma === 1 && bl.noiDung === "Cảm ơn bạn nhiều! Phần @media query giải thích rất trực quan.") {
            bl.noiDung = mau.binhLuan[0].noiDung;
          }
        }
        b.tieuDe = mau.tieuDe;
        b.noiDung = mau.noiDung;
        b.chuDe = mau.chuDe;
        b.tenTaiLieu = mau.tenTaiLieu;
        b.thoiGian = mau.thoiGian;
        b.binhLuan = binhLuan;
      }
      // Không khôi phục những bài 101–105 đã xóa.
      for (let i = 0; i < BAI_VIET_MAC_DINH.length; i++) {
        const b = BAI_VIET_MAC_DINH[i];
        if (b.ma >= 106 && !timTheoThuocTinh(ds, "ma", b.ma)) ds.push(saoChepDuLieu(b));
      }
      KhoDuLieu.baiViet.luu(ds);
    }
  }
  if (localStorage.getItem("thong_bao") !== null) {
    const ds = KhoDuLieu.thongBao.lay();
    if (Array.isArray(ds)) {
      for (let i = 0; i < ds.length; i++) {
        const tb = ds[i];
        const mau = timTheoThuocTinh(BAI_VIET_MAC_DINH, "ma", tb.maBaiViet);
        const thongBaoMau = timTheoThuocTinh(THONG_BAO_MAC_DINH, "ma", tb.ma);
        if (mau && tb.tieuDeBai === tieuDeCu[tb.maBaiViet]) {
          tb.tieuDeBai = mau.tieuDe;
          if (thongBaoMau && thongBaoMau.thoiGian) tb.thoiGian = thongBaoMau.thoiGian;
        }
      }
      KhoDuLieu.thongBao.luu(ds);
    }
  }
  if (localStorage.getItem("bao_cao") !== null) {
    const ds = KhoDuLieu.baoCao.lay();
    if (Array.isArray(ds)) {
      for (let i = 0; i < ds.length; i++) {
        const bc = ds[i];
        if (bc.ma === 501 && bc.maMucTieu === 102 && bc.tieuDe === tieuDeCu[102]) {
          bc.tieuDe = timTheoThuocTinh(BAI_VIET_MAC_DINH, "ma", 102).tieuDe;
          if (bc.lyDo === "Cần kiểm tra tệp đính kèm .zip trước khi phổ biến rộng rãi") bc.lyDo = BAO_CAO_MAC_DINH[0].lyDo;
        }
      }
      KhoDuLieu.baoCao.luu(ds);
    }
  }
  localStorage.setItem(khoa, "1");
}
capNhatBaiVietMauDaMon();

const layNguoiDung = () => KhoDuLieu.nguoiDung.lay();

const cungMa = (a, b) => a != null && b != null && String(a) === String(b);

function layTaiKhoanTheoMa(ma) {
  const ds = KhoDuLieu.taiKhoan.lay();
  for (let i = 0; i < ds.length; i++) {
    if (cungMa(ds[i].ma, ma)) return ds[i];
  }
}
function ketNoiGiuaHaiNguoi(ketNoi, maA, maB) {
  return (cungMa(ketNoi.maNguoiGui, maA) && cungMa(ketNoi.maNguoiNhan, maB)) ||
         (cungMa(ketNoi.maNguoiGui, maB) && cungMa(ketNoi.maNguoiNhan, maA));
}

function timKetNoi(maA, maB) {
  const ds = KhoDuLieu.ketNoi.lay();
  for (let i = 0; i < ds.length; i++) {
    if (ketNoiGiuaHaiNguoi(ds[i], maA, maB)) return ds[i];
  }
}

// Mốc cố định cho thời gian tương đối của bài mẫu.
if (!localStorage.getItem("mocTbook")) localStorage.setItem("mocTbook",String(Date.now()));
