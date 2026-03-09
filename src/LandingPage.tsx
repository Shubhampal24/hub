import React from 'react';
import { 
  Trophy, 
  Users, 
  Gamepad2, 
  Search, 
  ArrowRight, 
  Play, 
  Star, 
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Button, Card, Badge } from './components/UI';
import { motion } from 'motion/react';

export const LandingPage = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full opacity-50" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 blur-[120px] rounded-full opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="primary" className="mb-6 px-4 py-1.5 text-sm">The Future of Esports Recruitment</Badge>
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-6 leading-[0.9]">
              DRAFT YOUR <span className="text-primary italic">LEGACY.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              The professional bridge between elite gaming athletes and world-class esports organizations. Showcase your skills, find your team, and go pro.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto text-lg px-10" onClick={() => onNavigate('signup')}>
                Join Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-10" onClick={() => onNavigate('login')}>
                Sign In
              </Button>
              <Button variant="ghost" size="lg" className="w-full sm:w-auto text-lg px-10" onClick={() => onNavigate('explore-jobs')}>
                Explore Platform
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl mx-auto">
            {[
              { label: 'Active Players', value: '50K+' },
              { label: 'Pro Teams', value: '1.2K+' },
              { label: 'Jobs Posted', value: '8.5K' },
              { label: 'Prize Pool Tracked', value: '$120M' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-display font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section className="py-20 px-6 border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-display font-bold mb-2">Trending Titles</h2>
              <p className="text-muted-foreground">Recruiting across all major competitive games.</p>
            </div>
            <Button variant="ghost">View All Games</Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {['Valorant', 'League of Legends', 'Dota 2', 'CS2', 'Apex Legends', 'Fortnite'].map((game) => (
              <Card key={game} className="p-6 flex flex-col items-center justify-center text-center group cursor-pointer">
                <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Gamepad2 className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <span className="font-bold text-sm">{game}</span>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic underline decoration-primary underline-offset-8">THE PRO PATHWAY</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Three simple steps to transition from ranked warrior to professional athlete.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                icon: <Star className="w-8 h-8 text-primary" />,
                title: 'Build Your Profile',
                desc: 'Connect your game accounts, sync your ranks, and list your tournament achievements.'
              },
              {
                icon: <Play className="w-8 h-8 text-secondary" />,
                title: 'Upload Highlights',
                desc: 'Showcase your best plays with our integrated video platform. Let your gameplay speak.'
              },
              {
                icon: <ShieldCheck className="w-8 h-8 text-accent" />,
                title: 'Get Recruited',
                desc: 'Apply to open roster spots or get scouted directly by top-tier organizations.'
              }
            ].map((step, i) => (
              <div key={i} className="relative group">
                <div className="mb-6 w-16 h-16 rounded-2xl bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                <div className="absolute -top-4 -right-4 text-8xl font-display font-black text-foreground/[0.02] pointer-events-none">0{i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-[2rem] p-12 md:p-20 border border-border relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Zap className="w-64 h-64 text-foreground" />
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-black mb-8">READY TO JOIN THE <br/> ELITE?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button size="lg" className="px-12" onClick={() => onNavigate('signup')}>Create Player Profile</Button>
              <Button variant="outline" size="lg" className="px-12" onClick={() => onNavigate('signup')}>Register Organization</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="text-2xl font-display font-black tracking-tighter mb-6">PRO<span className="text-primary">DRAFT</span></div>
            <p className="text-muted-foreground max-w-sm mb-8">The world's leading esports recruitment platform. Connecting talent with opportunity since 2024.</p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-lg bg-muted hover:bg-muted/80 cursor-pointer transition-colors" />)}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted-foreground">Platform</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors" onClick={() => onNavigate('explore-players')}>Explore Players</li>
              <li className="hover:text-primary cursor-pointer transition-colors" onClick={() => onNavigate('explore-jobs')}>Browse Jobs</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Tournaments</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Leaderboards</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-muted-foreground">Company</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary cursor-pointer transition-colors" onClick={() => onNavigate('landing')}>About Us</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Contact Support</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border text-center text-muted-foreground/40 text-sm">
          Â© 2026 ProDraft Esports. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

