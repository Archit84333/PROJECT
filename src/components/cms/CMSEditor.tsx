"use client";

import { useState } from "react";
import { RenderSections, CMSSection } from "./RenderSections";
import { saveCMSPage } from "@/app/admin/_actions";

export default function CMSEditor({ initialSections, pageId }: { initialSections: CMSSection[], pageId: string }) {
  const [sections, setSections] = useState<CMSSection[]>(initialSections);

  const addSection = (type: string) => {
    const newSection: CMSSection = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      content: getInitialContent(type),
      visible: true,
    };
    setSections([...sections, newSection]);
  };

  const getInitialContent = (type: string) => {
    switch (type) {
      case "hero": return { title: "New Hero", subtitle: "Description here", buttonText: "Shop Now" };
      case "featured_products": return { title: "Featured Products" };
      case "testimonials": return { title: "What Customers Say", items: [] };
      default: return {};
    }
  };

  const saveLayout = async () => {
    try {
        await saveCMSPage(pageId, sections);
        alert("Layout saved successfully!");
    } catch (error) {
        console.error(error);
        alert("Failed to save layout");
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-neutral-900 text-white p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">CMS Editor</h2>
        <div className="space-y-2">
          <button onClick={() => addSection("hero")} className="w-full text-left p-2 hover:bg-neutral-800 rounded">Add Hero</button>
          <button onClick={() => addSection("featured_products")} className="w-full text-left p-2 hover:bg-neutral-800 rounded">Add Featured Products</button>
          <button onClick={() => addSection("testimonials")} className="w-full text-left p-2 hover:bg-neutral-800 rounded">Add Testimonials</button>
        </div>
        <button onClick={saveLayout} className="mt-8 w-full bg-blue-600 p-2 rounded font-bold">Save Changes</button>
      </div>

      {/* Preview */}
      <div className="flex-1 overflow-y-auto bg-neutral-200 p-8">
        <div className="bg-white shadow-2xl min-h-full rounded-lg overflow-hidden">
          <RenderSections sections={sections} />
        </div>
      </div>
    </div>
  );
}
