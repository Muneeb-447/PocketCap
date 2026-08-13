import NextResponse from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";


export async function POST(request) {
    try{

        const body = await request.json()
        
        const {email , name , password} = body
        
        if(!email || !password){
            return NextResponse.json({message : "Email or Password is missing"} , {status : 400})
        }

        await dbConnect();
        
    const existinguser = User.findOne({email: email})

    if(existinguser){
        return NextResponse.json({message : "A user with this email already exist"} , {status: 409})
    }
    
    // salt add a random number  to the password to enhance its strenght 
    const salt = await bcrypt.genSalt(10)
    // this takes the password and salt to combine them and make a hashedPassword
    const hashedPassword = await bcrypt.hash(password , salt)
    
    const newUser = await User.create({
        email : email ,
        name : name ,
        password : hashedPassword
    })
    
    return NextResponse.json( {message : 'User registered successfully' , User: { name , email , id : newUser._id}} ,{status : 201} ,)
}
catch (error) {
    console.error("Registration Error:", error);
    return NextResponse.json(
        { message: "An error occurred during registration. Please try again." },
        { status: 500 }
    );
}
}