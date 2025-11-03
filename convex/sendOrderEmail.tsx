import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { resend } from "./lib/resend";
import { OrderConfirmationEmail } from "./emails/OrderConfirmationEmail";

export const sendOrderEmail = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    orderId: v.string(),
    items: v.array(
      v.object({
        name: v.string(),
        quantity: v.number(),
        price: v.number(),
      })
    ),
    total: v.number(),
    shippingAddress: v.string(),
  },
  handler: async (ctx, args) => {
    const { name, email, orderId, items, total, shippingAddress } = args;

    await resend.emails.send({
      from: "Audiophile Store <orders@yourdomain.com>",
      to: email,
      subject: `Order Confirmation – ${orderId}`,
      react: (
        <OrderConfirmationEmail
          name={name}
          orderId={orderId}
          items={items}
          total={total}
          shippingAddress={shippingAddress}
        />
      ),
    });

    return { success: true };
  },
});
