let laHoSoCuaToi = true;

function hienThiAnhDaiDienCaNhan(hoSo) {
  const img = document.getElementById("anhDaiDienCaNhanImg");
  const chu = document.getElementById("anhDaiDienCaNhanChu");
  const coAnh = Boolean(hoSo.anhDaiDien);

  if (img) {
    img.classList.toggle("an", !coAnh);
    if (coAnh) img.src = hoSo.anhDaiDien;
  }
  if (chu) {
    chu.classList.toggle("an", coAnh);
    if (!coAnh) chu.textContent = chuCaiDau(hoSo.hoTen);
  }
}

function xuLyBamAnhDaiDienCaNhan() {
  if (!laHoSoCuaToi || !layNguoiDung()) return;
  const input = document.getElementById("chonAnhDaiDienCaNhan");
  if (!input) return;
  input.value = ""; // Cho phép chọn lại cùng một tệp.
  input.click();
}

// FileReader và Canvas là API cần thiết để chọn ảnh thật và lưu ảnh nhỏ vào LocalStorage.
// Sử dụng sự kiện onload như nội dung DOM Event, không dùng Promise hoặc async/await.
function docAnhDaiDien(tep, khiDocXong, khiLoi) {
  const reader = new FileReader();
  reader.onerror = khiLoi;
  reader.onload = function () {
    const anh = new Image();
    anh.onerror = khiLoi;
    anh.onload = function () {
      try {
        const w = anh.naturalWidth;
        const h = anh.naturalHeight;
        if (!w || !h) {
          khiLoi();
          return;
        }
        let canhLon = w;
        if (h > w) canhLon = h;
        let tyLe = 1;
        if (canhLon > 512) tyLe = 512 / canhLon;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(w * tyLe);
        canvas.height = Math.round(h * tyLe);
        if (canvas.width < 1) canvas.width = 1;
        if (canvas.height < 1) canvas.height = 1;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          khiLoi();
          return;
        }
        ctx.drawImage(anh, 0, 0, canvas.width, canvas.height);
        const duLieu = canvas.toDataURL("image/webp", 0.85);
        if (duLieu.slice(0, 11) !== "data:image/") {
          khiLoi();
          return;
        }
        khiDocXong(duLieu);
      } catch (loi) {
        khiLoi();
      }
    };
    anh.src = reader.result;
  };
  try {
    reader.readAsDataURL(tep);
  } catch (loi) {
    khiLoi();
  }
}

function luuAnhDaiDienCaNhan(duLieuAnh, maTaiKhoan) {
  const nd = layNguoiDung();
  if (!laHoSoCuaToi || !nd || !cungMa(nd.ma, maTaiKhoan)) return false;
  const dsCu = KhoDuLieu.taiKhoan.lay();
  const dsMoi = [];
  const ndMoi = Object.assign({}, nd, { anhDaiDien: duLieuAnh });
  let timThay = false;
  for (let i = 0; i < dsCu.length; i++) {
    const tk = dsCu[i];
    if (cungMa(tk.ma, nd.ma)) {
      dsMoi.push(Object.assign({}, tk, { anhDaiDien: duLieuAnh }));
      timThay = true;
    } else {
      dsMoi.push(tk);
    }
  }
  if (!timThay) return false;
  // Giữ kho cũ nếu trình duyệt từ chối lưu vì dung lượng.
  KhoDuLieu.taiKhoan.luu(dsMoi);
  try {
    KhoDuLieu.nguoiDung.dat(ndMoi);
  } catch (loi) {
    KhoDuLieu.taiKhoan.luu(dsCu);
    throw loi;
  }
  const hoSo = trangThaiBangTin.nguoiDungHoSo;
  if (hoSo && cungMa(hoSo.ma, ndMoi.ma)) {
    trangThaiBangTin.nguoiDungHoSo = ndMoi;
  }
  hienThiAnhDaiDienCaNhan(ndMoi);
  hienThiDauTrang();
  hienThiBangTin();
  return true;
}

function xuLyChonAnhDaiDienCaNhan(input) {
  const nd = layNguoiDung();
  const tep = input && input.files && input.files[0];
  if (!laHoSoCuaToi || !nd || !tep) return;
  if (tep.type.slice(0, 6) !== "image/" || tep.type === "image/svg+xml") {
    alert("Vui lòng chọn tệp ảnh JPG, PNG, WEBP hoặc GIF.");
    return;
  }
  if (tep.size > 20 * 1024 * 1024) {
    alert("Vui lòng chọn ảnh có dung lượng không quá 20 MB.");
    return;
  }
  function baoLoiAnh() {
    alert("Không thể đổi ảnh đại diện. Hãy thử ảnh khác hoặc kiểm tra dung lượng lưu trữ của trình duyệt.");
  }
  docAnhDaiDien(tep, function (duLieuAnh) {
    luuAnhDaiDienCaNhan(duLieuAnh, nd.ma);
  }, baoLoiAnh);
}

function hienThiThongTinHoSo(hoSo) {
  hienThiAnhDaiDienCaNhan(hoSo);
  document.getElementById("tenTrangCaNhan").textContent = hoSo.hoTen;
  document.getElementById("phuDeCaNhan").textContent = hoSo.tieuSu || "Thành viên học tập Tbook";
  const dsGioiThieu = document.getElementById("danhSachGioiThieuCaNhan");
  if (dsGioiThieu) {
    dsGioiThieu.innerHTML = `
      <li><strong>Ngày sinh:</strong> ${thoatHtml(hoSo.ngaySinh || "Chưa cập nhật")}</li>
      <li><strong>Giới tính:</strong> ${thoatHtml(hoSo.gioiTinh || "Chưa cập nhật")}</li>
      <li><strong>Liên hệ:</strong> ${thoatHtml(hoSo.lienHe || "Chưa cập nhật")}</li>
    `;
  }

}

function ngaySinhSangIso(ngaySinh) {
  const chuoi = ngaySinh || "";
  const ngayThangNam = chuoi.split("/");
  if (ngayThangNam.length === 3 &&
      ngayThangNam[0].length === 2 && ngayThangNam[1].length === 2 && ngayThangNam[2].length === 4 &&
      chiCoChuSo(ngayThangNam[0]) && chiCoChuSo(ngayThangNam[1]) && chiCoChuSo(ngayThangNam[2])) {
    return ngayThangNam[2] + "-" + ngayThangNam[1] + "-" + ngayThangNam[0];
  }
  if (dungDinhDangNgayIso(chuoi)) return chuoi;
  return "";
}

function dungDinhDangNgayIso(ngay) {
  if (typeof ngay !== "string") return false;
  const ds = ngay.split("-");
  return ds.length === 3 && ds[0].length === 4 && ds[1].length === 2 && ds[2].length === 2 &&
    chiCoChuSo(ds[0]) && chiCoChuSo(ds[1]) && chiCoChuSo(ds[2]);
}

function ngayHomNayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${soHaiChuSo(d.getMonth()+1)}-${soHaiChuSo(d.getDate())}`;
}

function ngaySinhHopLe(ngay) {
  if (!dungDinhDangNgayIso(ngay) || ngay < "1900-01-01" || ngay > ngayHomNayIso()) return false;
  const ds = ngay.split("-");
  const nam = Number(ds[0]);
  const thang = Number(ds[1]);
  const ngaySo = Number(ds[2]);
  if (thang < 1 || thang > 12 || ngaySo < 1) return false;
  const soNgay = [31,28,31,30,31,30,31,31,30,31,30,31];
  if (nam % 400 === 0 || (nam % 4 === 0 && nam % 100 !== 0)) soNgay[1] = 29;
  return ngaySo <= soNgay[thang - 1];
}

function moHopThoaiChinhSuaHoSo() {
  const nd = layNguoiDung();
  if (!laHoSoCuaToi || !nd) return;
  document.getElementById("suaTieuSu").value = nd.tieuSu || "";
  const ngay = document.getElementById("suaNgaySinh");
  ngay.max = ngayHomNayIso();
  ngay.value = ngaySinhSangIso(nd.ngaySinh);
  document.getElementById("suaGioiTinh").value = nd.gioiTinh || "Không muốn tiết lộ";
  document.getElementById("suaLienHe").value = nd.lienHe || "";
  document.getElementById("loiSuaHoSo").textContent = "";
  document.getElementById("nenChinhSuaHoSo").classList.add("dang-mo");
  document.getElementById("suaTieuSu").focus();
}

function xuLyLuuHoSo() {
  const nd = layNguoiDung();
  if (!laHoSoCuaToi || !nd) return false;
  const loiEl = document.getElementById("loiSuaHoSo");
  const baoLoi = (noiDung) => { loiEl.textContent = noiDung; return false; };
  const tieuSu = document.getElementById("suaTieuSu").value.trim();
  const ngay = document.getElementById("suaNgaySinh").value;
  const gioiTinh = document.getElementById("suaGioiTinh").value;
  const lienHe = document.getElementById("suaLienHe").value.trim();
  if (tieuSu.length > 240) return baoLoi("Tiểu sử không được vượt quá 240 ký tự.");
  if (!ngaySinhHopLe(ngay)) return baoLoi("Vui lòng chọn ngày sinh hợp lệ, không ở tương lai.");
  if (!["Nam", "Nữ", "Tùy chỉnh", "Không muốn tiết lộ"].includes(gioiTinh)) return baoLoi("Vui lòng chọn giới tính.");
  if (lienHe.length > 254 || !(laEmailHopLe(lienHe) || laSoDienThoaiHopLe(lienHe))) {
    return baoLoi("Vui lòng nhập email hoặc số điện thoại hợp lệ (9–11 chữ số).");
  }
  const dsCu = KhoDuLieu.taiKhoan.lay();
  if (lienHeDaTonTai(dsCu, lienHe, nd.ma)) {
    return baoLoi("Thông tin liên hệ này đã được tài khoản khác sử dụng.");
  }
  const cacPhan = ngay.split("-");
  const thayDoi = { tieuSu, ngaySinh: cacPhan[2] + "/" + cacPhan[1] + "/" + cacPhan[0], gioiTinh, lienHe };
  const ndMoi = Object.assign({}, nd, thayDoi);
  const dsMoi = [];
  let timThay = false;
  for (let i = 0; i < dsCu.length; i++) {
    const tk = dsCu[i];
    if (cungMa(tk.ma, nd.ma)) {
      dsMoi.push(Object.assign({}, tk, thayDoi));
      timThay = true;
    } else {
      dsMoi.push(tk);
    }
  }
  if (!timThay) return baoLoi("Không tìm thấy tài khoản.");
  try {
    KhoDuLieu.taiKhoan.luu(dsMoi);
    try { KhoDuLieu.nguoiDung.dat(ndMoi); }
    catch (loi) { KhoDuLieu.taiKhoan.luu(dsCu); throw loi; }
  } catch (loi) { return baoLoi("Không lưu được thông tin. Vui lòng thử lại."); }
  trangThaiBangTin.nguoiDungHoSo = ndMoi;
  hienThiThongTinHoSo(ndMoi);
  hienThiDauTrang();
  hienThiBangTin();
  dongHopThoai("nenChinhSuaHoSo");
  return false;
}

function chonTabCaNhan(tenTab) {
  trangThaiBangTin.tabCaNhan = tenTab;
  batTatLopTheoId("tabBaiViet", "dang-chon", tenTab === "bai_viet");
  batTatLopTheoId("tabDangLai", "dang-chon", tenTab === "dang_lai");
  hienThiBangTin();
  const khung = document.getElementById("danhSachBaiViet");
  if (khung) khung.scrollTop = 0;
}

document.addEventListener("DOMContentLoaded", () => {
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) {
    location.href = "login.html?tab=dang-nhap";
    return;
  }

  const maMucTieu = layThamSoUrl("maNguoiDung");
  const tenMucTieu = layThamSoUrl("nguoiDung");
  const tkMucTieu = maMucTieu ? layTaiKhoanTheoMa(maMucTieu) : tenMucTieu ? layTaiKhoanTheoTen(tenMucTieu) : nguoiDung;
  if (!tkMucTieu) {
    alert("Không tìm thấy hồ sơ người dùng.");
    location.href = "index.html";
    return;
  }
  const nguoiKhac = cungMa(tkMucTieu.ma, nguoiDung.ma) ? null : tkMucTieu;

  const hoSo = nguoiKhac || nguoiDung;
  laHoSoCuaToi = !nguoiKhac;

  const khungAvatar = document.getElementById("khungAnhDaiDienCaNhan");
  if (khungAvatar) khungAvatar.classList.toggle("anh-dai-dien-co-the-doi", laHoSoCuaToi);
  const inputAnh = document.getElementById("chonAnhDaiDienCaNhan");
  if (inputAnh) {
    inputAnh.disabled = !laHoSoCuaToi;
    inputAnh.addEventListener("change", () => xuLyChonAnhDaiDienCaNhan(inputAnh));
  }
  if (khungAvatar && laHoSoCuaToi) {
    khungAvatar.setAttribute("role", "button");
    khungAvatar.setAttribute("tabindex", "0");
    khungAvatar.setAttribute("aria-label", "Chọn ảnh đại diện từ máy");
    khungAvatar.title = "Đổi ảnh đại diện";
    khungAvatar.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        xuLyBamAnhDaiDienCaNhan();
      }
    });
  } else if (khungAvatar) {
    khungAvatar.removeAttribute("onclick");
  }

  hienThiThongTinHoSo(hoSo);

  const khungHanhDong = document.getElementById("hanhDongTrangCaNhan");
  if (khungHanhDong) {
    khungHanhDong.innerHTML = laHoSoCuaToi
      ? `<button type="button" class="nut nut-phu" onclick="moHopThoaiChinhSuaHoSo()">Chỉnh sửa</button>`
      : taoNutKetBan(hoSo.ma);
  }

  Object.assign(trangThaiBangTin, {
    cheDo: "trang_ca_nhan",
    tabCaNhan: "bai_viet",
    nguoiDungHoSo: hoSo
  });
  hienThiBangTin();
});
