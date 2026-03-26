import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar, Badge } from './components/UI';
import { apiGet } from './api';

function mapOrganizationProfile(profile: any) {
  if (!profile) {
    return null;
  }

  return {
    id: profile.user_id,
    logo: profile.logo_url || '',
    name: profile.org_name || 'Organization',
    location: profile.country || 'Location not set',
    description: profile.description || 'No description added yet.',
    followersCount: 0,
    games: [],
    roster: [],
    jobs: [],
  };
}

export const OrganizationProfile = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [org, setOrg] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiGet('/api/organizations/me/profile')
      .then((data) => {
        setOrg(mapOrganizationProfile(data.profile));
        setError('');
      })
      .catch((err) => {
        setError(err.message || 'Failed to load organization profile');
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      {error && (
        <Card className="p-4 text-sm text-destructive">
          {error}
        </Card>
      )}

      <Card className="p-6">
        <div className="flex items-center gap-4">
          <Avatar src={org?.logo} fallback="O" size="xl" />
          <div>
            <h1 className="text-2xl font-bold">{org?.name}</h1>
            <p className="text-muted-foreground">{org?.location}</p>
            <p className="text-sm text-muted-foreground">{org?.followersCount || 0} followers</p>
          </div>
          <div className="ml-auto flex gap-2">
            <Button>Follow</Button>
            <Button variant="outline" onClick={() => onNavigate('messages')}>Message</Button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="font-bold mb-2">About</h2>
        <p className="text-sm text-muted-foreground">{org?.description}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {(org?.games || []).map((game: string) => (
            <Badge key={game} variant="outline">{game}</Badge>
          ))}
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-bold mb-3">Roster</h2>
          {(org?.roster || []).map((player: any) => (
            <div key={player.playerId} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
              <div className="flex items-center gap-2">
                <Avatar src={player.avatar} fallback={player.name?.[0] || 'P'} size="sm" />
                <div>
                  <div className="font-medium text-sm">{player.name}</div>
                  <div className="text-xs text-muted-foreground">{player.role}</div>
                </div>
              </div>
              <Button size="sm" variant="ghost" onClick={() => onNavigate('profile')}>View</Button>
            </div>
          ))}
        </Card>

        <Card className="p-6">
          <h2 className="font-bold mb-3">Open Jobs</h2>
          {(org?.jobs || []).map((job: any) => (
            <div key={job.id} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{job.title}</div>
              <div className="text-xs text-muted-foreground">{job.location} • {job.type}</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};
