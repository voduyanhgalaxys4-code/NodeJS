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

- Trang chủ: `http://localhost:3000/`
- Trang tin tức: `http://localhost:3000/news`
- Trang quản trị: `http://localhost:3000/admin`
- Trang thống kê: `http://localhost:3000/stats`
- Kiểm tra trang không tồn tại: `http://localhost:3000/khong-ton-tai`

Mã truy cập quản trị: `123456`

Ảnh kết quả:

- `images/03-home.png`
- `images/04-news.png`
- `images/05-admin.png`
- `images/06-admin-forbidden.png`
- `images/07-admin-success.png`
- `images/08-stats.png`
- `images/09-404.png`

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

### Bước 5: Kiểm