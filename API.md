# 📡 API Reference

Complete reference for all server actions and API routes in the ShopEase platform.

## 🔐 Authentication

All protected actions require user authentication via NextAuth session.

---

## 📦 Product Actions

### `getProducts()`

Fetch products with filtering, sorting, and pagination.

**Location:** `src/actions/products.ts`

**Parameters:**

```typescript
{
  categoryId?: string      // Filter by category
  search?: string          // Search in name, description, tags
  sortBy?: string          // Sort field (default: "createdAt")
  order?: "asc" | "desc"   // Sort order (default: "desc")
  limit?: number           // Items per page (default: 12)
  page?: number            // Page number (default: 1)
}
```

**Returns:**

```typescript
{
  products: Product[]
  pagination: {
    total: number
    pages: number
    currentPage: number
    limit: number
  }
}
```

**Example:**

```typescript
const { products, pagination } = await getProducts({
  categoryId: "cat_123",
  search: "laptop",
  sortBy: "price",
  order: "asc",
  page: 1,
});
```

---

### `getProductBySlug(slug: string)`

Get single product by slug with full details.

**Parameters:**

- `slug: string` - Product slug (URL-friendly identifier)

**Returns:** `Product | null`

**Example:**

```typescript
const product = await getProductBySlug("wireless-headphones");
```

**Includes:**

- Product details
- All images
- Category information
- Reviews with user data

**Side Effects:**

- Increments product view count

---

### `getFeaturedProducts(limit?: number)`

Get featured products for homepage.

**Parameters:**

- `limit?: number` - Number of products (default: 8)

**Returns:** `Product[]`

**Example:**

```typescript
const featured = await getFeaturedProducts(6);
```

---

### `getRelatedProducts(productId, categoryId, limit?)`

Get products in the same category.

**Parameters:**

```typescript
{
  productId: string    // Current product to exclude
  categoryId: string   // Category to match
  limit?: number       // Number of items (default: 4)
}
```

**Returns:** `Product[]`

**Example:**

```typescript
const related = await getRelatedProducts("prod_123", "cat_456", 4);
```

---

### `getCategories()`

Get all categories with product counts.

**Returns:** `Category[]`

**Example:**

```typescript
const categories = await getCategories();

// Each category includes:
{
  id: string;
  name: string;
  slug: string;
  _count: {
    products: number;
  }
}
```

---

## 🛒 Cart Actions

### `addToCart(productId, quantity)`

Add product to user's cart.

**Authentication:** Required

**Parameters:**

```typescript
{
  productId: string;
  quantity: number;
}
```

**Returns:** `CartItem`

**Example:**

```typescript
const cartItem = await addToCart("prod_123", 2);
```

---

### `updateCartItem(cartItemId, quantity)`

Update quantity of cart item.

**Authentication:** Required

**Parameters:**

```typescript
{
  cartItemId: string;
  quantity: number; // Set to 0 to remove
}
```

**Returns:** `CartItem | null`

---

### `removeFromCart(cartItemId)`

Remove item from cart.

**Authentication:** Required

**Parameters:**

- `cartItemId: string`

**Returns:** `{ success: boolean }`

---

### `getCart()`

Get user's current cart.

**Authentication:** Required

**Returns:**

```typescript
{
  items: CartItem[]
  subtotal: number
  itemCount: number
}
```

---

## ❤️ Wishlist Actions

### `addToWishlist(productId)`

Add product to wishlist.

**Authentication:** Required

**Parameters:**

- `productId: string`

**Returns:** `WishlistItem`

---

### `removeFromWishlist(wishlistItemId)`

Remove item from wishlist.

**Authentication:** Required

**Parameters:**

- `wishlistItemId: string`

**Returns:** `{ success: boolean }`

---

### `getWishlist()`

Get user's wishlist.

**Authentication:** Required

**Returns:** `WishlistItem[]`

---

## 💳 Order Actions

### `createOrder(data)`

Create new order and Razorpay order.

**Location:** `src/actions/orders.ts`

**Authentication:** Required

**Parameters:**

```typescript
{
  addressId: string
  couponCode?: string
  notes?: string
}
```

**Returns:**

```typescript
{
  order: Order;
  razorpayOrderId: string;
  amount: number;
  currency: "INR";
  key: string;
}
```

**Example:**

```typescript
const orderData = await createOrder({
  addressId: "addr_123",
  couponCode: "WELCOME10",
  notes: "Please call before delivery",
});

// Use orderData to initialize Razorpay checkout
```

**Process:**

1. Validates user session
2. Fetches cart items
3. Calculates totals
4. Creates Razorpay order
5. Creates order in database
6. Returns order details for payment

---

### `verifyPayment(data)`

Verify Razorpay payment and complete order.

**Authentication:** Required

**Parameters:**

```typescript
{
  orderId: string; // Razorpay order ID
  paymentId: string; // Razorpay payment ID
  signature: string; // Razorpay signature
}
```

**Returns:**

```typescript
{
  success: boolean;
  orderId: string;
  orderNumber: string;
}
```

**Example:**

```typescript
const result = await verifyPayment({
  orderId: response.razorpay_order_id,
  paymentId: response.razorpay_payment_id,
  signature: response.razorpay_signature,
});
```

**Process:**

1. Verifies payment signature
2. Updates order status
3. Updates product stock
4. Clears user's cart
5. Sends confirmation email
6. Returns success result

---

### `getUserOrders()`

Get all orders for current user.

**Authentication:** Required

**Returns:** `Order[]`

**Example:**

```typescript
const orders = await getUserOrders();
```

**Includes:**

- Order items with product details
- Shipping address
- Payment status
- Order status

---

### `getOrderDetails(orderId)`

Get specific order details.

**Authentication:** Required (order must belong to user)

**Parameters:**

- `orderId: string`

**Returns:** `Order | null`

**Example:**

```typescript
const order = await getOrderDetails("order_123");
```

---

## 🔑 Auth Actions

### `signUp(data)`

Register new user account.

**Parameters:**

```typescript
{
  name: string;
  email: string;
  password: string;
}
```

**Validation:**

- Email must be valid
- Password minimum 8 characters
- Password must contain uppercase, lowercase, number

**Returns:** `User`

**Example:**

```typescript
const user = await signUp({
  name: "John Doe",
  email: "john@example.com",
  password: "SecurePass123",
});
```

**Side Effects:**

- Sends welcome email
- Generates referral code

---

### `updateProfile(data)`

Update user profile.

**Authentication:** Required

**Parameters:**

```typescript
{
  name: string
  email: string
  image?: string
}
```

**Returns:** `User`

---

### `changePassword(data)`

Change user password.

**Authentication:** Required

**Parameters:**

```typescript
{
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
```

**Returns:** `{ success: boolean }`

---

## 📍 Address Actions

### `addAddress(data)`

Add new shipping address.

**Authentication:** Required

**Parameters:**

```typescript
{
  fullName: string
  phone: string
  addressLine1: string
  addressLine2?: string
  city: string
  state: string
  postalCode: string
  country: string
  isDefault?: boolean
}
```

**Validation:**

- Phone: Indian format (10 digits, starts with 6-9)
- PIN code: 6 digits, doesn't start with 0

**Returns:** `Address`

---

### `updateAddress(addressId, data)`

Update existing address.

**Authentication:** Required

**Returns:** `Address`

---

### `deleteAddress(addressId)`

Delete address.

**Authentication:** Required

**Returns:** `{ success: boolean }`

---

### `getUserAddresses()`

Get all addresses for user.

**Authentication:** Required

**Returns:** `Address[]`

---

## 👨‍💼 Admin Actions

### `createProduct(data)`

Create new product (admin only).

**Authentication:** Required (Admin role)

**Parameters:**

```typescript
{
  name: string
  description: string
  price: number
  comparePrice?: number
  stock: number
  categoryId: string
  tags?: string[]
  featured?: boolean
  images: File[]
}
```

**Returns:** `Product`

---

### `updateProduct(productId, data)`

Update product (admin only).

**Authentication:** Required (Admin role)

**Returns:** `Product`

---

### `deleteProduct(productId)`

Delete product (admin only).

**Authentication:** Required (Admin role)

**Returns:** `{ success: boolean }`

---

### `getAllOrders()`

Get all orders (admin only).

**Authentication:** Required (Admin role)

**Returns:** `Order[]`

---

### `updateOrderStatus(orderId, status)`

Update order status (admin only).

**Authentication:** Required (Admin role)

**Parameters:**

```typescript
{
  orderId: string;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
}
```

**Returns:** `Order`

---

## 🌐 API Routes

### `POST /api/auth/[...nextauth]`

NextAuth authentication endpoints.

**Endpoints:**

- `/api/auth/signin` - Sign in page
- `/api/auth/signout` - Sign out
- `/api/auth/session` - Get session
- `/api/auth/callback/[provider]` - OAuth callbacks

---

### `POST /api/webhooks/razorpay`

Razorpay webhook handler.

**Authentication:** Webhook signature verification

**Events:**

- `payment.captured` - Payment successful
- `payment.failed` - Payment failed
- `order.paid` - Order fully paid

**Example Payload:**

```json
{
  "event": "payment.captured",
  "payload": {
    "payment": {
      "entity": {
        "id": "pay_xxxxx",
        "order_id": "order_xxxxx",
        "amount": 100000,
        "status": "captured"
      }
    }
  }
}
```

---

## 📧 Email Functions

### `sendOrderConfirmationEmail(data)`

Send order confirmation email.

**Location:** `src/lib/email/send-email.ts`

**Parameters:**

```typescript
{
  to: string
  order: {
    orderNumber: string
    total: number
    items: OrderItem[]
    shippingAddress: Address
  }
}
```

**Returns:** `{ success: boolean, data?: any, error?: any }`

---

### `sendWelcomeEmail(to, name)`

Send welcome email to new user.

**Parameters:**

```typescript
{
  to: string;
  name: string;
}
```

**Returns:** `{ success: boolean }`

---

## 🛠️ Utility Functions

### `formatPrice(price: number)`

Format price in Indian Rupees.

**Location:** `src/lib/utils.ts`

**Example:**

```typescript
formatPrice(2999); // "₹2,999"
formatPrice(999.5); // "₹999.50"
```

---

### `calculateDiscount(price, comparePrice)`

Calculate discount percentage.

**Example:**

```typescript
calculateDiscount(2499, 3999); // 38
```

---

### `slugify(str: string)`

Convert string to URL-friendly slug.

**Example:**

```typescript
slugify("Wireless Headphones"); // "wireless-headphones"
```

---

### `generateOrderNumber()`

Generate unique order number.

**Returns:** `string` (e.g., "ORD-ABC123-XYZ")

---

## 🔒 Error Handling

All actions use try-catch and throw descriptive errors:

```typescript
try {
  // Action logic
} catch (error) {
  console.error("Error message:", error);
  throw new Error("User-friendly error message");
}
```

Handle errors in components:

```typescript
try {
  await createOrder(data);
} catch (error) {
  toast.error(error.message);
}
```

---

## 📝 Type Definitions

Import types from actions:

```typescript
import type { Product, Order, User } from "@prisma/client";
```

Use Zod schemas for validation:

```typescript
import { productSchema } from "@/lib/validations";

const result = productSchema.parse(formData);
```

---

## 🔄 Response Standards

**Success Response:**

```typescript
{
  success: true,
  data: any
}
```

**Error Response:**

```typescript
{
  success: false,
  error: string
}
```

---

## 🧪 Testing

Test actions in development:

```typescript
// In a server component or API route
const result = await getProducts({ search: "test" });
console.log(result);
```

Test API routes:

```bash
curl -X POST http://localhost:3000/api/webhooks/razorpay \
  -H "Content-Type: application/json" \
  -d '{"event":"payment.captured"}'
```

---

**Complete API documentation for ShopEase platform! 🚀**
