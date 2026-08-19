import mongoose from "mongoose";

const savingSchema = new mongoose.Schema(
    {
        // Security Check: Ties the savings goal directly to the logged-in user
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
        // Tracks the current progress towards the goal
        savedAmount: {
            type: Number,
            default: 0,
            min: [0, "Saved amount cannot be negative"],
        },
        targetDate: {
            type: Date,
            required: true,
        },
        // Stores the string name of the Lucide icon (e.g., "Car", "Plane", "Home")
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

// This prevents Mongoose from crashing in Next.js hot-reloads
export default mongoose.models.Saving || mongoose.model("Saving", savingSchema);