export const GAMES = [
    { id: "valorant", name: "Valorant", platform: "PC", genre: "FPS" },
    { id: "cs2", name: "CS2", platform: "PC", genre: "FPS" },
    { id: "league-of-legends", name: "League of Legends", platform: "PC", genre: "MOBA" },
    { id: "dota2", name: "Dota 2", platform: "PC", genre: "MOBA" },
    { id: "overwatch2", name: "Overwatch 2", platform: "PC", genre: "FPS" },
    { id: "rocket-league", name: "Rocket League", platform: "PC/Console", genre: "Sports" },
    { id: "pubg", name: "PUBG: Battlegrounds", platform: "PC/Console", genre: "BR" },
    { id: "apex-legends", name: "Apex Legends", platform: "PC/Console", genre: "BR" },
    { id: "fortnite", name: "Fortnite", platform: "PC/Console", genre: "BR" },
    { id: "rainbow-six", name: "Rainbow Six Siege", platform: "PC/Console", genre: "FPS" },
    { id: "mobile-legends", name: "Mobile Legends: Bang Bang", platform: "Mobile", genre: "MOBA" },
    { id: "pubg-mobile", name: "PUBG Mobile", platform: "Mobile", genre: "BR" },
    { id: "free-fire", name: "Free Fire", platform: "Mobile", genre: "BR" },
    { id: "honor-of-kings", name: "Honor of Kings", platform: "Mobile", genre: "MOBA" },
    { id: "efootball", name: "eFootball", platform: "PC/Console", genre: "Sports" },
    { id: "street-fighter6", name: "Street Fighter 6", platform: "PC/Console", genre: "Fighting" },
    { id: "tekken8", name: "Tekken 8", platform: "PC/Console", genre: "Fighting" },
    { id: "starcraft2", name: "StarCraft II", platform: "PC", genre: "RTS" },
    { id: "hearthstone", name: "Hearthstone", platform: "PC/Mobile", genre: "Card" },
    { id: "call-of-duty-warzone", name: "Call of Duty: Warzone", platform: "PC/Console", genre: "BR" },
] as const;

export const IN_GAME_ROLES = [
    "IGL (In-Game Leader)",
    "Entry Fragger",
    "AWPer / Sniper",
    "Support",
    "Lurker",
    "Rifler",
    "Duelist",
    "Initiator",
    "Controller",
    "Sentinel",
    "Jungler",
    "Top Laner",
    "Mid Laner",
    "Bot Laner",
    "Support (MOBA)",
    "Carry",
    "Tank",
    "Healer",
    "Strategist",
    "Flex",
    "Coach",
    "Analyst",
    "Sub",
];

export const RANKS_BY_GAME: Record<string, string[]> = {
    valorant: ["Iron", "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Ascendant", "Immortal", "Radiant"],
    cs2: ["Silver I", "Silver II", "Silver III", "Silver IV", "Silver Elite", "Silver Elite Master", "Gold Nova I", "Gold Nova II", "Gold Nova III", "Gold Nova Master", "Master Guardian I", "Master Guardian II", "Master Guardian Elite", "Distinguished Master Guardian", "Legendary Eagle", "Legendary Eagle Master", "Supreme Master First Class", "Global Elite"],
    "league-of-legends": ["Iron", "Bronze", "Silver", "Gold", "Platinum", "Emerald", "Diamond", "Master", "Grandmaster", "Challenger"],
    dota2: ["Herald", "Guardian", "Crusader", "Archon", "Legend", "Ancient", "Divine", "Immortal"],
    overwatch2: ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grandmaster", "Top 500"],
    default: ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grandmaster", "Top-Level / Pro"],
};

export const COUNTRIES = [
    "Afghanistan", "Albania", "Algeria", "Argentina", "Australia", "Austria",
    "Bangladesh", "Belgium", "Brazil", "Canada", "Chile", "China", "Colombia",
    "Czech Republic", "Denmark", "Egypt", "Finland", "France", "Germany", "Greece",
    "India", "Indonesia", "Iran", "Iraq", "Israel", "Italy", "Japan", "Jordan",
    "Kazakhstan", "South Korea", "Malaysia", "Mexico", "Morocco", "Netherlands",
    "New Zealand", "Nigeria", "Norway", "Pakistan", "Peru", "Philippines", "Poland",
    "Portugal", "Romania", "Russia", "Saudi Arabia", "Serbia", "Singapore",
    "South Africa", "Spain", "Sweden", "Switzerland", "Taiwan", "Thailand", "Turkey",
    "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Vietnam",
];

export const REGIONS = [
    "North America", "South America", "Europe", "Middle East & North Africa",
    "Asia-Pacific", "Southeast Asia", "East Asia", "South Asia",
    "Sub-Saharan Africa", "CIS / Eastern Europe", "Oceania", "Global / Remote",
];

export const APP_STATUS = {
    pending: { label: "Pending", color: "text-yellow-400 bg-yellow-400/10" },
    shortlisted: { label: "Shortlisted", color: "text-green-400 bg-green-400/10" },
    rejected: { label: "Rejected", color: "text-red-400 bg-red-400/10" },
} as const;

export const JOB_STATUS = {
    open: { label: "Open", color: "text-green-400 bg-green-400/10" },
    closed: { label: "Closed", color: "text-gray-400 bg-gray-400/10" },
} as const;
