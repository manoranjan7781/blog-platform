import toast from 'react-hot-toast';
import { commentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EmptyState from './EmptyState';

const CommentList = ({ comments, onCommentDeleted }) => {
  const { user } = useAuth();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDelete = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await commentAPI.delete(commentId);
      toast.success('Comment deleted');
      onCommentDeleted(commentId);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete comment');
    }
  };

  if (comments.length === 0) {
    return (
      <EmptyState
        title="No comments yet"
        description="Be the first to share your thoughts on this blog post."
        icon={
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        }
      />
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment._id} className="rounded-lg border border-gray-100 bg-gray-50 p-4">
          <div className="mb-2 flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-700">
                {comment.userId?.name?.charAt(0).toUpperCase() || '?'}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {comment.userId?.name || 'Unknown'}
                </p>
                <p className="text-xs text-gray-500">{formatDate(comment.createdAt)}</p>
              </div>
            </div>
            {user?._id === comment.userId?._id && (
              <button
                onClick={() => handleDelete(comment._id)}
                className="text-xs font-medium text-red-600 transition hover:text-red-700"
              >
                Delete
              </button>
            )}
          </div>
          <p className="text-sm leading-relaxed text-gray-700">{comment.text}</p>
        </div>
      ))}
    </div>
  );
};

export default CommentList;
