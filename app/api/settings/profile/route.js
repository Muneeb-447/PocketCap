import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export async function PATCH(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await request.json();
    const { firstName, lastName, dob, mobileNumber } = body;

    // Server-side validation
    if (
      typeof firstName !== "string" ||
      typeof lastName !== "string" ||
      typeof mobileNumber !== "string" ||
      !dob ||
      !firstName.trim() ||
      !lastName.trim() ||
      !mobileNumber.trim()
    ) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 }
      );
    }

    if (
      firstName.trim().length > 50 ||
      lastName.trim().length > 50
    ) {
      return NextResponse.json(
        { message: "First name and last name must be less than 50 characters" },
        { status: 400 }
      );
    }

    const parsedDob = new Date(dob);
    if (isNaN(parsedDob.getTime())) {
      return NextResponse.json(
        { message: "Invalid date format" },
        { status: 400 }
      );
    }

    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      {
        $set: {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          dateOfBirth: parsedDob,
          mobileNumber: mobileNumber.trim(),
        },
      },
      { returnDocument: "after" }
    );

    console.log("Updated user:", updatedUser);

    if (!updatedUser) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(
      {
        message: "Profile saved successfully",
        user: {
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          dob: updatedUser.dob,
          mobileNumber: updatedUser.mobileNumber,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json(
      { message: "Server error while saving profile" },
      { status: 500 }
    );
  }
}