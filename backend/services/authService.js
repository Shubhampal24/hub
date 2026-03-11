import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { query } from '../config/database.js';
import { config } from '../config/env.js';

class AuthService {
    static async signup(email, password, role) {
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            throw { statusCode: 400, message: 'User already exists' };
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        // Default username base
        const baseUsername = email.split('@')[0];

        // Transaction for creating user and profile
        await query('BEGIN');
        try {
            const newUser = await User.create({ email, passwordHash, role });

            if (role === 'player') {
                const text = `INSERT INTO player_profiles (user_id, username) VALUES ($1, $2)`;
                await query(text, [newUser.id, `${baseUsername}_${Date.now()}`]);
            } else if (role === 'org') {
                const text = `INSERT INTO org_profiles (user_id, org_name) VALUES ($1, $2)`;
                await query(text, [newUser.id, 'My Organization']);
            }

            await query('COMMIT');

            const token = this.generateToken(newUser);
            return { user: newUser, token };
        } catch (error) {
            await query('ROLLBACK');
            throw error;
        }
    }

    static async login(email, password) {
        const user = await User.findByEmail(email);
        if (!user) {
            throw { statusCode: 401, message: 'Invalid credentials' };
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            throw { statusCode: 401, message: 'Invalid credentials' };
        }

        const { password_hash, ...userWithoutPassword } = user;
        const token = this.generateToken(userWithoutPassword);

        return { user: userWithoutPassword, token };
    }

    static generateToken(user) {
        return jwt.sign(
            { id: user.id, role: user.role, email: user.email },
            config.jwtSecret,
            { expiresIn: config.jwtExpiresIn }
        );
    }
}

export default AuthService;
