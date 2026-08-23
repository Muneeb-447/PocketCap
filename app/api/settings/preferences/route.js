import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import { z } from "zod";

const preferencesSchema = z.object({
  currency: z.enum(["USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "CNY", "PKR", "INR", "BDT", "SGD", "HKD", "MYR", "IDR", "PHP", "THB", "KRW", "NZD", "AED", "SAR", "QAR", "KWD", "OMR", "BHD", "TRY", "BRL", "MXN", "ZAR", "EGP", "NGN"]).optional(),
  theme: z.enum(["light", "dark", "system"]).optional(),
  timezone: z.string().trim().refine((tz) => {
    try { Intl.DateTimeFormat(undefined, { timeZone: tz }); return true; } catch { return false; }
  }, { message: "Invalid timezone" }).optional(),
}).strict(); // .strict() blocks unwanted fields (Mass Assignment immune)

export async function PATCH(request) {
  try {
    const session = await auth();
    if (!session?.user?.email) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const rawBody = await request.json().catch(() => null);
    const parsed = preferencesSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json({ message: parsed.error.issues[0]?.message || "Invalid input" }, { status: 400 });
    }

    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ message: "No data provided" }, { status: 400 });
    }

    await dbConnect();
    const updatedUser = await User.findOneAndUpdate(
      { email: session.user.email },
      { $set: parsed.data },
      { returnDocument: "after" }
    ).select("currency theme timezone");

    if (!updatedUser) return NextResponse.json({ message: "User not found" }, { status: 404 });

    return NextResponse.json({ message: "Preferences updated", user: updatedUser });
  } catch (error) {
    console.error("Preferences error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}