import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import SavingsCard from "@/models/SavingsCard";
import User from "@/models/User"; // Needed to get the ObjectId



export async function POST(request) {

    try {

        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }
        await dbConnect();

        // Parse the incoming form data
        const body = await request.json();
        const { name, targetAmount, targetDate, categoryIcon } = body;

        // Basic backend validation
        if (!name || !targetAmount || !targetDate) {
            return NextResponse.json({ message: "Please fill in all required fields" }, { status: 400 });
        }

        if (Number(targetAmount) <= 0) {
            return NextResponse.json({ message: "Target amount must be greater than 0" }, { status: 400 });
        }

        // Find the user to link the card to them
        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Create and save the new saving card
        const newSavingsCard = await SavingsCard.create({
            user: dbUser._id,
            name: name.trim(),
            targetAmount: Number(targetAmount),
            targetDate: new Date(targetDate), // Ensures it's a proper JS Date object
            categoryIcon: categoryIcon || "PiggyBank", // Fallback just in case
            savedAmount: 0 // Always starts at 0
        });

        return NextResponse.json({
            message: "Savings goal created successfully",
            savingsCard: newSavingsCard
        }, { status: 201 });

    } catch (error) {
        console.error("POST Savings Error:", error);
        return NextResponse.json({ message: "Server error while creating savings goal" }, { status: 500 });
    }
}
export async function GET(request) {

    try {

        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }
        await dbConnect();

        const dbUser = await User.findOne({ email: session.user.email });

        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const savingsCards = await SavingsCard.find({ user : dbUser._id}).sort({ createdAt: -1 })


        return NextResponse.json({
            savingsCards
        }, { status: 200 });

    } catch (error) {
        console.error("GET Savings Error:", error);
        return NextResponse.json({ message: "Server error while fetching savings" }, { status: 500 });
    }
}
