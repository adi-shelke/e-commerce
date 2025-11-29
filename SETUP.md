# ⚡ Quick Setup Instructions

Get your e-commerce platform running in under 10 minutes!

## 🎯 Prerequisites

Before you begin, make sure you have:

- ✅ Node.js 18+ installed
- ✅ Git installed
- ✅ A code editor (VS Code recommended)
- ✅ A Supabase or Neon account (free)
- ✅ A Razorpay account (free test mode)
- ✅ A Resend account (free tier)

---

## 📥 Step 1: Install Dependencies (2 minutes)

```bash
# Navigate to project directory
cd e-commerce

# Install all dependencies
npm install

# This installs:
# ✓ Next.js, React, TypeScript
# ✓ Prisma, NextAuth, Razorpay
# ✓ Tailwind CSS, Framer Motion
# ✓ All other dependencies
```

---

## 🗄️ Step 2: Setup Database (3 minutes)

### Option A: Supabase (Recommended)

1. **Create account:** Visit https://supabase.com and sign up
2. **Create project:** Click "New Project"
   - Give it a name (e.g., "shopease")
   - Choose a database password
   - Select a region close to you
   - Wait for setup to complete (~2 minutes)
3. **Get connection string:**
   - Go to Project Settings > Database
   - Find "Connection string" section
   - Copy the URI format
   - Replace `[YOUR-PASSWORD]` with your actual password

### Option B: Neon

1. **Create account:** Visit https://neon.tech and sign up
2. **Create project:** Click "Create Project"
3. **Copy connection string:** Display on the dashboard

---

## 🔐 Step 3: Configure Environment (1 minute)

```bash
# Create .env file in project root
# Copy from .env.example

# Paste your database URL:
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"

# Generate a secret for NextAuth:
# On Mac/Linux:
openssl rand -base64 32

# On Windows (PowerShell):
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Minimum 0 -Maximum 256 }))

# Add it to .env:
NEXTAUTH_SECRET="your-generated-secret"
NEXTAUTH_URL="http://localhost:3000"

# Site configuration:
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
NEXT_PUBLIC_SITE_NAME="ShopEase"
```

---

## 🚀 Step 4: Initialize Database (2 minutes)

```bash
# Generate Prisma Client
npx prisma generate

# Create database tables
npx prisma migrate dev --name init

# Seed database with sample data
npm run seed

# This creates:
# ✓ Admin user (admin@shopease.com / admin123)
# ✓ 6 product categories
# ✓ 10 sample products
```

---

## ▶️ Step 5: Start Development Server (1 minute)

```bash
# Start the development server
npm run dev

# You should see:
# ✓ Ready in ~2s
# ➜ Local: http://localhost:3000
```

**Open your browser:** http://localhost:3000

---

## 🎉 You're Done!

Your e-commerce platform is now running! Here's what you can do:

### Explore as a User:

1. Browse products on homepage
2. Click on a product to see details
3. Add items to cart
4. Try the wishlist feature

### Login as Admin:

1. Click "Sign In" button
2. Use credentials:
   - **Email:** admin@shopease.com
   - **Password:** admin123
3. Access admin features (will be available at /admin)

---

## 🔧 Optional: Setup Payment & Email (10 minutes)

### Setup Razorpay (for payments)

1. **Create account:**

   - Visit https://razorpay.com
   - Sign up → Choose "Individual / No GST"
   - Use test mode (no KYC required)

2. **Get API keys:**

   - Dashboard → Settings → API Keys
   - Generate Test Key
   - Copy Key ID and Key Secret

3. **Add to .env:**

   ```env
   NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxxx"
   RAZORPAY_KEY_SECRET="xxxxx"
   ```

4. **Test payment:**
   - Card: 4111 1111 1111 1111
   - CVV: Any 3 digits
   - Expiry: Any future date

### Setup Resend (for emails)

1. **Create account:**

   - Visit https://resend.com
   - Sign up (free - 100 emails/day)

2. **Get API key:**

   - Dashboard → API Keys
   - Create API Key
   - Copy it

3. **Add to .env:**

   ```env
   RESEND_API_KEY="re_xxxxx"
   EMAIL_FROM="onboarding@resend.dev"
   ```

4. **Restart server:**
   ```bash
   # Stop server (Ctrl+C)
   # Start again
   npm run dev
   ```

### Setup Google OAuth (optional)

1. **Google Cloud Console:**

   - Visit https://console.cloud.google.com
   - Create new project
   - Enable Google+ API

2. **Create credentials:**

   - APIs & Services → Credentials
   - Create OAuth 2.0 Client ID
   - Application type: Web application
   - Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`

3. **Add to .env:**
   ```env
   GOOGLE_CLIENT_ID="xxxxx.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="xxxxx"
   ```

---

## 🛠️ Useful Commands

```bash
# Development
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server

# Database
npx prisma studio        # Open database GUI
npx prisma migrate dev   # Create new migration
npm run seed             # Re-seed database

# Code Quality
npm run lint             # Check code quality
```

---

## 🎨 Customize Your Store

### Change Site Name:

Update in `.env`:

```env
NEXT_PUBLIC_SITE_NAME="Your Store Name"
```

### Change Theme Colors:

Edit `tailwind.config.ts` (coming soon)

### Add Your Logo:

Replace in `src/components/layout/header.tsx`

### Change Products:

- Option 1: Edit `prisma/seed.ts` and run `npm run seed`
- Option 2: Use admin dashboard (login as admin)
- Option 3: Edit directly in `npx prisma studio`

---

## 🐛 Troubleshooting

### Database connection error:

```bash
# Make sure DATABASE_URL is correct
# Test connection:
npx prisma db pull
```

### Port 3000 already in use:

```bash
# Use a different port:
npm run dev -- -p 3001
```

### Can't login as admin:

```bash
# Re-run seed:
npm run seed
```

### Prisma Client error:

```bash
# Regenerate client:
npx prisma generate
```

### Build errors:

```bash
# Clear Next.js cache:
rm -rf .next
npm run build
```

---

## 📚 Next Steps

1. **Read Documentation:** Check `DOCUMENTATION.md` for detailed info
2. **Deploy:** Follow `DEPLOYMENT.md` to go live
3. **Customize:** Make it your own!
4. **Add Products:** Use admin dashboard or Prisma Studio
5. **Test Everything:** Try all features before going live

---

## 🆘 Need Help?

- **Documentation:** Read `DOCUMENTATION.md`
- **Deployment:** Read `DEPLOYMENT.md`
- **Issues:** Create an issue on GitHub
- **Email:** support@shopease.com

---

## ✅ Checklist

Before you start developing:

- [ ] Dependencies installed
- [ ] Database created
- [ ] Environment variables configured
- [ ] Database migrated and seeded
- [ ] Server running on localhost:3000
- [ ] Can browse products
- [ ] Can login as admin
- [ ] (Optional) Razorpay configured
- [ ] (Optional) Email service configured
- [ ] (Optional) Google OAuth configured

---

**Happy Building! 🚀**

Your modern e-commerce platform is ready to customize and deploy!
