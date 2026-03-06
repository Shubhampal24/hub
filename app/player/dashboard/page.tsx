import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
    User, Briefcase, Trophy, Clock, ArrowRight,
    Eye, CheckCircle, XCircle, Gamepad2, MapPin, Star
} from "lucide-react";
import { APP_STATUS, GAMES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export default async function PlayerDashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    // Fetch profile + player profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("*, player_profiles(*)")
        .eq("id", user.id)
        .single();

    const player = profile?.player_profiles;
    const gameName = GAMES.find((g) => g.id === player?.primary_game_id)?.name;

    // Applications
    const { data: applications } = await supabase
        .from("applications")
        .select("*, jobs(title, game_id, role_required, org_id, org_profiles(org_name))")
        .eq("player_id", user.id)
        .order("created_at", { ascending: false })
        .limit(5);

    // Open jobs feed (recent)
    const { data: recentJobs } = await supabase
        .from("jobs")
        .select("*, org_profiles(org_name)")
        .eq("status", "open")
        .eq("game_id", player?.primary_game_id ?? "valorant")
        .order("created_at", { ascending: false })
        .limit(4);

    const profileComplete = !!(player?.real_name && player?.primary_game_id && player?.rank && player?.bio);

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">Player Dashboard</h1>
                        <p className="text-gray-400 text-sm">Welcome back, <span className="text-indigo-400 font-semibold">@{profile?.username}</span></p>
                    </div>
                    <Link href="/player/profile/edit" className="btn-primary py-2.5 px-5 text-sm">
                        <User className="w-4 h-4" /> Edit Profile
                    </Link>
                </div>

                {/* Profile Completeness Banner */}
                {!profileComplete && (
                    <div className="glass-card border-yellow-500/30 bg-yellow-500/5 p-4 mb-6 flex items-center justify-between gap-4 flex-wrap">
                        <div className="flex items-center gap-3">
                            <Star className="w-5 h-5 text-yellow-400 shrink-0" />
                            <div>
                                <p className="text-sm font-semibold text-white">Complete your profile to get discovered</p>
                                <p className="text-xs text-gray-400 mt-0.5">Add your rank, game, bio, and real name to appear in search results.</p>
                            </div>
                        </div>
                        <Link href="/player/profile/edit" className="btn-secondary text-xs py-2 px-4 shrink-0">Complete Profile</Link>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Left Col */}
                    <div className="lg:col-span-1 space-y-5">
                        {/* Profile Card */}
                        <div className="glass-card p-6">
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                                    {profile?.username?.[0]?.toUpperCase()}
                                </div>
                                <div>
                                    <p className="font-bold text-white">{player?.real_name || profile?.username}</p>
                                    <p className="text-sm text-gray-400">@{profile?.username}</p>
                                </div>
                            </div>
                            <div className="space-y-2.5 text-sm">
                                {gameName && (
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <Gamepad2 className="w-4 h-4 text-indigo-400" />
                                        <span>{gameName}</span>
                                        {player?.rank && <span className="badge bg-indigo-500/20 text-indigo-300">{player.rank}</span>}
                                    </div>
                                )}
                                {player?.in_game_role && (
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <Trophy className="w-4 h-4 text-yellow-400" />
                                        <span>{player.in_game_role}</span>
                                    </div>
                                )}
                                {player?.country && (
                                    <div className="flex items-center gap-2 text-gray-300">
                                        <MapPin className="w-4 h-4 text-green-400" />
                                        <span>{player.country}</span>
                                    </div>
                                )}
                            </div>
                            <div className="mt-5 pt-4 border-t border-indigo-900/30 flex items-center justify-between">
                                <span className={`badge text-xs ${player?.is_looking ? "text-green-400 bg-green-400/10" : "text-gray-500 bg-gray-500/10"}`}>
                                    {player?.is_looking ? "Open to Offers" : "Not Looking"}
                                </span>
                                <Link href="/player/profile" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                                    View Public <ArrowRight className="w-3 h-3" />
                                </Link>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="glass-card p-5">
                            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Stats</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { label: "Applications", value: applications?.length ?? 0, icon: Briefcase, color: "text-indigo-400" },
                                    { label: "Shortlisted", value: applications?.filter(a => a.status === "shortlisted").length ?? 0, icon: CheckCircle, color: "text-green-400" },
                                    { label: "Pending", value: applications?.filter(a => a.status === "pending").length ?? 0, icon: Clock, color: "text-yellow-400" },
                                    { label: "Profile Views", value: "—", icon: Eye, color: "text-purple-400" },
                                ].map((stat) => (
                                    <div key={stat.label} className="bg-white/3 rounded-xl p-3 text-center">
                                        <stat.icon className={`w-5 h-5 mx-auto mb-1.5 ${stat.color}`} />
                                        <p className="text-lg font-bold text-white">{stat.value}</p>
                                        <p className="text-[10px] text-gray-500">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Col */}
                    <div className="lg:col-span-2 space-y-5">
                        {/* Recent Applications */}
                        <div className="glass-card p-6">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-semibold text-white">Recent Applications</h2>
                                <Link href="/jobs" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                                    Browse Jobs <ArrowRight className="w-3 h-3" />
                                </Link>
                            </div>
                            {applications && applications.length > 0 ? (
                                <div className="space-y-3">
                                    {applications.map((app: any) => {
                                        const statusInfo = APP_STATUS[app.status as keyof typeof APP_STATUS];
                                        return (
                                            <div key={app.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-indigo-900/20 hover:border-indigo-500/30 transition-colors">
                                                <div>
                                                    <p className="text-sm font-semibold text-white">{app.jobs?.title}</p>
                                                    <p className="text-xs text-gray-500 mt-0.5">
                                                        {app.jobs?.org_profiles?.org_name} · {GAMES.find(g => g.id === app.jobs?.game_id)?.name}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <span className={`badge text-xs ${statusInfo?.color}`}>{statusInfo?.label}</span>
                                                    <p className="text-[10px] text-gray-600 mt-1">{formatDate(app.created_at)}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <Briefcase className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm">No applications yet</p>
                                    <Link href="/jobs" className="btn-primary text-xs py-2 px-4 mt-4 inline-flex">Browse Open Roles</Link>
                                </div>
                            )}
                        </div>

                        {/* Recommended Jobs */}
                        <div className="glass-card p-6">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-semibold text-white">Jobs For You</h2>
                                <Link href="/jobs" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                                    See all <ArrowRight className="w-3 h-3" />
                                </Link>
                            </div>
                            {recentJobs && recentJobs.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {recentJobs.map((job: any) => (
                                        <Link
                                            key={job.id}
                                            href={`/jobs/${job.id}`}
                                            className="p-4 rounded-xl bg-white/3 border border-indigo-900/20 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group"
                                        >
                                            <p className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">{job.title}</p>
                                            <p className="text-xs text-gray-500 mt-1">{job.org_profiles?.org_name}</p>
                                            <div className="flex gap-2 mt-3">
                                                <span className="badge bg-indigo-500/15 text-indigo-300 text-[10px]">{job.role_required}</span>
                                                {job.region && <span className="badge bg-blue-500/10 text-blue-400 text-[10px]">{job.region}</span>}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-gray-500 text-sm text-center py-6">
                                    No open jobs for your game yet — check back soon!
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
