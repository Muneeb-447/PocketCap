import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(request) {

    try {

        const body = await request.json()
        const { email, code } = body
        if (!email || !code) {
            return NextResponse.json(
                { message: "Email and verification code are required." },
                { status: 400 }
            );
        }

        await dbConnect();

        const user = await User.findOne({ email: email.toLowerCase().trim() });

        if (!user || (user.resetPasswordCode !== code.trim())) {
            return NextResponse.json(
                { message: "Invalid verification code." },
                { status: 400 }
            );
        }

        if (!user.resetPasswordExpiry || (new Date() > new Date(user.resetPasswordExpiry))) {
            return NextResponse.json(
                { message: "Verification code has expired. Please request a new one." },
                { status: 400 }
            );
        } return NextResponse.json(
            { message: "Code verified successfully." },
            { status: 200 }
        );
    } catch (error) {
        console.error("Verify Code Error:", error);
        return NextResponse.json(
            { message: "Internal server error." },
            { status: 500 }
        );
    }

}