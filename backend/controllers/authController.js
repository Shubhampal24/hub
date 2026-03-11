import AuthService from '../services/authService.js';
import { validateEmail, validatePassword } from '../utils/validators.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const signup = async (req, res, next) => {
    try {
        const { email, password, role } = req.body;
        console.log('Signup body:', { email, title: 'Password exists?', hasPassword: !!password, role });
        
        if (!validateEmail(email)) {
            return res.status(400).json({ success: false, message: 'Invalid email format. Please enter a valid email address.' });
        }
        if (!validatePassword(password)) {
            return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
        }

        const validRoles = ['player', 'org', 'admin'];
        const userRole = validRoles.includes(role) ? role : 'player';

        const result = await AuthService.signup(email, password, userRole);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Email and password are required' });
        }

        const result = await AuthService.login(email, password);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req, res, next) => {
    try {
        // req.user is set by authMiddleware
        sendSuccess(res, { user: req.user }, 'User fetched successfully');
    } catch (error) {
        next(error);
    }
};
