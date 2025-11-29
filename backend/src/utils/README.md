# Utility Functions

## 🔑 JWT Utilities (`jwt.ts`)

**কাজ**: JWT token generate এবং verify করে

### Functions:
- `generateAccessToken`: Short-lived access token (15 min)
- `generateRefreshToken`: Long-lived refresh token (7 days)
- `verifyAccessToken`: Access token verify
- `verifyRefreshToken`: Refresh token verify

## ✅ Validation Schemas (`validation.ts`)

**কাজ**: Request data validation এর জন্য Zod schemas

### Schemas:
- `registerSchema`: User registration validation
- `loginSchema`: Login validation
- `projectSchema`: Project create/update validation
- `boardSchema`: Board validation
- `taskSchema`: Task validation
- `reorderTaskSchema`: Drag & drop validation

### Usage:
```typescript
const validated = registerSchema.parse(req.body);
```


