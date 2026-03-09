import { readStore } from '../lib/store.js';

export async function getPlayerDashboard(req, res) {
  try {
    const store = await readStore();
    return res.json(store.playerDashboard);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch player dashboard' });
  }
}

export async function getOrganizationDashboard(req, res) {
  try {
    const store = await readStore();
    return res.json(store.organizationDashboard);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch org dashboard' });
  }
}

export async function getAdminDashboard(req, res) {
  try {
    const store = await readStore();
    return res.json(store.adminDashboard);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch admin dashboard' });
  }
}
