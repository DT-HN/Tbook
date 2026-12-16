# Tbook - Phát triển Web

Bản tích hợp bài làm nhóm: dùng PhatTrienWeb làm project gốc, tích hợp các chức năng trong báo cáo của abc-ma.

## Cách chạy

Giải nén, mở thư mục Tbook trong VS Code, chạy Live Server từ `index.html`.
Hoặc nếu đã cài Python, mở Terminal tại thư mục Tbook và chạy:

    python -m http.server 8000

Mở http://localhost:8000/index.html. Các trang cần chạy cùng một origin (địa chỉ và cổng) để chia sẻ dữ liệu localStorage.

## Tài khoản mẫu

| Email | Mật khẩu | Vai trò |
| --- | --- | --- |
| admin@tbook.vn | 123 | Kiểm duyệt |
| an@tbook.vn | 123 | Người dùng |
| bao@tbook.vn | 123 | Người dùng |
| chau@tbook.vn | 123 | Người dùng |
| dung@tbook.vn | 123 | Người dùng |
| ha@tbook.vn | 123 | Người dùng |

An có sẵn Bảo và Châu trong danh sách bạn bè, có lời mời đến từ Dũng và Hà. Bảo và Châu chưa kết bạn trực tiếp nên có thể dùng hai tài khoản đó để thử gửi, chấp nhận hoặc từ chối lời mời. Mật khẩu và tài khoản trên chỉ dành cho demo.

## Kiểm tra

Nếu có Node.js, chạy `node tests/kiem-thu.cjs` để kiểm tra logic tự động với dữ liệu và DOM giả lập, không cần thư viện ngoài. Xem `BAO_CAO_HOM_NAY.md` để biết các thay đổi và giới hạn kiểm thử.

Dự án chạy hoàn toàn phía trình duyệt, chưa có backend. Bạn bè và quyền xem chỉ hoạt động trong dữ liệu localStorage của cùng trình duyệt. Việc gửi và tải tài liệu của project gốc vẫn là mô phỏng.

## Bảng tin mẫu đa môn

10 bài thuộc 10 chủ đề học tập khác nhau, trong đó 9 bài công khai và 1 bài Ngoại ngữ ở chế độ Bạn bè. Đăng nhập bằng tài khoản An hoặc admin để xem đủ 10 bài trong dữ liệu mẫu mới. Phiên bản này cập nhật bài mẫu cũ đã lưu một lần, không cần xóa localStorage; giữ các bài tự đăng và tương tác. Nếu đã xóa bài mẫu cũ, những bài đã xóa không tự phục hồi.

## Cuộn bảng tin và đổi ảnh đại diện

Trên màn hình máy tính đủ chiều cao, trang chủ chỉ cố định thanh đầu trang và hai cột bên; banner, khung đăng bài và danh sách bài viết cuộn chung ở cột giữa. Trang cá nhân chỉ cố định thanh đầu trang; ảnh bìa, thông tin, giới thiệu và bài viết đều cuộn cùng trang. Màn hình nhỏ vẫn cuộn theo bố cục trang. Khách chỉ xem nội dung công khai; đăng nhập để tương tác. Khi xem hồ sơ của mình, bấm trực tiếp ảnh đại diện, chọn ảnh JPG/PNG/WEBP/GIF từ máy (tối đa 20 MB). Ảnh được thu nhỏ và lưu cục bộ trên trình duyệt.

## Chủ đề khám phá và chỉnh sửa giới thiệu

- Bấm một trong 10 chủ đề khám phá để lọc bảng tin theo chủ đề; bấm lại chủ đề đang chọn hoặc bấm Trang chủ để trở về bảng tin đầy đủ. Khi đăng bài mới, chọn chủ đề phù hợp. Các quy tắc xem bài công khai, bạn bè, riêng tư vẫn được áp dụng.
- Trên hồ sơ của mình, bấm Chỉnh sửa để thay đổi tiểu sử, ngày sinh, giới tính, email hoặc số điện thoại. Không hiển thị dòng Vai trò trong mục Giới thiệu. Nếu thay đổi liên hệ, sử dụng liên hệ mới khi đăng nhập; mật khẩu và mã tài khoản không đổi. Vẫn có thể nhấn trực tiếp ảnh đại diện để chọn ảnh mới.

Trang Bạn bè chỉ gồm Lời mời kết bạn (nhận được) và Tất cả bạn bè. Lời mời đã gửi vẫn được lưu, nhưng không còn tab riêng để xem/hủy từ trang này.

## Tích hợp mã nguồn của thành viên abc-ma

`js/main.js` tái sử dụng các hàm từ main.js gốc của abc-ma, giữ các xử lý hiện có của Tbook. Xem bảng đối chiếu từng hàm ở mục 12 của `BAO_CAO_HOM_NAY.md`. Riêng hàm định dạng ngày vẫn ở data.js cho login, còn khởi tạo sáng/tối ở theme.js để áp dụng trước CSS. Dùng bản ZIP mới mà không cần xóa dữ liệu localStorage nếu chạy cùng origin.

## Phiên bản phù hợp kiến thức môn Web

Xem mục 13 của BAO_CAO_HOM_NAY.md. Toàn bộ CSS Grid đã chuyển sang Flexbox. Phần JS của Tbook chủ yếu dùng vòng lặp, điều kiện, hàm, DOM, mảng, object, chuỗi và LocalStorage; giữ API đọc/thu nhỏ ảnh và mã nguyên bản của abc-ma. Bản này không yêu cầu xóa LocalStorage khi thay thư mục ở cùng origin. Chạy `node tests/kiem-thu.cjs` để kiểm tra logic trước khi mở Live Server.
