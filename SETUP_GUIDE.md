# Blog CMS - Quick Setup Guide

## ✅ Prerequisites Checklist

- [ ] Python 3.10+ installed
- [ ] Node.js 18+ installed
- [ ] PostgreSQL 14+ installed and running
- [ ] Git installed (optional)

## 🚀 Quick Start (5 minutes)

### Step 1: Database Setup (2 minutes)

Open PostgreSQL command line (`psql` or pgAdmin) and run:

```sql
CREATE DATABASE blog_cms;
CREATE USER blog_admin WITH PASSWORD 'admin123';
ALTER DATABASE blog_cms OWNER TO blog_admin;
GRANT ALL PRIVILEGES ON DATABASE blog_cms TO blog_admin;
\c blog_cms
GRANT ALL PRIVILEGES ON SCHEMA public TO blog_admin;
```

### Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend folder
cd backend

# Install Python dependencies
pip install -r requirements.txt

# The .env file should already exist with correct credentials
# If not, create it with these values:
# SECRET_KEY=django-insecure-your-secret-key
# DEBUG=True
# DB_NAME=blog_cms
# DB_USER=blog_admin
# DB_PASSWORD=admin123
# DB_HOST=localhost
# DB_PORT=5432

# Run migrations
python manage.py migrate

# The superuser should already exist (admin/admin123)
# If not, create one:
# python manage.py createsuperuser

# Start Django server
python manage.py runserver
```

✅ Backend running at: **http://127.0.0.1:8000/**

### Step 3: Frontend Setup (1 minute)

Open a **new terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install Node dependencies
npm install

# The .env file should already exist
# If not, create it with: VITE_API_URL=http://localhost:8000/api

# Start React dev server
npm run dev
```

✅ Frontend running at: **http://localhost:5173/**

## 🎉 You're Done!

### Test the Application

1. **Public Site**
   - Go to http://localhost:5173/
   - You'll see the homepage (no posts yet)

2. **Django Admin** (Create Sample Data)
   - Go to http://127.0.0.1:8000/admin/
   - Login: `admin` / `admin123`
   - Create:
     - 2-3 Categories (e.g., "Technology", "Tutorial", "News")
     - 3-5 Tags (e.g., "React", "Django", "Python", "JavaScript")
     - 1-2 Blog Posts (set status to "Published")

3. **React Admin Panel**
   - Go to http://localhost:5173/login
   - Login: `admin` / `admin123`
   - Navigate to Admin Dashboard
   - Try creating a new post

4. **View Your Posts**
   - Go back to http://localhost:5173/
   - See your posts displayed!

## 📍 Important URLs

| Service | URL | Credentials |
|---------|-----|-------------|
| Frontend Homepage | http://localhost:5173/ | N/A |
| Frontend Login | http://localhost:5173/login | admin / admin123 |
| Admin Dashboard | http://localhost:5173/admin/dashboard | admin / admin123 |
| Django Admin | http://127.0.0.1:8000/admin/ | admin / admin123 |
| Django API | http://127.0.0.1:8000/api/ | N/A |

## 🐛 Common Issues

### "Database does not exist"
- Make sure you ran the PostgreSQL commands in Step 1
- Check .env file has correct DB_NAME

### "Access denied for user"
- Check DB_USER and DB_PASSWORD in .env match your PostgreSQL user
- Run the GRANT commands again in psql

### "Port 8000 already in use"
- Another Django server is running
- Kill the process or use a different port: `python manage.py runserver 8001`

### "Port 5173 already in use"
- Another Vite server is running
- Kill the process or it will auto-select another port

### "Module not found" errors
- Make sure you ran `pip install -r requirements.txt` for backend
- Make sure you ran `npm install` for frontend

## 🎯 Next Steps

1. **Create Sample Content**
   - Add 5-10 blog posts via Django admin
   - Add featured images (optional)
   - Use markdown for rich content

2. **Customize**
   - Change the blog title in `frontend/src/components/Navbar.tsx`
   - Modify color scheme in `frontend/tailwind.config.js`
   - Add your own logo/branding

3. **Deploy**
   - Backend: Railway, Heroku, or DigitalOcean
   - Frontend: Vercel, Netlify, or Cloudflare Pages
   - See BUILD_GUIDE.md for deployment instructions

## 💡 Tips

- **Writing Posts**: Use Markdown syntax for formatting
- **SEO**: Fill in Meta Title and Meta Description for better SEO
- **Images**: Upload featured images for visual appeal
- **Drafts**: Save posts as "Draft" to work on them before publishing
- **Categories**: Use categories for broad topics
- **Tags**: Use tags for specific keywords

## 📚 Documentation

- [PROJECT_STATUS.md](PROJECT_STATUS.md) - Current features and roadmap
- [README.md](README.md) - Full documentation
- [BUILD_GUIDE.md](BUILD_GUIDE.md) - Detailed build instructions (if exists)

## 🆘 Need Help?

Check the console logs:
- **Backend errors**: Terminal where `python manage.py runserver` is running
- **Frontend errors**: Browser console (F12) and terminal where `npm run dev` is running

---

**Estimated Setup Time**: 5-10 minutes
**Difficulty**: Beginner to Intermediate
