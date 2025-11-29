# Configuration Files

## `database.ts`

**কাজ**: Prisma Client এর single instance create করে, graceful shutdown handle করে

### Features:
- Single Prisma instance (prevents multiple connections)
- Logging in development mode
- Graceful disconnection on app shutdown

### Usage:
```typescript
import prisma from '../config/database';
// Use prisma for all database operations
```


