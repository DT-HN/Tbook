function khoiTaoNgaySinh() {
  const ngayEl = document.getElementById("dkNgay");
  const thangEl = document.getElementById("dkThang");
  const namEl = document.getElementById("dkNam");
  if (!ngayEl || !thangEl || !namEl) return;

  let dsNgay = '<option value="">Ngày</option>';
  for (let i = 1; i <= 31; i++) {
    dsNgay += `<option value="${soHaiChuSo(i)}">${i}</option>`;
  }
  ngayEl.innerHTML = dsNgay;

  let dsThang = '<option value="">Tháng</option>';
  for (let i = 1; i <= 12; i++) {
    dsThang += `<option value="${soHaiChuSo(i)}">Tháng ${i}</option>`;
  }
  thangEl.innerHTML = dsThang;

  const namHienTai = new Date().getFullYear();
  let dsNam = `<option value="">Năm</option>`;
  for (let y = namHienTai; y >= 1950; y--) {
    dsNam += `<option value="${y}">${y}</option>`;
  }
  namEl.innerHTML = dsNam;
}

function hienThiThongBaoXacThuc(loai, noiDung) {
  const hop = document.getElementById("hopThongBaoXacThuc");
  if (!hop) return;
  if (!noiDung) {
    hop.className = "hop-thong-bao-xac-thuc an";
    hop.textContent = "";
    return;
  }
  hop.className = `hop-thong-bao-xac-thuc ${loai}`;
  hop.textContent = noiDung;
}

function chuyenTabXacThuc(tenTab) {
  const laDangKy = tenTab === "dang-ky";
  batTatLopTheoId("nutTabDangNhap", "dang-chon", !laDangKy);
  batTatLopTheoId("nutTabDangKy", "dang-chon", laDangKy);
  batTatLopTheoId("bieuMauDangNhap", "an", laDangKy);
  batTatLopTheoId("bieuMauDangKy", "an", !laDangKy);

  const tieuDe = document.getElementById("tieuDeXacThuc");
  const moTa = document.getElementById("moTaXacThuc");
  if (tieuDe) tieuDe.textContent = laDangKy ? "Tạo tài khoản mới" : "Đăng nhập";
  if (moTa) {
    moTa.textContent = laDangKy
      ? "Điền thông tin bên dưới để tham gia cộng đồng học tập Tbook."
      : "Nhập số di động hoặc email và mật khẩu để tiếp tục vào Tbook.";
  }
  hienThiThongBaoXacThuc("", "");
}

function dienTaiKhoanMau(lienHe, matKhau) {
  chuyenTabXacThuc("dang-nhap");
  document.getElementById("dnLienHe").value = lienHe;
  document.getElementById("dnMatKhau").value = matKhau;
}

function xuLyDangNhap() {
  const lienHe = giaTriO("dnLienHe").trim().toLowerCase();
  const matKhau = giaTriO("dnMatKhau");

  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();
  let taiKhoan = null;
  for (let i = 0; i < dsTaiKhoan.length; i++) {
    const tk = dsTaiKhoan[i];
    if (tk.lienHe.toLowerCase() === lienHe && tk.matKhau === matKhau) {
      taiKhoan = tk;
      break;
    }
  }

  if (!taiKhoan) {
    hienThiThongBaoXacThuc("loi", "Số di động/Email hoặc mật khẩu không chính xác!");
    return false;
  }

  KhoDuLieu.nguoiDung.dat(taiKhoan);
  hienThiThongBaoXacThuc("thanh-cong", `Xin chào ${taiKhoan.hoTen}! Đang chuyển hướng...`);
  setTimeout(() => {
    location.href = taiKhoan.vaiTro === "admin" ? "admin.html" : "index.html";
  }, 600);
  return false;
}

function xuLyDangKy() {
  const ho = giaTriO("dkHo").trim();
  const ten = giaTriO("dkTen").trim();
  const ngay = giaTriO("dkNgay");
  const thang = giaTriO("dkThang");
  const nam = giaTriO("dkNam");
  const gioiTinh = giaTriO("dkGioiTinh");
  const lienHe = giaTriO("dkLienHe").trim();
  const matKhau = giaTriO("dkMatKhau");

  const laEmail = laEmailHopLe(lienHe);
  const laSoDienThoai = laSoDienThoaiHopLe(lienHe);
  const dsTaiKhoan = KhoDuLieu.taiKhoan.lay();

  if (!ho || !ten) {
    hienThiThongBaoXacThuc("loi", "Vui lòng nhập đầy đủ Họ và Tên.");
    return false;
  }
  if (!ngay || !thang || !nam) {
    hienThiThongBaoXacThuc("loi", "Vui lòng chọn đầy đủ Ngày, Tháng và Năm sinh.");
    return false;
  }
  if (!gioiTinh) {
    hienThiThongBaoXacThuc("loi", "Vui lòng chọn Giới tính.");
    return false;
  }
  if (!laEmail && !laSoDienThoai) {
    hienThiThongBaoXacThuc("loi", "Vui lòng nhập Số di động (9-11 chữ số) hoặc Email hợp lệ.");
    return false;
  }
  if (matKhau.length < 6) {
    hienThiThongBaoXacThuc("loi", "Mật khẩu phải có ít nhất 6 ký tự.");
    return false;
  }
  if (lienHeDaTonTai(dsTaiKhoan, lienHe)) {
    hienThiThongBaoXacThuc("loi", "Số di động hoặc email này đã được đăng ký!");
    return false;
  }

  const ngaySinh = `${ngay}/${thang}/${nam}`;
  const taiKhoanMoi = {
    ma: "tk_" + Date.now(),
    ho,
    ten,
    hoTen: `${ho} ${ten}`,
    ngaySinh,
    gioiTinh,
    lienHe,
    matKhau,
    vaiTro: "user",
    tieuSu: `Thành viên cộng đồng học tập Tbook • Ngày sinh: ${ngaySinh}`,
    anhDaiDien: ""
  };

  dsTaiKhoan.push(taiKhoanMoi);
  KhoDuLieu.taiKhoan.luu(dsTaiKhoan);
  KhoDuLieu.nguoiDung.dat(taiKhoanMoi);
  hienThiThongBaoXacThuc("thanh-cong", `Đăng ký thành công! Chào mừng ${taiKhoanMoi.hoTen}...`);
  setTimeout(() => {
    location.href = "index.html";
  }, 700);
  return false;
}

document.addEventListener("DOMContentLoaded", () => {
  khoiTaoNgaySinh();
  const tab = layThamSoUrl("tab");
  chuyenTabXacThuc(tab === "dang-ky" ? "dang-ky" : "dang-nhap");
});