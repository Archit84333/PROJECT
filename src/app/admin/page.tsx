export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";

export default async function AdminDashboard() {
  const stats = await prisma.$transaction([
    prisma.order.aggregate({ _sum: { totalAmount: true }, _count: true }),
    prisma.product.count(),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
  ]);

  const [orderStats, productCount, customerCount] = stats;

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold">Business Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-neutral-500 text-sm">Total Revenue</p>
          <p className="text-2xl font-bold">Rs. {orderStats._sum.totalAmount?.toString() || "0"}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-neutral-500 text-sm">Total Orders</p>
          <p className="text-2xl font-bold">{orderStats._count}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-neutral-500 text-sm">Products</p>
          <p className="text-2xl font-bold">{productCount}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border">
          <p className="text-neutral-500 text-sm">Customers</p>
          <p className="text-2xl font-bold">{customerCount}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-xl shadow-sm border h-80 flex items-center justify-center text-neutral-400">
            [Sales Trend Chart Placeholder]
         </div>
         <div className="bg-white p-8 rounded-xl shadow-sm border h-80 flex items-center justify-center text-neutral-400">
            [Top Products Placeholder]
         </div>
      </div>
    </div>
  );
}
