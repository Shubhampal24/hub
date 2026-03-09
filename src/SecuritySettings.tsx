import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  Smartphone, 
  LogOut, 
  Trash2, 
  CheckCircle2, 
  AlertTriangle,
  ChevronRight,
  ArrowLeft
} from 'lucide-react';
import { Button, Input, Card, Badge } from './components/UI';
import { motion } from 'motion/react';
import { cn } from './types';

export const SecuritySettings = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const [isEmailVerified, setIsEmailVerified] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={() => onNavigate('feed')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-display font-bold">Account Security</h1>
            <p className="text-muted-foreground">Manage your password, authentication, and account safety.</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-2">
            <button
              onClick={() => onNavigate('profile')}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all text-muted-foreground hover:bg-muted"
            >
              My Profile
            </button>
            {[
              { label: 'Security Overview', active: true },
              { label: 'Privacy Settings', active: false },
              { label: 'Login History', active: false },
              { label: 'Connected Apps', active: false },
            ].map(item => (
              <button
                key={item.label}
                className={cn(
                  "w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all",
                  item.active ? "bg-primary text-black" : "text-muted-foreground hover:bg-muted"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-6">
            <Card className="p-8">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center">
                    <Lock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Change Password</h3>
                    <p className="text-xs text-muted-foreground">Update your password regularly to stay secure.</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Current Password</label>
                  <Input type="password" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">New Password</label>
                    <Input type="password" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Confirm New Password</label>
                    <Input type="password" placeholder="â€¢â€¢â€¢â€¢â€¢â€¢â€¢â€¢" />
                  </div>
                </div>
                <Button className="w-full mt-4">Save New Password</Button>
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Two-Factor Authentication</h3>
                    <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                  </div>
                </div>
                <div 
                  onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                  className={cn(
                    "w-12 h-6 rounded-full p-1 cursor-pointer transition-all",
                    is2FAEnabled ? "bg-emerald-500" : "bg-muted"
                  )}
                >
                  <motion.div 
                    className="w-4 h-4 bg-white rounded-full"
                    animate={{ x: is2FAEnabled ? 24 : 0 }}
                  />
                </div>
              </div>
              <p className="text-xs text-muted-foreground">We'll send a code to your phone or authentication app whenever you log in from a new device.</p>
            </Card>

            <Card className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 text-accent rounded-2xl flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Email Verification</h3>
                    <p className="text-xs text-muted-foreground">Verify your email to receive important notifications.</p>
                  </div>
                </div>
                {isEmailVerified ? (
                  <Badge variant="success" className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified
                  </Badge>
                ) : (
                  <Button variant="outline" size="sm">Verify Now</Button>
                )}
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 border-border hover:border-destructive/30 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-muted text-muted-foreground rounded-xl flex items-center justify-center group-hover:bg-destructive/10 group-hover:text-destructive transition-colors">
                    <LogOut className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">Sign out everywhere</h4>
                    <p className="text-[10px] text-muted-foreground">Logout from all active sessions.</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border hover:border-destructive/30 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-muted text-muted-foreground rounded-xl flex items-center justify-center group-hover:bg-destructive/10 group-hover:text-destructive transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-destructive">Delete Account</h4>
                    <p className="text-[10px] text-muted-foreground">Permanently remove your data.</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="p-6 rounded-2xl bg-yellow-500/5 border border-yellow-500/20 flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-yellow-500 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-yellow-500 mb-1">Security Recommendation</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Your account is currently at 70% security. Enable Two-Factor Authentication to reach 100% and protect your professional identity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

