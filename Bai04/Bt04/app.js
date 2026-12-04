
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cau hinh Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ham xep loai hoc tap
function xepLoai(diem) {
    if (diem >= 8.5) return 'Giỏi';
    if (diem >= 7) return 'Khá';
    if (diem >= 5) return 'Trung bình';
    if (diem >= 3.5) return 'Yếu';
    return 'Kém';
}

// Trang chu
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Ứng dụng tính điểm học tập',
        result: null,
        error: null,
        form: {}
    });
});

// Tiep nhan du lieu va tinh diem
app.post('/calculate', (req, res, next) => {
    try {
        const { hoTen, diemThuongXuyen, diemGiuaKy, diemCuoiKy } = req.body;

        const form = {
            hoTen: (hoTen || '').trim(),
            diemThuongXuyen,
            diemGiuaKy,
            diemCuoiKy
        };

        if (!form.hoTen) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm học tập',
                result: null,
                error: 'Vui lòng nhập họ và tên sinh viên.',
                form
            });
        }

        const cacDiem = [
            diemThuongXuyen,
            diemGiuaKy,
            diemCuoiKy
        ];

        if (cacDiem.some(d => d === undefined || d.trim() === '' || !Number.isFinite(Number(d)))) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm học tập',
                result: null,
                error: 'Vui lòng nhập đầy đủ điểm hợp lệ.',
                form
            });
        }

        const [tx, gk, ck] = cacDiem.map(Number);

        if ([tx, gk, ck].some(d => d < 0 || d > 10)) {
            return res.status(400).render('index', {
                title: 'Ứng dụng tính điểm học tập',
                result: null,
                error: 'Điểm phải nằm trong khoảng từ 0 đến 10.',
                form
            });
        }

        const diemTB = tx * 0.2 + gk * 0.3 + ck * 0.5;

        const result = {
            hoTen: form.hoTen,
            diemThuongXuyen: tx,
            diemGiuaKy: gk,
            diemCuoiKy: ck,
            diemTB: diemTB.toFixed(2),
            xepLoai: xepLoai(diemTB)
        };

        res.render('index', {
            title: 'Ứng dụng tính điểm học tập',
            result,
            error: null,
            form
        });
    } catch (error) {
        next(error);
    }
});

// Middleware xu ly loi
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('index', {
        title: 'Lỗi hệ thống',
        result: null,
        error: 'Đã xảy ra lỗi hệ thống. Vui lòng thử lại.',
        form: {}
    });
});

// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang yêu cầu.');
});

app.listen(PORT, () => {
    console.log('====================================');
    console.log('  UNG DUNG TINH DIEM HOC TAP');
    console.log('====================================');
    console.log(`Server dang chay: http://localhost:${PORT}`);
});
