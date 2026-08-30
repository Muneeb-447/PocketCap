// auth.config.ts
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const protectedRoutes = ["/dashboard", "/transaction", "/savingsgoals", "/settings", "/mywallet"];
      const authRoutes = ["/login", "/signup", "/verify", "/forgot-password" ];

      const isProtected = protectedRoutes.some((route) => nextUrl.pathname.startsWith(route));
      const isAuthPage = authRoutes.some((route) => nextUrl.pathname.startsWith(route));

      if (isProtected && !isLoggedIn) return false; // Redirects to /login
      if (isAuthPage && isLoggedIn) return Response.redirect(new URL("/dashboard", nextUrl));

      return true;
    },
  },
  providers: [], // Providers added in auth.ts
} satisfies NextAuthConfig;