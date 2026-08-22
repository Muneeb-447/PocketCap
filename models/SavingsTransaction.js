import mongoose from "mongoose";

const { Schema } = mongoose;

const savingsTransactionSchema = new Schema({
  // 1. Ties this transaction to a specific user
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  // 3. The Core Data
  type: {
    type: String,
    required: [true, 'Transaction type is required'],
    enum: ['deduction' , 'addition'], 
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0.01, 'Amount must be greater than zero'],
  },
  name: {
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

const SavingsTransaction = mongoose.models.SavingsTransaction || mongoose.model('SavingsTransaction', savingsTransactionSchema);

export default SavingsTransaction;