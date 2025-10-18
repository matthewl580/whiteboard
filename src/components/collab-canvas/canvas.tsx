
"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Paintbrush, Trash2 } from "lucide-react";
import type { CanvasItem, CanvasPath } from "@/types";
import { Tool, type DrawingOptions } from "@/types";

type CanvasProps = {
  items: CanvasItem[];
  paths: CanvasPath[];
  drawingOptions: DrawingOptions;
  onAddPath: (newPath: CanvasPath) => void;
};

export default function Canvas({ items, paths, drawingOptions, onAddPath }: CanvasProps) {
  const [isClient, setIsClient] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const currentPath = useRef<number[]>([]);
  
  useEffect(() => {
    setIsClient(true);
  }, []);

  const getToolCursor = (tool: Tool) => {
    switch(tool) {
      case Tool.Pen:
      case Tool.Highlighter:
      case Tool.Eraser:
        return 'crosshair';
      default:
        return 'default';
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (drawingOptions.tool === Tool.Pen || drawingOptions.tool === Tool.Highlighter || drawingOptions.tool === Tool.Eraser) {
      isDrawing.current = true;
      const { offsetX, offsetY } = e.nativeEvent;
      currentPath.current = [offsetX, offsetY];
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const { offsetX, offsetY } = e.nativeEvent;
    currentPath.current.push(offsetX, offsetY);
    redrawCanvas();
  };

  const stopDrawing = () => {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    
    if (currentPath.current.length > 2) {
      const newPath: CanvasPath = {
        id: `path-${Date.now()}`,
        points: currentPath.current,
        color: drawingOptions.tool === Tool.Eraser ? drawingOptions.canvasColor : drawingOptions.color,
        size: drawingOptions.size,
        tool: drawingOptions.tool,
      };
      onAddPath(newPath);
    }
    currentPath.current = [];
  };

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw existing paths
    paths.forEach(path => drawPath(ctx, path));

    // Draw current path if drawing
    if (isDrawing.current && currentPath.current.length > 0) {
      const tempPath: CanvasPath = {
        id: 'temp',
        points: currentPath.current,
        color: drawingOptions.tool === Tool.Eraser ? drawingOptions.canvasColor : drawingOptions.color,
        size: drawingOptions.size,
        tool: drawingOptions.tool,
      }
      drawPath(ctx, tempPath);
    }
  };
  
  const drawPath = (ctx: CanvasRenderingContext2D, path: CanvasPath) => {
    ctx.beginPath();
    ctx.moveTo(path.points[0], path.points[1]);
    for (let i = 2; i < path.points.length; i += 2) {
      ctx.lineTo(path.points[i], path.points[i + 1]);
    }
    ctx.strokeStyle = path.color;
    ctx.lineWidth = path.size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    
    if (path.tool === Tool.Highlighter) {
      ctx.globalCompositeOperation = 'multiply';
    } else if (path.tool === Tool.Eraser) {
      ctx.globalCompositeOperation = 'destination-out';
    } else {
      ctx.globalCompositeOperation = 'source-over';
    }
    
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over'; // Reset for other elements
  }


  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      // Set canvas size to fill its container
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    }
    redrawCanvas();
  }, [paths, isClient]);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleResize = () => {
       const container = canvas.parentElement;
        if (container) {
          canvas.width = container.clientWidth;
          canvas.height = container.clientHeight;
        }
        redrawCanvas();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [redrawCanvas]);

  useEffect(() => {
    redrawCanvas();
  }, [drawingOptions]);


  if (!isClient) {
    return (
        <div className="relative h-[200vh] w-[200vw] p-8">
            <div
                className="absolute inset-0 z-0"
                style={{
                backgroundImage:
                    "linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                }}
            ></div>
        </div>
    );
  }

  return (
    <div 
      className="relative h-[200vh] w-[200vw]"
      style={{ backgroundColor: drawingOptions.canvasColor, cursor: getToolCursor(drawingOptions.tool) }}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)) 0.5px, transparent 0.5px), linear-gradient(to bottom, hsl(var(--border)) 0.5px, transparent 0.5px)",
          backgroundSize: "40px 40px",
          opacity: 0.5,
        }}
      ></div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 w-full h-full"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        width={2000} // initial size, will be resized
        height={2000}
      />

      <div className="relative z-20">
        {items.map((item) => (
          <div
            key={item.id}
            className="absolute group"
            style={{ left: item.position.x, top: item.position.y }}
          >
            <Popover>
              <PopoverTrigger asChild>
                <Card
                  className={`w-64 cursor-grab shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 ${item.color} border-black/10`}
                >
                  <CardHeader className="py-2 px-4 border-b border-black/10">
                    <CardTitle className="text-base font-semibold font-body">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 text-sm whitespace-pre-wrap font-body">
                    {item.content}
                  </CardContent>
                </Card>
              </PopoverTrigger>
              <PopoverContent className="w-48 p-2">
                  <div className="grid gap-1">
                      <Button variant="ghost" size="sm" className="w-full justify-start">
                          <Paintbrush className="mr-2" />
                          Change Color
                      </Button>
                       <Button variant="ghost" size="sm" className="w-full justify-start text-destructive hover:text-destructive">
                          <Trash2 className="mr-2" />
                          Delete
                      </Button>
                  </div>
              </PopoverContent>
            </Popover>
          </div>
        ))}
      </div>
    </div>
  );
}
