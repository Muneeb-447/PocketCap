import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";

export async function POST(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const { fromWalletId, toWalletId, amount } = await request.json();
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

        // --- SCENARIO 1: Wallet to Savings Pool ---
        if (toWalletId === "savings_wallet") {
            // Find wallet AND ensure it has enough funds in one single query!
            const fromWallet = await Wallet.findOneAndUpdate(
                { _id: fromWalletId, user: dbUser._id, balance: { $gte: transferAmount } },
                { $inc: { balance: -transferAmount } },
                { new: true }
            );

            if (!fromWallet) {
                return NextResponse.json({ message: "Wallet not found or insufficient funds" }, { status: 400 });
            }

            // Safely increment user's savings
            const updatedUser = await User.findByIdAndUpdate(
                dbUser._id,
                { $inc: { totalSavings: transferAmount } },
                { new: true }
            );

            return NextResponse.json({ 
                message: "Transferred to savings", 
                updatedFromWallet: fromWallet, 
                totalSavings: updatedUser.totalSavings 
            }, { status: 200 });
        } 
        
        // --- SCENARIO 2: Savings Pool to Wallet ---
        else if (fromWalletId === "savings_wallet") {
            if (dbUser.totalSavings < transferAmount) {
                return NextResponse.json({ message: "Insufficient funds in savings" }, { status: 400 });
            }

            const updatedUser = await User.findByIdAndUpdate(
                dbUser._id,
                { $inc: { totalSavings: -transferAmount } },
                { new: true }
            );

            const toWallet = await Wallet.findOneAndUpdate(
                { _id: toWalletId, user: dbUser._id },
                { $inc: { balance: transferAmount } },
                { new: true }
            );

            if (!toWallet) {
                // Rollback if wallet doesn't exist
                await User.findByIdAndUpdate(dbUser._id, { $inc: { totalSavings: transferAmount } });
                return NextResponse.json({ message: "Destination wallet not found" }, { status: 404 });
            }

            return NextResponse.json({ 
                message: "Transferred from savings", 
                updatedToWallet: toWallet, 
                totalSavings: updatedUser.totalSavings 
            }, { status: 200 });
        } 
        
        // --- SCENARIO 3: Wallet to Wallet ---
        else {
            const fromWallet = await Wallet.findOneAndUpdate(
                { _id: fromWalletId, user: dbUser._id, balance: { $gte: transferAmount } },
                { $inc: { balance: -transferAmount } },
                { new: true }
            );

            if (!fromWallet) {
                return NextResponse.json({ message: "Source wallet not found or insufficient funds" }, { status: 400 });
            }

            const toWallet = await Wallet.findOneAndUpdate(
                { _id: toWalletId, user: dbUser._id },
                { $inc: { balance: transferAmount } },
                { new: true }
            );

            if (!toWallet) {
                // Rollback if destination wallet doesn't exist
                await Wallet.findByIdAndUpdate(fromWalletId, { $inc: { balance: transferAmount } });
                return NextResponse.json({ message: "Destination wallet not found" }, { status: 404 });
            }

            return NextResponse.json({ 
                message: "Wallet to wallet transfer successful", 
                updatedFromWallet: fromWallet, 
                updatedToWallet: toWallet 
            }, { status: 200 });
        }

    } catch (error) {
        console.error("Transfer Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}