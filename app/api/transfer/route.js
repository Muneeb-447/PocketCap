import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";
import Transaction from "@/models/Transaction";
import SavingsTransaction from "@/models/SavingsTransaction";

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

            
            // 1. Deduct from the regular wallet
            const fromWallet = await Wallet.findOneAndUpdate(
                { _id: fromWalletId, user: dbUser._id, balance: { $gte: transferAmount } },
                { $inc: { balance: -transferAmount } },
                { new: true }
            );

            // 2. If it fails (insufficient funds or bad ID), just stop. No rollback needed!
            if (!fromWallet) {
                return NextResponse.json({ message: "Source wallet not found or insufficient funds" }, { status: 400 });
            }

            // 3. Create the Savings Transaction record
            const transaction = await SavingsTransaction.create({
                user: dbUser._id,
                name: "Transfer to Savings", // Made this more descriptive
                amount: transferAmount,
                date: new Date(),
                type: 'addition' // Changed from deduction to addition
            });

            const updatedUser = await User.findByIdAndUpdate(
                dbUser._id,
                { $inc: { totalSavings: transferAmount } },
                { new: true }
            );

            return NextResponse.json({
                message: "Transferred to savings",
                updatedFromWallet: fromWallet,
                newTransaction: transaction,
                totalSavings: updatedUser.totalSavings,
            }, { status: 200 });
        }

        // --- SCENARIO 2: Savings Pool to Wallet ---
        else if (fromWalletId === "savings_wallet") {

            // 1. Calculate true total savings
            const savingsTransactions = await SavingsTransaction.find({ user: dbUser._id });

            const currentTotalSavings = savingsTransactions.reduce((acc, transaction) => {
                if (transaction.type === 'addition') {
                    return acc + (transaction.amount || 0);
                } else if (transaction.type === 'deduction') {
                    return acc - (transaction.amount || 0);
                }
                return acc;
            }, 0);

            // 2. Check if they have enough money
            if (currentTotalSavings < transferAmount) {
                return NextResponse.json({ message: "Insufficient funds in savings" }, { status: 400 });
            }

            // 3. Add funds to the normal Wallet
            const toWallet = await Wallet.findOneAndUpdate(
                { _id: toWalletId, user: dbUser._id },
                { $inc: { balance: transferAmount } },
                { new: true }
            );

            // If wallet doesn't exist, stop immediately (no rollback needed because we haven't deducted anything yet!)
            if (!toWallet) {
                return NextResponse.json({ message: "Destination wallet not found" }, { status: 404 });
            }

            // 4. Record the withdrawal in the Savings Ledger
            const transaction = await SavingsTransaction.create({
                user: dbUser._id,
                name: "Transfer to Wallet",
                amount: transferAmount,
                date: new Date(),
                type: 'deduction' // <-- This subtracts from their savings!
            });

            // 5. Update the quick-cache total on the User model
            const updatedUser = await User.findByIdAndUpdate(
                dbUser._id,
                { $inc: { totalSavings: -transferAmount } },
                { new: true }
            );

            return NextResponse.json({
                message: "Transferred from savings",
                updatedToWallet: toWallet,
                newTransaction: transaction,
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