# Deployment Guide

## Vercel Deployment

This framework is optimized for Vercel deployment with zero-configuration.

### Prerequisites

1. A Vercel account ([vercel.com](https://vercel.com))
2. A PostgreSQL database (recommended: [Neon](https://neon.tech), [Supabase](https://supabase.com), or [Railway](https://railway.app))
3. A Clerk account ([clerk.com](https://clerk.com))

### Step 1: Database Setup

#### Using Neon (Recommended for Vercel)

1. Create a new project at [console.neon.tech](https://console.neon.tech)
2. Copy the connection string from the dashboard
3. The connection string format:
   ```
   postgresql://[user]:[password]@[host]/[database]?sslmode=require
   ```

#### Using Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to Settings → Database → Connection string
3. Copy the URI (use the "Transaction pooler" for serverless)

### Step 2: Clerk Setup

1. Create a new application at [dashboard.clerk.com](https://dashboard.clerk.com)
2. Choose your authentication methods (Email, Google, GitHub, etc.)
3. Navigate to API Keys section
4. Copy the **Publishable key** and **Secret key**

### Step 3: Environment Variables

In Vercel, add these environment variables:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Your PostgreSQL connection string |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | pk_live_... or pk_test_... |
| `CLERK_SECRET_KEY` | sk_live_... or sk_test_... |
| `NEXT_PUBLIC_CLERK_SIGN_IN_URL` | /sign-in |
| `NEXT_PUBLIC_CLERK_SIGN_UP_URL` | /sign-up |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` | /dashboard |
| `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` | /dashboard |

### Step 4: Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variables
5. Click "Deploy"

#### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# For production deployment
vercel --prod
```

### Step 5: Database Migration

After deployment, run migrations:

```bash
# Using Vercel CLI
vercel env pull .env.local
npx prisma migrate deploy

# Or use Vercel's build command
# In vercel.json, the build command includes migration
```

## Production Checklist

### Security
- [ ] Use production Clerk keys (pk_live_*, sk_live_*)
- [ ] Enable HTTPS only in Clerk dashboard
- [ ] Set up proper CORS if using external APIs
- [ ] Review Clerk session settings

### Database
- [ ] Use connection pooling for serverless
- [ ] Set up database backups
- [ ] Configure proper indexes in Prisma schema
- [ ] Test database failover if applicable

### Performance
- [ ] Enable Vercel Analytics
- [ ] Configure caching headers
- [ ] Optimize images with next/image
- [ ] Enable ISR/SSG where appropriate

### Monitoring
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Configure Vercel logging
- [ ] Set up uptime monitoring
- [ ] Monitor Clerk usage and limits

## Vercel Configuration

The `vercel.json` file provides Vercel-specific settings:

```json
{
  "buildCommand": "prisma generate && next build",
  "framework": "nextjs",
  "regions": ["iad1"]
}
```

### Regional Deployment

For optimal latency, deploy close to your database:

- **Neon** (US East): `iad1` (Washington, D.C.)
- **Supabase** (Various): Match the region
- **Railway** (US West): `sfo1` (San Francisco)

## Rollback Procedure

1. Go to Vercel Dashboard → Deployments
2. Find the previous working deployment
3. Click "..." → "Promote to Production"

## Custom Domain Setup

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain
3. Configure DNS as instructed
4. Update Clerk allowed origins for the new domain

## Environment-Specific Configuration

### Development
- Use Clerk test keys (pk_test_*, sk_test_*)
- Use local or development database
- Enable debug logging

### Staging
- Use Clerk test keys
- Use staging database (separate from production)
- Mirror production configuration

### Production
- Use Clerk live keys
- Use production database with backups
- Enable error tracking
- Disable debug logging