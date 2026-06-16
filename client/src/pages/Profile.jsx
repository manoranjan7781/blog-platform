import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { authAPI, blogAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [blogCount, setBlogCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileRes, blogsRes] = await Promise.all([
          authAPI.getProfile(),
          blogAPI.getAll({ author: user._id, limit: 1 }),
        ]);
        setProfile(profileRes.data.data);
        setBlogCount(blogsRes.data.pagination.total);
      } catch {
        setProfile(user);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchProfile();
  }, [user]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="card">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left">
          <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary-100 text-3xl font-bold text-primary-700 sm:mb-0 sm:mr-6">
            {getInitials(profile?.name)}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">{profile?.name}</h1>
            <p className="mt-1 text-gray-600">{profile?.email}</p>
            <p className="mt-2 text-sm text-gray-400">
              Member since {formatDate(profile?.createdAt)}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-4 border-t border-gray-100 pt-8 sm:grid-cols-2">
          <div className="rounded-lg bg-gray-50 p-4 text-center">
            <p className="text-2xl font-bold text-primary-600">{blogCount}</p>
            <p className="text-sm text-gray-600">Blog Posts</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-4 text-center">
            <p className="text-2xl font-bold text-primary-600">Active</p>
            <p className="text-sm text-gray-600">Account Status</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-100 pt-8">
          <Link to="/dashboard" className="btn-primary">
            My Dashboard
          </Link>
          <Link to="/create" className="btn-secondary">
            Write a Blog
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
