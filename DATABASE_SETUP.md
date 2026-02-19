# Database Setup Guide - MSME Connect App

This guide explains how to set up the PostgreSQL database for production.

## Prerequisites

- Node.js 18+ installed
- npm or pnpm package manager
- PostgreSQL database (local or cloud-based)

## Installation Steps

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and update with your database credentials:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your actual values:

```env
# PostgreSQL Connection String
# Example formats:
# Local: postgresql://username:password@localhost:5432/msme_connect_db
# Neon: postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/dbname?sslmode=require
# Railway: postgresql://user:password@host:port/dbname
DATABASE_URL="your_connection_string_here"

# NextAuth Secret (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET="your-secret-key-min-32-chars"

# Other configurations...
```

### 3. Set Up the Database

Run Prisma migrations to create tables:

```bash
npm run db:push
```

Or use migrations:

```bash
npm run db:migrate
```

### 4. Seed Sample Data

Populate the database with demo data:

```bash
npm run db:seed
```

**Demo Credentials:**
- Admin: `admin@msmeconnect.com` / `admin123`
- Provider: `provider@msmeconnect.com` / `provider123`
- Customer: `customer@msmeconnect.com` / `customer123`

### 5. Verify Database Setup

Open Prisma Studio to view your database:

```bash
npm run db:studio
```

## Database Schema Overview

### Core Models

1. **User** - Customers, Providers, Admins
   - Authentication & KYC
   - Profiles & Skills
   - Wallet Management

2. **ServiceCategory** - Plumbing, Electrical, etc.
   - Contains multiple ServiceItems

3. **ServiceItem** - Pipe Repair, Wiring, etc.
   - Pricing & Duration

4. **Booking** - Service requests from customers
   - Status tracking
   - Provider assignment
   - OTP verification

5. **Payment** - Transaction records
   - Razorpay integration
   - Payment status

6. **WalletTransaction** - Wallet ledger
   - Credits/Debits
   - Earnings

## Production Database Setup

### Using Railway (Recommended)

1. Go to [Railway.app](https://railway.app)
2. Create new project → Add PostgreSQL
3. Copy connection string to `DATABASE_URL`
4. Deploy the app

### Using Neon

1. Go to [Neon.tech](https://neon.tech)
2. Create new project
3. Copy connection string to `DATABASE_URL`
4. Ensure SSL mode is enabled

### Using Supabase

1. Go to [Supabase.com](https://supabase.com)
2. Create new project
3. Get PostgreSQL connection in Settings
4. Copy to `DATABASE_URL`

### Using AWS RDS

1. Create RDS PostgreSQL instance
2. Get endpoint from AWS console
3. Format: `postgresql://user:password@endpoint:5432/dbname`

## Deployment Checklist

- [ ] Set `DATABASE_URL` in production environment
- [ ] Set secure `NEXTAUTH_SECRET` (32+ characters)
- [ ] Run `npm run db:push` in production
- [ ] Test API endpoints
- [ ] Set up backups
- [ ] Monitor database performance
- [ ] Enable SSL/TLS for connections

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/[id]` - Get user profile
- `PUT /api/users/[id]` - Update KYC
- `GET /api/users/available-providers` - Find providers

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/[id]` - Get booking details
- `PATCH /api/bookings/[id]` - Update booking
- `GET /api/bookings/customer/[customerId]` - Get customer bookings

## Useful Commands

```bash
# View database GUI
npm run db:studio

# Create migration
npm run db:migrate

# Push schema to database
npm run db:push

# Reset database (development only!)
npm run db:reset

# Generate Prisma client types
npx prisma generate

# Format schema
npx prisma format
```

## Troubleshooting

### Connection Refused
- Verify DATABASE_URL is correct
- Check if database server is running
- For cloud databases, verify IP whitelist

### Migration Errors
- Ensure no data conflicts
- Backup database before reset
- Check migration files in `prisma/migrations`

### Type Errors
- Run `npx prisma generate`
- Clear node_modules and reinstall

## Security Considerations

1. **Secrets Management**
   - Never commit `.env.local` to git
   - Use secrets vault for production
   - Rotate API keys regularly

2. **Database Access**
   - Use restricted database user roles
   - Enable SSL/TLS connections
   - Set up connection limits

3. **API Security**
   - Implement rate limiting
   - Add input validation
   - Use HTTPS only

4. **Password Security**
   - Passwords hashed with bcryptjs
   - Minimum 8 characters required
   - Consider 2FA for sensitive operations

## Support & Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Railway Deployment](https://docs.railway.app/)
- [Neon Documentation](https://neon.tech/docs)
