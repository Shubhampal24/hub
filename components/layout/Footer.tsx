import Link from "next/link";
import { Gamepad2, Twitter, Github, Youtube } from "lucide-react";

const footerLinks = {
    Platform: [
        { href: "/jobs", label: "Browse Jobs" },
        { href: "/players", label: "Find Players" },
        { href: "/register", label: "Create Profile" },
    ],
    Games: [
        { href: "/players?game=valorant", label: "Valorant" },
        { href: "/players?game=cs2", label: "CS2" },
        { href: "/players?game=league-of-legends", label: "League of Legends" },
        { href: "/players?game=mobile-legends", label: "Mobile Legends" },
    ],
    Company: [
        { href: "#about", label: "About" },
        { href: "#privacy", label: "Privacy Policy" },
        { href: "#terms", label: "Terms of Service" },
    ],
};

export default function Footer() {
    return (
        <footer className="border-t border-indigo-900/20 bg-[#0a0a0f] mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link href="/" className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                <Gamepad2 className="w-5 h-5 text-white" />
                            </div>
                            <span className="font-bold text-base gradient-text" style={{ fontFamily: 'Orbitron, sans-serif' }}>
                                ProAthlete Hub
                            </span>
                        </Link>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                            Connecting esports talent with world-class organizations. Free. Forever.
                        </p>
                        <div className="flex gap-3 mt-5">
                            {[
                                { Icon: Twitter, href: "#" },
                                { Icon: Youtube, href: "#" },
                                { Icon: Github, href: "#" },
                            ].map(({ Icon, href }, i) => (
                                <a
                                    key={i}
                                    href={href}
                                    className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-500 hover:text-indigo-400 hover:bg-indigo-500/10 border border-indigo-900/30 transition-all"
                                >
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                                {section}
                            </h4>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-gray-400 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-indigo-900/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} ProAthlete Hub. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-600">
                        Built for the EWC generation · 100% Free · Open Source
                    </p>
                </div>
            </div>
        </footer>
    );
}
