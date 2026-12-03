## 1. Giới thiệu
Xây dựng website giới thiệu cá nhân bằng Node.js và Express Framework, sử dụng EJS để tạo giao diện và CSS để định dạng trang web.

## 2. Các chức năng
Website gồm các trang:
- Trang chủ (`/`)
- Giới thiệu (`/about`)
- Kỹ năng (`/skills`)
- Sở thích (`/hobbies`)
- Liên hệ (`/contact`)
- Xử lý lỗi 404 khi truy cập đường dẫn không tồn tại.

Các trang có menu điều hướng để chuyển đổi giữa các nội dung.

## 3. Công nghệ sử dụng
- Node.js
- Express
- EJS
- HTML
- CSS

## 4. Cài đặt và chạy chương trình

### Bước 1: Khởi tạo dự án
```bash
npm init -y
```

### Bước 2: Cài đặt thư viện
```bash
npm install express ejs
```

### Bước 3: Chạy chương trình
```bash
npm start
```

### Bước 4: Truy cập website
Mở trình duyệt và truy cập:

```text
http://localhost:3000
```

## 5. Kết quả thực hiện

### Ảnh chạy Server

![Chạy Server](images/Chay-server.png)

### Trang chủ
![Trang chủ](images/Trang-chu.png)

### Trang giới thiệu
![Giới thiệu](images/Gioi-thieu.png)

### Trang kỹ năng
![Kỹ năng](images/Ky-nang.png)

### Trang sở thích
![Sở thích](images/So-thich.png)

### Trang liên hệ
![Liên hệ](images/Lien-he.png)

### Trang lỗi 404
![Lỗi 404](images/Loi-404.png)

## 6. Tìm hiểu dịch vụ hosting miễn phí

Một số dịch vụ hỗ trợ triển khai ứng dụng Node.js:
- Render: https://render.com/
- Vercel: https://vercel.com/
- Netlify: https://www.netlify.com/

**Dịch vụ lựa chọn:** Render.

Render hỗ trợ triển khai ứng dụng Node.js từ GitHub.

## 7. Triển khai website trên Render

1. Đăng ký hoặc đăng nhập tài khoản tại https://render.com/.
2. Kết nối tài khoản GitHub với Render.
3. Chọn **New** → **Web Service**.
4. Chọn repository `Bt01-`.
5. Cấu hình:
   - Build Command: `npm install`
   - Start Command: `npm run start`
   - Instance Type: `Free`
6. Nhấn **Deploy Web Service** và chờ quá trình triển khai hoàn tất.
7. Truy cập đường dẫn website do Render cung cấp để kiểm tra.

**URL website sau khi triển khai:**

https://website-gioi-thieu-ca-nhan.onrender.com