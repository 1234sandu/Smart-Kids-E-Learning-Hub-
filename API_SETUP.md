# Direct API Setup Guide

## Configuration

The frontend now calls the backend API directly without using a proxy. Here's how to set it up:

### 1. Backend Configuration

- **Port**: 5000 (default)
- **API Base URL**: `http://localhost:5000`
- **CORS**: Already configured to allow cross-origin requests

### 2. Frontend Configuration

- **Port**: 3000 (default)
- **API Configuration**: `frontend/src/config/api.js`

### 3. Environment Variables (Optional)

Create a `.env` file in the `frontend` directory to customize the API URL:

```env
# frontend/.env
VITE_API_URL=http://localhost:5000
```

If you don't create this file, it will default to `http://localhost:5000`.

### 4. Running the Application

#### Start Backend (Terminal 1):

```bash
cd backend
npm install
npm start
```

Backend will run on: http://localhost:5000

#### Start Frontend (Terminal 2):

```bash
cd frontend
npm install
npm run dev
```

Frontend will run on: http://localhost:3000

### 5. API Endpoints

The frontend now calls these direct endpoints:

- `POST http://localhost:5000/api/kids` - Register a new kid
- `GET http://localhost:5000/api/kids/:id/dashboard` - Get dashboard data
- `GET http://localhost:5000/health` - Health check

### 6. Benefits of Direct API Calls

✅ **Clearer Setup**: No proxy configuration needed
✅ **Easier Debugging**: Full URLs are visible in network tab
✅ **Production Ready**: Easy to change API URL for deployment
✅ **Environment Flexibility**: Can easily point to different backend servers

### 7. Troubleshooting

If you get CORS errors:

- Make sure the backend is running on port 5000
- Check that `cors()` middleware is enabled in the backend
- Verify the API URL in `frontend/src/config/api.js`

### 8. Production Deployment

For production, update the `VITE_API_URL` environment variable to point to your production backend:

```env
VITE_API_URL=https://your-backend-domain.com
```
