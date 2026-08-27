import mongoose from "mongoose";

const { Schema } = mongoose;

const userSchema = new Schema({
  firstName: {
    type: String,
    trim: true
  },
  lastName: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  // 1. ADDED: Required for your Auth.js Credentials login
  password: {
    type: String,
    minlength: [8, 'Password must be at least 8 characters long'],
    // --- ADD THIS MATCH RULE ---
    match: [
      /^(?=.*[a-zA-Z])(?=.*\d)/,
      'Password must contain at least one letter and one number'
    ],
    select: false
  },
  dateOfBirth: {
    type: Date, // 2. FIXED: Removed the (
  },
  // 3. UPDATED: Changed to String and renamed for accuracy
  mobileNumber: {
    type: String,
    trim: true
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  verifyCode: {
    type: String,
  },
  verifyCodeExpiry: {
    type: Date,
  },
  currency: {
    type: String,
    enum: ["USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "CNY", "PKR", "INR", "BDT", "SGD", "HKD", "MYR", "IDR", "PHP", "THB", "KRW", "NZD", "AED", "SAR", "QAR", "KWD", "OMR", "BHD", "TRY", "BRL", "MXN", "ZAR", "EGP", "NGN"],
    default: "PKR",
  },
  image: {
      type: String,
      default: "", // Stores avatar URL from Google/GitHub/Uploads
    },
  theme: {
    type: String,
    enum: ["light", "dark", "system"],
    default: "system",
  },
  timezone: {
    type: String,
    default: "Asia/Karachi", // Valid IANA timezone string
  },
  totalSavings: {
    type: Number,
    default: 0,
    min: [0.00, "Savings pool cannot be negative"]
  },
  resetPasswordCode: {
    type: String,
    default: null,
  },
  resetPasswordExpiry: {
    type: Date,
    default: null,
  },
}, {
  timestamps: true,
  // 4. ADDED: Tells Mongoose to include virtual fields when converting to JSON
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// 5. THE VIRTUAL: Dynamically calculate age from dateOfBirth
userSchema.virtual('age').get(function () {
  if (!this.dateOfBirth) return null;

  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);

  let calculatedAge = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  // If the birthday hasn't happened yet this year, subtract 1
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
    calculatedAge--;
  }

  return calculatedAge;
});

// 6. FIXED: Next.js hot-reload crash prevention
const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;