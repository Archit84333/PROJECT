"use client";

import { useCart } from "@/hooks/useCart";
import { createOrder } from "./_actions";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, getTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handlePlaceOrder() {
    if (items.length === 0) return;
    setLoading(true);

    try {
      const res = await createOrder({
        items,
        total: getTotal(),
        subtotal: getTotal(),
        paymentMethod: "RAZORPAY",
      });

      if (res.razorpayOrder) {
        // Load Razorpay script and open checkout
        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          amount: res.razorpayOrder.amount,
          currency: "INR",
          name: "Preona",
          order_id: res.razorpayOrder.id,
          handler: function (response: any) {
            alert("Payment Successful!");
            clearCart();
            router.push(`/order/success?id=${res.order.id}`);
          },
        };
        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      } else {
        // COD or other
        clearCart();
        router.push(`/order/success?id=${res.order.id}`);
      }
    } catch (error) {
      console.error(error);
      alert("Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold mb-4">Shipping Address</h2>
            <form className="grid grid-cols-2 gap-4">
               <input placeholder="Full Name" className="col-span-2 border p-3 rounded" />
               <input placeholder="Phone Number" className="col-span-2 border p-3 rounded" />
               <input placeholder="Address Line 1" className="col-span-2 border p-3 rounded" />
               <input placeholder="City" className="border p-3 rounded" />
               <input placeholder="Pincode" className="border p-3 rounded" />
            </form>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4">Payment Method</h2>
            <div className="space-y-2">
              <label className="flex items-center space-x-3 border p-4 rounded cursor-pointer">
                <input type="radio" name="payment" value="RAZORPAY" defaultChecked />
                <span>Online Payment (UPI, Cards, Wallets)</span>
              </label>
              <label className="flex items-center space-x-3 border p-4 rounded cursor-pointer">
                <input type="radio" name="payment" value="COD" />
                <span>Cash on Delivery (COD)</span>
              </label>
            </div>
          </section>
        </div>

        <div className="bg-neutral-50 p-8 rounded-2xl h-fit sticky top-8">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {items.map((item) => (
              <div key={item.variantId} className="flex justify-between">
                <span>{item.name} x {item.quantity}</span>
                <span>Rs. {item.price * item.quantity}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between">
               <span>Subtotal</span>
               <span>Rs. {getTotal()}</span>
            </div>
            <div className="flex justify-between font-bold text-xl pt-4">
               <span>Total</span>
               <span>Rs. {getTotal()}</span>
            </div>
          </div>
          <button
            onClick={handlePlaceOrder}
            disabled={loading || items.length === 0}
            className="w-full bg-black text-white py-4 rounded-full font-bold text-lg mt-8 hover:bg-neutral-800 transition disabled:opacity-50"
          >
             {loading ? "Processing..." : "Place Order"}
          </button>
        </div>
      </div>
    </div>
  );
}
