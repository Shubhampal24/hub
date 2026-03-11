import React, { useState } from 'react';
import { Button, Input, Card } from './components/UI';
import { apiPost } from './api';
import { Role } from './types';

export const AuthFlow = ({
  onNavigate,
  onLogin,
  initialMode = 'login',
}: {
  onNavigate: (page: string) => void,
  onLogin: (role: Role) => void,
  initialMode?: 'login' | 'signup'
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('player');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
  const data = await apiPost('/api/auth/login', { email, password });

  // 🔥 SAVE TOKEN
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  onLogin(data.user.role);
} else {
        const data = await apiPost('/api/auth/signup', { email, password, role });

localStorage.setItem("token", data.token);
localStorage.setItem("user", JSON.stringify(data.user));

onNavigate(role === 'player' ? 'onboarding-player' : 'onboarding-org');
      }
    } catch (err: any) {
      setError(err.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-6 space-y-4">
        <h2 className="text-2xl font-bold">{mode === 'login' ? 'Sign In' : 'Create Account'}</h2>
        {error && <div className="text-sm text-destructive">{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <Input type="password" minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
          {mode === 'signup' && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
              className="w-full h-10 bg-muted rounded-lg px-3"
            >
              <option value="player">Player</option>
              <option value="org">Organization</option>
            </select>
          )}
          <Button type="submit" className="w-full" isLoading={loading}>{mode === 'login' ? 'Login' : 'Sign Up'}</Button>
        </form>
        <button
          type="button"
          className="text-sm text-primary"
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
        >
          {mode === 'login' ? 'Need an account? Sign up' : 'Have an account? Sign in'}
        </button>
      </Card>
    </div>
  );
};

