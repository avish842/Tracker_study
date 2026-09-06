const PYQ = require('../models/PYQ');

exports.getPYQs = async (req, res) => {
  try {
    const { subject, year } = req.query;
    let filter = { userId: req.user.id };
    if (subject) filter.subject = subject;
    if (year) filter.year = Number(year);
    const pyqs = await PYQ.find(filter).sort({ year: -1 });
    res.json(pyqs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createPYQ = async (req, res) => {
  try {
    const pyq = await PYQ.create({ ...req.body, userId: req.user.id });
    res.status(201).json(pyq);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updatePYQ = async (req, res) => {
  try {
    const pyq = await PYQ.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });
    if (!pyq) return res.status(404).json({ error: 'PYQ not found' });
    res.json(pyq);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deletePYQ = async (req, res) => {
  try {
    await PYQ.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
