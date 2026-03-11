import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar } from './components/UI';
import { apiGet } from './api';

export const OrganizationDashboard = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiGet('/api/dashboards/organization').then(setData).catch(() => undefined);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Organization Dashboard</h1>
        <Button onClick={() => onNavigate('post-job')}>Post Job</Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(data?.stats || []).map((stat: any) => (
          <Card key={stat.label} className="p-4">
            <div className="text-xs text-muted-foreground">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h2 className="font-bold mb-3">Active Jobs</h2>
          {(data?.activeJobs || []).map((job: any) => (
            <div key={job.title} className="py-2 border-b border-border last:border-b-0">
              <div className="font-medium">{job.title}</div>
              <div className="text-xs text-muted-foreground">{job.applicants} applicants • {job.posted}</div>
            </div>
          ))}
        </Card>

        <Card className="p-6">
          <h2 className="font-bold mb-3">Recent Applicants</h2>
          {(data?.recentApplicants || []).map((a: any) => (
            <div key={a.name} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
              <div className="flex items-center gap-2">
                <Avatar src={a.avatar} fallback="A" size="sm" />
                <div>
                  <div className="font-medium text-sm">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.role}</div>
                </div>
              </div>
              <div className="text-xs font-medium">{a.score}%</div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

