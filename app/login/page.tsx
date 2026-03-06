"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Gamepad2, Mail, Lock, Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";

function LoginForm() {
    const router = useRouter();
    const params = useSearchParams();
    const supabase = createClient();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const redirectTo = params.get("redirectTo") || null;

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
            const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
            if (redirectTo) {
                router.push(redirectTo);
            } else if (profile?.role === "org") {
                router.push("/org/dashboard");
            } else {
                router.push("/player/dashboard");
            }
        }
        router.refresh();
    }

    return (
        <form onSubmit={handleLogin} className="space-y-5">
            <div>
                <label className="label">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="input-field pl-11"
                    />
                </div>
            </div>

            <div>
                <label className="label">Password</label>
                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                        id="password"
                        type={showPass ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        required
                        className="input-field pl-11 pr-11"
                        style={{ paddingLeft: "2.75rem", paddingRight: "2.75rem" }}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPass(!showPass)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                        {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                </div>
            </div>

            {error && (
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-red-400 text-sm" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Sign In"}
            </button>
        </form>
    );
}

export default function LoginPage() {
    return (
        <div className="hero-bg grid-pattern min-h-screen flex items-center justify-center pt-16 px-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "#4f46e5", boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
                            <Gamepad2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>ProAthlete Hub</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white">Welcome back</h1>
                    <p className="text-sm mt-1" style={{ color: "#8b8bab" }}>Sign in to your account</p>
                </div>

                <div className="glass-card glow-border p-8">
                    <Suspense fallback={<div className="text-center text-gray-400 py-4"><Loader2 className="w-5 h-5 animate-spin mx-auto" /></div>}>
                        <LoginForm />
                    </Suspense>
                </div>

                <p className="text-center text-sm mt-5" style={{ color: "#8b8bab" }}>
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="text-indigo-400 hover:text-indigo-300 font-medium">
                        Create one free
                    </Link>
                </p>
            </div>
        </div>
    );
}
