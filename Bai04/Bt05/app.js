
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Cau hinh Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware xu ly du lieu
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware ghi nhat ky truy cap
app.use((req, res, next) => {
    const time = new Date().toLocaleString('vi-VN');
    console.log(`[${time}] ${req.method} ${req.originalUrl}`);
    next();
});

// Trang chu
app.get('/', (req, res) => {
    res.redirect('/books');
});

// Routes quan ly sach
app.use('/books', bookRoutes);

// Xu ly trang khong ton tai
app.use((req, res, next) => {
    res.status(404).render('errors/404', {
        title: 'Không tìm thấy trang'
    });
});

// Middleware xu ly loi
app.use((err, req, res, next) => {
    console.error('LỖI HỆ THỐNG:', err.stack);

    res.status(err.status || 500).send(
        'Đã xảy ra lỗi hệ thống. Vui lòng thử lại sau.'
    );
});

// Khoi dong server
app.listen(PORT, () => {
    console.log('====================================');
    console.log('       PIXEL LIBRARY SERVER');
    console.log('====================================');
    console.log(`Server: http://localhost:${PORT}`);
});
