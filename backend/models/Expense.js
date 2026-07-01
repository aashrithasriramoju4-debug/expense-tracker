const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  description: { type: String, required: true },
  amount:      { type: Number, required: true },
  category: {
    type: String,
    enum: ['food', 'transport', 'shopping', 'entertainment', 'health', 'other'],
    default: 'other'
  },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Expense', ExpenseSchema);