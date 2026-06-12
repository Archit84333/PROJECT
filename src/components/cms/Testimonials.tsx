export function Testimonials({ title, items }: any) {
  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items?.map((item: any, i: number) => (
            <div key={i} className="bg-white p-6 rounded-xl shadow-sm italic">
              "{item.quote}"
              <div className="mt-4 font-bold not-italic">- {item.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
