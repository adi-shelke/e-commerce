"use server";

import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { razorpay, verifyRazorpaySignature } from "@/lib/razorpay";
import {
  generateOrderNumber,
  calculateShipping,
  calculateTax,
} from "@/lib/utils";
import { sendOrderConfirmationEmail } from "@/lib/email/send-email";

export async function createOrder({
  addressId,
  couponCode,
  notes,
}: {
  addressId: string;
  couponCode?: string;
  notes?: string;
}) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    // Get cart items
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: session.user.id },
      include: {
        product: true,
      },
    });

    if (cartItems.length === 0) {
      throw new Error("Cart is empty");
    }

    // Calculate totals
    const subtotal = cartItems.reduce(
      (sum: number, item: (typeof cartItems)[0]) =>
        sum + item.product.price * item.quantity,
      0
    );
    const shippingCost = calculateShipping(subtotal);
    const tax = calculateTax(subtotal);
    const total = subtotal + shippingCost + tax;

    // Create Razorpay order
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(total * 100), // Convert to paise
      currency: "INR",
      receipt: generateOrderNumber(),
    });

    // Create order in database
    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        orderNumber: razorpayOrder.receipt || generateOrderNumber(),
        subtotal,
        tax,
        shippingCost,
        total,
        addressId,
        couponCode,
        notes,
        paymentId: razorpayOrder.id,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price,
            total: item.product.price * item.quantity,
          })),
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        shippingAddress: true,
      },
    });

    return {
      order,
      razorpayOrderId: razorpayOrder.id,
      amount: total,
      currency: "INR",
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    };
  } catch (error) {
    console.error("Error creating order:", error);
    throw new Error("Failed to create order");
  }
}

export async function verifyPayment({
  orderId,
  paymentId,
  signature,
}: {
  orderId: string;
  paymentId: string;
  signature: string;
}) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    const isValid = verifyRazorpaySignature(orderId, paymentId, signature);

    if (!isValid) {
      throw new Error("Invalid payment signature");
    }

    // Find order by paymentId first
    const existingOrder = await prisma.order.findFirst({
      where: { paymentId: orderId },
    });

    if (!existingOrder) {
      throw new Error("Order not found");
    }

    // Update order status
    const order = await prisma.order.update({
      where: { id: existingOrder.id },
      data: {
        paymentStatus: "COMPLETED",
        status: "PROCESSING",
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        user: true,
        shippingAddress: true,
      },
    });

    // Update product stock and sales count
    for (const item of order.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
          salesCount: {
            increment: item.quantity,
          },
        },
      });
    }

    // Clear cart
    await prisma.cartItem.deleteMany({
      where: { userId: session.user.id },
    });

    // Send confirmation email
    if (order.user.email) {
      await sendOrderConfirmationEmail({
        to: order.user.email,
        order,
      });
    }

    return { success: true, orderId: order.id, orderNumber: order.orderNumber };
  } catch (error) {
    console.error("Error verifying payment:", error);
    throw new Error("Failed to verify payment");
  }
}

export async function getUserOrders() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: {
                  take: 1,
                },
              },
            },
          },
        },
        shippingAddress: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return orders;
  } catch (error) {
    console.error("Error fetching user orders:", error);
    throw new Error("Failed to fetch orders");
  }
}

export async function getOrderDetails(orderId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      throw new Error("Unauthorized");
    }

    const order = await prisma.order.findFirst({
      where: {
        id: orderId,
        userId: session.user.id,
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: {
                  take: 1,
                },
              },
            },
          },
        },
        shippingAddress: true,
      },
    });

    if (!order) {
      throw new Error("Order not found");
    }

    return order;
  } catch (error) {
    console.error("Error fetching order details:", error);
    throw new Error("Failed to fetch order details");
  }
}
