import { readStore } from '../lib/store.js';

export async function getOrganizationProfile(req, res) {
  try {
    const store = await readStore();
    const { id } = req.params;

    if (id !== 'o1') {
      return res.status(404).json({ message: 'Organization not found' });
    }

    const jobs = store.jobs.filter((job) => job.orgId === id);
    return res.json({ ...store.organizationProfile, jobs });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch organization' });
  }
}
