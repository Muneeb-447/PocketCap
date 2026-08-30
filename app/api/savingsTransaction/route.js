import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import SavingsTransaction from "@/models/SavingsTransaction"; // Adjust path to match your model filename

export async function GET(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const dbUser = await User.findOne({ email: session.user.email }).lean();
    if (!dbUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Fetch all savings ledger records belonging to this user, sorted newest first
    const savingsTransactions = await SavingsTransaction.find({ user: dbUser._id })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(
      { savingsTransactions },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET Savings Transactions Error:", error);
    return NextResponse.json(
      { message: "Server error while fetching savings transactions" },
      { status: 500 }
    );
  }
}