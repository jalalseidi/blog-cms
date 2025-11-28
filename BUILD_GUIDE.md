# Complete Build Guide - Personal Blog CMS

A comprehensive step-by-step guide to build a production-ready Django + React Blog CMS from scratch.

---

## 📋 Table of Contents

1. [Project Setup](#1-project-setup)
2. [Django Backend Development](#2-django-backend-development)
3. [React Frontend Development](#3-react-frontend-development)
4. [Integration & Testing](#4-integration--testing)
5. [Deployment](#5-deployment)

---

## 1. Project Setup

### Step 1.1: Install Prerequisites

**Install Python 3.11+**
```powershell
# Check Python version
python --version

# If not installed, download from python.org
```

**Install PostgreSQL**
```powershell
# Download from postgresql.org
# During installation, remember your password
# Default port: 5432
```

**Install Node.js 18+**
```powershell
# Check Node version
node --version

# If not installed, download from nodejs.org
```

### Step 1.2: Create Project Structure

```powershell
cd C:\Users\jalal\html-practice\3D-Portfoliol\blog-cms

# Directories should already exist:
# blog-cms/
# ├── backend/
# └── frontend/
```

---

## 2. Django Backend Development

### Step 2.1: Setup Virtual Environment

```powershell
cd backend

# Create virtual environment
python -m venv venv

# Activate it (Windows)
.\venv\Scripts\activate

# Your prompt should now show (venv)
```

### Step 2.2: Install Django Dependencies

```powershell
# Install all packages
pip install Django==4.2.7
pip install djangorestframework==3.14.0
pip install django-cors-headers==4.3.1
pip install djangorestframework-simplejwt==5.3.1
pip install psycopg2-binary==2.9.9
pip install python-decouple==3.8
pip install Pillow==10.1.0
pip install markdown==3.5.1
pip install django-filter==23.5
pip install gunicorn==21.2.0
pip install whitenoise==6.6.0

# Freeze requirements
pip freeze > requirements.txt
```

### Step 2.3: Create Django Project

```powershell
# Create Django project
django-admin startproject blog_cms .

# Create Django apps
python manage.py startapp blog
python manage.py startapp accounts
```

Your structure should now be:
```
backend/
├── venv/
├── blog_cms/
│   ├── __init__.py
│   ├── settings.py
│   ├── urls.py
│   ├── asgi.py
│   └── wsgi.py
├── blog/
│   ├── migrations/
│   ├── __init__.py
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── tests.py
│   └── views.py
├── accounts/
│   └── (same as blog)
├── manage.py
└── requirements.txt
```

### Step 2.4: Configure Database

**Create PostgreSQL Database**

```powershell
# Open PostgreSQL shell (use your password)
psql -U postgres

# In PostgreSQL shell:
CREATE DATABASE blog_cms;
CREATE USER blog_admin WITH PASSWORD 'your_secure_password';
ALTER ROLE blog_admin SET client_encoding TO 'utf8';
ALTER ROLE blog_admin SET default_transaction_isolation TO 'read committed';
ALTER ROLE blog_admin SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE blog_cms TO blog_admin;
\q
```

**Create .env file**

```powershell
# In backend/ directory
New-Item .env

# Add to .env:
SECRET_KEY=django-insecure-generate-a-new-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=blog_cms
DB_USER=blog_admin
DB_PASSWORD=your_secure_password
DB_HOST=localhost
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Step 2.5: Update settings.py

Replace `blog_cms/settings.py` with production-ready configuration:

```python
from pathlib import Path
from decouple import config
from datetime import timedelta

BASE_DIR = Path(__file__).resolve().parent.parent

SECRET_KEY = config('SECRET_KEY')
DEBUG = config('DEBUG', default=False, cast=bool)
ALLOWED_HOSTS = config('ALLOWED_HOSTS', default='localhost', cast=lambda v: [s.strip() for s in v.split(',')])

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    
    # Third party
    'rest_framework',
    'rest_framework_simplejwt',
    'rest_framework_simplejwt.token_blacklist',
    'corsheaders',
    'django_filters',
    
    # Local apps
    'blog',
    'accounts',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'blog_cms.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'blog_cms.wsgi.application'

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': config('DB_NAME'),
        'USER': config('DB_USER'),
        'PASSWORD': config('DB_PASSWORD'),
        'HOST': config('DB_HOST'),
        'PORT': config('DB_PORT'),
    }
}

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'UTC'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

MEDIA_URL = 'media/'
MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# REST Framework
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10,
    'DEFAULT_FILTER_BACKENDS': [
        'django_filters.rest_framework.DjangoFilterBackend',
        'rest_framework.filters.SearchFilter',
        'rest_framework.filters.OrderingFilter',
    ],
}

# JWT Settings
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
    'BLACKLIST_AFTER_ROTATION': True,
    'AUTH_HEADER_TYPES': ('Bearer',),
}

# CORS
CORS_ALLOWED_ORIGINS = config(
    'CORS_ALLOWED_ORIGINS',
    default='http://localhost:3000',
    cast=lambda v: [s.strip() for s in v.split(',')]
)
CORS_ALLOW_CREDENTIALS = True
```

### Step 2.6: Create Blog Models

Edit `blog/models.py`:

```python
from django.db import models
from django.contrib.auth.models import User
from django.utils.text import slugify
from django.utils import timezone

class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True, blank=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        verbose_name_plural = 'Categories'
        ordering = ['name']
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.name

class Tag(models.Model):
    name = models.CharField(max_length=50, unique=True)
    slug = models.SlugField(max_length=50, unique=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['name']
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.name

class Post(models.Model):
    STATUS_CHOICES = [
        ('draft', 'Draft'),
        ('published', 'Published'),
    ]
    
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=200, unique=True, blank=True)
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')
    category = models.ForeignKey(Category, on_delete=models.SET_NULL, null=True, related_name='posts')
    tags = models.ManyToManyField(Tag, related_name='posts', blank=True)
    
    content = models.TextField()
    excerpt = models.TextField(max_length=300, blank=True)
    featured_image = models.ImageField(upload_to='posts/%Y/%m/', blank=True, null=True)
    
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='draft')
    published_at = models.DateTimeField(null=True, blank=True)
    
    # SEO Fields
    meta_title = models.CharField(max_length=60, blank=True)
    meta_description = models.CharField(max_length=160, blank=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-published_at', '-created_at']
        indexes = [
            models.Index(fields=['-published_at']),
            models.Index(fields=['slug']),
        ]
    
    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        if self.status == 'published' and not self.published_at:
            self.published_at = timezone.now()
        if not self.meta_title:
            self.meta_title = self.title[:60]
        if not self.excerpt:
            self.excerpt = self.content[:300]
        super().save(*args, **kwargs)
    
    def __str__(self):
        return self.title

class Comment(models.Model):
    post = models.ForeignKey(Post, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name='comments')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_approved = models.BooleanField(default=True)
    
    class Meta:
        ordering = ['created_at']
    
    def __str__(self):
        return f'Comment by {self.author.username} on {self.post.title}'
```

### Step 2.7: Create Serializers

Create `blog/serializers.py`:

```python
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Post, Category, Tag, Comment

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']

class CategorySerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Category
        fields = ['id', 'name', 'slug', 'description', 'post_count', 'created_at']
    
    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()

class TagSerializer(serializers.ModelSerializer):
    post_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Tag
        fields = ['id', 'name', 'slug', 'post_count', 'created_at']
    
    def get_post_count(self, obj):
        return obj.posts.filter(status='published').count()

class CommentSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    
    class Meta:
        model = Comment
        fields = ['id', 'post', 'author', 'content', 'created_at', 'updated_at', 'is_approved']
        read_only_fields = ['author', 'created_at', 'updated_at']

class PostListSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    comment_count = serializers.SerializerMethodField()
    
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'author', 'category', 'tags',
            'excerpt', 'featured_image', 'status', 'published_at',
            'comment_count', 'created_at', 'updated_at'
        ]
    
    def get_comment_count(self, obj):
        return obj.comments.filter(is_approved=True).count()

class PostDetailSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    tags = TagSerializer(many=True, read_only=True)
    comments = CommentSerializer(many=True, read_only=True)
    
    class Meta:
        model = Post
        fields = [
            'id', 'title', 'slug', 'author', 'category', 'tags',
            'content', 'excerpt', 'featured_image', 'status',
            'published_at', 'meta_title', 'meta_description',
            'comments', 'created_at', 'updated_at'
        ]

class PostCreateUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = [
            'title', 'category', 'tags', 'content', 'excerpt',
            'featured_image', 'status', 'meta_title', 'meta_description'
        ]
```

### Step 2.8: Create Views (ViewSets)

Create `blog/views.py`:

```python
from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticatedOrReadOnly, IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from .models import Post, Category, Tag, Comment
from .serializers import (
    PostListSerializer, PostDetailSerializer, PostCreateUpdateSerializer,
    CategorySerializer, TagSerializer, CommentSerializer
)

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.filter(status='published')
    permission_classes = [IsAuthenticatedOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'tags', 'author']
    search_fields = ['title', 'content', 'excerpt']
    ordering_fields = ['published_at', 'created_at']
    lookup_field = 'slug'
    
    def get_serializer_class(self):
        if self.action == 'list':
            return PostListSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return PostCreateUpdateSerializer
        return PostDetailSerializer
    
    def get_queryset(self):
        queryset = super().get_queryset()
        # Show all posts (including drafts) for authenticated users
        if self.request.user.is_authenticated:
            queryset = Post.objects.all()
        return queryset
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
    
    @action(detail=True, methods=['get'])
    def comments(self, request, slug=None):
        post = self.get_object()
        comments = post.comments.filter(is_approved=True)
        serializer = CommentSerializer(comments, many=True)
        return Response(serializer.data)

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'

class TagViewSet(viewsets.ModelViewSet):
    queryset = Tag.objects.all()
    serializer_class = TagSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'

class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.filter(is_approved=True)
    serializer_class = CommentSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)
```

### Step 2.9: Create URLs

Create `blog/urls.py`:

```python
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PostViewSet, CategoryViewSet, TagViewSet, CommentViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet)
router.register(r'categories', CategoryViewSet)
router.register(r'tags', TagViewSet)
router.register(r'comments', CommentViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
```

Update `blog_cms/urls.py`:

```python
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/', include('blog.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

### Step 2.10: Register Models in Admin

Edit `blog/admin.py`:

```python
from django.contrib import admin
from .models import Post, Category, Tag, Comment

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'created_at']
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Tag)
class TagAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'created_at']
    prepopulated_fields = {'slug': ('name',)}

@admin.register(Post)
class PostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'status', 'published_at']
    list_filter = ['status', 'category', 'created_at']
    search_fields = ['title', 'content']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_at'
    filter_horizontal = ['tags']

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['post', 'author', 'created_at', 'is_approved']
    list_filter = ['is_approved', 'created_at']
    search_fields = ['content', 'author__username']
```

### Step 2.11: Run Migrations

```powershell
# Make migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser
# Follow prompts: username, email, password

# Run server to test
python manage.py runserver

# Visit http://localhost:8000/admin
# Login with superuser credentials
```

---

## 3. React Frontend Development

### Step 3.1: Create React App

```powershell
cd ../frontend

# Create React app with Vite and TypeScript
npm create vite@latest . -- --template react-ts

# Install dependencies
npm install

# Install additional packages
npm install react-router-dom axios
npm install -D tailwindcss postcss autoprefixer
npm install @tinymce/tinymce-react
npm install react-markdown
npm install lucide-react
```

### Step 3.2: Setup Tailwind CSS

```powershell
# Initialize Tailwind
npx tailwindcss init -p
```

Update `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

Update `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Step 3.3: Create Environment File

Create `.env`:

```
VITE_API_URL=http://localhost:8000/api
```

### Step 3.4: Create API Service

Create `src/services/api.ts`:

```typescript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        const response = await axios.post(`${API_URL}/token/refresh/`, {
          refresh: refreshToken,
        });

        localStorage.setItem('access_token', response.data.access);
        api.defaults.headers.common['Authorization'] = `Bearer ${response.data.access}`;
        
        return api(originalRequest);
      } catch (error) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    axios.post(`${API_URL}/token/`, credentials),
  
  register: (userData: { username: string; email: string; password: string }) =>
    api.post('/auth/register/', userData),
};

export const postsAPI = {
  getAll: (params?: any) => api.get('/posts/', { params }),
  getBySlug: (slug: string) => api.get(`/posts/${slug}/`),
  create: (data: FormData) => api.post('/posts/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (slug: string, data: FormData) => api.put(`/posts/${slug}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (slug: string) => api.delete(`/posts/${slug}/`),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories/'),
  getBySlug: (slug: string) => api.get(`/categories/${slug}/`),
};

export const tagsAPI = {
  getAll: () => api.get('/tags/'),
  getBySlug: (slug: string) => api.get(`/tags/${slug}/`),
};

export const commentsAPI = {
  getByPost: (postSlug: string) => api.get(`/posts/${postSlug}/comments/`),
  create: (data: { post: number; content: string }) => api.post('/comments/', data),
};

export default api;
```

### Step 3.5: Create TypeScript Types

Create `src/types/index.ts`:

```typescript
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
```

### Step 3.6: Create React Components

**Create `src/components/Navbar.tsx`:**

```typescript
import { Link } from 'react-router-dom';
import { Home, PenSquare, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const isAuthenticated = !!localStorage.getItem('access_token');
  
  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    window.location.href = '/';
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex space-x-8">
            <Link to="/" className="flex items-center text-gray-700 hover:text-blue-600">
              <Home className="mr-2" size={20} />
              Home
            </Link>
            <Link to="/categories" className="flex items-center text-gray-700 hover:text-blue-600">
              Categories
            </Link>
            <Link to="/tags" className="flex items-center text-gray-700 hover:text-blue-600">
              Tags
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/admin" className="flex items-center text-gray-700 hover:text-blue-600">
                  <PenSquare className="mr-2" size={20} />
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-700 hover:text-red-600"
                >
                  <LogOut className="mr-2" size={20} />
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="flex items-center text-gray-700 hover:text-blue-600">
                <User className="mr-2" size={20} />
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
```

**Create `src/pages/HomePage.tsx`:**

```typescript
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import { Post } from '../types';

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    postsAPI.getAll().then((response) => {
      setPosts(response.data.results);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Latest Posts</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden">
            {post.featured_image && (
              <img
                src={post.featured_image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2">
                <Link to={`/post/${post.slug}`} className="hover:text-blue-600">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>By {post.author.username}</span>
                <span>{new Date(post.published_at).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

**Create `src/pages/PostDetail.tsx`:**

```typescript
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { postsAPI } from '../services/api';
import { Post } from '../types';

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) {
      postsAPI.getBySlug(slug).then((response) => {
        setPost(response.data);
        setLoading(false);
      });
    }
  }, [slug]);

  if (loading) return <div>Loading...</div>;
  if (!post) return <div>Post not found</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      
      <div className="flex items-center text-gray-600 mb-6">
        <span>By {post.author.username}</span>
        <span className="mx-2">•</span>
        <span>{new Date(post.published_at).toLocaleDateString()}</span>
        <span className="mx-2">•</span>
        <span>{post.category.name}</span>
      </div>

      {post.featured_image && (
        <img
          src={post.featured_image}
          alt={post.title}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />
      )}

      <div className="prose prose-lg max-w-none mb-8">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {post.tags.map((tag) => (
          <span
            key={tag.id}
            className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
          >
            {tag.name}
          </span>
        ))}
      </div>
    </div>
  );
}
```

### Step 3.7: Create App Router

Update `src/App.tsx`:

```typescript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PostDetail from './pages/PostDetail';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
```

### Step 3.8: Run Frontend

```powershell
npm run dev
```

Visit http://localhost:5173

---

## 4. Integration & Testing

### Step 4.1: Test Backend API

```powershell
# With backend running, test endpoints
curl http://localhost:8000/api/posts/
curl http://localhost:8000/api/categories/
curl http://localhost:8000/api/tags/
```

### Step 4.2: Test Frontend

1. Create posts in Django admin
2. View them on frontend homepage
3. Click to view post details
4. Test login functionality

---

## 5. Deployment

### Step 5.1: Prepare for Deployment

Create `.gitignore`:

```
# Backend
backend/venv/
backend/*.pyc
backend/__pycache__/
backend/.env
backend/media/
backend/staticfiles/
backend/db.sqlite3

# Frontend
frontend/node_modules/
frontend/dist/
frontend/.env
frontend/.env.local
```

### Step 5.2: Deploy Backend (Render/Railway)

1. Create PostgreSQL database
2. Set environment variables
3. Deploy Django app
4. Run: `python manage.py migrate`
5. Run: `python manage.py collectstatic`

### Step 5.3: Deploy Frontend (Vercel)

1. Build: `npm run build`
2. Deploy `dist/` folder
3. Set environment variable: `VITE_API_URL=your-backend-url`

---

## ✅ Completion Checklist

- [ ] Backend setup complete
- [ ] Models created and migrated
- [ ] API endpoints working
- [ ] Frontend setup complete
- [ ] All pages rendering
- [ ] Authentication working
- [ ] CRUD operations working
- [ ] Image upload working
- [ ] Markdown rendering working
- [ ] Deployed to production

---

## 📞 Next Steps

Once complete:
1. Push to GitHub
2. Update portfolio with GitHub URL
3. Update portfolio with live demo URL
4. Add project screenshots

**Estimated Time:** 8-12 hours for complete implementation

Good luck! Take it step by step, and you'll have a production-ready Blog CMS! 💪
