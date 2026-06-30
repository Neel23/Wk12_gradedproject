import * as bookmarkService from '../services/bookmarkService.js';

export const toggleBookmark = async (req, res, next) => {
    try {
        const { id: questionId } = req.params;
        const data = await bookmarkService.toggleBookmarkService(req.user.id, questionId);
        res.status(200).json({
            success: true,
            message: data.isBookmarked ? 'Bookmarked' : 'Unbookmarked',
            data,
        });
    } catch (err) {
        next(err);
    }
};

export const getBookmarks = async (req, res, next) => {
    try {
        const data = await bookmarkService.getUserBookmarksService(req.user.id);
        res.status(200).json({
            success: true,
            message: 'Bookmarks fetched successfully',
            data,
        });
    } catch (err) {
        next(err);
    }
};
