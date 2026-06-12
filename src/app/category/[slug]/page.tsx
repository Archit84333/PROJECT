export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";

export default async function CategoryPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>,
  searchParams: Promise<{ price?: string, sort?: string }>
}) {
  const { slug } = await params;
  const { price, sort } = await searchParams;

  const category = await prisma.category.findUnique({
    where: { slug },
    include: {
      products: {
        where: {
          status: "PUBLISHED",
          ...(price && { basePrice: { lte: parseFloat(price) } }),
        },
        orderBy: sort === "price_asc" ? { basePrice: "asc" } : { createdAt: "desc" },
      },
    },
  });

  if (!category) return <div>Category not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{category.name}</h1>

      <div className="flex gap-8">
        {/* Filters placeholder */}
        <aside className="w-64">
           <h3 className="font-bold mb-4">Filters</h3>
           {/* Add dynamic filter logic here */}
        </aside>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-8">
          {category.products.map((product) => (
            <div key={product.id} className="border p-4 rounded">
              <div className="aspect-square bg-neutral-100 mb-4" />
              <h3 className="font-bold">{product.name}</h3>
              <p>Rs. {product.basePrice.toString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
