import mongoose from "mongoose";

const { Schema } = mongoose;

const walletSchema = new Schema({
  // 1. The Owner
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  // 2. The Card Details
  cardName: {
    type: String,
    required: [true, 'Wallet name is required'],
    trim: true,
    maxlength: [30, 'Name cannot exceed 30 characters'],
  },
  purpose: {
    type: String,
    enum: ['savings', 'debt', 'daily-spending', 'goal'],
    default: 'daily-spending'
  },
  // 3. UI Customization (For your frontend cards!)
  color: {
    type: String,
    default: '#10B981', // Default emerald green
  },
  // 4. Financial Tracking
  balance: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true,
});

const Wallet = mongoose.models.Wallet || mongoose.model('Wallet', walletSchema);

export default Wallet;