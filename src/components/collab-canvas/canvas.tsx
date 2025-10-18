
"use client";

import { useState, useEffect, useRef } from "react";
import type { CanvasPath, CanvasItem } from "@/types";
import { Tool, type DrawingOptions } from "@/types";

type Point = { x: number; y: number };

type CanvasProps = {
  paths: CanvasPath[];
  items: CanvasItem[];
  drawingOptions: DrawingOptions;
  onAddPath: (newPath: CanvasPath) => void;
};

export default function Canvas({ paths, items, drawingOptions, onAddPath }: CanvasProps) {
  const [isClient, setIsClient] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const currentPath = useRef<Point[]>([]);

  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const isPanning = useRef(false);
  const panStart = useRef<Point>({ x: 0, y: 0 });
  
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

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement> | MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      if (e.touches.length === 0) return { x: 0, y: 0 };
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = (clientX - rect.left - pan.x) / zoom;
    const y = (clientY - rect.top - pan.y) / zoom;
    return { x, y };
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const { deltaY } = e;
    const zoomFactor = 0.1;
    const newZoom = Math.max(0.1, Math.min(10, zoom - deltaY * zoomFactor * 0.01));
    
    const rect = canvasRef.current!.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const mouseXInCanvas = (mouseX - pan.x) / zoom;
    const mouseYInCanvas = (mouseY - pan.y) / zoom;

    const newPanX = mouseX - mouseXInCanvas * newZoom;
    const newPanY = mouseY - mouseYInCanvas * newZoom;
    
    setZoom(newZoom);
    setPan({x: newPanX, y: newPanY});
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if(e.nativeEvent instanceof MouseEvent && e.nativeEvent.button === 1) { // Middle mouse for panning
        isPanning.current = true;
        panStart.current = { x: e.nativeEvent.clientX - pan.x, y: e.nativeEvent.clientY - pan.y };
        return;
    }
    
    isDrawing.current = true;
    const { x, y } = getCanvasCoords(e);
    currentPath.current = [{ x, y }];
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (isPanning.current && e.nativeEvent instanceof MouseEvent) {
        e.preventDefault();
        setPan({
            x: e.nativeEvent.clientX - panStart.current.x,
            y: e.nativeEvent.clientY - panStart.current.y
        });
        return;
    }
    
    if (!isDrawing.current) return;
    e.preventDefault();
    
    const { x, y } = getCanvasCoords(e);

    if (drawingOptions.tool === Tool.Pen || drawingOptions.tool === Tool.Highlighter || drawingOptions.tool === Tool.Eraser) {
        currentPath.current.push({ x, y });
    } else {
        if (currentPath.current.length > 1) {
            currentPath.current[1] = { x, y };
        } else {
            currentPath.current.push({ x, y });
        }
    }
    redrawCanvas();
  };

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (isPanning.current) {
        isPanning.current = false;
        return;
    }
    if (!isDrawing.current) return;
    e.preventDefault();
    isDrawing.current = false;
    
    if (currentPath.current.length > 1) {
      const newPath: CanvasPath = {
        id: `path-${Date.now()}`,
        points: currentPath.current.flatMap(p => [p.x, p.y]),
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
    
    ctx.save();
    ctx.fillStyle = drawingOptions.canvasColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);
    
    paths.forEach(path => drawPath(ctx, path));

    if (isDrawing.current && currentPath.current.length > 0) {
      const tempPath: CanvasPath = {
        id: 'temp',
        points: currentPath.current.flatMap(p => [p.x, p.y]),
        color: drawingOptions.tool === Tool.Eraser ? drawingOptions.canvasColor : drawingOptions.color,
        size: drawingOptions.size,
        tool: drawingOptions.tool,
      }
      drawPath(ctx, tempPath);
    }

    ctx.restore();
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
    
    if(path.tool === Tool.Eraser) {
      ctx.strokeStyle = drawingOptions.canvasColor;
    }
    
    ctx.beginPath();
    if (path.tool === Tool.Pen || path.tool === Tool.Highlighter || path.tool === Tool.Eraser) {
      if (path.points.length < 2) return;
      ctx.moveTo(path.points[0], path.points[1]);
      for (let i = 2; i < path.points.length; i += 2) {
        ctx.lineTo(path.points[i], path.points[i + 1]);
      }
      ctx.stroke();
    } else if (path.points.length >= 4) {
        const [x1, y1, x2, y2] = [path.points[0], path.points[1], path.points[2], path.points[3]];
        const width = x2 - x1;
        const height = y2 - y1;
        
        if (path.tool === Tool.Rectangle) {
            ctx.strokeRect(x1, y1, width, height);
        } else if (path.tool === Tool.Circle) {
            const radius = Math.sqrt(width * width + height * height) / 2;
            ctx.arc(x1 + width / 2, y1 + height / 2, Math.abs(radius), 0, 2 * Math.PI);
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
  }, [paths, items, pan, zoom, isClient, drawingOptions.canvasColor]);
  
  useEffect(() => {
    redrawCanvas();
  }, [drawingOptions, pan, zoom]);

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
  }, [paths, items, pan, zoom, drawingOptions.canvasColor]);

  if (!isClient) {
    return (
        <div className="absolute inset-0 h-full w-full">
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
      className="absolute inset-0 h-full w-full"
      style={{ cursor: getToolCursor(drawingOptions.tool) }}
      onWheel={handleWheel}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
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
      />
    </div>
  );
}
