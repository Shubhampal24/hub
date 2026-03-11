import Post from '../models/Post.js';

class FeedService {
    static async createPost(userId, content, mediaUrl) {
        return await Post.create(userId, content, mediaUrl);
    }

    static async getFeed(limit = 20, offset = 0) {
        return await Post.getFeed(limit, offset);
    }

    static async likePost(postId) {
        const post = await Post.like(postId);
        if (!post) {
            throw { statusCode: 404, message: 'Post not found' };
        }
        return post;
    }
}

export default FeedService;
