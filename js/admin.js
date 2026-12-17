const NHAN_TRANG_THAI_ADMIN = {
  cho_xu_ly: { chu: "Chờ xử lý", lop: "nhan-cho" },
  da_duyet: { chu: "Đã duyệt", lop: "nhan-duyet" },
  can_sua: { chu: "Yêu cầu sửa", lop: "nhan-cho" },
  da_xoa: { chu: "Đã loại bỏ", lop: "nhan-tu-choi" }
};

function hienThiBangKiemDuyet() {
  if (!layNguoiDung() || layNguoiDung().vaiTro !== "admin") {
    location.href = "login.html?tab=dang-nhap";
    return;
  }

  const dsBai = KhoDuLieu.baiViet.lay();
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const dsBaoCaoCho = [];
  let soBai = 0;
  let soHuuIch = 0;
  for (let i = 0; i < dsBai.length; i++) {
    const bai = dsBai[i];
    if (bai.trangThai !== "da_xoa") soBai++;
    if (bai.huuIch) soHuuIch++;
  }
  for (let i = 0; i < dsBaoCao.length; i++) {
    if (dsBaoCao[i].trangThai === "cho_xu_ly") dsBaoCaoCho.push(dsBaoCao[i]);
  }

  document.getElementById("soBaiThaoLuanAdmin").textContent = soBai;
  document.getElementById("soTaiLieuAdmin").textContent = KhoDuLieu.taiLieu.lay().length;
  document.getElementById("soBaoCaoChoAdmin").textContent = dsBaoCaoCho.length;
  document.getElementById("soNoiDungHuuIchAdmin").textContent = soHuuIch;

  const thanBang = document.getElementById("thanBangKiemDuyet");
  if (!thanBang) return;

  if (!dsBaoCaoCho.length) {
    thanBang.innerHTML = '<tr><td colspan="7">Không có báo cáo nào đang chờ kiểm duyệt.</td></tr>';
    return;
  }
  let html = "";
  for (let i = 0; i < dsBaoCaoCho.length; i++) {
      const bc = dsBaoCaoCho[i];
      const trangThai = NHAN_TRANG_THAI_ADMIN[bc.trangThai] || { chu: bc.trangThai, lop: "nhan-cho" };
      const lopUuTien = bc.mucUuTien === "Cao" ? "nhan-uu-tien-cao" : "nhan-uu-tien-tb";

      html += `
        <tr>
          <td><strong>${thoatHtml(bc.tieuDe)}</strong><br><a href="index.html#bai-viet-${bc.maMucTieu}" target="_blank">Xem bài</a></td>
          <td>${thoatHtml(bc.tacGia)}</td>
          <td>${thoatHtml(bc.nguoiBaoCao)}</td>
          <td>${thoatHtml(bc.lyDo)}</td>
          <td><span class="nhan-trang-thai ${lopUuTien}">${thoatHtml(bc.mucUuTien)}</span></td>
          <td><span class="nhan-trang-thai ${trangThai.lop}">${trangThai.chu}</span></td>
          <td>
            <div class="nhom-nut-kiem-duyet">
              <button type="button" class="nut nut-xanh-la nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'da_duyet')">Duyệt</button>
              <button type="button" class="nut nut-phu nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'can_sua')">Yêu cầu sửa</button>
              <button type="button" class="nut nut-nguy-hiem nut-nho" onclick="xuLyBaoCaoKiemDuyet(${bc.ma}, 'da_xoa')">Loại bỏ</button>
            </div>
          </td>
        </tr>`;
  }
  thanBang.innerHTML = html;
}

function xuLyBaoCaoKiemDuyet(maBaoCao, quyetDinh) {
  if (!layNguoiDung() || layNguoiDung().vaiTro !== "admin") return;
  const dsBaoCao = KhoDuLieu.baoCao.lay();
  const baoCao = timTheoThuocTinh(dsBaoCao, "ma", maBaoCao);
  if (!baoCao || baoCao.trangThai !== "cho_xu_ly") return;

  let lyDoSua = "";
  if (quyetDinh === "can_sua") {
    lyDoSua = prompt("Nội dung cần chỉnh sửa");
    if (!lyDoSua || !lyDoSua.trim()) return;
  }
  baoCao.trangThai = quyetDinh;
  KhoDuLieu.baoCao.luu(dsBaoCao);

  const dsBai = KhoDuLieu.baiViet.lay();
  const bai = timTheoThuocTinh(dsBai, "ma", baoCao.maMucTieu);
  if (bai) {
    bai.lyDoSua = lyDoSua;
    bai.trangThai = quyetDinh;
    if (quyetDinh === "da_duyet") bai.huuIch = true;
    KhoDuLieu.baiViet.luu(dsBai);
  }

  hienThiBangKiemDuyet();
  hienThiDauTrang();
}

document.addEventListener("DOMContentLoaded", hienThiBangKiemDuyet);
