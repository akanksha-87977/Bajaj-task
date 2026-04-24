# Fix 404 Error - Implementation Plan

## Steps
- [x] 1. Update `backend/src/server.js` - Export app for Vercel serverless compatibility
- [x] 2. Update `backend/vercel.json` - Replace deprecated `builds` with `rewrites`
- [x] 3. Update `frontend/vite.config.js` - Add proxy for `/bfhl` to backend
- [x] 4. Update `frontend/src/services/api.js` - Use relative path with env fallback
- [x] 5. Create `frontend/.env.example` - Template for production API URL
- [x] 6. Test and verify fixes

## Summary of Changes

### backend/src/server.js
- Added conditional check to prevent `app.listen()` in serverless environments (Vercel)
- Added `export default app` so Vercel can import the Express app as a serverless function

### backend/vercel.json
- Removed deprecated `builds` array
- Replaced with `rewrites` array that properly routes `/bfhl` requests to `src/server.js`

### frontend/vite.config.js
- Added `proxy` configuration to forward `/bfhl` requests to `http://localhost:5000`
- Eliminates CORS issues during local development

### frontend/src/services/api.js
- Changed `API_BASE_URL` to use empty string fallback instead of hardcoded localhost
- Works with Vite proxy in development; reads `VITE_API_URL` in production

### frontend/.env.example
- Added template showing how to set production backend URL
