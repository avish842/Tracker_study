const Company = require('../models/Company');

exports.getCompanies = async (req, res) => {
  try {
    const { status, location, minCTC, search } = req.query;
    let filter = { userId: req.user.id };
    if (status) filter.status = status;
    if (location) filter.location = new RegExp(location, 'i');
    if (search) filter.$or = [
      { company: new RegExp(search, 'i') },
      { role: new RegExp(search, 'i') },
    ];
    const companies = await Company.find(filter).sort({ updatedAt: -1 });
    res.json(companies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createCompany = async (req, res) => {
  try {
    const company = await Company.create({ ...req.body, userId: req.user.id });
    res.status(201).json(company);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateCompany = async (req, res) => {
  try {
    const company = await Company.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, req.body, { new: true });
    if (!company) return res.status(404).json({ error: 'Company not found' });
    res.json(company);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteCompany = async (req, res) => {
  try {
    await Company.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
