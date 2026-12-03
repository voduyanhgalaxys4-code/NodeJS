## 1. Thực hiện trên máy cá nhân (localhost)

### Bước 1: Cài đặt thư viện

Mở CMD tại thư mục `Bt03`, thực hiện lệnh:

```bash
npm install
```

Ảnh minh họa: `images/01-install.png`

### Bước 2: Khởi chạy chương trình

```bash
npm start
```

Máy chủ chạy tại:

```text
http://localhost:3000
```

Ảnh minh họa: `images/02-server-start.png`

### Bước 3: Kiểm tra các chức năng

Truy cập các đường dẫn sau trên trình duyệt:

- Trang chủ: `http://localhost:3000/`
- Trang tin tức: `http://localhost:3000/news`
- Trang quản trị: `http://localhost:3000/admin`
- Trang thống kê: `http://localhost:3000/stats`
- Kiểm tra trang không tồn tại: `http://localhost:3000/khong-ton-tai`

Mã truy cập quản trị: `123456`

Ảnh kết quả:

- Trang chủ: `images/01-home.png`
- Trang tin tức: `images/02-news.png`
- Trang quản trị: `images/03-admin.png`
- Từ chối truy cập: `images/04-admin-forbidden.png`
- Đăng nhập thành công: `images/05-admin-success.png`
- Thống kê truy cập: `images/06-stats.png`
- Trang lỗi 404: `images/07-404.png`

### Bước 4: Kiểm tra mã trạng thái HTTP

Thực hiện các lệnh:

```bash
curl -i http://localhost:3000/
curl -i -X POST -d "code=000000" http://localhost:3000/admin
curl -i http://localhost:3000/khong-ton-tai
```

Kết quả:

- HTTP 200 OK: Truy cập thành công.
- HTTP 403 Forbidden: Từ chối truy cập khi nhập sai mã.
- HTTP 404 Not Found: Đường dẫn không tồn tại.

Ảnh minh họa: `images/10-http-status.png`

### Bước 5: Kiểm tra nhật ký truy cập

Quan sát cửa sổ CMD đang chạy máy chủ để kiểm tra nhật ký truy cập, bao gồm thời gian, phương thức HTTP, đường dẫn và tổng số yêu cầu.

Ảnh minh họa: `images/11-server-logs.png`

## 2. Triển khai trên free host

### Bước 1: Chuẩn bị mã nguồn

Đưa mã nguồn Bt03 lên repository GitHub:

https://github.com/voduyanhgalaxys4-code/NodeJS

### Bước 2: Tạo dịch vụ trên Render

1. Truy cập https://render.com và đăng nhập.
2. Chọn **New → Web Service**.
3. Kết nối repository `NodeJS` từ GitHub.
4. Chọn nhánh `main`.
5. Cấu hình dịch vụ:

| Thuộc tính | Giá trị |
|---|---|
| Name | `bt03-access-monitor` |
| Runtime | Node |
| Root Directory | `Bai04/Bt03` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Instance Type | Free |

6. Nhấn **Deploy Web Service** và chờ quá trình triển khai hoàn tất.

### Bước 3: Kiểm tra ứng dụng đã triển khai

Truy cập ứng dụng tại đường dẫn:

**https://bt03-access-monitor.onrender.com**

Kiểm tra các chức năng trên ứng dụng đã triển khai.

Ảnh minh họa: `images/12-render-deployment.png`

### Bước 4: Kiểm tra nhật ký trên Render

1. Mở Dashboard của Render.
2. Chọn dịch vụ `bt03-access-monitor`.
3. Mở mục **Logs**.
4. Truy cập ứng dụng để tạo yêu cầu.
5. Quan sát nhật ký truy cập trên máy chủ.

Ảnh minh họa: `images/13-render-logs.png`

### Link ứng dụng đã triển khai thành công

**URL:** https://bt03-access-monitor.onrender.com

---

**Sinh viên thực hiện:** Võ Duy Anh  
**Mã sinh viên:** CD-CNTT18A04  
**Lớp:** CNTT18A