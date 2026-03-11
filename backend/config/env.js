import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure variables are loaded from .env.local
dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });

export const config = {
    port: process.env.API_PORT || 4001,
    dbUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET || 'super-secret-key',
    jwtExpiresIn: '7d',
    corsOrigin: process.env.CORS_ORIGIN || '*'
};
