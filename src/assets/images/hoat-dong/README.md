# Ảnh cho trang Hoạt động

Thêm ảnh vào đúng thư mục bên dưới. Khi đang chạy `npm run dev`, Vite sẽ cập nhật trang; khi đăng website, chạy `npm run build` để đưa ảnh mới vào bản xuất bản. Không cần sửa JSX.

| Thư mục | Vị trí trên trang |
| --- | --- |
| `anh-bia/` | Ảnh banner ở đầu trang; các ảnh tự chuyển lần lượt theo tên file. |
| `thi-thang-dai/` | Mục Thi thăng đai. |
| `bieu-dien-giao-luu-anh-dai-dien/` | Ảnh lớn nằm cạnh đoạn giới thiệu của mục **Biểu diễn & giao lưu võ thuật**, trước ba phần bài viết. |
| `giao-luu-cac-clb/` | Phần con Giao lưu các CLB. |
| `bieu-dien-hoi-dong-huong-binh-dinh/` | Ảnh cho bài viết **Hội đồng hương Bình Định**. |
| `bieu-dien-hoi-dong-huong-hoai-nhon-nam/` | Ảnh cho bài viết **Hội đồng hương Hoài Nhơn Nam**. |
| `giai-dau/` | Phần con Thi đấu các giải võ cổ truyền. |
| `hoat-dong-ngoai-khoa/` | Ảnh đại diện của mục Hoạt động ngoại khóa; đặt ảnh trực tiếp trong thư mục này. |
| `hoat-dong-ngoai-khoa/leo-nui/` | Ảnh dưới bài viết **Leo núi**. |
| `hoat-dong-ngoai-khoa/du-lich-bui/` | Ảnh dưới bài viết **Du lịch bụi**. |

Banner trang Hoạt động tự chuyển ảnh sau mỗi 5 giây khi thư mục `anh-bia/` có từ 2 ảnh trở lên. Các mục hoạt động hiển thị mọi ảnh trong thư mục, sắp xếp theo tên file. **Ba ảnh đầu** giữ bố cục một ảnh lớn và hai ảnh nhỏ. **Từ ảnh thứ tư** trở đi, ảnh chạy trong slideshow bên dưới; slideshow tự chuyển sau 5 giây và có nút chuyển thủ công. Mục Biểu diễn hội đồng hương có hai bài viết riêng cho Bình Định và Hoài Nhơn Nam; ảnh trong mỗi thư mục hiện ngay dưới bài tương ứng. Nên đặt tên `01-...`, `02-...` để chủ động thứ tự. Hỗ trợ `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif` (tên phần mở rộng viết thường). Các mục chính dùng ảnh minh họa hiện tại khi chưa có ảnh mới; bài Hoài Nhơn Nam cũng tạm dùng ảnh biểu diễn hiện có cho đến khi bạn thêm ảnh riêng.

Thư mục `anh-bai-viet/` là thư mục cũ chưa được nối vào trang. Hãy đặt ảnh vào một trong các thư mục trong bảng trên để ảnh tự hiển thị.
