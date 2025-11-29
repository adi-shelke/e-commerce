import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface OrderEmailData {
  to: string;
  order: {
    orderNumber: string;
    total: number;
    items: {
      product: {
        name: string;
      };
      quantity: number;
      price: number;
    }[];
    shippingAddress: {
      fullName: string;
      addressLine1: string;
      city: string;
      state: string;
      postalCode: string;
    } | null;
  };
}

export async function sendOrderConfirmationEmail({
  to,
  order,
}: OrderEmailData) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "noreply@shopease.com",
      to: [to],
      subject: `Order Confirmation - ${order.orderNumber}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(to right, #2563eb, #4f46e5);
                color: white;
                padding: 20px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border-radius: 0 0 8px 8px;
              }
              .order-details {
                background: white;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
                box-shadow: 0 1px 3px rgba(0,0,0,0.1);
              }
              .item {
                padding: 10px 0;
                border-bottom: 1px solid #e5e7eb;
              }
              .total {
                font-size: 18px;
                font-weight: bold;
                color: #2563eb;
                margin-top: 20px;
                text-align: right;
              }
              .button {
                display: inline-block;
                padding: 12px 24px;
                background: #2563eb;
                color: white;
                text-decoration: none;
                border-radius: 6px;
                margin-top: 20px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Thank You for Your Order!</h1>
              </div>
              <div class="content">
                <p>Hi ${
                  order.shippingAddress?.fullName || "Valued Customer"
                },</p>
                <p>Your order has been confirmed and will be shipped soon.</p>
                
                <div class="order-details">
                  <h2>Order #${order.orderNumber}</h2>
                  
                  <h3>Items Ordered:</h3>
                  ${order.items
                    .map(
                      (item) => `
                    <div class="item">
                      <strong>${item.product.name}</strong><br>
                      Quantity: ${item.quantity} × ₹${item.price.toFixed(
                        2
                      )} = ₹${(item.quantity * item.price).toFixed(2)}
                    </div>
                  `
                    )
                    .join("")}
                  
                  <div class="total">
                    Total: ₹${order.total.toFixed(2)}
                  </div>
                  
                  ${
                    order.shippingAddress
                      ? `
                    <h3>Shipping Address:</h3>
                    <p>
                      ${order.shippingAddress.fullName}<br>
                      ${order.shippingAddress.addressLine1}<br>
                      ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.postalCode}
                    </p>
                  `
                      : ""
                  }
                </div>
                
                <p>You will receive another email once your order has been shipped.</p>
                
                <center>
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL}/orders/${
        order.orderNumber
      }" class="button">
                    Track Your Order
                  </a>
                </center>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Error sending email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error sending email:", error);
    return { success: false, error };
  }
}

export async function sendWelcomeEmail(to: string, name: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: process.env.EMAIL_FROM || "noreply@shopease.com",
      to: [to],
      subject: "Welcome to ShopEase!",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body {
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
              }
              .container {
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
              }
              .header {
                background: linear-gradient(to right, #2563eb, #4f46e5);
                color: white;
                padding: 40px 20px;
                text-align: center;
                border-radius: 8px 8px 0 0;
              }
              .content {
                background: #f9fafb;
                padding: 30px;
                border-radius: 0 0 8px 8px;
              }
              .button {
                display: inline-block;
                padding: 12px 24px;
                background: #2563eb;
                color: white;
                text-decoration: none;
                border-radius: 6px;
                margin-top: 20px;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>Welcome to ShopEase! 🎉</h1>
              </div>
              <div class="content">
                <p>Hi ${name},</p>
                <p>Welcome to ShopEase! We're thrilled to have you join our community of happy shoppers.</p>
                <p>Here's what you can do:</p>
                <ul>
                  <li>Browse thousands of products</li>
                  <li>Enjoy free shipping on orders over ₹500</li>
                  <li>Get exclusive deals and offers</li>
                  <li>Easy returns within 7 days</li>
                </ul>
                <p>As a welcome gift, use code <strong>WELCOME10</strong> to get 10% off your first order!</p>
                <center>
                  <a href="${process.env.NEXT_PUBLIC_SITE_URL}/products" class="button">
                    Start Shopping
                  </a>
                </center>
              </div>
            </div>
          </body>
        </html>
      `,
    });

    if (error) {
      console.error("Error sending welcome email:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error sending welcome email:", error);
    return { success: false, error };
  }
}
