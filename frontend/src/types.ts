export type Role = 'player' | 'org' | 'admin';
export type Theme = 'dark' | 'light';

export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: Role;
  avatar?: string;
  banner?: string;
  bio?: string;
  country?: string;
  primaryGame?: string;
  rank?: string;
  roleType?: string;
  followersCount: number;
  followingCount: number;
  experience: Experience[];
  achievements: Achievement[];
  skills: string[];
  stats: {
    kda?: string;
    winRate?: string;
    rankHistory?: { date: string; rank: string }[];
  };
}

export interface Experience {
  id: string;
  teamName: string;
  role: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description?: string;
  logo?: string;
}

export interface Achievement {
  id: string;
  title: string;
  placement: string;
  date: string;
  tournament: string;
}

export interface Post {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  authorTitle: string;
  content: string;
  image?: string;
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  type: 'update' | 'achievement' | 'highlight' | 'recruitment';
}

export interface Organization {
  id: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  location: string;
  games: string[];
  followersCount: number;
  roster: { playerId: string; name: string; avatar: string; role: string }[];
}

export interface Job {
  id: string;
  orgId: string;
  orgName: string;
  orgLogo: string;
  title: string;
  game: string;
  role: string;
  rankRequirement: string;
  salary?: string;
  type: 'Contract' | 'Full-time' | 'Part-time';
  location: string;
  description: string;
  postedAt: string;
}

export function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

