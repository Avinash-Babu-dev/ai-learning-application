# PDF Upload Fix - Field Name Mismatch

## 🐛 Issue Found
The upload was failing because of a **field name mismatch** between frontend and backend.

### Root Cause:
- **Backend** expects: `upload.single('file')` in `backend/routes/documentRoutes.js`
- **Frontend** was sending: `formData.append('document', file)`

### ❌ Error:
```
Upload failed. Please try again.
```

## ✅ Fix Applied

### File: `frontend/ai-learning-assistant/src/context/DocumentContext.jsx`
**Changed:**
```javascript
// BEFORE (WRONG)
formData.append('document', file);

// AFTER (CORRECT)
formData.append('file', file);
```

### File: `frontend/ai-learning-assistant/src/services/documentService.js`
**Changed:**
```javascript
// BEFORE (WRONG - explicit header can cause issues)
const response = await axiosInstance.post(
  API_PATHS.DOCUMENTS.UPLOAD,
  formData,
  {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }
);

// AFTER (CORRECT - let axios set it automatically with boundary)
const response = await axiosInstance.post(
  API_PATHS.DOCUMENTS.UPLOAD,
  formData
);
```

## 🎯 Why This Matters

1. **Field Name Must Match**: The FormData field name must exactly match what multer expects on the backend
2. **Content-Type Boundary**: When manually setting `Content-Type: multipart/form-data`, you must include the boundary parameter. It's safer to let axios handle this automatically.

## ✅ Expected Behavior Now

When you upload a PDF:
1. ✅ File is validated (type and size)
2. ✅ FormData created with correct field name `'file'`
3. ✅ Request sent with proper multipart/form-data headers
4. ✅ Backend receives file correctly
5. ✅ Document is processed and saved
6. ✅ Success toast appears
7. ✅ Redirects to document detail page

## 🧪 Test It

1. Open the upload modal
2. Select a PDF file (< 20MB)
3. Click "Upload & Analyze"
4. Check console for:
   ```
   📄 File selected: filename.pdf Type: application/pdf Size: XXXXX
   ✅ File validated successfully
   📤 Starting upload for: filename.pdf
   📦 FormData created with key "file"
   📤 Sending upload request to: /api/documents/upload
   ✅ Upload response received: {...}
   ✅ Document added to list: {...}
   ✅ Upload successful
   ```
5. Should see success toast and redirect to document page

## 🔍 Backend Reference

From `backend/routes/documentRoutes.js`:
```javascript
router.post('/upload', upload.single('file'), uploadDocument);
                                      ^^^^
                                      This must match FormData field name
```

The upload is now fixed! 🎉
