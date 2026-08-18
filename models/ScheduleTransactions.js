import mongoose from "mongoose";

const scheduleTransactionsSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  wallet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Wallet',
    required: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  frequency: {
    type: String,
    enum: ['weekly', 'monthly', 'yearly'], 
    required: true,
  },
  nextDueDate: {
    type: Date,
    required: true,
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'cancelled'], // Restricts to these exactly
    default: 'active', // Automatically sets to active when created
  }
}, {
  timestamps: true,
});

const ScheduleTransactions = mongoose.models.ScheduleTransactions || mongoose.model('ScheduleTransactions', scheduleTransactionsSchema);

export default ScheduleTransactions;