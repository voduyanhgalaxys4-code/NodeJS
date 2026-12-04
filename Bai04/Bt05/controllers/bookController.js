
const Book = require('../models/Book');

const bookController = {
    // Hiển thị danh sách và tìm kiếm sách
    index(req, res) {
        const keyword = req.query.keyword || '';
        const books = Book.getAll(keyword);

        res.render('books/index', {
            title: 'Quản lý thư viện',
            books,
            keyword
        });
    },

    // Hiển thị chi tiết sách
    show(req, res) {
        const book = Book.getById(req.params.id);

        if (!book) {
            return res.status(404).render('errors/404', {
                title: 'Không tìm thấy sách'
            });
        }

        res.render('books/show', {
            title: 'Chi tiết sách',
            book
        });
    },

    // Hiển thị form thêm sách
    createForm(req, res) {
        res.render('books/form', {
            title: 'Thêm sách mới',
            book: null,
            action: '/books',
            errors: []
        });
    },

    // Xử lý thêm sách
    create(req, res) {
        const errors = validateBook(req.body);

        if (errors.length) {
            return res.status(400).render('books/form', {
                title: 'Thêm sách mới',
                book: req.body,
                action: '/books',
                errors
            });
        }

        try {
            const book = Book.create(req.body);
            res.redirect(`/books/${encodeURIComponent(book.id)}`);
        } catch (error) {
            res.status(400).render('books/form', {
                title: 'Thêm sách mới',
                book: req.body,
                action: '/books',
                errors: [error.message]
            });
        }
    },

    // Hiển thị form sửa sách
    editForm(req, res) {
        const book = Book.getById(req.params.id);

        if (!book) {
            return res.status(404).render('errors/404', {
                title: 'Không tìm thấy sách'
            });
        }

        res.render('books/form', {
            title: 'Cập nhật sách',
            book,
            action: `/books/${encodeURIComponent(book.id)}?_method=PUT`,
            errors: []
        });
    },

    // Xử lý cập nhật sách
    update(req, res) {
        const errors = validateBook(req.body);

        if (errors.length) {
            return res.status(400).render('books/form', {
                title: 'Cập nhật sách',
                book: { ...req.body, originalId: req.params.id },
                action: `/books/${encodeURIComponent(req.params.id)}?_method=PUT`,
                errors
            });
        }

        try {
            const book = Book.update(req.params.id, req.body);

            if (!book) {
                return res.status(404).render('errors/404', {
                    title: 'Không tìm thấy sách'
                });
            }

            res.redirect(`/books/${encodeURIComponent(book.id)}`);
        } catch (error) {
            res.status(400).render('books/form', {
                title: 'Cập nhật sách',
                book: { ...req.body, originalId: req.params.id },
                action: `/books/${encodeURIComponent(req.params.id)}?_method=PUT`,
                errors: [error.message]
            });
        }
    },

    // Xóa sách
    delete(req, res) {
        const deleted = Book.delete(req.params.id);

        if (!deleted) {
            return res.status(404).render('errors/404', {
                title: 'Không tìm thấy sách'
            });
        }

        res.redirect('/books');
    }
};

// Kiểm tra dữ liệu đầu vào
function validateBook(data) {
    const errors = [];
    const currentYear = new Date().getFullYear();

    if (!data.id || !data.id.trim()) {
        errors.push('Mã sách không được để trống.');
    }

    if (!data.title || !data.title.trim()) {
        errors.push('Tên sách không được để trống.');
    }

    if (!data.author || !data.author.trim()) {
        errors.push('Tác giả không được để trống.');
    }

    if (!data.category || !data.category.trim()) {
        errors.push('Thể loại không được để trống.');
    }

    const year = Number(data.year);
    if (!Number.isInteger(year) || year < 1000 || year > currentYear) {
        errors.push('Năm xuất bản không hợp lệ.');
    }

    const quantity = Number(data.quantity);
    if (!Number.isInteger(quantity) || quantity < 0) {
        errors.push('Số lượng phải là số nguyên không âm.');
    }

    return errors;
}

module.exports = bookController;
