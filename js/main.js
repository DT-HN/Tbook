// Mã xử lý dùng chung của bài làm nhóm Tbook.
// Phần abc-ma: các hàm quyền xem, thẻ nổi, bảo vệ trang, giao diện,
// kết bạn và đăng xuất. Giữ nguyên chức năng, HTML/CSS và dữ liệu bản Tbook đã sửa.
// soHaiChuSo ở data.js để trang đăng nhập sử dụng; nạp theme trước CSS ở theme.js.

// 1. Hàm dùng chung và quyền xem (abc-ma, bổ sung xử lý bài bị xóa)

function thoatHtml(chuoi) {
  const kyTuCanThoat = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  return String(chuoi == null ? "" : chuoi)
    .replace(/[&<>"']/g, kyTu => kyTuCanThoat[kyTu]);
}

function chuCaiDau(ten) {
  const cacTu = String(ten || "").trim().split(/\s+/).filter(Boolean);

  if (cacTu.length === 0) return "?";

  return cacTu
    .slice(0, 1) // Giữ một chữ cái đầu như avatar Tbook.
    .map(tu => tu.charAt(0))
    .join("")
    .toUpperCase();
}

function laCuaNguoiDung(muc, nguoiDung = layNguoiDung()){
    if(!muc || !nguoiDung) return false;
    if(muc.maTacGia != null){
        return cungMa(muc.maTacGia, nguoiDung.ma);
    }
    return Boolean(muc.tacGia && nguoiDung.hoTen && muc.tacGia === nguoiDung.hoTen);
}

function coTheXemMuc(muc){
    if (!muc || muc.trangThai === "da_xoa") return false;
    if(!muc.phamVi || muc.phamVi === "Công khai"){
        return true;
    }
    const nguoiDung = layNguoiDung();
    if(!nguoiDung) return false;
    if (nguoiDung.vaiTro === "admin" || laCuaNguoiDung(muc, nguoiDung)) {
        return true;
    }
    if (muc.phamVi !== "Bạn bè") return false;

    const taiKhoanTacGia = muc.maTacGia == null
        ? layTaiKhoanTheoTen(muc.tacGia)
        : null;
    const maTacGia = muc.maTacGia != null
        ? muc.maTacGia
        : taiKhoanTacGia && taiKhoanTacGia.ma;

    if (maTacGia == null) return false;

    return KhoDuLieu.ketNoi.lay().some(ketNoi =>
        ketNoi.trangThai === "da_ket_ban" &&
        (
            (String(ketNoi.maNguoiGui) === String(nguoiDung.ma)
                && String(ketNoi.maNguoiNhan) === String(maTacGia)) ||
            (String(ketNoi.maNguoiGui) === String(maTacGia)
                && String(ketNoi.maNguoiNhan) === String(nguoiDung.ma))
        )
    );
}

function layTaiKhoanTheoTen(ten) {
  const danhSachTaiKhoan = KhoDuLieu.taiKhoan.lay();

  return danhSachTaiKhoan.find(taiKhoan => taiKhoan.hoTen === ten) || null;
}

// 2. Thẻ nổi và yêu cầu đăng nhập (abc-ma, tương thích giao diện Tbook)

function taoTheNoiNguoiDung(ten, maNguoiDung) {
  const tenHienThi = String(ten || "Thành viên");
  const tenAnToan = thoatHtml(tenHienThi);
  const tenTrenUrl = encodeURIComponent(tenHienThi);
  const taiKhoan = maNguoiDung != null
    ? layTaiKhoanTheoMa(maNguoiDung)
    : layTaiKhoanTheoTen(tenHienThi);
  const nguoiDungHienTai = layNguoiDung();
  const laHoSoCuaMinh = taiKhoan && nguoiDungHienTai
    && String(taiKhoan.ma) === String(nguoiDungHienTai.ma);
  const nutKetBan = taiKhoan && !laHoSoCuaMinh
    ? taoNutKetBan(taiKhoan.ma, "nut-nho nut-ket-ban-the-noi")
    : "";
  const duongDan = laHoSoCuaMinh ? "my-profile.html" : taiKhoan
    ? `my-profile.html?maNguoiDung=${encodeURIComponent(taiKhoan.ma)}`
    : `my-profile.html?nguoiDung=${tenTrenUrl}`;
  const handle = "@" + tenHienThi.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");

  return `
    <span class="boc-ten-nguoi-dung">
      <a class="ten-nguoi-dung-lien-ket" href="${duongDan}">${tenAnToan}</a>
      <span class="the-noi-thong-tin">
        <span class="noi-dung-the-noi">
          <span class="dau-the-noi">
            ${taoAvatarNguoiDung(tenHienThi, taiKhoan?.ma)}
            <span>
              <span class="ten-the-noi">${tenAnToan}</span><br />
              <span class="tai-khoan-the-noi">${thoatHtml(handle)}</span>
            </span>
          </span>
          ${nutKetBan}
        </span>
      </span>
    </span>
  `;
}

function moHopThoaiDangNhap(thongDiep) {
  dongBangTha();
  const elThongDiep = document.getElementById("thongDiepYeuCauDangNhap");
  if (elThongDiep && thongDiep) elThongDiep.textContent = thongDiep;
  themLopTheoId("nenYeuCauDangNhap", "dang-mo");
}

function yeuCauDangNhap(thongDiep){
    const nguoiDung = layNguoiDung();
    if (nguoiDung){
        return true;
    }
    moHopThoaiDangNhap(thongDiep);
    return false;
}

function chuyenTrangBaoVe(duongDan) {
  if (!yeuCauDangNhap()) {
    return;
  }

  location.href = duongDan;
}

// Giữ tên hàm cũ để các phần giao diện hiện có vẫn gọi được.
function moHopThoaiYeuCauDangNhap(thongDiep) {
  moHopThoaiDangNhap(thongDiep);
}
function taoHtmlTheNoiNguoiDung(ten, maNguoiDung) {
  return taoTheNoiNguoiDung(ten, maNguoiDung);
}

// 3. Khởi tạo đầu trang và giao diện sáng/tối

function capNhatNutGiaoDien() {
  const dangToi = document.documentElement.dataset.theme === "dark";
  const dsNut = document.querySelectorAll("[data-doi-giao-dien]");
  for (let i = 0; i < dsNut.length; i++) {
    const nut = dsNut[i];
    nut.setAttribute("aria-pressed", String(dangToi));
    const nhan = nut.querySelector("[data-nhan-giao-dien]");
    const icon = nut.querySelector("[data-bieu-tuong-giao-dien]");
    if (nhan) nhan.textContent = dangToi ? "Chế độ sáng" : "Chế độ tối";
    if (icon) icon.textContent = dangToi ? "☀️" : "🌙";
  }
}

function hienThiDauTrang() {
  const nguoiDung = layNguoiDung();
  const laKhach = !nguoiDung;

  batTatLopTheoId("theKhachBenPhai", "an", !laKhach);
  batTatLopTheoId("nutDangNhapCotTrai", "an", !laKhach);
  const dsKhung = document.querySelectorAll(".khung-avatar-nguoi-dung");
  for (let i = 0; i < dsKhung.length; i++) capNhatKhungAvatar(dsKhung[i], nguoiDung);

  const tenDauTrang = document.getElementById("tenTaiKhoanDauTrang");
  const vaiTroDauTrang = document.getElementById("vaiTroTaiKhoanDauTrang");
  if (tenDauTrang) tenDauTrang.textContent = nguoiDung ? nguoiDung.hoTen : "Khách thăm";
  if (vaiTroDauTrang) {
    vaiTroDauTrang.textContent = nguoiDung
      ? nguoiDung.vaiTro === "admin"
        ? "Quản trị viên kiểm duyệt"
        : nguoiDung.lienHe
      : "Chưa đăng nhập";
  }

  batTatLopTheoId("mucKiemDuyetAdmin", "an", !nguoiDung || nguoiDung.vaiTro !== "admin");
  batTatLopTheoId("nutDangXuatDauTrang", "an", laKhach);
  batTatLopTheoId("nutDangNhapDauTrang", "an", !laKhach);

  // Không để tiêu đề bài viết riêng tư hoặc đã bị loại bỏ lộ qua thông báo.
  const dsThongBao = [];
  let chuaDoc = 0;
  if (!laKhach) {
    const ds = KhoDuLieu.thongBao.lay();
    const dsBai = KhoDuLieu.baiViet.lay();
    for (let i = 0; i < ds.length; i++) {
      const tb = ds[i];
      const bai = timTheoThuocTinh(dsBai, "ma", tb.maBaiViet);
      if (coTheXemMuc(bai)) {
        dsThongBao.push(tb);
        if (tb.chuaDoc) chuaDoc++;
      }
    }
  }
  capNhatNutKetBan();
  const huyHieu = document.getElementById("huyHieuThongBao");
  if (huyHieu) {
    huyHieu.textContent = chuaDoc;
    huyHieu.classList.toggle("an", chuaDoc === 0);
  }
  veDanhSachThongBao(dsThongBao);
  capNhatNutGiaoDien();
}

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;
  const target = event.target;

  const nutDangXuat = event.target.closest("[data-dang-xuat]");
  if (nutDangXuat) {
    dangXuat();
    return;
  }

  const nutDoiGiaoDien = event.target.closest("[data-doi-giao-dien]");
  if (nutDoiGiaoDien) {
    const giaoDienMoi = document.documentElement.dataset.theme === "dark"
      ? "light"
      : "dark";
    document.documentElement.dataset.theme = giaoDienMoi;
    try { localStorage.setItem(KHOA_GIAO_DIEN, giaoDienMoi); } catch {}
    capNhatNutGiaoDien();
    return;
  }

  const nutTienIch = event.target.closest("[data-mo-tien-ich]");
  const menu = document.getElementById("bangTienIch");
  if (nutTienIch && menu) {
    batTatBangTha("TienIch");
    return;
  }

  // Giữ xử lý đóng menu, hộp thoại và bộ chọn thống kê của Tbook.
  if (target.classList.contains("nen-mo")) target.classList.remove("dang-mo");
  if (!target.closest(".dau-trang-phai")) dongBangTha();
  if (!target.closest(".thanh-cong-cu-thong-ke")) {
    boLopTheoId("bangChonKyThongKe", "dang-mo");
  }
});

// 4. Nghiệp vụ kết bạn (abc-ma)

function guiLoiMoiKetBan(maNguoiNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiGui = layNguoiDung();

  if (String(nguoiGui.ma) === String(maNguoiNhan)) {
    alert("Bạn không thể tự gửi lời mời kết bạn.");
    return;
  } 

  const dsKetNoi = KhoDuLieu.ketNoi.lay();

  if (!layTaiKhoanTheoMa(maNguoiNhan)) {
    alert("Không tìm thấy tài khoản.");
    return;
  }

  const daCoKetNoi = dsKetNoi.some(ketNoi =>
    (String(ketNoi.maNguoiGui) === String(nguoiGui.ma) && String(ketNoi.maNguoiNhan) === String(maNguoiNhan)) ||
    (String(ketNoi.maNguoiGui) === String(maNguoiNhan) && String(ketNoi.maNguoiNhan) === String(nguoiGui.ma))
  );

  if (daCoKetNoi) {
    alert("Đã có lời mời hoặc hai người đã kết bạn.");
    return;
  }

  dsKetNoi.push({
    maNguoiGui: nguoiGui.ma,
    maNguoiNhan,
    trangThai: "cho_xu_ly"
  });

  KhoDuLieu.ketNoi.luu(dsKetNoi);
  capNhatNutKetBan();
  alert("Đã gửi lời mời kết bạn.");
}

function xuLyLoiMoiKetBan(maNguoiGui, chapNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiNhan = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();

  const viTri = dsKetNoi.findIndex(ketNoi =>
    String(ketNoi.maNguoiGui) === String(maNguoiGui) &&
    String(ketNoi.maNguoiNhan) === String(nguoiNhan.ma) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  if (viTri === -1) {
    alert("Không tìm thấy lời mời đang chờ.");
    return;
  }

  if (chapNhan) {
    dsKetNoi[viTri].trangThai = "da_ket_ban";
  } else {
    dsKetNoi.splice(viTri, 1);
  }

  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert(chapNhan ? "Đã chấp nhận lời mời." : "Đã từ chối lời mời.");
}

function huyLoiMoiKetBan(maNguoiNhan) {
  if (!yeuCauDangNhap()) return;

  const nguoiGui = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();
  const viTri = dsKetNoi.findIndex(ketNoi =>
    String(ketNoi.maNguoiGui) === String(nguoiGui.ma) &&
    String(ketNoi.maNguoiNhan) === String(maNguoiNhan) &&
    ketNoi.trangThai === "cho_xu_ly"
  );

  if (viTri === -1) {
    alert("Không tìm thấy lời mời đã gửi đang chờ.");
    return;
  }

  dsKetNoi.splice(viTri, 1);
  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert("Đã hủy lời mời kết bạn.");
}

function huyKetBan(maBanBe) {
  if (!yeuCauDangNhap()) return;
  if (!window.confirm("Bạn có chắc muốn hủy kết bạn với người này không?")) return;

  const nguoiDung = layNguoiDung();
  const dsKetNoi = KhoDuLieu.ketNoi.lay();
  const viTri = dsKetNoi.findIndex(ketNoi =>
    ketNoi.trangThai === "da_ket_ban" &&
    (
      (String(ketNoi.maNguoiGui) === String(nguoiDung.ma)
        && String(ketNoi.maNguoiNhan) === String(maBanBe)) ||
      (String(ketNoi.maNguoiGui) === String(maBanBe)
        && String(ketNoi.maNguoiNhan) === String(nguoiDung.ma))
    )
  );

  if (viTri === -1) {
    alert("Không tìm thấy kết nối bạn bè.");
    return;
  }

  dsKetNoi.splice(viTri, 1);
  KhoDuLieu.ketNoi.luu(dsKetNoi);
  alert("Đã hủy kết bạn.");
}

document.addEventListener("click", event => {
  if (!(event.target instanceof Element)) return;

  const nut = event.target.closest(".nut-ket-ban-noi");
  if (!nut) return;

  guiLoiMoiKetBan(nut.dataset.maNguoiNhan);
});

function dangXuat(){
    KhoDuLieu.nguoiDung.dat(null);
    location.href = "login.html?tab=dang-nhap";
}

function xuLyDangXuat() {
  dangXuat();
}

// 5. Các chức năng Tbook: avatar, trạng thái nút kết bạn, menu, thông báo, tìm kiếm và thống kê

const luiNgay = (soNgay) => {
  const d = new Date();
  d.setDate(d.getDate() - soNgay);
  return d;
};
const dinhDangNgayThang = (d) => `${d.getDate()} thg ${d.getMonth() + 1}`;
const dinhDangIso = (d) => `${d.getFullYear()}-${soHaiChuSo(d.getMonth() + 1)}-${soHaiChuSo(d.getDate())}`;

function dongHopThoai(mucTieu) {
  let nen = null;
  if (typeof mucTieu === "string") nen = document.getElementById(mucTieu);
  else if (mucTieu && mucTieu.closest) nen = mucTieu.closest(".nen-mo");
  if (nen) nen.classList.remove("dang-mo");
}

function capNhatKhungAvatar(khung, nguoiDung) {
  const img = khung.querySelector(".avatar-hinh");
  const chu = khung.querySelector(".avatar-chu");
  const khach = khung.querySelector(".avatar-khach");

  const coAnh = Boolean(nguoiDung && nguoiDung.anhDaiDien);
  const coChu = Boolean(nguoiDung && !coAnh);

  if (img) {
    img.classList.toggle("an", !coAnh);
    if (coAnh) img.src = nguoiDung.anhDaiDien;
  }
  if (chu) {
    chu.classList.toggle("an", !coChu);
    if (coChu) chu.textContent = chuCaiDau(nguoiDung.hoTen);
  }
  if (khach) {
    khach.classList.toggle("an", Boolean(nguoiDung));
  }
}

function taoAvatarNguoiDung(ten, ma, lop = "") {
  const tk = ma != null ? layTaiKhoanTheoMa(ma) : layTaiKhoanTheoTen(ten);
  const noiDung = tk && tk.anhDaiDien
    ? `<img src="${thoatHtml(tk.anhDaiDien)}" alt="" />`
    : thoatHtml(chuCaiDau(ten));
  return `<span class="anh-dai-dien ${lop}">${noiDung}</span>`;
}

function nhanNutKetBan(maNguoiNhan) {
  const nd = layNguoiDung();
  if (!nd) return "Kết bạn";
  const kn = timKetNoi(nd.ma, maNguoiNhan);
  if (!kn) return "Kết bạn";
  if (kn.trangThai === "da_ket_ban") return "Đã kết bạn";
  return cungMa(kn.maNguoiGui, nd.ma) ? "Đã gửi lời mời" : "Có lời mời kết bạn";
}

function taoNutKetBan(ma, lop = "") {
  const nhan = nhanNutKetBan(ma);
  return `<button type="button" class="nut nut-chinh nut-ket-ban-noi ${lop}" data-ma-nguoi-nhan="${thoatHtml(ma)}" ${nhan !== "Kết bạn" ? "disabled" : ""}>${nhan}</button>`;
}

function capNhatNutKetBan() {
  const dsNut = document.querySelectorAll(".nut-ket-ban-noi");
  for (let i = 0; i < dsNut.length; i++) {
    const nut = dsNut[i];
    nut.textContent = nhanNutKetBan(nut.dataset.maNguoiNhan);
    nut.disabled = nut.textContent !== "Kết bạn";
  }
}

function veDanhSachThongBao(dsThongBao) {
  const khung = document.getElementById("danhSachThongBao");
  if (!khung) return;

  if (!dsThongBao.length) {
    khung.innerHTML = `<div class="thong-bao-trong">Chưa có thông báo mới nào.</div>`;
    return;
  }

  let html = "";
  for (let i = 0; i < dsThongBao.length; i++) {
    const tb = dsThongBao[i];
    html += `
      <div class="muc-thong-bao ${tb.chuaDoc ? "chua-doc" : ""}" onclick="moBaiVietTuThongBao(${tb.ma}, ${tb.maBaiViet})">
        ${taoAvatarNguoiDung(tb.tenBanBe)}
        <div class="noi-dung-thong-bao">
          <div class="van-ban-thong-bao">
            <strong>${thoatHtml(tb.tenBanBe)}</strong> ${thoatHtml(tb.hanhDong)}
            <strong>"${thoatHtml(tb.tieuDeBai)}"</strong>
          </div>
          <span class="thoi-gian-thong-bao">${thoatHtml(tb.thoiGian)}</span>
        </div>
        ${tb.chuaDoc ? `<span class="cham-xanh"></span>` : ""}
      </div>
    `;
  }
  khung.innerHTML = html;
}

function dongBangTha() {
  boLopCacPhanTu(".bang-tha-xuong", "dang-mo");
  boLopTheoId("nutTienIch", "dang-mo");
  datThuocTinhTheoId("nutTienIch", "aria-expanded", "false");
  boLopTheoId("nutThongBao", "dang-mo");

  const iconTienIch = document.getElementById("iconTienIch");
  const iconThongBao = document.getElementById("iconThongBao");
  if (iconTienIch) iconTienIch.src = "images/menu-tien-ich.png";
  if (iconThongBao) iconThongBao.src = "images/thong-bao.png";
}

function batTatBangTha(ten) {
  if (!layNguoiDung() && ten !== "TaiKhoan" && ten !== "TienIch") {
    return moHopThoaiYeuCauDangNhap();
  }
  const bang = document.getElementById("bang" + ten);
  if (!bang) return;
  const seMo = !bang.classList.contains("dang-mo");
  dongBangTha();
  if (!seMo) return;

  bang.classList.add("dang-mo");
  if (ten === "TienIch") {
    themLopTheoId("nutTienIch", "dang-mo");
    datThuocTinhTheoId("nutTienIch", "aria-expanded", "true");
    const icon = document.getElementById("iconTienIch");
    if (icon) icon.src = "images/menu-tien-ich-chon.png";
  } else if (ten === "ThongBao") {
    themLopTheoId("nutThongBao", "dang-mo");
    const icon = document.getElementById("iconThongBao");
    if (icon) icon.src = "images/thong-bao-chon.png";
  }
}

function danhDauDaDocTatCa() {
  const ds = KhoDuLieu.thongBao.lay();
  for (let i = 0; i < ds.length; i++) ds[i].chuaDoc = false;
  KhoDuLieu.thongBao.luu(ds);
  hienThiDauTrang();
}

function moBaiVietTuThongBao(maThongBao, maBaiViet) {
  const ds = KhoDuLieu.thongBao.lay();
  const muc = timTheoThuocTinh(ds, "ma", maThongBao);
  if (muc) muc.chuaDoc = false;
  KhoDuLieu.thongBao.luu(ds);
  const hash = `#bai-viet-${maBaiViet}`;
  if (document.body && document.body.classList.contains("trang-chu") && typeof chonBoLocBangTin === "function") {
    chonBoLocBangTin("tat_ca");
    hienThiDauTrang();
    dongBangTha();
    location.hash = hash.slice(1);
    const bai = document.getElementById(hash.slice(1));
    if (bai) bai.scrollIntoView({ block: "start" });
  } else {
    location.href = `index.html${hash}`;
  }
}

function xuLyTimKiemDauTrang() {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  const tuKhoa = (oTimKiem ? oTimKiem.value : "").trim();
  if (typeof xuLyTimKiemTrucTiep === "function" && document.getElementById("danhSachBaiViet")) {
    xuLyTimKiemTrucTiep();
  } else {
    location.href = `index.html?tuKhoa=${encodeURIComponent(tuKhoa)}`;
  }
  return false;
}

function moHopThoaiThongKe() {
  if (!yeuCauDangNhap()) return;
  dongBangTha();
  const nen = document.getElementById("nenThongKe");
  if (!nen) return;

  const dsKy = [7, 14, 30, 90];
  for (let i = 0; i < dsKy.length; i++) {
    const soNgay = dsKy[i];
    const el = document.getElementById(`phuDeKy${soNgay}`);
    if (el) el.textContent = `${dinhDangNgayThang(luiNgay(soNgay - 1))} – ${dinhDangNgayThang(luiNgay(0))}`;
  }

  const oBatDau = document.getElementById("ngayBatDauThongKe");
  const oKetThuc = document.getElementById("ngayKetThucThongKe");
  if (oBatDau && !oBatDau.value) oBatDau.value = dinhDangIso(luiNgay(29));
  if (oKetThuc && !oKetThuc.value) oKetThuc.value = dinhDangIso(luiNgay(0));

  const dsBai = KhoDuLieu.baiViet.lay();
  const nd = layNguoiDung();
  let tuongTac = 0;
  let chiaSe = 0;
  let dangLai = 0;
  for (let i = 0; i < dsBai.length; i++) {
    const bai = dsBai[i];
    if (laCuaNguoiDung(bai, nd)) {
      tuongTac += bai.luotThich || 0;
      chiaSe += bai.luotChiaSe || 0;
      dangLai += bai.luotDangLai || 0;
    }
  }
  const xem = (tuongTac + chiaSe + dangLai) * 4 + 12;

  document.getElementById("chiSoXem").textContent = xem;
  document.getElementById("chiSoTuongTac").textContent = tuongTac;
  document.getElementById("chiSoChiaSe").textContent = chiaSe;
  document.getElementById("chiSoDangLai").textContent = dangLai;

  nen.classList.add("dang-mo");
}

function batTatMenuKyThongKe() {
  const bang = document.getElementById("bangChonKyThongKe");
  if (bang) bang.classList.toggle("dang-mo");
}

function chonKyThongKe(ma) {
  boLopCacPhanTu(".tuy-chon-ky", "dang-chon");
  const nutChon = document.getElementById(ma === "tuy_chinh" ? "tuyChonKyTuyChinh" : `tuyChonKy${ma}`);
  if (nutChon) nutChon.classList.add("dang-chon");

  const laTuyChinh = ma === "tuy_chinh";
  batTatLopTheoId("khungNgayTuyChinh", "an", !laTuyChinh);
  if (laTuyChinh) return;

  const nutKy = document.getElementById("nutChonKyThongKe");
  if (nutKy) nutKy.innerHTML = `${ma} ngày qua &#9662;`;
  boLopTheoId("bangChonKyThongKe", "dang-mo");
}

function apDungNgayTuyChinh() {
  const dinhDang = (id) => {
    const val = giaTriO(id);
    const ds = val.split("-");
    const thang = ds[1];
    const ngay = ds[2];
    return ngay ? `${Number(ngay)} thg ${Number(thang)}` : "";
  };
  const khoang = `${dinhDang("ngayBatDauThongKe") || dinhDangNgayThang(luiNgay(29))} – ${dinhDang("ngayKetThucThongKe") || dinhDangNgayThang(luiNgay(0))}`;
  const nutKy = document.getElementById("nutChonKyThongKe");
  if (nutKy) nutKy.innerHTML = `${khoang} &#9662;`;
  boLopTheoId("bangChonKyThongKe", "dang-mo");
}

document.addEventListener("DOMContentLoaded", () => {
  taiGiaoDien();
  hienThiDauTrang();
});
