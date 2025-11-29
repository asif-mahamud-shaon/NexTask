# Middleware

## 🔐 Authentication Middleware (`auth.ts`)

**কাজ**: Request এর আগে JWT token verify করে

### Functions:
- `authenticateToken`: JWT token verify করে, user info request এ add করে
- `requireAdmin`: Admin role check করে

### Usage:
```typescript
router.get('/protected', authenticateToken, handler);
router.delete('/admin-only', authenticateToken, requireAdmin, handler);
```

## ⚠️ Error Handler Middleware (`errorHandler.ts`)

**কাজ**: Application এর সব errors catch করে proper response send করে

### Handles:
- Validation errors (400)
- Unauthorized errors (401)
- Server errors (500)
- Development mode এ detailed error messages

### Usage:
Automatically applied to all routes in `index.ts`


