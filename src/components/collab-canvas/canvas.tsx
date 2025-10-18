
"use client";

import { useState, useEffect, useRef } from "react";
import type { CanvasPath, CanvasItem } from "@/types";
import { Tool, type DrawingOptions } from "@/types";
import { useTheme } from "@/components/theme-provider";

type Point = { x: number; y: number };

type CanvasProps = {
  paths: CanvasPath[];
  items: CanvasItem[];
  drawingOptions: DrawingOptions;
  onAddPath: (newPath: CanvasPath) => void;
};

// Function to calculate distance between two points
const getDistance = (p1: Point, p2: Point) => {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
};

export default function Canvas({ paths, items, drawingOptions, onAddPath }: CanvasProps) {
  const [isClient, setIsClient] = useState(false);
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const currentPath = useRef<Point[]>([]);

  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const isPanning = useRef(false);
  const panStart = useRef<Point>({ x: 0, y: 0 });
  
  const lastZoomDist = useRef(0);
  const { theme } = useTheme();
  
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
      case Tool.Move:
        return 'grab';
      default:
        return 'default';
    }
  }

  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement> | MouseEvent) => {
    const canvas = frontCanvasRef.current;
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
    if (e.ctrlKey) { // Zoom with ctrl + wheel
      const { deltaY } = e;
      const zoomFactor = 0.1;
      const newZoom = Math.max(0.1, Math.min(10, zoom - deltaY * zoomFactor * 0.01));
      
      const rect = frontCanvasRef.current!.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      const mouseXInCanvas = (mouseX - pan.x) / zoom;
      const mouseYInCanvas = (mouseY - pan.y) / zoom;

      const newPanX = mouseX - mouseXInCanvas * newZoom;
      const newPanY = mouseY - mouseYInCanvas * newZoom;
      
      setZoom(newZoom);
      setPan({x: newPanX, y: newPanY});
    } else { // Pan with wheel
        setPan(prevPan => ({
            x: prevPan.x - e.deltaX,
            y: prevPan.y - e.deltaY
        }));
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const isMouseEvent = e.nativeEvent instanceof MouseEvent;
    const isTouchEvent = 'touches' in e.nativeEvent;

    // Pan with middle mouse or Move tool
    if ((isMouseEvent && e.nativeEvent.button === 1) || drawingOptions.tool === Tool.Move) {
      isPanning.current = true;
      const point = isTouchEvent ? e.nativeEvent.touches[0] : e.nativeEvent;
      panStart.current = { x: point.clientX - pan.x, y: point.clientY - pan.y };
      return;
    }

    if(isTouchEvent && e.nativeEvent.touches.length === 2) {
      const p1 = { x: e.nativeEvent.touches[0].clientX, y: e.nativeEvent.touches[0].clientY };
      const p2 = { x: e.nativeEvent.touches[1].clientX, y: e.nativeEvent.touches[1].clientY };
      lastZoomDist.current = getDistance(p1, p2);
      isDrawing.current = false;
      return;
    }
    
    isDrawing.current = true;
    const { x, y } = getCanvasCoords(e);
    currentPath.current = [{ x, y }];
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const isTouchEvent = 'touches' in e.nativeEvent;
    
    if (isPanning.current) {
        e.preventDefault();
        const point = isTouchEvent ? e.nativeEvent.touches[0] : e.nativeEvent;
        setPan({
            x: point.clientX - panStart.current.x,
            y: point.clientY - panStart.current.y
        });
        return;
    }

    if (isTouchEvent && e.nativeEvent.touches.length === 2) {
      const p1 = { x: e.nativeEvent.touches[0].clientX, y: e.nativeEvent.touches[0].clientY };
      const p2 = { x: e.nativeEvent.touches[1].clientX, y: e.nativeEvent.touches[1].clientY };
      const newDist = getDistance(p1, p2);
      const oldDist = lastZoomDist.current;
      lastZoomDist.current = newDist;
      
      const zoomFactor = newDist / oldDist;
      
      const rect = frontCanvasRef.current!.getBoundingClientRect();
      const centerX = (e.nativeEvent.touches[0].clientX + e.nativeEvent.touches[1].clientX) / 2 - rect.left;
      const centerY = (e.nativeEvent.touches[0].clientY + e.nativeEvent.touches[1].clientY) / 2 - rect.top;
      
      const newZoom = Math.max(0.1, Math.min(10, zoom * zoomFactor));

      const mouseXInCanvas = (centerX - pan.x) / zoom;
      const mouseYInCanvas = (centerY - pan.y) / zoom;

      const newPanX = centerX - mouseXInCanvas * newZoom;
      const newPanY = centerY - mouseYInCanvas * newZoom;

      setZoom(newZoom);
      setPan({x: newPanX, y: newPanY});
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
    redrawFrontCanvas();
  };

  const stopDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (isPanning.current) {
        isPanning.current = false;
        return;
    }

    const isTouchEvent = 'touches' in e.nativeEvent;
    if(isTouchEvent) {
      lastZoomDist.current = 0;
    }

    if (!isDrawing.current) return;
    e.preventDefault();
    isDrawing.current = false;
    
    if (currentPath.current.length > 1) {
      const canvasBackgroundColor = theme === 'dark' ? 'hsl(240 6% 10%)' : 'hsl(0 0% 100%)';
      const newPath: CanvasPath = {
        id: `path-${Date.now()}`,
        points: currentPath.current.flatMap(p => [p.x, p.y]),
        color: drawingOptions.tool === Tool.Eraser ? canvasBackgroundColor : drawingOptions.color,
        size: drawingOptions.size,
        tool: drawingOptions.tool,
      };
      onAddPath(newPath);
    }
    currentPath.current = [];
    clearFrontCanvas();
  };
  
  const clearFrontCanvas = () => {
    const canvas = frontCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  const redrawFrontCanvas = () => {
    clearFrontCanvas();
    const canvas = frontCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.save();
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);
    
    if (isDrawing.current && currentPath.current.length > 0) {
      const currentCanvasBackgroundColor = theme === 'dark' ? 'hsl(240 6% 10%)' : 'hsl(0 0% 100%)';
      const tempPath: CanvasPath = {
        id: 'temp',
        points: currentPath.current.flatMap(p => [p.x, p.y]),
        color: drawingOptions.tool === Tool.Eraser ? currentCanvasBackgroundColor : drawingOptions.color,
        size: drawingOptions.size,
        tool: drawingOptions.tool,
      }
      drawPath(ctx, tempPath);
    }

    ctx.restore();
  };

  const redrawBackCanvas = () => {
    const canvas = backCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    ctx.save();
    // Use theme background color for canvas
    const canvasBackgroundColor = theme === 'dark' ? 'hsl(240 6% 10%)' : 'hsl(0 0% 100%)';
    ctx.fillStyle = canvasBackgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.translate(pan.x, pan.y);
    ctx.scale(zoom, zoom);
    
    paths.forEach(path => drawPath(ctx, path));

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
        const canvasBackgroundColor = theme === 'dark' ? 'hsl(240 6% 10%)' : 'hsl(0 0% 100%)';
        ctx.strokeStyle = canvasBackgroundColor;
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

  const resizeCanvases = () => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (backCanvas && frontCanvas) {
      const container = backCanvas.parentElement;
      if (container) {
        backCanvas.width = container.clientWidth;
        backCanvas.height = container.clientHeight;
        frontCanvas.width = container.clientWidth;
        frontCanvas.height = container.clientHeight;
      }
    }
  }

  useEffect(() => {
    resizeCanvases();
    redrawBackCanvas();
    clearFrontCanvas();
    redrawFrontCanvas();
  }, [paths, items, pan, zoom, isClient, theme, drawingOptions]);
  
  useEffect(() => {
    const handleResize = () => {
      resizeCanvases();
      redrawBackCanvas();
      redrawFrontCanvas();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [pan, zoom, paths]);

  if (!isClient) {
    return (
        <div className="absolute inset-0 h-full w-full">
            <div
                className="absolute inset-0 z-0 bg-background"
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
      className="absolute inset-0 h-full w-full touch-none"
      style={{ cursor: getToolCursor(drawingOptions.tool), background: 'hsl(var(--background))' }}
      onWheel={handleWheel}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)) 0.5px, transparent 0.5px), linear-gradient(to bottom, hsl(var(--border)) 0.5px, transparent 0.5px)",
          backgroundSize: `${40 * zoom}px ${40 * zoom}px`,
          opacity: 0.5,
        }}
      ></div>
      
      <canvas
        ref={backCanvasRef}
        className="absolute inset-0 z-0 w-full h-full"
      />
      <canvas
        ref={frontCanvasRef}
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

    