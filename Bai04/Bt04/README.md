## PHẦN 1. THỰC HIỆN VÀ KIỂM TRA TRÊN LOCALHOST

### 1. Các lệnh thực hiện

**Khởi tạo dự án và cài đặt thư viện:**

```bash
npm init -y
npm install express pug
```

**Khởi động ứng dụng:**

```bash
npm start
```

**Địa chỉ truy cập:**

http://localhost:3000

### 2. Hình ảnh các bước thực hiện và kết quả

**Giao diện ứng dụng trên localhost**

![Giao diện ứng dụng](images/01-GiaoDien.png)

**Kết quả tính điểm và xếp loại**

![Kết quả tính điểm](images/02-KetQua.png)

**Kiểm tra dữ liệu không hợp lệ**

![Kiểm tra lỗi](images/03-KiemTraLoi.png)

## PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

### 1. Các bước triển khai

- Sử dụng Render: https://render.com
- Kết nối tài khoản GitHub với Render.
- Chọn New → Web Service.
- Chọn repository chứa mã nguồn Bt04.
- Cấu hình:
  - Runtime: Node
  - Build Command: `npm install`
  - Start Command: `npm start`
- Chọn gói Free và nhấn Deploy Web Service.
- Chờ Render triển khai ứng dụng thành công.

### 2. Đường link ứng dụng đã triển khai

**URL:** CẬP NHẬT ĐƯỜNG LINK RENDER SAU KHI DEPLOY THÀNH CÔNG.