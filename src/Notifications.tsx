import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar } from './components/UI';
import { apiGet } from './api';

export const Notifications = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>({ tabs: [], items: [] });

  useEffect(() => {
    apiGet('/api/notifications').then(setData).catch(() => undefined);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 pt-24 pb-12 space-y-4">
      <h1 className="text-2xl font-bold">Notifications</h1>
      {(data.items || []).map((notif: any) => (
        <Card key={notif.id} className="p-4">
          <div className="flex gap-3">
            {notif.avatar ? <Avatar src={notif.avatar} fallback="N" /> : <div className="w-10 h-10 rounded-full bg-muted" />}
            <div className="flex-1">
              <div className="font-medium">{notif.title}</div>
              <div className="text-sm text-muted-foreground">{notif.content}</div>
              <div className="text-xs text-muted-foreground mt-1">{notif.time}</div>
            </div>
            {notif.type === 'job' && <Button size="sm" onClick={() => onNavigate('explore-jobs')}>View Job</Button>}
          </div>
        </Card>
      ))}
    </div>
  );
};

