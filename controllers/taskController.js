const Task = require('../models/Task');

const getTasks = async (req, res) => {
    try {
        const filter = {};
        
        if (req.query.status) {
            filter.status = req.query.status;
        }
        
        if (req.user) {
            filter.user = req.user._id;
        } else {
            filter.user = { $exists: false };
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const getTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        
        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        if (req.user) {
            if (task.user && task.user.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to view this task'
                });
            }
        } else {
            if (task.user) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to view this task'
                });
            }
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a title'
            });
        }

        const taskData = {
            title,
            description: description || '',
            status: status || 'pending'
        };

        if (req.user) {
            taskData.user = req.user._id;
        }

        const task = await Task.create(taskData);

        res.status(201).json({
            success: true,
            data: task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        if (req.user) {
            if (task.user && task.user.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to update this task'
                });
            }
        } else {
            if (task.user) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to update this task'
                });
            }
        }

        task = await Task.findByIdAndUpdate(
            req.params.id,
            { title, description, status },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        if (req.user) {
            if (task.user && task.user.toString() !== req.user._id.toString()) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to delete this task'
                });
            }
        } else {
            if (task.user) {
                return res.status(403).json({
                    success: false,
                    message: 'Not authorized to delete this task'
                });
            }
        }

        await Task.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            data: {},
            message: 'Task deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error',
            error: error.message
        });
    }
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};
