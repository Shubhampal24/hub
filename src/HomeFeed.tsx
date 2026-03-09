import React, { useEffect, useState } from 'react';
import { Button, Card, Avatar } from './components/UI';
import { apiGet, apiPost } from './api';

export const HomeFeed = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  const [data, setData] = useState<any>(null);
  const [postContent, setPostContent] = useState('');

  const load = async () => {
    const response = await apiGet('/api/feed');
    setData(response);
  };

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  const createPost = async () => {
    if (!postContent.trim()) return;
    await apiPost('/api/feed/posts', { content: postContent, type: 'update' });
    setPostContent('');
    await load();
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-24 pb-12 space-y-6">
      <Card className="p-4">
        <div className="flex gap-3">
          <Avatar src={data?.profileSummary?.avatar} fallback="U" />
          <textarea
            value={postContent}
            onChange={(e) => setPostContent(e.target.value)}
            placeholder="Share an update"
            className="w-full min-h-24 bg-muted rounded-lg p-3"
          />
        </div>
        <div className="flex justify-end mt-3">
          <Button onClick={createPost} disabled={!postContent.trim()}>Post</Button>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4 md:col-span-2 space-y-4">
          <h2 className="font-bold">Feed</h2>
          {(data?.posts || []).map((post: any) => (
            <Card key={post.id} className="p-4">
              <div className="flex gap-3">
                <Avatar src={post.authorAvatar} fallback={post.authorName?.[0] || 'U'} />
                <div className="flex-1">
                  <div className="font-bold">{post.authorName}</div>
                  <div className="text-xs text-muted-foreground">{post.createdAt}</div>
                </div>
              </div>
              <p className="mt-3 text-sm">{post.content}</p>
              <div className="mt-2 text-xs text-muted-foreground">{post.likes} likes • {post.comments} comments • {post.shares} shares</div>
            </Card>
          ))}
        </Card>

        <Card className="p-4 space-y-3">
          <h2 className="font-bold">Suggested</h2>
          {(data?.suggestions || []).map((item: any) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar src={item.avatar} fallback={item.name?.[0] || 'U'} size="sm" />
                <div>
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.type}</div>
                </div>
              </div>
              <Button size="sm" variant="outline" onClick={() => onNavigate(item.page)}>View</Button>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

