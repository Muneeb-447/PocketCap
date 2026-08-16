import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Auth.js v5 standard import
import dbConnect from "@/lib/mongodb";
import Income from "@/models/Income";
import User from "@/models/User";

export async function POST(request) {

    try {

        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized. Please log in." }, { status: 401 });
        }

        const body = await request.json()

        const { name, amount } = body

        console.log("Received POST request with body:", body);
        if (!name) {
            return NextResponse.json({ message: "Income source name is required." }, { status: 400 });
        }

        await dbConnect()

        const dbUser = await User.findOne({ email: session.user.email })

        if (!dbUser) {
            return NextResponse.json({ message: "User not found in database." }, { status: 404 });
        }

        console.log("SESSION EMAIL:", session?.user?.email);
    console.log("DATABASE USER ID:", dbUser?.id);
    
        const newSource = await Income.create({
            user: dbUser._id,
            name: name,
            amount: Number(amount) || 0
        })

        console.log(newSource)

        return NextResponse.json(
            { message: "Card created successfully!", income: newSource },
            { status: 201 }
        );
    } catch (error) {
        console.error("Income source Creation Error:", error);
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
    
    const incomeSources = await Income.find({ user: dbUser._id }).sort({ createdAt: -1 });

    return NextResponse.json({incomeSources }, { status: 200 });
  } catch (error) {
    console.error("Fetch Income sources Error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

