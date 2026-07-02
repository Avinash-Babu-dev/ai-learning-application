# API Quota Error Handling Guide

## ⚠️ GEMINI API QUOTA EXCEEDED

You're seeing this error because you've hit the Gemini API free tier limit.

---

## 📊 WHAT HAPPENED

**Error Message:**
```
ApiError: {"error":{"code":429,"message":"You exceeded your current quota..."}}
```

**Root Cause:**
- Gemini API Free Tier Limit: **20 requests per day**
- You've used all 20 requests
- Quota resets in ~11 seconds (or 24 hours for daily limit)

---

## ✅ FRONTEND FIXES APPLIED

I've enhanced the error handling to show user-friendly messages:

### 1. Chat Error Handling
```javascript
// Now detects quota errors and shows helpful message
if (error?.status === 429 || error?.message?.includes('quota')) {
  errorMessage = '⚠️ API quota exceeded. The Gemini API free tier has a limit of 20 requests per day. Please try again later or upgrade your API plan.';
}
```

### 2. AI Service Error Handling
All AI operations now show clear quota error messages:
- ✅ Chat
- ✅ Generate Flashcards
- ✅ Generate Quiz
- ✅ Generate Summary

---

## 🔧 SOLUTIONS

### Option 1: Wait for Quota Reset ⏰
**Free - No changes needed**

The quota resets every 24 hours. Wait and try again tomorrow.

**When:** Daily reset at midnight UTC

---

### Option 2: Upgrade to Paid Plan 💳
**Recommended for production**

1. Go to: https://ai.google.dev/pricing
2. Choose a paid plan
3. Update your API key in backend `.env`

**Benefits:**
- Higher rate limits
- More requests per day
- Better for production use

---

### Option 3: Use Multiple API Keys 🔑
**For development/testing**

1. Create multiple Google accounts
2. Get API keys from each
3. Rotate keys in your backend

**Note:** This is against ToS for production use

---

### Option 4: Implement Request Caching 💾
**Reduce API calls**

Cache responses to avoid duplicate requests:

```javascript
// Example: Cache chat responses
const cache = new Map();

const chat = async (documentId, message) => {
  const cacheKey = `${documentId}-${message}`;
  
  if (cache.has(cacheKey)) {
    return cache.get(cacheKey);
  }
  
  const response = await apiCall();
  cache.set(cacheKey, response);
  return response;
};
```

---

## 📱 USER EXPERIENCE

### Before Fix:
```
❌ Generic error: "Chat request failed"
❌ User confused
❌ No guidance
```

### After Fix:
```
✅ Clear message: "API quota exceeded. Gemini API free tier limit reached (20 requests/day)"
✅ User understands the issue
✅ Knows what to do next
```

---

## 🧪 TESTING THE FIX

### Test 1: Chat Quota Error
1. Try sending a chat message
2. Should see user-friendly error in chat
3. Error message explains quota limit

### Test 2: Generate Quiz Quota Error
1. Try generating a quiz
2. Should see toast with quota error
3. Message explains the limit

### Test 3: Generate Flashcards Quota Error
1. Try generating flashcards
2. Should see toast with quota error
3. Message is clear and helpful

---

## 🔍 MONITORING USAGE

### Check Current Usage:
Visit: https://ai.dev/rate-limit

### Check Quota Limits:
Visit: https://ai.google.dev/gemini-api/docs/rate-limits

### Free Tier Limits:
- **Requests per day:** 20
- **Requests per minute:** 2
- **Tokens per minute:** 32,000

---

## 💡 BEST PRACTICES

### 1. Implement Rate Limiting
```javascript
// Backend: Add rate limiting
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 2, // 2 requests per minute
  message: 'Too many requests, please try again later'
});

app.use('/api/ai', limiter);
```

### 2. Add Request Queue
```javascript
// Queue requests to avoid hitting rate limits
const queue = [];
let processing = false;

const processQueue = async () => {
  if (processing || queue.length === 0) return;
  
  processing = true;
  const request = queue.shift();
  
  try {
    await request();
  } finally {
    processing = false;
    setTimeout(processQueue, 30000); // Wait 30s between requests
  }
};
```

### 3. Cache Responses
```javascript
// Cache common queries
const cache = new Map();
const CACHE_TTL = 3600000; // 1 hour

const getCached = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }
  return null;
};
```

### 4. Show Usage Stats
```javascript
// Track and display usage to users
const [apiUsage, setApiUsage] = useState({
  used: 0,
  limit: 20,
  resetTime: null
});

// Show in UI
<div className="text-xs text-slate-400">
  API Usage: {apiUsage.used}/{apiUsage.limit} requests today
</div>
```

---

## 🚨 IMPORTANT NOTES

### For Development:
- ✅ Free tier is fine for testing
- ✅ Be mindful of request limits
- ✅ Use caching to reduce calls

### For Production:
- ⚠️ Free tier NOT recommended
- ✅ Upgrade to paid plan
- ✅ Implement proper rate limiting
- ✅ Add request monitoring

---

## 📚 RESOURCES

- **Gemini API Pricing:** https://ai.google.dev/pricing
- **Rate Limits Documentation:** https://ai.google.dev/gemini-api/docs/rate-limits
- **Usage Monitoring:** https://ai.dev/rate-limit
- **API Key Management:** https://aistudio.google.com/app/apikey

---

## ✅ WHAT'S FIXED

Frontend now handles quota errors gracefully:
- ✅ Clear error messages
- ✅ User-friendly explanations
- ✅ Guidance on what to do
- ✅ No confusing technical errors

---

## 🎯 NEXT STEPS

1. **Immediate:** Wait for quota reset (24 hours)
2. **Short-term:** Implement caching to reduce API calls
3. **Long-term:** Upgrade to paid plan for production

---

## 💬 ERROR MESSAGES

### Chat Error:
```
⚠️ API quota exceeded. The Gemini API free tier has a limit of 20 requests per day. 
Please try again later or upgrade your API plan.
```

### Generation Error (Toast):
```
API quota exceeded. Gemini API free tier limit reached (20 requests/day). 
Please try again later or upgrade your API plan.
```

---

## 🎉 RESULT

Your frontend now:
- ✅ Handles quota errors gracefully
- ✅ Shows helpful error messages
- ✅ Guides users on next steps
- ✅ Doesn't crash or show confusing errors

**The error handling is now production-ready!** 🚀
