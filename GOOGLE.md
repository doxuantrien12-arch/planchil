# Kích hoạt Google cho Sprout IELTS

Chủ ứng dụng cấu hình một lần. Người học chỉ cần mở trang Sprout và đăng nhập. Google OAuth và chức năng đồng bộ này không yêu cầu bật thanh toán Google Cloud. Không nhập mật khẩu, Client Secret hoặc khóa quản trị vào mã nguồn, GitHub hoặc tin nhắn.

## 1. Chọn trang được phép nhận người đăng nhập

Mở [Supabase → URL Configuration](https://supabase.com/dashboard/project/mmnbuijgwecueaarjbvh/auth/url-configuration). Đặt **Site URL** rồi lưu. Trong **Redirect URLs**, bấm **Add URL**, nhập đúng cùng địa chỉ và lưu.

```text
https://doxuantrien12-arch.github.io/planchil/
```

## 2. Tạo ứng dụng Google

1. Mở [Google Cloud](https://console.cloud.google.com/projectcreate), tạo hoặc chọn dự án Sprout IELTS. Kiểm tra tên dự án đang chọn ở thanh trên cùng.
2. Vào [Google Auth Platform](https://console.cloud.google.com/auth/overview), bấm **Get started** nếu đây là lần đầu. Điền tên ứng dụng Sprout IELTS, email hỗ trợ và email liên hệ. Chọn **External** để bạn bè có thể đăng nhập bằng Gmail cá nhân.
3. Trong [Audience](https://console.cloud.google.com/auth/audience), nếu trạng thái là **Testing**, thêm địa chỉ Gmail của bạn và bạn bè vào **Test users**. Trong [Data Access](https://console.cloud.google.com/auth/scopes), chỉ dùng openid, email và profile.
4. Mở [Clients](https://console.cloud.google.com/auth/clients) → **Create client** → **Web application**. Đặt tên Sprout Web.
5. Trong **Authorized JavaScript origins**, nhập `https://doxuantrien12-arch.github.io`. Trong **Authorized redirect URIs**, nhập chính xác địa chỉ bên dưới rồi bấm **Create**.

```text
https://mmnbuijgwecueaarjbvh.supabase.co/auth/v1/callback
```

6. Giữ cửa sổ hiển thị Client ID và Client Secret. Google có thể chỉ hiển thị khóa bí mật một lần.

## 3. Kết nối hai dịch vụ

Mở [Supabase → Sign In / Providers](https://supabase.com/dashboard/project/mmnbuijgwecueaarjbvh/auth/providers), chọn **Google**, bật **Enable Sign in with Google**. Dán Client ID vào **Client IDs**, Client Secret vào **Client Secret (for OAuth)** và bấm **Save**. Giữ kiểm tra nonce. Không cần sửa mã nguồn.

## 4. Kiểm tra tiến độ

1. Mở [Sprout](https://doxuantrien12-arch.github.io/planchil/) trên thiết bị đang có tiến độ. Vào Cài đặt, tải bản sao JSON dự phòng.
2. Đăng nhập Google, đồng ý sao chép nếu đây là dữ liệu của bạn. Chờ “Đã đồng bộ”. Học một thẻ và quay về Học tập.
3. Đăng nhập cùng Gmail trên thiết bị còn lại, so sánh XP và số thẻ đã học. Nếu cần, chọn Cài đặt → Đồng bộ ngay. Nếu có hai lịch sử khác nhau từ trước, hãy sao lưu riêng từng máy. Ứng dụng không tự gộp hai lịch sử.
4. Nếu trang báo access_denied, kiểm tra Test users. Nếu báo redirect_uri_mismatch, đối chiếu URL callback ở bước 2. Nếu bị chuyển tới localhost, kiểm tra hai URL ở bước 1.

[Tài liệu Google OAuth của Supabase](https://supabase.com/docs/guides/auth/social-login/auth-google)
