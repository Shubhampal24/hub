import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { GAMES } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { MapPin, DollarSign, Gamepad2, Calendar, Building2, Trophy, ArrowLeft } from "lucide-react";
import Link from "next/link";
import ApplyButton from "./ApplyButton";

export default async function JobDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const supabase = await createClient();
    const { id } = await params;

    const { data: job } = await supabase
        .from("jobs")
        .select("*, org_profiles!org_id(org_name, country, website, description, logo_url), games!game_id(name, platform, genre)")
        .eq("id", id)
        .single();

    if (!job) notFound();

    const { data: { user } } = await supabase.auth.getUser();

    // Check if already applied
    let alreadyApplied = false;
    if (user) {
        const { data } = await supabase.from("applications")
            .select("id").eq("job_id", id).eq("player_id", user.id).single();
        alreadyApplied = !!data;
    }

    // Check if user is a player
    let isPlayer = false;
    if (user) {
        const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single();
        isPlayer = profile?.role === "player";
    }

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/jobs" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-400 transition-colors mb-6">
                    <ArrowLeft className="w-4 h-4" /> Back to Jobs
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main */}
                    <div className="lg:col-span-2 space-y-5">
                        {/* Job Header */}
                        <div className="glass-card p-6">
                            <div className="flex items-start gap-4 mb-5">
                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600/50 to-purple-700/50 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-xl shrink-0">
                                    {job.org_profiles?.org_name?.[0]?.toUpperCase() ?? "O"}
                                </div>
                                <div>
                                    <span className="badge text-[10px] text-green-400 bg-green-400/10 mb-2">Open</span>
                                    <h1 className="text-2xl font-bold text-white">{job.title}</h1>
                                    <p className="text-gray-400 mt-1">{job.org_profiles?.org_name}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3 mt-4">
                                {job.games?.name && (
                                    <div className="flex items-center gap-1.5 text-sm text-gray-300">
                                        <Gamepad2 className="w-4 h-4 text-indigo-400" />
                                        {job.games.name} · {job.games.platform}
                                    </div>
                                )}
                                {job.region && (
                                    <div className="flex items-center gap-1.5 text-sm text-gray-300">
                                        <MapPin className="w-4 h-4 text-green-400" />
                                        {job.region}
                                    </div>
                                )}
                                {job.salary_usd && (
                                    <div className="flex items-center gap-1.5 text-sm text-gray-300">
                                        <DollarSign className="w-4 h-4 text-yellow-400" />
                                        ${job.salary_usd.toLocaleString()}/month
                                    </div>
                                )}
                                <div className="flex items-center gap-1.5 text-sm text-gray-300">
                                    <Calendar className="w-4 h-4 text-blue-400" />
                                    Posted {formatDate(job.created_at)}
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="glass-card p-6">
                            <h2 className="font-semibold text-white mb-4">Job Description</h2>
                            <div className="text-gray-400 text-sm leading-relaxed whitespace-pre-wrap">
                                {job.description || "No description provided."}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-5">
                        {/* Apply Box */}
                        <div className="glass-card glow-border p-6 sticky top-24">
                            <h3 className="font-semibold text-white mb-4">Apply Now</h3>
                            {job.role_required && (
                                <div className="flex items-center gap-2 mb-2">
                                    <Trophy className="w-4 h-4 text-purple-400" />
                                    <span className="text-sm text-gray-300">Role: <span className="font-semibold text-white">{job.role_required}</span></span>
                                </div>
                            )}
                            {job.rank_required && (
                                <div className="flex items-center gap-2 mb-4">
                                    <Trophy className="w-4 h-4 text-yellow-400" />
                                    <span className="text-sm text-gray-300">Min Rank: <span className="font-semibold text-white">{job.rank_required}</span></span>
                                </div>
                            )}

                            <ApplyButton
                                jobId={id}
                                userId={user?.id ?? null}
                                isPlayer={isPlayer}
                                alreadyApplied={alreadyApplied}
                            />

                            {!user && (
                                <p className="text-xs text-gray-500 text-center mt-3">
                                    <Link href="/register?role=player" className="text-indigo-400 hover:text-indigo-300">Create a free player profile</Link> to apply
                                </p>
                            )}
                        </div>

                        {/* Org Info */}
                        <div className="glass-card p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <Building2 className="w-4 h-4 text-indigo-400" />
                                <h3 className="font-semibold text-white text-sm">About the Organization</h3>
                            </div>
                            <p className="text-sm text-gray-400 leading-relaxed">
                                {job.org_profiles?.description || "Organization profile coming soon."}
                            </p>
                            {job.org_profiles?.website && (
                                <a href={job.org_profiles.website} target="_blank" rel="noopener noreferrer"
                                    className="text-xs text-indigo-400 hover:text-indigo-300 mt-3 block">
                                    Visit Website →
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
