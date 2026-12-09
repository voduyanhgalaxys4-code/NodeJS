const Task = require('../models/task');
const { ObjectId } = require('mongodb');

// Lấy danh sách công việc
exports.getAllTasks = async (req, res) => {
    try {
        const tasks = await Task.getAll();
        let result = tasks;

        if (req.query.status) {
            result = result.filter(task => task.status === req.query.status);
        }

        if (req.query.priority) {
            result = result.filter(task => task.priority === req.query.priority);
        }

        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Lấy công việc theo ID
exports.getTaskById = async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const task = await Task.getById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Thêm công việc
exports.createTask = async (req, res) => {
    try {
        const { title, description, deadline, priority, status } = req.body;

        if (!title || !description || !deadline || !priority || !status) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (!['low', 'medium', 'high'].includes(priority)) {
            return res.status(400).json({ message: 'Invalid priority' });
        }

        if (!['pending', 'in_progress', 'completed'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const task = {
            title,
            description,
            deadline,
            priority,
            status
        };

        const result = await Task.create(task);

        res.status(201).json({
            message: 'Task created successfully',
            taskId: result.insertedId
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cập nhật công việc
exports.updateTask = async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const { title, description, deadline, priority, status } = req.body;

        if (!title || !description || !deadline || !priority || !status) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }

        if (!['low', 'medium', 'high'].includes(priority)) {
            return res.status(400).json({ message: 'Invalid priority' });
        }

        if (!['pending', 'in_progress', 'completed'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        const result = await Task.update(req.params.id, {
            title,
            description,
            deadline,
            priority,
            status
        });

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json({ message: 'Task updated successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Xóa công việc
exports.deleteTask = async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: 'Invalid task ID' });
        }

        const result = await Task.delete(req.params.id);

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};