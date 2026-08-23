import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function PATCH(request) {
  try {
    // 1. Verify the user is logged in
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    console.log(session)

    const { currentPassword, newPassword } = await request.json();

    // 2. Validate input fields
    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { message: "Both current and new passwords are required." },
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

    // Prevent changing to the exact same password
    if (currentPassword === newPassword) {
      return NextResponse.json(
        { message: "New password must be different from the current password." },
        { status: 400 }
      );
    }

    await dbConnect();

    // 4. Fetch the user from the database
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ message: "User not found." }, { status: 404 });
    }

    // 5. Verify the current password matches the one in the database
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return NextResponse.json(
        { message: "Incorrect current password." },
        { status: 400 }
      );
    }

    // 6. Hash and save the new password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    return NextResponse.json(
      { message: "Password updated successfully!" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Change Password Error:", error);
    return NextResponse.json(
      { message: "An error occurred while updating your password." },
      { status: 500 }
    );
  }
}