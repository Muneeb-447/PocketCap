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

        if (!name?.trim() || amount === undefined || amount === null || amount === "" || !walletId || !frequency || !nextDueDate) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
        }

        const parsedAmount = Number(amount);
        const dueDate = new Date(nextDueDate);
        if (!Number.isFinite(parsedAmount) || Number.isNaN(dueDate.getTime())) {
            return NextResponse.json({ message: "Invalid amount or due date" }, { status: 400 });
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

        const currentDate = new Date();
        // 1. Get the difference in milliseconds
        const diffInMilliseconds = dueDate - currentDate;
        // 2. Convert to days (1000 ms * 60 sec * 60 min * 24 hrs)
        const dueInDays = Math.ceil(diffInMilliseconds / (1000 * 60 * 60 * 24));

        const newSubscription = await Subscription.create({
            user: dbUser._id,
            wallet: walletId,
            name: name,
            amount: parsedAmount,
            frequency: frequency,
            nextDueDate: dueDate,
            status: 'active', // Ensure it starts as active
            dueIn: dueInDays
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

        const currentDate = new Date();


        for (const sub of subscriptions) {
            const dueDate = sub.nextDueDate ? new Date(sub.nextDueDate) : null;
            const isValidDate = dueDate && !isNaN(dueDate.getTime());
            const dueInDays = isValidDate
                ? Math.ceil((dueDate - currentDate) / (1000 * 60 * 60 * 24))
                : 0;
            const wallet = await Wallet.findOne({ _id: sub.wallet, isArchive: false })
            if (!wallet) {
                sub.status = "cancelled";
                sub.dueIn = dueInDays;
                await Subscription.updateOne(
                    { _id: sub._id, user: dbUser._id },
                    { $set: { status: "cancelled", dueIn: dueInDays } }
                );
            }
        }

        // 4. Send the data back to the frontend
        return NextResponse.json({ subscriptions }, { status: 200 });

    } catch (error) {
        console.error("Fetch Subscriptions Error:", error);
        return NextResponse.json({ message: "Server error while fetching subscriptions" }, { status: 500 });
    }
}


export async function DELETE(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const searchParams = request.nextUrl.searchParams;
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ message: "Subscription ID is required" }, { status: 400 });
        }

        await dbConnect();
        const dbUser = await User.findOne({ email: session.user.email });

        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // 3. Delete the subscription matching both the ID and the User
        const deletedSubscription = await Subscription.findOneAndDelete({
            _id: id,
            user: dbUser._id
        });

        if (!deletedSubscription) {
            return NextResponse.json({ message: "Subscription not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Subscription deleted successfully" }, { status: 200 });

    } catch (error) {
        console.error("Delete Subscription Error:", error);
        return NextResponse.json({ message: "Server error while deleting" }, { status: 500 });
    }
}



export async function PUT(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const searchParams = request.nextUrl.searchParams;
        const id = searchParams.get("id");
        const body = await request.json();

        if (!id) {
            return NextResponse.json({ message: "Subscription ID is required" }, { status: 400 });
        }
        const { name, amount, walletId, frequency, nextDueDate } = body

        await dbConnect();
        const dbUser = await User.findOne({ email: session.user.email });

        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const wallet = await Wallet.findOne({ _id: walletId, user: dbUser._id });
        if (!wallet) {
            return NextResponse.json({ message: "Wallet not found" }, { status: 404 });
        }
        // 3. Update the subscription matching both the ID and the User
        const updatedSubscription = await Subscription.findOneAndUpdate({
            _id: id,
            user: dbUser._id
        }, {
            wallet: walletId,
            name: name,
            amount: Number(amount),
            frequency: frequency,
            nextDueDate: new Date(nextDueDate),
            status: 'active'
        }, { new: true });

        if (!updatedSubscription) {
            return NextResponse.json({ message: "Subscription not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Subscription updated successfully", subscription: updatedSubscription }, { status: 200 });

    } catch (error) {
        console.error("Update Subscription Error:", error);
        return NextResponse.json({ message: "Server error while updating" }, { status: 500 });
    }
}


