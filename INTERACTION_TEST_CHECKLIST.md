# Interaction Testing Checklist

## 🧪 Quick Test Guide (5 minutes)

---

## ✅ FLASHCARD TESTS

### Test 1: Loading (30 seconds)
```
[ ] Open document detail page
[ ] Click "Flashcards" button
[ ] Wait for generation
[ ] Navigate to flashcards page
[ ] Check console shows: 🎴 LOADING FLASHCARDS
[ ] Check console shows: ✅ Flashcards loaded: X cards
[ ] Flashcards render correctly
```

### Test 2: Navigation (1 minute)
```
[ ] Click "Next" button
    → Card slides left to right
    → Console: ⏭️ Next card clicked
    → Console: ✅ Moving to card 2
    → Counter updates: 2/10

[ ] Click "Previous" button
    → Card slides right to left
    → Console: ⏮️ Previous card clicked
    → Console: ✅ Moving to card 1
    → Counter updates: 1/10

[ ] On first card, "Previous" is disabled
[ ] On last card, "Next" shows "Finish"
```

### Test 3: Flip Animation (30 seconds)
```
[ ] Click on card
    → Card flips to show answer
    → Smooth 3D rotation

[ ] Click again
    → Card flips back to question
    → Animation smooth
```

### Test 4: Star Toggle (30 seconds)
```
[ ] Click star icon
    → Console: ⭐ Toggling star
    → Console: ✅ Star toggled
    → Star fills with yellow color
    → No page reload

[ ] Click star again
    → Star unfills
    → State updates immediately
```

### Test 5: Mark as Known/Hard (1 minute)
```
[ ] Click "Got it" button
    → Console: ✅ Marked as known
    → Console: ⏭️ Next card clicked
    → Advances to next card
    → Known counter increases

[ ] Click "Hard" button
    → Console: ❌ Marked as hard
    → Console: ⏭️ Next card clicked
    → Advances to next card
    → Known counter stays same
```

### Test 6: Completion (30 seconds)
```
[ ] Navigate to last card
[ ] Click "Next" or "Got it"
    → Console: 🏁 Last card reached
    → Completion screen shows
    → Shows statistics (X known, Y needs work)
    → "Review Again" button visible
    → "Done" button visible

[ ] Click "Review Again"
    → Returns to first card
    → Counters reset
    → Console: 🔄 Restarting flashcard session

[ ] Click "Done"
    → Navigates to documents page
```

---

## ✅ QUIZ TESTS

### Test 1: Loading (30 seconds)
```
[ ] Open document detail page
[ ] Click "Quiz" button
[ ] Wait for generation
[ ] Quiz page loads
[ ] Check console shows: 📚 LOADING QUIZ
[ ] Check console shows: ✅ QUIZ LOADED
[ ] Check console shows: ✅ Questions length: 10
[ ] Questions render correctly
```

### Test 2: Answer Selection (1 minute)
```
[ ] Click an answer option
    → Console: 🎯 Answer selected: Option A
    → Console: ✅ Answer saved, showing feedback
    → Option highlights immediately
    → Correct answer shows green
    → Wrong answer shows red (if incorrect)
    → Explanation shows (if available)

[ ] Wait 1.2 seconds
    → Console: ⏭️ Moving to next question
    → Console: ✅ Advanced to question 2
    → Next question renders
    → Progress bar updates
    → Counter updates: Question 2 of 10
```

### Test 3: Click Protection (30 seconds)
```
[ ] Click an answer
[ ] Try clicking another answer immediately
    → Second click ignored
    → Console shows only one: 🎯 Answer selected

[ ] Try clicking "Next" during reveal
    → Button is disabled
    → Click has no effect

[ ] Try clicking "Back" during reveal
    → Button is disabled
    → Click has no effect
```

### Test 4: Manual Navigation (1 minute)
```
[ ] After auto-advance, click "Back"
    → Returns to previous question
    → Previous answer still selected
    → Can change answer

[ ] Click "Next" manually
    → Advances to next question
    → Works without selecting answer
```

### Test 5: Progress Tracking (30 seconds)
```
[ ] Answer 3 questions
[ ] Check progress bar
    → Shows 3/10 filled
    → Percentage correct

[ ] Check counter
    → Shows "3 answered"
    → Updates in real-time
```

### Test 6: Last Question (30 seconds)
```
[ ] Navigate to last question (Question 10)
[ ] Check "Next" button
    → Shows "Submit Quiz" instead
    → Has checkmark icon

[ ] Click "Submit Quiz"
    → Console: 📤 Submitting quiz
    → Button shows "Submitting..."
    → Button disabled during submit
    → Console: ✅ Quiz submitted
    → Redirects to results page
```

### Test 7: Timer (if enabled) (30 seconds)
```
[ ] Check timer in header
    → Shows countdown: 10:00
    → Updates every second
    → Turns red when < 1 minute
```

---

## 🔍 CONSOLE LOG VERIFICATION

### Flashcard Console Logs
```
Expected sequence:
🎴 LOADING FLASHCARDS
🎴 Document ID: 507f...
✅ FLASHCARDS RESPONSE: {...}
✅ Extracted cards: [...]
✅ Cards count: 10
✅ Flashcards loaded: 10 cards

On navigation:
⏭️ Next card clicked
Current: 0 Total: 10
✅ Moving to card 2

On star:
⭐ Toggling star for card: 507f...
✅ Star toggled

On completion:
🏁 Last card reached, completing session
```

### Quiz Console Logs
```
Expected sequence:
📚 LOADING QUIZ
📚 Quiz ID: 507f...
✅ QUIZ LOADED
✅ Quiz object: {...}
✅ Questions: [...]
✅ Questions length: 10
✅ Starting quiz with 10 questions

On answer:
🎯 Answer selected: Option A for question: 0
✅ Answer saved, showing feedback
⏭️ Moving to next question
✅ Advanced to question 2

On last question:
🏁 Last question reached

On submit:
📤 Submitting quiz: 507f...
✅ Quiz submitted: {...}
```

---

## ❌ ERROR SCENARIOS

### Test: Empty Flashcards
```
[ ] Generate flashcards for empty document
[ ] Check console: ❌ Cards is not an array
[ ] UI shows: "No flashcards found"
[ ] "Go to Documents" button works
```

### Test: Quiz Load Failure
```
[ ] Try loading invalid quiz ID
[ ] Check console: ❌ LOAD QUIZ FAILED
[ ] Toast shows: "Failed to load quiz"
[ ] Redirects to documents page
```

### Test: Network Error
```
[ ] Disconnect internet
[ ] Try loading flashcards
[ ] Check console: ❌ LOAD FLASHCARDS FAILED
[ ] Toast shows: "Failed to load flashcards"
[ ] Empty state shows
```

---

## 📊 PASS/FAIL CRITERIA

### ✅ PASS if:
- All console logs appear as expected
- No console errors (except intentional logs)
- Smooth animations throughout
- No UI freezing or stuttering
- Auto-advance works consistently
- Navigation buttons work correctly
- State updates immediately
- Completion screens show properly

### ❌ FAIL if:
- Console shows errors
- UI freezes or gets stuck
- Animations are janky
- Auto-advance doesn't work
- Can spam click answers
- State doesn't update
- Navigation broken

---

## 🎯 FINAL CHECKLIST

```
Flashcards:
[ ] Load correctly
[ ] Navigate smoothly
[ ] Flip animation works
[ ] Star toggle instant
[ ] Progress accurate
[ ] Completion screen shows
[ ] Review again works

Quiz:
[ ] Load correctly
[ ] Answer selection works
[ ] Auto-advance after 1.2s
[ ] Can't spam click
[ ] Navigation disabled during reveal
[ ] Progress updates
[ ] Submit works
[ ] Redirects to results

Console:
[ ] All expected logs present
[ ] No unexpected errors
[ ] Emoji prefixes visible
[ ] Timing makes sense

Performance:
[ ] No lag or stuttering
[ ] Animations smooth
[ ] State updates instant
[ ] No memory leaks
```

---

## ⏱️ TOTAL TEST TIME: ~5 minutes

If all tests pass in 5 minutes, interaction logic is working perfectly! 🎉

---

## 🐛 IF TESTS FAIL

1. **Check Console First**
   - Look for error messages
   - Check if expected logs are missing
   - Verify data structure

2. **Check Network Tab**
   - Verify API calls succeed
   - Check response structure
   - Look for 400/500 errors

3. **Check State**
   - Add temporary console.log
   - Verify state updates
   - Check for race conditions

4. **Check Timing**
   - Verify setTimeout durations
   - Check animation timings
   - Look for async issues

---

## 📝 NOTES

- All tests should be performed with browser DevTools open
- Console tab should be visible throughout
- Network tab helpful for debugging
- Test in both light and dark mode
- Test on different screen sizes
- Clear browser cache if issues persist

**Happy Testing!** 🚀
