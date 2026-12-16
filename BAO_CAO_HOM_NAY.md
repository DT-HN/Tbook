# Báo cáo tích hợp bài làm nhóm – Tbook

## 1. Phương án tích hợp

Giữ PhatTrienWeb làm nền: các trang index, bạn bè, kho tài liệu, trang cá nhân, đăng nhập/đăng ký và kiểm duyệt, bộ ảnh/icon, dữ liệu mẫu, menu thông báo, thống kê, đăng bài, bình luận, đăng lại, lưu bài và các chức năng sẵn có.

Đối chiếu báo cáo BAO_CAO_HOM_NAY.md của abc-ma và chỉ lấy phần chức năng phù hợp. Không chép đè nguyên các trang của abc-ma vì cấu trúc HTML, CSS và tên file khác nhau. Không thay đổi cách kiểm tra form ban đầu của PhatTrienWeb.

## 2. Kết bạn và quản lý lời mời

- `js/data.js`: thêm KhoDuLieu.ketNoi, lưu qua localStorage với mã người gửi, mã người nhận và trạng thái cho_xu_ly hoặc da_ket_ban. Dữ liệu quan hệ thuộc từng tài khoản thay cho danh sách giả lập chung.
- `js/main.js`: gửi lời mời từ thẻ nổi hoặc trang cá nhân, ngăn tự kết bạn và lời mời trùng hai chiều. Nút hiển thị trạng thái lời mời/kết bạn.
- `banbe.html`, `js/banbe.js`: giữ bố cục thẻ gốc và ba tab Lời mời kết bạn, Lời mời đã gửi, Tất cả bạn bè. Chấp nhận, từ chối, hủy lời mời, hủy kết bạn và giữ chức năng gửi tài liệu mô phỏng gốc.
- `js/my-profile.js`: hỗ trợ xem hồ sơ theo mã tài khoản, vẫn nhận đường dẫn cũ theo tên; gửi yêu cầu kết bạn đúng tài khoản.

Dữ liệu mẫu cũ được quy về tài khoản Nguyễn Văn An khi chưa có kho kết nối mới. Bảo và Châu là bạn của An; Dũng và Hà gửi lời mời đang chờ An. Không khởi tạo lại sau khi đã lưu kho mới; các tài khoản khác không thừa hưởng bạn bè của An.

## 3. Quyền xem nội dung

`coTheXemMuc()` trong data.js dùng chung cho bài viết và tài liệu:
- Công khai hoặc chưa đặt phạm vi: xem được.
- Bài viết đã bị loại bỏ: không hiển thị.
- Tác giả và admin xem được nội dung chưa bị loại bỏ.
- Bạn bè: chỉ quan hệ da_ket_ban theo hai chiều mới được xem, lời mời chờ không được tính.
- Chỉ mình tôi: tác giả và admin được xem.

Ưu tiên mã tác giả, dùng tên cho dữ liệu cũ chưa có mã. Lọc thông báo gắn với bài không còn quyền xem và kiểm tra quyền khi thao tác bài viết/tài liệu.

## 4. Menu và chế độ tối

- Giữ menu tiện ích, thống kê, tài liệu, thông báo và tài khoản của PhatTrienWeb.
- Đăng xuất chỉ nằm ở menu tài khoản (ảnh đại diện), không nằm ở menu tiện ích.
- Menu tiện ích cho phép khách đổi giao diện; thống kê vẫn yêu cầu đăng nhập.
- `js/theme.js`: lưu sáng/tối bằng khóa dt_che_do_giao_dien, áp dụng trước khi tải CSS. Lựa chọn được duy trì ở các trang có menu tiện ích; trang đăng nhập/đăng ký luôn dùng giao diện sáng và không có nút chuyển chế độ.
- `css/style.css`, `css/auth.css`: dùng biến màu cho nền, chữ, khung, viền và điều chỉnh nút, biểu tượng, bảng và form.

## 5. Trang chủ và thương hiệu

- `index.html`: banner chào mừng Tbook xanh dương - tím, nội dung Góc học tập và Chủ đề khám phá ở cột phải.
- Giữ cột điều hướng, bảng tin, khung đăng bài và thẻ mời đăng nhập cho khách; các nhãn chủ đề là nội dung tĩnh.
- CSS điều chỉnh biểu tượng, hiệu ứng hover, nền trang chủ, thẻ đăng bài và bố cục khi màn hình nhỏ.
- Đổi thương hiệu thành Tbook trong nội dung, tiêu đề trang, tài khoản mẫu và tên tệp mẫu. Email mẫu dùng @tbook.vn; dữ liệu tài khoản mẫu đã lưu được đổi nếu không xung đột tài khoản khác.

## 6. Bảng tin và kiểm duyệt

- `js/post.js`: phân biệt kho bài viết trống thật sự, không có kết quả tìm/lọc và tab chưa có bài đăng lại. Ẩn bài có trạng thái da_xoa ở bảng tin và hồ sơ.
- `js/admin.js`: danh sách và bộ đếm báo cáo chờ chỉ lấy cho_xu_ly. Vẫn lưu đầy đủ báo cáo đã xử lý; loại bỏ bài viết cập nhật da_xoa và làm mới bảng.

## 7. Kiểm thử

Đã kiểm tra cú pháp toàn bộ file JavaScript, tài nguyên HTML tham chiếu và logic tự động bằng Node.js với localStorage/DOM giả lập trong tests/kiem-thu.cjs. Các trường hợp đạt: trạng thái mẫu theo từng tài khoản, gửi/trùng/tự gửi, chấp nhận/từ chối/hủy lời mời, hủy kết bạn, ba tab bạn bè, quyền xem hai chiều, tài liệu bạn bè, đăng nhập/đăng xuất, đổi giao diện lưu qua localStorage, đăng bài, ẩn bài đã loại bỏ, hàng chờ kiểm duyệt và bảng tin trống/tìm kiếm.

Chưa kiểm thử tương tác và đồ họa trên trình duyệt thực: môi trường kiểm thử thiếu binary Chromium. Nên dùng Live Server kiểm tra lại hover thẻ người dùng, modal, menu, CSS sáng/tối và hiển thị điện thoại.

Dữ liệu vẫn lưu trên trình duyệt, chưa có backend, chưa đồng bộ qua máy khác và không thay thế xác thực/phân quyền trên máy chủ. Gửi tài liệu và tải xuống hiện vẫn là mô phỏng từ project gốc.

## 8. Cập nhật bài viết mẫu đa môn
- Tạo 10 bài mẫu, 10 chủ đề: Toán học, Ngoại ngữ, Kinh tế học, Lập trình, Sinh học, Lịch sử, Hóa học, Vật lý, Ngữ văn và Kỹ năng học tập.
- Giữ 9 bài công khai và bài Ngoại ngữ ở phạm vi Bạn bè để tiếp tục minh họa phân quyền. Đồng bộ tiêu đề thông báo và báo cáo mẫu với bài mới.
- Có cơ chế cập nhật một lần đối với dữ liệu mẫu đã lưu trong localStorage, giữ bài tự đăng, bình luận, tương tác và không khôi phục các bài mẫu 101–105 đã xóa.
- Tệp đính kèm có tên minh họa (mở/tải vẫn là mô phỏng như trước).

## 9. Cố định khung, quyền khách và ảnh đại diện
- Trang chủ và trang cá nhân trên màn hình máy tính đủ chiều cao giữ thanh đầu trang, các cột bên và các khung thông tin cố định, chỉ danh sách bài viết cuộn. Màn hình nhỏ/thấp vẫn cuộn toàn trang để nội dung không bị che. Modal nằm trên viewport.
- Khách chỉ xem nội dung công khai, số tương tác chung vẫn hiện nhưng biểu tượng tim/đăng lại không ở trạng thái đã chọn; các thao tác như thích, lưu, bình luận, báo cáo, mở/tải tệp yêu cầu đăng nhập.
- Trạng thái thích/lưu/đăng lại được lưu theo mã tài khoản. Các cờ tương tác mẫu cũ (không có mã tài khoản) được quy về tài khoản mẫu An; số đếm chung không bị đặt lại.
- Bỏ hướng dẫn nhập đường dẫn ảnh. Bấm ảnh đại diện hoặc nút Đổi ảnh đại diện trên hồ sơ của mình sẽ mở hộp chọn tệp trên máy. Kiểm tra định dạng/dung lượng, thu nhỏ ảnh tối đa 512 px và lưu vào localStorage; ảnh cập nhật trên hồ sơ, header và bài viết của tài khoản.
- Kiểm thử logic với DOM/ảnh/canvas giả lập. Chưa kiểm thử bố cục và hộp chọn tệp trên trình duyệt thực vì môi trường không có binary Chromium.

## 10. Chỉnh sửa giới thiệu và lọc theo chủ đề

- Nút Chỉnh sửa trên hồ sơ của mình mở hộp nhập tiểu sử, ngày sinh, giới tính và liên hệ; xác thực dữ liệu, chặn liên hệ trùng và lưu vào tài khoản cùng phiên đăng nhập. Thay đổi liên hệ đồng thời thay đổi tên đăng nhập. Không cho sửa vai trò; bỏ dòng Vai trò trong phần Giới thiệu. Bấm trực tiếp avatar vẫn chọn ảnh từ máy như trước.
- Chỉnh lại vùng cuộn ở trang chủ: chỉ thanh đầu trang và hai cột bên cố định; banner, khung đăng bài và bài viết cuộn chung trong cột giữa. Trang cá nhân và chế độ cuộn trên màn hình nhỏ giữ nguyên.
- Chủ đề khám phá có đủ 10 chủ đề, trạng thái chọn, bỏ lọc khi bấm lại hoặc chọn Trang chủ. Bảng tin lọc chính xác thuộc tính chuDe, vẫn kiểm tra quyền xem. Form đăng bài có danh sách chọn chủ đề; bài mới được lưu đúng chủ đề.
- Kiểm thử logic JavaScript với DOM giả lập: lọc 10 chủ đề, quyền khách, đăng bài thuộc chủ đề, cập nhật và xác thực thông tin tài khoản, đăng nhập bằng email mới. Chưa kiểm thử bố cục/modal trực quan trên trình duyệt vì môi trường không có Chromium.

## 11. Cập nhật khung trang cá nhân và trang Bạn bè

- Trang cá nhân chỉ cố định thanh điều hướng trên cùng. Ảnh bìa, thông tin cá nhân, Giới thiệu và bài viết cuộn liền theo tài liệu; bỏ thanh cuộn riêng trong bảng bài viết.
- Trang Bạn bè bỏ tab Lời mời đã gửi, còn Lời mời kết bạn (nhận được) và Tất cả bạn bè. Dữ liệu lời mời chưa xử lý, gửi lời mời, chấp nhận, từ chối và hủy kết bạn vẫn hoạt động; không còn nút hủy lời mời trong tab đã bỏ.
- Kiểm tra logic hai tab, bảo toàn lời mời đang chờ và thao tác người nhận. Chưa kiểm thử trực quan trên trình duyệt thực.

## 12. Tích hợp tối đa mã nguồn main.js gốc của abc-ma

Bản này lấy **Tbook (4)(1).zip** làm nền và đối chiếu trực tiếp với `abc-ma/js/main.js`, không chép đè toàn bộ project. Những cập nhật ở mục 8–11 vẫn có hiệu lực (hai tab Bạn bè, lọc chủ đề thực tế, cuộn trang cá nhân, chỉnh sửa hồ sơ và chọn ảnh từ máy).

| Hàm trong main.js của abc-ma | Cách tích hợp vào Tbook |
| --- | --- |
| `thoatHtml`, `layTaiKhoanTheoTen` | Giữ nguyên thân hàm của abc-ma, chuyển từ data.js về main.js. |
| `soHaiChuSo` | Giữ nguyên hàm gốc trong data.js vì login chỉ nạp data.js và auth.js. |
| `chuCaiDau` | Dùng thuật toán gốc, lấy chữ cái đầu của từ đầu tiên để giữ avatar một chữ của Tbook. |
| `laCuaNguoiDung`, `coTheXemMuc` | Dùng cấu trúc và nghiệp vụ quyền xem gốc; giữ kiểm tra mã tài khoản, bổ sung điều kiện ẩn bài đã xóa. |
| `taoTheNoiNguoiDung` | Dùng logic thẻ nổi và xác định chủ hồ sơ của abc-ma; giữ HTML/CSS, ảnh đại diện thật, trạng thái nút kết bạn và đường dẫn my-profile.html của Tbook. |
| `moHopThoaiDangNhap`, `yeuCauDangNhap`, `chuyenTrangBaoVe` | Giữ tên hàm và cấu trúc bảo vệ trang gốc; sử dụng modal có sẵn với thông điệp và bố cục Tbook, không tạo hai modal. |
| `taiGiaoDien`, `capNhatNutGiaoDien` | Giữ cơ chế nhận trạng thái sáng/tối; taiGiaoDien ở theme.js để tải trước CSS, xử lý nút và sự kiện chuyển giao diện về main.js; giữ icon, nhãn và xử lý lỗi localStorage. |
| `hienThiDauTrang` | Dùng khâu khởi tạo đầu trang và cập nhật giao diện của abc-ma, tương thích header HTML hiện có; tiếp tục giữ thanh tìm kiếm, menu thông báo, thống kê, avatar, menu tài khoản. Không sinh lại header đơn giản của abc-ma. |
| `guiLoiMoiKetBan` | Dùng thân hàm và cấu trúc điều kiện hai chiều gốc; kiểm tra mã người nhận có tồn tại, chuẩn hóa mã số/chuỗi và cập nhật trạng thái nút ngay. |
| `xuLyLoiMoiKetBan`, `huyLoiMoiKetBan`, `huyKetBan` | Giữ nguyên thân hàm từ abc-ma, kể cả nghiệp vụ hủy lời mời (không khôi phục tab Lời mời đã gửi). |
| `dangXuat` | Dùng hàm logout gốc (location.href tương đương window.location.href trong trình duyệt), chỉ ở menu tài khoản. |
| Các listener DOMContentLoaded và click | Dùng cách ủy quyền sự kiện của abc-ma cho tiện ích, sáng/tối, đăng xuất và nút kết bạn. Giữ xử lý đóng menu, modal và bộ chọn thống kê của Tbook. Bỏ onclick trùng với listener mới ở 5 trang, giữ nguyên markup hiển thị. |

Các hàm tương thích với tên gọi cũ (taoHtmlTheNoiNguoiDung, moHopThoaiYeuCauDangNhap, xuLyDangXuat) gọi đến hàm tích hợp thực, không nhân đôi nghiệp vụ. Các phần thông báo, thống kê, tìm kiếm, post.js, my-profile.js, banbe.js, admin.js, document.js, auth.js, toàn bộ CSS, ảnh và dữ liệu mẫu được giữ nguyên từ bản Tbook vừa gửi. Không thực hiện mục 17 (bỏ required) của báo cáo abc-ma.

Kiểm thử: chạy lại toàn bộ tests/kiem-thu.cjs và bổ sung kiểm tra sự kiện mở/đóng menu, đổi giao diện, đăng xuất, lời mời, quyền khách, login độc lập không nạp theme/main. Tất cả đạt trên Node.js. Chưa kiểm thử trực quan bằng trình duyệt thực vì không có Chromium.


