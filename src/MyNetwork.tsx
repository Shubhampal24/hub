import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar } from './components/UI';
import { apiGet } from './api';

export const MyNetwork = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>({ pendingRequests: [], suggestedPeople: [] });

  useEffect(() => {
    apiGet('/api/network').then(setData).catch(() => undefined);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      <Card className="p-6">
        <h2 className="font-bold mb-4">Invitations</h2>
        {(data.pendingRequests || []).map((req: any) => (
          <div key={req.id} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
            <div className="flex items-center gap-3">
              <Avatar src={req.avatar} fallback="U" />
              <div>
                <div className="font-medium">{req.name}</div>
                <div className="text-xs text-muted-foreground">{req.role}</div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Ignore</Button>
              <Button size="sm">Accept</Button>
            </div>
          </div>
        ))}
      </Card>

      <Card className="p-6">
        <h2 className="font-bold mb-4">People You May Know</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(data.suggestedPeople || []).map((person: any) => (
            <Card key={person.id} className="p-4">
              <div className="flex items-center gap-3 mb-3">
                <Avatar src={person.avatar} fallback="U" />
                <div>
                  <div className="font-medium">{person.name}</div>
                  <div className="text-xs text-muted-foreground">{person.role}</div>
                </div>
              </div>
              <Button className="w-full" size="sm" onClick={() => onNavigate('profile')}>Connect</Button>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
};

