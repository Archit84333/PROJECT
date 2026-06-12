"use server";

import axios from "axios";

let token: string | null = null;

async function getShiprocketToken() {
  if (token) return token;

  const res = await axios.post("https://apiv2.shiprocket.in/v1/external/auth/login", {
    email: process.env.SHIPROCKET_EMAIL,
    password: process.env.SHIPROCKET_PASSWORD,
  });

  token = res.data.token;
  return token;
}

export async function createShipment(order: any) {
  const authToken = await getShiprocketToken();

  const payload = {
    order_id: order.orderNumber,
    order_date: order.createdAt.toISOString(),
    pickup_location: "Primary",
    billing_customer_name: order.shippingAddress.name,
    billing_last_name: "",
    billing_address: order.shippingAddress.addressLine1,
    billing_city: order.shippingAddress.city,
    billing_pincode: order.shippingAddress.pincode,
    billing_state: order.shippingAddress.state,
    billing_country: "India",
    billing_email: order.shippingAddress.email || "customer@preona.in",
    billing_phone: order.shippingAddress.phone,
    shipping_is_billing: true,
    order_items: order.items.map((item: any) => ({
      name: item.name,
      sku: item.variantId,
      units: item.quantity,
      selling_price: item.price,
    })),
    payment_method: order.paymentMethod === "COD" ? "COD" : "Prepaid",
    sub_total: order.subtotal,
    length: 10,
    breadth: 10,
    height: 10,
    weight: 0.5,
  };

  const res = await axios.post(
    "https://apiv2.shiprocket.in/v1/external/orders/create/adhoc",
    payload,
    { headers: { Authorization: `Bearer ${authToken}` } }
  );

  return res.data;
}
