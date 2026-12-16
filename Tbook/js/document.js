function hienThiKhoTaiLieu() {
  const khung = document.getElementById("luoiTheTaiLieu");
  if (!khung) return;

  const ds = KhoDuLieu.taiLieu.lay();
  const danhSach = [];
  for (let i = 0; i < ds.length; i++) {
    if (coTheXemMuc(ds[i])) danhSach.push(ds[i]);
  }
  if (!danhSach.length) {
    khung.innerHTML = `<div class="the-khung the-trong"><p>Chưa có tài liệu nào khả dụng.</p></div>`;
    return;
  }

  let html = "";
  for (let i = 0; i < danhSach.length; i++) {
    const tl = danhSach[i];
    html += `
      <article class="the-khung the-tai-lieu">
        <span class="nhan-trang-thai nhan-duyet">${thoatHtml(tl.dinhDang)} • #${thoatHtml(tl.danhMuc)}</span>
        <h3>${thoatHtml(tl.tieuDe)}</h3>
        <p>Tác giả: <strong>${thoatHtml(tl.tacGia)}</strong> • ${thoatHtml(tl.phamVi)}</p>
        <p>⬇️ ${tl.luotTai} lượt tải • ♡ ${tl.luotThich} lượt thích</p>
        <div class="nhom-nut-tai-lieu">
          <button type="button" class="nut nut-chinh nut-nho" onclick="taiXuongTaiLieu(${tl.ma})">Tải tài liệu</button>
          <button type="button" class="nut nut-phu nut-nho" onclick="thichTaiLieu(${tl.ma})">Thích</button>
        </div>
      </article>`;
  }
  khung.innerHTML = html;
}

function taiXuongTaiLieu(ma) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.taiLieu.lay();
  const tl = timTheoThuocTinh(ds, "ma", ma);
  if (!coTheXemMuc(tl)) return;
  tl.luotTai = (tl.luotTai || 0) + 1;
  KhoDuLieu.taiLieu.luu(ds);
  hienThiKhoTaiLieu();
  alert(`Đang tải xuống tệp: ${tl.tenTep}`);
}

function thichTaiLieu(ma) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.taiLieu.lay();
  const tl = timTheoThuocTinh(ds, "ma", ma);
  if (!coTheXemMuc(tl)) return;
  tl.luotThich = (tl.luotThich || 0) + 1;
  KhoDuLieu.taiLieu.luu(ds);
  hienThiKhoTaiLieu();
}

document.addEventListener("DOMContentLoaded", hienThiKhoTaiLieu);