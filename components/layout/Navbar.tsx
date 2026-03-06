"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Gamepad2, Menu, X, ChevronDown, LogOut, User, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const pathname = usePathname();
    const supabase = createClient();
    const [user, setUser] = useState<any>(null);
    const [role, setRole] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            setUser(user);
            if (user) {
                const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
                setRole(data?.role ?? null);
            }
        };
        getUser();

        const { data: listener } = supabase.auth.onAuthStateChange((_e, session) => {
            setUser(session?.user ?? null);
            if (!session?.user) setRole(null);
        });
        return () => listener.subscription.unsubscribe();
    }, []);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        window.location.href = "/";
    };

    const dashboardHref = role === "org" ? "/org/dashboard" : role === "player" ? "/player/dashboard" : "/";

    const navLinks = [
        { href: "/jobs", label: "Browse Jobs" },
        { href: "/players", label: "Find Players" },
    ];

    return (
        <nav className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
            scrolled
                ? "bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-indigo-900/30 shadow-lg shadow-black/30"
                : "bg-transparent"
        )}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow">
                            <Gamepad2 className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-base gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                            ProAthlete Hub
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "nav-link px-4 py-2 rounded-lg text-sm font-medium",
                                    pathname === link.href && "text-indigo-400 bg-indigo-500/10"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Desktop Auth */}
                    <div className="hidden md:flex items-center gap-3">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium hover:bg-indigo-500/20 transition-all"
                                >
                                    <User className="w-4 h-4" />
                                    My Account
                                    <ChevronDown className={cn("w-3.5 h-3.5 transition-transform", dropdownOpen && "rotate-180")} />
                                </button>
                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-52 glass-card py-2 shadow-2xl">
                                        <Link
                                            href={dashboardHref}
                                            onClick={() => setDropdownOpen(false)}
                                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-indigo-500/10 transition-colors"
                                        >
                                            <LayoutDashboard className="w-4 h-4" /> Dashboard
                                        </Link>
                                        <Link
                                            href={role === "player" ? "/player/profile" : "/org/profile/edit"}
                                            onClick={() => setDropdownOpen(false)}
                                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-indigo-500/10 transition-colors"
                                        >
                                            <User className="w-4 h-4" /> My Profile
                                        </Link>
                                        <hr className="border-indigo-900/40 my-1" />
                                        <button
                                            onClick={handleSignOut}
                                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" /> Sign Out
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link href="/login" className="btn-secondary py-2 px-5 text-sm">Sign In</Link>
                                <Link href="/register" className="btn-primary py-2 px-5 text-sm">Join Free</Link>
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
                        onClick={() => setMobileOpen(!mobileOpen)}
                    >
                        {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileOpen && (
                <div className="md:hidden bg-[#0f0f1a]/95 backdrop-blur-xl border-b border-indigo-900/30 px-4 pb-4 pt-2 space-y-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-300 hover:text-white hover:bg-indigo-500/10"
                        >
                            {link.label}
                        </Link>
                    ))}
                    <hr className="border-indigo-900/30 my-2" />
                    {user ? (
                        <>
                            <Link href={dashboardHref} onClick={() => setMobileOpen(false)} className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-300 hover:bg-indigo-500/10">Dashboard</Link>
                            <button onClick={handleSignOut} className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10">Sign Out</button>
                        </>
                    ) : (
                        <div className="flex gap-3 pt-2">
                            <Link href="/login" className="flex-1 btn-secondary text-center py-2.5">Sign In</Link>
                            <Link href="/register" className="flex-1 btn-primary text-center py-2.5">Join Free</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
