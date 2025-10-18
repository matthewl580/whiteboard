
"use client"

import { cn } from "@/lib/utils";

type ColorPickerProps = {
    color: string;
    onChange: (color: string) => void;
    presets?: string[];
    className?: string;
};

export default function ColorPicker({ color, onChange, presets, className }: ColorPickerProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <div className="w-8 h-8 rounded-md border relative">
            <div className="w-full h-full rounded-md" style={{ backgroundColor: color }} />
            <input
                type="color"
                value={color}
                onChange={(e) => onChange(e.target.value)}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
        </div>
        {presets && (
            <div className="grid grid-cols-7 gap-1">
            {presets.map((presetColor) => (
                <button
                key={presetColor}
                className={cn(
                    "w-5 h-5 rounded-full border",
                    presetColor.toLowerCase() === color.toLowerCase() && "ring-2 ring-ring ring-offset-2 ring-offset-background"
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
