export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { RenderSections } from "@/components/cms/RenderSections";

export default async function HomePage() {
  const page = await prisma.cMSPage.findUnique({
    where: { slug: "home" },
  });

  if (!page) {
    // Default homepage layout if not found in DB
    const defaultSections = [
      { id: "1", type: "hero", content: { title: "Nourish your skin", subtitle: "Premium Indian skincare", buttonText: "Shop Now" }, visible: true },
      { id: "2", type: "featured_products", content: { title: "Best Sellers" }, visible: true },
    ];
    return <RenderSections sections={defaultSections as any} />;
  }

  return <RenderSections sections={page.content as any} />;
}
