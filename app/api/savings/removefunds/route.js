import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Adjust based on your auth setup
import dbConnect from "@/lib/mongodb";
import SavingsCard from "@/models/SavingsCard";
import User from "@/models/User";

export async function PATCH(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const id = request.nextUrl.searchParams.get("id");
        if (!id) {
            return NextResponse.json({ message: "Goal not found" }, { status: 400 });
        }

        const body = await request.json();
        const { amountToRemove } = body;
        const amount = Number(amountToRemove);

        if (!Number.isFinite(amount) || amount <= 0) {
            return NextResponse.json({ message: "Valid amount is required" }, { status: 400 });
        }

        const dbUser = await User.findOne({ email: session.user.email });

        const savingsCard = await SavingsCard.findOne({ _id: id, user: dbUser._id })
        if (!savingsCard) {
            return NextResponse.json({ message: "Savings goal not found" }, { status: 404 });
        }

        if (amount > savingsCard.savedAmount) {
            return NextResponse.json({ message: "Amount can't be more than the saved value" }, { status: 400 });
            
        }

        // $inc tells MongoDB to mathematically add to the existing number
        const updatedSaving = await SavingsCard.findOneAndUpdate(
            { _id: id, user: dbUser._id },
            { $inc: { savedAmount: -amount } },
            { new: true }
        );

        if (!updatedSaving) {
            return NextResponse.json({ message: "Savings goal not found" }, { status: 404 });
        }

        return NextResponse.json({
            message: "Funds removed successfully",
            savingsCard: updatedSaving
        }, { status: 200 });

    } catch (error) {
        console.error("Remove Funds Error:", error);
        return NextResponse.json({ message: "Server error while removing funds" }, { status: 500 });
    }
}