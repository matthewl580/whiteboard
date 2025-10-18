"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Paintbrush, Trash2 } from "lucide-react";
import type { CanvasItem } from "@/types";

type CanvasProps = {
  items: CanvasItem[];
};

export default function Canvas({ items }: CanvasProps) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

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
    <div className="relative h-[200vh] w-[200vw] p-8">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--border)) 0.5px, transparent 0.5px), linear-gradient(to bottom, hsl(var(--border)) 0.5px, transparent 0.5px)",
          backgroundSize: "40px 40px",
        }}
      ></div>

      {items.map((item) => (
        <div
          key={item.id}
          className="absolute group"
          style={{ left: item.position.x, top: item.position.y, zIndex: 1 }}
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
  );
}
