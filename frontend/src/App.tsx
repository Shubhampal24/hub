import React, { useState, useEffect } from 'react';
import { HomeFeed } from './HomeFeed';
import { LandingPage } from './LandingPage';
import { PlayerProfile } from './PlayerProfile';
import { ExploreJobs } from './ExploreJobs';
import { ExplorePlayers } from './ExplorePlayers';
import { AuthFlow } from './AuthFlow';
import { PlayerDashboard } from './PlayerDashboard';
import { OrganizationDashboard } from './OrganizationDashboard';
import { OrganizationProfile } from './OrganizationProfile';
import { Notifications } from './Notifications';
import { MyNetwork } from './MyNetwork';
import { Onboarding } from './Onboarding';
import { SecuritySettings } from './SecuritySettings';
import { AdminDashboard } from './AdminDashboard';
import { Messaging } from './Messaging';
import { PostJob } from './PostJob';
import { 
  Menu, 
  X, 
  Bell, 
  User, 
  Search, 
  Home, 
  Briefcase, 
  Users, 
  MessageSquare, 
  Moon, 
  Sun,
  LogOut,
  Building2,
  ChevronDown,
  Settings,
  ShieldAlert,
  LayoutDashboard
} from 'lucide-react';
import { Button, Avatar, Input } from './components/UI';
import { motion, AnimatePresence } from 'motion/react';
import { cn, Theme, Role } from './types';

type Page = 'landing' | 'feed' | 'explore-jobs' | 'explore-players' | 'login' | 'signup' | 'player-dashboard' | 'org-dashboard' | 'admin-dashboard' | 'profile' | 'org-profile' | 'messages' | 'notifications' | 'network' | 'onboarding-player' | 'onboarding-org' | 'settings-security' | 'post-job';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [userRole, setUserRole] = useState<Role>('player');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (token && user) {
    const parsedUser = JSON.parse(user);

    setIsAuthenticated(true);
    setUserRole(parsedUser.role);

    if (parsedUser.role === "admin") {
      setCurrentPage("admin-dashboard");
    } else {
      setCurrentPage("feed");
    }
  }
}, []);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const login = (role: Role = 'player') => {
    setIsAuthenticated(true);
    setUserRole(role);
    if (role === 'admin') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('feed');
    }
  };

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setIsAuthenticated(false);
  setCurrentPage("landing");
};

  const navigate = (page: string) => {
    const publicPages: Page[] = ['landing', 'login', 'signup', 'onboarding-player', 'onboarding-org'];
    const authPages: Page[] = ['login', 'signup'];

    if (isAuthenticated && authPages.includes(page as Page)) {
      if (userRole === 'admin') setCurrentPage('admin-dashboard');
      else setCurrentPage('feed');
    } else if (!isAuthenticated && !publicPages.includes(page as Page)) {
      setCurrentPage('login');
    } else {
      setCurrentPage(page as Page);
    }
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const isAuthPage = ['login', 'signup'].includes(currentPage);
  const isLanding = currentPage === 'landing';
  const showNav = !isAuthPage;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black">
      {/* Navigation */}
      {showNav && (
        <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-border bg-card/80 backdrop-blur-md px-4">
          <div className="max-w-7xl mx-auto h-full flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div 
                className="text-xl font-display font-black tracking-tighter cursor-pointer whitespace-nowrap"
                onClick={() => navigate('landing')}
              >
                PRO<span className="text-primary">DRAFT</span>
              </div>
              
              <div className="relative max-w-md w-full hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search players, teams, jobs..." className="pl-10 h-9 bg-muted border-none" />
              </div>
            </div>

            {/* Desktop Nav Items */}
            <div className="hidden lg:flex items-center gap-1">
              {isAuthenticated && userRole !== 'admin' && [
                { id: 'feed', label: 'Home', icon: Home },
                { id: 'network', label: 'My Network', icon: Users },
                { id: 'explore-jobs', label: 'Jobs', icon: Briefcase },
                { id: 'messages', label: 'Messaging', icon: MessageSquare },
                { id: 'notifications', label: 'Notifications', icon: Bell },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={cn(
                    'flex flex-col items-center justify-center px-4 py-1 rounded-lg transition-all group relative',
                    currentPage === item.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <item.icon className="w-5 h-5 mb-0.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                  {currentPage === item.id && (
                    <motion.div layoutId="nav-active" className="absolute bottom-[-12px] left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              ))}

              {isAuthenticated && userRole === 'admin' && [
                { id: 'admin-dashboard', label: 'Admin', icon: ShieldAlert },
                { id: 'feed', label: 'Feed', icon: Home },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={cn(
                    'flex flex-col items-center justify-center px-4 py-1 rounded-lg transition-all group relative',
                    currentPage === item.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <item.icon className="w-5 h-5 mb-0.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
                  {currentPage === item.id && (
                    <motion.div layoutId="nav-active" className="absolute bottom-[-12px] left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              ))}
              
              <div className="w-px h-8 bg-border mx-2" />
              
              <button onClick={toggleTheme} className="p-2 text-muted-foreground hover:text-foreground transition-colors mr-2">
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              <div className="flex items-center gap-3 pl-4 border-l border-border">
                {!isAuthenticated ? (
                  <Button size="sm" onClick={() => navigate('login')}>Sign In</Button>
                ) : (
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 cursor-pointer group" onClick={() => navigate('settings-security')}>
                      <Avatar size="sm" fallback="SJ" src="" />
                      <div className="hidden xl:block">
                        <div className="text-xs font-bold leading-none flex items-center gap-1">
                          Me <ChevronDown className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                      </div>
                    </div>
                    <div className="w-px h-8 bg-border" />
                    <button 
                      onClick={() => navigate('org-dashboard')}
                      className="flex flex-col items-center justify-center px-4 py-1 rounded-lg transition-all text-muted-foreground hover:text-foreground group"
                    >
                      <Building2 className="w-5 h-5 mb-0.5 group-hover:text-primary transition-colors" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">For Business</span>
                    </button>
                    <button 
                      onClick={logout}
                      className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                      title="Sign Out"
                    >
                      <LogOut className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center gap-4">
              <button onClick={toggleTheme} className="p-2 text-muted-foreground">
                {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button className="text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-background lg:hidden pt-20 px-6"
          >
            <div className="flex flex-col gap-6">
              {[
                { id: 'feed', label: 'Home Feed', icon: Home },
                { id: 'explore-players', label: 'Explore Players', icon: Users },
                { id: 'explore-jobs', label: 'Job Board', icon: Briefcase },
                { id: 'messages', label: 'Messaging', icon: MessageSquare },
                { id: 'profile', label: 'My Profile', icon: User },
              ].map(item => (
                <button 
                  key={item.id}
                  onClick={() => navigate(item.id)} 
                  className="flex items-center gap-4 text-2xl font-display font-bold"
                >
                  <item.icon className="w-6 h-6 text-primary" />
                  {item.label}
                </button>
              ))}
              <div className="h-px w-full bg-border my-4" />
              <Button size="lg" className="w-full" onClick={() => navigate('signup')}>Join ProDraft</Button>
              <Button variant="outline" size="lg" className="w-full" onClick={() => navigate('login')}>Sign In</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className={cn(showNav && "pt-0")}>
        {currentPage === 'landing' && <LandingPage onNavigate={navigate} />}
        {currentPage === 'feed' && <HomeFeed onNavigate={navigate} />}
        {currentPage === 'explore-jobs' && <ExploreJobs onNavigate={navigate} />}
        {currentPage === 'explore-players' && <ExplorePlayers onNavigate={navigate} />}
        {currentPage === 'profile' && <PlayerProfile onNavigate={navigate} />}
        {currentPage === 'org-profile' && <OrganizationProfile onNavigate={navigate} />}
        {(currentPage === 'login' || currentPage === 'signup') && (
          <AuthFlow
            onNavigate={navigate}
            onLogin={login}
            initialMode={currentPage === 'signup' ? 'signup' : 'login'}
          />
        )}
        {currentPage === 'onboarding-player' && <Onboarding role="player" onComplete={login} onNavigate={navigate} />}
        {currentPage === 'onboarding-org' && <Onboarding role="org" onComplete={login} onNavigate={navigate} />}
        {currentPage === 'settings-security' && <SecuritySettings onNavigate={navigate} />}
        {currentPage === 'player-dashboard' && <PlayerDashboard onNavigate={navigate} />}
        {currentPage === 'org-dashboard' && <OrganizationDashboard onNavigate={navigate} />}
        {currentPage === 'admin-dashboard' && <AdminDashboard onNavigate={navigate} />}
        {currentPage === 'messages' && <Messaging onNavigate={navigate} />}
        {currentPage === 'notifications' && <Notifications onNavigate={navigate} />}
        {currentPage === 'post-job' && <PostJob onNavigate={navigate} />}
        {currentPage === 'network' && <MyNetwork onNavigate={navigate} />}
      </main>

      {/* Mobile Bottom Nav */}
      {isAuthenticated && !isAuthPage && !isLanding && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border z-50 flex items-center justify-around px-4">
          {[
            { id: 'feed', icon: Home },
            { id: 'network', icon: Users },
            { id: 'explore-jobs', icon: Briefcase },
            { id: 'messages', icon: MessageSquare },
            { id: 'notifications', icon: Bell },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => navigate(item.id)}
              className={cn(
                'p-2 rounded-lg transition-colors',
                currentPage === item.id ? 'text-primary bg-primary/10' : 'text-muted-foreground'
              )}
            >
              <item.icon className="w-6 h-6" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

