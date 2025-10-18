
"use client";

import { useState, useEffect, useRef } from "react";
import type { CanvasPath } from "@/types";
import { Tool, type DrawingOptions } from "@/types";

type CanvasProps = {
  paths: CanvasPath[];
  drawingOptions: DrawingOptions;
  onAddPath: (newPath: CanvasPath) => void;
};

export default function Canvas({ paths, drawingOptions, onAddPath }: CanvasProps) {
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

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { offsetX: 0, offsetY: 0 };

    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        offsetX: e.touches[0].clientX - rect.left,
        offsetY: e.touches[0].clientY - rect.top,
      };
    } else {
      return {
        offsetX: e.clientX - rect.left,
        offsetY: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (drawingOptions.tool === Tool.Pen || drawingOptions.tool === Tool.Highlighter || drawingOptions.tool === Tool.Eraser) {
      isDrawing.current = true;
      const { offsetX, offsetY } = getCoords(e);
      currentPath.current = [offsetX, offsetY];
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const { offsetX, offsetY } = getCoords(e);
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
      ctx.globalAlpha = 0.5; // highlighter effect
    } else {
      ctx.globalAlpha = 1;
    }
    
    ctx.globalCompositeOperation = path.tool === Tool.Eraser ? 'destination-out' : 'source-over';
    
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over'; // Reset for other elements
    ctx.globalAlpha = 1; // Reset alpha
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
      className="relative h-full w-full"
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
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
        width={2000} // initial size, will be resized
        height={2000}
      />
    </div>
  );
}
