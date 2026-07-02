# Routing Debug Guide

## Current Setup:
- ✅ `index.html` = Landing page (at root `/`)
- ✅ `app.html` = React app entry point
- ✅ Login button: `<a href="/login" class="btn-login">Login</a>`
- ✅ Signup button: `<a href="/signup" class="btn-primary">Get Started Free ✦</a>`
- ✅ Pages exist: `src/pages/Auth/LoginPage.jsx` and `RegisterPage.jsx`

## Test Steps:

### 1. Restart Vite Server
```bash
cd frontend/ai-learning-assistant
# Stop with Ctrl+C
npm run dev
```

### 2. Test URLs Directly

Open these URLs in your browser:

- `http://localhost:5173/` → Should show landing page with particles
- `http://localhost:5173/app.html` → Should show React app (blank with React root)
- `http://localhost:5173/login` → Should show React LoginPage
- `http://localhost:5173/signup` → Should show React RegisterPage

### 3. Check Browser Console

When you click "Login" button, open DevTools (F12) and check:

**Console tab** - Look for errors like:
- `Failed to fetch dynamically imported module`
- `404 Not Found`
- `Cannot GET /login`

**Network tab** - Check what file is loaded:
- Should load: `app.html` → `main.jsx` → React components
- If it loads: `index.html` → Problem is in vite.config.js

### 4. If `/login` shows landing page instead of React:

The vite middleware isn't working. Try this fix in `vite.config.js`:

```javascript
{
  name: 'serve-routes',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      console.log('Request URL:', req.url); // Debug log
      
      // Serve React app for these routes
      if (req.url.startsWith('/login') || 
          req.url.startsWith('/signup') || 
          req.url.startsWith('/dashboard')) {
        req.url = '/app.html';
      }
      next();
    });
  }
}
```

### 5. If you see "Cannot GET /login":

React Router isn't set up. Check `src/App.jsx` has:

```javascript
<Route path="/login" element={<LoginPage />} />
<Route path="/signup" element={<RegisterPage />} />
```

### 6. If React loads but shows blank page:

Check `src/main.jsx` is mounting the app:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## Quick Fix Commands:

```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Restart dev server
npm run dev
```

## What to Report:

1. What URL shows in browser when you click Login?
2. What do you see on the page?
3. Any errors in browser console?
4. What does Network tab show is being loaded?

This will help pinpoint the exact issue!
