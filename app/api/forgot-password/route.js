import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    await dbConnect();

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    // Security best practice: Don't leak whether an email exists or not
    if (!user) {
      return NextResponse.json(
        { message: "If that email exists in our system, a reset code has been sent." },
        { status: 200 }
      );
    }

    // 1. Generate 6-digit OTP (e.g., "582104")
    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();

    // 2. Set expiry for 5 minutes
    const resetExpiry = new Date(Date.now() + 5 * 60 * 1000);

    user.resetPasswordCode = resetCode;
    user.resetPasswordExpiry = resetExpiry;
    await user.save();


    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 4. Draft Email
    const mailOptions = {
      from: `"PocketCap Support" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: "PocketCap - Password Reset Code",
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; rounded: 16px;">
          <h2 style="color: #18181b; margin-bottom: 8px;">Reset Your Password</h2>
          <p style="color: #71717a; font-size: 14px; line-height: 1.5;">
            We received a request to reset the password for your PocketCap account. Enter the 6-digit code below to proceed:
          </p>
          <div style="margin: 24px 0; padding: 16px; background-color: #f4f4f5; text-align: center; border-radius: 12px;">
            <span style="font-size: 32px; font-weight: 700; letter-spacing: 6px; color: #059669;">
              ${resetCode}
            </span>
          </div>
          <p style="color: #a1a1aa; font-size: 12px;">
            This code will expire in <strong>5 minutes</strong>. If you did not request a password reset, you can safely ignore this email.
          </p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "If that email exists in our system, a reset code has been sent." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Forgot Password Error:", error);
    return NextResponse.json(
      { message: "Failed to send reset code. Please try again later." },
      { status: 500 }
    );
  }
}