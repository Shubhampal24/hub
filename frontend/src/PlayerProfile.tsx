import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar, Badge } from './components/UI';
import { apiGet } from './api';

function mapPlayerProfile(profile: any) {
  if (!profile) {
    return null;
  }

  return {
    id: profile.user_id,
    avatar: profile.avatar_url || '',
    fullName: profile.real_name || profile.username || 'Player',
    roleType: profile.in_game_role || 'Role not set',
    primaryGame: profile.primary_game_id || 'Game not set',
    country: profile.country || 'Country not set',
    followersCount: 0,
    bio: profile.bio || 'No bio added yet.',
    experience: [],
    achievements: [],
    skills: [],
  };
}

export const PlayerProfile = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [player, setPlayer] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet('/api/players/me/profile')
      .then((data) => {
        setPlayer(mapPlayerProfile(data.profile));
        setError('');
      })
      .catch((err) => {
        setError(err.message || 'Failed to load profile');
      });
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 pt-24 pb-12 space-y-6">
      {error && (
        <Card className="p-4 text-sm text-destructive">
          {error}
        </Card>
      )}

      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Avatar src={player?.avatar} fallback="P" size="xl" />
          <div>
            <h1 className="text-2xl font-bold">{player?.fullName}</h1>
            <p className="text-muted-foreground">{player?.roleType} • {player?.primaryGame}</p>
            <div className="text-sm text-muted-foreground">{player?.country} • {player?.followersCount || 0} followers</div>
          </div>
          <div className="ml-auto flex gap-2">
            <Button onClick={() => onNavigate('messages')}>Message</Button>
            <Button variant="outline">Follow</Button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-bold mb-2">About</h2>
        <p className="text-sm text-muted-foreground">{player?.bio}</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-bold mb-3">Experience</h2>
          {(player?.experience || []).map((exp: any) => (
            <div key={exp.id} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{exp.role}</div>
              <div className="text-sm text-muted-foreground">{exp.teamName}</div>
            </div>
          ))}
        </Card>
        <Card className="p-6">
          <h2 className="font-bold mb-3">Achievements</h2>
          {(player?.achievements || []).map((a: any) => (
            <div key={a.id} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{a.tournament}</div>
              <div className="text-sm text-muted-foreground">{a.placement} • {a.date}</div>
            </div>
          ))}
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-bold mb-3">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {(player?.skills || []).map((skill: any) => (
            <Badge key={skill.name || skill} variant="outline">{skill.name || skill}</Badge>
          ))}
        </div>
      </Card>
    </div>
  );
};
