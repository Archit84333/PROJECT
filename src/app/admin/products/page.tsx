export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import ProductForm from "./ProductForm";

export default async function AdminProductsPage() {
  const categories = await prisma.category.findMany();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Manage Products</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
