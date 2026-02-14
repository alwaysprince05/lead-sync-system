# Architecture Decision Records (ADR)

## ADR-001: Layered Architecture Pattern

**Status**: Accepted

**Context**: Need a scalable, maintainable architecture for a full-stack application.

**Decision**: Implement a layered architecture with Routes → Controllers → Services → Models.

**Consequences**:
- ✅ Clear separation of concerns
- ✅ Each layer can be tested independently
- ✅ Easy to modify one layer without affecting others
- ✅ Team members can work on different layers simultaneously
- ⚠️ Slightly more files/boilerplate than a monolithic approach

---

## ADR-002: Backend-Only AI Calls

**Status**: Accepted

**Context**: Need to generate AI summaries while protecting API keys and controlling costs.

**Decision**: All AI API calls must go through the backend, never from the frontend.

**Consequences**:
- ✅ API keys remain secure (not exposed to client)
- ✅ Centralized rate limiting and cost control
- ✅ Consistent prompt engineering
- ✅ Easier to monitor and log AI usage
- ⚠️ Additional network hop (frontend → backend → AI API)

---

## ADR-003: SQLite as Primary Database

**Status**: Accepted

**Context**: Need a database for a small-to-medium scale application with simple requirements.

**Decision**: Use SQLite as the primary database.

**Consequences**:
- ✅ Zero configuration (no separate DB server)
- ✅ Perfect for development and small deployments
- ✅ ACID compliant and reliable
- ✅ Easy backup (single file)
- ⚠️ Limited concurrent write performance
- ⚠️ Will need migration to PostgreSQL/MySQL at scale

**Migration Path**: When concurrent users exceed 100 or write operations become bottleneck.

---

## ADR-004: Service Layer Pattern

**Status**: Accepted

**Context**: Need to separate business logic from HTTP request handling and database operations.

**Decision**: Implement a dedicated service layer containing all business logic.

**Consequences**:
- ✅ Business logic is reusable (can be called from different controllers)
- ✅ Easier to test (no HTTP dependencies)
- ✅ Clear place for validation and transformation logic
- ✅ Can easily add caching or other cross-cutting concerns

---

## ADR-005: Async/Await Over Callbacks

**Status**: Accepted

**Context**: Need to handle asynchronous operations (database, API calls) cleanly.

**Decision**: Use async/await pattern throughout the application.

**Consequences**:
- ✅ More readable code (linear flow)
- ✅ Better error handling with try/catch
- ✅ No callback hell
- ✅ Standard modern JavaScript practice
- ✅ Works seamlessly with Express middleware

---

## ADR-006: Centralized Error Handling

**Status**: Accepted

**Context**: Need consistent error responses and debugging across all endpoints.

**Decision**: Implement a centralized error handling middleware.

**Consequences**:
- ✅ All errors formatted consistently
- ✅ Single place to modify error responses
- ✅ Easy to add logging/monitoring
- ✅ Prevents accidental sensitive data leakage
- ✅ Cleaner controller code (less try/catch needed in routes)

---

## ADR-007: React Functional Components with Hooks

**Status**: Accepted

**Context**: Need to build a modern, maintainable React frontend.

**Decision**: Use only functional components with hooks (no class components).

**Consequences**:
- ✅ Less boilerplate code
- ✅ Hooks provide cleaner state management
- ✅ Better performance (no component instances)
- ✅ Easier to test
- ✅ Follows current React best practices

---

## ADR-008: Vite as Build Tool

**Status**: Accepted

**Context**: Need a fast, modern development experience for React.

**Decision**: Use Vite instead of Create React App.

**Consequences**:
- ✅ Extremely fast dev server startup
- ✅ Instant hot module replacement (HMR)
- ✅ Optimized production builds
- ✅ Modern ES modules support
- ✅ Active development and community

---

## ADR-009: Component-Based Architecture

**Status**: Accepted

**Context**: Need reusable, maintainable UI components.

**Decision**: Build small, focused, reusable components.

**Consequences**:
- ✅ LeadTable can display any lead data
- ✅ NoteModal can be adapted for other entities
- ✅ Loader is universally reusable
- ✅ Easier to test individual components
- ✅ Better code organization

---

## ADR-010: API Service Layer in Frontend

**Status**: Accepted

**Context**: Need to centralize API calls and avoid code duplication in components.

**Decision**: Create a dedicated api.js service layer for all backend communication.

**Consequences**:
- ✅ All API endpoints defined in one place
- ✅ Easy to modify base URL or add authentication
- ✅ Components don't need to know API details
- ✅ Can easily add request/response interceptors
- ✅ Simplified testing (mock the service layer)

---

## Future Considerations

### When to Revisit These Decisions

1. **SQLite → PostgreSQL**: When concurrent writes > 100/second
2. **Service Layer**: Add caching when data access patterns stabilize
3. **Error Handling**: Add structured logging (Winston) when in production
4. **Frontend**: Add state management (Redux/Zustand) if state complexity grows
5. **Authentication**: Add JWT auth when user management is required

### Monitoring Triggers

- Database response time > 100ms consistently
- Error rate > 1%
- AI API costs exceed budget
- Frontend bundle size > 500KB
