import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const excerpt = blog.content.length > 150 ? `${blog.content.slice(0, 150)}...` : blog.content;

  return (
    <article className="card group flex flex-col">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-sm font-semibold text-primary-700">
          {blog.author?.name?.charAt(0).toUpperCase() || '?'}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{blog.author?.name || 'Unknown'}</p>
          <p className="text-xs text-gray-500">{formatDate(blog.createdAt)}</p>
        </div>
      </div>

      <Link to={`/blog/${blog._id}`} className="flex-1">
        <h2 className="mb-2 text-lg font-bold text-gray-900 transition group-hover:text-primary-600">
          {blog.title}
        </h2>
        <p className="mb-4 text-sm leading-relaxed text-gray-600">{excerpt}</p>
      </Link>

      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-xs text-gray-400">
          Updated {formatDate(blog.updatedAt)}
        </span>
        <Link
          to={`/blog/${blog._id}`}
          className="text-sm font-semibold text-primary-600 transition hover:text-primary-700"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
};

export default BlogCard;
