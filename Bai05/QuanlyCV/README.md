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

**Ảnh 01: Khởi tạo dự án và cài đặt thư viện**

![Ảnh 01](images/01-Server-Localhost.png)

**Ảnh 02: Chạy ứng dụng trên máy cá nhân**

![Ảnh 02](images/02-Server-Localhost.png)

**Ảnh 03: Kiểm thử API GET – Lấy danh sách công việc**

![Ảnh 03](images/03-GET-Tasks.png)

**Ảnh 04: Kiểm thử API POST – Thêm công việc**

![Ảnh 04](images/04-POST-Create-Task.png)

**Ảnh 05: Kiểm thử API GET theo ID**

![Ảnh 05](images/05-GET-Task-By-ID.png)

**Ảnh 06: Kiểm thử API PUT – Cập nhật công việc**

![Ảnh 06](images/06-PUT-Update-Task.png)

**Ảnh 07: Kiểm tra công việc sau khi cập nhật**

![Ảnh 07](images/07-GET-Updated-Task.png)

**Ảnh 08: Lọc công việc theo trạng thái**

![Ảnh 08](images/08-GET-Filter-Status.png)

**Ảnh 09: Lọc công việc theo mức độ ưu tiên**

![Ảnh 09](images/09-GET-Filter-Priority.png)

**Ảnh 10: Kiểm thử API DELETE – Xóa công việc**

![Ảnh 10](images/10-DELETE-Task.png)

**Ảnh 11: Kiểm tra danh sách sau khi xóa**

![Ảnh 11](images/11-GET-After-Delete.png)

**Ảnh 12: Kiểm tra trường dữ liệu bắt buộc**

![Ảnh 12](images/12-POST-Missing-Field.png)

**Ảnh 13: Kiểm tra mức độ ưu tiên không hợp lệ**

![Ảnh 13](images/13-POST-Invalid-Priority.png)

**Ảnh 14: Kiểm tra trạng thái không hợp lệ**

![Ảnh 14](images/14-POST-Invalid-Status.png)

**Ảnh 15: Kiểm tra ID không hợp lệ**

![Ảnh 15](images/15-GET-Invalid-ID.png)

**Ảnh 16: Kiểm tra ID không tồn tại**

![Ảnh 16](images/16-GET-Task-Not-Found.png)

**Ảnh 17: Kết quả cuối cùng trên localhost**

![Ảnh 17](images/17-Final-Localhost.png)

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

**Ảnh 18: Cấu hình dự án trên Render**

![Ảnh 18](images/18-Render-Configuration.png)

**Ảnh 19: Triển khai ứng dụng thành công trên Render**

![Ảnh 19](images/19-Render-Deployment.png)

**Ảnh 20: Kiểm thử API sau khi triển khai**

![Ảnh 20](images/20-Render-API-Result.png)

### 2.3. Đường link ứng dụng

**Link ứng dụng đã triển khai:**

https://quanlycv-api.onrender.com/

**Link API:**

https://quanlycv-api.onrender.com/api/tasks