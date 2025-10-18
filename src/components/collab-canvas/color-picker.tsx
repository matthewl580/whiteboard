
"use client"

import { cn } from "@/lib/utils";
import { Input } from "../ui/input";

type ColorPickerProps = {
    color: string;
    onChange: (color: string) => void;
    presets?: string[];
    className?: string;
};

export default function ColorPicker({ color, onChange, presets, className }: ColorPickerProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md border" style={{ backgroundColor: color }} />
            <Input value={color} onChange={(e) => onChange(e.target.value)} className="flex-1" />
        </div>
        {presets && (
            <div className="grid grid-cols-7 gap-2">
            {presets.map((presetColor) => (
                <button
                key={presetColor}
                className={cn(
                    "w-full h-6 rounded-md border",
                    presetColor === color && "ring-2 ring-ring ring-offset-2"
                )}
                style={{ backgroundColor: presetColor }}
                onClick={() => onChange(presetColor)}
                />
            ))}
            </div>
        )}
    </div>
  )
}
