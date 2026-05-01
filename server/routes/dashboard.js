const express = require('express');
const Project = require('../models/Project');
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/stats', protect, async (req, res) => {
  try {
    let projects, tasks;

    if (req.user.role === 'admin') {
      // Admin sees all
      projects = await Project.find({});
      tasks = await Task.find({});
    } else {
      // Members see their projects and assigned tasks
      projects = await Project.find({
        $or: [
          { owner: req.user._id },
          { members: req.user._id }
        ]
      });
      
      const projectIds = projects.map(p => p._id);
      
      tasks = await Task.find({
        $or: [
          { project: { $in: projectIds } },
          { assignee: req.user._id }
        ]
      });
    }

    const totalProjects = projects.length;
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'done').length;
    const pendingTasks = tasks.filter(t => t.status !== 'done').length;
    
    // Overdue tasks (past due date and not done)
    const now = new Date();
    const overdueTasks = tasks.filter(t => 
      t.dueDate && new Date(t.dueDate) < now && t.status !== 'done'
    ).length;

    res.json({
      totalProjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      overdueTasks
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/dashboard/my-tasks
// @desc    Get tasks assigned to current user
// @access  Private
router.get('/my-tasks', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ assignee: req.user._id })
      .populate('project', 'name')
      .populate('createdBy', 'name email')
      .populate('assignee', 'name email')
      .sort({ dueDate: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
