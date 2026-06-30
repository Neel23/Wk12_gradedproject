import User from '../models/User.js';
import Question from '../models/Question.js';
import Answer from '../models/Answer.js';
import { createAppError } from '../utils/createAppError.js';

export const toggleBookmarkService = async (userId, questionId) => {
    const user = await User.findById(userId);
    if (!user) throw createAppError('User not found', 404);

    const question = await Question.findById(questionId);
    if (!question) throw createAppError('Question not found', 404);

    const isCurrentlyBookmarked = user.bookmarks.some(
        (id) => id.toString() === questionId.toString()
    );

    if (isCurrentlyBookmarked) {
        user.bookmarks.pull(questionId);
    } else {
        user.bookmarks.push(questionId);
    }
    await user.save();

    return { isBookmarked: !isCurrentlyBookmarked };
};

export const getUserBookmarksService = async (userId) => {
    const user = await User.findById(userId).populate({
        path: 'bookmarks',
        populate: [
            { path: 'author', select: 'name' },
            { path: 'tags' },
        ],
    });
    if (!user) throw createAppError('User not found', 404);

    const questions = await Promise.all(
        user.bookmarks.map(async (q) => {
            const answerCount = await Answer.countDocuments({ questionId: q._id });
            return { ...q.toObject(), answerCount };
        })
    );

    return questions;
};
