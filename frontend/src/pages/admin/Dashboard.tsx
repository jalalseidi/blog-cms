import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI, categoriesAPI } from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalPosts: 0,
    totalCategories: 0,
    totalComments: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [postsRes, categoriesRes] = await Promise.all([
          postsAPI.getAll(),
          categoriesAPI.getAll()
        ]);
        
        const postsData = Array.isArray(postsRes.data) ? postsRes.data : postsRes.data.results || [];
        const categoriesData = Array.isArray(categoriesRes.data) ? categoriesRes.data : categoriesRes.data.results || [];
        
        setStats({
          totalPosts: postsData.length,
          totalCategories: categoriesData.length,
          totalComments: 0 // Will be updated once comments endpoint is configured
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Posts</h3>
          <p className="text-3xl font-bold text-blue-600">{stats.totalPosts}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Categories</h3>
          <p className="text-3xl font-bold text-green-600">{stats.totalCategories}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Comments</h3>
          <p className="text-3xl font-bold text-purple-600">{stats.totalComments}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
        <div className="space-y-2">
          <Link
            to="/admin/posts/new"
            className="block w-full text-left px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create New Post
          </Link>
          <Link
            to="/admin/posts"
            className="block w-full text-left px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Manage Posts
          </Link>
          <a
            href="http://127.0.0.1:8000/admin/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-left px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
          >
            Django Admin Panel →
          </a>
        </div>
      </div>
    </div>
  );
}
