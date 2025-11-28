export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  post_count: number;
}

export interface Tag {
  id: number;
  name: string;
  slug: string;
  post_count: number;
}

export interface Comment {
  id: number;
  post: number;
  author: User;
  content: string;
  created_at: string;
  is_approved: boolean;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  author: User;
  category: Category;
  tags: Tag[];
  content: string;
  excerpt: string;
  featured_image?: string;
  status: 'draft' | 'published';
  published_at: string;
  meta_title: string;
  meta_description: string;
  comments?: Comment[];
  comment_count?: number;
  created_at: string;
  updated_at: string;
}