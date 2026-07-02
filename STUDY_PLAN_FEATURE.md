# 📅 Study Plan Feature - Implementation Guide

## Overview

The Study Plan feature generates personalized 7-day learning journeys based on student performance, quiz results, and weak topics. It uses AI to create actionable daily tasks that help students improve their understanding.

---

## 🎯 Features

### Core Functionality
- ✅ **AI-Generated Plans** - Personalized 7-day study schedules using Gemini AI
- ✅ **Performance-Based** - Plans adapt based on quiz scores and weak topics
- ✅ **Progress Tracking** - Mark days as completed and track overall progress
- ✅ **Motivational Tips** - AI-generated improvement suggestions
- ✅ **Multiple Plans** - Create and manage multiple study plans

### User Benefits
- 📚 Structured learning approach
- 🎯 Focus on weak areas
- ⏰ Daily 30-60 minute tasks
- 📈 Track learning progress
- 💡 Personalized recommendations

---

## 🏗️ Architecture

### Backend Components

#### 1. **Model** (`backend/models/StudyPlan.js`)
```javascript
{
  userId: ObjectId,
  documentId: ObjectId,
  quizId: ObjectId (optional),
  plan: [{
    day: String,
    task: String,
    completed: Boolean
  }],
  improvementTip: String,
  quizScore: Number,
  weakTopics: [String],
  status: 'active' | 'completed' | 'archived'
}
```

#### 2. **Controller** (`backend/controllers/studyPlanController.js`)
- `createStudyPlan` - Generate new study plan
- `getStudyPlans` - Get all user's plans
- `getStudyPlan` - Get single plan
- `completePlanDay` - Mark day as completed
- `deleteStudyPlan` - Delete plan

#### 3. **AI Generator** (`backend/utils/studyPlanGenerator.js`)
- Uses Gemini AI to generate personalized plans
- Analyzes quiz performance and weak topics
- Creates structured 7-day learning journey

#### 4. **Routes** (`backend/routes/studyPlanRoutes.js`)
```
POST   /api/study-plans/generate
GET    /api/study-plans
GET    /api/study-plans/:id
PUT    /api/study-plans/:id/complete-day
DELETE /api/study-plans/:id
```

### Frontend Components

#### 1. **StudyPlanCard** (`frontend/src/components/studyplan/StudyPlanCard.jsx`)
- Displays study plan with progress
- Interactive day completion
- Shows improvement tips
- Delete functionality

#### 2. **StudyPlansPage** (`frontend/src/pages/StudyPlan/StudyPlansPage.jsx`)
- Lists all study plans
- Grid layout with animations
- Empty state handling

#### 3. **Service** (`frontend/src/services/studyPlanService.js`)
- API integration layer
- Error handling
- Data transformation

---

## 🚀 Usage

### 1. Generate Study Plan

**From Quiz Results Page:**
```javascript
// After completing a quiz
const response = await studyPlanService.generateStudyPlan(documentId, quizId);
```

**From Document Page:**
```javascript
// Without quiz (general plan)
const response = await studyPlanService.generateStudyPlan(documentId);
```

### 2. View Study Plans

Navigate to `/study-plans` to see all your study plans.

### 3. Complete Daily Tasks

Click on any day to mark it as completed. Progress is tracked automatically.

### 4. Track Progress

- Visual progress bar shows completion percentage
- Completed days are highlighted in green
- Status changes to "completed" when all days are done

---

## 📊 AI Generation Process

### Input Data
1. **PDF Summary** - Overview of document content
2. **Key Topics** - Extracted from document text
3. **Flashcard Topics** - Topics covered in flashcards
4. **Quiz Score** - Student's performance percentage
5. **Weak Topics** - Topics where student answered incorrectly

### AI Prompt Structure
```
You are an AI Learning Coach...

INPUT DATA:
- Summary: [document summary]
- Topics: [key topics]
- Flashcards: [flashcard topics]
- Quiz Score: [score]%
- Weak Topics: [incorrect topics]

TASK:
Generate a 7-day study plan that:
• Reviews important concepts
• Focuses on weak topics
• Includes practice activities
• Reinforces memory
• Improves understanding gradually

OUTPUT:
{
  "study_plan": [
    {"day": "Day 1", "task": "..."},
    ...
  ],
  "improvement_tip": "..."
}
```

### Output Format
```json
{
  "study_plan": [
    {
      "day": "Day 1",
      "task": "Review the basics of [topic] and create flashcards for key terms."
    },
    {
      "day": "Day 2",
      "task": "Study [topic] algorithms and practice flashcards."
    },
    ...
  ],
  "improvement_tip": "Focus on understanding concepts rather than memorization."
}
```

---

## 🎨 UI/UX Design

### Study Plan Card
- **Header** - Document title, progress bar, delete button
- **Days List** - Interactive checklist with completion status
- **Improvement Tip** - Highlighted motivational message
- **Completion Badge** - Shows when all days are completed

### Color Scheme
- **Active Days** - Slate background, violet hover
- **Completed Days** - Emerald background
- **Progress Bar** - White on violet gradient
- **Tip Section** - Amber background

### Animations
- Fade in on load
- Scale on hover
- Progress bar animation
- Completion celebration

---

## 🔧 Integration Points

### 1. Quiz Results Page
Add "Generate Study Plan" button after quiz completion:

```jsx
<button onClick={() => generatePlan(documentId, quizId)}>
  📅 Generate Study Plan
</button>
```

### 2. Document Detail Page
Add "Create Study Plan" option:

```jsx
<button onClick={() => generatePlan(documentId)}>
  Create Learning Plan
</button>
```

### 3. Dashboard
Show active study plans count and quick access.

### 4. Sidebar Navigation
Add "Study Plans" menu item.

---

## 📝 Example Study Plan

### Input
- Document: "Machine Learning Basics"
- Quiz Score: 65%
- Weak Topics: "Neural Networks", "Backpropagation"

### Generated Plan
```
Day 1: Review the basics of Supervised Learning and create flashcards for key terms.

Day 2: Study Regression algorithms and practice flashcards on Linear Regression.

Day 3: Take a small quiz on Regression and review incorrect answers.

Day 4: Focus on Neural Networks concepts (weak topic). Watch tutorial videos.

Day 5: Practice flashcards related to Neural Networks and Backpropagation.

Day 6: Take a practice quiz on all topics covered so far.

Day 7: Final revision and self-evaluation quiz on entire document.

💡 Tip: Break down complex topics into smaller chunks and practice daily for better retention.
```

---

## 🧪 Testing

### Backend Tests
```bash
# Test study plan generation
POST /api/study-plans/generate
Body: { documentId: "...", quizId: "..." }

# Test getting plans
GET /api/study-plans

# Test completing a day
PUT /api/study-plans/:id/complete-day
Body: { dayIndex: 0 }
```

### Frontend Tests
1. Generate plan from quiz results
2. View all study plans
3. Complete daily tasks
4. Track progress
5. Delete plan

---

## 🚨 Error Handling

### Backend Errors
- Document not found → 404
- Quiz not found → 404
- Gemini API quota exceeded → 429
- Invalid day index → 400

### Frontend Errors
- Network error → Toast notification
- API error → User-friendly message
- Loading states → Skeleton loaders

---

## 🔮 Future Enhancements

### Phase 1 (Current) ✅
- Basic 7-day plan generation
- Progress tracking
- Day completion

### Phase 2 (Planned)
- [ ] Customizable plan duration (3, 7, 14, 30 days)
- [ ] Reminder notifications
- [ ] Calendar integration
- [ ] Study streak tracking

### Phase 3 (Future)
- [ ] Collaborative study plans
- [ ] Plan templates
- [ ] Performance analytics
- [ ] Adaptive plan adjustment

---

## 📚 API Documentation

### Generate Study Plan
```
POST /api/study-plans/generate
Authorization: Bearer <token>

Request:
{
  "documentId": "string (required)",
  "quizId": "string (optional)"
}

Response:
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": "...",
    "documentId": {...},
    "plan": [...],
    "improvementTip": "...",
    "quizScore": 65,
    "weakTopics": [...],
    "status": "active"
  },
  "message": "Study plan generated successfully"
}
```

### Get All Study Plans
```
GET /api/study-plans
Authorization: Bearer <token>

Response:
{
  "success": true,
  "count": 3,
  "data": [...]
}
```

### Complete Plan Day
```
PUT /api/study-plans/:id/complete-day
Authorization: Bearer <token>

Request:
{
  "dayIndex": 0
}

Response:
{
  "success": true,
  "data": {...},
  "message": "Day marked as completed"
}
```

---

## ✅ Implementation Checklist

### Backend
- [x] Create StudyPlan model
- [x] Create study plan controller
- [x] Create AI generator utility
- [x] Add routes
- [x] Integrate with server.js

### Frontend
- [x] Create StudyPlanCard component
- [x] Create StudyPlansPage
- [x] Create study plan service
- [ ] Add to App.jsx routes
- [ ] Add to sidebar navigation
- [ ] Add "Generate Plan" button to quiz results
- [ ] Add to dashboard

### Testing
- [ ] Test plan generation
- [ ] Test day completion
- [ ] Test progress tracking
- [ ] Test error handling
- [ ] Test UI responsiveness

---

## 🎉 Ready to Use!

The Study Plan feature is now implemented and ready to integrate into your application. Follow the integration points above to add it to your UI.

**Next Steps:**
1. Add route to App.jsx
2. Add navigation link to sidebar
3. Add "Generate Plan" button to quiz results page
4. Test the complete flow
5. Deploy to production

---

**Status:** ✅ IMPLEMENTED
**Version:** 1.0.0
**Date:** March 2, 2026
