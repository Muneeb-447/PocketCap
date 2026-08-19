import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Subscription from "@/models/Subscription";
import Wallet from "@/models/Wallet";

export async function POST(request) {
    try {
    
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { name, amount, walletId, frequency, nextDueDate } = body;

        if (!name || !amount || !walletId || !frequency || !nextDueDate) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        await dbConnect();
        const dbUser = await User.findOne({ email: session.user.email });

        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const wallet = await Wallet.findOne({ _id: walletId, user: dbUser._id });
        if (!wallet) {
            return NextResponse.json({ message: "Wallet not found" }, { status: 404 });
        }
        
        const newSubscription = await Subscription.create({
            user: dbUser._id,
            wallet: walletId,
            name: name,
            amount: Number(amount),
            frequency: frequency,
            nextDueDate: new Date(nextDueDate),
            status: 'active' // Ensure it starts as active
        });

        // 4. Send success response back to the frontend
        return NextResponse.json({ 
            message: "Subscription created successfully", 
            subscription: newSubscription 
        }, { status: 201 });

    } catch (error) {
        console.error("Create Subscription Error:", error);
        return NextResponse.json({ message: "Server error while creating subscription" }, { status: 500 });
    }
}



export async function GET(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const dbUser = await User.findOne({ email: session.user.email });

        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }


        const subscriptions = await Subscription.find({ user: dbUser._id })
            .sort({ nextDueDate: 1 }) 
            .lean();

        // 4. Send the data back to the frontend
        return NextResponse.json({ subscriptions }, { status: 200 });

    } catch (error) {
        console.error("Fetch Subscriptions Error:", error);
        return NextResponse.json({ message: "Server error while fetching subscriptions" }, { status: 500 });
    }
}