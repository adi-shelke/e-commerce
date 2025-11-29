# 🛍️ ShopEase - Modern E-Commerce Platform

A full-stack e-commerce platform built with **Next.js 14+**, **TypeScript**, **Prisma**, **Tailwind CSS**, and **Razorpay**. Features a modern UI with smooth animations, comprehensive product management, secure payments, and an admin dashboard.

## ✨ Features

- 🛒 Complete e-commerce functionality (Products, Cart, Checkout, Orders)
- 💳 Razorpay payment integration (UPI, Cards, Net Banking)
- 🔐 NextAuth.js authentication (Email/Password + Google OAuth)
- 📧 Email notifications (Order confirmations, Welcome emails)
- 🎨 Modern UI with Framer Motion animations
- 🌓 Dark/Light theme support
- 📱 Fully responsive design
- 🔍 Advanced product filtering and search
- 👤 User dashboard with order history
- 👨‍💼 Admin dashboard for product & order management
- 📊 SEO optimized with metadata API
- ⚡ Built with Next.js 14+ App Router
- 🎯 TypeScript for type safety
- 💅 Tailwind CSS 4 for styling

## 🚀 Quick Start

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database (Supabase/Neon account)
- Razorpay account
- Resend account (for emails)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Setup environment variables:**
   Create a `.env` file based on `.env.example`:

```env
DATABASE_URL="your-database-url"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXT_PUBLIC_RAZORPAY_KEY_ID="your-razorpay-key"
RAZORPAY_KEY_SECRET="your-razorpay-secret"
RESEND_API_KEY="your-resend-key"
```

3. **Setup database:**

```bash
npx prisma generate
npx prisma migrate dev --name init
npm run seed
```

4. **Run development server:**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
