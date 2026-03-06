"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { GAMES, IN_GAME_ROLES, RANKS_BY_GAME, COUNTRIES } from "@/lib/constants";
import { Loader2, Save, Upload, X, Link2 } from "lucide-react";

export default function PlayerProfileEditPage() {
    const router = useRouter();
    const supabase = createClient();

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [form, setForm] = useState({
        username: "",
        real_name: "",
        country: "",
        primary_game_id: "",
        in_game_role: "",
        rank: "",
        bio: "",
        is_looking: true,
        social_links: { twitter: "", twitch: "", youtube: "", faceit: "" },
        highlight_urls: [] as string[],
    });

    useEffect(() => {
        const load = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) { router.push("/login"); return; }

            const { data: profile } = await supabase.from("profiles").select("username").eq("id", user.id).single();
            const { data: player } = await supabase.from("player_profiles").select("*").eq("id", user.id).single();

            setForm({
                username: profile?.username || "",
                real_name: player?.real_name || "",
                country: player?.country || "",
                primary_game_id: player?.primary_game_id || "",
                in_game_role: player?.in_game_role || "",
                rank: player?.rank || "",
                bio: player?.bio || "",
                is_looking: player?.is_looking ?? true,
                social_links: player?.social_links || { twitter: "", twitch: "", youtube: "", faceit: "" },
                highlight_urls: player?.highlight_urls || [],
            });
            setLoading(false);
        };
        load();
    }, []);

    const ranks = form.primary_game_id
        ? (RANKS_BY_GAME[form.primary_game_id] ?? RANKS_BY_GAME.default)
        : RANKS_BY_GAME.default;

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setSaving(true); setError(""); setSuccess(false);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;

        const [{ error: e1 }, { error: e2 }] = await Promise.all([
            supabase.from("profiles").update({ username: form.username }).eq("id", user.id),
            supabase.from("player_profiles").upsert({
                id: user.id,
                real_name: form.real_name,
                country: form.country,
                primary_game_id: form.primary_game_id,
                in_game_role: form.in_game_role,
                rank: form.rank,
                bio: form.bio,
                is_looking: form.is_looking,
                social_links: form.social_links,
                highlight_urls: form.highlight_urls,
                updated_at: new Date().toISOString(),
            }),
        ]);

        if (e1 || e2) setError((e1 || e2)?.message ?? "Error saving");
        else setSuccess(true);
        setSaving(false);
    }

    async function handleVideoUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const path = `${user.id}/${Date.now()}_${file.name}`;
        const { error: upErr } = await supabase.storage.from("highlights").upload(path, file, { upsert: true });
        if (!upErr) {
            const { data } = supabase.storage.from("highlights").getPublicUrl(path);
            setForm(f => ({ ...f, highlight_urls: [...f.highlight_urls, data.publicUrl] }));
        }
        setUploading(false);
    }

    function removeHighlight(url: string) {
        setForm(f => ({ ...f, highlight_urls: f.highlight_urls.filter(u => u !== url) }));
    }

    if (loading) return (
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-1">Edit Player Profile</h1>
                    <p className="text-gray-400 text-sm">This is what organizations see when they find you.</p>
                </div>

                <form onSubmit={handleSave} className="space-y-6">
                    {/* Basic Info */}
                    <div className="glass-card p-6 space-y-5">
                        <h2 className="font-semibold text-white">Basic Info</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="label">Gamertag / Username</label>
                                <input value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
                                    placeholder="ProSniper99" className="input-field" required />
                            </div>
                            <div>
                                <label className="label">Real Name (optional)</label>
                                <input value={form.real_name} onChange={e => setForm(f => ({ ...f, real_name: e.target.value }))}
                                    placeholder="Alex Johnson" className="input-field" />
                            </div>
                        </div>

                        <div>
                            <label className="label">Country</label>
                            <select value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} className="input-field">
                                <option value="">Select country</option>
                                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>

                        <div>
                            <label className="label">Bio</label>
                            <textarea value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))}
                                rows={3} placeholder="Tell organizations about yourself, your playstyle, achievements..." className="input-field" />
                        </div>

                        <div className="flex items-center gap-3 p-4 rounded-xl bg-white/3 border border-indigo-900/20">
                            <input type="checkbox" id="is_looking" checked={form.is_looking}
                                onChange={e => setForm(f => ({ ...f, is_looking: e.target.checked }))}
                                className="w-4 h-4 accent-indigo-500" />
                            <label htmlFor="is_looking" className="text-sm text-white cursor-pointer">
                                I&apos;m open to job offers · <span className="text-gray-400 font-normal">Appear in player search results</span>
                            </label>
                        </div>
                    </div>

                    {/* Esports Info */}
                    <div className="glass-card p-6 space-y-5">
                        <h2 className="font-semibold text-white">Esports Profile</h2>

                        <div>
                            <label className="label">Primary Game</label>
                            <select value={form.primary_game_id}
                                onChange={e => setForm(f => ({ ...f, primary_game_id: e.target.value, rank: "" }))}
                                className="input-field">
                                <option value="">Select your main game</option>
                                {GAMES.map(g => <option key={g.id} value={g.id}>{g.name} ({g.platform})</option>)}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="label">In-Game Role</label>
                                <select value={form.in_game_role} onChange={e => setForm(f => ({ ...f, in_game_role: e.target.value }))} className="input-field">
                                    <option value="">Select role</option>
                                    {IN_GAME_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="label">Current Rank</label>
                                <select value={form.rank} onChange={e => setForm(f => ({ ...f, rank: e.target.value }))} className="input-field">
                                    <option value="">Select rank</option>
                                    {ranks.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Highlights */}
                    <div className="glass-card p-6 space-y-4">
                        <h2 className="font-semibold text-white">Gameplay Highlights</h2>
                        <p className="text-xs text-gray-500">Upload gameplay clips (MP4/WebM, max 200 MB each). Stored securely.</p>
                        <label className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-dashed border-indigo-500/30 hover:border-indigo-500/60 cursor-pointer transition-colors">
                            {uploading ? <Loader2 className="w-4 h-4 animate-spin text-indigo-400" /> : <Upload className="w-4 h-4 text-indigo-400" />}
                            <span className="text-sm text-gray-400">{uploading ? "Uploading..." : "Click to upload highlight video"}</span>
                            <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} disabled={uploading} />
                        </label>
                        {form.highlight_urls.length > 0 && (
                            <div className="space-y-2">
                                {form.highlight_urls.map((url, i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-indigo-900/20">
                                        <Link2 className="w-4 h-4 text-indigo-400 shrink-0" />
                                        <span className="text-xs text-gray-400 truncate flex-1">{url}</span>
                                        <button type="button" onClick={() => removeHighlight(url)} className="text-red-400 hover:text-red-300">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Social Links */}
                    <div className="glass-card p-6 space-y-4">
                        <h2 className="font-semibold text-white">Social Links</h2>
                        {[
                            { key: "twitter", label: "Twitter / X", placeholder: "https://x.com/yourhandle" },
                            { key: "twitch", label: "Twitch", placeholder: "https://twitch.tv/yourname" },
                            { key: "youtube", label: "YouTube", placeholder: "https://youtube.com/@yourchannel" },
                            { key: "faceit", label: "FACEIT", placeholder: "https://faceit.com/en/players/yourname" },
                        ].map(({ key, label, placeholder }) => (
                            <div key={key}>
                                <label className="label">{label}</label>
                                <input
                                    type="url"
                                    value={(form.social_links as any)[key]}
                                    onChange={e => setForm(f => ({ ...f, social_links: { ...f.social_links, [key]: e.target.value } }))}
                                    placeholder={placeholder}
                                    className="input-field"
                                />
                            </div>
                        ))}
                    </div>

                    {error && <p className="text-red-400 text-sm">{error}</p>}
                    {success && (
                        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
                            ✓ Profile saved successfully!
                        </div>
                    )}

                    <div className="flex gap-3">
                        <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center py-3.5">
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Save className="w-4 h-4" /> Save Profile</>}
                        </button>
                        <button type="button" onClick={() => router.push("/player/dashboard")} className="btn-secondary px-5 py-3.5">
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
