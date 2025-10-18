
"use client";

import { useState } from "react";
import AppHeader from "@/components/collab-canvas/header";
import Toolbar from "@/components/collab-canvas/toolbar";
import Canvas from "@/components/collab-canvas/canvas";
import type { CanvasPath, CanvasItem } from "@/types";
import { Tool, type DrawingOptions } from "@/types";
import { useTheme } from "@/components/theme-provider";

export default function Home() {
  const [paths, setPaths] = useState<CanvasPath[]>([]);
  const [items, setItems] = useState<CanvasItem[]>([]);
  const { theme } = useTheme();

  const [drawingOptions, setDrawingOptions] = useState<DrawingOptions>({
    tool: Tool.Pen,
    color: theme === 'dark' ? "#FFFFFF" : "#000000",
    size: 5,
  });

  const onAddPath = (newPath: CanvasPath) => {
    setPaths((prevPaths) => [...prevPaths, newPath]);
  }
  
  const onClearCanvas = () => {
    setPaths([]);
    setItems([]);
  }

  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      <AppHeader />
      <div className="flex-1 relative">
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
