# Quick Test Guide - API Integration

## 🚀 Before Testing

1. ✅ Backend server running on `http://localhost:8000`
2. ✅ Frontend dev server running
3. ✅ Browser DevTools open (F12)
4. ✅ Console tab visible
5. ✅ Network tab open

---

## 📤 TEST 1: FILE UPLOAD (2 minutes)

### Steps:
1. Login to app
2. Go to Documents page
3. Click "Upload PDF"
4. Select a PDF file (< 20MB)
5. Click "Upload & Analyze"

### ✅ Success Indicators:

**Console:**
```
📤 UPLOAD REQUEST START
📄 File: yourfile.pdf
📄 Type: application/pdf
📦 FormData detected - Content-Type will be set automatically
✅ UPLOAD COMPLETE
✅ Document added to list
```

**Network Tab:**
- Status: `201 Created`
- Content-Type: `multipart/form-data; boundary=...`

**UI:**
- Progress bar animates
- Toast: "Document uploaded and ready!"
- Redirects to document page

### ❌ If It Fails:

**Check Console for:**
- `❌ UPLOAD ERROR` → See error message
- `❌ Invalid file type` → Wrong file selected
- `❌ File too large` → File > 20MB

**Check Network Tab:**
- No request? → Frontend validation failed
- 400 error? → Backend validation failed
- 401 error? → Not authenticated
- 500 error? → Backend error

---

## 📝 TEST 2: QUIZ LOADING (2 minutes)

### Steps:
1. Open a document detail page
2. Click "Quiz" button
3. Wait for quiz generation
4. Quiz page should load with questions

### ✅ Success Indicators:

**Console:**
```
📝 Generating quiz for document: ...
✅ Quiz generated
📚 LOADING QUIZ
✅ QUIZ LOADED
✅ Questions: [...]
✅ Questions length: 10
✅ Starting quiz with 10 questions
```

**Network Tab:**
- POST `/api/ai/generate-quiz` → Status: `200 OK`
- GET `/api/quizzes/quiz/:id` → Status: `200 OK`

**UI:**
- Loading spinner shows
- Questions render
- Options are clickable
- Progress bar shows
- Timer shows (if enabled)

### ❌ If It Fails:

**Check Console for:**
- `❌ No questions found` → Backend returned empty array
- `❌ LOAD QUIZ FAILED` → API error
- `❌ Quiz not found` → Invalid quiz ID

**Check Network Tab:**
- 404 error? → Quiz doesn't exist
- 500 error? → Backend error

---

## 💬 TEST 3: CHAT (1 minute)

### Steps:
1. On document detail page
2. Type a message in chat
3. Press Enter

### ✅ Success Indicators:

**Console:**
```
💬 Sending message: Your question
✅ Chat response received
```

**UI:**
- User message appears immediately
- Typing indicator shows
- AI response appears

---

## 🎴 TEST 4: FLASHCARDS (1 minute)

### Steps:
1. On document detail page
2. Click "Flashcards" button
3. Wait for generation

### ✅ Success Indicators:

**Console:**
```
🎴 Generating flashcards for document: ...
✅ Flashcards generated
```

**UI:**
- Loading state shows
- Toast: "Flashcards generated!"
- Redirects to flashcards page

---

## 🔍 QUICK DEBUGGING

### Upload Not Working?

1. **Check file type:**
   ```javascript
   console.log('File type:', file.type);
   // Should be: application/pdf
   ```

2. **Check FormData:**
   ```javascript
   console.log('FormData has file:', formData.has('file'));
   // Should be: true
   ```

3. **Check Content-Type in Network tab:**
   ```
   Should be: multipart/form-data; boundary=...
   NOT: application/json
   ```

### Quiz Not Loading?

1. **Check response structure:**
   ```javascript
   console.log('Response:', response);
   console.log('Quiz:', response?.data);
   console.log('Questions:', response?.data?.questions);
   ```

2. **Check questions array:**
   ```javascript
   console.log('Is array?', Array.isArray(questions));
   console.log('Length:', questions?.length);
   ```

---

## 📋 CHECKLIST

Copy and check off as you test:

```
File Upload:
[ ] File validates before upload
[ ] FormData created correctly
[ ] Request sent with multipart/form-data
[ ] Response received with document data
[ ] Document added to list
[ ] Redirects to document page
[ ] Console shows success logs

Quiz Loading:
[ ] Quiz generates successfully
[ ] Quiz ID received
[ ] Quiz data fetched
[ ] Questions array exists
[ ] Questions render correctly
[ ] Can select answers
[ ] Can navigate questions
[ ] Console shows success logs

Chat:
[ ] Can send messages
[ ] Receives responses
[ ] Messages display correctly

Flashcards:
[ ] Generates successfully
[ ] Redirects to flashcards page

Error Handling:
[ ] Invalid file type rejected
[ ] Large file rejected
[ ] Network errors show toast
[ ] 401 errors redirect to login
[ ] Loading states show
```

---

## 🎯 PASS CRITERIA

All tests pass when:
- ✅ No console errors (only success logs)
- ✅ All network requests return 200/201
- ✅ UI updates correctly
- ✅ No undefined errors
- ✅ Error messages are clear
- ✅ Loading states work

---

## 🆘 COMMON ISSUES

### Issue: "Upload failed. Please try again."
**Solution:** Check console for specific error. Usually:
- Wrong file type
- File too large
- Network error
- Backend not running

### Issue: "Quiz has no questions"
**Solution:** Check console logs:
```javascript
console.log('Questions:', quiz?.questions);
```
If undefined → Backend didn't return questions

### Issue: Stuck on loading
**Solution:** Check Network tab:
- Request pending? → Backend slow/crashed
- Request failed? → Network error
- No request? → Frontend didn't send it

---

## ⏱️ TOTAL TEST TIME: ~6 minutes

If all tests pass in 6 minutes, API integration is working correctly! 🎉
