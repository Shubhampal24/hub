import React, { useEffect, useState } from 'react';
import { Button, Card, Input } from './components/UI';
import { apiGet, apiPost } from './api';

export const PostJob = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [config, setConfig] = useState<any>({ games: [], jobTypes: [] });
  const [formData, setFormData] = useState({
    title: '',
    game: '',
    role: '',
    rank: '',
    salary: '',
    type: 'Full-time',
    location: '',
    description: '',
    requirements: [''],
    benefits: ['']
  });

  useEffect(() => {
    apiGet('/api/jobs').then((data) => {
      setConfig(data.config || { games: [], jobTypes: [] });
    }).catch(() => undefined);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await apiPost('/api/jobs', formData);
    onNavigate('org-dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 pt-24 pb-12">
      <Card className="p-6">
        <h1 className="text-2xl font-bold mb-4">Post New Job</h1>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input placeholder="Title" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required />
          <div className="grid md:grid-cols-2 gap-3">
            <select className="h-10 bg-muted rounded-lg px-3" value={formData.game} onChange={(e) => setFormData({ ...formData, game: e.target.value })} required>
              <option value="">Select game</option>
              {(config.games || []).map((g: string) => <option key={g} value={g}>{g}</option>)}
            </select>
            <Input placeholder="Role" value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} required />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <Input placeholder="Rank Requirement" value={formData.rank} onChange={(e) => setFormData({ ...formData, rank: e.target.value })} required />
            <select className="h-10 bg-muted rounded-lg px-3" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
              {(config.jobTypes || []).map((t: string) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <Input placeholder="Location" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} required />
          <Input placeholder="Salary" value={formData.salary} onChange={(e) => setFormData({ ...formData, salary: e.target.value })} required />
          <textarea
            className="w-full min-h-32 bg-muted rounded-lg p-3"
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <Button type="submit">Publish Job</Button>
        </form>
      </Card>
    </div>
  );
};

