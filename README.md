# Sprout IELTS 🌱

Lộ trình 365 ngày với 208 thẻ từ hoặc cụm từ và 52 thẻ ngữ pháp. Chọn 15, 30 hoặc 60 phút. Bấm Xong ngày khi đã thực hành để chuyển sang bài tiếp theo. Mỗi tuần chỉ mở thẻ mới theo chủ đề, còn thẻ cần ôn lấy từ toàn bộ thư viện. Dùng đề chính thức ở mục Ghi bài làm và kết quả để kiểm tra mỗi quý. Đề thi và chấm band không tích hợp sẵn. Mở index.html trên máy tính hoặc triển khai trang tĩnh. Không cần npm để chạy. Các tệp JS thư viện đã đóng gói kèm giấy phép.

## Đưa lên GitHub Pages miễn phí

1. Đăng nhập GitHub, mở https://github.com/new và đặt tên sprout-ielts. Nếu đồng ý công khai mã nguồn, chọn Public rồi Create repository. Nếu muốn giữ riêng, dùng bản HTML cục bộ.
2. Giải nén ZIP. Chọn uploading an existing file, kéo các tệp bên trong vào trang. Đảm bảo index.html nằm ngay thư mục gốc. Chọn Commit changes. Không tải khóa API hoặc bản sao tiến độ lên GitHub.
3. Mở Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Chờ GitHub hiện Visit site. Mở liên kết trên điện thoại rồi chọn Thêm vào màn hình chính nếu trình duyệt hỗ trợ. Trang công khai, không có đăng nhập. Khi thay đổi mã, tăng số phiên bản cache trong sw.js.

## Học mỗi ngày

- 15 phút. Bấm Bắt đầu học để ôn thẻ đến hạn trước. Đặt 3–5 từ mới trong Cài đặt. Sau mỗi thẻ chọn Quên, Khó, Nhớ hoặc Dễ. FSRS đặt lịch theo lựa chọn cuối cùng, với mục tiêu ghi nhớ 90%.
- 30–60 phút. Làm thêm bài nghe, dịch và đặt câu. Học trực tiếp từng chủ đề hoặc luyện thêm đều cập nhật lịch ôn, kể cả khi chưa đến hạn. Sổ lỗi sai chứa các thẻ được đánh giá Quên ở lượt gần nhất.
- Đáp án tự động so khớp văn bản mẫu, bỏ qua hoa thường và dấu câu cuối. Tự điều chỉnh mức nhớ khi cách dịch khác vẫn đúng. Giọng đọc tùy thiết bị. Nhắc giờ chỉ hoạt động khi trang còn chạy.
- Thư viện → Nhập → Xuất Excel mẫu. Hai cột bắt buộc là word và meaning. Dùng grammar TRUE cho ngữ pháp. Để điền từ, dùng đúng dạng word trong example. Chỉ nhập tệp tin cậy. Hình minh họa dùng emoji.
- Dữ liệu nằm trong localStorage của trình duyệt. Thường xuyên tải JSON từ Cài đặt. Khôi phục sẽ ghi đè dữ liệu ở thiết bị đích. Bản HTML và bản web có vùng lưu khác nhau.
- Gemini tùy chọn. Tạo khóa tại https://aistudio.google.com/apikey nếu đủ điều kiện, dùng dự án không bật thanh toán, giới hạn khóa cho Gemini API. Nhập trong Cài đặt rồi rời ô. Nếu cần đổi model, dùng model khả dụng miễn phí trong tài khoản. Không gửi dữ liệu nhạy cảm. Khóa lưu trong sessionStorage. Kiểm tra lại nội dung AI sau khi nhập.
