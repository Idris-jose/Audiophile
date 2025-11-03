import * as React from "react";

interface OrderEmailProps {
  name: string;
  orderId: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  shippingAddress: string;
}

export const OrderConfirmationEmail = ({
  name,
  orderId,
  items,
  total,
  shippingAddress,
}: OrderEmailProps) => (
  <div style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.5 }}>
    <h2>Hi {name},</h2>
    <p>Thank you for your order!</p>
    <p><strong>Order ID:</strong> {orderId}</p>
    <h3>Order Summary</h3>
    <ul>
      {items.map((item) => (
        <li key={item.name}>
          {item.name} × {item.quantity} — ${item.price.toLocaleString()}
        </li>
      ))}
    </ul>
    <p><strong>Total:</strong> ${total.toLocaleString()}</p>
    <h3>Shipping Address</h3>
    <p>{shippingAddress}</p>
    <p>We’ll notify you once your order has shipped.</p>
    <p>— The Audiophile Team 🎧</p>
  </div>
);
