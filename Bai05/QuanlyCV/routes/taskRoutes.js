const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');

// Lấy tất cả công việc và lọc công việc
router.get('/', taskController.getAllTasks);

// Lấy công việc theo ID
router.get('/:id', taskController.getTaskById);

// Thêm công việc
router.post('/', taskController.createTask);

// Cập nhật công việc
router.put('/:id', taskController.updateTask);

// Xóa công việc
router.delete('/:id', taskController.deleteTask);

module.exports = router;