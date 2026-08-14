import { NextResponse } from "next/server"; // Added curly braces
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";


export async function POST(request) {
    try{

        const body = await request.json()
        
        const {email ,  password} = body
        
        if(!email || !password){
            return NextResponse.json({message : "Email or Password is missing"} , {status : 400})
        }

        await dbConnect();
        
   const existinguser = await User.findOne({email: email})

    if(existinguser){
        return NextResponse.json({message : "A user with this email already exist"} , {status: 409})
    }
    
    // salt add a random number  to the password to enhance its strenght 
    const salt = await bcrypt.genSalt(10)
    // this takes the password and salt to combine them and make a hashedPassword
    const hashedPassword = await bcrypt.hash(password , salt)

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
    
    return NextResponse.json( {message : 'User registered successfully. Please verify your email.' , User: {  email , id : newUser._id}} ,{status : 201} ,)
}
catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
        { message: "An error occurred during registration. Please try again." },
        { status: 500 }
    );
}
}