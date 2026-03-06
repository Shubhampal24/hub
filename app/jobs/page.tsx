import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Search, Briefcase, MapPin, DollarSign, Gamepad2 } from "lucide-react";
import { GAMES, REGIONS, IN_GAME_ROLES, JOB_STATUS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

interface SearchParams { game?: string; role?: string; region?: string; }

export default async function JobsPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const supabase = await createClient();
    const params = await searchParams;

    let query = supabase
        .from("jobs")
        .select("*, org_profiles!org_id(org_name, logo_url), games!game_id(name, platform)")
        .eq("status", "open");

    if (params.game) query = query.eq("game_id", params.game);
    if (params.role) query = query.ilike("role_required", `%${params.role}%`);
    if (params.region) query = query.eq("region", params.region);

    const { data: jobs } = await query.order("created_at", { ascending: false }).limit(50);

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Job Board</h1>
                    <p className="text-gray-400">{jobs?.length ?? 0} open roles from esports organizations worldwide</p>
                </div>

                {/* Filters */}
                <form method="GET" className="glass-card p-5 mb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        <div>
                            <label className="label">Game</label>
                            <select name="game" defaultValue={params.game ?? ""} className="input-field">
                                <option value="">All Games</option>
                                {GAMES.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="label">Role</label>
                            <select name="role" defaultValue={params.role ?? ""} className="input-field">
                                <option value="">All Roles</option>
                                {IN_GAME_ROLES.slice(0, 12).map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="label">Region</label>
                            <select name="region" defaultValue={params.region ?? ""} className="input-field">
                                <option value="">All Regions</option>
                                {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button type="submit" className="btn-primary w-full justify-center py-3">
                                <Search className="w-4 h-4" /> Filter
                            </button>
                        </div>
                    </div>
                </form>

                {/* Job List */}
                {jobs && jobs.length > 0 ? (
                    <div className="space-y-3">
                        {jobs.map((job: any) => (
                            <Link
                                key={job.id}
                                href={`/jobs/${job.id}`}
                                className="glass-card p-5 flex items-start sm:items-center justify-between gap-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all group block"
                            >
                                <div className="flex items-start sm:items-center gap-4 flex-1 min-w-0">
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600/50 to-purple-700/50 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-bold text-base shrink-0">
                                        {job.org_profiles?.org_name?.[0]?.toUpperCase() ?? "O"}
                                    </div>
                                    <div className="min-w-0">
                                        <h2 className="font-semibold text-white group-hover:text-indigo-300 transition-colors truncate">{job.title}</h2>
                                        <p className="text-sm text-gray-500 mt-0.5">{job.org_profiles?.org_name}</p>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {job.games?.name && (
                                                <span className="badge bg-indigo-500/15 text-indigo-300 text-[10px]">
                                                    <Gamepad2 className="w-3 h-3" /> {job.games.name}
                                                </span>
                                            )}
                                            <span className="badge bg-purple-500/15 text-purple-300 text-[10px]">{job.role_required}</span>
                                            {job.region && <span className="badge bg-blue-500/10 text-blue-400 text-[10px]"><MapPin className="w-3 h-3" /> {job.region}</span>}
                                            {job.salary_usd && <span className="badge bg-green-500/10 text-green-400 text-[10px]"><DollarSign className="w-3 h-3" /> ${job.salary_usd.toLocaleString()}/mo</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right shrink-0">
                                    <span className="badge text-[10px] text-green-400 bg-green-400/10">Open</span>
                                    <p className="text-[10px] text-gray-600 mt-1">{formatDate(job.created_at)}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <Briefcase className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-400 mb-2">No jobs found</h3>
                        <p className="text-gray-600 text-sm">Try adjusting filters or check back soon.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
