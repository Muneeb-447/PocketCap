import { NextResponse } from "next/server";
import { auth } from "@/auth"; // Auth.js v5 standard import
import dbConnect from "@/lib/mongodb";
import Wallet from "@/models/Wallet";
import User from "@/models/User";

export async function POST(request) {

    try {

        const session = await auth()
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized. Please log in." }, { status: 401 });
        }

        const body = await request.json()

        const { name, balance } = body

        if (!name) {
            return NextResponse.json({ message: "Wallet name is required." }, { status: 400 });
        }

        await dbConnect()

        const dbUser = await User.findOne({ email: session.user.email })

        if (!dbUser) {
            return NextResponse.json({ message: "User not found in database." }, { status: 404 });
        }

        console.log("SESSION EMAIL:", session?.user?.email);
    console.log("DATABASE USER ID:", dbUser?.id);
    
        const newWallet = await Wallet.create({
            user: dbUser._id,
            cardName: name,
            balance: Number(balance) || 0
        })


        return NextResponse.json(
            { message: "Card created successfully!", wallet: newWallet },
            { status: 201 }
        );
    } catch (error) {
        console.error("Wallet Creation Error:", error);
        return NextResponse.json(
            { message: "Server error while creating card." },
            { status: 500 }
        );
    }
}