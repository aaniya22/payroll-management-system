const express = require('express');
const router = express.Router();
const Payroll = require('../models/Payroll');
const { auth, adminOnly } = require('../middleware/auth');

// Get all payrolls
router.get('/', auth, async (req, res) => {
  try {
    const payrolls = await Payroll.find().populate('employee');
    res.json(payrolls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get payroll by employee
router.get('/employee/:id', auth, async (req, res) => {
  try {
    const payrolls = await Payroll.find({ employee: req.params.id }).populate('employee');
    res.json(payrolls);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate payroll (admin only)
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const { employee, month, year, basicSalary, allowances, deductions } = req.body;
    const netSalary = basicSalary + allowances - deductions;
    const payroll = new Payroll({
      employee, month, year, basicSalary, allowances, deductions, netSalary
    });
    await payroll.save();
    res.status(201).json(payroll);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update payroll status (admin only)
router.put('/:id', auth, adminOnly, async (req, res) => {
  try {
    const payroll = await Payroll.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(payroll);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete payroll (admin only)
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    await Payroll.findByIdAndDelete(req.params.id);
    res.json({ message: 'Payroll deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;