import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import Income from "@/models/Income"; // Adjust this import if your model is named differently
import User from "@/models/User";

export async function DELETE( request ,{ params }) {

    try {

        const session = await auth();
        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        const { id } = await params

        
        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const deletedIncome = await Income.findOneAndDelete({ _id: id, user: dbUser._id });

        if (!deletedIncome) {
            return NextResponse.json({ message: "Income source not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Successfully deleted" }, { status: 200 });

    }
    catch (error) {
        console.error("Delete Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}

export async function PUT(request, { params }) {

    try {

        const session = await auth()

        if (!session?.user?.email) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        await dbConnect();

        const body = await request.json()
        const { id } = await params
        const { name, amount } = body

        console.log(id)

        const dbUser = await User.findOne({ email: session.user.email });
        if (!dbUser) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        

        const updatedIncome = await Income.findOneAndUpdate(
            { _id: id, user: dbUser._id },
            {
                name: name,
                amount: Number(amount)
            },
            { new: true, runValidators: true } // "new: true" returns the updated data, not the old data
        );
        if (!updatedIncome) {
            return NextResponse.json({ message: "Income source not found" }, { status: 404 });
        }

        return NextResponse.json({ message: "Successfully updated", income: updatedIncome }, { status: 200 });
    }
    catch (error) {
        console.error("Update Error:", error);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }

}