import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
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
  dueIn: {
    type: Number
  },
  status: {
    type: String,
    enum: ['active', 'paused', 'cancelled'], // Restricts to these exactly
    default: 'active', // Automatically sets to active when created
  }
}, {
  timestamps: true,
});

const Subscription = mongoose.models.Subscription || mongoose.model('Subscription', subscriptionSchema);

export default Subscription;