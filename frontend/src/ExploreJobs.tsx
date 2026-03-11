import React, { useEffect, useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  DollarSign, 
  Gamepad2, 
  ChevronDown,
  LayoutGrid,
  List as ListIcon
} from 'lucide-react';
import { Button, Card, Badge, Input } from './components/UI';
import { motion } from 'motion/react';
import { cn } from './types';
import { apiGet } from './api';

export const ExploreJobs = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    apiGet('/api/jobs')
      .then((data) => setJobs(data.jobs || []))
      .catch(() => setJobs([]));
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-display font-black mb-2 uppercase tracking-tight">Recruitment <span className="text-primary">Board</span></h1>
            <p className="text-muted-foreground">Find your next professional opportunity in esports.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button onClick={() => onNavigate('post-job')} className="hidden md:flex gap-2">
              Post a Job
            </Button>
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
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Search</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <Input placeholder="Job title, team..." className="pl-10" />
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
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Role Type</h3>
              <div className="space-y-2">
                {['Player', 'Coach', 'Analyst', 'Manager'].map(role => (
                  <label key={role} className="flex items-center gap-3 group cursor-pointer">
                    <div className="w-5 h-5 rounded border border-white/10 group-hover:border-primary/50 transition-colors" />
                    <span className="text-sm text-white/50 group-hover:text-white transition-colors">{role}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-white/30 mb-4">Salary Range</h3>
              <div className="px-2">
                <div className="h-1 w-full bg-white/10 rounded-full relative">
                  <div className="absolute left-0 right-1/4 h-full bg-primary rounded-full" />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-primary shadow-lg" />
                  <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full border-2 border-primary shadow-lg" />
                </div>
                <div className="flex justify-between mt-4 text-xs text-white/40">
                  <span>$0</span>
                  <span>$10k+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Job Listings */}
          <div className="lg:col-span-3">
            <div className={cn(
              'grid gap-4',
              view === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
            )}>
              {jobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="p-6 h-full flex flex-col group">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4 cursor-pointer group/org" onClick={() => onNavigate('org-profile')}>
                        <img 
                          src={job.orgLogo} 
                          alt={job.orgName} 
                          className="w-12 h-12 rounded-xl border border-white/10 group-hover/org:border-primary/50 transition-colors"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="font-bold text-white/90 group-hover/org:text-primary transition-colors">{job.orgName}</h4>
                          <div className="flex items-center gap-2 text-xs text-white/40">
                            <Clock className="w-3 h-3" /> {job.postedAt}
                          </div>
                        </div>
                      </div>
                      <Badge variant="outline">{job.type}</Badge>
                    </div>

                    <h3 className="text-xl font-display font-bold mb-4 leading-tight">{job.title}</h3>

                    <div className="flex flex-wrap gap-2 mb-6">
                      <Badge variant="primary">{job.game}</Badge>
                      <Badge variant="secondary">{job.role}</Badge>
                      <Badge>{job.rank}</Badge>
                    </div>

                    <div className="mt-auto space-y-3 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-3 text-sm text-white/60">
                        <MapPin className="w-4 h-4 text-white/30" /> {job.location}
                      </div>
                      <div className="flex items-center gap-3 text-sm text-white/60">
                        <DollarSign className="w-4 h-4 text-white/30" /> {job.salary}
                      </div>
                    </div>

                    <Button className="w-full mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                      View Details
                    </Button>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-12 flex items-center justify-center gap-2">
              <Button variant="outline" size="sm" disabled>Prev</Button>
              {[1, 2, 3, '...', 12].map((p, i) => (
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

