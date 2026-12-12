
import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@clerk/react';
import './Admin.css';
import BacktoHomeBtn from '../BacktoHomeBtn'

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

const AdminDashboard = () => {
const { getToken, isSignedIn, isLoaded } = useAuth();
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  const fetchBlogs = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const token = await getToken();

      if (!token) {
        throw new Error('Please login to access the admin dashboard.');
      }

      const response = await fetch(`${API_URL}/api/blogs/admin/blogs`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load admin blogs.');
      }

      setBlogs(data.blogs || []);
      setStats(data.stats || {
        total: 0,
        published: 0,
        drafts: 0,
      });
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, [getToken]);

 useEffect(() => {
  if (!isLoaded) return;

  if (isSignedIn) {
    fetchBlogs();
  } else {
    setLoading(false);
    setError('Please login to access the admin dashboard.');
  }
}, [isLoaded, isSignedIn, fetchBlogs]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete this blog?'
    );

    if (!confirmed) return;

    try {
      const token = await getToken();

      const response = await fetch(
        `${API_URL}/api/blogs/admin/blogs/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete blog.');
      }

      await fetchBlogs();
    } catch (err) {
      alert(err.message || 'Unable to delete blog.');
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    if (filter === 'all') return true;
    return blog.status === filter;
  });

  if (!isLoaded || loading)  {
    return (
      <div className="container py-5 text-center">
        Loading admin dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <h3>Admin Dashboard</h3>
        <p className="text-danger">{error}</p>
        <button className="btn btn-dark" onClick={fetchBlogs}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="container py-5">
      <BacktoHomeBtn/>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <h2 className="mb-1">Admin Dashboard</h2>
          <p className="text-muted mb-0">
            Manage your blogs, drafts and published posts.
          </p>
        </div>

        <button
          className="btn btn-dark"
          onClick={() => navigate('/admin/create')}
        >
          + Create New Blog
        </button>
      </div>

      {/* Statistics */}
      <div className="row g-3 mb-5">
        <div className="col-md-4">
          <div className="card p-3 h-100">
            <p className="text-muted mb-2">Total Blogs</p>
            <h2>{stats.total}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 h-100">
            <p className="text-muted mb-2">Published Blogs</p>
            <h2>{stats.published}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 h-100">
            <p className="text-muted mb-2">Draft Blogs</p>
            <h2>{stats.drafts}</h2>
          </div>
        </div>
      </div>

      {/* Blog list */}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-3">
        <h4 className="mb-0">Manage Blogs</h4>

        <select
          className="form-select"
          style={{ maxWidth: '190px' }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Blogs</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
        </select>
      </div>

      {filteredBlogs.length === 0 ? (
        <div className="border rounded p-5 text-center">
          <h5>No blogs found</h5>
          <p className="text-muted mb-3">
            Create your first blog or choose another filter.
          </p>
          <button
            className="btn btn-dark"
            onClick={() => navigate('/admin/create')}
          >
            Create Blog
          </button>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead>
              <tr>
                <th>Blog</th>
                <th>Category</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredBlogs.map((blog) => (
                <tr key={blog._id}>
                  <td style={{ minWidth: '220px' }}>
                    <div className="d-flex align-items-center gap-3">
                      {blog.coverImage ? (
                        <img
                          src={blog.coverImage}
                          alt={blog.title}
                          style={{
                            width: '65px',
                            height: '50px',
                            objectFit: 'cover',
                            borderRadius: '6px',
                          }}
                        />
                      ) : null}

                      <div>
                        <strong>{blog.title}</strong>
                        <div className="text-muted small">
                          {blog.authorName || 'Author'}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td>{blog.category}</td>

                  <td>
                    <span
                      className={`badge ${
                        blog.status === 'published'
                          ? 'bg-success'
                          : 'bg-secondary'
                      }`}
                    >
                      {blog.status}
                    </span>
                  </td>

                  <td>
                    {blog.createdAt
                      ? new Date(blog.createdAt).toLocaleDateString()
                      : '—'}
                  </td>

                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-outline-dark"
                        onClick={() => navigate(`/admin/edit/${blog._id}`)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(blog._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

export default AdminDashboard;
