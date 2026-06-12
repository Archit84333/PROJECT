"use client";

import { useState } from "react";
import { createProduct } from "../_actions";

export default function ProductForm({ categories }: { categories: any[] }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
        await createProduct({
            name: formData.get("name") as string,
            slug: formData.get("slug") as string,
            description: formData.get("description") as string,
            basePrice: parseFloat(formData.get("basePrice") as string),
            categoryId: formData.get("categoryId") as string,
            images: [],
            status: "DRAFT",
            isFeatured: formData.get("isFeatured") === "on",
            isTrending: false,
            isBestseller: false,
            isNewArrival: true,
        });
        alert("Product created!");
    } catch (error) {
        console.error(error);
        alert("Error creating product");
    } finally {
        setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input name="name" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm font-medium">Slug</label>
        <input name="slug" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea name="description" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm font-medium">Base Price (INR)</label>
        <input name="basePrice" type="number" step="0.01" required className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm font-medium">Category</label>
        <select name="categoryId" required className="w-full border p-2 rounded">
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center space-x-2">
        <input name="isFeatured" type="checkbox" />
        <label className="text-sm font-medium">Featured Product</label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-primary-foreground px-4 py-2 rounded disabled:opacity-50"
      >
        {loading ? "Creating..." : "Create Product"}
      </button>
    </form>
  );
}
