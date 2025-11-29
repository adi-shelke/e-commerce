# 🚀 Deployment Guide

Complete guide to deploying your ShopEase e-commerce platform from development to production.

## 📋 Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database schema migrated
- [ ] Seed data loaded (optional for production)
- [ ] Payment gateway tested
- [ ] Email service tested
- [ ] Build passes without errors
- [ ] All TypeScript errors resolved

---

## 🆓 Phase 1: Free Tier Deployment

### Step 1: Database Setup (Supabase or Neon)

#### Option A: Supabase (Recommended)

1. **Create Account:**

   - Visit https://supabase.com
   - Sign up for free account
   - Create new project

2. **Get Database URL:**

   ```bash
   # Go to Project Settings > Database
   # Copy Connection String (URI format)
   # Should look like:
   postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres
   ```

3. **Run Migrations:**

   ```bash
   # Set DATABASE_URL in .env
   DATABASE_URL="your-supabase-url"

   # Generate Prisma client
   npx prisma generate

   # Run migrations
   npx prisma migrate deploy

   # Seed database (optional)
   npm run seed
   ```

#### Option B: Neon

1. **Create Account:**

   - Visit https://neon.tech
   - Sign up for free account
   - Create new project

2. **Get Connection String:**

   ```bash
   # Copy connection string from dashboard
   # Add to .env
   DATABASE_URL="postgresql://user:pass@ep-xxx.region.aws.neon.tech/neondb"
   ```

3. **Run Migrations:**
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   npm run seed
   ```

### Step 2: Payment Gateway (Razorpay)

1. **Create Account:**

   - Visit https://razorpay.com
   - Sign up → Choose "Individual / No GST"
   - Complete basic KYC

2. **Test Mode Setup:**

   ```bash
   # Get Test API Keys from Dashboard
   # Settings > API Keys > Generate Test Key

   NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxxx"
   RAZORPAY_KEY_SECRET="xxxxx"
   ```

3. **Test Payments:**
   - Use test card: 4111 1111 1111 1111
   - CVV: Any 3 digits
   - Expiry: Any future date

### Step 3: Email Service (Resend)

1. **Create Account:**

   - Visit https://resend.com
   - Sign up for free account (100 emails/day)

2. **Setup Domain:**

   ```bash
   # Option 1: Use resend.dev (for testing)
   EMAIL_FROM="onboarding@resend.dev"

   # Option 2: Verify your domain (for production)
   # Dashboard > Domains > Add Domain
   # Add DNS records
   # Verify domain
   EMAIL_FROM="noreply@yourdomain.com"
   ```

3. **Get API Key:**
   ```bash
   # Dashboard > API Keys > Create API Key
   RESEND_API_KEY="re_xxxxx"
   ```

### Step 4: Deploy to Vercel

1. **Prepare for Deployment:**

   ```bash
   # Test build locally
   npm run build

   # Should complete without errors
   ```

2. **Deploy:**

   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Login to Vercel
   vercel login

   # Deploy
   vercel

   # Follow prompts:
   # - Link to existing project or create new
   # - Select framework: Next.js
   # - Build command: npm run build
   # - Output directory: .next
   ```

3. **Add Environment Variables:**

   ```bash
   # Option 1: Via Dashboard
   # vercel.com > Your Project > Settings > Environment Variables
   # Add all variables from .env file

   # Option 2: Via CLI
   vercel env add DATABASE_URL
   vercel env add NEXTAUTH_SECRET
   vercel env add NEXT_PUBLIC_RAZORPAY_KEY_ID
   # ... add all variables
   ```

4. **Deploy to Production:**

   ```bash
   vercel --prod
   ```

5. **Configure Domain:**
   ```bash
   # Vercel Dashboard > Domains
   # Add custom domain (optional)
   # Or use vercel.app subdomain
   ```

### Step 5: Post-Deployment Configuration

1. **Update Environment Variables:**

   ```bash
   # In Vercel Dashboard, update:
   NEXTAUTH_URL="https://your-domain.vercel.app"
   NEXT_PUBLIC_SITE_URL="https://your-domain.vercel.app"
   ```

2. **Configure Razorpay Webhook:**

   ```bash
   # Razorpay Dashboard > Settings > Webhooks
   # Add webhook URL:
   https://your-domain.vercel.app/api/webhooks/razorpay

   # Select events:
   - payment.captured
   - payment.failed
   - order.paid

   # Generate webhook secret
   # Add to environment variables:
   RAZORPAY_WEBHOOK_SECRET="your-webhook-secret"
   ```

3. **Update OAuth Redirects:**

   ```bash
   # Google Cloud Console
   # Credentials > OAuth 2.0 Client IDs
   # Add authorized redirect URI:
   https://your-domain.vercel.app/api/auth/callback/google
   ```

4. **Test Production:**
   - [ ] Homepage loads correctly
   - [ ] Products display properly
   - [ ] User can register/login
   - [ ] Add to cart works
   - [ ] Checkout process completes
   - [ ] Payment processes successfully
   - [ ] Emails are received
   - [ ] Admin dashboard accessible

---

## 💰 Phase 2: Upgrade to Paid Tier

### When to Upgrade?

Consider upgrading when you hit these limits:

- **Database:** 500MB storage, 2GB bandwidth (Supabase free)
- **Email:** 100 emails/day (Resend free)
- **Hosting:** Vercel free tier limits (100GB bandwidth)
- **Traffic:** Expecting significant growth

### Database Migration

#### From Supabase Free → Supabase Pro

1. **Upgrade Plan:**

   ```bash
   # Supabase Dashboard > Settings > Billing
   # Choose Pro plan ($25/month)
   # No migration needed - automatic upgrade
   ```

2. **Connection Pooling:**
   ```bash
   # Use connection pooler for better performance
   # Settings > Database > Connection Pooling
   # Update DATABASE_URL with pooler endpoint
   DATABASE_URL="postgresql://postgres.pooler:[PASSWORD]@[PROJECT].pooler.supabase.com:6543/postgres"
   ```

#### From Free to Dedicated PostgreSQL

1. **Backup Data:**

   ```bash
   # Export from current database
   pg_dump $OLD_DATABASE_URL > backup.sql

   # Or use Prisma
   npx prisma db pull
   ```

2. **Setup New Database:**

   ```bash
   # Options:
   # - AWS RDS
   # - Digital Ocean Managed Database
   # - Railway
   # - Render

   # Get new connection string
   NEW_DATABASE_URL="postgresql://..."
   ```

3. **Migrate Data:**

   ```bash
   # Import backup
   psql $NEW_DATABASE_URL < backup.sql

   # Or use Prisma migrations
   DATABASE_URL=$NEW_DATABASE_URL npx prisma migrate deploy
   ```

4. **Update Environment:**

   ```bash
   # Vercel Dashboard > Environment Variables
   # Update DATABASE_URL
   # Redeploy
   vercel --prod
   ```

5. **Verify Migration:**
   ```bash
   # Test all functionality:
   # - Products load
   # - Orders process
   # - User login works
   # - Data integrity maintained
   ```

### Email Service Upgrade

#### Resend Pro Plan

```bash
# Dashboard > Billing > Upgrade
# Pro: $20/month (50,000 emails)
# Business: $100/month (100,000 emails)

# No configuration changes needed
# Just upgrade and continue using same API key
```

#### Alternative Email Providers

**SendGrid:**

```bash
npm install @sendgrid/mail

SENDGRID_API_KEY="SG.xxxxx"
```

**Mailgun:**

```bash
npm install mailgun.js

MAILGUN_API_KEY="key-xxxxx"
MAILGUN_DOMAIN="mg.yourdomain.com"
```

### Hosting Upgrade

#### Vercel Pro

```bash
# Dashboard > Settings > Billing
# Pro: $20/user/month
# Features:
# - Unlimited bandwidth
# - Advanced analytics
# - Password protection
# - Better support
```

#### Alternative Hosting

**Self-Hosted (VPS):**

```bash
# DigitalOcean, AWS EC2, Linode, etc.

# Setup:
1. Provision server (Ubuntu 22.04)
2. Install Node.js 18+
3. Install PostgreSQL
4. Clone repository
5. Install dependencies
6. Setup environment variables
7. Build application
8. Setup PM2 for process management
9. Configure Nginx as reverse proxy
10. Setup SSL with Let's Encrypt

# PM2 Setup:
npm install -g pm2
pm2 start npm --name "shopease" -- start
pm2 startup
pm2 save
```

### Image Storage Upgrade

#### Supabase Storage

```bash
# Pro plan includes 100GB storage
# Configure in Dashboard > Storage
# Create bucket: "products"
# Set public access for product images
```

#### Cloudinary

```bash
npm install cloudinary

# .env
CLOUDINARY_CLOUD_NAME="your-cloud"
CLOUDINARY_API_KEY="xxxxx"
CLOUDINARY_API_SECRET="xxxxx"

# Update image upload logic in admin
```

#### AWS S3

```bash
npm install @aws-sdk/client-s3

# .env
AWS_REGION="us-east-1"
AWS_ACCESS_KEY_ID="xxxxx"
AWS_SECRET_ACCESS_KEY="xxxxx"
AWS_S3_BUCKET="shopease-products"
```

---

## 🔄 Migration Checklist

### Pre-Migration

- [ ] Backup all data
- [ ] Export database schema
- [ ] Document current configuration
- [ ] Test backup restoration
- [ ] Notify users (if applicable)
- [ ] Schedule maintenance window

### During Migration

- [ ] Provision new resources
- [ ] Restore data to new database
- [ ] Update environment variables
- [ ] Run migrations
- [ ] Test all functionality
- [ ] Update DNS (if needed)
- [ ] Monitor for errors

### Post-Migration

- [ ] Verify all data migrated
- [ ] Test payment processing
- [ ] Test email sending
- [ ] Check image loading
- [ ] Monitor performance
- [ ] Update documentation
- [ ] Remove old resources (after safety period)

---

## 📊 Monitoring & Maintenance

### Vercel Analytics

```bash
# Enable in Dashboard > Analytics
# Track:
# - Page views
# - User sessions
# - Performance metrics
# - Error rates
```

### Database Monitoring

```bash
# Supabase Dashboard > Database > Performance
# Monitor:
# - Query performance
# - Connection count
# - Storage usage
# - Slow queries
```

### Error Tracking

**Sentry Integration:**

```bash
npm install @sentry/nextjs

# .env
NEXT_PUBLIC_SENTRY_DSN="https://...@sentry.io/..."

# Configure in next.config.js
```

### Uptime Monitoring

**UptimeRobot (Free):**

- Monitor: https://yourdomain.com
- Check interval: 5 minutes
- Alerts: Email/SMS on downtime

---

## 🆘 Rollback Plan

If something goes wrong:

1. **Immediate Rollback:**

   ```bash
   # Vercel: Rollback to previous deployment
   # Dashboard > Deployments > Previous > Promote to Production
   ```

2. **Database Rollback:**

   ```bash
   # Restore from backup
   psql $DATABASE_URL < backup.sql

   # Or rollback migrations
   npx prisma migrate resolve --rolled-back migration_name
   ```

3. **Environment Variables:**
   ```bash
   # Revert to previous values
   # Vercel Dashboard > Environment Variables
   ```

---

## 📞 Support Resources

- **Vercel Support:** vercel.com/support
- **Supabase Support:** supabase.com/support
- **Razorpay Support:** razorpay.com/support
- **Resend Support:** resend.com/support

---

## ✅ Production Readiness Checklist

Before going live:

- [ ] SSL certificate configured
- [ ] Custom domain setup
- [ ] Database properly indexed
- [ ] Error tracking enabled
- [ ] Backups automated
- [ ] Monitoring in place
- [ ] Rate limiting configured
- [ ] SEO metadata added
- [ ] Analytics integrated
- [ ] Legal pages added (Terms, Privacy)
- [ ] Contact information updated
- [ ] Payment gateway in live mode
- [ ] Email templates tested
- [ ] Admin credentials secured
- [ ] Security audit completed
- [ ] Performance optimized
- [ ] Mobile responsiveness verified
- [ ] Cross-browser tested
- [ ] Documentation updated

---

**Good luck with your deployment! 🚀**
