
"use client";

import { useState } from "react";
import AppHeader from "@/components/collab-canvas/header";
import Toolbar from "@/components/collab-canvas/toolbar";
import Canvas from "@/components/collab-canvas/canvas";
import type { CanvasPath, CanvasItem } from "@/types";
import { Tool, type DrawingOptions } from "@/types";

export default function Home() {
  const [paths, setPaths] = useState<CanvasPath[]>([]);
  const [items, setItems] = useState<CanvasItem[]>([]);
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
    setItems([]);
  }

  return (
    <div className="flex h-dvh flex-col bg-background">
      <AppHeader />
      <div className="relative flex-1">
        <Canvas 
          paths={paths} 
          items={items}
          drawingOptions={drawingOptions} 
          onAddPath={onAddPath} 
        />
        <Toolbar 
          drawingOptions={drawingOptions}
          setDrawingOptions={setDrawingOptions}
          onClearCanvas={onClearCanvas}
        />
      </div>
    </div>
  );
}
