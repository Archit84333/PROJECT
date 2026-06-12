export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      variants: true,
      category: true,
      reviews: {
        where: { status: "APPROVED" },
        include: { user: true },
      },
    },
  });

  if (!product) return <div>Product not found</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square bg-neutral-100 rounded-2xl" />
          <div className="grid grid-cols-4 gap-4">
             {[1, 2, 3].map(i => <div key={i} className="aspect-square bg-neutral-100 rounded-lg" />)}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-neutral-900">{product.name}</h1>
            <p className="text-2xl font-medium text-neutral-600 mt-2">Rs. {product.basePrice.toString()}</p>
          </div>

          <div className="prose prose-neutral">
            <p>{product.description}</p>
          </div>

          <div className="space-y-4 pt-6 border-t">
            <button className="w-full bg-black text-white py-4 rounded-full font-bold text-lg hover:bg-neutral-800 transition">
              Add to Cart
            </button>
            <button className="w-full border border-neutral-300 py-4 rounded-full font-bold text-lg hover:bg-neutral-50 transition">
              Add to Wishlist
            </button>
          </div>

          <div className="pt-12">
            <h3 className="text-xl font-bold mb-4">Key Benefits</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-neutral-50 rounded-xl">✨ Natural Ingredients</div>
              <div className="p-4 bg-neutral-50 rounded-xl">🌿 Skin Friendly</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-24">
        <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>
        {product.reviews.length === 0 ? (
          <p className="text-neutral-500">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-8">
             {/* Map reviews */}
          </div>
        )}
      </div>
    </div>
  );
}
