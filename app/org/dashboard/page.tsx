import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
    Plus, Users, Briefcase, Eye, ArrowRight,
    Clock, CheckCircle, XCircle, TrendingUp
} from "lucide-react";
import { APP_STATUS, GAMES, JOB_STATUS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

export default async function OrgDashboardPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { data: profile } = await supabase
        .from("profiles")
        .select("*, org_profiles(*)")
        .eq("id", user.id)
        .single();

    const org = profile?.org_profiles;

    // Fetch jobs by this org with applicant count
    const { data: jobs } = await supabase
        .from("jobs")
        .select("*, applications(count)")
        .eq("org_id", user.id)
        .order("created_at", { ascending: false });

    // Recent applicants across all jobs
    const jobIds = jobs?.map((j: any) => j.id) ?? [];
    let recentApps: any[] = [];
    if (jobIds.length > 0) {
        const { data } = await supabase
            .from("applications")
            .select("*, jobs(title), profiles!player_id(username), player_profiles!player_id(real_name, primary_game_id, rank, in_game_role, country)")
            .in("job_id", jobIds)
            .order("created_at", { ascending: false })
            .limit(6);
        recentApps = data ?? [];
    }

    const totalApps = jobs?.reduce((sum: number, j: any) => sum + (j.applications?.[0]?.count ?? 0), 0) ?? 0;
    const openJobs = jobs?.filter((j: any) => j.status === "open").length ?? 0;

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="flex items-start justify-between mb-8 flex-wrap gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">{org?.org_name ?? "Organization"} Dashboard</h1>
                        <p className="text-sm text-gray-400">Manage jobs and discover talent</p>
                    </div>
                    <Link href="/org/jobs/new" className="btn-primary py-2.5 px-5 text-sm">
                        <Plus className="w-4 h-4" /> Post a Job
                    </Link>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Open Jobs", value: openJobs, icon: Briefcase, color: "text-indigo-400 bg-indigo-400/10" },
                        { label: "Total Applicants", value: totalApps, icon: Users, color: "text-blue-400 bg-blue-400/10" },
                        { label: "Shortlisted", value: recentApps.filter(a => a.status === "shortlisted").length, icon: CheckCircle, color: "text-green-400 bg-green-400/10" },
                        { label: "Pending Review", value: recentApps.filter(a => a.status === "pending").length, icon: Clock, color: "text-yellow-400 bg-yellow-400/10" },
                    ].map((stat) => (
                        <div key={stat.label} className="glass-card p-5">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                                <stat.icon className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold text-white">{stat.value}</p>
                            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* Posted Jobs */}
                    <div className="lg:col-span-2">
                        <div className="glass-card p-6">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-semibold text-white">Posted Jobs</h2>
                                <Link href="/org/jobs/new" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1">
                                    <Plus className="w-3 h-3" /> New Job
                                </Link>
                            </div>
                            {jobs && jobs.length > 0 ? (
                                <div className="space-y-3">
                                    {jobs.map((job: any) => {
                                        const statusInfo = JOB_STATUS[job.status as keyof typeof JOB_STATUS];
                                        const appCount = job.applications?.[0]?.count ?? 0;
                                        return (
                                            <div key={job.id} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-indigo-900/20 hover:border-indigo-500/30 transition-colors">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <p className="text-sm font-semibold text-white truncate">{job.title}</p>
                                                        <span className={`badge text-[10px] shrink-0 ${statusInfo?.color}`}>{statusInfo?.label}</span>
                                                    </div>
                                                    <p className="text-xs text-gray-500">
                                                        {GAMES.find(g => g.id === job.game_id)?.name} · {job.role_required} · {formatDate(job.created_at)}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3 ml-4 shrink-0">
                                                    <div className="text-center">
                                                        <p className="text-sm font-bold text-white">{appCount}</p>
                                                        <p className="text-[10px] text-gray-500">Applicants</p>
                                                    </div>
                                                    <Link
                                                        href={`/org/jobs/${job.id}/applicants`}
                                                        className="p-2 rounded-lg text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all"
                                                        title="View Applicants"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </Link>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <Briefcase className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm mb-4">No jobs posted yet</p>
                                    <Link href="/org/jobs/new" className="btn-primary text-xs py-2 px-4 inline-flex">Post Your First Job</Link>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Applicants */}
                    <div className="lg:col-span-1">
                        <div className="glass-card p-6 h-full">
                            <div className="flex items-center justify-between mb-5">
                                <h2 className="font-semibold text-white">Recent Applicants</h2>
                                <TrendingUp className="w-4 h-4 text-indigo-400" />
                            </div>
                            {recentApps.length > 0 ? (
                                <div className="space-y-3">
                                    {recentApps.map((app: any) => (
                                        <div key={app.id} className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-indigo-900/20">
                                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                                                {(app.profiles?.username?.[0] ?? "?").toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-semibold text-white truncate">
                                                    {app.player_profiles?.real_name || app.profiles?.username}
                                                </p>
                                                <p className="text-xs text-gray-500 truncate">{app.jobs?.title}</p>
                                                <span className={`badge text-[10px] mt-1 ${APP_STATUS[app.status as keyof typeof APP_STATUS]?.color}`}>
                                                    {APP_STATUS[app.status as keyof typeof APP_STATUS]?.label}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <Users className="w-10 h-10 text-gray-700 mx-auto mb-3" />
                                    <p className="text-gray-500 text-sm">Applicants will appear here</p>
                                </div>
                            )}
                            <Link href="/players" className="btn-secondary w-full justify-center mt-5 text-xs py-2.5">
                                <Users className="w-4 h-4" /> Search Players
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
