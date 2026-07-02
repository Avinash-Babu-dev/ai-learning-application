# 🎓 Landing Page Setup Guide

## ✅ What's Configured

Your AI Learning Assistant now has a beautiful landing page served separately from the React app.

### Architecture:
- **Landing Page (HTML)**: `http://localhost:8000/` - Static HTML served by Express
- **Backend API**: `http://localhost:8000/api/*` - All API endpoints
- **React Dashboard**: `http://localhost:5173/*` - Authenticated user interface

## 🚀 How to Use

### 1. Start the Backend (Port 8000)
```bash
cd backend
npm start
```
This serves:
- Landing page at `http://localhost:8000/`
- API endpoints at `http://localhost:8000/api/*`

### 2. Start the React App (Port 5173)
```bash
cd frontend/ai-learning-assistant
npm run dev
```
This serves the dashboard and all authenticated routes.

### 3. Visit the Landing Page
Open your browser to: **`http://localhost:8000/`**

You should see the landing page with:
- Hero section
- Features showcase
- Stats
- "Sign in" and "Start Free" buttons

### 4. Test Authentication Flow
1. Click "Sign in" or "Start Free" on the landing page
2. Fill in the form (use existing credentials or create new account)
3. Submit the form
4. You'll be redirected to `http://localhost:5173/dashboard`

## 📁 File Structure

```
backend/
├── public/
│   └── index.html          # Landing page (served at /)
├── server.js               # Express server configuration
└── routes/
    └── authRoutes.js       # Login/Register API endpoints

frontend/ai-learning-assistant/
├── src/
│   ├── App.jsx            # React Router setup
│   └── pages/
│       ├── Auth/
│       │   ├── LoginPage.jsx
│       │   └── RegisterPage.jsx
│       └── Dashboard/
│           └── DashboardPage.jsx
```

## 🔄 User Flow

```
1. User visits http://localhost:8000/
   ↓
2. Sees landing page (HTML)
   ↓
3. Clicks "Sign in" or "Start Free"
   ↓
4. Modal opens with auth form
   ↓
5. Submits credentials
   ↓
6. API call to http://localhost:8000/api/auth/login or /register
   ↓
7. Token stored in localStorage
   ↓
8. Redirects to http://localhost:5173/dashboard
   ↓
9. React app loads with user authenticated
```

## 🎨 Landing Page Features

- ✅ Responsive design (mobile-friendly)
- ✅ Modal-based authentication (no page reload)
- ✅ Smooth animations
- ✅ Error handling with user-friendly messages
- ✅ Toast notifications
- ✅ Auto-redirect if already logged in
- ✅ Purple gradient theme matching your app

## 🔧 Important URLs

| Purpose | URL | Description |
|---------|-----|-------------|
| Landing Page | `http://localhost:8000/` | Public marketing page |
| API | `http://localhost:8000/api/*` | Backend endpoints |
| Dashboard | `http://localhost:5173/dashboard` | After login |
| Documents | `http://localhost:5173/documents` | User documents |
| Flashcards | `http://localhost:5173/flashcards` | Study flashcards |

## ⚠️ Common Issues

### Issue: "Cannot GET /" shows blank page
**Solution**: Make sure backend server is running on port 8000

### Issue: Login redirects to blank page
**Solution**: Make sure React dev server is running on port 5173

### Issue: CORS errors
**Solution**: Your backend already has CORS configured for localhost:5173

### Issue: "Token expired" after login
**Solution**: Check that JWT_EXPIRE in .env is set (currently 30d)

## 🎯 Next Steps

### For Development:
- Keep both servers running (backend on 8000, React on 5173)
- Landing page is at port 8000
- Dashboard is at port 5173

### For Production:
1. Build React app: `npm run build`
2. Serve React build from Express
3. Update landing page redirect URLs to use same domain
4. Deploy to hosting service (Vercel, Heroku, etc.)

## 📝 Customization

### Update Landing Page Content
Edit `backend/public/index.html`:
- Change stats numbers
- Update feature descriptions
- Modify colors/styling
- Add more sections

### Update Redirect URLs (Production)
In `backend/public/index.html`, change:
```javascript
const API_URL = 'http://localhost:8000';
const REACT_APP_URL = 'http://localhost:5173';
```
To your production URLs:
```javascript
const API_URL = 'https://api.yourdomain.com';
const REACT_APP_URL = 'https://app.yourdomain.com';
```

## ✨ Summary

Your landing page is now live at `http://localhost:8000/` and fully integrated with your authentication system. Users can sign up or log in from the landing page and will be redirected to your React dashboard at `http://localhost:5173/dashboard`.

Both servers need to be running during development!
