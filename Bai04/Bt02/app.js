
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
// DU LIEU SAN PHAM
const products = [
    { id: 1, name: 'Laptop Dell Inspiron', price: 15000000, category: 'Laptop', icon: '💻' },
    { id: 2, name: 'Laptop Asus Vivobook', price: 13000000, category: 'Laptop', icon: '💻' },
    { id: 3, name: 'iPhone 15', price: 18000000, category: 'Điện thoại', icon: '📱' },
    { id: 4, name: 'Samsung Galaxy S24', price: 16000000, category: 'Điện thoại', icon: '📱' },
    { id: 5, name: 'Tai nghe Sony', price: 2500000, category: 'Phụ kiện', icon: '🎧' },
    { id: 6, name: 'Bàn phím Logitech', price: 1200000, category: 'Phụ kiện', icon: '⌨️' },
    { id: 7, name: 'Chuột Razer', price: 900000, category: 'Phụ kiện', icon: '🖱️' },
    { id: 8, name: 'iPad Air', price: 14000000, category: 'Máy tính bảng', icon: '📟' },
    { id: 9, name: 'Samsung Galaxy Tab', price: 11000000, category: 'Máy tính bảng', icon: '📟' },
    { id: 10, name: 'Apple Watch', price: 7500000, category: 'Đồng hồ', icon: '⌚' }
];

// DINH DANG TIEN
function formatPrice(price) {
    return price.toLocaleString('vi-VN') + ' đ';
}

// GIAO DIEN CHUNG
function layout(content, title = 'PIXEL STORE') {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title}</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                background: #171717;
                color: #e5e5e5;
                font-family: monospace;
                image-rendering: pixelated;
            }

            header {
                background: #222222;
                border-bottom: 4px solid #d6ad45;
                padding: 22px 8%;
            }

            .logo {
                color: #ffd45c;
                font-size: 25px;
                font-weight: bold;
                letter-spacing: 3px;
            }

            nav {
                margin-top: 18px;
            }

            nav a {
                color: #bbbbbb;
                text-decoration: none;
                margin-right: 22px;
                font-size: 14px;
            }

            nav a:hover {
                color: #ffd45c;
            }

            main {
                max-width: 1100px;
                margin: 40px auto;
                padding: 0 20px;
            }

            .hero {
                background: #242424;
                border: 3px solid #d6ad45;
                padding: 30px;
                margin-bottom: 30px;
                box-shadow: 6px 6px 0 #080808;
            }

            .hero h1 {
                color: #ffd45c;
                font-size: 27px;
                margin-top: 0;
            }

            .hero p {
                color: #aaaaaa;
                line-height: 1.8;
            }

            .stats {
                color: #9bcf8b;
                font-size: 13px;
            }

            .tools {
                display: flex;
                flex-wrap: wrap;
                gap: 12px;
                margin-bottom: 30px;
            }

            input {
                background: #252525;
                border: 2px solid #555;
                color: white;
                padding: 13px;
                font-family: monospace;
                flex: 1;
                min-width: 170px;
                outline: none;
            }

            input:focus {
                border-color: #ffd45c;
            }

            button, .btn {
                background: #d6ad45;
                color: #171717;
                border: 2px solid #ffd45c;
                padding: 12px 18px;
                font-family: monospace;
                font-weight: bold;
                cursor: pointer;
                text-decoration: none;
                display: inline-block;
            }

            button:hover, .btn:hover {
                background: #ffe28a;
            }

            .section-title {
                color: #ffd45c;
                font-size: 18px;
                margin-bottom: 20px;
                border-left: 5px solid #d6ad45;
                padding-left: 12px;
            }

            .products {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 20px;
            }

            .card {
                background: #242424;
                border: 2px solid #494949;
                padding: 20px;
                box-shadow: 4px 4px 0 #090909;
                transition: 0.2s;
            }

            .card:hover {
                border-color: #d6ad45;
                transform: translateY(-3px);
            }

            .product-icon {
                font-size: 42px;
                background: #303030;
                padding: 20px;
                text-align: center;
                margin-bottom: 15px;
            }

            .card h3 {
                color: #eeeeee;
                font-size: 15px;
                min-height: 36px;
            }

            .category {
                color: #91c982;
                font-size: 12px;
            }

            .price {
                color: #ffd45c;
                font-size: 17px;
                font-weight: bold;
                margin: 18px 0;
            }

            .card .btn {
                width: 100%;
                text-align: center;
                font-size: 12px;
            }

            .detail {
                background: #242424;
                border: 3px solid #d6ad45;
                padding: 30px;
                box-shadow: 6px 6px 0 #080808;
            }

            .detail-icon {
                font-size: 75px;
                margin-bottom: 20px;
            }

            .detail p {
                line-height: 2;
                border-bottom: 1px dashed #555;
                padding-bottom: 8px;
            }

            .message {
                text-align: center;
                padding: 45px 15px;
                background: #242424;
                border: 2px dashed #777;
                color: #ffd45c;
            }

            footer {
                margin-top: 70px;
                padding: 25px;
                text-align: center;
                background: #222;
                border-top: 3px solid #d6ad45;
                color: #888;
                font-size: 12px;
                line-height: 2;
            }

            @media (max-width: 600px) {
                header {
                    padding: 20px;
                }

                .logo {
                    font-size: 20px;
                }

                nav a {
                    display: inline-block;
                    margin-bottom: 10px;
                }

                .hero h1 {
                    font-size: 21px;
                }

                main {
                    margin-top: 25px;
                }
            }
        </style>
    </head>

    <body>
        <header>
            <div class="logo">★ PIXEL STORE</div>
            <nav>
                <a href="/">TRANG CHỦ</a>
                <a href="/products">SẢN PHẨM</a>
            </nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            ★ PIXEL STORE - WEBSITE TRA CỨU SẢN PHẨM ★
            <br>
            Xây dựng bằng Node.js và Express Framework
            <br>
            © 2026 - VÕ DUY ANH
        </footer>
    </body>
    </html>
    `;
}

// TAO THE SAN PHAM
function productCard(product) {
    return `
        <div class="card">
            <div class="product-icon">${product.icon}</div>
            <span class="category">[ ${product.category} ]</span>
            <h3>${product.name}</h3>
            <div class="price">${formatPrice(product.price)}</div>
            <a class="btn" href="/products/${product.id}">
                XEM CHI TIẾT →
            </a>
        </div>
    `;
}

// HIEN THI DANH SACH
function renderProducts(list, heading = 'DANH SÁCH SẢN PHẨM') {
    const content = `
        <section class="hero">
            <h1>★ CỬA HÀNG PIXEL ★</h1>
            <p>Chào mừng bạn đến với thế giới công nghệ 8-bit!</p>
            <p class="stats">[ ${list.length} SẢN PHẨM ĐƯỢC TÌM THẤY ]</p>
        </section>

        <section class="tools">
            <form action="/search" method="GET" class="tools" style="flex:1;margin:0">
                <input name="name" placeholder="Nhập tên sản phẩm..." required>
                <button type="submit">TÌM KIẾM</button>
            </form>

            <form action="/filter" method="GET" class="tools" style="flex:1;margin:0">
                <input name="maxPrice" type="number" min="0"
                    placeholder="Giá tối đa (VNĐ)" required>
                <button type="submit">LỌC GIÁ</button>
            </form>
        </section>

        <h2 class="section-title">${heading}</h2>

        ${list.length > 0
            ? `<div class="products">${list.map(productCard).join('')}</div>`
            : `<div class="message">
                <h2>! KHÔNG TÌM THẤY SẢN PHẨM !</h2>
                <p>Vui lòng thử lại với thông tin khác.</p>
                <a class="btn" href="/products">QUAY LẠI</a>
            </div>`
        }
    `;

    return layout(content);
}

// TRANG CHU
app.get('/', (req, res) => {
    res.redirect('/products');
});

// DANH SACH SAN PHAM
app.get('/products', (req, res) => {
    res.send(renderProducts(products));
});

// CHI TIET SAN PHAM
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === Number(req.params.id));

    if (!product) {
        return res.status(404).send(layout(`
            <div class="message">
                <h2>404 - KHÔNG TÌM THẤY SẢN PHẨM</h2>
                <a class="btn" href="/products">QUAY LẠI CỬA HÀNG</a>
            </div>
        `));
    }

    res.send(layout(`
        <div class="detail">
            <div class="detail-icon">${product.icon}</div>
            <h1 style="color:#ffd45c">${product.name}</h1>
            <p><b>Mã sản phẩm:</b> SP${String(product.id).padStart(3, '0')}</p>
            <p><b>Tên sản phẩm:</b> ${product.name}</p>
            <p><b>Giá bán:</b> <span style="color:#ffd45c">${formatPrice(product.price)}</span></p>
            <p><b>Danh mục:</b> ${product.category}</p>
            <br>
            <a class="btn" href="/products">← QUAY LẠI</a>
        </div>
    `, 'CHI TIẾT SẢN PHẨM'));
});

// TIM KIEM THEO TEN
app.get('/search', (req, res) => {
    const name = req.query.name;

    if (!name || !name.trim()) {
        return res.status(400).send(layout(`
            <div class="message">
                <h2>VUI LÒNG NHẬP TÊN SẢN PHẨM!</h2>
                <a class="btn" href="/products">QUAY LẠI</a>
            </div>
        `));
    }

    const result = products.filter(p =>
        p.name.toLowerCase().includes(name.trim().toLowerCase())
    );

    const html = renderProducts(result, `KẾT QUẢ TÌM KIẾM: ${name}`);

    res.status(result.length ? 200 : 404).send(html);
});

// LOC SAN PHAM THEO GIA
app.get('/filter', (req, res) => {
    const value = req.query.maxPrice;
    const maxPrice = Number(value);

    if (value === undefined || value.trim() === '' ||
        !Number.isFinite(maxPrice) || maxPrice < 0) {
        return res.status(400).send(layout(`
            <div class="message">
                <h2>GIÁ LỌC KHÔNG HỢP LỆ!</h2>
                <a class="btn" href="/products">QUAY LẠI</a>
            </div>
        `));
    }

    const result = products.filter(p => p.price <= maxPrice);

    const html = renderProducts(
        result,
        `SẢN PHẨM CÓ GIÁ DƯỚI ${formatPrice(maxPrice)}`
    );

    res.status(result.length ? 200 : 404).send(html);
});

// XU LY TRANG KHONG TON TAI
app.use((req, res) => {
    res.status(404).send(layout(`
        <div class="message">
            <h1>404 - PAGE NOT FOUND</h1>
            <p>Trang bạn tìm kiếm không tồn tại!</p>
            <a class="btn" href="/products">VỀ TRANG CHỦ</a>
        </div>
    `));
});

// KHOI DONG SERVER
app.listen(PORT, () => {
    console.log(`PIXEL STORE dang chay tai http://localhost:${PORT}`);
});
