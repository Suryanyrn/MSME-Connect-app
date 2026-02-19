# Production Deployment Guide - MSME Connect

## Architecture Overview

```
┌─────────────────┐
│  Next.js App    │
│  (Vercel)       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   API Routes    │
│   (Route.ts)    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│    Prisma ORM   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  PostgreSQL DB  │
│  (Railway/Neon) │
└─────────────────┘
```

## Deployment to Vercel (Recommended)

### 1. Prepare Repository

```bash
# Ensure .gitignore includes these
.env.local
.env
node_modules
.next
prisma/migrations (optional)
```

### 2. Push to GitHub

```bash
git add .
git commit -m "Add database setup"
git push origin main
```

### 3. Connect to Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Import project from GitHub
3. Select repository

### 4. Configure Environment Variables

In Vercel dashboard:

1. Go to Settings → Environment Variables
2. Add:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID` - Your Razorpay key
   - `RAZORPAY_SECRET_KEY` - Your Razorpay secret
   - `EMAIL_USER` - Your email address
   - `EMAIL_PASSWORD` - Your email app password
   - `NODE_ENV` - "production"

### 5. Set Build & Runtime

Settings → Build & Development Settings:
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`

### 6. Deploy

Click "Deploy" button. Wait for deployment to complete.

### 7. Run Migrations

After successful deployment, run migrations:

```bash
# Via Vercel CLI
vercel env pull  # Pull environment variables
npm run db:push   # Push schema to production DB
npm run db:seed   # Optional: seed data
```

Or use Vercel deployment hooks to auto-run migrations.

## Alternative: Docker Deployment

### 1. Create Dockerfile

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install

COPY . .
COPY prisma ./prisma
RUN npx prisma generate
RUN npm run build

FROM node:18-alpine
WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --prod

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY prisma ./prisma
COPY start.sh ./

RUN chmod +x start.sh

EXPOSE 3000
CMD ["./start.sh"]
```

### 2. Create start.sh

```bash
#!/bin/bash
npx prisma db push
npm start
```

### 3. Build & Deploy

```bash
docker build -t msme-connect .
docker run -p 3000:3000 -e DATABASE_URL="your_db_url" msme-connect
```

## Database Backup Strategy

### Automated Backups

For Railway, Neon, and Supabase:
- Automated daily backups (configurable)
- Point-in-time recovery
- Multi-region backup options

### Manual Backup

```bash
# Dump database
pg_dump $DATABASE_URL > backup.sql

# Restore from backup
psql $DATABASE_URL < backup.sql
```

## Monitoring & Logging

### Application Monitoring
- Use [Sentry.io](https://sentry.io) for error tracking
- Use [LogRocket](https://logrocket.com) for session replay
- Set up alerts for errors

### Database Monitoring
- Monitor connection pool usage
- Track slow queries
- Monitor disk space
- Set up automated alerts

### Uptime Monitoring
- Use [Uptime Robot](https://uptimerobot.com)
- Monitor API health endpoints
- Set up SMS/email alerts

## Performance Optimization

### Database Optimization
```javascript
// Use database indexes (already in schema)
// Paginate large queries
export async function getBookingsWithPagination(userId, skip = 0, take = 10) {
  return prisma.booking.findMany({
    where: { customer_id: userId },
    skip,
    take,
    orderBy: { createdAt: 'desc' }
  })
}

// Use select to fetch only needed fields
export async function getProviderBasicInfo(userId) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, skillSet: true }
  })
}
```

### API Response Caching
```javascript
// Add cache headers to API responses
export async function GET(request) {
  const response = NextResponse.json(data)
  response.headers.set('Cache-Control', 'public, s-maxage=60')
  return response
}
```

## Scaling Considerations

### Horizontal Scaling
- Database connection pooling (PgBouncer)
- API rate limiting
- Load balancing with Vercel

### Vertical Scaling
- Larger database instance
- Optimize queries
- Archive old data

## Security Hardening

### Environment Variables
```bash
# Use secrets management:
# - Vercel Secrets
# - GitHub Secrets
# - AWS Secrets Manager
# - HashiCorp Vault
```

### Database Security
- Enable SSL/TLS connections
- Restrict IP access to database
- Use strong passwords
- Row-level security (if using Supabase)
- Regular security updates

### API Security
```javascript
// Example: Add rate limiting
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
})

app.use('/api/', limiter)
```

## Rollback Procedure

### Code Rollback
1. Revert commit on GitHub
2. Trigger redeploy on Vercel
3. Verify deployment

### Database Rollback
```bash
# Rollback specific migration
npx prisma migrate resolve --rolled-back "migration_name"

# Or restore from backup
psql $DATABASE_URL < backup.sql
```

## Post-Deployment Checklist

- [ ] Test all API endpoints in production
- [ ] Verify database connectivity
- [ ] Check error logs
- [ ] Test user registration/login
- [ ] Verify payment integration
- [ ] Test booking flow
- [ ] Monitor performance metrics
- [ ] Set up monitoring & alerts
- [ ] Document deployment process
- [ ] Brief team on changes

## Emergency Contacts

- **Hosting Support**: [Vercel Support](https://vercel.com/support)
- **Database Support**: Railway/Neon/Supabase support team
- **Payment Issues**: Razorpay support
