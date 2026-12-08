# Mukbang Em ăn gì cũng được – PWA Offline độc lập

Ứng dụng PWA chạy trên iPhone, không sử dụng Supabase, Vercel hoặc máy chủ cơ sở dữ liệu. Dữ liệu menu được lưu trong bộ nhớ trình duyệt của từng thiết bị.

## Mô hình sử dụng
- Một iPhone được thiết lập làm máy quản trị bằng mã PIN cục bộ.
- Các iPhone còn lại nhập tệp JSON do máy quản trị xuất ra và ở chế độ chỉ xem.
- Không có đồng bộ tự động giữa các máy. Khi menu thay đổi, quản trị xuất tệp mới và gửi sang các máy xem.
- Ảnh món ăn được lưu dưới dạng dữ liệu nhúng trong trình duyệt và đi kèm tệp JSON sao lưu.
- Tính năng **Tín hiệu vũ trụ** cho phép chọn danh mục, sau đó chọn ngẫu nhiên một món đang bán thuộc danh mục đó; có thể bấm chọn lại.

## Đưa lên GitHub Pages

Repository cần có tên `mukbang-em-an-gi-cung-duoc` và nhánh mặc định `main` để workflow có sẵn tự chạy khi Commit changes. Source đã cấu hình đường dẫn cho GitHub Pages dạng project site.

1. Commit toàn bộ thư mục và tệp ở cấp gốc, bao gồm `.github/workflows/deploy.yml`, `src`, `public`, `index.html`, `package.json` và `vite.config.js`.
2. Trên GitHub, mở **Settings → Pages**.
3. Ở **Build and deployment → Source**, chọn **GitHub Actions**.
4. Mở tab **Actions**, chờ workflow **Deploy Mukbang PWA to GitHub Pages** chạy xong với dấu xanh.
5. Địa chỉ dự kiến: `https://<ten-tai-khoan>.github.io/mukbang-em-an-gi-cung-duoc/`.

Nếu nhánh mặc định của repository không phải `main`, sửa `branches: [main]` trong `.github/workflows/deploy.yml` cho khớp.

## Chạy thử / tự lưu trữ
1. Cài Node.js LTS.
2. Giải nén source.
3. Chạy `npm install`.
4. Chạy `npm run dev` để thử hoặc `npm run build` để tạo website tĩnh trong thư mục `dist`.
5. Đưa thư mục `dist` lên bất kỳ hosting static nào hỗ trợ HTTPS và file tĩnh, hoặc lưu trên máy chủ web do bạn tự quản lý.

Ứng dụng không cần dịch vụ cơ sở dữ liệu. Tuy nhiên, để cài PWA trên iPhone từ trình duyệt, website cần được phục vụ qua HTTPS (localhost chỉ dành cho phát triển). Hosting tĩnh vẫn là nơi phân phối mã ứng dụng; nó không lưu dữ liệu menu của bạn.

## Cài trên iPhone
1. Mở địa chỉ website bằng Safari khi có Internet lần đầu.
2. Chờ ứng dụng tải xong, chọn Share → Add to Home Screen.
3. Mở ứng dụng từ biểu tượng màn hình chính.

## Thiết lập máy quản trị
1. Trên iPhone quản trị, vào Quản trị.
2. Tạo mã PIN ít nhất 4 ký tự. PIN chỉ khóa giao diện quản trị trên thiết bị đó, không phải cơ chế xác thực máy chủ.
3. Thêm món, giá, danh mục, mô tả và ảnh.
4. Chọn **Xuất toàn bộ menu** để tạo tệp JSON.
5. Gửi tệp này đến các iPhone xem bằng AirDrop, Tin nhắn hoặc Files.

## Thiết lập iPhone chỉ xem
1. Mở PWA trên iPhone đó.
2. Vào Quản trị → Nhập tệp menu.
3. Chọn tệp JSON nhận từ máy quản trị.
4. Ứng dụng sẽ chuyển thiết bị sang chế độ chỉ xem. Khi có menu mới, chọn cập nhật bằng tệp mới.

## Lưu ý quan trọng
- Dữ liệu chỉ nằm trên thiết bị. Xóa dữ liệu website, gỡ ứng dụng hoặc đổi iPhone có thể làm mất menu; hãy xuất và giữ bản sao lưu định kỳ.
- Mã PIN là khóa giao diện cục bộ, không bảo vệ trước người có kiến thức kỹ thuật hoặc quyền truy cập dữ liệu trình duyệt.
- Các iPhone không tự đồng bộ. Tệp JSON là cách chuyển dữ liệu giữa các máy.
- Ảnh nên dưới 3 MB mỗi ảnh để tệp sao lưu không quá lớn.
- QR chia sẻ trực tuyến không còn được tích hợp vì mô hình này không có địa chỉ website dùng chung hoặc dịch vụ tạo QR từ máy chủ.
