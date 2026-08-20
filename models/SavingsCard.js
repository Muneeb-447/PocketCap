import mongoose from "mongoose";

const savingsCardSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
            maxLength: [50, "Name cannot exceed 50 characters"],
        },
        targetAmount: {
            type: Number,
            required: true,
            min: [0, "Target amount cannot be negative"],
        },
        savedAmount: {
            type: Number,
            default: 0,
            min: [0, "Saved amount cannot be negative"],
        },
        targetDate: {
            type: Date,
            required: true,
        },
        categoryIcon: {
            type: String,
            required: true,
            default: "PiggyBank", 
            trim: true,
        },
    },
    { 
        timestamps: true 
    }
);

const SavingsCard = mongoose.models.SavingCard || mongoose.model("SavingsCard", savingsCardSchema);

export default SavingsCard