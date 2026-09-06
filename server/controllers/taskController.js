const Task = require('../models/Task');

// Default tasks for new users
const DEFAULT_TASKS = ['Mathematics', 'Core Subject', 'PYQ Practice', 'Revision', 'Aptitude'];

exports.getTasks = async (req, res) => {
  try {
    let tasks = await Task.find({ userId: req.user.id }).sort('order');
    
    // Seed default tasks if empty
    if (tasks.length === 0) {
      const newTasks = DEFAULT_TASKS.map((label, i) => ({
        userId: req.user.id,
        label,
        order: i,
      }));
      await Task.insertMany(newTasks);
      tasks = await Task.find({ userId: req.user.id }).sort('order');
    }
    
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { label } = req.body;
    if (!label) return res.status(400).json({ error: 'Label is required' });
    
    // Find highest order
    const lastTask = await Task.findOne({ userId: req.user.id }).sort('-order');
    const order = lastTask ? lastTask.order + 1 : 0;

    const task = await Task.create({ userId: req.user.id, label, order });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
