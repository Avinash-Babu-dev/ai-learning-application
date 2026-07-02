# 🚀 Single Port Setup - Everything on Port 5173

## ✅ What Changed

Your app now runs entirely on **port 5173** with the landing page as the entry point!

### Before:
- Port 8000: Landing page (Express)
- Port 5173: React app (Dashboard)
- Two separate servers

### After:
- Port 5173: Landing page + React app (Everything!)
- Port 8000: Backend API only
- One frontend server

## 🎯 How It Works Now

### URL Structure:
- `http://localhost:5173/` → Landing page (HTML)
- `http://localhost:5173/login` → React login page
- `http://localhost:5173/register` → React register page
- `http://localhost:5173/dashboard` → React dashboard (protected)
- `http://localhost:5173/documents` → React documents page (protected)

### Backend API (still on port 8000):
- `http://localhost:8000/api/auth/login` → Login endpoint
- `http://localhost:8000/api/auth/register` → Register endpoint
- `http://localhost:8000/api/documents` → Documents endpoint
- etc.

## 🚀 How to Run

### 1. Start Backend (Terminal 1)
```bash
cd backend
npm start
```
This runs on port 8000 and handles all API requests.

### 2. Start Frontend (Terminal 2)
```bash
cd frontend/ai-learning-assistant
npm run dev
```
This runs on port 5173 and serves both the landing page and React app.

### 3. Visit Your App
Open browser to: **`http://localhost:5173/`**

You'll see the landing page!

## 📁 What Was Changed

### 1. Created `frontend/ai-learning-assistant/public/landing.html`
- Landing page moved into React project
- Updated all buttons to use React Router links (`/login`, `/register`)
- Removed modal-based auth (now uses React pages)

### 2. Updated `frontend/ai-learning-assistant/vite.config.js`
- Added custom middleware to serve landing page at `/`
- Vite now intercepts root requests and serves `landing.html`

### 3. Updated `frontend/ai-learning-assistant/src/App.jsx`
- Removed root `/` route redirect
- Landing page handles root, React handles `/login`, `/dashboard`, etc.

## 🔄 User Flow

```
1. User visits http://localhost:5173/
   ↓
2. Vite middleware serves landing.html
   ↓
3. User clicks "Sign in" button
   ↓
4. Navigates to http://localhost:5173/login
   ↓
5. React Router loads LoginPage component
   ↓
6. User submits credentials
   ↓
7. API call to http://localhost:8000/api/auth/login
   ↓
8. Token stored in localStorage
   ↓
9. React Router redirects to /dashboard
   ↓
10. Dashboard loads (protected route)
```

## 🎨 Landing Page Features

- ✅ Served at root `/` by Vite
- ✅ "Sign in" button → `/login` (React page)
- ✅ "Start Free" button → `/register` (React page)
- ✅ Auto-redirects to `/dashboard` if already logged in
- ✅ Smooth scroll to sections
- ✅ Responsive design

## ⚠️ Important Notes

### Port 8000 is ONLY for API
- Don't visit `http://localhost:8000/` anymore
- It only serves API endpoints at `/api/*`
- The landing page is no longer there

### Everything Frontend is Port 5173
- Landing page: `http://localhost:5173/`
- Login: `http://localhost:5173/login`
- Dashboard: `http://localhost:5173/dashboard`

### CORS is Already Configured
Your backend already has CORS set up for `localhost:5173`, so API calls work perfectly.

## 🐛 Troubleshooting

### Issue: "Cannot GET /" shows React app instead of landing page
**Solution**: Clear browser cache and restart Vite dev server

### Issue: Landing page not loading
**Solution**: Make sure `public/landing.html` exists in the React project

### Issue: Login button doesn't work
**Solution**: Check that backend is running on port 8000

### Issue: CORS errors
**Solution**: Backend already configured, but verify `backend/server.js` has:
```javascript
cors({
  origin: ["http://localhost:5173"],
  credentials: true,
})
```

## 📝 Next Steps

### For Development:
- Run both servers (backend on 8000, frontend on 5173)
- Visit `http://localhost:5173/` to start

### For Production:
1. Build React app: `npm run build`
2. Vite will bundle everything including landing page
3. Deploy the `dist/` folder to your hosting service
4. Update API_URL in your React app to production backend URL

## ✨ Summary

Your app now runs on a single frontend port (5173) with:
- Landing page at `/`
- React app at `/login`, `/dashboard`, etc.
- Backend API at port 8000

Much cleaner and easier to manage! 🎉
