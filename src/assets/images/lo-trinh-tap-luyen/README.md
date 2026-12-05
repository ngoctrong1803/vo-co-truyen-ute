# Ảnh cho trang Lộ trình – Tập luyện

Thêm ảnh vào các thư mục dưới đây; trang sẽ tự nạp ảnh khi chạy `npm run dev`. Khi đăng website, chạy `npm run build` để đưa ảnh mới vào bản xuất bản. Hỗ trợ `.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif` (đuôi viết thường).

| Thư mục | Vị trí hiển thị |
| --- | --- |
| `anh-bia/` | Các ảnh nền banner phần đầu trang; tự chuyển lần lượt theo tên file. |
| `buoi-tap/` | Ảnh đầu cạnh lịch tập; các ảnh còn lại hiện bên dưới. |
| `bai-tap/` | Bộ ảnh trong phần Bài tập trên sân; phần này tự hiện khi có ảnh. |

Đặt tên `01-...`, `02-...` nếu muốn sắp thứ tự ảnh. Banner tự chuyển ảnh sau mỗi 5 giây; nếu chỉ có một ảnh, ảnh đó sẽ đứng yên. Khi chưa có ảnh bìa, trang dùng nền chuyển màu. Ảnh buổi tập hiện có tiếp tục được dùng cạnh lịch tập.
