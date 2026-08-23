import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {
    try {
        const body = await request.json()
        const { email, code } = body 

        if (!email || !code) {
            return NextResponse.json({ message: "Email and verification code are required." }, { status: 400 });
        }
        await dbConnect()
        const user = await User.findOne({ email })
        if (!user) {
            return NextResponse.json(
                { message: "User not found." },
                { status: 404 }
            );
        }

        if (user.isVerified) {
            return NextResponse.json(
                { message: "User is already verified." },
                { status: 400 }
            );
        }

        // Check if code matches
        console.log("Received verification request:", { email, code, user: user.verifyCode });

        if (user.verifyCode !== code) {
            return NextResponse.json(
                { message: "Invalid verification code." },
                { status: 400 }
            );
        }

        // Check if code has expired
        const isCodeExpired = new Date(user.verifyCodeExpiry) < new Date();
        if (isCodeExpired) {
            return NextResponse.json(
                { message: "Verification code has expired. Please request a new one." },
                { status: 400 }
            );
        }

        user.isVerified = true;
        user.verifyCode = undefined;
        user.verifyCodeExpiry = undefined;

        await user.save()

        return NextResponse.json(
            { message: "Account verified successfully!" },
            { status: 200 }
        );

    } catch (error) {
        console.error("Verification Error:", error);
        return NextResponse.json(
            { message: "An error occurred during verification." },
            { status: 500 }
        );
    }
} 
