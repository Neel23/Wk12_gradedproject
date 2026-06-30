import { useDispatch, useSelector } from "react-redux";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import { toggleBookmark } from "../../reducers/userSlice.js";

const BookmarkButton = ({ question }) => {
  const dispatch = useDispatch();
  const userInfo = useSelector((state) => state.user.userInfo);
  const bookmarkedQuestions = useSelector(
    (state) => state.user.bookmarkedQuestions,
  );

  const isBookmarked = bookmarkedQuestions.some((q) => q._id === question._id);

  const handleClick = (e) => {
    e.preventDefault();
    if (!userInfo) {
      alert("You must be logged in to bookmark questions");
      return;
    }
    dispatch(toggleBookmark({ questionId: question._id, question }));
  };

  return (
    <button
      onClick={handleClick}
      className="btn btn-link p-0 text-secondary"
      title={isBookmarked ? "Remove bookmark" : "Bookmark this question"}
      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark this question"}
    >
      {isBookmarked ? (
        <FaBookmark className="text-warning" />
      ) : (
        <FaRegBookmark />
      )}
    </button>
  );
};

export default BookmarkButton;
