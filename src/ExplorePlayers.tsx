import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Trophy, 
  Gamepad2, 
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
  Star,
  Zap
} from 'lucide-react';
import { Button, Card, Badge, Input, Avatar } from './components/UI';
import { motion } from 'motion/react';
import { cn } from './types';
import { apiGet } from './api';

export const ExplorePlayers = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [players, setPlayers] = useState<any[]>([]);

  useEffect(() => {
    apiGet('/api/players')
      .then((data) => setPlayers(data.players || []))
      .catch(() => setPlayers([]));
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-black mb-2 uppercase tracking-tight">Talent <span className="text-primary">Scout</span></h1>
            <p className="text-muted-foreground">Discover the next generation of esports stars.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/5 p-1 rounded-lg flex">
              <button 
                onClick={() => setView('grid')}
                className={cn('p-2 rounded-md transition-colors', view === 'grid' ? 'bg-white/10 text-primary' : 'text-white/40 hover:text-white')}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setView('list')}
                className={cn('p-2 rounded-md transition-colors', view === 'list' ? 'bg-white/10 text-primary' : 'text-white/40 hover:text-white')}
              >
                <ListIcon className="w-5 h-5" />
              </button>
            </div>
            <Button variant="outline" className="md:hidden">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <aside className="hidden lg:block space-y-8">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Search Players</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <Input placeholder="Username, tags..." className="pl-10" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Game</h3>
              <div className="space-y-2">
                {['All Games', 'Valorant', 'League of Legends', 'CS2', 'Dota 2', 'Apex Legends'].map(game => (
                  <label key={game} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-5 h-5 rounded border border-white/10 group-hover:border-primary/50 transition-colors flex items-center justify-center">
                      {game === 'All Games' && <div className="w-2.5 h-2.5 bg-primary rounded-sm" />}
                    </div>
                    <span className={cn('text-sm transition-colors', game === 'All Games' ? 'text-white' : 'text-white/50 group-hover:text-white')}>{game}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Rank Level</h3>
              <div className="space-y-2">
                {['Pro / Semi-Pro', 'Top Tier', 'Mid Tier', 'Rising Stars'].map(rank => (
                  <label key={rank} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-5 h-5 rounded border border-white/10 group-hover:border-primary/50 transition-colors" />
                    <span className="text-sm text-white/50 group-hover:text-white transition-colors">{rank}</span>
                  </label>
                ))}
              </div>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <Zap className="w-6 h-6 text-primary mb-4" />
              <h4 className="font-bold mb-2">ProDraft Premium</h4>
              <p className="text-xs text-white/50 mb-4">Get advanced scouting reports and direct contact with top players.</p>
              <Button size="sm" className="w-full">Upgrade Now</Button>
            </Card>
          </aside>

          {/* Player Listings */}
          <div className="lg:col-span-3">
            <div className={cn(
              'grid gap-6',
              view === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'
            )}>
              {players.map((player, i) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="group overflow-hidden">
                    <div className="h-24 bg-gradient-to-r from-primary/20 to-secondary/20 relative">
                      {player.isPro && (
                        <div className="absolute top-4 right-4 bg-primary text-black text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-lg">Pro</div>
                      )}
                    </div>
                    <div className="px-6 pb-6 relative">
                      <div className="absolute -top-12 left-6">
                        <Avatar 
                          src={player.avatar} 
                          fallback={player.username} 
                          size="xl" 
                          className="ring-4 ring-background shadow-xl"
                        />
                      </div>
                      <div className="pt-16 mb-4">
                        <div className="flex items-center justify-between mb-1">
                          <h3 
                            className="text-xl font-display font-bold group-hover:text-primary transition-colors cursor-pointer"
                            onClick={() => onNavigate('profile')}
                          >
                            {player.username}
                          </h3>
                          <div className="flex items-center gap-1 text-xs text-white/40">
                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {player.rating}
                          </div>
                        </div>
                        <p className="text-sm text-white/40">{player.game} â€¢ {player.role}</p>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-6">
                        <Badge variant="outline">{player.rank}</Badge>
                        <Badge variant="outline">{player.country}</Badge>
                      </div>

                      <div className="flex gap-2 mb-6">
                        {player.tags.map(tag => (
                          <span key={tag} className="text-[10px] text-white/30 bg-white/5 px-2 py-0.5 rounded">#{tag}</span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/5">
                        <Button variant="outline" size="sm" onClick={() => onNavigate('profile')}>View Profile</Button>
                        <Button size="sm">Recruit</Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" disabled>Prev</Button>
              {[1, 2, 3].map((p, i) => (
                <button 
                  key={i} 
                  className={cn(
                    'w-8 h-8 rounded-lg text-sm font-bold transition-colors',
                    p === 1 ? 'bg-primary text-black' : 'text-white/40 hover:text-white hover:bg-white/5'
                  )}
                >
                  {p}
                </button>
              ))}
              <Button variant="outline" size="sm">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

