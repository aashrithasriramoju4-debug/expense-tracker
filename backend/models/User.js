const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  email:         { type: String, required: true, unique: true },
  password:      { type: String, required: true },
  monthlyBudget: { type: Number, default: 20000 }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);