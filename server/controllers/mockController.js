const Mock = require('../models/Mock');

exports.getMocks = async (req, res) => {
  try {
    const mocks = await Mock.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(mocks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createMock = async (req, res) => {
  try {
    const mock = await Mock.create({ ...req.body, userId: req.user.id });
    res.status(201).json(mock);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateMock = async (req, res) => {
  try {
    const mock = await Mock.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });
    if (!mock) return res.status(404).json({ error: 'Mock not found' });
    res.json(mock);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteMock = async (req, res) => {
  try {
    await Mock.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
