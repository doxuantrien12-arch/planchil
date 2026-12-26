# Sprout IELTS · Oxford 3000

Trang học từ vựng https://doxuantrien12-arch.github.io/planchil/

Chọn A1, A2, B1 hoặc B2 rồi bấm **Bắt đầu học**. FSRS ưu tiên thẻ đến hạn ở mọi cấp độ, sau đó thêm thẻ mới theo mức đã chọn. Mặc định 5 thẻ mới/ngày, có thể chỉnh trong Cài đặt. Chọn **Xem từ** để tra cứu và sửa thẻ. Nghe phát âm cần giọng tiếng Anh trên thiết bị.

Trang tĩnh chạy trực tiếp trên GitHub Pages. Khi thay tài nguyên, tăng phiên bản bộ nhớ đệm trong sw.js. Khi chưa đăng nhập, tiến độ lưu trên từng trình duyệt. Tải JSON trong Cài đặt để sao lưu trước khi chuyển thiết bị. Khôi phục thay thế dữ liệu hiện tại. Không đưa khóa Gemini hay bản sao cá nhân lên GitHub. Gemini là tùy chọn, khóa chỉ lưu trong tab hiện tại, văn bản gửi đi khi dùng tính năng AI.

## Dữ liệu

- [The Oxford 3000™ by CEFR level](https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000_by_CEFR_level.pdf), Oxford University Press. Tách theo dòng, chuẩn hóa “a, an” thành “a” vì “an” có dòng riêng. 902 A1, 872 A2, 810 B1, 729 B2. Cùng từ có thể xuất hiện nhiều lần theo nghĩa, từ loại hoặc cấp độ.
- Nghĩa tiếng Việt và IPA là dữ liệu tham khảo bổ sung, có hiệu chỉnh, có thể chưa bao quát tất cả nghĩa. Nguồn tra cứu [Oxford vocabulary](https://github.com/hoan2k62-stack/oxford-3000-vocab), [Vocab 3000](https://github.com/DexVN/vocab-3000), [ipa-dict](https://github.com/open-dict-data/ipa-dict).
- Minh họa dùng emoji hệ thống, đối chiếu [emoji-data](https://github.com/iamcal/emoji-data). Giấy phép kèm kho.

## Đồng bộ Supabase

- Dùng cùng tài khoản email trên các thiết bị. Lần đầu đăng nhập tự đồng bộ. Nếu muốn mang tiến độ khách vào tài khoản mới, tích ô sao chép khi đăng nhập trên máy đó và chờ “Đã đồng bộ” trước khi mở máy thứ hai. Bản khách vẫn nằm trên trình duyệt ban đầu. Nếu dùng máy chung, hãy lưu ý bản khách vẫn có thể xem được sau khi đăng xuất.
- Ứng dụng lưu lịch sử học, thay đổi thẻ, từ tự thêm, mục tiêu và thiết lập trên Supabase. Khóa Gemini không gửi lên Supabase. Sau khi sửa, đợi trạng thái “Đã đồng bộ”. Trở lại màn hình Học tập hoặc chọn Cài đặt → Đồng bộ ngay để kiểm tra thay đổi từ thiết bị khác. Nếu có xung đột, tải cả hai bản trước khi chọn. Không tự gộp hai lịch FSRS.
- Trên máy dùng chung hãy đăng xuất trong Cài đặt. Không xóa dữ liệu trang lúc còn thay đổi chờ đồng bộ. Mất mạng khi khởi động có thể ngăn tải tài khoản.
- Cấu hình dự án qua config.js, chỉ dùng URL và publishable key. Bảng và quyền truy cập nằm trong supabase/schema.sql. Thư viện @supabase/supabase-js 2.121.0 bản UMD. Đăng nhập bằng email và mật khẩu. Liên kết xác nhận và khôi phục dùng PKCE. Xem [thiết lập email](EMAIL.md).
- Kiểm thử chính sách PostgreSQL với @electric-sql/pglite bằng node tests/security.mjs. Để thử hai thiết bị với API mô phỏng, chạy máy chủ tĩnh cổng 8146 và python tests/sync.py với Playwright, Chromium. Chỉ chạy trên dữ liệu thử.
