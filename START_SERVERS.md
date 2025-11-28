# 🚀 How to Start the Blog CMS Servers

## Prerequisites
- ✅ PostgreSQL running
- ✅ Python virtual environment activated (if using one)
- ✅ All dependencies installed

---

## Starting Both Servers

### 1️⃣ Start Backend (Django) - Terminal 1

```powershell
cd C:\Users\jalal\html-practice\3D-Portfoliol\blog-cms\backend
python manage.py runserver
```

**Expected Output:**
```
Django version 4.2.7, using settings 'blog_cms.settings'
Starting development server at http://127.0.0.1:8000/
```

✅ Backend is now running at: **http://127.0.0.1:8000/**

---

### 2️⃣ Start Frontend (React) - Terminal 2

Open a **NEW** terminal window:

```powershell
cd C:\Users\jalal\html-practice\3D-Portfoliol\blog-cms\frontend
npm run dev
```

**Expected Output:**
```
VITE v7.2.4  ready in 537 ms
➜  Local:   http://localhost:5173/
```

✅ Frontend is now running at: **http://localhost:5173/**

---

## 🔐 Available API Endpoints

### Authentication
- **Login**: `POST http://127.0.0.1:8000/api/token/`
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```

- **Register**: `POST http://127.0.0.1:8000/api/accounts/register/`
  ```json
  {
    "username": "newuser",
    "email": "user@example.com",
    "password": "securepass123",
    "password2": "securepass123",
    "first_name": "John",
    "last_name": "Doe"
  }
  ```

### User Management (Requires Authentication)
- **Get Profile**: `GET http://127.0.0.1:8000/api/accounts/profile/`
- **Update Profile**: `PATCH http://127.0.0.1:8000/api/accounts/profile/`
- **Change Password**: `POST http://127.0.0.1:8000/api/accounts/change-password/`
- **Delete Account**: `DELETE http://127.0.0.1:8000/api/accounts/delete/`

### Blog Endpoints
- **Posts**: `http://127.0.0.1:8000/api/posts/`
- **Categories**: `http://127.0.0.1:8000/api/categories/`
- **Tags**: `http://127.0.0.1:8000/api/tags/`
- **Comments**: `http://127.0.0.1:8000/api/comments/`

---

## 🧪 Test Login

1. Go to: **http://localhost:5173/login**
2. Use credentials:
   - Username: `admin`
   - Password: `admin123`
3. You should be redirected to the admin dashboard!

---

## ⚠️ Troubleshooting

### "Connection Refused" Error
❌ **Problem**: Frontend can't connect to backend

✅ **Solution**: 
1. Make sure backend is running: `python manage.py runserver`
2. Check backend is at `http://127.0.0.1:8000/`
3. Verify `.env` file in frontend has: `VITE_API_URL=http://localhost:8000/api`

### "Database Error"
❌ **Problem**: PostgreSQL not running

✅ **Solution**:
1. Start PostgreSQL service
2. Check database `blog_cms` exists
3. Run migrations if needed: `python manage.py migrate`

### "Port Already in Use"
❌ **Problem**: Port 8000 or 5173 is busy

✅ **Solution Backend (8000)**:
```powershell
python manage.py runserver 8001
# Update frontend .env to: VITE_API_URL=http://localhost:8001/api
```

✅ **Solution Frontend (5173)**:
Vite will automatically use another port (5174, 5175, etc.)

---

## 📍 Important URLs

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend Homepage** | http://localhost:5173/ | Public blog |
| **Login Page** | http://localhost:5173/login | User authentication |
| **Admin Dashboard** | http://localhost:5173/admin/dashboard | Content management |
| **Django Admin** | http://127.0.0.1:8000/admin/ | Full admin panel |
| **API Root** | http://127.0.0.1:8000/api/ | REST API |

---

## 🎯 Quick Commands

### Stop Servers
- **Backend**: Press `Ctrl+C` in backend terminal
- **Frontend**: Press `Ctrl+C` in frontend terminal

### Restart Servers
Just run the start commands again!

### View Logs
- **Backend**: Shows in terminal where you ran `runserver`
- **Frontend**: Shows in terminal where you ran `npm run dev`
- **Browser Console**: Press F12 to see frontend errors

---

## 💡 Pro Tips

1. **Keep both terminals open** - You need both servers running simultaneously
2. **Backend must start first** - Frontend needs backend API to work
3. **Check browser console** - F12 shows frontend errors
4. **Use Django admin** - Create content at http://127.0.0.1:8000/admin/
5. **Auto-reload works** - Both servers refresh automatically when you edit code

---

## ✅ Verification Checklist

- [ ] PostgreSQL is running
- [ ] Backend started successfully (Terminal 1)
- [ ] Frontend started successfully (Terminal 2)
- [ ] Can access http://localhost:5173/
- [ ] Can login with admin/admin123
- [ ] Can access admin dashboard after login

---

**If all checkboxes are checked, your Blog CMS is running perfectly! 🎉**
