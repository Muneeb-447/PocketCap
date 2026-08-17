import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";

export async function POST(request) {
    try {
        const session =await auth()

        if (!session?.user?.email) {
            return NextResponse.json({ message: "User is Unauthorized" }, { status: 401 });
        }

        await dbConnect()

        const body = await request.json()
        const { fromWalletId, toWalletId, amount } = body;

        const transferAmount = Number(amount);

        if (!fromWalletId || !toWalletId || !transferAmount || transferAmount <= 0) {
            return NextResponse.json({ message: "Invalid transfer details" }, { status: 400 });
        }
        if (fromWalletId === toWalletId) {
            return NextResponse.json({ message: "Cannot transfer to the same wallet" }, { status: 400 });
        }

        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const fromWallet = await Wallet.findOne({ _id: fromWalletId, user: dbUser._id });
        const toWallet = await Wallet.findOne({ _id: toWalletId, user: dbUser._id });

        if (!fromWallet || !toWallet) {
            return NextResponse.json({ message: "One or both wallets not found" }, { status: 404 });
        }

        // 6. The Overdraft Check
        if (fromWallet.balance < transferAmount) {
            return NextResponse.json({ message: "Insufficient funds in the source wallet" }, { status: 400 });
        }

        fromWallet.balance -= transferAmount;
        toWallet.balance += transferAmount;

        await fromWallet.save();
        await toWallet.save();

     

        return NextResponse.json({ message: "Wallets balance updated", updatedFromWallet: fromWallet, updatedToWallet: toWallet, transferAmount }, { status: 200 })

    } catch (error) {
        console.error("Transfer Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}