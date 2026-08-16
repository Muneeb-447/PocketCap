import mongoose from "mongoose";

const { Schema } = mongoose;

const transactionSchema = new Schema({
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
const Transaction = mongoose.models.Transaction || mongoose.model('Transaction', transactionSchema);

export default Transaction;