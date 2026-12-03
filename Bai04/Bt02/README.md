## PHẦN 1. THỰC HIỆN VÀ KẾT QUẢ TRÊN MÁY CÁ NHÂN (LOCALHOST)

### 1. Các lệnh thực hiện

**Bước 1: Khởi tạo dự án Node.js**

```bash
npm init -y
```

**Bước 2: Cài đặt Express**

```bash
npm install express
```

**Bước 3: Chạy ứng dụng**

```bash
node app.js
```

**Bước 4: Truy cập website**

```text
http://localhost:3000/products
```

### 2. Kết quả thực hiện

**2.1. Danh sách sản phẩm**

![Danh sách sản phẩm](images/01-Product-List.png)

**2.2. Chi tiết sản phẩm**

![Chi tiết sản phẩm](images/02-Product-Detail.png)

**2.3. Tìm kiếm sản phẩm theo tên**

![Tìm kiếm sản phẩm](images/03-Search-Product.png)

**2.4. Lọc sản phẩm theo giá**

![Lọc sản phẩm](images/04-Filter-Price.png)

**2.5. Xử lý sản phẩm không tìm thấy**

![Không tìm thấy sản phẩm](images/05-Not-Found.png)

**2.6. Xử lý đường dẫn không tồn tại**

![Đường dẫn không tồn tại](images/06-Invalid-URL.png)

**2.7. Kết quả chạy ứng dụng trên máy cá nhân**

![Server đang chạy](images/07-Server-Running.png)

---

## PHẦN 2. TRIỂN KHAI ỨNG DỤNG TRÊN FREE HOST

### 1. Nền tảng triển khai

Sử dụng Render để triển khai ứng dụng Express miễn phí.

Website: https://render.com/

### 2. Các bước triển khai

**Bước 1:** Đưa mã nguồn lên repository GitHub.

**Bước 2:** Truy cập Render và đăng nhập bằng tài khoản GitHub.

**Bước 3:** Chọn New → Web Service.

**Bước 4:** Kết nối repository GitHub chứa mã nguồn.

**Bước 5:** Cấu hình ứng dụng:

- Root Directory: `NodeJS/Bai04/Bt02`
- Runtime: Node
- Build Command: `npm install`
- Start Command: `node app.js`

**Bước 6:** Chọn Deploy Web Service và chờ quá trình triển khai hoàn tất.

### 3. Đường link ứng dụng đã triển khai thành công

**Link website đã triển khai:** https://bt02-tra-cuu-san-pham.onrender.com
