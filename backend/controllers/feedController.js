import FeedService from '../services/feedService.js';
import { sendSuccess } from '../utils/responseHandler.js';

export const createPost = async (req, res, next) => {
    try {
        const { content } = req.body;

        // Check if media was uploaded
        let mediaUrl = null;
        if (req.file) {
            // Create a URL path to access the file statically
            mediaUrl = `/uploads/${req.file.filename}`;
        }

        const post = await FeedService.createPost(req.user.id, content, mediaUrl);
        sendSuccess(res, { post }, 'Post created successfully', 201);
    } catch (error) {
        next(error);
    }
};

export const getFeed = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 20;
        const offset = parseInt(req.query.offset) || 0;
        
        // Import query locally or you can instantiate it at the top, but we'll import it
        const { query } = await import('../config/database.js');

        const feed = await FeedService.getFeed(limit, offset);
        
        // Fetch dynamic suggestions
        const { rows: suggestions } = await query(`
            SELECT user_id as id, org_name as name, logo_url as avatar, 'Organization' as type, 'explore-organizations' as page 
            FROM org_profiles 
            ORDER BY RANDOM() LIMIT 3
        `);

        res.json({
            profileSummary: { avatar: '' },
            posts: feed.map(p => ({
                id: p.id,
                authorAvatar: p.author_avatar,
                authorName: p.author_name,
                createdAt: p.created_at,
                content: p.content,
                likes: p.likes_count,
                comments: p.comments_count,
                shares: 0
            })),
            suggestions: suggestions
        });
    } catch (error) {
        next(error);
    }
};

export const likePost = async (req, res, next) => {
    try {
        const { id } = req.params;
        const post = await FeedService.likePost(id);
        sendSuccess(res, { post }, 'Post liked');
    } catch (error) {
        next(error);
    }
};
