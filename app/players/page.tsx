import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Search, Filter, MapPin, Gamepad2, Trophy } from "lucide-react";
import { GAMES, COUNTRIES, IN_GAME_ROLES } from "@/lib/constants";

interface SearchParams {
    game?: string;
    role?: string;
    country?: string;
    rank?: string;
    looking?: string;
}

export default async function PlayersPage({
    searchParams,
}: {
    searchParams: Promise<SearchParams>;
}) {
    const supabase = await createClient();
    const params = await searchParams;

    let query = supabase
        .from("player_profiles")
        .select("*, profiles!id(id, username, avatar_url), games!primary_game_id(name, platform)")
        .eq("is_looking", true);

    if (params.game) query = query.eq("primary_game_id", params.game);
    if (params.role) query = query.ilike("in_game_role", `%${params.role}%`);
    if (params.country) query = query.eq("country", params.country);
    if (params.rank) query = query.eq("rank", params.rank);

    const { data: players } = await query.order("updated_at", { ascending: false }).limit(48);

    return (
        <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">Find Players</h1>
                    <p className="text-gray-400">Search {players?.length ?? 0}+ gaming athletes across all platforms</p>
                </div>

                {/* Filters */}
                <form method="GET" className="glass-card p-5 mb-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
                            <label className="label">Country</label>
                            <select name="country" defaultValue={params.country ?? ""} className="input-field">
                                <option value="">All Countries</option>
                                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button type="submit" className="btn-primary w-full justify-center py-3">
                                <Search className="w-4 h-4" /> Search
                            </button>
                        </div>
                    </div>
                </form>

                {/* Results */}
                {players && players.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {players.map((player: any) => (
                            <Link
                                key={player.id}
                                href={`/players/${player.profiles?.id}`}
                                className="glass-card p-5 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all group block"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                                        {(player.profiles?.username?.[0] ?? "?").toUpperCase()}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="font-bold text-white truncate group-hover:text-indigo-300 transition-colors">
                                            {player.real_name || player.profiles?.username}
                                        </p>
                                        <p className="text-xs text-gray-500">@{player.profiles?.username}</p>
                                    </div>
                                </div>

                                <div className="space-y-1.5 text-xs">
                                    {player.games?.name && (
                                        <div className="flex items-center gap-1.5 text-gray-400">
                                            <Gamepad2 className="w-3.5 h-3.5 text-indigo-400" />
                                            <span>{player.games.name}</span>
                                        </div>
                                    )}
                                    {player.rank && (
                                        <div className="flex items-center gap-1.5 text-gray-400">
                                            <Trophy className="w-3.5 h-3.5 text-yellow-400" />
                                            <span>{player.rank}</span>
                                        </div>
                                    )}
                                    {player.country && (
                                        <div className="flex items-center gap-1.5 text-gray-400">
                                            <MapPin className="w-3.5 h-3.5 text-green-400" />
                                            <span>{player.country}</span>
                                        </div>
                                    )}
                                </div>

                                {player.in_game_role && (
                                    <div className="mt-3 pt-3 border-t border-indigo-900/30">
                                        <span className="badge bg-indigo-500/15 text-indigo-300 text-[10px]">{player.in_game_role}</span>
                                    </div>
                                )}
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <Search className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-400 mb-2">No players found</h3>
                        <p className="text-gray-600 text-sm">Try adjusting your filters or check back as more players join.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
