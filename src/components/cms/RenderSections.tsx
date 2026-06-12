import { FeaturedProducts } from "./FeaturedProducts";
import { Hero } from "./Hero";
import { Testimonials } from "./Testimonials";

export const CMS_COMPONENTS: Record<string, React.FC<any>> = {
  hero: Hero,
  featured_products: FeaturedProducts,
  testimonials: Testimonials,
};

export interface CMSSection {
  id: string;
  type: string;
  content: any;
  visible: boolean;
}

export function RenderSections({ sections }: { sections: CMSSection[] }) {
  return (
    <>
      {sections
        .filter((s) => s.visible)
        .map((section) => {
          const Component = CMS_COMPONENTS[section.type];
          if (!Component) return null;
          return <Component key={section.id} {...section.content} />;
        })}
    </>
  );
}
