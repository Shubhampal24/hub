import { readStore } from '../lib/store.js';

export async function getNotifications(req, res) {
  try {
    const store = await readStore();
    return res.json(store.notifications);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch notifications' });
  }
}

export async function getNetwork(req, res) {
  try {
    const store = await readStore();
    return res.json(store.network);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch network' });
  }
}
