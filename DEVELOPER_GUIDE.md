# Developer Guide - Lead Sync + Notes System

## Quick Overview

This guide helps you understand the codebase and start developing features quickly.

## File Responsibilities

### Backend Files

#### `src/server.js` - Application Entry Point
- Initializes Express app
- Configures middleware (CORS, JSON parsing)
- Sets up routes
- Starts the server
- **When to modify**: Adding global middleware, new route groups

#### `src/config/db.js` - Database Configuration
- Creates SQLite connection
- Initializes tables
- Provides promisified query methods
- **When to modify**: Adding new tables, changing DB location

#### `src/routes/notes.routes.js` - Route Definitions
- Maps HTTP endpoints to controller methods
- Defines URL patterns
- **When to modify**: Adding new endpoints

#### `src/controllers/notes.controller.js` - Request Handlers
- Extracts data from requests
- Calls service methods
- Formats responses
- **When to modify**: Changing request/response format

#### `src/services/notes.service.js` - Business Logic
- Validates input
- Implements business rules
- Coordinates between AI service and database
- **When to modify**: Adding features, changing validation rules

#### `src/services/ai.service.js` - AI Integration
- Calls Anthropic API
- Formats prompts
- Handles AI errors
- **When to modify**: Changing AI provider, modifying prompts

#### `src/models/notes.model.js` - Database Operations
- SQL queries for CRUD operations
- **When to modify**: Adding database queries, optimizing queries

#### `src/middlewares/error.middleware.js` - Error Handling
- Catches all errors
- Formats error responses
- Logs errors
- **When to modify**: Adding error types, changing error format

### Frontend Files

#### `src/main.jsx` - React Entry Point
- Renders root component
- Mounts React to DOM
- **When to modify**: Adding global providers (context, router)

#### `src/App.jsx` - Root Component
- Main application component
- **When to modify**: Adding routing, global layout

#### `src/pages/Home.jsx` - Home Page
- Fetches and displays leads
- Manages page-level state
- **When to modify**: Adding new pages, changing layout

#### `src/components/LeadTable.jsx` - Lead Display
- Renders lead table
- Handles "Add Notes" clicks
- **When to modify**: Changing table layout, adding columns

#### `src/components/NoteModal.jsx` - Note Creation Modal
- Form for adding notes
- AI summary generation
- **When to modify**: Adding form fields, changing modal behavior

#### `src/components/Loader.jsx` - Loading Indicator
- Reusable loading spinner
- **When to modify**: Changing loading animation

#### `src/services/api.js` - API Client
- All backend API calls
- Centralized axios configuration
- **When to modify**: Adding endpoints, changing base URL

## Data Flow Examples

### Example 1: Adding a Note

1. User clicks "Add Notes" in `LeadTable.jsx`
   ```jsx
   handleAddNotes(lead) → setSelectedLead(lead)
   ```

2. `NoteModal.jsx` opens with lead data
   ```jsx
   User types note → setNote(text)
   ```

3. User clicks "Generate AI Summary"
   ```jsx
   handleGenerateSummary() → api.generateSummary(note)
   ```

4. Request flows through frontend:
   ```
   NoteModal → api.js → POST /api/notes/summary
   ```

5. Backend handles request:
   ```
   notes.routes.js → notes.controller.js → notes.service.js → ai.service.js
   ```

6. AI service calls Anthropic API:
   ```javascript
   AIService.generateSummary(note) → Claude API → returns summary
   ```

7. Summary flows back:
   ```
   Backend → Frontend → setSummary(response.data.summary)
   ```

8. User clicks "Save Note":
   ```
   NoteModal → api.createNote() → Backend → notes.model.create() → SQLite
   ```

### Example 2: Loading Leads

1. `Home.jsx` mounts:
   ```jsx
   useEffect(() => { loadLeads() }, [])
   ```

2. Calls external API:
   ```
   api.fetchLeads() → JSONPlaceholder API → returns users
   ```

3. Transforms data:
   ```javascript
   users.map(u => ({ name, email, phone }))
   ```

4. Updates state:
   ```jsx
   setLeads(data) → LeadTable re-renders
   ```

## Common Development Tasks

### Adding a New API Endpoint

1. **Define route** in `backend/src/routes/notes.routes.js`:
```javascript
router.get('/stats', NotesController.getStats);
```

2. **Create controller method** in `backend/src/controllers/notes.controller.js`:
```javascript
static async getStats(req, res, next) {
  try {
    const stats = await NotesService.getStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
}
```

3. **Add service method** in `backend/src/services/notes.service.js`:
```javascript
static async getStats() {
  const total = await NotesModel.count();
  return { totalNotes: total };
}
```

4. **Add model method** in `backend/src/models/notes.model.js`:
```javascript
static async count() {
  const result = await getQuery('SELECT COUNT(*) as count FROM lead_notes');
  return result.count;
}
```

5. **Call from frontend** in `frontend/src/services/api.js`:
```javascript
export const getNotesStats = async () => {
  const response = await api.get('/notes/stats');
  return response.data;
};
```

### Adding a New React Component

1. Create file in `frontend/src/components/`:
```jsx
// StatsCard.jsx
import React from 'react';

const StatsCard = ({ title, value }) => {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
};

export default StatsCard;
```

2. Import and use in page:
```jsx
import StatsCard from '../components/StatsCard';

function Home() {
  return (
    <div>
      <StatsCard title="Total Notes" value={count} />
    </div>
  );
}
```

### Adding Database Column

1. **Update table creation** in `backend/src/config/db.js`:
```javascript
CREATE TABLE IF NOT EXISTS lead_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_email TEXT NOT NULL,
  note TEXT NOT NULL,
  summary TEXT,
  priority TEXT DEFAULT 'medium',  // NEW COLUMN
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

2. **Update model methods** in `backend/src/models/notes.model.js`:
```javascript
static async create(leadEmail, note, summary = null, priority = 'medium') {
  const sql = `INSERT INTO lead_notes (lead_email, note, summary, priority) 
               VALUES (?, ?, ?, ?)`;
  const result = await runQuery(sql, [leadEmail, note, summary, priority]);
  return result.id;
}
```

3. **Update service** to accept new parameter

4. **Update frontend** to send new field

## Testing Strategy

### Manual Testing

1. **Backend API Testing**:
```bash
# Health check
curl http://localhost:5000/health

# Create note
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"leadEmail":"test@example.com","note":"Test note"}'

# Get notes
curl http://localhost:5000/api/notes/test@example.com
```

2. **Frontend Testing**:
- Open browser console (F12)
- Check for errors
- Test user flows manually
- Verify API calls in Network tab

### Adding Unit Tests (Future)

Backend test example structure:
```javascript
// backend/tests/services/notes.service.test.js
describe('NotesService', () => {
  describe('createNote', () => {
    it('should create a note with valid data', async () => {
      const result = await NotesService.createNote(
        'test@example.com',
        'Test note'
      );
      expect(result).toHaveProperty('id');
    });

    it('should throw error with invalid email', async () => {
      await expect(
        NotesService.createNote('invalid', 'Test note')
      ).rejects.toThrow('Invalid email format');
    });
  });
});
```

## Debugging Tips

### Backend Debugging

1. **Add console logs**:
```javascript
console.log('Request body:', req.body);
console.log('Service result:', result);
```

2. **Check database**:
```bash
sqlite3 database.sqlite
sqlite> SELECT * FROM lead_notes;
```

3. **Monitor requests**:
Server logs show all HTTP requests in development mode

### Frontend Debugging

1. **React DevTools**:
- Install React DevTools browser extension
- Inspect component state and props

2. **Console logging**:
```javascript
console.log('Current state:', { leads, loading, error });
```

3. **Network tab**:
- Check API request/response
- Verify request payload
- Check response status codes

## Performance Optimization

### Backend

1. **Database indexes**:
```sql
CREATE INDEX idx_lead_email ON lead_notes(lead_email);
```

2. **Caching** (future):
```javascript
const cache = new Map();
if (cache.has(email)) return cache.get(email);
```

### Frontend

1. **Lazy loading**:
```javascript
const NoteModal = lazy(() => import('./NoteModal'));
```

2. **Memoization**:
```javascript
const memoizedValue = useMemo(() => 
  expensiveCalculation(data), 
  [data]
);
```

## Security Checklist

- ✅ API keys in environment variables (never in code)
- ✅ Input validation in service layer
- ✅ Parameterized SQL queries (prevents injection)
- ✅ CORS configured
- ✅ Error messages don't leak sensitive data
- ⚠️ TODO: Add rate limiting
- ⚠️ TODO: Add authentication
- ⚠️ TODO: Add request validation middleware

## Deployment Checklist

1. Set `NODE_ENV=production`
2. Use production database (not SQLite in production)
3. Enable HTTPS
4. Set up monitoring/logging
5. Configure proper CORS origins
6. Set up backup strategy
7. Add health check endpoints
8. Configure process manager (PM2)

## Resources

- [Express Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [SQLite Documentation](https://sqlite.org/docs.html)
- [Anthropic API Documentation](https://docs.anthropic.com/)
- [Vite Documentation](https://vitejs.dev/)

## Getting Help

1. Check logs for errors
2. Review README.md for architecture
3. Check ADR.md for design decisions
4. Search codebase for examples
5. Test endpoints with curl/Postman
