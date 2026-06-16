import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { blogAPI, commentAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import CommentForm from '../components/CommentForm';
import CommentList from '../components/CommentList';

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, commentsRes] = await Promise.all([
          blogAPI.getById(id),
          commentAPI.getByBlog(id),
        ]);
        setBlog(blogRes.data.data);
        setComments(commentsRes.data.data);
      } catch {
        toast.error('Blog not found');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleCommentAdded = (newComment) => {
    setComments((prev) => [newComment, ...prev]);
  };

  const handleCommentDeleted = (commentId) => {
    setComments((prev) => prev.filter((c) => c._id !== commentId));
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Blog not found</h1>
        <Link to="/" className="btn-primary mt-4 inline-flex">
          Back to Home
        </Link>
      </div>
    );
  }

  const isOwner = user?._id === blog.author?._id;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <article className="card mb-8">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100 text-lg font-semibold text-primary-700">
            {blog.author?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{blog.author?.name}</p>
            <p className="text-sm text-gray-500">Published {formatDate(blog.createdAt)}</p>
            {blog.updatedAt !== blog.createdAt && (
              <p className="text-xs text-gray-400">Updated {formatDate(blog.updatedAt)}</p>
            )}
          </div>
        </div>

        <h1 className="mb-6 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">
          {blog.title}
        </h1>

        <div className="prose prose-gray max-w-none">
          {blog.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4 leading-relaxed text-gray-700">
              {paragraph}
            </p>
          ))}
        </div>

        {isOwner && (
          <div className="mt-8 flex gap-3 border-t border-gray-100 pt-6">
            <Link to={`/edit/${blog._id}`} className="btn-secondary">
              Edit
            </Link>
          </div>
        )}
      </article>

      <section className="card">
        <h2 className="mb-6 text-xl font-bold text-gray-900">
          Comments ({comments.length})
        </h2>

        <div className="mb-8">
          <CommentForm blogId={id} onCommentAdded={handleCommentAdded} />
        </div>

        <CommentList comments={comments} onCommentDeleted={handleCommentDeleted} />
      </section>
    </div>
  );
};

export default BlogDetails;
