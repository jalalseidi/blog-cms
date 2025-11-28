import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { categoriesAPI } from '../services/api';
import type { Category } from '../types';

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoriesAPI.getAll().then((response) => {
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      setCategories(data);
      setLoading(false);
    }).catch((error) => {
      console.error('Error fetching categories:', error);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Categories</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <h2 className="text-2xl font-bold mb-2 text-blue-600">{category.name}</h2>
            <p className="text-gray-600 mb-4">{category.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{category.post_count} posts</span>
              <Link 
                to={`/?category=${category.slug}`}
                className="text-blue-600 hover:text-blue-800 font-medium"
              >
                View Posts →
              </Link>
            </div>
          </div>
        ))}
      </div>
      
      {categories.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          No categories found. Create some in the admin panel!
        </div>
      )}
    </div>
  );
}
