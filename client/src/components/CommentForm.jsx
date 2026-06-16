import { useState } from 'react';
import toast from 'react-hot-toast';
import { commentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const CommentForm = ({ blogId, onCommentAdded }) => {
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { isAuthenticated } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await commentAPI.create(blogId, { text: text.trim() });
      setText('');
      toast.success('Comment added!');
      onCommentAdded(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add comment');
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center text-sm text-gray-600">
        Please log in to leave a comment.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your comment..."
        rows={3}
        className="input-field resize-none"
        maxLength={1000}
      />
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{text.length}/1000</span>
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? <LoadingSpinner size="sm" /> : 'Post Comment'}
        </button>
      </div>
    </form>
  );
};

export default CommentForm;
