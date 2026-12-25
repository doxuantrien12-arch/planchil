# Đăng nhập Sprout bằng email và mật khẩu

## Cấu hình một lần cho chủ ứng dụng

1. Mở [URL Configuration](https://supabase.com/dashboard/project/mmnbuijgwecueaarjbvh/auth/url-configuration). Đặt **Site URL** thành `https://doxuantrien12-arch.github.io/planchil/` và thêm chính xác địa chỉ này vào **Redirect URLs**. Bấm Save. Nếu liên kết từ email mở localhost, hãy kiểm tra lại bước này rồi yêu cầu liên kết mới.
2. [Supabase Auth](https://supabase.com/dashboard/project/mmnbuijgwecueaarjbvh/auth/providers) đã bật Email và xác nhận địa chỉ email. Dùng email thành viên dự án Supabase khi kiểm thử với dịch vụ mặc định.
3. Để bạn bè có thể đăng ký và khôi phục mật khẩu, cần [SMTP riêng](https://supabase.com/dashboard/project/mmnbuijgwecueaarjbvh/auth/smtp). Chỉ nhập thông tin máy chủ và mật khẩu SMTP trong Supabase. Không cấp quyền quản trị dự án cho người học. Dịch vụ mặc định giới hạn người nhận trong nhóm dự án và hiện chỉ cho gửi hai thư mỗi giờ. Xem [giới hạn chính thức](https://supabase.com/docs/guides/auth/auth-smtp). Không cần tạo dự án Google Cloud.

## Cách sử dụng

- Mở [Sprout IELTS](https://doxuantrien12-arch.github.io/planchil/) trên trình duyệt có tiến độ muốn giữ, vào Cài đặt và tải bản sao JSON. Bấm **Đăng nhập / Đăng ký** → **Chưa có tài khoản? Đăng ký**. Nhập email và tạo mật khẩu dành riêng cho Sprout, khác mật khẩu hộp thư.
- Mở email xác nhận trên cùng trình duyệt vừa đăng ký, tránh mở trong trình duyệt tích hợp của ứng dụng email. Khi đăng nhập lần đầu, đồng ý sao chép dữ liệu nếu là tiến độ của bạn. Chờ **Đã đồng bộ**.
- Trên thiết bị thứ hai, đăng nhập bằng cùng email và mật khẩu Sprout. Ứng dụng không tự gộp hai bản khách đã học độc lập. Khi dùng chung máy, hãy đăng xuất trước khi đổi người dùng.
- Nếu quên mật khẩu, chọn **Quên mật khẩu?**, yêu cầu gửi liên kết và mở liên kết trong cùng trình duyệt. Mỗi liên kết dùng một lần. Kiểm tra cả thư rác và giới hạn gửi thư.
