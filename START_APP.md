# 🚀 Quick Start - AI Learning Assistant

## Start the Application in 3 Steps

### Step 1: Start MongoDB

**Option A - Local MongoDB:**
```bash
mongod
```

**Option B - MongoDB Atlas:**
- No action needed, just ensure connection string is in `backend/.env`

---

### Step 2: Start Backend Server

Open a terminal and run:

```bash
cd backend
npm run dev
```

**Wait for these messages:**
```
✅ MongoDB connected: <your-host>
server running in development mode on port 8000
```

**If you see errors:**
- `MongoDB connection error` → Start MongoDB or check connection string
- `Port 8000 already in use` → Kill the process or change PORT in .env
- `Cannot find module` → Run `npm install` first

---

### Step 3: Start Frontend

Open a **NEW terminal** (keep backend running) and run:

```bash
cd frontend/ai-learning-assistant
npm run dev
```

**You should see:**
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### Step 4: Open Browser

Navigate to: **http://localhost:5173**

---

## 🧪 Test the Application

### Test Registration:

1. Click "Create account" or go to `/register`
2. Fill in the form:
   - Username: `testuser` (min 3 characters)
   - Email: `test@example.com` (valid email)
   - Password: `password123` (min 6 characters)
   - Confirm Password: `password123` (must match)
3. Click "Create account"
4. **Expected:** Success toast → Redirect to login page

### Test Login:

1. On login page, enter:
   - Email: `test@example.com`
   - Password: `password123`
2. Click "Sign in"
3. **Expected:** Success toast → Redirect to dashboard

---

## ❌ Troubleshooting

### "Registration failed" Error

**Most Common Causes:**

1. **Backend not running**
   - Solution: Start backend with `cd backend && npm run dev`
   - Check: You should see "server running on port 8000"

2. **MongoDB not connected**
   - Solution: Start MongoDB with `mongod`
   - Check: Backend should show "✅ MongoDB connected"

3. **Email already exists**
   - Solution: Use a different email or delete the user from MongoDB
   - Check: Error message should say "Email already registered"

4. **CORS error**
   - Solution: Check backend console for CORS errors
   - Fix: Ensure `backend/server.js` has correct CORS config

### "Login failed" Error

**Most Common Causes:**

1. **Wrong credentials**
   - Solution: Double-check email and password
   - Try: Register a new account first

2. **Backend not running**
   - Solution: Start backend server

3. **User doesn't exist**
   - Solution: Register first, then login

### Check Browser Console

Open DevTools (F12) → Console tab

**Look for:**
- ✅ Green checkmarks = Success
- ❌ Red X marks = Errors
- Network errors = Backend not running
- CORS errors = Backend CORS config issue

---

## 🔍 Quick Health Check

Run these commands to verify everything is working:

### 1. Check Backend Health:

```bash
curl http://localhost:8000/api/auth/login
```

**Expected:** Some response (even an error is fine - it means backend is running)

### 2. Check MongoDB:

```bash
mongosh
```

**Expected:** MongoDB shell opens

### 3. Check Frontend:

Open browser to: http://localhost:5173

**Expected:** Login page loads

---

## 📝 Environment Variables

### Backend `.env` (required):

```env
PORT=8000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-learning-assistant
JWT_SECRET=any-secret-string-here
JWT_EXPIRE=30d
GEMINI_API_KEY=your-gemini-api-key
```

### Frontend `.env` (optional):

```env
VITE_API_URL=http://localhost:8000/api
```

---

## 🆘 Still Having Issues?

### Full Debug Process:

1. **Check Backend Console:**
   - Look for error messages
   - Verify MongoDB connection
   - Check for port conflicts

2. **Check Browser Console:**
   - Open DevTools (F12)
   - Look for red errors
   - Check Network tab for failed requests

3. **Test Backend Directly:**
```bash
# Test registration
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

4. **Read Full Debug Guide:**
   - See `AUTH_DEBUGGING_GUIDE.md` for comprehensive troubleshooting

---

## ✅ Success Indicators

When everything is working:

**Backend Terminal:**
```
✅ MongoDB connected: localhost:27017
server running in development mode on port 8000
```

**Frontend Terminal:**
```
➜  Local:   http://localhost:5173/
```

**Browser Console (on registration):**
```
✅ Register response: {success: true, ...}
✅ Registration successful - redirecting to login
```

**Browser Console (on login):**
```
✅ Login response: {success: true, ...}
✅ Login successful, token stored
```

**Browser:**
- Registration works → Redirects to login
- Login works → Redirects to dashboard
- Dashboard shows your username

---

## 🎉 You're Ready!

Once you see the dashboard, you can:
- Upload PDF documents
- Generate summaries, flashcards, and quizzes
- Chat with your documents
- Track your learning progress

**Happy Learning! 📚✨**
