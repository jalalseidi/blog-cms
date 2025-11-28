# Personal Blog CMS

A full-stack content management system for personal blogging built with Django REST Framework and React.

## 🌟 Features

### Backend (Django)
- ✅ RESTful API with Django REST Framework
- ✅ JWT Authentication
- ✅ PostgreSQL database
- ✅ Markdown support for blog posts
- ✅ Image upload functionality
- ✅ SEO optimization (meta tags, slugs)
- ✅ Categories and tags system
- ✅ Comment system
- ✅ Admin panel

### Frontend (React)
- ✅ React with TypeScript
- ✅ Rich text editor (TinyMCE or similar)
- ✅ Responsive design with Tailwind CSS
- ✅ Blog post listing and detail pages
- ✅ Admin dashboard for content management
- ✅ Search and filter functionality
- ✅ SEO-friendly URLs

## 🛠️ Tech Stack

**Backend:**
- Python 3.11+
- Django 4.2
- Django REST Framework
- PostgreSQL
- JWT Authentication

**Frontend:**
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Axios

## 📋 Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- PostgreSQL 14 or higher
- pip and npm

## 🚀 Quick Start

### 1. Clone and Setup

```bash
cd blog-cms
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env
# Edit .env with your database credentials

# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Run development server
python manage.py runserver
```

Backend will be available at: http://localhost:8000

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
copy .env.example .env

# Run development server
npm run dev
```

Frontend will be available at: http://localhost:5173

## 📁 Project Structure

```
blog-cms/
├── backend/
│   ├── blog_cms/           # Django project settings
│   ├── blog/               # Blog app (posts, categories, tags)
│   ├── accounts/           # User authentication
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom hooks
│   │   └── App.tsx
│   ├── public/
│   └── package.json
│
└── README.md
```

## 🔑 Environment Variables

### Backend (.env)
```env
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

DB_NAME=blog_cms
DB_USER=postgres
DB_PASSWORD=your-password
DB_HOST=localhost
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:8000/api
```

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login user
- `POST /api/auth/token/refresh/` - Refresh JWT token

### Blog Posts
- `GET /api/posts/` - List all posts
- `GET /api/posts/:slug/` - Get post detail
- `POST /api/posts/` - Create new post (auth required)
- `PUT /api/posts/:id/` - Update post (auth required)
- `DELETE /api/posts/:id/` - Delete post (auth required)

### Categories & Tags
- `GET /api/categories/` - List categories
- `GET /api/tags/` - List tags

### Comments
- `GET /api/posts/:slug/comments/` - Get comments for post
- `POST /api/posts/:slug/comments/` - Add comment

## 🎨 Frontend Routes

- `/` - Home page (blog listing)
- `/post/:slug` - Blog post detail
- `/category/:slug` - Posts by category
- `/tag/:slug` - Posts by tag
- `/login` - Login page
- `/register` - Register page
- `/admin` - Admin dashboard
- `/admin/posts` - Manage posts
- `/admin/posts/new` - Create new post
- `/admin/posts/:id/edit` - Edit post

## 🔒 Authentication Flow

1. User registers or logs in
2. Backend returns JWT access and refresh tokens
3. Frontend stores tokens in localStorage
4. Tokens included in API requests via Authorization header
5. Refresh token used to get new access token when expired

## 🎯 Features Implementation Status

### Core Features ✅
- [x] User authentication
- [x] Create, Read, Update, Delete posts
- [x] Markdown support
- [x] Image uploads
- [x] Categories and tags
- [x] SEO-friendly slugs
- [x] Admin dashboard

### Advanced Features 🔄
- [ ] Comment moderation
- [ ] Post scheduling
- [ ] Draft/Published status
- [ ] Social media sharing
- [ ] Analytics dashboard
- [ ] Email notifications

## 🚀 Deployment

### Backend (Railway/Render)

1. Create PostgreSQL database
2. Set environment variables
3. Deploy Django app
4. Run migrations
5. Collect static files

### Frontend (Vercel/Netlify)

1. Build React app
2. Set environment variables
3. Deploy

## 📝 Development Guidelines

### Code Style
- Backend: Follow PEP 8
- Frontend: ESLint + Prettier

### Git Workflow
1. Create feature branch
2. Make changes
3. Test thoroughly
4. Create pull request

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check database credentials in .env
- Verify database exists

### CORS Errors
- Check CORS_ALLOWED_ORIGINS in backend settings
- Ensure frontend URL is included

### JWT Token Issues
- Check token expiration settings
- Implement token refresh logic in frontend

## 📚 Resources

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)

## 📄 License

MIT License

## 👤 Author

Jalal Seidi

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.
