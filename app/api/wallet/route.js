import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";

// 1. POST: Create New Wallet
export async function POST(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized. Please log in." }, { status: 401 });
        }

        const body = await request.json();
        const { name, balance, color } = body;

        if (!name?.trim()) {
            return NextResponse.json({ message: "Wallet name is required." }, { status: 400 });
        }

        await dbConnect();

        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found in database." }, { status: 404 });
        }

        const newWallet = await Wallet.create({
            user: dbUser._id,
            cardName: name.trim(),
            balance: Number(balance) || 0,
            color: color || "#10b981",
        });

        return NextResponse.json(
            { message: "Wallet created successfully!", wallet: newWallet },
            { status: 201 }
        );
    } catch (error) {
        console.error("Wallet Creation Error:", error);
        return NextResponse.json({ message: "Server error while creating card." }, { status: 500 });
    }
}

// 2. GET: Fetch All Wallets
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

        const wallets = await Wallet.find({ user: dbUser._id, isArchive: { $ne: true } }).sort({ createdAt: -1 });

        return NextResponse.json({ wallets }, { status: 200 });
    } catch (error) {
        console.error("Fetch Wallets Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}

// 3. PUT / PATCH: Update Wallet Details (Name, Balance, Color)
export async function PUT(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const id = request.nextUrl.searchParams.get("id");
       
        if (!id) {
            return NextResponse.json({ message: "Wallet ID is required." }, { status: 400 });
        }

        const {  name, balance } = body;


        await dbConnect();

        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const updateFields = {};
        if (name !== undefined) updateFields.cardName = name.trim();
        if (balance !== undefined) updateFields.balance = Number(balance);
      

        const updatedWallet = await Wallet.findOneAndUpdate(
            { _id: id, user: dbUser._id },
            { $set: updateFields },
            { new: true }
        );

        if (!updatedWallet) {
            return NextResponse.json({ message: "Wallet not found or unauthorized." }, { status: 404 });
        }

        return NextResponse.json({ message: "Wallet updated successfully", wallet: updatedWallet }, { status: 200 });
    } catch (error) {
        console.error("Update Wallet Error:", error);
        return NextResponse.json({ message: "Server error while updating wallet." }, { status: 500 });
    }
}

// 4. DELETE: Soft-Delete (Archive) Wallet
export async function DELETE(request) {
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

        const { searchParams } = new URL(request.url);
        const walletId = searchParams.get("id");

        if (!walletId) {
            return NextResponse.json({ message: "Wallet ID is required" }, { status: 400 });
        }

        const archivedWallet = await Wallet.findOneAndUpdate(
            { _id: walletId, user: dbUser._id },
            { isArchive: true },
            { new: true }
        );

        if (!archivedWallet) {
            return NextResponse.json({ message: "Wallet not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json({ message: "Wallet deleted successfully", archivedWallet }, { status: 200 });
    } catch (error) {
        console.error("Delete Wallet Error:", error);
        return NextResponse.json({ message: "Server error while deleting the wallet" }, { status: 500 });
    }
}