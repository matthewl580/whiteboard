
"use client";

import { useState, useEffect } from "react";
import AppHeader from "@/components/collab-canvas/header";
import Toolbar from "@/components/collab-canvas/toolbar";
import Canvas from "@/components/collab-canvas/canvas";
import type { CanvasPath, CanvasItem } from "@/types";
import { Tool, type DrawingOptions } from "@/types";
import { useTheme } from "@/components/theme-provider";

export default function Home() {
  const [history, setHistory] = useState<CanvasPath[][]>([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const paths = history[historyIndex] || [];
  
  const [items, setItems] = useState<CanvasItem[]>([]);
  const { theme } = useTheme();

  const [drawingOptions, setDrawingOptions] = useState<DrawingOptions>({
    tool: Tool.Pen,
    color: "#000000",
    size: 5,
  });

  useEffect(() => {
    setDrawingOptions(prev => ({ ...prev, color: theme === 'dark' ? "#FFFFFF" : "#000000" }));
  }, [theme]);


  const onAddPath = (newPath: CanvasPath) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push([...paths, newPath]);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }
  
  const onClearCanvas = () => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push([]);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setItems([]);
  }

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex(historyIndex + 1);
    }
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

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
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={canUndo}
          canRedo={canRedo}
        />
      </div>
    </div>
  );
}
