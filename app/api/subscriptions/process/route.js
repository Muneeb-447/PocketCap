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

// Helper function to advance dates safely
const getNextBillingDate = (currentDueDate, frequency) => {
  const d = new Date(currentDueDate);
  if (frequency === "weekly") {
    d.setDate(d.getDate() + 7);
  } else if (frequency === "monthly") {
    const currentDay = d.getDate();
    d.setMonth(d.getMonth() + 1);
    // Handle month-end overflow (e.g., Jan 31 -> Feb 28)
    if (d.getDate() < currentDay) {
      d.setDate(0);
    }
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

    // 1. Fetch all active subscriptions that are due
    const dueSubscriptions = await Subscription.find({
      user: dbUser._id,
      status: "active",
      nextDueDate: { $lte: now },
    });

    let count = 0;

    for (const sub of dueSubscriptions) {
      const linkedWallet = await Wallet.findOne({
        _id: sub.wallet,
        isArchive: false,
      });

      // Pause if wallet is missing
      if (!linkedWallet) {
        sub.status = "paused";
        sub.dueIn = getDueInDays(sub.nextDueDate, now);
        await sub.save();
        continue;
      }

      // Pause if insufficient funds (NSF)
      if ((linkedWallet.balance || 0) < sub.amount) {
        sub.status = "paused";
        sub.dueIn = getDueInDays(sub.nextDueDate, now);
        await sub.save();
        continue;
      }

      // Record transaction
      await Transaction.create({
        user: dbUser._id,
        wallet: sub.wallet,
        type: "expense",
        amount: sub.amount,
        category: "subscriptions",
        label: sub.name,
        date: now,
      });

      // Deduct wallet balance
      await Wallet.findByIdAndUpdate(sub.wallet, {
        $inc: { balance: -sub.amount },
      });

      // Advance date past 'now' (catches up missed cycles)
      let nextDate = new Date(sub.nextDueDate);
      while (nextDate <= now) {
        nextDate = getNextBillingDate(nextDate, sub.frequency);
      }

      sub.nextDueDate = nextDate;
      sub.dueIn = getDueInDays(nextDate, now); // Sync dueIn with new date
      await sub.save();

      count++;
    }

    // 2. Sync dueIn for all remaining future subscriptions
    const allSubscriptions = await Subscription.find({ user: dbUser._id });
    for (const sub of allSubscriptions) {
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