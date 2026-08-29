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


export async function GET(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        // 2. Extract the '?limit=10' from the URL
        const { searchParams } = new URL(request.url);
        const limitParam = searchParams.get("limit");
        const pageParam = searchParams.get("page");
        
        // Default to 10 if no limit is provided, but cap it at 50 for safety
        const limit = limitParam ? Math.min(parseInt(limitParam), 50) : 10;
        const page = pageParam ? Math.max(parseInt(pageParam), 1) : 1;

        const skipAmount = (page - 1) * limit;

        // 3. Find the User securely
        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // .sort({ date: -1 }) guarantees the newest items are at the top (descending order)
        const transactions = await Transaction.find({ user: dbUser._id })
            .sort({ date: -1 })
            .limit(limit)
            .skip(skipAmount)
            .lean(); // .lean() makes the query faster by returning pure JSON objects

        // 6. Send it back to the DataLoader
        return NextResponse.json({ 
            transactions 
        }, { status: 200 });

    } catch (error) {
        console.error("Transactions Fetch Error:", error);
        return NextResponse.json({ message: "Server error while fetching transactions" }, { status: 500 });
    }
}


export async function DELETE(request) {
    try {
        // 1. Authenticate user
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "User is Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        // 2. Extract transaction ID from the URL search parameters
        const { searchParams } = new URL(request.url);
        const transactionId = searchParams.get("id");

        if (!transactionId) {
            return NextResponse.json({ message: "Transaction ID is required" }, { status: 400 });
        }

        // 3. Verify user exists
        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // 4. Find the transaction (ensuring it belongs to this user for security)
        const transaction = await Transaction.findOne({ _id: transactionId, user: dbUser._id });
        if (!transaction) {
            return NextResponse.json({ message: "Transaction not found or unauthorized" }, { status: 404 });
        }

        // 5. Reverse the wallet balance (Crucial step for financial accuracy)
        const wallet = await Wallet.findById(transaction.wallet);
        let refundAmount = 0;

        if (wallet) {   
                wallet.balance += transaction.amount; // Refund the spent amount  
            await wallet.save();
        } else {
            refundAmount = transaction.amount;
        }

        // 6. Delete the transaction
        await Transaction.deleteOne({ _id: transactionId });

        return NextResponse.json({ 
            message: "Transaction deleted successfully",
            updatedWallet: wallet,
            refundAmount
        }, { status: 200 });

    } catch (error) {
        console.error("Delete Transaction Error:", error);
        return NextResponse.json({ message: "Server error while deleting transaction" }, { status: 500 });
    }
}