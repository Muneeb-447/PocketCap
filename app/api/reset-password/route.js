import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function PATCH(request) {
  try {


    const { email, code, newPassword, confirmPassword } = await request.json();

    console.log("emai and code : ",email , code , newPassword , confirmPassword)

    if (!email || !code || !newPassword || !confirmPassword) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

  
  // 2. Check password match
    if (newPassword !== confirmPassword) {
      return NextResponse.json(
        { message: "Passwords do not match." },
        { status: 400 }
      );
    }

    // 3. Password strength check
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)/;
    if (newPassword.length < 8 || !passwordRegex.test(newPassword)) {
      return NextResponse.json(
        { message: "New password must be at least 8 characters and contain both letters and numbers." },
        { status: 400 }
      );
    }

    await dbConnect();

    // 4. Find user by email
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }


    if (user.resetPasswordCode !== code.trim()) {
      return NextResponse.json(
        { message: "Invalid verification code." },
        { status: 400 }
      );
    }

    // 6. Check if code has expired
    if (!user.resetPasswordExpiry || new Date() > new Date(user.resetPasswordExpiry)) {
      return NextResponse.json(
        { message: "The verification code has expired. Please request a new one." },
        { status: 400 }
      );
    }

    // 6. Hash and save the new password
   const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    user.resetPasswordCode = null;
    user.resetPasswordExpiry = null;
    await user.save();

   return NextResponse.json(
      { message: "Password reset successfully! You can now log in." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Reset Password Error:", error);
    return NextResponse.json(
      { message: "An error occurred while resetting your password." },
      { status: 500 }
    );
  }
}