import express from 'express';
import authRoutes from './routes/authRoutes.js';
import feedRoutes from './routes/feedRoutes.js';
import jobsRoutes from './routes/jobsRoutes.js';
import playersRoutes from './routes/playersRoutes.js';
import organizationsRoutes from './routes/organizationsRoutes.js';
import engagementRoutes from './routes/engagementRoutes.js';
import messagingRoutes from './routes/messagingRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';

const app = express();
const PORT = Number(process.env.API_PORT || 4000);

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.APP_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  next();
});

app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/jobs', jobsRoutes);
app.use('/api/players', playersRoutes);
app.use('/api/organizations', organizationsRoutes);
app.use('/api', engagementRoutes);
app.use('/api/messaging', messagingRoutes);
app.use('/api/dashboards', dashboardRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'Not found' });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`API server running on http://127.0.0.1:${PORT}`);
});
