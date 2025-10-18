"use client";

import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppHeader from "@/components/collab-canvas/header";
import Toolbar from "@/components/collab-canvas/toolbar";
import Canvas from "@/components/collab-canvas/canvas";
import type { CanvasItem } from "@/types";

const initialItems: CanvasItem[] = [
  {
    id: "note-1",
    type: "sticky-note",
    title: "To Do",
    content: "✅ Set up project structure\n✅ Design initial UI mockups\n- Implement drawing tools",
    position: { x: 100, y: 150 },
    color: "bg-yellow-100",
  },
  {
    id: "note-2",
    type: "sticky-note",
    title: "Ideas",
    content: "- Real-time cursor tracking\n- AI-powered drawing suggestions\n- Presentation mode",
    position: { x: 450, y: 200 },
    color: "bg-green-100",
  },
   {
    id: "note-3",
    type: "sticky-note",
    title: "Important",
    content: "Meeting with the design team at 3 PM tomorrow.",
    position: { x: 120, y: 400 },
    color: "bg-red-100",
  },
];


export default function Home() {
  const [items, setItems] = useState<CanvasItem[]>(initialItems);

  const handleTemplateGenerated = (content: string) => {
    const newItem: CanvasItem = {
      id: `template-${Date.now()}`,
      type: "template",
      title: "Generated Template",
      content: content,
      position: { x: Math.random() * 500 + 100, y: Math.random() * 300 + 400 },
      color: "bg-blue-100",
    };
    setItems((prevItems) => [...prevItems, newItem]);
  };

  return (
    <SidebarProvider>
      <Toolbar onTemplateGenerated={handleTemplateGenerated} />
      <SidebarInset>
        <div className="flex h-dvh flex-col">
          <AppHeader />
          <div className="flex-1 overflow-auto">
            <Canvas items={items} />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
