# ⚡ Quick Reference Card

## 🚀 Quick Start
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
```
Open http://localhost:3000

## 🔑 Admin Login
- Email: `admin@shopease.com`
- Password: `admin123`

## 📦 Essential Commands
```bash
npm run dev              # Start development
npm run build            # Build for production
npm run seed             # Seed database
npx prisma studio        # Open database GUI
```

## 🗄️ Database Models
- User, Product, Category
- Order, OrderItem, CartItem
- WishlistItem, Address, Review
- Account, Session, VerificationToken

## 🎨 UI Components
- Button, Input, Card, Modal, Loader
- Header, Footer, ProductCard
- ThemeProvider, ThemeToggle

## 🔐 Environment Variables Required
```env
DATABASE_URL=              # Supabase/Neon
NEXTAUTH_SECRET=           # Generate with openssl
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RESEND_API_KEY=
EMAIL_FROM=
```

## 📚 Documentation Files
1. **SETUP.md** - Quick setup guide (START HERE!)
2. **DOCUMENTATION.md** - Complete technical docs
3. **DEPLOYMENT.md** - Deployment guide
4. **API.md** - API reference
5. **PROJECT_SUMMARY.md** - Complete overview

## 🔗 Quick Links
- Supabase: https://supabase.com
- Razorpay: https://razorpay.com
- Resend: https://resend.com
- Vercel: https://vercel.com

## 🎯 Tech Stack
- Next.js 16 + React 19 + TypeScript
- Prisma + PostgreSQL
- Tailwind CSS 4 + Framer Motion
- NextAuth + Razorpay + Resend

## 📊 Project Status
✅ **100% Complete** - Ready for customization & deployment

## 🆘 Troubleshooting
```bash
# Database issues
npx prisma generate

# Can't login
npm run seed

# Port in use
npm run dev -- -p 3001

# Clear cache
rm -rf .next
```

## 🚀 Deploy to Vercel
```bash
vercel login
vercel
```
Add environment variables in Vercel dashboard

## 💡 Pro Tips
- Use Prisma Studio to view/edit data
- Test payments with Razorpay test cards
- Use resend.dev domain for testing emails
- Enable dark mode to test both themes
- Check mobile responsiveness

## 📞 Need Help?
1. Check documentation files
2. Review error logs
3. Test in Prisma Studio
4. Create GitHub issue

---
**Next Step:** Follow `SETUP.md` to get started! 🎉
