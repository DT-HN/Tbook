const CAU_HINH_TAB_BAN_BE = {
  loi_moi: { tieuDe: "Lời mời kết bạn", tab: "tabLoiMoi", thongBaoTrong: "Hiện không có lời mời kết bạn nào." },
  tat_ca: { tieuDe: "Tất cả bạn bè", tab: "tabTatCa", thongBaoTrong: "Danh sách bạn bè hiện đang trống." }
};

let tabBanBeHienTai = "loi_moi";

function chonTabBanBe(tenTab) {
  if (!CAU_HINH_TAB_BAN_BE[tenTab] || !yeuCauDangNhap()) return;
  tabBanBeHienTai = tenTab;
  for (const ten in CAU_HINH_TAB_BAN_BE) {
    const cauHinh = CAU_HINH_TAB_BAN_BE[ten];
    batTatLopTheoId(cauHinh.tab, "dang-chon", ten === tenTab);
  }
  hienThiDanhSachBanBe();
}

function layDanhSachMaBanBe(nguoiDung, dsKetNoi) {
  const dsMa = [];
  for (let i = 0; i < dsKetNoi.length; i++) {
    const kn = dsKetNoi[i];
    const gui = cungMa(kn.maNguoiGui, nguoiDung.ma);
    const nhan = cungMa(kn.maNguoiNhan, nguoiDung.ma);
    let ma = null;
    if (tabBanBeHienTai === "loi_moi" && nhan && kn.trangThai === "cho_xu_ly") ma = String(kn.maNguoiGui);
    if (tabBanBeHienTai === "tat_ca" && kn.trangThai === "da_ket_ban") {
      if (gui) ma = String(kn.maNguoiNhan);
      else if (nhan) ma = String(kn.maNguoiGui);
    }
    if (ma !== null && !dsMa.includes(ma)) dsMa.push(ma);
  }
  return dsMa;
}

function taoTheBanBe(ma) {
  const tk = layTaiKhoanTheoMa(ma);
  const ten = (tk && tk.hoTen) || "Tài khoản không còn tồn tại";
  const maAnToan = thoatHtml(ma);
  const nut = (hanhDong, nhan, lop) => `<button type="button" class="nut ${lop}" data-hanh-dong-ban-be="${hanhDong}" data-ma-ban-be="${maAnToan}">${nhan}</button>`;
  const nutHanhDong = tabBanBeHienTai === "loi_moi"
    ? nut("chap_nhan", "Chấp nhận", "nut-chinh") + nut("tu_choi", "Từ chối", "nut-phu")
    : (tk ? nut("gui_tai_lieu", "Gửi tài liệu", "nut-chinh") : "") + nut("huy_ket_ban", "Hủy kết bạn", "nut-nguy-hiem");

  return `
    <article class="the-nguoi-ban">
      <div class="anh-the-ban-be">
        <div class="anh-dai-dien anh-dai-dien-lon">
          ${tk && tk.anhDaiDien ? `<img src="${thoatHtml(tk.anhDaiDien)}" alt="" />` : thoatHtml(chuCaiDau(ten))}
        </div>
      </div>
      <div class="than-the-ban-be">
        <h4>${tk ? `<a href="my-profile.html?maNguoiDung=${encodeURIComponent(ma)}">${thoatHtml(ten)}</a>` : thoatHtml(ten)}</h4>
        <p>${thoatHtml((tk && tk.tieuSu) || "Thành viên cộng đồng học tập Tbook")}</p>
        <div class="nhom-nut-ban-be">${nutHanhDong}</div>
      </div>
    </article>`;
}

function hienThiDanhSachBanBe() {
  const luoi = document.getElementById("luoiTheBanBe");
  const nguoiDung = layNguoiDung();
  if (!nguoiDung) {
    luoi.innerHTML = '<div class="the-khung the-trong"><p>Bạn cần đăng nhập để quản lý bạn bè.</p></div>';
    document.getElementById("demSoLuongBanBe").textContent = "";
    moHopThoaiYeuCauDangNhap("Bạn cần đăng nhập để quản lý danh sách bạn bè.");
    return;
  }
  const cauHinh = CAU_HINH_TAB_BAN_BE[tabBanBeHienTai];
  const dsMa = layDanhSachMaBanBe(nguoiDung, KhoDuLieu.ketNoi.lay());
  document.getElementById("tieuDeKhuVucBanBe").textContent = cauHinh.tieuDe;
  document.getElementById("demSoLuongBanBe").textContent = `${dsMa.length} người`;
  let html = "";
  for (let i = 0; i < dsMa.length; i++) html += taoTheBanBe(dsMa[i]);
  luoi.innerHTML = dsMa.length ? html :
    `<div class="the-khung the-trong"><p>${cauHinh.thongBaoTrong}</p></div>`;
}

function guiTaiLieuChoBan(ma) {
  if (!yeuCauDangNhap()) return;
  const kn = timKetNoi(layNguoiDung().ma, ma);
  if (!kn || kn.trangThai !== "da_ket_ban") return;
  const ban = layTaiKhoanTheoMa(ma);
  if (!ban) return;
  const tenTaiLieu = prompt(`Nhập tên tài liệu muốn chia sẻ tới ${ban.hoTen}:`, "De_Cuong_On_Tap_Tbook.pdf");
  if (tenTaiLieu) alert(`Đã gửi "${tenTaiLieu}" tới ${ban.hoTen} (mô phỏng)!`);
}

document.addEventListener("click", (e) => {
  if (!(e.target instanceof Element)) return;
  const nut = e.target.closest("[data-hanh-dong-ban-be]");
  if (!nut) return;
  const ma = nut.dataset.maBanBe;
  switch (nut.dataset.hanhDongBanBe) {
    case "chap_nhan": xuLyLoiMoiKetBan(ma, true); break;
    case "tu_choi": xuLyLoiMoiKetBan(ma, false); break;
    case "huy_ket_ban": huyKetBan(ma); break;
    case "gui_tai_lieu": guiTaiLieuChoBan(ma); break;
    default: return;
  }
  hienThiDanhSachBanBe();
  hienThiDauTrang();
});
document.addEventListener("DOMContentLoaded", hienThiDanhSachBanBe);
