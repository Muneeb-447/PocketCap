import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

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

        const normalizedEmail = credentials.email?.trim().toLowerCase();
        const user = await User.findOne({ email: normalizedEmail }).select("+password");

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

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image || "",
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === "credentials") {
        return true;
      }

      if (account?.provider === "google" || account?.provider === "github") {
        try {
          await dbConnect();
          const normalizedEmail = user.email?.trim().toLowerCase();
          const avatarUrl = user.image || profile?.avatar_url || profile?.picture || "";

          const existingUser = await User.findOne({ email: normalizedEmail });

          if (!existingUser) {
            const newUser = await User.create({
              name: user.name || profile?.name || "User",
              email: normalizedEmail,
              image: avatarUrl,
              isVerified: true,
              totalSavings: 0,
            });
            user.id = newUser._id.toString();
            user.image = newUser.image;
          } else {
            if (!existingUser.image && avatarUrl) {
              existingUser.image = avatarUrl;
              await existingUser.save();
            }
            user.id = existingUser._id.toString();
            user.image = existingUser.image || avatarUrl;
          }

          return true;
        } catch (error) {
          console.error("SignIn Callback Error:", error);
          return false;
        }
      }

      return true;
    },

    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.image = user.image;
        token.name = user.name;
        token.email = user.email;
      }

      if (trigger === "update" && session?.image) {
        token.image = session.image;
      }

      return token;
    },

    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.image = token.image;
        session.user.name = token.name;
        session.user.email = token.email;
      }
      return session;
    },
  },
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
});