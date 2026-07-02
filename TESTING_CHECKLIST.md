# 🧪 AI Learning Assistant - Testing Checklist

## Pre-Launch Testing Guide

### 🔐 Authentication Testing

#### Registration
- [ ] Navigate to `/register`
- [ ] Try registering with invalid email → Should show error
- [ ] Try registering with short password (< 6 chars) → Should show error
- [ ] Try registering with short username (< 3 chars) → Should show error
- [ ] Register with valid credentials → Should succeed
- [ ] Try registering with same email → Should show "email already exists"
- [ ] Try registering with same username → Should show "username already exists"

#### Login
- [ ] Navigate to `/login`
- [ ] Try logging in with wrong credentials → Should show error
- [ ] Login with correct credentials → Should redirect to dashboard
- [ ] Check localStorage for token → Should be present
- [ ] Refresh page → Should stay logged in

#### Logout
- [ ] Click logout button → Should redirect to login
- [ ] Check localStorage → Token should be removed
- [ ] Try accessing protected route → Should redirect to login

#### Protected Routes
- [ ] Try accessing `/dashboard` without login → Should redirect to login
- [ ] Try accessing `/documents` without login → Should redirect to login
- [ ] Login and access protected routes → Should work

---

### 📄 Document Management Testing

#### Upload
- [ ] Navigate to `/documents`
- [ ] Try uploading non-PDF file → Should show error
- [ ] Try uploading file > 10MB → Should show error
- [ ] Upload valid PDF → Should show processing status
- [ ] Wait for processing → Status should change to "ready"
- [ ] Check document appears in list

#### View Document
- [ ] Click on a document → Should open detail page
- [ ] Check document title displays correctly
- [ ] Check file size displays correctly
- [ ] Check upload date displays correctly
- [ ] Verify flashcard and quiz counts

#### Delete Document
- [ ] Click delete button on a document
- [ ] Confirm deletion → Document should be removed
- [ ] Check flashcards are also deleted (cascade)
- [ ] Check quizzes are also deleted (cascade)

---

### 🧠 AI Features Testing

#### Summary Generation
- [ ] Open a document
- [ ] Click "Generate Summary"
- [ ] Wait for loading → Should show loading indicator
- [ ] Summary should appear
- [ ] Summary should be readable and relevant
- [ ] Try with quota exceeded → Should show friendly error

#### Flashcard Generation
- [ ] Open a document
- [ ] Click "Generate Flashcards"
- [ ] Specify number of cards (e.g., 10)
- [ ] Wait for generation → Should show loading
- [ ] Flashcards should appear
- [ ] Navigate to `/flashcards` → Should see the set
- [ ] Click on set → Should open flashcard viewer

#### Quiz Generation
- [ ] Open a document
- [ ] Click "Generate Quiz"
- [ ] Specify number of questions (e.g., 5)
- [ ] Wait for generation → Should show loading
- [ ] Quiz should be created
- [ ] Navigate to quiz → Should show questions

#### Chat with Document
- [ ] Open a document
- [ ] Type a question in chat
- [ ] Send message → Should show loading
- [ ] Response should appear
- [ ] Response should be relevant to document
- [ ] Chat history should persist
- [ ] Try multiple questions → History should build up

---

### 🎴 Flashcard Testing

#### Viewing Flashcards
- [ ] Navigate to `/flashcards`
- [ ] Should see list of flashcard sets
- [ ] Each set should show:
  - [ ] Document title
  - [ ] Number of cards
  - [ ] Creation date
  - [ ] Starred count (if any)

#### Studying Flashcards
- [ ] Click "Study Now" on a set
- [ ] Should open flashcard viewer
- [ ] Click card → Should flip with animation
- [ ] Click "Next" → Should show next card
- [ ] Click "Previous" → Should show previous card
- [ ] Star a card → Star icon should fill
- [ ] Unstar a card → Star icon should empty
- [ ] Complete all cards → Should show completion message

#### Deleting Flashcard Set
- [ ] Click delete button on a set
- [ ] Confirm deletion → Set should be removed
- [ ] Check database → Set should be deleted

---

### 📝 Quiz Testing

#### Taking a Quiz
- [ ] Navigate to a quiz
- [ ] Should see first question
- [ ] Select an answer → Should highlight selection
- [ ] Click "Next" → Should move to next question
- [ ] Click "Previous" → Should go back
- [ ] Try submitting without answering all → Should show warning
- [ ] Answer all questions
- [ ] Click "Submit Quiz" → Should show confirmation

#### Quiz Results
- [ ] After submission → Should redirect to results
- [ ] Should show:
  - [ ] Total score (percentage)
  - [ ] Number correct/total
  - [ ] Performance badge (based on score)
- [ ] Each question should show:
  - [ ] Your answer
  - [ ] Correct answer
  - [ ] Whether you got it right (✓ or ✗)
  - [ ] Explanation
- [ ] Click "Retake Quiz" → Should create new attempt

#### Quiz History
- [ ] Navigate to `/quizzes/recent`
- [ ] Should see list of attempted quizzes
- [ ] Each quiz should show:
  - [ ] Document title
  - [ ] Score
  - [ ] Date taken
  - [ ] Number of questions
- [ ] Click "View Results" → Should open results page
- [ ] Delete a quiz → Should be removed from history

---

### 📊 Dashboard Testing

#### Statistics
- [ ] Navigate to `/dashboard`
- [ ] Should see animated counters for:
  - [ ] Total documents
  - [ ] Quizzes taken
  - [ ] Flashcards studied
  - [ ] Average score
- [ ] Numbers should animate from 0 to actual value
- [ ] Hover over stat cards → Should lift with shadow

#### Recent Documents
- [ ] Should see list of recent documents
- [ ] Click on a document → Should navigate to detail page
- [ ] If no documents → Should show empty state

#### Quick Actions
- [ ] Click "Upload PDF" → Should navigate to documents
- [ ] Click "My Flashcards" → Should navigate to flashcards
- [ ] Click "Take a Quiz" → Should navigate to documents

#### Study Streak
- [ ] If streak > 0 → Should show flame icon with count
- [ ] Should display in welcome banner

---

### 🎨 Theme Testing

#### Light Mode
- [ ] Default theme should be light
- [ ] All text should be readable
- [ ] Colors should be vibrant
- [ ] Hover effects should work

#### Dark Mode
- [ ] Click theme toggle in navbar
- [ ] Should switch to dark mode
- [ ] All text should be readable
- [ ] Colors should be adjusted for dark background
- [ ] Hover effects should work

#### Theme Persistence
- [ ] Switch to dark mode
- [ ] Refresh page → Should stay in dark mode
- [ ] Close and reopen browser → Should stay in dark mode
- [ ] Switch to light mode
- [ ] Refresh page → Should stay in light mode

#### No Flicker
- [ ] Refresh page in dark mode → Should not flash light mode
- [ ] Refresh page in light mode → Should not flash dark mode

---

### 📱 Responsive Design Testing

#### Mobile (< 640px)
- [ ] Sidebar should collapse or hide
- [ ] Cards should stack vertically
- [ ] Text should be readable
- [ ] Buttons should be tappable
- [ ] Forms should be usable

#### Tablet (640px - 1024px)
- [ ] Layout should adjust appropriately
- [ ] 2-column grids where applicable
- [ ] Sidebar should be accessible

#### Desktop (> 1024px)
- [ ] Full layout with sidebar
- [ ] 3-4 column grids
- [ ] Optimal spacing and typography

---

### ⚡ Performance Testing

#### Page Load
- [ ] Initial page load < 3 seconds
- [ ] Lazy loaded pages load quickly
- [ ] No layout shift during load

#### Animations
- [ ] All animations run at 60fps
- [ ] No janky scrolling
- [ ] Smooth transitions between pages

#### API Calls
- [ ] No duplicate API calls
- [ ] Loading states show immediately
- [ ] Errors are caught and displayed

---

### 🚨 Error Handling Testing

#### Network Errors
- [ ] Disconnect internet
- [ ] Try any API call → Should show error toast
- [ ] Reconnect → Should work again

#### API Quota Exceeded
- [ ] Simulate quota error (if possible)
- [ ] Should show: "API quota exceeded. Please try again later."
- [ ] Should not crash application

#### Invalid Data
- [ ] Try accessing non-existent document ID
- [ ] Should show 404 or redirect
- [ ] Try accessing non-existent quiz ID
- [ ] Should show error message

#### File Upload Errors
- [ ] Try uploading corrupted PDF
- [ ] Should show error message
- [ ] Application should remain stable

---

### 🔍 Console Testing

#### No Errors
- [ ] Open browser console
- [ ] Navigate through entire application
- [ ] Should see no red errors
- [ ] Should see no warnings (except React dev warnings)

#### Clean Logging
- [ ] Production build should have minimal logs
- [ ] No debug console.logs
- [ ] Only intentional error logs

---

### 🎯 User Flow Testing

#### Complete User Journey
1. [ ] Register new account
2. [ ] Login
3. [ ] Upload a PDF document
4. [ ] Wait for processing
5. [ ] Generate summary
6. [ ] Generate flashcards
7. [ ] Study flashcards
8. [ ] Generate quiz
9. [ ] Take quiz
10. [ ] View results
11. [ ] Check dashboard statistics
12. [ ] Chat with document
13. [ ] Switch to dark mode
14. [ ] View quiz history
15. [ ] View flashcard history
16. [ ] Delete a document
17. [ ] Logout
18. [ ] Login again → All data should persist

---

### ✅ Final Checks

#### Security
- [ ] Passwords are hashed (bcrypt)
- [ ] JWT tokens are validated
- [ ] Protected routes require authentication
- [ ] No sensitive data in localStorage (only token)
- [ ] API endpoints validate user ownership

#### Database
- [ ] All relationships work correctly
- [ ] Cascade deletions work
- [ ] No orphan records
- [ ] Indexes are in place

#### Accessibility
- [ ] Color contrast meets WCAG standards
- [ ] Buttons have hover states
- [ ] Forms have labels
- [ ] Error messages are clear

#### Browser Compatibility
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge

---

## 🎉 Launch Readiness

Once all items are checked:
- ✅ Application is production-ready
- ✅ All features work as expected
- ✅ Error handling is comprehensive
- ✅ UI is polished and professional
- ✅ Performance is optimized
- ✅ Security is implemented

**Ready to deploy! 🚀**
