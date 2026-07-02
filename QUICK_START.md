# ⚡ AI Learning Assistant - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend/ai-learning-assistant
npm install
```

### Step 2: Configure Environment

**Backend** - Create `backend/.env`:
```env
PORT=8000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/ai-learning-assistant
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=30d
GEMINI_API_KEY=your-gemini-api-key
```

**Frontend** - Create `frontend/ai-learning-assistant/.env`:
```env
VITE_API_URL=http://localhost:8000/api
```

### Step 3: Start MongoDB

```bash
# If using local MongoDB
mongod

# If using MongoDB Atlas, just add the connection string to .env
```

### Step 4: Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend/ai-learning-assistant
npm run dev
```

### Step 5: Access the App

Open browser: `http://localhost:5173`

---

## 🎯 First Time User Flow

1. **Register** - Create an account at `/register`
2. **Login** - Sign in at `/login`
3. **Upload PDF** - Go to Documents and upload a PDF
4. **Wait for Processing** - Document will be processed automatically
5. **Generate Content:**
   - Click "Generate Summary" for AI summary
   - Click "Generate Flashcards" for study cards
   - Click "Generate Quiz" for practice questions
6. **Study:**
   - Review flashcards at `/flashcards`
   - Take quizzes and track your progress
   - Chat with your documents using AI

---

## 📁 Project Structure

```
ai-learning-assistant/
├── backend/
│   ├── config/          # Database & Multer config
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth & error handling
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── utils/           # Gemini service, PDF parser
│   ├── uploads/         # Uploaded files
│   └── server.js        # Entry point
│
├── frontend/ai-learning-assistant/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React Context providers
│   │   ├── pages/       # Page components
│   │   ├── services/    # API service layer
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   └── public/          # Static assets
│
└── Documentation/
    ├── PRODUCTION_AUDIT_COMPLETE.md
    ├── TESTING_CHECKLIST.md
    ├── DEPLOYMENT_GUIDE.md
    └── IMPROVEMENTS_SUMMARY.md
```

---

## 🔑 Key Features

### 📄 Document Management
- Upload PDF documents (max 10MB)
- Automatic text extraction
- Document organization and history

### 🤖 AI-Powered Learning
- **Summaries** - Get concise document summaries
- **Flashcards** - Generate study flashcards
- **Quizzes** - Create practice quizzes
- **Chat** - Ask questions about your documents

### 📊 Progress Tracking
- Dashboard with statistics
- Quiz history and scores
- Flashcard review tracking
- Study streak monitoring

### 🎨 Modern UI
- Light/Dark mode
- Smooth animations
- Responsive design
- Professional aesthetics

---

## 🛠️ Common Commands

### Development
```bash
# Backend dev server with auto-reload
cd backend && npm run dev

# Frontend dev server with HMR
cd frontend/ai-learning-assistant && npm run dev
```

### Production
```bash
# Build frontend for production
cd frontend/ai-learning-assistant && npm run build

# Start backend in production mode
cd backend && npm start
```

### Testing
```bash
# Lint frontend code
cd frontend/ai-learning-assistant && npm run lint

# Check for errors
# Open browser console and check for errors
```

---

## 🔧 Troubleshooting

### Backend won't start
- ✅ Check if MongoDB is running
- ✅ Verify `.env` file exists with correct values
- ✅ Check if port 8000 is available

### Frontend can't connect to backend
- ✅ Verify backend is running on port 8000
- ✅ Check `VITE_API_URL` in frontend `.env`
- ✅ Check browser console for CORS errors

### File upload fails
- ✅ Check file is PDF format
- ✅ Verify file size is under 10MB
- ✅ Check `uploads/` folder exists and is writable

### Gemini API errors
- ✅ Verify API key is correct
- ✅ Check API quota limits
- ✅ Ensure internet connection is stable

---

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Documents
- `GET /api/documents` - Get all documents
- `POST /api/documents/upload` - Upload PDF
- `GET /api/documents/:id` - Get single document
- `DELETE /api/documents/:id` - Delete document

### AI Features
- `POST /api/ai/generate-summary` - Generate summary
- `POST /api/ai/generate-flashcards` - Generate flashcards
- `POST /api/ai/generate-quiz` - Generate quiz
- `POST /api/ai/chat` - Chat with document

### Flashcards
- `GET /api/flashcards` - Get all flashcard sets
- `DELETE /api/flashcards/:id` - Delete flashcard set

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get single quiz
- `POST /api/quizzes/:id/submit` - Submit quiz answers
- `DELETE /api/quizzes/:id` - Delete quiz

### Progress
- `GET /api/progress/dashboard` - Get dashboard statistics

---

## 🎓 Tech Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express 5** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Multer** - File uploads
- **Gemini AI** - AI features

---

## 📖 Documentation

- **Production Audit:** `PRODUCTION_AUDIT_COMPLETE.md`
- **Testing Guide:** `TESTING_CHECKLIST.md`
- **Deployment:** `DEPLOYMENT_GUIDE.md`
- **Improvements:** `IMPROVEMENTS_SUMMARY.md`

---

## 🆘 Need Help?

1. Check the documentation files
2. Review error messages in console
3. Check backend logs
4. Verify environment variables
5. Ensure all dependencies are installed

---

## ✅ Production Checklist

Before deploying:
- [ ] Change JWT_SECRET to strong random string
- [ ] Update CORS_ORIGIN to production domain
- [ ] Use MongoDB Atlas for production database
- [ ] Set NODE_ENV=production
- [ ] Update VITE_API_URL to production backend
- [ ] Test all features in production environment
- [ ] Set up monitoring and logging
- [ ] Configure automated backups

---

## 🎉 You're Ready!

Your AI Learning Assistant is now set up and ready to use. Upload a PDF and start learning with AI-powered tools!

**Happy Learning! 📚✨**
