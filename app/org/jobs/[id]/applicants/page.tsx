import { createClient } from "@/lib/supabase/server";
import { notFound, redirect } from "next/navigation";
import { GAMES, APP_STATUS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { MapPin, Gamepad2, Trophy, CheckCircle, XCircle, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";
import UpdateStatusButton from "./UpdateStatusButton";

export default async function ApplicantsPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const supabase = await createClient();
    const { id } = await params;
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    // Verify this org owns the job
    const { data: job } = await supabase.from("jobs").select("*").eq("id", id).eq("org_id", user.id).single();
    if (!job) notFound();

    const { data: applications } = await supabase
        .from("applications")
        .select("*, profiles!player_id(username, avatar_url), player_profiles!player_id(real_name, primary_game_id, rank, in_game_role, country, bio, social_links)")
        .eq("job_id", id)
        .order("created_at", { ascending: false });

    const counts = {
        total: applications?.length ?? 0,
        pending: applications?.filter(a => a.status === "pending").length ?? 0,
        shortlisted: applications?.filter(a => a.status === "shortlisted").length ?? 0,
        rejected: applications?.filter(a => a.status === "rejected").length ?? 0,
    };

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/org/dashboard" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors mb-6">
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Link>

                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{job.title} — Applicants</h1>
                    <p className="text-gray-400 text-sm">{GAMES.find(g => g.id === job.game_id)?.name} · {job.role_required}</p>
                </div>

                {/* Summary Counts */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Total", value: counts.total, color: "text-indigo-400" },
                        { label: "Pending", value: counts.pending, color: "text-yellow-400" },
                        { label: "Shortlisted", value: counts.shortlisted, color: "text-green-400" },
                        { label: "Rejected", value: counts.rejected, color: "text-red-400" },
                    ].map((s) => (
                        <div key={s.label} className="glass-card p-4 text-center">
                            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                            <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* Applicant Cards */}
                {applications && applications.length > 0 ? (
                    <div className="space-y-4">
                        {applications.map((app: any) => {
                            const player = app.player_profiles;
                            const profile = app.profiles;
                            const statusInfo = APP_STATUS[app.status as keyof typeof APP_STATUS];

                            return (
                                <div key={app.id} className="glass-card p-5">
                                    <div className="flex items-start justify-between gap-4 flex-wrap">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                                                {(profile?.username?.[0] ?? "?").toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-bold text-white">{player?.real_name || profile?.username}</p>
                                                <p className="text-xs text-gray-500">@{profile?.username} · Applied {formatDate(app.created_at)}</p>
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {player?.primary_game_id && (
                                                        <span className="badge bg-indigo-500/15 text-indigo-300 text-[10px]">
                                                            <Gamepad2 className="w-3 h-3" /> {GAMES.find(g => g.id === player.primary_game_id)?.name}
                                                        </span>
                                                    )}
                                                    {player?.rank && <span className="badge bg-yellow-500/10 text-yellow-400 text-[10px]"><Trophy className="w-3 h-3" /> {player.rank}</span>}
                                                    {player?.in_game_role && <span className="badge bg-purple-500/10 text-purple-400 text-[10px]">{player.in_game_role}</span>}
                                                    {player?.country && <span className="badge bg-green-500/10 text-green-400 text-[10px]"><MapPin className="w-3 h-3" /> {player.country}</span>}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end gap-3">
                                            <span className={`badge text-xs ${statusInfo?.color}`}>{statusInfo?.label}</span>
                                            <div className="flex gap-2">
                                                <UpdateStatusButton appId={app.id} currentStatus={app.status} newStatus="shortlisted"
                                                    label="Shortlist" icon="check" />
                                                <UpdateStatusButton appId={app.id} currentStatus={app.status} newStatus="rejected"
                                                    label="Reject" icon="x" />
                                            </div>
                                        </div>
                                    </div>

                                    {app.cover_letter && (
                                        <div className="mt-4 pt-4 border-t border-indigo-900/20">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Cover Letter</p>
                                            <p className="text-sm text-gray-300 leading-relaxed">{app.cover_letter}</p>
                                        </div>
                                    )}

                                    {player?.bio && (
                                        <div className="mt-3">
                                            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Bio</p>
                                            <p className="text-sm text-gray-400 leading-relaxed line-clamp-2">{player.bio}</p>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="text-center py-20 glass-card">
                        <Clock className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                        <p className="text-gray-400 font-semibold mb-1">No applications yet</p>
                        <p className="text-gray-600 text-sm">Share your job posting to attract players.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
