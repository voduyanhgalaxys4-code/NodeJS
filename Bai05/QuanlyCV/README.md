## 1. Thực hiện trên máy cá nhân (Localhost)

### 1.1. Các lệnh thực hiện

Di chuyển đến thư mục dự án:

```cmd
cd C:\Users\Admin\Downloads\NodeJS\Bai05\QuanlyCV
```

Khởi tạo dự án Node.js:

```cmd
npm init -y
```

Cài đặt các thư viện:

```cmd
npm install express mongodb@4.17.2
```

Chạy ứng dụng:

```cmd
node app.js
```

Địa chỉ kiểm tra API:

```text
http://localhost:3000/api/tasks
```

### 1.2. Các chức năng kiểm thử

- GET: Lấy danh sách công việc.
- GET: Lấy công việc theo ID.
- POST: Thêm công việc mới.
- PUT: Cập nhật công việc.
- DELETE: Xóa công việc.
- Lọc công việc theo trạng thái và mức độ ưu tiên.
- Kiểm tra dữ liệu không hợp lệ và xử lý lỗi.

### 1.3. Hình ảnh thực hiện và kết quả

Các hình ảnh kiểm thử được lưu trong thư mục `images`.

- Ảnh 01–02: Chạy ứng dụng trên máy cá nhân.
- Ảnh 03: Kiểm thử API GET.
- Ảnh 04: Kiểm thử API POST.
- Ảnh 05: Kiểm thử API GET theo ID.
- Ảnh 06: Kiểm thử API PUT.
- Ảnh 07: Kiểm tra công việc sau khi cập nhật.
- Ảnh 08–09: Kiểm thử chức năng lọc công việc.
- Ảnh 10–11: Kiểm thử API DELETE và kết quả sau khi xóa.
- Ảnh 12–16: Kiểm thử dữ liệu không hợp lệ và xử lý lỗi.
- Ảnh 17: Kết quả cuối cùng trên localhost.

## 2. Triển khai ứng dụng trên Free Host

### 2.1. Các bước triển khai

- Lựa chọn dịch vụ Render hỗ trợ triển khai ứng dụng Node.js.
- Đưa mã nguồn dự án lên GitHub.
- Kết nối repository GitHub với Render.
- Cấu hình thư mục dự án, lệnh cài đặt và lệnh khởi chạy ứng dụng.
- Cấu hình biến môi trường `MONGODB_URI` để kết nối MongoDB Atlas.
- Tiến hành triển khai ứng dụng trên Render.
- Kiểm tra các API sau khi triển khai thành công.

### 2.2. Hình ảnh triển khai

Các hình ảnh triển khai được lưu trong thư mục `images`.

- Ảnh 18: Cấu hình dự án trên Render.
- Ảnh 19: Quá trình triển khai ứng dụng trên Render.
- Ảnh 20: Kết quả kiểm thử API sau khi triển khai thành công.

### 2.3. Đường link ứng dụng

**Link ứng dụng đã triển khai:**

https://quanlycv-api.onrender.com/

**Link API:**

https://quanlycv-api.onrender.com/api/tasks