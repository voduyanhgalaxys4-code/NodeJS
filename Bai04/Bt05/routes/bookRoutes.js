
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm
router.get('/', bookController.index);

// Form thêm sách
router.get('/new', bookController.createForm);

// Thêm sách
router.post('/', bookController.create);

// Chi tiết sách
router.get('/:id', bookController.show);

// Form sửa sách
router.get('/:id/edit', bookController.editForm);

// Cập nhật sách
router.put('/:id', bookController.update);

// Xóa sách
router.delete('/:id', bookController.delete);

module.exports = router;
