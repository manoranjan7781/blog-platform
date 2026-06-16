import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await blogAPI.getAll({ author: user._id, limit: 100 });
        setBlogs(data.data);
      } catch {
        toast.error('Failed to load your blogs');
      } finally {
        setLoading(false);
      }
    };

    if (user?._id) fetchMyBlogs();
  }, [user]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;

    try {
      await blogAPI.delete(id);
      setBlogs((prev) => prev.filter((b) => b._id !== id));
      toast.success('Blog deleted successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete blog');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-600">Manage your blog posts</p>
        </div>
        <Link to="/create" className="btn-primary">
          + Create New Blog
        </Link>
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-600">{blogs.length}</p>
          <p className="text-sm text-gray-600">Total Posts</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-600">
            {blogs.filter((b) => {
              const weekAgo = new Date();
              weekAgo.setDate(weekAgo.getDate() - 7);
              return new Date(b.createdAt) > weekAgo;
            }).length}
          </p>
          <p className="text-sm text-gray-600">This Week</p>
        </div>
        <div className="card text-center">
          <p className="text-3xl font-bold text-primary-600">{user?.name?.charAt(0) || '?'}</p>
          <p className="text-sm text-gray-600">Author</p>
        </div>
      </div>

      {blogs.length === 0 ? (
        <EmptyState
          title="No blogs yet"
          description="You haven't created any blog posts yet. Start writing your first story!"
          icon={
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          }
          action={
            <Link to="/create" className="btn-primary">
              Write Your First Blog
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex-1">
                <Link
                  to={`/blog/${blog._id}`}
                  className="text-lg font-semibold text-gray-900 hover:text-primary-600"
                >
                  {blog.title}
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                  {blog.content.slice(0, 120)}...
                </p>
                <p className="mt-2 text-xs text-gray-400">
                  Created {formatDate(blog.createdAt)} · Updated {formatDate(blog.updatedAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <Link to={`/edit/${blog._id}`} className="btn-secondary text-sm">
                  Edit
                </Link>
                <button onClick={() => handleDelete(blog._id)} className="btn-danger text-sm">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
