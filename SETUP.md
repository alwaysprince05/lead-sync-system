# Quick Start Guide

## One-Command Setup (Recommended)

Run this from the root directory to set up both frontend and backend:

```bash
# Install all dependencies
npm run install:all

# Start both servers concurrently
npm run dev
```

## Manual Setup

### Step 1: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 2: Configure Backend Environment
```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:
```env
ANTHROPIC_API_KEY=your_key_here
```

### Step 3: Install Frontend Dependencies
```bash
cd frontend
npm install
```

### Step 4: Start Backend Server
```bash
cd backend
npm run dev
```

Backend will start on http://localhost:5000

### Step 5: Start Frontend Server (new terminal)
```bash
cd frontend
npm run dev
```

Frontend will start on http://localhost:3000

## Testing the Application

1. Open http://localhost:3000 in your browser
2. You should see a table of leads loaded from JSONPlaceholder
3. Click "Add Notes" on any lead
4. Enter a note (e.g., "Discussed pricing and next steps")
5. Click "Generate AI Summary" to get an AI-powered summary
6. Click "Save Note" to store in the database

## Verification Steps

### Backend Health Check
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-02-14T10:30:00.000Z"
}
```

### Test API Endpoint
```bash
curl -X POST http://localhost:5000/api/notes/summary \
  -H "Content-Type: application/json" \
  -d '{"note":"Met with client about new features"}'
```

## Project Commands

### Backend
```bash
npm start        # Start production server
npm run dev      # Start development server with nodemon
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Next Steps

1. Explore the codebase structure
2. Review the architecture in README.md
3. Try modifying components to understand the flow
4. Add new features (e.g., edit/delete notes)
5. Implement tests

## Need Help?

Check the main README.md for:
- Detailed architecture overview
- API documentation
- Design decisions
- Troubleshooting guide
