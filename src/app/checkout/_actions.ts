"use server";

import { prisma } from "@/lib/prisma";
import Razorpay from "razorpay";
import { auth } from "@/auth";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function createOrder(data: any) {
  const session = await auth();

  // 1. Calculate totals again on server
  // 2. Create order in our DB
  const order = await prisma.order.create({
    data: {
      orderNumber: `ORD-${Date.now()}`,
      userId: session?.user?.id,
      totalAmount: data.total,
      subtotal: data.subtotal,
      taxAmount: 0,
      shippingAmount: 0,
      discountAmount: 0,
      items: {
        create: data.items.map((item: any) => ({
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
          name: item.name,
        })),
      },
      status: "PENDING",
    },
  });

  // 3. Create Razorpay order if online
  if (data.paymentMethod === "RAZORPAY") {
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(data.total * 100), // in paise
      currency: "INR",
      receipt: order.id,
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { razorpayOrderId: razorpayOrder.id },
    });

    return { order, razorpayOrder };
  }

  return { order };
}
