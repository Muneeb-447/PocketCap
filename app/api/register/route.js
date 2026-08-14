import { NextResponse } from "next/server"; // Added curly braces
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer"; // <-- Add this new import


export async function POST(request) {
  try {

    const body = await request.json()
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)/;

    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ message: "Email or Password is missing" }, { status: 400 })
    }

    if (!email.toLowerCase().endsWith("@gmail.com")) {
      return NextResponse.json(
        { message: "Only @gmail.com addresses are allowed." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters long." },
        { status: 400 }
      );
    }
    if (!passwordRegex.test(password)) {
      return NextResponse.json(
        { message: "Password must contain at least one letter and one number." },
        { status: 400 }
      );
    }



    await dbConnect();

    const existinguser = await User.findOne({ email: email })

    if (existinguser) {
      return NextResponse.json({ message: "A user with this email already exist" }, { status: 409 })
    }

    // salt add a random number  to the password to enhance its strenght 
    const salt = await bcrypt.genSalt(10)
    // this takes the password and salt to combine them and make a hashedPassword
    const hashedPassword = await bcrypt.hash(password, salt)

    // 1. Generate a random 6-digit code (e.g., "492015")
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    // 2. Set the expiration time to 15 minutes from right now
    const verifyCodeExpiry = new Date(Date.now() + 15 * 60 * 1000);

    const newUser = await User.create({
      email: email,
      password: hashedPassword,
      isVerified: false,
      verifyCode: verifyCode,
      verifyCodeExpiry: verifyCodeExpiry
    });

    // Configure the Mailman (Nodemailer Transporter)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    // Draft the email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "FinTrack - Verify Your Email",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center;">
          <h2>Welcome to FinTrack!</h2>
          <p>Please use the verification code below to activate your account.</p>
          <h1 style="font-size: 40px; letter-spacing: 5px; color: #059669;">${verifyCode}</h1>
          <p>This code will expire in 15 minutes.</p>
        </div>
      `,
    };

    // Send the email!
    const info = await transporter.sendMail(mailOptions)
    console.log("Email sent successfully! Message ID:", info);

    return NextResponse.json({ message: 'Verification email sent successfully! Please verify your email.', User: { email, id: newUser._id } }, { status: 201 },)
  }
  catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
      { message: "An error occurred during registration. Please try again." },
      { status: 500 }
    );
  }
}