import mongoose from "mongoose";

const { Schema } = mongoose;

const incomeSchema = new Schema({
  // 1. The Relational Link: Ties this transaction to a specific user
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  // 2. The Core Data
  type: {
    type: String,
    required: [true, 'Transaction type is required'],
    enum: ['income'], // Strictly limits the options
    default: 'income'
  },
  name: {
    type: String,
    required: [true, 'Income name is required'],
    trim: true,
    maxlength: [30, 'Name cannot exceed 30 characters'],
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0.01, 'Amount must be greater than zero'],
  },
  date: {
    type: Date,
    default: Date.now,
    required: true,
  }
}, {
  timestamps: true,
});

// Prevent hot-reload crashes in Next.js
const Income = mongoose.models.Income || mongoose.model('Income', incomeSchema);

export default Income;