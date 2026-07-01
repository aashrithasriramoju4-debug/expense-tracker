const router  = require('express').Router();
const Expense = require('../models/Expense');
const auth    = require('../middleware/auth');

// GET /api/expenses
router.get('/', auth, async (req, res) => {
  try {
    const { month, year } = req.query;
    let filter = { user: req.user.id };

    if (month && year) {
      const start = new Date(year, month - 1, 1);
      const end   = new Date(year, month, 0, 23, 59, 59);
      filter.date = { $gte: start, $lte: end };
    }

    const expenses = await Expense.find(filter).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// POST /api/expenses
router.post('/', auth, async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;
    const expense = new Expense({
      user: req.user.id,
      description,
      amount,
      category,
      date: date || Date.now()
    });
    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// PUT /api/expenses/:id
router.put('/:id', auth, async (req, res) => {
  try {
    const expense = await Expense.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    res.json(expense);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// DELETE /api/expenses/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await Expense.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

// GET /api/expenses/summary
router.get('/summary', auth, async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      { $match: { user: req.user.id } },
      { $group: {
          _id: { month: { $month: '$date' }, category: '$category' },
          total: { $sum: '$amount' }
      }}
    ]);
    res.json(summary);
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
});

module.exports = router;