"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const CategorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  image: z.string().optional(),
  parentId: z.string().optional().nullable(),
});

export async function createCategory(data: z.infer<typeof CategorySchema>) {
  const category = await prisma.category.create({
    data,
  });
  revalidatePath("/admin/categories");
  return category;
}

const ProductSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string(),
  basePrice: z.number(),
  compareAtPrice: z.number().optional(),
  categoryId: z.string(),
  images: z.array(z.string()),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  isFeatured: z.boolean().default(false),
  isTrending: z.boolean().default(false),
  isBestseller: z.boolean().default(false),
  isNewArrival: z.boolean().default(false),
});

export async function createProduct(data: z.infer<typeof ProductSchema>) {
  const product = await prisma.product.create({
    data: {
      ...data,
      basePrice: data.basePrice.toString() as any, // Prisma Decimal
      compareAtPrice: data.compareAtPrice?.toString() as any,
    },
  });
  revalidatePath("/admin/products");
  return product;
}

export async function adjustInventory(variantId: string, quantity: number, type: "IN" | "OUT", reason?: string) {
  return await prisma.$transaction(async (tx) => {
    // Update stock in variant
    const variant = await tx.productVariant.update({
      where: { id: variantId },
      data: {
        stock: {
          increment: type === "IN" ? quantity : -quantity,
        },
      },
    });

    // Create ledger entry
    await tx.inventoryLedger.create({
      data: {
        variantId,
        quantity,
        type,
        reason,
      },
    });

    return variant;
  });
}

export async function saveCMSPage(id: string, content: any) {
  return await prisma.cMSPage.update({
    where: { id },
    data: { content },
  });
}
