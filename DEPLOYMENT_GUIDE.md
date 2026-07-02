# 🚀 AI Learning Assistant - Deployment Guide

## Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or cloud)
- Gemini API key from Google AI Studio
- Git installed

---

## 📋 Environment Setup

### Backend Environment Variables

Create `backend/.env` file:

```env
# Server Configuration
PORT=8000
NODE_ENV=production

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ai-learning-assistant
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai-learning-assistant

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=30d

# Gemini AI API
GEMINI_API_KEY=your-gemini-api-key-here

# CORS Origins (adjust for production)
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

### Frontend Environment Variables

Create `frontend/ai-learning-assistant/.env`:

```env
# API Base URL
VITE_API_URL=http://localhost:8000/api

# For production, change to your deployed backend URL:
# VITE_API_URL=https://your-backend-domain.com/api
```

---

## 🔧 Local Development Setup

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd ai-learning-assistant
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend/ai-learning-assistant
npm install
```

### 4. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**MongoDB Atlas:**
- Create account at mongodb.com
- Create cluster
- Get connection string
- Add to `.env` file

### 5. Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:8000`

### 6. Start Frontend Development Server

```bash
cd frontend/ai-learning-assistant
npm run dev
```

Frontend will run on `http://localhost:5173`

### 7. Access Application

Open browser and navigate to `http://localhost:5173`

---

## 🌐 Production Deployment

### Backend Deployment (Node.js)

#### Option 1: Deploy to Heroku

1. **Install Heroku CLI**
```bash
npm install -g heroku
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create Heroku App**
```bash
cd backend
heroku create your-app-name-backend
```

4. **Set Environment Variables**
```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your-mongodb-atlas-uri
heroku config:set JWT_SECRET=your-jwt-secret
heroku config:set GEMINI_API_KEY=your-gemini-key
heroku config:set CORS_ORIGIN=https://your-frontend-domain.com
```

5. **Deploy**
```bash
git push heroku main
```

#### Option 2: Deploy to Railway

1. Go to railway.app
2. Create new project
3. Connect GitHub repository
4. Select backend folder
5. Add environment variables in dashboard
6. Deploy automatically

#### Option 3: Deploy to DigitalOcean/AWS/Azure

1. Create a VM instance
2. Install Node.js and MongoDB
3. Clone repository
4. Install dependencies
5. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start server.js --name ai-learning-backend
pm2 save
pm2 startup
```

### Frontend Deployment (React + Vite)

#### Option 1: Deploy to Vercel

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
cd frontend/ai-learning-assistant
vercel
```

3. **Set Environment Variables in Vercel Dashboard**
- Add `VITE_API_URL` with your backend URL

#### Option 2: Deploy to Netlify

1. **Build Production Bundle**
```bash
cd frontend/ai-learning-assistant
npm run build
```

2. **Deploy to Netlify**
- Drag and drop `dist` folder to netlify.com
- OR use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

3. **Set Environment Variables in Netlify Dashboard**

#### Option 3: Deploy to GitHub Pages

1. **Update `vite.config.js`**
```javascript
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

2. **Build and Deploy**
```bash
npm run build
npm run deploy
```

---

## 🔒 Security Checklist

### Before Production:

- [ ] Change JWT_SECRET to a strong random string
- [ ] Use HTTPS for all API calls
- [ ] Set secure CORS origins (no wildcards)
- [ ] Enable rate limiting on API endpoints
- [ ] Use environment variables (never commit secrets)
- [ ] Enable MongoDB authentication
- [ ] Use strong database passwords
- [ ] Set up firewall rules
- [ ] Enable HTTPS on frontend (Vercel/Netlify do this automatically)
- [ ] Validate all user inputs
- [ ] Sanitize file uploads
- [ ] Set proper file size limits

---

## 📊 Monitoring & Logging

### Backend Monitoring

**Option 1: PM2 Monitoring**
```bash
pm2 monit
pm2 logs
```

**Option 2: Use Logging Service**
- Loggly
- Papertrail
- Datadog

### Frontend Monitoring

**Option 1: Vercel Analytics**
- Built-in with Vercel deployment

**Option 2: Google Analytics**
- Add tracking code to `index.html`

**Option 3: Sentry for Error Tracking**
```bash
npm install @sentry/react
```

---

## 🗄️ Database Backup

### MongoDB Backup

**Local Backup:**
```bash
mongodump --db ai-learning-assistant --out ./backup
```

**Restore:**
```bash
mongorestore --db ai-learning-assistant ./backup/ai-learning-assistant
```

**MongoDB Atlas:**
- Automatic backups enabled
- Configure backup schedule in Atlas dashboard

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Heroku
        uses: akhileshns/heroku-deploy@v3.12.12
        with:
          heroku_api_key: ${{secrets.HEROKU_API_KEY}}
          heroku_app_name: "your-app-name-backend"
          heroku_email: "your-email@example.com"
          appdir: "backend"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID}}
          vercel-project-id: ${{ secrets.PROJECT_ID}}
          working-directory: ./frontend/ai-learning-assistant
```

---

## 🧪 Testing Before Deployment

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend/ai-learning-assistant
npm run lint
npm run build
```

### Manual Testing

Follow the `TESTING_CHECKLIST.md` before deploying.

---

## 📈 Scaling Considerations

### Database Scaling
- Use MongoDB Atlas for automatic scaling
- Enable sharding for large datasets
- Add read replicas for high traffic

### Backend Scaling
- Use load balancer (Nginx, AWS ELB)
- Deploy multiple instances
- Use Redis for session management
- Implement caching (Redis, Memcached)

### Frontend Scaling
- Use CDN (Cloudflare, AWS CloudFront)
- Enable gzip compression
- Optimize images
- Lazy load components (already implemented)

---

## 🆘 Troubleshooting

### Common Issues

**Backend won't start:**
- Check MongoDB connection
- Verify environment variables
- Check port availability

**Frontend can't connect to backend:**
- Verify VITE_API_URL is correct
- Check CORS settings
- Ensure backend is running

**File uploads fail:**
- Check multer configuration
- Verify file size limits
- Check disk space

**Gemini API errors:**
- Verify API key is valid
- Check quota limits
- Ensure proper error handling

---

## 📞 Support

For issues or questions:
1. Check `TESTING_CHECKLIST.md`
2. Review `PRODUCTION_AUDIT_COMPLETE.md`
3. Check application logs
4. Review error messages in browser console

---

## 🎉 Post-Deployment

After successful deployment:

1. ✅ Test all features in production
2. ✅ Monitor error logs
3. ✅ Set up automated backups
4. ✅ Configure monitoring alerts
5. ✅ Document any custom configurations
6. ✅ Share access with team members

**Congratulations! Your AI Learning Assistant is now live! 🚀**
