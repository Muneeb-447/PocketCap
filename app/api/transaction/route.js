import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";
import Transaction from "@/models/Transaction";


export async function POST(request) {
    try {
        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "User is Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        const body = await request.json();
        const { walletId, label, amount, category } = body;

        const expenseAmount = Number(amount);
        if (!walletId || !label || !category || !expenseAmount || expenseAmount <= 0) {
            return NextResponse.json({ message: "Missing or invalid expense details" }, { status: 400 });
        }

        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const wallet = await Wallet.findOne({ _id: walletId, user: dbUser._id });
        if (!wallet) {
            return NextResponse.json({ message: "Wallet not found" }, { status: 404 });
        }
        // 6. Overdraft Warning (Optional: You can remove this if you want to allow negative balances like credit cards)
        if (wallet.balance < expenseAmount) {
            return NextResponse.json({ message: "Insufficient funds in this wallet" }, { status: 400 });
        }

        const newTransaction = new Transaction({
            user: dbUser._id,
            wallet: wallet._id,
            amount: expenseAmount,
            type: "expense",
            category: category,
            label: label,
        })

        wallet.balance -= expenseAmount

        await newTransaction.save();
        await wallet.save();

        return NextResponse.json({
            message: "Transaction added successfully",
            transaction: newTransaction,
            updatedWallet: wallet
        }, { status: 201 });
    } catch (error) {
        console.error("Expense Error:", error);
        return NextResponse.json({ message: "Server error while adding expense" }, { status: 500 });
    }
}