"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { GAMES, REGIONS, IN_GAME_ROLES, RANKS_BY_GAME } from "@/lib/constants";
import { Loader2, Save } from "lucide-react";

export default function NewJobPage() {
    const router = useRouter();
    const supabase = createClient();
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [form, setForm] = useState({
        title: "",
        game_id: "",
        role_required: "",
        rank_required: "",
        region: "",
        salary_usd: "",
        description: "",
    });

    const ranks = form.game_id ? (RANKS_BY_GAME[form.game_id] ?? RANKS_BY_GAME.default) : RANKS_BY_GAME.default;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true); setError("");
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) { router.push("/login"); return; }

        const { error: err } = await supabase.from("jobs").insert({
            org_id: user.id,
            title: form.title,
            game_id: form.game_id,
            role_required: form.role_required,
            rank_required: form.rank_required || null,
            region: form.region || null,
            salary_usd: form.salary_usd ? parseInt(form.salary_usd) : null,
            description: form.description,
            status: "open",
        });

        if (err) { setError(err.message); setSaving(false); return; }
        router.push("/org/dashboard");
    }

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1">Post a Job</h1>
                    <p className="text-gray-400 text-sm">Find your next star player. Free, fast, and targeted.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="glass-card p-6 space-y-5">
                        <div>
                            <label className="label">Job Title</label>
                            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                                placeholder="e.g. Professional Valorant Duelist" required className="input-field" />
                        </div>

                        <div>
                            <label className="label">Game</label>
                            <select value={form.game_id}
                                onChange={e => setForm(f => ({ ...f, game_id: e.target.value, rank_required: "" }))}
                                required className="input-field">
                                <option value="">Select game</option>
                                {GAMES.map(g => <option key={g.id} value={g.id}>{g.name} ({g.platform})</option>)}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Role Required</label>
                                <select value={form.role_required} onChange={e => setForm(f => ({ ...f, role_required: e.target.value }))} required className="input-field">
                                    <option value="">Select role</option>
                                    {IN_GAME_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="label">Minimum Rank (optional)</label>
                                <select value={form.rank_required} onChange={e => setForm(f => ({ ...f, rank_required: e.target.value }))} className="input-field">
                                    <option value="">Any rank</option>
                                    {ranks.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Region</label>
                                <select value={form.region} onChange={e => setForm(f => ({ ...f, region: e.target.value }))} className="input-field">
                                    <option value="">Any / Global</option>
                                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="label">Monthly Salary (USD, optional)</label>
                                <input type="number" value={form.salary_usd} onChange={e => setForm(f => ({ ...f, salary_usd: e.target.value }))}
                                    placeholder="e.g. 3000" min={0} className="input-field" />
                            </div>
                        </div>

                        <div>
                            <label className="label">Job Description</label>
                            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                                rows={5} placeholder="Describe the role, requirements, expectations, tryout process..." className="input-field" required />
                        </div>
                    </div>

                    {error && <p className="text-red-400 text-sm px-1">{error}</p>}

                    <div className="flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center py-3.5">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Post Job</>}
                        </button>
                        <button type="button" onClick={() => router.push("/org/dashboard")} className="btn-secondary px-5 py-3.5">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
