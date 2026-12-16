const trangThaiBangTin = {
  cheDo: "tat_ca",
  tabCaNhan: "bai_viet",
  nguoiDungHoSo: null,
  tuKhoa: "",
  chuDe: ""
};

const binhLuanDangMo = [];
const baiMoiTam = { anh: "", tenTep: "" };

const QUYEN_SANG_NHAN = {
  cong_khai: "Công khai",
  ban_be: "Bạn bè",
  rieng_tu: "Chỉ mình tôi"
};

const BIEU_TUONG_PHAM_VI = {
  "Công khai": "🌐 Công khai",
  "Bạn bè": "👥 Bạn bè",
  "Chỉ mình tôi": "🔒 Chỉ mình tôi"
};

// Trạng thái cá nhân phải theo mã tài khoản, không dùng chung cho khách hoặc người khác.
const KHOA_TUONG_TAC = { daThich: "dsMaDaThich", daDangLai: "dsMaDaDangLai", daLuu: "dsMaDaLuu" };

function dsMaTuongTac(bai, truong) {
  const ds = bai[KHOA_TUONG_TAC[truong]];
  const ketQua = [];
  // Dữ liệu cũ: trạng thái đã bật thuộc tài khoản An.
  if (!Array.isArray(ds)) {
    if (bai[truong]) ketQua.push("tk_nguoi_dung_1");
    return ketQua;
  }
  for (let i = 0; i < ds.length; i++) {
    const ma = String(ds[i]);
    if (!ketQua.includes(ma)) ketQua.push(ma);
  }
  return ketQua;
}

function daTuongTac(bai, truong, nguoiDung) {
  if (typeof nguoiDung === "undefined") nguoiDung = layNguoiDung();
  if (!nguoiDung) return false;
  return dsMaTuongTac(bai, truong).includes(String(nguoiDung.ma));
}

function doiTuongTac(bai, truong) {
  const nd = layNguoiDung();
  if (!nd) return false;
  const ds = dsMaTuongTac(bai, truong);
  const ma = String(nd.ma);
  const bat = !ds.includes(ma);
  const ketQua = [];
  for (let i = 0; i < ds.length; i++) {
    if (ds[i] !== ma) ketQua.push(ds[i]);
  }
  if (bat) ketQua.push(ma);
  bai[KHOA_TUONG_TAC[truong]] = ketQua;
  return bat;
}

const diemHuuIch = (bai) => (bai.luotThich || 0) + (bai.luotDangLai || 0);

function locBaiViet() {
  const cheDo = trangThaiBangTin.cheDo;
  const tabCaNhan = trangThaiBangTin.tabCaNhan;
  const nguoiDungHoSo = trangThaiBangTin.nguoiDungHoSo;
  const chuDe = trangThaiBangTin.chuDe;
  const tu = trangThaiBangTin.tuKhoa.trim().toLowerCase();
  const ds = KhoDuLieu.baiViet.lay();
  const ketQua = [];
  for (let i = 0; i < ds.length; i++) {
    const bai = ds[i];
    if (bai.trangThai === "da_xoa" || !coTheXemMuc(bai)) continue;
    if (cheDo === "trang_ca_nhan") {
      const cuaHoSo = laCuaNguoiDung(bai, nguoiDungHoSo);
      if (tabCaNhan === "bai_viet" && cuaHoSo) ketQua.push(bai);
      else if (tabCaNhan !== "bai_viet" && daTuongTac(bai, "daDangLai", nguoiDungHoSo) && !cuaHoSo) ketQua.push(bai);
      continue;
    }
    if (chuDe && bai.chuDe !== chuDe) continue;
    if (cheDo === "huu_ich" && diemHuuIch(bai) < 15) continue;
    if (cheDo === "da_luu" && !daTuongTac(bai, "daLuu")) continue;
    if (!tu) {
      ketQua.push(bai);
    } else {
      const cacTruong = [bai.tieuDe, bai.noiDung, bai.chuDe, bai.tacGia, bai.tenTaiLieu];
      for (let j = 0; j < cacTruong.length; j++) {
        if (cacTruong[j] && cacTruong[j].toLowerCase().includes(tu)) {
          ketQua.push(bai);
          break;
        }
      }
    }
  }

  // Sắp xếp giảm dần bằng vòng lặp; giữ thứ tự cũ nếu điểm bằng nhau.
  for (let i = 1; i < ketQua.length; i++) {
    const bai = ketQua[i];
    const diem = cheDo === "huu_ich" ? diemHuuIch(bai) : bai.ma;
    let j = i - 1;
    while (j >= 0) {
      const diemTruoc = cheDo === "huu_ich" ? diemHuuIch(ketQua[j]) : ketQua[j].ma;
      if (!(diemTruoc < diem)) break;
      ketQua[j + 1] = ketQua[j];
      j--;
    }
    ketQua[j + 1] = bai;
  }
  return ketQua;
}

function taoHtmlBaiViet(bai, nguoiDung) {
  const coQuyenSua = Boolean(nguoiDung && (laCuaNguoiDung(bai, nguoiDung) || nguoiDung.vaiTro === "admin"));
  const daThich = daTuongTac(bai, "daThich", nguoiDung);
  const daDangLai = daTuongTac(bai, "daDangLai", nguoiDung);
  const daLuu = daTuongTac(bai, "daLuu", nguoiDung);
  const dangMoBL = Boolean(nguoiDung) && binhLuanDangMo.includes(bai.ma);

  let cacQuyenHtml = "";
  for (let i = 0; i < PHAM_VI.length; i++) {
    const pv = PHAM_VI[i];
    cacQuyenHtml += `<option value="${pv}" ${bai.phamVi === pv ? "selected" : ""}>${pv}</option>`;
  }
  const chonQuyenHtml = coQuyenSua
    ? `<select class="chon-quyen-rieng-tu" onchange="capNhatPhamViBaiViet(${bai.ma}, this.value)">
        ${cacQuyenHtml}
      </select>
      <button type="button" class="nut nut-nguy-hiem nut-nho nut-xoa-bai" onclick="xoaBaiViet(${bai.ma})">Xóa</button>`
    : "";

  const anhHtml = bai.hinhAnh
    ? `<img class="anh-bai-viet" src="${bai.hinhAnh}" alt="Ảnh đính kèm bài viết" />`
    : "";

  const taiLieuHtml = bai.tenTaiLieu
    ? `<div class="khung-tai-lieu-bai-viet">
        <div class="thong-tin-tai-lieu-bai">
          <strong>📄 ${thoatHtml(bai.tenTaiLieu)}</strong>
          <span>Tài liệu học tập đính kèm</span>
        </div>
        <button type="button" class="nut nut-phu nut-nho" onclick="moTaiLieuBaiViet(${bai.ma})">Mở tệp</button>
      </div>`
    : "";

  const dsBinhLuan = bai.binhLuan || [];
  let dsBinhLuanHtml = "";
  for (let i = 0; i < dsBinhLuan.length; i++) {
    const bl = dsBinhLuan[i];
    dsBinhLuanHtml += `
      <div class="muc-binh-luan">
        ${taoAvatarNguoiDung(bl.tacGia, bl.maTacGia, "anh-dai-dien-nho")}
        <div class="bong-bong-binh-luan">
          <strong>${thoatHtml(bl.tacGia)}</strong>
          <div class="noi-dung-binh-luan">${thoatHtml(bl.noiDung)}</div>
        </div>
      </div>`;
  }

  return `
    <article id="bai-viet-${bai.ma}" class="the-khung the-bai-viet">
      <div class="dau-bai-viet">
        <div class="tac-gia-bai-viet">
          ${taoAvatarNguoiDung(bai.tacGia, bai.maTacGia)}
          <div class="thong-tin-tac-gia">
            ${taoHtmlTheNoiNguoiDung(bai.tacGia, bai.maTacGia)}
            <div class="dong-phu-bai-viet">
              <span>${thoatHtml(bai.thoiGian)}</span>
              <span>•</span>
              <span>${BIEU_TUONG_PHAM_VI[bai.phamVi] || thoatHtml(bai.phamVi)}</span>
            </div>
          </div>
        </div>

        <div class="hanh-dong-dau-bai">
          ${chonQuyenHtml}
          <button type="button" class="nut-ba-cham" onclick="batTatMenuBaiViet(${bai.ma})">&#8943;</button>
          <div id="menu-tuy-chon-${bai.ma}" class="menu-tuy-chon-bai-viet">
            <button type="button" class="nut-menu-bai-viet" onclick="luuHoacBoLuuBaiViet(${bai.ma})">
              ${daLuu ? "🔖 Bỏ lưu bài viết" : "🔖 Lưu bài viết"}
            </button>
            <button type="button" class="nut-menu-bai-viet" onclick="baoCaoBaiViet(${bai.ma})">
              🚩 Báo cáo vi phạm
            </button>
          </div>
        </div>
      </div>

      ${bai.tieuDe ? `<h3 class="tieu-de-bai-viet">${thoatHtml(bai.tieuDe)}</h3>` : ""}
      <div class="noi-dung-bai-viet">${thoatHtml(bai.noiDung)}</div>
      ${anhHtml}
      ${taiLieuHtml}

      <div class="thanh-tuong-tac">
        <button type="button" class="nut-tuong-tac ${daThich ? "da-thich" : ""}" aria-pressed="${daThich}" onclick="thaTimBaiViet(${bai.ma})">
          <img src="${daThich ? "images/tim-do.png" : "images/tim.png"}" alt="Thích" />
          <span>${bai.luotThich || 0}</span>
        </button>

        <button type="button" class="nut-tuong-tac" onclick="batTatKhungBinhLuan(${bai.ma})">
          <img src="images/binh-luan.png" alt="Bình luận" />
          <span>${(bai.binhLuan || []).length}</span>
        </button>

        <button type="button" class="nut-tuong-tac ${daDangLai ? "da-dang-lai" : ""}" aria-pressed="${daDangLai}" onclick="dangLaiBaiViet(${bai.ma})">
          <img src="${daDangLai ? "images/dang-lai-xanh.png" : "images/dang-lai.png"}" alt="Đăng lại" />
          <span>${bai.luotDangLai || 0}</span>
        </button>

        <button type="button" class="nut-tuong-tac" onclick="chiaSeBaiViet(${bai.ma})">
          <img src="images/chia-se.png" alt="Chia sẻ" />
          <span>${bai.luotChiaSe || 0}</span>
        </button>
      </div>

      <div class="hop-chua-binh-luan ${dangMoBL ? "dang-mo" : ""}">
        ${dsBinhLuanHtml}
        <form class="bieu-mau-binh-luan" onsubmit="return guiBinhLuan(${bai.ma})">
          <input type="text" id="oNhapBinhLuan-${bai.ma}" class="o-nhap-binh-luan" placeholder="Viết bình luận học tập..." />
          <button type="submit" class="nut nut-chinh nut-nho">Gửi</button>
        </form>
      </div>
    </article>
  `;
}

function hienThiBangTin() {
  const khung = document.getElementById("danhSachBaiViet");
  if (!khung) return;

  const nguoiDung = layNguoiDung();
  batTatLopTheoId("theTaoBaiViet", "an", !nguoiDung);

  const khoangCuon = layKhungCuonBangTin();
  const viTriCuon = khoangCuon ? khoangCuon.scrollTop || 0 : 0;
  const danhSach = locBaiViet();
  if (!danhSach.length) {
    const laTabDangLai = trangThaiBangTin.cheDo === "trang_ca_nhan" && trangThaiBangTin.tabCaNhan === "dang_lai";
    const ds = KhoDuLieu.baiViet.lay();
    let khoTrong = true;
    for (let i = 0; i < ds.length; i++) {
      if (ds[i].trangThai !== "da_xoa") {
        khoTrong = false;
        break;
      }
    }
    const bangTinChinh = trangThaiBangTin.cheDo === "tat_ca" && !trangThaiBangTin.tuKhoa.trim() && !trangThaiBangTin.chuDe;
    khung.innerHTML = khoTrong && bangTinChinh ? `
      <section class="the-khung the-trong trang-thai-rong" aria-live="polite">
        <div class="bieu-tuong-trang-thai-rong" aria-hidden="true">&#128161;</div>
        <h3>Chưa có bài viết nào</h3>
        <p>Hãy là người đầu tiên chia sẻ kiến thức với cộng đồng Tbook!</p>
      </section>` : `
      <div class="the-khung the-trong" aria-live="polite">
        <h3>${laTabDangLai ? "Chưa đăng lại bài viết nào" : trangThaiBangTin.chuDe ? "Chưa có bài viết phù hợp trong chủ đề " + thoatHtml(trangThaiBangTin.chuDe) : "Chưa có bài thảo luận phù hợp"}</h3>
        <p>Hãy thử đổi bộ lọc hoặc chia sẻ kiến thức mới với cộng đồng Tbook.</p>
      </div>`;
    return;
  }

  let html = "";
  for (let i = 0; i < danhSach.length; i++) html += taoHtmlBaiViet(danhSach[i], nguoiDung);
  khung.innerHTML = html;
  if (khoangCuon) khoangCuon.scrollTop = viTriCuon;
}

function suaBai(ma, hamSua) {
  if (!yeuCauDangNhap()) return;
  const ds = KhoDuLieu.baiViet.lay();
  const bai = timTheoThuocTinh(ds, "ma", ma);
  if (!bai || !coTheXemMuc(bai)) return;
  hamSua(bai);
  KhoDuLieu.baiViet.luu(ds);
  hienThiBangTin();
}

const capNhatPhamViBaiViet = (ma, phamVi) => suaBai(ma, (b) => {
  const nd = layNguoiDung();
  if (PHAM_VI.includes(phamVi) && (nd.vaiTro === "admin" || laCuaNguoiDung(b, nd))) b.phamVi = phamVi;
});
const luuHoacBoLuuBaiViet = (ma) => suaBai(ma, (b) => { doiTuongTac(b, "daLuu"); });
const thaTimBaiViet = (ma) =>
  suaBai(ma, (b) => {
    const bat = doiTuongTac(b, "daThich");
    b.luotThich = Math.max(0, (b.luotThich || 0) + (bat ? 1 : -1));
  });
const dangLaiBaiViet = (ma) =>
  suaBai(ma, (b) => {
    const bat = doiTuongTac(b, "daDangLai");
    b.luotDangLai = Math.max(0, (b.luotDangLai || 0) + (bat ? 1 : -1));
  });

function chiaSeBaiViet(ma) {
  let tieuDe = "";
  suaBai(ma, (b) => {
    b.luotChiaSe = (b.luotChiaSe || 0) + 1;
    tieuDe = b.tieuDe || "Bài thảo luận Tbook";
  });
  if (tieuDe) alert(`Đã sao chép liên kết chia sẻ "${tieuDe}"!`);
}

function xoaBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const nd = layNguoiDung();
  const bai = timTheoThuocTinh(KhoDuLieu.baiViet.lay(), "ma", ma);
  if (!bai || !(nd.vaiTro === "admin" || laCuaNguoiDung(bai, nd))) return;
  const ds = KhoDuLieu.baiViet.lay();
  const ketQua = [];
  for (let i = 0; i < ds.length; i++) {
    if (ds[i].ma !== ma) ketQua.push(ds[i]);
  }
  KhoDuLieu.baiViet.luu(ketQua);
  hienThiBangTin();
}

function moTaiLieuBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const bai = timTheoThuocTinh(KhoDuLieu.baiViet.lay(), "ma", ma);
  if (coTheXemMuc(bai) && bai.tenTaiLieu) alert(`Đang mở tài liệu: ${bai.tenTaiLieu}`);
}

function batTatKhungBinhLuan(ma) {
  if (!yeuCauDangNhap()) return;
  const viTri = binhLuanDangMo.indexOf(ma);
  if (viTri === -1) binhLuanDangMo.push(ma);
  else {
    for (let i = viTri; i < binhLuanDangMo.length - 1; i++) {
      binhLuanDangMo[i] = binhLuanDangMo[i + 1];
    }
    binhLuanDangMo.pop();
  }
  hienThiBangTin();
  const oNhap = document.getElementById(`oNhapBinhLuan-${ma}`);
  if (oNhap) oNhap.focus();
}

function guiBinhLuan(ma) {
  if (!yeuCauDangNhap()) return false;
  const oNhap = document.getElementById(`oNhapBinhLuan-${ma}`);
  const noiDung = (oNhap ? oNhap.value : "").trim();
  if (!noiDung) return false;
  if (!binhLuanDangMo.includes(ma)) binhLuanDangMo.push(ma);
  suaBai(ma, (b) => {
    b.binhLuan = b.binhLuan || [];
    b.binhLuan.push({ ma: Date.now(), maTacGia: layNguoiDung().ma, tacGia: layNguoiDung().hoTen, noiDung });
  });
  return false;
}

function baoCaoBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const lyDo = prompt("Nhập lý do báo cáo bài thảo luận này:", "Nội dung không phù hợp");
  if (!lyDo) return;
  const bai = timTheoThuocTinh(KhoDuLieu.baiViet.lay(), "ma", ma);
  if (!coTheXemMuc(bai)) return;
  const ds = KhoDuLieu.baoCao.lay();
  ds.unshift({
    ma: Date.now(),
    loaiMucTieu: "Bài thảo luận",
    maMucTieu: ma,
    tieuDe: bai ? bai.tieuDe || bai.noiDung.slice(0, 50) : `Bài viết #${ma}`,
    tacGia: bai ? bai.tacGia : "Thành viên",
    lyDo,
    nguoiBaoCao: layNguoiDung().hoTen,
    mucUuTien: "Cao",
    trangThai: "cho_xu_ly"
  });
  KhoDuLieu.baoCao.luu(ds);
  alert("Đã gửi báo cáo tới Quản trị viên kiểm duyệt!");
}

// Trang chủ cuộn toàn bộ cột giữa (banner, khung đăng bài, danh sách).
// Trang cá nhân cuộn toàn trang dưới thanh đầu trang cố định.
function layKhungCuonBangTin() {
  if (document.body && document.body.classList.contains("trang-chu")) return document.getElementById("cotCuonBangTin");
  if (document.body && document.body.classList.contains("trang-ca-nhan")) return document.scrollingElement;
  return document.getElementById("danhSachBaiViet");
}

function cuonDauBangTin() {
  const khung = layKhungCuonBangTin();
  if (khung) khung.scrollTop = 0;
}

function capNhatNutLocBangTin() {
  const cheDo = trangThaiBangTin.cheDo;
  const chuDe = trangThaiBangTin.chuDe;
  batTatLopTheoId("mucTrangChu", "dang-chon", cheDo === "tat_ca" && !chuDe);
  batTatLopTheoId("mucHuuIch", "dang-chon", cheDo === "huu_ich");
  batTatLopTheoId("mucDaLuu", "dang-chon", cheDo === "da_luu");
  const dsNut = document.querySelectorAll("[data-chu-de]");
  for (let i = 0; i < dsNut.length; i++) {
    const nut = dsNut[i];
    const chon = chuDe === nut.dataset.chuDe;
    nut.classList.toggle("dang-chon", chon);
    nut.setAttribute("aria-pressed", String(chon));
  }
}

function hienThiChuDeKhamPha() {
  const khung = document.getElementById("nhomChuDeKhamPha");
  const chonChuDe = document.getElementById("chonChuDeDangBai");
  let htmlNut = "";
  let htmlLuaChon = '<option value="Thảo luận">Thảo luận chung</option>';
  for (let i = 0; i < CHU_DE_HOC_TAP.length; i++) {
    const chuDe = thoatHtml(CHU_DE_HOC_TAP[i]);
    htmlNut += `<button type="button" class="the-chu-de" data-chu-de="${chuDe}" aria-pressed="false" onclick="chonChuDeBangTin(this.dataset.chuDe)">${chuDe}</button>`;
    htmlLuaChon += `<option value="${chuDe}">${chuDe}</option>`;
  }
  if (khung) khung.innerHTML = htmlNut;
  if (chonChuDe) chonChuDe.innerHTML = htmlLuaChon;
  capNhatNutLocBangTin();
}

function chonChuDeBangTin(chuDe) {
  if (!CHU_DE_HOC_TAP.includes(chuDe)) return;
  const chonLai = trangThaiBangTin.chuDe === chuDe;
  trangThaiBangTin.cheDo = "tat_ca";
  trangThaiBangTin.chuDe = chonLai ? "" : chuDe;
  trangThaiBangTin.tuKhoa = "";
  const oTim = document.getElementById("oTimKiemDauTrang");
  if (oTim) oTim.value = "";
  capNhatNutLocBangTin();
  hienThiBangTin();
  cuonDauBangTin();
}

function chonBoLocBangTin(cheDo) {
  if (cheDo === "da_luu" && !yeuCauDangNhap()) return;
  trangThaiBangTin.cheDo = cheDo;
  trangThaiBangTin.chuDe = "";
  if (cheDo === "tat_ca") {
    trangThaiBangTin.tuKhoa = "";
    const oTim = document.getElementById("oTimKiemDauTrang");
    if (oTim) oTim.value = "";
  }
  capNhatNutLocBangTin();
  hienThiBangTin();
  cuonDauBangTin();
}

function batTatMenuBaiViet(ma) {
  if (!yeuCauDangNhap()) return;
  const menu = document.getElementById(`menu-tuy-chon-${ma}`);
  if (!menu) return;
  const seMo = !menu.classList.contains("dang-mo");
  boLopCacPhanTu(".menu-tuy-chon-bai-viet", "dang-mo");
  if (seMo) menu.classList.add("dang-mo");
}

function moHopThoaiDangBai() {
  if (!yeuCauDangNhap()) return;
  const nguoiDung = layNguoiDung();
  const tenTacGia = document.getElementById("tenTacGiaDangBai");
  if (tenTacGia) tenTacGia.textContent = nguoiDung.hoTen;
  const chonChuDe = document.getElementById("chonChuDeDangBai");
  if (chonChuDe) chonChuDe.value = trangThaiBangTin.chuDe || "Thảo luận";
  themLopTheoId("nenDangBai", "dang-mo");
  const oNhap = document.getElementById("oNhapNoiDungBai");
  if (oNhap) oNhap.focus();
}

function xuLyChonAnhBaiViet() {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.onchange = () => {
    const tep = input.files && input.files[0];
    if (!tep) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      baiMoiTam.anh = e.target.result;
      const img = document.getElementById("anhXemTruoc");
      if (img) img.src = baiMoiTam.anh;
      boLopTheoId("hopXemTruocAnh", "an");
    };
    reader.readAsDataURL(tep);
  };
  input.click();
}

function xoaAnhDinhKem() {
  baiMoiTam.anh = "";
  const img = document.getElementById("anhXemTruoc");
  if (img) img.src = "";
  themLopTheoId("hopXemTruocAnh", "an");
}

function xuLyChonTepDinhKem() {
  const input = document.getElementById("chonTepDinhKem");
  const tep = input && input.files && input.files[0];
  if (!tep) return;
  baiMoiTam.tenTep = tep.name;
  const tenEl = document.getElementById("tenTepDinhKem");
  if (tenEl) tenEl.textContent = `📄 ${tep.name}`;
  boLopTheoId("theTepDinhKem", "an");
}

function xoaTepDinhKem() {
  baiMoiTam.tenTep = "";
  const input = document.getElementById("chonTepDinhKem");
  if (input) input.value = "";
  themLopTheoId("theTepDinhKem", "an");
}

function xuLyGuiBaiVietMoi() {
  if (!yeuCauDangNhap()) return false;
  const oNoiDung = document.getElementById("oNhapNoiDungBai");
  const noiDung = (oNoiDung ? oNoiDung.value : "").trim();
  if (!noiDung && !baiMoiTam.anh && !baiMoiTam.tenTep) {
    alert("Vui lòng nhập nội dung hoặc đính kèm ảnh/tài liệu trước khi đăng.");
    return false;
  }

  const nguoiDung = layNguoiDung();
  const maQuyen = giaTriO("chonQuyenDangBai") || "cong_khai";
  const chuDeChon = giaTriO("chonChuDeDangBai");
  const chuDe = CHU_DE_HOC_TAP.includes(chuDeChon) ? chuDeChon : "Thảo luận";
  const ds = KhoDuLieu.baiViet.lay();

  ds.unshift(Object.assign({}, BAI_NEN, {
    huuIch: false,
    ma: Date.now(),
    maTacGia: nguoiDung.ma,
    tacGia: nguoiDung.hoTen,
    thoiGian: "Vừa xong",
    tieuDe: "",
    noiDung,
    chuDe,
    phamVi: QUYEN_SANG_NHAN[maQuyen] || "Công khai",
    luotThich: 0,
    luotDangLai: 0,
    luotChiaSe: 0,
    tenTaiLieu: baiMoiTam.tenTep,
    hinhAnh: baiMoiTam.anh,
    binhLuan: []
  }));

  KhoDuLieu.baiViet.luu(ds);
  if (oNoiDung) oNoiDung.value = "";
  xoaAnhDinhKem();
  xoaTepDinhKem();
  dongHopThoai("nenDangBai");
  if (trangThaiBangTin.chuDe && trangThaiBangTin.chuDe !== chuDe) {
    trangThaiBangTin.chuDe = "";
    trangThaiBangTin.cheDo = "tat_ca";
    capNhatNutLocBangTin();
  }
  hienThiBangTin();
  cuonDauBangTin();
  return false;
}

function xuLyTimKiemTrucTiep() {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  trangThaiBangTin.tuKhoa = oTimKiem ? oTimKiem.value : "";
  hienThiBangTin();
  cuonDauBangTin();
}

document.addEventListener("click", (e) => {
  if (!e.target.closest(".hanh-dong-dau-bai")) {
    boLopCacPhanTu(".menu-tuy-chon-bai-viet", "dang-mo");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const oTimKiem = document.getElementById("oTimKiemDauTrang");
  const tuKhoaUrl = layThamSoUrl("tuKhoa") || "";
  if (oTimKiem && tuKhoaUrl) oTimKiem.value = tuKhoaUrl;
  trangThaiBangTin.tuKhoa = tuKhoaUrl;
  hienThiChuDeKhamPha();
  hienThiBangTin();
  const hash = location.hash || "";
  if (hash.slice(0, 10) === "#bai-viet-" && chiCoChuSo(hash.slice(10))) {
    requestAnimationFrame(function () {
      const bai = document.getElementById(hash.slice(1));
      if (bai) bai.scrollIntoView({ block: "start" });
    });
  }
});
