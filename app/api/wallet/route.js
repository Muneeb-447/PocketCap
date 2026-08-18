import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Auth.js v5 standard import
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";

export async function POST(request) {

    try {

        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized. Please log in." }, { status: 401 });
        }

        const body = await request.json()

        const { name, balance } = body

        if (!name) {
            return NextResponse.json({ message: "Wallet name is required." }, { status: 400 });
        }

        await dbConnect()

        const dbUser = await User.findOne({ email: session.user.email })

        if (!dbUser) {
            return NextResponse.json({ message: "User not found in database." }, { status: 404 });
        }

        console.log("SESSION EMAIL:", session?.user?.email);
        console.log("DATABASE USER ID:", dbUser?.id);

        const newWallet = await Wallet.create({
            user: dbUser._id,
            cardName: name,
            balance: Number(balance) || 0
        })


        return NextResponse.json(
            { message: "Card created successfully!", wallet: newWallet },
            { status: 201 }
        );
    } catch (error) {
        console.error("Wallet Creation Error:", error);
        return NextResponse.json(
            { message: "Server error while creating card." },
            { status: 500 }
        );
    }
}

// Add this below your existing export async function POST...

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

        // Find all wallets belonging to this user, sorted by newest first
        const wallets = await Wallet.find({ user: dbUser._id }).sort({ createdAt: -1 });


        return NextResponse.json({ wallets }, { status: 200 });
    } catch (error) {
        console.error("Fetch Wallets Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}



export async function PUT(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        const { searchParams } = new URL(request.url);
        const walletId = searchParams.get("id");

        if (!walletId) {
            return NextResponse.json({ message: "Wallet ID is required" }, { status: 400 });
        }

        const archivedWallet = await Wallet.findOneAndUpdate(
            { _id: walletId },
            { isArchive: true }, // You just hide it!
            { new: true }
        );
        // const deletedWallet = await Wallet.findOneAndDelete({
        //     _id: walletId,
        // });

        if (!archivedWallet) {
            return NextResponse.json({ message: "Wallet not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Wallet deleted successfully", archivedWallet }, { status: 200 });

    } catch (error) {
        console.error("Delete Wallet Error:", error);
        return NextResponse.json({ message: "Server error while deleting the wallet" }, { status: 500 });
    }
}