
const books = [
    { id: 'S001', title: 'Dế Mèn Phiêu Lưu Ký', author: 'Tô Hoài', category: 'Văn học', year: 1941, quantity: 12 },
    { id: 'S002', title: 'Lão Hạc', author: 'Nam Cao', category: 'Văn học', year: 1943, quantity: 8 },
    { id: 'S003', title: 'Tắt Đèn', author: 'Ngô Tất Tố', category: 'Văn học', year: 1939, quantity: 10 },
    { id: 'S004', title: 'Tuổi Thơ Dữ Dội', author: 'Phùng Quán', category: 'Văn học', year: 1988, quantity: 7 },
    { id: 'S005', title: 'Nhà Giả Kim', author: 'Paulo Coelho', category: 'Tiểu thuyết', year: 1988, quantity: 15 },
    { id: 'S006', title: 'Đắc Nhân Tâm', author: 'Dale Carnegie', category: 'Kỹ năng', year: 1936, quantity: 9 },
    { id: 'S007', title: 'Clean Code', author: 'Robert C. Martin', category: 'Công nghệ', year: 2008, quantity: 6 },
    { id: 'S008', title: 'The Pragmatic Programmer', author: 'David Thomas', category: 'Công nghệ', year: 1999, quantity: 5 },
    { id: 'S009', title: 'Harry Potter', author: 'J. K. Rowling', category: 'Giả tưởng', year: 1997, quantity: 11 },
    { id: 'S010', title: 'Cho Tôi Xin Một Vé Đi Tuổi Thơ', author: 'Nguyễn Nhật Ánh', category: 'Văn học', year: 2008, quantity: 13 }
];

class Book {
    static getAll(keyword = '') {
        const search = keyword.trim().toLowerCase();

        return books.filter(book =>
            book.id.toLowerCase().includes(search) ||
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.category.toLowerCase().includes(search)
        );
    }

    static getById(id) {
        return books.find(book => book.id === id);
    }

    static create(data) {
        if (this.getById(data.id)) {
            throw new Error('Mã sách đã tồn tại.');
        }

        const book = {
            id: data.id,
            title: data.title,
            author: data.author,
            category: data.category,
            year: Number(data.year),
            quantity: Number(data.quantity)
        };

        books.push(book);
        return book;
    }

    static update(id, data) {
        const book = this.getById(id);

        if (!book) return null;

        const duplicate = books.find(item => item.id === data.id && item.id !== id);
        if (duplicate) {
            throw new Error('Mã sách đã được sử dụng.');
        }

        Object.assign(book, {
            id: data.id,
            title: data.title,
            author: data.author,
            category: data.category,
            year: Number(data.year),
            quantity: Number(data.quantity)
        });

        return book;
    }

    static delete(id) {
        const index = books.findIndex(book => book.id === id);

        if (index === -1) return false;

        books.splice(index, 1);
        return true;
    }
}

module.exports = Book;