import React, { useEffect, useState } from 'react';
import { Card, Avatar, Badge } from './components/UI';
import { apiGet } from './api';

export const AdminDashboard = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    apiGet('/api/dashboards/admin').then(setData).catch(() => undefined);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-4">
        {(data?.stats || []).map((stat: any) => (
          <Card key={stat.label} className="p-4">
            <div className="text-xs text-muted-foreground">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-xs text-muted-foreground">{stat.change}</div>
          </Card>
        ))}
      </div>

      <Card className="p-4">
        <h2 className="font-bold mb-3">Users & Organizations</h2>
        <div className="space-y-2">
          {(data?.rows || []).map((row: any) => (
            <div key={`${row.name}-${row.email}`} className="flex items-center justify-between border-b border-border py-2 last:border-b-0">
              <div className="flex items-center gap-3">
                <Avatar src={row.avatar} fallback="U" size="sm" />
                <div>
                  <div className="font-medium text-sm">{row.name}</div>
                  <div className="text-xs text-muted-foreground">{row.email}</div>
                </div>
              </div>
              <Badge variant={row.status === 'Active' || row.status === 'Verified' ? 'success' : 'outline'}>{row.status}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

