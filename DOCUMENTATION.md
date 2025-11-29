# 📚 ShopEase - Complete Documentation

## 🎯 Quick Start Guide

### Initial Setup (5 minutes)

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Setup Database**

   - Create account on [Supabase](https://supabase.com) or [Neon](https://neon.tech)
   - Copy your database URL
   - Create `.env` file and add `DATABASE_URL`

3. **Generate Database**

   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npm run seed
   ```

4. **Run Development Server**

   ```bash
   npm run dev
   ```

5. **Open Browser**
   - Visit http://localhost:3000
   - Login as admin: `admin@shopease.com` / `admin123`

---

## 🏗️ Architecture Overview

### Technology Stack

**Frontend Layer:**

- Next.js 14+ (App Router)
- React 18+ (Server & Client Components)
- TypeScript (Type Safety)
- Tailwind CSS 4 (Styling)
- Framer Motion (Animations)

**Backend Layer:**

- Next.js API Routes & Server Actions
- Prisma ORM (Database Access)
- PostgreSQL (Data Storage)
- NextAuth.js (Authentication)

**Integration Layer:**

- Razorpay (Payments)
- Resend (Emails)
- Supabase Storage (Images)

### Data Flow

```
User Request → Next.js Route
    ↓
Server Action / API Route
    ↓
Prisma Client
    ↓
PostgreSQL Database
    ↓
Response to User
```

---

## 🔐 Authentication System

### NextAuth.js Configuration

**Providers:**

1. **Credentials** - Email/Password authentication
2. **Google OAuth** - Social login

**Session Strategy:**

- JWT-based sessions
- Stored in httpOnly cookies
- Auto-refresh on activity

**Protected Routes:**

```typescript
// Use in Server Components
import { auth } from "@/lib/auth";
const session = await auth();

// Use in Client Components
import { useSession } from "next-auth/react";
const { data: session } = useSession();
```

**Role-Based Access:**

- `USER` - Regular customers
- `ADMIN` - Full access to admin dashboard

---

## 💾 Database Schema

### Core Models

#### User

```prisma
model User {
  id            String   @id @default(cuid())
  name          String?
  email         String   @unique
  password      String?
  role          UserRole @default(USER)
  orders        Order[]
  cart          CartItem[]
  wishlist      WishlistItem[]
}
```

#### Product

```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  price       Float
  comparePrice Float?
  stock       Int
  category    Category
  images      ProductImage[]
  featured    Boolean
}
```

#### Order

```prisma
model Order {
  id          String      @id @default(cuid())
  orderNumber String      @unique
  user        User
  items       OrderItem[]
  total       Float
  status      OrderStatus
  paymentId   String?
}
```

### Relationships

- User → Orders (One-to-Many)
- Product → Category (Many-to-One)
- Order → OrderItems (One-to-Many)
- Product → Images (One-to-Many)

---

## 💳 Payment Integration

### Razorpay Setup

**1. Create Account:**

- Visit https://razorpay.com
- Choose "Individual" account type
- Complete KYC process

**2. Get Credentials:**

```env
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_xxxxx"
RAZORPAY_KEY_SECRET="xxxxx"
```

**3. Payment Flow:**

```typescript
// 1. Create Order (Server Action)
const orderData = await createOrder({
  addressId: "address_id",
  couponCode: "WELCOME10",
});

// 2. Initialize Razorpay (Client)
const options = {
  key: orderData.key,
  amount: orderData.amount * 100,
  currency: "INR",
  order_id: orderData.razorpayOrderId,
  handler: async (response) => {
    // 3. Verify Payment (Server Action)
    await verifyPayment({
      orderId: response.razorpay_order_id,
      paymentId: response.razorpay_payment_id,
      signature: response.razorpay_signature,
    });
  },
};

const rzp = new Razorpay(options);
rzp.open();
```

**4. Webhook Configuration:**

```
URL: https://yourdomain.com/api/webhooks/razorpay
Events: payment.captured, payment.failed
Secret: Generate in Razorpay Dashboard
```

---

## 📧 Email Service

### Resend Integration

**Setup:**

```env
RESEND_API_KEY="re_xxxxx"
EMAIL_FROM="noreply@yourdomain.com"
```

**Usage:**

```typescript
import { sendOrderConfirmationEmail } from "@/lib/email/send-email";

await sendOrderConfirmationEmail({
  to: user.email,
  order: orderData,
});
```

**Email Templates:**

- Order Confirmation
- Welcome Email
- Password Reset (TODO)
- Shipping Updates (TODO)

---

## 🎨 UI Components

### Design System

**Color Palette:**

- Primary: Blue (600-700)
- Secondary: Indigo (600-700)
- Success: Green
- Error: Red
- Gray Scale: 50-900

**Typography:**

- Font: Inter (system font stack)
- Sizes: text-sm to text-6xl
- Weights: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Component Library

**Button Component:**

```tsx
<Button variant="default" size="lg" loading={isLoading}>
  Add to Cart
</Button>

Variants: default | destructive | outline | secondary | ghost | link
Sizes: sm | default | lg | icon
```

**Card Component:**

```tsx
<Card hoverable>
  <CardHeader>
    <CardTitle>Product Name</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Actions</CardFooter>
</Card>
```

**Input Component:**

```tsx
<Input
  label="Email"
  type="email"
  error={errors.email?.message}
  {...register("email")}
/>
```

---

## 🔄 Server Actions

### Product Actions

```typescript
// Get products with filters
const { products, pagination } = await getProducts({
  categoryId: "cat_id",
  search: "laptop",
  sortBy: "price",
  order: "asc",
  page: 1,
  limit: 12,
});

// Get single product
const product = await getProductBySlug("product-slug");

// Get featured products
const featured = await getFeaturedProducts(8);
```

### Order Actions

```typescript
// Create order
const order = await createOrder({
  addressId: "addr_id",
  couponCode: "WELCOME10",
  notes: "Leave at door",
});

// Verify payment
const result = await verifyPayment({
  orderId: "order_id",
  paymentId: "pay_id",
  signature: "signature",
});

// Get user orders
const orders = await getUserOrders();
```

---

## 🎬 Animations

### Framer Motion Examples

**Page Transition:**

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

**Hover Effect:**

```tsx
<motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  Interactive Element
</motion.div>
```

**Stagger Children:**

```tsx
<motion.div variants={containerVariants} initial="hidden" animate="visible">
  {items.map((item, i) => (
    <motion.div key={i} variants={itemVariants}>
      {item}
    </motion.div>
  ))}
</motion.div>
```

---

## 🚀 Deployment Guide

### Vercel Deployment

**1. Connect Repository:**

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**2. Environment Variables:**
Add all variables from `.env` in Vercel Dashboard:

- Settings → Environment Variables
- Add for Production, Preview, and Development

**3. Build Configuration:**

```json
{
  "buildCommand": "prisma generate && next build",
  "outputDirectory": ".next",
  "installCommand": "npm install"
}
```

### Database Migration

**From Free to Paid:**

```bash
# 1. Backup existing data
pg_dump $OLD_DATABASE_URL > backup.sql

# 2. Create new database
# (On your paid provider)

# 3. Restore data
psql $NEW_DATABASE_URL < backup.sql

# 4. Update environment variable
# NEW_DATABASE_URL in Vercel

# 5. Run migrations if needed
npx prisma migrate deploy

# 6. Verify data
npx prisma studio
```

---

## 🧪 Testing & Quality

### Type Checking

```bash
npx tsc --noEmit
```

### Linting

```bash
npm run lint
```

### Database Validation

```bash
npx prisma validate
npx prisma format
```

### Manual Testing Checklist

**User Flow:**

- [ ] User can register/login
- [ ] User can browse products
- [ ] User can add to cart
- [ ] User can checkout
- [ ] User receives confirmation email
- [ ] User can track order

**Admin Flow:**

- [ ] Admin can login
- [ ] Admin can add products
- [ ] Admin can manage orders
- [ ] Admin can view analytics

---

## 🔧 Troubleshooting

### Common Issues

**1. Database Connection Failed**

```bash
# Check DATABASE_URL format
# Should be: postgresql://user:pass@host:5432/db?sslmode=require

# Test connection
npx prisma db pull
```

**2. Prisma Client Not Generated**

```bash
npx prisma generate
```

**3. Authentication Not Working**

```bash
# Verify NEXTAUTH_URL matches your domain
# Generate new NEXTAUTH_SECRET
openssl rand -base64 32
```

**4. Payment Integration Issues**

```bash
# Test with Razorpay test keys first
# Check browser console for errors
# Verify webhook signature
```

**5. Email Not Sending**

```bash
# Verify Resend API key
# Check domain verification
# Use resend.dev domain for testing
```

---

## 📊 Performance Optimization

### Image Optimization

```tsx
import Image from "next/image";

<Image
  src="/product.jpg"
  alt="Product"
  width={500}
  height={500}
  priority // For above-the-fold images
  placeholder="blur" // Loading state
/>;
```

### Database Queries

```typescript
// Use includes wisely
await prisma.product.findMany({
  include: {
    images: {
      take: 1, // Only first image
      orderBy: { order: "asc" },
    },
    category: {
      select: { name: true }, // Only needed fields
    },
  },
});

// Use pagination
await prisma.product.findMany({
  skip: (page - 1) * limit,
  take: limit,
});
```

### Caching Strategies

```typescript
// Static page
export const revalidate = 3600; // 1 hour

// Dynamic with cache
export const dynamic = "force-dynamic";

// API route caching
export const GET = unstable_cache(
  async () => {
    /* ... */
  },
  ["cache-key"],
  { revalidate: 60 }
);
```

---

## 🎓 Learning Resources

### Next.js

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [Server Actions](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions)

### Prisma

- [Prisma Docs](https://www.prisma.io/docs)
- [Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)

### Razorpay

- [Integration Guide](https://razorpay.com/docs/payments/payment-gateway/web-integration/)
- [API Reference](https://razorpay.com/docs/api/)

---

## 📞 Support

Need help? Contact us:

- 📧 Email: support@shopease.com
- 💬 GitHub Issues: Create an issue
- 📚 Documentation: This file!

---

**Happy Coding! 🚀**
