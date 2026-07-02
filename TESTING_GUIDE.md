# Testing Guide - AI Learning Application Frontend Fixes

## 🚀 Quick Start Testing

### Prerequisites
1. Backend server running
2. Frontend dev server running (`npm run dev` in frontend/ai-learning-assistant)
3. Browser console open (F12) to see debug logs

---

## 🧪 Test Scenarios

### 1. Authentication Flow Test

#### Test 1.1: Registration → Login Flow
**Steps:**
1. Navigate to `/register`
2. Fill in: username, email, password, confirm password
3. Click "Create account"
4. **Expected:** 
   - ✅ Toast: "Account created! Please login to continue"
   - ✅ Redirects to `/login` page
   - ✅ Console shows: `✅ Registration successful - please login`
5. Login with same credentials
6. **Expected:**
   - ✅ Toast: "Welcome back! 🎉"
   - ✅ Redirects to `/dashboard`
   - ✅ Console shows: `✅ Login successful, token stored`

#### Test 1.2: Failed Login
**Steps:**
1. Try login with wrong credentials
2. **Expected:**
   - ❌ Toast shows error message
   - ❌ Stays on login page
   - ❌ Console shows: `❌ Login error`

#### Test 1.3: Protected Routes
**Steps:**
1. Logout
2. Try to access `/dashboard` directly
3. **Expected:**
   - ✅ Redirects to `/login`
   - ✅ Cannot access dashboard without auth

---

### 2. PDF Upload Test

#### Test 2.1: Successful PDF Upload
**Steps:**
1. Login and go to `/documents`
2. Click "Upload PDF" button
3. Select a valid PDF file (< 20MB)
4. **Expected Console Logs:**
   ```
   📄 File selected: filename.pdf Type: application/pdf Size: XXXXX
   ✅ File validated successfully
   📤 Starting upload for: filename.pdf
   📦 FormData created with key "document"
   📤 Sending upload request to: /api/documents/upload
   ✅ Upload response received: {...}
   ✅ Document added to list: {...}
   ✅ Upload successful
   ```
5. **Expected UI:**
   - ✅ Progress bar shows
   - ✅ Toast: "Document uploaded and ready!"
   - ✅ Redirects to document detail page

#### Test 2.2: Invalid File Type
**Steps:**
1. Try to upload a .txt or .docx file
2. **Expected:**
   - ❌ Error message: "Only PDF files are supported."
   - ❌ Console shows: `❌ Invalid file type: text/plain`

#### Test 2.3: File Too Large
**Steps:**
1. Try to upload PDF > 20MB
2. **Expected:**
   - ❌ Error message: "File size must be under 20MB."
   - ❌ Console shows: `❌ File too large: XXXXX`

---

### 3. Quiz Functionality Test

#### Test 3.1: Generate and Load Quiz
**Steps:**
1. Open a document detail page
2. Click "Quiz" button
3. **Expected Console Logs:**
   ```
   📝 Generating quiz for document: DOC_ID Options: {numQuestions: 10}
   ✅ Quiz generated: {...}
   📚 Loading quiz: QUIZ_ID
   ✅ Quiz API response: {...}
   📝 Quiz data extracted: {...}
   📋 Questions: [...]
   ✅ Quiz started with 10 questions
   ```
4. **Expected UI:**
   - ✅ Loading state during generation
   - ✅ Toast: "Quiz generated!"
   - ✅ Redirects to quiz page
   - ✅ Questions display correctly
   - ✅ Options are clickable

#### Test 3.2: Answer and Submit Quiz
**Steps:**
1. Answer all questions
2. Click "Submit Quiz"
3. **Expected Console Logs:**
   ```
   📤 Submitting quiz: QUIZ_ID Answers: [...]
   ✅ Quiz submitted: {...}
   ```
4. **Expected UI:**
   - ✅ Redirects to results page
   - ✅ Shows score and feedback

#### Test 3.3: Quiz with No Questions
**Steps:**
1. If backend returns empty questions array
2. **Expected:**
   - ❌ Toast: "Quiz has no questions"
   - ❌ Console shows: `❌ No questions found in quiz data`
   - ✅ Redirects back to documents

---

### 4. Chat Functionality Test

#### Test 4.1: Send Chat Message
**Steps:**
1. Open document detail page
2. Type message in chat input
3. Press Enter or click Send
4. **Expected Console Logs:**
   ```
   💬 Sending message: Your question here
   💬 Sending chat message for document: DOC_ID Message: Your question
   ✅ Chat response: {...}
   ✅ Chat response received: {...}
   ```
5. **Expected UI:**
   - ✅ User message appears immediately
   - ✅ Typing indicator shows
   - ✅ AI response appears after delay
   - ✅ Messages formatted correctly

#### Test 4.2: Chat History Load
**Steps:**
1. Refresh document detail page
2. **Expected Console Logs:**
   ```
   📜 Loading chat history for document: DOC_ID
   ✅ Chat history loaded: {...}
   ✅ Formatted messages: X
   ```
3. **Expected UI:**
   - ✅ Previous messages load
   - ✅ Scroll to bottom

---

### 5. Flashcard Generation Test

#### Test 5.1: Generate Flashcards
**Steps:**
1. Open document detail page
2. Click "Flashcards" button
3. **Expected Console Logs:**
   ```
   🎴 Generating flashcards for document: DOC_ID Options: {numCards: 10}
   ✅ Flashcards generated: {...}
   ```
4. **Expected UI:**
   - ✅ Loading state during generation
   - ✅ Toast: "Flashcards generated!"
   - ✅ Redirects to flashcards page

---

### 6. Error Handling Test

#### Test 6.1: Network Error
**Steps:**
1. Stop backend server
2. Try any API operation (upload, quiz, chat)
3. **Expected:**
   - ❌ Toast shows error message
   - ❌ Console shows: `❌ Network error - please check your connection`

#### Test 6.2: 401 Unauthorized
**Steps:**
1. Manually delete token from localStorage
2. Try any protected API call
3. **Expected:**
   - ❌ Console shows: `❌ Unauthorized - clearing token and redirecting to login`
   - ✅ Auto-redirects to `/login`

#### Test 6.3: 500 Server Error
**Steps:**
1. Trigger a server error (if possible)
2. **Expected:**
   - ❌ Toast shows error message
   - ❌ Console shows: `❌ Server error, please try again`

---

## 🔍 Console Log Reference

### Success Indicators (✅):
- `✅ Login successful, token stored`
- `✅ Registration successful - please login`
- `✅ File validated successfully`
- `✅ Upload successful`
- `✅ Quiz started with X questions`
- `✅ Chat response received`
- `✅ Flashcards generated`

### Error Indicators (❌):
- `❌ Login error`
- `❌ Invalid file type`
- `❌ File too large`
- `❌ No questions found in quiz data`
- `❌ Upload failed`
- `❌ Network error`
- `❌ Unauthorized`

### Operation Indicators:
- `📤` = Outgoing request
- `📚` = Loading data
- `💬` = Chat operation
- `🎴` = Flashcard operation
- `📝` = Quiz operation
- `📄` = Document operation
- `🔐` = Authentication operation

---

## ✅ Success Criteria

### All Tests Pass When:
1. ✅ Registration redirects to login (not dashboard)
2. ✅ Login only succeeds with valid token
3. ✅ PDF files upload successfully
4. ✅ Console shows detailed upload logs
5. ✅ Quiz questions load and display
6. ✅ Chat messages send and receive
7. ✅ All errors show toast notifications
8. ✅ 401 errors auto-logout
9. ✅ Loading states show during operations
10. ✅ No console errors (only intentional logs)

---

## 🐛 Common Issues to Check

### If Registration Goes to Dashboard:
- ❌ Check AuthContext.jsx - register() should NOT set isAuthenticated
- ❌ Check RegisterPage.jsx - should navigate to '/login'

### If PDF Upload Fails:
- ❌ Check file type validation in UploadZone.jsx
- ❌ Check Content-Type header in documentService.js
- ❌ Check FormData key name matches backend ('document')

### If Quiz Questions Don't Load:
- ❌ Check console for quiz data structure
- ❌ Verify questions array exists in response
- ❌ Check multiple fallback paths in QuizTakePage.jsx

### If Chat Doesn't Work:
- ❌ Check console for chat request/response
- ❌ Verify documentId is passed correctly
- ❌ Check response structure in ChatContext.jsx

---

## 📊 Testing Checklist

Copy this checklist and mark items as you test:

```
Authentication:
[ ] Register → Login flow works
[ ] Failed login shows error
[ ] Protected routes redirect to login
[ ] Token persists on refresh
[ ] Logout clears token

PDF Upload:
[ ] Valid PDF uploads successfully
[ ] Invalid file type rejected
[ ] Large file rejected
[ ] Console shows upload logs
[ ] Navigates to document after upload

Quiz:
[ ] Quiz generates successfully
[ ] Questions load and display
[ ] Can answer questions
[ ] Can submit quiz
[ ] Console shows quiz logs

Chat:
[ ] Can send messages
[ ] Receives AI responses
[ ] Chat history loads
[ ] Console shows chat logs

Flashcards:
[ ] Flashcards generate successfully
[ ] Navigates to flashcards page
[ ] Console shows flashcard logs

Error Handling:
[ ] Network errors show toast
[ ] 401 errors auto-logout
[ ] 500 errors show message
[ ] All errors logged to console
```

---

## 🎯 Final Verification

After all tests pass:
1. ✅ No console errors (except intentional logs)
2. ✅ All features work as expected
3. ✅ Error messages are user-friendly
4. ✅ Loading states show appropriately
5. ✅ Navigation flows correctly

**If all tests pass, the frontend is stable and ready for production!**
