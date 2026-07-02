# 🔍 Authentication Debugging Guide

## Issue: Registration and Login Failing

### Quick Diagnosis Checklist

Run through these checks in order:

---

## ✅ Step 1: Verify Backend is Running

### Check if backend server is running:

```bash
# In backend directory
cd backend
npm run dev
```

**Expected output:**
```
server running in development mode on port 8000
✅ MongoDB connected: <your-mongodb-host>
```

**If you see errors:**
- MongoDB connection error → Start MongoDB or check connection string
- Port already in use → Kill process on port 8000 or change PORT in .env
- Missing dependencies → Run `npm install`

---

## ✅ Step 2: Test Backend Directly

### Test Registration Endpoint:

Open a new terminal and run:

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

**Expected Response (Success):**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "username": "testuser",
      "email": "test@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User registered successfully"
}
```

**If you get an error:**
- `ECONNREFUSED` → Backend is not running
- `Email already registered` → User already exists (try different email)
- `500 error` → Check backend console for error details

### Test Login Endpoint:

```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Expected Response (Success):**
```json
{
  "success": true,
  "user": {
    "id": "...",
    "username": "testuser",
    "email": "test@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login Successful"
}
```

---

## ✅ Step 3: Check Frontend Configuration

### Verify API URL:

Check `frontend/ai-learning-assistant/src/utils/apiPaths.js`:

```javascript
export const BASE_URL = "http://localhost:8000";  // ✅ Should match backend port
```

### Check Browser Console:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Try to register/login
4. Look for errors:

**Common Errors:**

**CORS Error:**
```
Access to XMLHttpRequest at 'http://localhost:8000/api/auth/register' 
from origin 'http://localhost:5173' has been blocked by CORS policy
```

**Solution:** Check backend CORS configuration in `backend/server.js`:
```javascript
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
}));
```

**Network Error:**
```
❌ Network error - please check your connection
```

**Solution:** Backend is not running or wrong URL

**401 Unauthorized:**
```
❌ Unauthorized - clearing token and redirecting to login
```

**Solution:** Token is invalid or expired (this shouldn't happen on registration)

---

## ✅ Step 4: Check Network Tab

1. Open DevTools → Network tab
2. Try to register
3. Look for the request to `/api/auth/register`

**Check:**
- **Status Code:** Should be 201 (Created) for success
- **Response:** Should contain `success: true` and `token`
- **Request Payload:** Should contain username, email, password

**Common Issues:**

**Status 400 - Bad Request:**
- Check request payload format
- Ensure all required fields are sent
- Check validation errors in response

**Status 500 - Server Error:**
- Check backend console for error details
- Likely database or validation issue

**Status 0 - Failed to fetch:**
- Backend is not running
- CORS issue
- Wrong URL

---

## ✅ Step 5: Check MongoDB Connection

### Verify MongoDB is running:

**Local MongoDB:**
```bash
# Check if MongoDB is running
mongosh

# Or check service status
# Windows:
sc query MongoDB

# Mac/Linux:
sudo systemctl status mongod
```

**MongoDB Atlas:**
- Check connection string in `.env`
- Verify IP whitelist includes your IP
- Check username/password are correct

### Test MongoDB Connection:

In backend console, you should see:
```
✅ MongoDB connected: <host>
```

If you see:
```
❌ Error connecting to MongoDB: ...
```

**Solutions:**
- Start MongoDB locally: `mongod`
- Check MongoDB Atlas connection string
- Verify network access in Atlas dashboard

---

## ✅ Step 6: Check Environment Variables

### Backend `.env` file:

```env
PORT=8000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-learning-assistant
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=30d
GEMINI_API_KEY=your-gemini-key
```

**Verify:**
- ✅ PORT matches frontend BASE_URL
- ✅ MONGODB_URI is correct
- ✅ JWT_SECRET is set (any string works for development)

### Frontend `.env` file:

```env
VITE_API_URL=http://localhost:8000/api
```

**Note:** This is optional - the app uses BASE_URL from apiPaths.js

---

## 🔧 Common Fixes

### Fix 1: Backend Not Running

```bash
cd backend
npm run dev
```

### Fix 2: MongoDB Not Running

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
- Check connection string
- Whitelist your IP address

### Fix 3: Port Conflict

If port 8000 is in use:

**Option A:** Kill the process
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8000 | xargs kill -9
```

**Option B:** Change port in `backend/.env`
```env
PORT=8001
```

Then update frontend `apiPaths.js`:
```javascript
export const BASE_URL = "http://localhost:8001";
```

### Fix 4: Clear Browser Cache

Sometimes old data causes issues:

1. Open DevTools (F12)
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"
4. Or clear localStorage:
```javascript
// In browser console
localStorage.clear()
```

### Fix 5: CORS Issue

Update `backend/server.js`:

```javascript
app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
    credentials: true,
}));
```

---

## 🐛 Debug Mode

If backend is not available, you can test frontend with mock data:

In `frontend/ai-learning-assistant/src/services/authService.js`:

```javascript
const DEBUG_MODE = true;  // Change to true
```

This will use mock authentication without backend.

---

## 📝 Step-by-Step Test

### Complete Test Flow:

1. **Start MongoDB:**
```bash
mongod
```

2. **Start Backend:**
```bash
cd backend
npm run dev
```

Wait for:
```
✅ MongoDB connected
server running in development mode on port 8000
```

3. **Start Frontend:**
```bash
cd frontend/ai-learning-assistant
npm run dev
```

4. **Test in Browser:**
- Open http://localhost:5173
- Go to Register page
- Fill in form:
  - Username: testuser
  - Email: test@example.com
  - Password: password123
  - Confirm: password123
- Click "Create account"

5. **Check Console:**
- Should see: "✅ Register response: ..."
- Should redirect to login page
- Should see success toast

6. **Test Login:**
- Enter email: test@example.com
- Enter password: password123
- Click "Sign in"
- Should redirect to dashboard

---

## 🆘 Still Not Working?

### Collect Debug Information:

1. **Backend Console Output:**
```
Copy the entire backend console output
```

2. **Browser Console Errors:**
```
Open DevTools → Console
Copy any red errors
```

3. **Network Tab:**
```
Open DevTools → Network
Try to register
Right-click the failed request → Copy → Copy as cURL
```

4. **Environment:**
```
- Node version: node --version
- MongoDB version: mongod --version
- Operating System: Windows/Mac/Linux
```

---

## ✅ Success Indicators

When everything works correctly, you should see:

**Backend Console:**
```
✅ MongoDB connected: localhost:27017
server running in development mode on port 8000
```

**Browser Console (on registration):**
```
✅ Register response: {success: true, data: {...}, message: "User registered successfully"}
✅ Registration successful - please login
```

**Browser Console (on login):**
```
✅ Login response: {success: true, user: {...}, token: "...", message: "Login Successful"}
✅ Login successful, token stored
```

**Browser:**
- Registration → Success toast → Redirect to login
- Login → Success toast → Redirect to dashboard

---

## 📞 Quick Checklist

Before asking for help, verify:

- [ ] Backend is running on port 8000
- [ ] MongoDB is running and connected
- [ ] Frontend is running on port 5173
- [ ] No CORS errors in console
- [ ] No network errors in console
- [ ] Environment variables are set correctly
- [ ] Can access http://localhost:8000 in browser
- [ ] Browser console shows API requests being made

---

**Most Common Issue:** Backend is not running! 

**Quick Fix:** 
```bash
cd backend && npm run dev
```
