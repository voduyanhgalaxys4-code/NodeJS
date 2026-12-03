## 1. Các lệnh thực hiện

**Khởi tạo project Node.js:**
```cmd
npm init -y
```

**Cài đặt MongoDB:**
```cmd
npm install mongodb
```

**Chạy chương trình:**
```cmd
cd /d C:\Users\Admin\Downloads\NodeJS\Bai03\Bt09
node bai09.js
```

## 2. Nội dung chương trình

- Kết nối MongoDB.
- Sử dụng database `qlsinhvien` và collection `students_test`.
- Thêm 5 sinh viên mẫu bằng `insertMany()`.
- Sử dụng `deleteOne()` để xóa một sinh viên theo mã sinh viên.
- Sử dụng `deleteMany()` để xóa các sinh viên có điểm dưới 5.
- Sử dụng `find()` để hiển thị danh sách sinh viên còn lại.

## 3. Hình ảnh các bước thực hiện

**Cài đặt MongoDB driver:**

![Cài đặt MongoDB](images/cai-dat-mongodb.png)

**Thực hiện chương trình:**

![Kết quả chạy chương trình](images/ket-qua-bai09.png)

## 4. Kết quả cuối cùng

- Số sinh viên đã thêm: 5.
- Số sinh viên bị xóa bằng `deleteOne()`: 1.
- Số sinh viên bị xóa bằng `deleteMany()`: 2.
- Số sinh viên còn lại: 2.

![Kết quả bài 09](images/ket-qua-bai09.png)