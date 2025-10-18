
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
      case Tool.Rectangle:
      case Tool.Circle:
      case Tool.Diamond:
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
      if (e.touches.length === 0) return { offsetX: 0, offsetY: 0 };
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
    e.preventDefault();
    isDrawing.current = true;
    const { offsetX, offsetY } = getCoords(e);
    currentPath.current = [offsetX, offsetY];
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    e.preventDefault();
    
    const { offsetX, offsetY } = getCoords(e);
    if (drawingOptions.tool === Tool.Pen || drawingOptions.tool === Tool.Highlighter || drawingOptions.tool === Tool.Eraser) {
      currentPath.current.push(offsetX, offsetY);
    } else {
      // For shapes, we only need start and end points
      if(currentPath.current.length > 2) {
        currentPath.current[2] = offsetX;
        currentPath.current[3] = offsetY;
      } else {
        currentPath.current.push(offsetX, offsetY);
      }
    }
    redrawCanvas();
  };

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    e.preventDefault();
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
    ctx.strokeStyle = path.color;
    ctx.lineWidth = path.size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.fillStyle = path.color;
    
    if (path.tool === Tool.Highlighter) {
      ctx.globalAlpha = 0.5;
    } else {
      ctx.globalAlpha = 1;
    }
    
    ctx.globalCompositeOperation = path.tool === Tool.Eraser ? 'destination-out' : 'source-over';
    
    ctx.beginPath();
    if (path.tool === Tool.Pen || path.tool === Tool.Highlighter || path.tool === Tool.Eraser) {
      if (path.points.length < 2) return;
      ctx.moveTo(path.points[0], path.points[1]);
      for (let i = 2; i < path.points.length; i += 2) {
        ctx.lineTo(path.points[i], path.points[i + 1]);
      }
      ctx.stroke();
    } else if (path.points.length >= 4) {
        const [x1, y1, x2, y2] = path.points;
        const width = x2 - x1;
        const height = y2 - y1;
        
        if (path.tool === Tool.Rectangle) {
            ctx.strokeRect(x1, y1, width, height);
        } else if (path.tool === Tool.Circle) {
            const radius = Math.sqrt(width * width + height * height) / 2;
            ctx.arc(x1 + width / 2, y1 + height / 2, radius, 0, 2 * Math.PI);
            ctx.stroke();
        } else if (path.tool === Tool.Diamond) {
            ctx.moveTo(x1 + width / 2, y1);
            ctx.lineTo(x1 + width, y1 + height / 2);
            ctx.lineTo(x1 + width / 2, y1 + height);
            ctx.lineTo(x1, y1 + height / 2);
            ctx.closePath();
            ctx.stroke();
        }
    }
    
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
  }


  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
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
        <div className="relative h-full w-full p-8">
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
        width={2000} 
        height={2000}
      />
    </div>
  );
}
