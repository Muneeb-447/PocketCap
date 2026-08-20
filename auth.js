
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google"; // NEW
import GitHub from "next-auth/providers/github"; // NEW

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
    Credentials({
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        await dbConnect();

        const user = await User.findOne({ email: credentials.email }).select('+password');

        if (!user) {
          throw new Error("User not found! Sign up to create an account.");
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordValid) {
          throw new Error("Invalid password");
        }

        if (!user.isVerified) {
          throw new Error("User not verified");
        }

        return { id: user._id.toString(), email: user.email, name: user.name };
      }
    })
  ],
  callbacks: {
    async signIn({ user, account }) {
     
      if (account?.provider === "credentials") {
        return true;
      }
      if (account.provider === 'google' || account.provider === 'github') {
        try {
          await dbConnect()

          const existingUser = await User.findOne({ email: user.email })
          if (!existingUser) {
            // Create a new user in MongoDB!
            await User.create({
              name: user.name,
              email: user.email,
              isVerified: true, // Google/GitHub already verified their email for us!
              totalSavings: 0
            });
          }
            return true
          }
           catch (error) {
            return false
          }
        }
        return true
      }
      },
    session: { strategy: "jwt" },
    pages: { signIn: "/login" },
  });