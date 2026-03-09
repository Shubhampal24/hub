import { readStore, writeStore, nextId } from '../lib/store.js';

export async function listJobs(req, res) {
  try {
    const store = await readStore();
    return res.json({ jobs: store.jobs, config: store.config });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch jobs' });
  }
}

export async function createJob(req, res) {
  try {
    const store = await readStore();
    const payload = req.body || {};

    const requiredFields = ['title', 'game', 'role', 'rank', 'salary', 'type', 'location', 'description'];
    const missing = requiredFields.find((key) => !payload[key] || !String(payload[key]).trim());
    if (missing) {
      return res.status(400).json({ message: `Field ${missing} is required` });
    }

    const newJob = {
      id: nextId('j', store.jobs),
      orgId: 'o1',
      orgName: 'Team Liquid',
      orgLogo: 'https://picsum.photos/seed/liquid/100/100',
      title: payload.title,
      game: payload.game,
      role: payload.role,
      rank: payload.rank,
      rankRequirement: payload.rank,
      salary: payload.salary,
      type: payload.type,
      location: payload.location,
      description: payload.description,
      postedAt: 'Just now',
      applicants: 0,
      new: 0,
      status: 'Active',
      requirements: payload.requirements || [],
      benefits: payload.benefits || [],
    };

    store.jobs.unshift(newJob);
    await writeStore(store);

    return res.status(201).json(newJob);
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to create job' });
  }
}
