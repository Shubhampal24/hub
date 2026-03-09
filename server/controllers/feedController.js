import { readStore, writeStore, nextId } from '../lib/store.js';

export async function getFeed(req, res) {
  try {
    const store = await readStore();
    return res.json({ ...store.feed, posts: store.posts });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch feed' });
  }
}

export async function createPost(req, res) {
  try {
    const store = await readStore();
    const { content, type = 'update', image, video } = req.body;

    if (!content || !String(content).trim()) {
      return res.status(400).json({ message: 'Post content is required' });
    }

    const post = {
      id: nextId('p', store.posts),
      authorId: 'p1',
      authorName: store.feed.profileSummary.username,
      authorAvatar: store.feed.profileSummary.avatar,
      authorTitle: store.feed.profileSummary.title,
      content: String(content).trim(),
      image: image || undefined,
      video: video || undefined,
      likes: 0,
      comments: 0,
      shares: 0,
      createdAt: 'Just now',
      type,
    };

    store.posts.unshift(post);
    await writeStore(store);

    return res.status(201).json(post);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create post' });
  }
}
