import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Subscription from "@/models/Subscription";
import Transaction from "@/models/Transaction";
import Wallet from "@/models/Wallet";

// Helper function to calculate dueIn days
const getDueInDays = (targetDate, fromDate) => {
  const diffInMs = new Date(targetDate).getTime() - new Date(fromDate).getTime();
  return Math.ceil(diffInMs / (1000 * 60 * 60 * 24));
};

// Safe date advance avoiding JS month-overflow bugs
const getNextBillingDate = (currentDueDate, frequency) => {
  const d = new Date(currentDueDate);
  if (frequency === "weekly") {
    d.setDate(d.getDate() + 7);
  } else if (frequency === "monthly") {
    const originalDay = d.getDate();
    d.setDate(1); // avoid 31st overflow
    d.setMonth(d.getMonth() + 1);
    const daysInNewMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    d.setDate(Math.min(originalDay, daysInNewMonth));
  } else if (frequency === "yearly") {
    d.setFullYear(d.getFullYear() + 1);
  }
  return d;
};

export async function POST(request) {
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

    const now = new Date();

    // 1. Fetch active due subscriptions
    const dueSubscriptions = await Subscription.find({
      user: dbUser._id,
      status: "active",
      nextDueDate: { $lte: now },
    });

    let count = 0;
    const processedIds = new Set();

    for (const sub of dueSubscriptions) {
      processedIds.add(sub._id.toString());

      const linkedWallet = await Wallet.findOne({
        _id: sub.wallet,
        isArchive: false,
        user: dbUser._id,
      });

      // Pause if wallet missing
      if (!linkedWallet) {
        sub.status = "paused";
        sub.dueIn = getDueInDays(sub.nextDueDate, now);
        await sub.save();
        continue;
      }

      // Check balance & process each due billing cycle
      let tempDueDate = new Date(sub.nextDueDate);
      let cyclesProcessed = 0;

      while (tempDueDate <= now) {
        // Atomic wallet deduction to avoid race conditions
        const updatedWallet = await Wallet.findOneAndUpdate(
          { _id: sub.wallet, balance: { $gte: sub.amount } },
          { $inc: { balance: -sub.amount } },
          { new: true }
        );

        if (!updatedWallet) {
          // Insufficient funds for this cycle -> pause
          sub.status = "paused";
          break;
        }

        // Record individual transaction for this billing cycle
        await Transaction.create({
          user: dbUser._id,
          wallet: sub.wallet,
          type: "expense",
          amount: sub.amount,
          category: "subscriptions",
          label: sub.name,
          date: new Date(tempDueDate),
        });

        cyclesProcessed++;
        tempDueDate = getNextBillingDate(tempDueDate, sub.frequency);
      }

      if (cyclesProcessed > 0) {
        sub.nextDueDate = tempDueDate;
        count += cyclesProcessed;
      }

      sub.dueIn = getDueInDays(sub.nextDueDate, now);
      await sub.save();
    }

    // 2. Only update remaining non-due subscriptions
    const remainingSubscriptions = await Subscription.find({
      user: dbUser._id,
      _id: { $nin: Array.from(processedIds) },
    });

    for (const sub of remainingSubscriptions) {
      sub.dueIn = getDueInDays(sub.nextDueDate, now);
      await sub.save();
    }

    return NextResponse.json(
      { message: `Successfully processed ${count} automatic payments!` },
      { status: 200 }
    );
  } catch (error) {
    console.error("Subscription Processing Error:", error);
    return NextResponse.json(
      { message: "Failed to process scheduled payments" },
      { status: 500 }
    );
  }
}