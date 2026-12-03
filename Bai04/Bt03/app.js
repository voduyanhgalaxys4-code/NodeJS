
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_CODE = process.env.ADMIN_CODE || '123456';

// Doc du lieu tu form
app.use(express.urlencoded({ extended: false }));

// Bien dem va luu nhat ky
let totalRequests = 0;
const accessLogs = [];

// Middleware ghi log va dem request
app.use((req, res, next) => {
    totalRequests++;

    const log = {
        time: new Date().toLocaleString('vi-VN', {
            timeZone: 'Asia/Ho_Chi_Minh'
        }),
        method: req.method,
        path: req.originalUrl
    };

    accessLogs.unshift(log);

    if (accessLogs.length > 50) {
        accessLogs.pop();
    }

    console.log(
        `[${log.time}] ${log.method} ${log.path} | Tong yeu cau: ${totalRequests}`
    );

    next();
});

// Giao dien Pixel Art chung
function layout(title, content) {
    return `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | ACCESS MONITOR</title>

        <style>
            * {
                box-sizing: border-box;
            }

            body {
                margin: 0;
                background: #101014;
                color: #eeeeee;
                font-family: "Courier New", monospace;
                image-rendering: pixelated;
            }

            header {
                background: #19191f;
                border-bottom: 4px solid #ffd700;
                padding: 25px 12px;
                text-align: center;
            }

            header h1 {
                color: #ffd700;
                font-size: 25px;
                letter-spacing: 3px;
                text-shadow: 3px 3px #665000;
                margin: 0 0 18px;
            }

            nav {
                display: flex;
                justify-content: center;
                flex-wrap: wrap;
                gap: 8px;
            }

            nav a {
                color: #ffd700;
                border: 2px solid #ffd700;
                padding: 10px 14px;
                text-decoration: none;
                font-weight: bold;
                background: #24242c;
                font-size: 13px;
            }

            nav a:hover {
                background: #ffd700;
                color: #101014;
            }

            main {
                width: min(900px, 92%);
                margin: 35px auto;
                min-height: 55vh;
            }

            .panel {
                background: #1b1b23;
                border: 3px solid #454552;
                padding: 25px;
                margin-bottom: 22px;
                box-shadow: 6px 6px 0 #08080b;
            }

            h2 {
                color: #ffd700;
                border-bottom: 2px dashed #555566;
                padding-bottom: 12px;
            }

            p {
                line-height: 1.8;
            }

            .highlight {
                color: #55e69a;
                font-weight: bold;
            }

            .button {
                display: inline-block;
                background: #ffd700;
                color: #101014;
                padding: 13px 20px;
                border: 3px solid #fff0a0;
                box-shadow: 4px 4px 0 #806900;
                cursor: pointer;
                font-family: inherit;
                font-weight: bold;
                text-decoration: none;
            }

            .button:hover {
                background: #55e69a;
                border-color: #aaffcc;
                box-shadow: 4px 4px 0 #26734a;
            }

            input {
                width: 100%;
                padding: 13px;
                margin: 12px 0;
                background: #101014;
                border: 2px solid #777788;
                color: white;
                font-family: inherit;
            }

            .error {
                color: #ff7777;
                border: 2px solid #ff7777;
                padding: 12px;
            }

            .stats {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
                gap: 16px;
            }

            .stat-card {
                background: #252530;
                border: 2px solid #ffd700;
                padding: 20px;
            }

            .stat-number {
                font-size: 34px;
                color: #55e69a;
                font-weight: bold;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 15px;
                font-size: 13px;
            }

            th, td {
                padding: 11px;
                border: 2px solid #454552;
                text-align: left;
                overflow-wrap: anywhere;
            }

            th {
                color: #ffd700;
                background: #252530;
            }

            .status {
                display: inline-block;
                color: #55e69a;
                border: 2px solid #55e69a;
                padding: 7px 12px;
                font-weight: bold;
            }

            footer {
                text-align: center;
                color: #888899;
                padding: 22px;
                border-top: 2px solid #454552;
                line-height: 1.8;
            }

            @media (max-width: 500px) {
                header h1 {
                    font-size: 19px;
                }

                .panel {
                    padding: 17px;
                }

                table {
                    font-size: 11px;
                }
            }
        </style>
    </head>

    <body>
        <header>
            <h1>ACCESS MONITOR</h1>

            <nav>
                <a href="/">TRANG CHỦ</a>
                <a href="/news">TIN TỨC</a>
                <a href="/admin">QUẢN TRỊ</a>
                <a href="/stats">THỐNG KÊ</a>
            </nav>
        </header>

        <main>
            ${content}
        </main>

        <footer>
            ACCESS MONITOR - EXPRESS FRAMEWORK
            <br>
            BÀI 03 - HỆ THỐNG GIÁM SÁT TRUY CẬP
            <br>
            Sinh viên: Võ Duy Anh
        </footer>
    </body>
    </html>
    `;
}

// Trang chu
app.get('/', (req, res) => {
    res.status(200).send(layout('Trang chủ', `
        <section class="panel">
            <h2>HE THONG GIAM SAT TRUY CAP</h2>

            <p>Chào mừng bạn đến với hệ thống giám sát truy cập.</p>

            <p class="status">SERVER STATUS: ONLINE</p>

            <p>
                Hệ thống đang hoạt động và ghi nhận các yêu cầu
                gửi đến máy chủ thông qua Middleware.
            </p>

            <a class="button" href="/stats">XEM THỐNG KÊ</a>
        </section>

        <section class="panel">
            <h2>CHUC NANG HE THONG</h2>

            <p>01. Ghi nhật ký truy cập máy chủ.</p>
            <p>02. Đếm số lượng yêu cầu HTTP.</p>
            <p>03. Kiểm soát quyền truy cập quản trị.</p>
            <p>04. Theo dõi lịch sử hoạt động.</p>
        </section>
    `));
});

// Trang tin tuc
app.get('/news', (req, res) => {
    res.status(200).send(layout('Tin tức', `
        <section class="panel">
            <h2>BANG TIN HE THONG</h2>

            <p class="highlight">[ THONG BAO MOI ]</p>

            <p>
                Hệ thống giám sát truy cập đã sẵn sàng hoạt động.
            </p>

            <p>
                Các yêu cầu truy cập đều được ghi nhận
                trong Server Logs.
            </p>
        </section>

        <section class="panel">
            <h2>CAP NHAT HE THONG</h2>

            <p>
                Quản trị viên có thể theo dõi số lượng yêu cầu
                tại trang thống kê.
            </p>

            <p class="highlight">SYSTEM: RUNNING</p>
        </section>
    `));
});

// Trang quan tri
app.get('/admin', (req, res) => {
    res.status(200).send(layout('Quản trị', `
        <section class="panel">
            <h2>KHU VUC QUAN TRI</h2>

            <p>
                Vui lòng nhập mã truy cập để xác thực
                quyền quản trị.
            </p>

            <form method="POST" action="/admin">
                <label for="code">MA TRUY CAP:</label>

                <input
                    type="password"
                    id="code"
                    name="code"
                    placeholder="Nhap ma truy cap..."
                    required
                >

                <button class="button" type="submit">
                    DANG NHAP
                </button>
            </form>

            <p class="highlight">
                DEMO ACCESS CODE: 123456
            </p>
        </section>
    `));
});

// Xu ly dang nhap quan tri
app.post('/admin', (req, res) => {
    const code = req.body.code;

    if (code !== ADMIN_CODE) {
        return res.status(403).send(layout('403 Forbidden', `
            <section class="panel">
                <h2>403 - ACCESS DENIED</h2>

                <p class="error">
                    Mã truy cập không chính xác.
                    Bạn không có quyền vào trang quản trị.
                </p>

                <p>
                    Yêu cầu truy cập đã bị từ chối.
                </p>

                <a class="button" href="/admin">
                    THU LAI
                </a>
            </section>
        `));
    }

    res.status(200).send(layout('Quản trị', `
        <section class="panel">
            <h2 class="highlight">
                ACCESS GRANTED
            </h2>

            <p>
                Đăng nhập thành công!
                Chào mừng bạn đến khu vực quản trị.
            </p>

            <p class="status">ADMIN: AUTHORIZED</p>

            <a class="button" href="/stats">
                XEM THONG KE
            </a>
        </section>
    `));
});

// Trang thong ke
app.get('/stats', (req, res) => {
    const rows = accessLogs.map(log => `
        <tr>
            <td>${log.time}</td>
            <td>${log.method}</td>
            <td>${log.path
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')}</td>
        </tr>
    `).join('');

    res.status(200).send(layout('Thống kê', `
        <section class="panel">
            <h2>THONG KE TRUY CAP</h2>

            <div class="stats">
                <div class="stat-card">
                    <p>TONG SO YEU CAU</p>
                    <div class="stat-number">${totalRequests}</div>
                </div>

                <div class="stat-card">
                    <p>NHAT KY HIEN THI</p>
                    <div class="stat-number">${accessLogs.length}</div>
                </div>
            </div>
        </section>

        <section class="panel">
            <h2>LICH SU TRUY CAP</h2>

            <p>
                Danh sách tối đa 50 yêu cầu gần nhất.
            </p>

            <div style="overflow-x:auto">
                <table>
                    <thead>
                        <tr>
                            <th>THOI GIAN</th>
                            <th>METHOD</th>
                            <th>DUONG DAN</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${rows || `
                            <tr>
                                <td colspan="3">
                                    Chưa có dữ liệu truy cập.
                                </td>
                            </tr>
                        `}
                    </tbody>
                </table>
            </div>
        </section>
    `));
});

// Xu ly trang khong ton tai
app.use((req, res) => {
    res.status(404).send(layout('404 Not Found', `
        <section class="panel">
            <h2>404 - PAGE NOT FOUND</h2>

            <p class="error">
                Trang bạn đang tìm kiếm không tồn tại.
            </p>

            <a class="button" href="/">
                QUAY VE TRANG CHU
            </a>
        </section>
    `));
});

// Khoi dong server
app.listen(PORT, () => {
    console.log('====================================');
    console.log(' ACCESS MONITOR - SERVER STARTED');
    console.log('====================================');
    console.log(`Local: http://localhost:${PORT}`);
    console.log('Admin code: 123456');
    console.log('Server is running...');
});
