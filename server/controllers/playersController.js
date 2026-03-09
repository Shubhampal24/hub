import { readStore } from '../lib/store.js';

export async function listPlayers(req, res) {
  try {
    const store = await readStore();
    return res.json({ players: store.players });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch players' });
  }
}

export async function getPlayerProfile(req, res) {
  try {
    const store = await readStore();
    const { id } = req.params;
    if (id === 'p1' || id === 'me') {
      return res.json(store.playerProfile);
    }

    const base = store.players.find((p) => p.id === id);
    if (!base) {
      return res.status(404).json({ message: 'Player not found' });
    }

    return res.json({
      ...store.playerProfile,
      ...base,
      fullName: base.username,
      bio: `${base.username} is competing in ${base.game}.`,
      roleType: base.role,
      primaryGame: base.game,
      rank: base.rank,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || 'Failed to fetch profile' });
  }
}
