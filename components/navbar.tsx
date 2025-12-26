"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

interface NavbarProps {
    user?: {
        firstName: string;
        email: string;
    } | null;
}

export function Navbar({ user }: NavbarProps) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.refresh();
    };

    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="font-serif text-2xl font-bold text-primary tracking-tight">
                    TeawThaiKub
                </Link>

                {/* Navigation Links (Desktop) */}
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/" className="hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="#services" className="hover:text-primary transition-colors">
                        Services
                    </Link>
                    <Link href="#about" className="hover:text-primary transition-colors">
                        About Us
                    </Link>
                    <Link href="#contact" className="hover:text-primary transition-colors">
                        Contact
                    </Link>
                </nav>

                {/* Auth Buttons / User Menu */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium text-foreground flex items-center gap-2">
                                <User className="h-4 w-4" />
                                Hi, {user.firstName}
                            </span>
                            <Button variant="ghost" onClick={handleLogout} className="text-muted-foreground hover:text-destructive">
                                Sign Out
                            </Button>
                        </div>
                    ) : (
                        <>
                            <Button variant="ghost" asChild className="hidden sm:inline-flex">
                                <Link href="/signin">Sign In</Link>
                            </Button>
                            <Button asChild>
                                <Link href="/signup">Sign Up</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
