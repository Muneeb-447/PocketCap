// auth.js (At the root of your project)
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        await dbConnect();
        
        const user = await User.findOne({ email: credentials.email }).select('+password');
        if (!user) {
  throw new Error("Invalid email or password");
}

        const isPasswordValid = bcrypt.compare(credentials.password, user.password);
        if (!isPasswordValid) throw new Error("Invalid password.");

        if (!user.isVerified) {
  // If they aren't verified, we kick them out with a specific error message
  throw new Error("unverified"); 
}

        return { id: user._id.toString(), email: user.email, name: user.name };
      }
    })
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
});