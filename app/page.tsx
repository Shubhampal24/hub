import Link from "next/link";
import { Gamepad2, Trophy, Users, Briefcase, Search, ArrowRight, Zap, Globe, Shield } from "lucide-react";
import { GAMES } from "@/lib/constants";

const featuredGames = GAMES.slice(0, 10);

const stats = [
  { label: "Active Players", value: "2,400+" },
  { label: "Organizations", value: "180+" },
  { label: "Jobs Posted", value: "850+" },
  { label: "Games Supported", value: "20+" },
];

const features = [
  {
    icon: Trophy,
    title: "Showcase Your Skill",
    description: "Upload gameplay highlights, display your rank, and tell your esports story with a stunning profile.",
    color: "from-yellow-500/20 to-orange-500/10",
    iconColor: "text-yellow-400",
  },
  {
    icon: Search,
    title: "Discover Opportunities",
    description: "Filter jobs by game, role, region, and salary. Find the perfect org that matches your playstyle.",
    color: "from-indigo-500/20 to-purple-500/10",
    iconColor: "text-indigo-400",
  },
  {
    icon: Users,
    title: "Scout Top Talent",
    description: "Organizations can search our database of players by rank, region, and game. Shortlist with one click.",
    color: "from-blue-500/20 to-cyan-500/10",
    iconColor: "text-blue-400",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Connect across 60+ countries. From EWC-level orgs to rising regional teams — all in one place.",
    color: "from-green-500/20 to-emerald-500/10",
    iconColor: "text-green-400",
  },
  {
    icon: Zap,
    title: "Apply In Seconds",
    description: "One-click apply system. Your profile is your resume. No PDF uploads, no tedious forms.",
    color: "from-purple-500/20 to-pink-500/10",
    iconColor: "text-purple-400",
  },
  {
    icon: Shield,
    title: "100% Free",
    description: "No hidden fees, no premium tiers. ProAthlete Hub is free for players and organizations forever.",
    color: "from-red-500/20 to-rose-500/10",
    iconColor: "text-red-400",
  },
];

const platformColors: Record<string, string> = {
  PC: "text-blue-400 bg-blue-400/10",
  Mobile: "text-green-400 bg-green-400/10",
  "PC/Console": "text-purple-400 bg-purple-400/10",
  "PC/Mobile": "text-cyan-400 bg-cyan-400/10",
};

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* ── HERO ───────────────────────────────────── */}
      <section className="hero-bg grid-pattern relative min-h-screen flex items-center pt-16">
        {/* Decorative blobs */}
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm text-indigo-300 font-medium">Free for Everyone · No Credit Card Needed</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-tight">
            <span className="text-white">Where Esports</span>
            <br />
            <span className="gradient-text">Careers Begin</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Create your player profile, upload highlights, and get discovered by top-tier esports organizations.
            Or post jobs and find your next star player — across{" "}
            <span className="text-indigo-400 font-semibold">20+ competitive titles</span>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register?role=player" className="btn-primary text-base px-8 py-4 shadow-xl shadow-indigo-500/20">
              <Gamepad2 className="w-5 h-5" />
              Create Player Profile
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/register?role=org" className="btn-secondary text-base px-8 py-4">
              <Briefcase className="w-5 h-5" />
              I&apos;m an Organization
            </Link>
          </div>

          <p className="text-xs text-gray-600 mt-5">
            Trusted by players from Valorant, CS2, MLBB, PUBG Mobile, and more
          </p>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────── */}
      <section className="border-y border-indigo-900/20 bg-[#0f0f1a]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-black gradient-text mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GAMES STRIP ────────────────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">Supported Games</h2>
          <p className="text-gray-500 text-sm">EWC-level titles across PC, Console, and Mobile</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {featuredGames.map((game) => (
            <Link
              key={game.id}
              href={`/players?game=${game.id}`}
              className="glass-card px-4 py-2.5 flex items-center gap-2 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all group"
            >
              <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                {game.name}
              </span>
              <span className={`badge text-[10px] ${platformColors[game.platform] ?? "text-gray-400 bg-gray-400/10"}`}>
                {game.platform}
              </span>
            </Link>
          ))}
          <Link
            href="/players"
            className="glass-card px-4 py-2.5 flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-all text-sm font-medium"
          >
            +10 more <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* ── FEATURES ───────────────────────────────── */}
      <section className="py-16 bg-[#0f0f1a]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A complete hiring ecosystem built specifically for competitive gaming.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className={`glass-card p-6 bg-gradient-to-br ${f.color} hover:scale-[1.02] transition-transform duration-200`}>
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 bg-black/30 ${f.iconColor}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────── */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="glass-card glow-border p-10 sm:p-14">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Ready to go <span className="gradient-text">Pro?</span>
            </h2>
            <p className="text-gray-400 mb-8 text-base max-w-lg mx-auto">
              Join thousands of players and organizations already building the future of competitive gaming.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register?role=player" className="btn-primary text-base px-8 py-4">
                <Gamepad2 className="w-5 h-5" /> Create Free Profile
              </Link>
              <Link href="/jobs" className="btn-secondary text-base px-8 py-4">
                <Briefcase className="w-5 h-5" /> Browse Jobs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
