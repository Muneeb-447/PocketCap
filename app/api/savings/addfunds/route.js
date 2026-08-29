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
        const { amountToAdd } = body;


        if (!amountToAdd || Number(amountToAdd) <= 0) {
            return NextResponse.json({ message: "Valid amount is required" }, { status: 400 });
        }

        const dbUser = await User.findOne({ email: session.user.email });

        const savingsCard = await SavingsCard.findOne({ _id: id, user: dbUser._id })
        if (!savingsCard) {
            return NextResponse.json({ message: "Savings goal not found" }, { status: 404 });
        }

        if ( amountToAdd > savingsCard.targetAmount ) {
            return NextResponse.json({ message: "Amount can't be more than the target value" }, { status: 404 });
            
        }

        // $inc tells MongoDB to mathematically add to the existing number
        const updatedSaving = await SavingsCard.findOneAndUpdate(
            { _id: id, user: dbUser._id },
            { $inc: { savedAmount: Number(amountToAdd) } },
            { new: true }
        );

        if (!updatedSaving) {
            return NextResponse.json({ message: "Savings goal not found" }, { status: 404 });
        }

        return NextResponse.json({
            message: "Funds added successfully",
            savingsCard: updatedSaving
        }, { status: 200 }); 

    } catch (error) {
        console.error("Add Funds Error:", error);
        return NextResponse.json({ message: "Server error while adding funds" }, { status: 500 });
    }
}