"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Gamepad2, Mail, Lock, User, Eye, EyeOff, Loader2, AlertCircle, Gamepad, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Role = "player" | "org";

function RegisterForm() {
    const router = useRouter();
    const params = useSearchParams();
    const supabase = createClient();

    const defaultRole = (params.get("role") as Role) || "player";
    const [role, setRole] = useState<Role>(defaultRole);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    async function handleRegister(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        setLoading(true);

        const { data: authData, error: authError } = await supabase.auth.signUp({
            email,
            password,
            options: { data: { username, role } },
        });

        if (authError) {
            setError(authError.message);
            setLoading(false);
            return;
        }

        // Profile rows are created automatically by a DB trigger (handle_new_user)
        // when the auth user is confirmed — no client-side upsert needed.
        setSuccess(true);
        setLoading(false);
    }

    if (success) {
        return (
            <div className="text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5" style={{ background: "rgba(34,197,94,0.2)", border: "1px solid rgba(34,197,94,0.3)" }}>
                    <span className="text-2xl">🎮</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">You&apos;re in!</h2>
                <p className="text-sm mb-6" style={{ color: "#8b8bab" }}>
                    Check your email to confirm your account, then sign in.
                </p>
                <Link href="/login" className="btn-primary w-full justify-center py-3">Go to Login</Link>
            </div>
        );
    }

    return (
        <>
            {/* Role Selector */}
            <div className="mb-6">
                <label className="label">I am a...</label>
                <div className="grid grid-cols-2 gap-3">
                    {(["player", "org"] as Role[]).map((r) => (
                        <button
                            key={r}
                            type="button"
                            onClick={() => setRole(r)}
                            className={cn(
                                "flex flex-col items-center gap-2 p-4 rounded-xl transition-all text-sm font-medium",
                                role === r
                                    ? "text-white"
                                    : "text-gray-400 hover:text-white"
                            )}
                            style={{
                                border: `2px solid ${role === r ? "#6366f1" : "rgba(99,102,241,0.25)"}`,
                                background: role === r ? "rgba(99,102,241,0.15)" : "transparent",
                            }}
                        >
                            {r === "player" ? <Gamepad className="w-6 h-6" /> : <Building2 className="w-6 h-6" />}
                            {r === "player" ? "Player / Athlete" : "Organization / Team"}
                        </button>
                    ))}
                </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
                <div>
                    <label className="label">{role === "org" ? "Organization Name" : "Username / Gamertag"}</label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder={role === "org" ? "Team Liquid" : "s1mple"}
                            required
                            minLength={3}
                            maxLength={30}
                            className="input-field"
                            style={{ paddingLeft: "2.75rem" }}
                        />
                    </div>
                </div>

                <div>
                    <label className="label">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            id="reg-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            className="input-field"
                            style={{ paddingLeft: "2.75rem" }}
                        />
                    </div>
                </div>

                <div>
                    <label className="label">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                            id="reg-password"
                            type={showPass ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Min 8 characters"
                            required
                            minLength={8}
                            className="input-field"
                            style={{ paddingLeft: "2.75rem", paddingRight: "2.75rem" }}
                        />
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300">
                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-red-400 text-sm" style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)" }}>
                        <AlertCircle className="w-4 h-4 shrink-0" /> {error}
                    </div>
                )}

                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5 mt-2">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Create Account"}
                </button>

                <p className="text-center text-xs mt-2" style={{ color: "#6b6b8a" }}>
                    By signing up you agree to our Terms of Service.
                </p>
            </form>
        </>
    );
}

export default function RegisterPage() {
    return (
        <div className="hero-bg grid-pattern min-h-screen flex items-center justify-center pt-16 px-4 py-12">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ background: "#4f46e5", boxShadow: "0 0 20px rgba(99,102,241,0.3)" }}>
                            <Gamepad2 className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>ProAthlete Hub</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white">Create your account</h1>
                    <p className="text-sm mt-1" style={{ color: "#8b8bab" }}>Free forever. No credit card required.</p>
                </div>

                <div className="glass-card glow-border p-8">
                    <Suspense fallback={<div className="text-center text-gray-400 py-4"><Loader2 className="w-5 h-5 animate-spin mx-auto" /></div>}>
                        <RegisterForm />
                    </Suspense>
                </div>

                <p className="text-center text-sm mt-5" style={{ color: "#8b8bab" }}>
                    Already have an account?{" "}
                    <Link href="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">Sign in</Link>
                </p>
            </div>
        </div>
    );
}
