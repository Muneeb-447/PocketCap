"use client"
import React from 'react'
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

const Logout = () => {
    return (
        <>
            <Button
                variant="outline"
                // signOut automatically destroys the cookie and redirects
                onClick={() => signOut({ callbackUrl: "/login" })}
                className="rounded-xl border-zinc-200 text-zinc-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
            >

                Sign Out
            </Button>
        </>
    )
}

export default Logout
