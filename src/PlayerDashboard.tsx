import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar, Badge } from './components/UI';
import { apiGet } from './api';

export const PlayerDashboard = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiGet('/api/dashboards/player').then(setData).catch(() => undefined);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      <Card className="p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Player Dashboard</h1>
          <p className="text-sm text-muted-foreground">Welcome back, {data?.welcomeName}</p>
        </div>
        <Badge variant="primary">Global Rank {data?.globalRank}</Badge>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-bold mb-3">Recommended Jobs</h2>
          {(data?.recommendedJobs || []).map((job: any) => (
            <div key={`${job.team}-${job.role}`} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{job.role}</div>
              <div className="text-xs text-muted-foreground">{job.team} • {job.location}</div>
            </div>
          ))}
          <Button className="mt-4" onClick={() => onNavigate('explore-jobs')}>View Jobs</Button>
        </Card>

        <Card className="p-6">
          <h2 className="font-bold mb-3">Applications</h2>
          {(data?.applicationStatus || []).map((app: any) => (
            <div key={`${app.team}-${app.role}`} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{app.team}</div>
              <div className="text-xs text-muted-foreground">{app.role} • {app.status}</div>
            </div>
          ))}
        </Card>
      </div>

      <Card className="p-6">
        <h2 className="font-bold mb-3">Recent Highlights</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {(data?.recentHighlights || []).map((clip: any) => (
            <div key={clip.image}>
              <img src={clip.image} alt={clip.title} className="w-full rounded-lg" referrerPolicy="no-referrer" />
              <div className="text-sm font-medium mt-1">{clip.title}</div>
              <div className="text-xs text-muted-foreground">{clip.views} views • {clip.date}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

