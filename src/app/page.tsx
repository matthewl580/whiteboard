
"use client";

import { useState } from "react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import AppHeader from "@/components/collab-canvas/header";
import Toolbar from "@/components/collab-canvas/toolbar";
import Canvas from "@/components/collab-canvas/canvas";
import type { CanvasPath } from "@/types";
import { Tool, type DrawingOptions } from "@/types";

export default function Home() {
  const [paths, setPaths] = useState<CanvasPath[]>([]);
  const [drawingOptions, setDrawingOptions] = useState<DrawingOptions>({
    tool: Tool.Pen,
    color: "#000000",
    size: 5,
    canvasColor: "hsl(0 0% 100%)",
  });

  const onAddPath = (newPath: CanvasPath) => {
    setPaths((prevPaths) => [...prevPaths, newPath]);
  }
  
  const onClearCanvas = () => {
    setPaths([]);
  }

  return (
    <SidebarProvider>
      <Toolbar 
        drawingOptions={drawingOptions}
        setDrawingOptions={setDrawingOptions}
        onClearCanvas={onClearCanvas}
      />
      <SidebarInset>
        <div className="flex h-dvh flex-col">
          <AppHeader />
          <div className="flex-1 overflow-auto">
            <Canvas 
              paths={paths} 
              drawingOptions={drawingOptions} 
              onAddPath={onAddPath} 
            />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
