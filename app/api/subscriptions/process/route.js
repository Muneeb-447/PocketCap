import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Subscription from "@/models/Subscription";
import Transaction from "@/models/Transaction";
import Wallet from "@/models/Wallet";

export async function POST(request) {
    try {
        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();
        const dbUser = await User.findOne({ email: session.user.email });
        const now = new Date();

        const dueSubscriptions = await Subscription.find({
            user: dbUser._id,
            status: 'active', 
            nextDueDate: { $lte: now }
        });

        if (dueSubscriptions.length === 0) {
            return NextResponse.json({ message: "Nothing due today" }, { status: 200 });
        }

        let count = 0;
        for (const sub of dueSubscriptions) {

            const linkedWallet = await Wallet.findOne({ 
                _id: sub.wallet, 
                isArchive: false 
            });

            if (!linkedWallet) {
                console.log(`Wallet missing for ${sub.name}. Pausing subscription.`);
                sub.status = 'paused'; // <-- UPDATED TO MATCH NEW SCHEMA
                await sub.save();
                continue; 
            }

            // 4. SAFETY CHECK 2: Does the wallet have enough money? (NSF Check)
            if ((linkedWallet.balance || 0) < sub.amount) {
                console.log(`Insufficient funds for ${sub.name}. Payment declined & subscription paused.`);
                sub.status = 'paused'; 
                await sub.save();
                continue; 
            }

            await Transaction.create({
                user: dbUser._id,
                wallet: sub.wallet,
                type: "expense",
                amount: sub.amount,
                category: "Subscription",
                label: sub.name, 
                date: now
            });

            await Wallet.findByIdAndUpdate(sub.wallet, {
                $inc: { balance: -sub.amount }
            });

            // C. Push the date forward
            const nextDate = new Date(sub.nextDueDate);
            if (sub.frequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
            if (sub.frequency === 'monthly') nextDate.setMonth(nextDate.getMonth() + 1);
            if (sub.frequency === 'yearly') nextDate.setFullYear(nextDate.getFullYear() + 1);

            sub.nextDueDate = nextDate;
            await sub.save();

            count++;
        }
        
        return NextResponse.json({ message: `Successfully processed ${count} automatic payments!` }, { status: 200 });

    } catch (error) {
        console.error("Subscription Processing Error:", error);
        return NextResponse.json({ message: "Failed to process scheduled payments" }, { status: 500 });
    }
}
