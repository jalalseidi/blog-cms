import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { tagsAPI } from '../services/api';
import type { Tag } from '../types';

export default function Tags() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tagsAPI.getAll().then((response) => {
      const data = Array.isArray(response.data) ? response.data : response.data.results || [];
      setTags(data);
      setLoading(false);
    }).catch((error) => {
      console.error('Error fetching tags:', error);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Tags</h1>
      
      <div className="flex flex-wrap gap-4">
        {tags.map((tag) => (
          <Link
            key={tag.id}
            to={`/?tag=${tag.slug}`}
            className="px-6 py-3 bg-blue-100 hover:bg-blue-200 text-blue-800 rounded-full transition-colors"
          >
            <span className="font-semibold">{tag.name}</span>
            <span className="ml-2 text-sm text-blue-600">({tag.post_count})</span>
          </Link>
        ))}
      </div>
      
      {tags.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          No tags found. Create some in the admin panel!
        </div>
      )}
    </div>
  );
}
