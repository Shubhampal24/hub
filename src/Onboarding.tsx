import React, { useState } from 'react';
import { 
  Upload, 
  ChevronRight, 
  ChevronLeft, 
  Camera, 
  Globe, 
  Gamepad2, 
  Trophy, 
  Link as LinkIcon, 
  Video,
  CheckCircle2,
  Building2,
  Users,
  Mail,
  Plus,
  Twitter
} from 'lucide-react';
import { Button, Input, Card, Avatar, Badge } from './components/UI';
import { motion, AnimatePresence } from 'motion/react';
import { cn, Role } from './types';

interface OnboardingProps {
  role: Role;
  onComplete: (role: Role) => void;
  onNavigate: (page: string) => void;
}

export const Onboarding = ({ role, onComplete, onNavigate }: OnboardingProps) => {
  const [step, setStep] = useState(1);
  const totalSteps = role === 'player' ? 8 : 6;
  const progress = (step / totalSteps) * 100;

  const [formData, setFormData] = useState({
    username: '',
    country: '',
    game: '',
    role: '',
    rank: '',
    socials: { twitter: '', discord: '', twitch: '' },
    orgName: '',
    orgLocation: '',
    orgDescription: '',
    orgGames: [] as string[],
  });

  const nextStep = () => {
    if (step < totalSteps) setStep(step + 1);
    else onComplete(role);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const renderPlayerStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <h3 className="text-2xl font-display font-bold mb-6">Upload Profile Picture</h3>
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="w-full h-full rounded-full bg-muted flex items-center justify-center border-2 border-dashed border-border group cursor-pointer hover:border-primary transition-colors">
                <Camera className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-black rounded-full shadow-lg">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-muted-foreground mb-8">Professional photos get 3x more views from recruiters.</p>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Gamer Username</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Display Name</label>
              <Input 
                placeholder="e.g. TenZ, Faker, s1mple" 
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Select Country</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Location</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search countries..." className="pl-10" />
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Primary Game</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Valorant', 'League of Legends', 'CS2', 'Dota 2', 'Apex Legends', 'Fortnite'].map(game => (
                <button
                  key={game}
                  onClick={() => setFormData({...formData, game})}
                  className={cn(
                    "p-4 rounded-xl border-2 text-sm font-bold transition-all",
                    formData.game === game ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/30"
                  )}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Your Role</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Duelist', 'Controller', 'Initiator', 'Sentinel', 'IGL', 'Coach'].map(r => (
                <button
                  key={r}
                  onClick={() => setFormData({...formData, role: r})}
                  className={cn(
                    "p-4 rounded-xl border-2 text-sm font-bold transition-all",
                    formData.role === r ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/30"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Current Rank</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Skill Tier</label>
              <Input placeholder="e.g. Radiant, Challenger, Global Elite" />
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Social Links</h3>
            <div className="space-y-4">
              <div className="relative">
                <Twitter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Twitter URL" className="pl-10" />
              </div>
              <div className="relative">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Twitch Channel" className="pl-10" />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Discord Username" className="pl-10" />
              </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="text-center">
            <h3 className="text-2xl font-display font-bold mb-6">Upload First Highlight</h3>
            <div className="w-full aspect-video rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center group cursor-pointer hover:border-primary transition-colors mb-4">
              <Video className="w-12 h-12 text-muted-foreground group-hover:text-primary transition-colors mb-2" />
              <p className="text-sm font-bold">Drop your best play here</p>
              <p className="text-xs text-muted-foreground">MP4, MOV up to 50MB</p>
            </div>
            <p className="text-xs text-muted-foreground">Show recruiters your mechanical skill right away.</p>
          </div>
        );
      default:
        return null;
    }
  };

  const renderOrgStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Organization Name</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Official Name</label>
              <Input placeholder="e.g. Team Liquid, Sentinels, G2 Esports" />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="text-center">
            <h3 className="text-2xl font-display font-bold mb-6">Upload Organization Logo</h3>
            <div className="relative w-32 h-32 mx-auto mb-8">
              <div className="w-full h-full rounded-2xl bg-muted flex items-center justify-center border-2 border-dashed border-border group cursor-pointer hover:border-secondary transition-colors">
                <Building2 className="w-8 h-8 text-muted-foreground group-hover:text-secondary transition-colors" />
              </div>
              <button className="absolute bottom-[-10px] right-[-10px] p-2 bg-secondary text-white rounded-full shadow-lg">
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Games You Compete In</h3>
            <div className="grid grid-cols-2 gap-3">
              {['Valorant', 'League of Legends', 'CS2', 'Dota 2', 'Apex Legends', 'Fortnite'].map(game => (
                <button
                  key={game}
                  className="p-4 rounded-xl border-2 border-border hover:border-secondary/30 text-sm font-bold transition-all"
                >
                  {game}
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Headquarters</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Location</label>
              <div className="relative">
                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="e.g. Los Angeles, Berlin, Seoul" className="pl-10" />
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Organization Description</h3>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">About the Org</label>
              <textarea 
                className="w-full bg-background border border-border rounded-xl p-4 text-sm min-h-[150px] focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                placeholder="Tell players about your organization's mission, history, and culture..."
              />
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-center">Invite Team Members</h3>
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="colleague@example.com" className="pl-10" />
              </div>
              <Button variant="outline" className="w-full border-dashed">
                <Plus className="w-4 h-4 mr-2" /> Add another email
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center">Collaborate with your coaching staff and management.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className={cn(
          "absolute top-[-20%] right-[-10%] w-[60%] h-[60%] blur-[150px] rounded-full",
          role === 'player' ? "bg-primary/20" : "bg-secondary/20"
        )} />
      </div>

      <div className="w-full max-w-xl relative z-10">
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Step {step} of {totalSteps}</span>
              <h2 className="text-lg font-bold">Onboarding</h2>
            </div>
            <button onClick={() => onNavigate('landing')} className="text-xs text-muted-foreground hover:text-foreground">Skip for now</button>
          </div>
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <motion.div 
              className={cn("h-full", role === 'player' ? "bg-primary" : "bg-secondary")}
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <Card className="p-10 shadow-2xl border-border/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {role === 'player' ? renderPlayerStep() : renderOrgStep()}
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 mt-12">
            {step > 1 && (
              <Button variant="outline" size="lg" className="flex-1" onClick={prevStep}>
                <ChevronLeft className="w-5 h-5 mr-2" /> Back
              </Button>
            )}
            <Button size="lg" className="flex-[2]" onClick={nextStep}>
              {step === totalSteps ? 'Complete Setup' : 'Continue'} <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </Card>

        <div className="mt-8 text-center">
          <p className="text-xs text-muted-foreground">
            {role === 'player' 
              ? "Your profile will be visible to recruiters from top organizations." 
              : "Start recruiting the next generation of esports legends."}
          </p>
        </div>
      </div>
    </div>
  );
};

