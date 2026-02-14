# Lead Sync + Notes System

A production-grade full-stack application demonstrating clean architecture, separation of concerns, and modern system design patterns. Built with React, Node.js, Express, and SQLite.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │    Pages     │  │  Components  │  │   Services   │      │
│  │   (Home)     │→ │ (LeadTable,  │→ │   (API)      │      │
│  │              │  │  NoteModal)  │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────┬───────────────────┘
                                          │ HTTP/REST
┌─────────────────────────────────────────▼───────────────────┐
│                     Backend (Node.js/Express)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    Routes Layer                       │   │
│  │            (API endpoint definitions)                 │   │
│  └────────────────────┬─────────────────────────────────┘   │
│  ┌────────────────────▼─────────────────────────────────┐   │
│  │                 Controllers Layer                     │   │
│  │          (Request/Response handling)                  │   │
│  └────────────────────┬─────────────────────────────────┘   │
│  ┌────────────────────▼─────────────────────────────────┐   │
│  │                 Services Layer                        │   │
│  │  ┌──────────────────┐    ┌──────────────────┐        │   │
│  │  │  Notes Service   │    │   AI Service     │        │   │
│  │  │ (Business Logic) │    │  (Claude API)    │        │   │
│  │  └────────┬─────────┘    └──────────────────┘        │   │
│  └───────────┼──────────────────────────────────────────┘   │
│  ┌───────────▼──────────────────────────────────────────┐   │
│  │                  Models Layer                         │   │
│  │              (Database operations)                    │   │
│  └────────────────────┬─────────────────────────────────┘   │
└─────────────────────────────────────────┬───────────────────┘
                                          │
                                    ┌─────▼─────┐
                                    │  SQLite   │
                                    │ Database  │
                                    └───────────┘
```

## Project Structure

```
lead-sync-system/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # Database configuration & connection
│   │   ├── routes/
│   │   │   └── notes.routes.js       # API route definitions
│   │   ├── controllers/
│   │   │   └── notes.controller.js   # Request/response handlers
│   │   ├── services/
│   │   │   ├── notes.service.js      # Business logic for notes
│   │   │   └── ai.service.js         # AI summary generation
│   │   ├── models/
│   │   │   └── notes.model.js        # Database queries
│   │   ├── middlewares/
│   │   │   └── error.middleware.js   # Error handling
│   │   └── server.js                 # Application entry point
│   ├── package.json
│   └── .env.example
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── LeadTable.jsx         # Displays leads in table
    │   │   ├── NoteModal.jsx         # Modal for adding notes
    │   │   └── Loader.jsx            # Loading spinner
    │   ├── services/
    │   │   └── api.js                # API service layer
    │   ├── pages/
    │   │   └── Home.jsx              # Main application page
    │   ├── App.jsx                   # Root component
    │   ├── main.jsx                  # React entry point
    │   └── index.css                 # Global styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express**: Web application framework
- **SQLite**: Lightweight database
- **Axios**: HTTP client for external APIs
- **dotenv**: Environment variable management

### Frontend
- **React 18**: UI library with hooks
- **Vite**: Build tool and dev server
- **Axios**: HTTP client for API calls

## Features

1. **Lead Management**
   - Fetch leads from external API (JSONPlaceholder)
   - Display leads in clean table format
   - Extract: name, email, phone

2. **Notes System**
   - Add notes to individual leads
   - Store notes in SQLite database
   - Link notes to leads via email

3. **AI-Powered Summaries**
   - Generate concise summaries (max 20 words)
   - Uses Anthropic's Claude API
   - Backend-only AI calls (secure)

## Database Schema

```sql
CREATE TABLE lead_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_email TEXT NOT NULL,
  note TEXT NOT NULL,
  summary TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Documentation

### Base URL
```
http://localhost:5001/api
```

### Endpoints

#### 1. Create Note
```http
POST /api/notes
Content-Type: application/json

{
  "leadEmail": "user@example.com",
  "note": "Follow up on product demo",
  "generateSummary": true
}

Response: 201 Created
{
  "success": true,
  "message": "Note created successfully",
  "data": {
    "id": 1,
    "leadEmail": "user@example.com",
    "note": "Follow up on product demo",
    "summary": "Schedule product demo follow-up call"
  }
}
```

#### 2. Get Notes by Email
```http
GET /api/notes/:email

Response: 200 OK
{
  "success": true,
  "data": [
    {
      "id": 1,
      "lead_email": "user@example.com",
      "note": "Follow up on product demo",
      "summary": "Schedule product demo follow-up call",
      "created_at": "2024-02-14 10:30:00"
    }
  ]
}
```

#### 3. Generate AI Summary
```http
POST /api/notes/summary
Content-Type: application/json

{
  "note": "Met with client, discussed pricing and implementation timeline"
}

Response: 200 OK
{
  "success": true,
  "data": {
    "summary": "Client meeting covered pricing and timeline details"
  }
}
```

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Anthropic API key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Configure environment variables in `.env`:
```env
PORT=5001
NODE_ENV=development
ANTHROPIC_API_KEY=your_anthropic_api_key_here
DB_PATH=./database.sqlite
```

5. Start the server:
```bash
npm run dev    # Development mode with nodemon
# or
npm start      # Production mode
```

Backend will run on `http://localhost:5001`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

### Quick Smoke Tests

Backend:
```bash
cd backend
npm run test:smoke
```

Frontend:
```bash
cd frontend
npm run test:smoke
```

Both scripts verify basic health and a happy path to reduce regressions.

### Running Both Servers

Open two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

## Environment Variables

### Backend (.env)

| Variable | Description | Required |
|----------|-------------|----------|
| PORT | Server port (default: 5001) | No |
| NODE_ENV | Environment (development/production) | No |
| ANTHROPIC_API_KEY | Anthropic API key for AI summaries | Yes |
| DB_PATH | SQLite database file path | No |

### Getting an Anthropic API Key

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key to your `.env` file

## Design Decisions

### 1. Layered Architecture

**Why**: Separation of concerns makes the codebase maintainable and testable.

- **Routes**: Define API endpoints
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Models**: Manage database operations

This allows each layer to be modified independently without affecting others.

### 2. Backend-Only AI Calls

**Why**: Security and cost control.

**Reasons**:
- **API Key Protection**: Never expose API keys to the frontend
- **Rate Limiting**: Control API usage from a single point
- **Cost Management**: Monitor and limit AI API calls
- **Consistent Prompts**: Ensure all summaries use the same prompt template
- **Error Handling**: Centralized error management for AI failures

### 3. SQLite Database

**Why**: Perfect for this use case.

**Advantages**:
- **Zero Configuration**: No separate database server required
- **Lightweight**: Single file database
- **ACID Compliant**: Reliable transactions
- **Portable**: Easy to backup and move
- **Sufficient**: Handles thousands of records efficiently

**When to upgrade**: Consider PostgreSQL/MySQL when:
- Concurrent write operations increase significantly
- Need for advanced features (full-text search, JSON queries)
- Multi-server deployment requirements

### 4. Service Layer Pattern

**Why**: Reusable business logic.

Services encapsulate:
- Input validation
- Business rules
- External API calls
- Data transformation

This makes the code testable and allows easy integration of new features.

### 5. Centralized Error Handling

**Why**: Consistent error responses and debugging.

The error middleware:
- Catches all errors in one place
- Formats errors consistently
- Logs errors for debugging
- Prevents sensitive data leakage

### 6. Async/Await Pattern

**Why**: Clean asynchronous code.

Benefits:
- Readable code flow
- Easy error handling with try/catch
- No callback hell
- Modern JavaScript standard

### 7. React Functional Components

**Why**: Modern React best practices.

Advantages:
- Hooks provide cleaner state management
- Less boilerplate than class components
- Better performance
- Easier to test

### 8. Reusable Components

**Components**:
- `LeadTable` + CSS Modules + copy-to-clipboard for email/phone
- `NoteModal` with toasts, SWR refresh, 500-char limit, AI summary
- `Loader` using CSS Modules
- `Button`, `Modal`, `ToastProvider` reusable UI

**Benefits**: Code reuse, consistency, easier maintenance

## Production Considerations

### Current State
This is a production-like architecture suitable for:
- Internal tools
- MVPs
- Small to medium applications
- Learning/demonstration purposes

### Enhancements for Large-Scale Production

1. **Database**
   - Migrate to PostgreSQL or MySQL
   - Add database migrations (Knex.js or Sequelize)
   - Implement connection pooling

2. **Authentication & Authorization**
   - Add user authentication (JWT)
   - Role-based access control
   - Rate limiting per user

3. **Caching**
   - Redis for session management
   - Cache AI summaries
   - Cache external API responses

4. **Testing**
   - Unit tests (Jest)
   - Integration tests
   - E2E tests (Playwright or Cypress)

5. **Monitoring & Logging**
   - Winston or Pino for structured logging
   - Error tracking (Sentry)
   - Performance monitoring (New Relic, DataDog)

6. **Deployment**
   - Docker containerization
   - CI/CD pipeline
   - Load balancing
   - Auto-scaling

7. **Security**
   - Input sanitization
   - SQL injection prevention (parameterized queries)
   - CORS configuration (strict allowlist)
   - Helmet.js for security headers
   - Rate limiting (express-rate-limit on AI route)

## Deployment Guide (Internship-Friendly)

Your assignment requires “runs in Replit or local.” You can submit with local instructions only, but deploying adds polish. Two simple options:

1. Replit (both FE + BE)
   - Import this repo into Replit as a Node.js project.
   - Create two repls or use the “Monorepo” approach:
     - Backend repl: set environment variables in Secrets (ANTHROPIC_API_KEY, PORT=5001), run `npm run dev`.
     - Frontend repl: set Vite proxy to `/api` → Replit backend URL if needed; run `npm run dev`.
   - Expose frontend URL as your demo link. Ensure backend URL is reachable from the frontend repl.

2. Render/Railway (backend) + Vercel/Netlify (frontend)
   - Backend:
     - Create a new Web Service from `backend/`.
     - Environment: set `PORT` to 5001 and add `ANTHROPIC_API_KEY`.
     - Build Command: `npm install`
     - Start Command: `npm start`
   - Frontend:
     - Create a site from `frontend/`.
     - Configure an environment variable (or vite config) so frontend uses the deployed backend base URL for `/api` proxy or set `VITE_API_BASE`.
   - Confirm:
     - Visit FE URL, open “Add Notes”, generate summary, and save.

Notes:
- Never expose `ANTHROPIC_API_KEY` in client-side code.
- For demos without a key, the app still works with fallback 20-word summaries server-side.

## What to Submit for the Internship

- Live demo link (if deployed) or clear local run instructions.
- Short video or screenshots showing:
  - Lead table
  - Adding notes
  - Generating AI summary (20 words)
- Mention architectural highlights:
  - Layered backend (routes/controllers/services/models)
  - Security (helmet, strict CORS, rate limiting)
  - UI components + CSS Modules + toasts
  - SWR for note refresh; basic smoke tests

8. **Frontend Enhancements**
   - State management (Redux or Zustand)
   - Routing (React Router)
   - Form validation (Formik/Yup)
   - UI component library (Material-UI, Ant Design)

## Common Issues & Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Verify `.env` file exists and is configured
- Ensure all dependencies are installed

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check Vite proxy configuration in `vite.config.js`
- Look for CORS errors in browser console

### AI summaries not working
- Verify `ANTHROPIC_API_KEY` is set in `.env`
- Check API key validity
- Review backend logs for error messages

### Database errors
- Delete `database.sqlite` file and restart backend
- Check file permissions
- Verify SQL syntax in queries

## License

MIT

## Contributing

This is a demonstration project. Feel free to fork and modify for your needs.

---

**Built with ❤️ demonstrating clean architecture and modern full-stack development practices.**
