
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Cau hinh EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Su dung CSS tinh
app.use(express.static(path.join(__dirname, 'public')));

// Trang chu
app.get('/', (req, res) => {
    res.render('index', { title: 'Trang chủ' });
});

// Trang gioi thieu
app.get('/about', (req, res) => {
    res.render('about', { title: 'Giới thiệu' });
});

// Trang ky nang
app.get('/skills', (req, res) => {
    res.render('skills', { title: 'Kỹ năng' });
});

// Trang so thich
app.get('/hobbies', (req, res) => {
    res.render('hobbies', { title: 'Sở thích' });
});

// Trang lien he
app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Liên hệ' });
});

// Xu ly loi 404
app.use((req, res) => {
    res.status(404).render('404', { title: 'Không tìm thấy trang' });
});

// Khoi dong server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
