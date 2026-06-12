export function FeaturedProducts({ title, products }: any) {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Mocked products for preview */}
          {[1, 2, 3, 4].map((p) => (
            <div key={p} className="group cursor-pointer">
              <div className="aspect-square bg-neutral-100 mb-4 overflow-hidden rounded-lg" />
              <h3 className="font-medium">Product {p}</h3>
              <p className="text-neutral-500">Rs. 499.00</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
