// Tải trước CSS; chỉ dùng ở các trang có menu tiện ích.
// Cơ chế giao diện từ main.js của abc-ma.
const KHOA_GIAO_DIEN = "dt_che_do_giao_dien";

function taiGiaoDien() {
  let giaoDien;
  try { giaoDien = localStorage.getItem(KHOA_GIAO_DIEN); } catch {}
  document.documentElement.dataset.theme = giaoDien === "dark" ? "dark" : "light";
}

taiGiaoDien();
