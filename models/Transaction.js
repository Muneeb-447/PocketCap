import mongoose from "mongoose";

const { Schema } = mongoose;

const transactionSchema = new Schema({
  // 1. The Relational Link: Ties this transaction to a specific user
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  wallet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wallet',
    required: [true, 'Every transaction must be linked to a wallet/card'],
  },
  // 2. The Core Data
  type: {
    type: String,
    required: [true, 'Transaction type is required'],
    enum: ['scheduled', 'expense' , 'saving'], // Strictly limits the options
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0.01, 'Amount must be greater than zero'],
  },
  // 3. Metadata for sorting and UI
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
  },
  label:{
    type: String,
    required: [true, 'label is required'],
    trim: true,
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