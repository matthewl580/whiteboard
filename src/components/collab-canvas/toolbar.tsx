
'use client';

import {
  PenLine,
  Highlighter,
  Eraser,
  RectangleHorizontal,
  Circle,
  Diamond,
  Upload,
  Sparkles,
  Trash2,
} from 'lucide-react';
import TemplateGenerator from './template-generator';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Slider } from '../ui/slider';
import { Tool, type DrawingOptions } from '@/types';
import ColorPicker from './color-picker';
import { Separator } from '../ui/separator';
import { Button } from '../ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

type ToolbarProps = {
  drawingOptions: DrawingOptions;
  setDrawingOptions: React.Dispatch<React.SetStateAction<DrawingOptions>>;
  onClearCanvas: () => void;
};

export default function Toolbar({ drawingOptions, setDrawingOptions, onClearCanvas }: ToolbarProps) {
  const { tool, size, color, canvasColor } = drawingOptions;

  const handleToolChange = (newTool: Tool) => {
    setDrawingOptions(prev => ({ ...prev, tool: newTool }));
  };

  const handleSizeChange = (newSize: number[]) => {
    setDrawingOptions(prev => ({ ...prev, size: newSize[0] }));
  };

  const handleColorChange = (newColor: string) => {
    setDrawingOptions(prev => ({ ...prev, color: newColor }));
  };
  
  const handleCanvasColorChange = (newColor: string) => {
    setDrawingOptions(prev => ({ ...prev, canvasColor: newColor }));
  };

  const COLORS = ['#000000', '#ef4444', '#3b82f6', '#22c55e', '#f97316', '#a855f7', '#06b6d4'];
  const HIGHLIGHTER_COLORS = ['#fef08a', '#c4b5fd', '#bfdbfe', '#a7f3d0', '#fed7aa', '#f5d0fe', '#a5f3fc'];

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50">
      <TooltipProvider>
      <div className="flex items-center gap-2 p-2 rounded-lg bg-card border shadow-lg">
          {/* Drawing Tools Group */}
          <div className="flex items-center gap-1">
            <Popover>
              <PopoverTrigger asChild>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Pen)} className={tool === Tool.Pen ? 'bg-accent' : ''}>
                      <PenLine />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Pen</TooltipContent>
                </Tooltip>
              </PopoverTrigger>
              <PopoverContent side="top" className="w-64 p-4">
                <h4 className="text-sm font-medium mb-2">Pen Options</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Color</label>
                    <ColorPicker color={color} onChange={handleColorChange} presets={COLORS} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Brush Size ({size}px)</label>
                    <Slider value={[size]} onValueChange={handleSizeChange} min={1} max={50} step={1} />
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                 <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Highlighter)} className={tool === Tool.Highlighter ? 'bg-accent' : ''}>
                      <Highlighter />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Highlighter</TooltipContent>
                </Tooltip>
              </PopoverTrigger>
              <PopoverContent side="top" className="w-64 p-4">
                <h4 className="text-sm font-medium mb-2">Highlighter Options</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Color</label>
                    <ColorPicker color={color} onChange={handleColorChange} presets={HIGHLIGHTER_COLORS} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Brush Size ({size}px)</label>
                    <Slider value={[size]} onValueChange={handleSizeChange} min={10} max={50} step={1} />
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Eraser)} className={tool === Tool.Eraser ? 'bg-accent' : ''}>
                      <Eraser />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Eraser</TooltipContent>
                </Tooltip>
              </PopoverTrigger>
              <PopoverContent side="top" className="w-64 p-4">
                <h4 className="text-sm font-medium mb-2">Eraser Size ({size}px)</h4>
                <Slider value={[size]} onValueChange={handleSizeChange} min={10} max={100} step={1} />
              </PopoverContent>
            </Popover>
          </div>

          <Separator orientation="vertical" className="h-6" />

          {/* Shape Tools Group */}
          <div className="flex items-center gap-1">
             <Popover>
              <PopoverTrigger asChild>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Rectangle)} className={tool === Tool.Rectangle || tool === Tool.Circle || tool === Tool.Diamond ? 'bg-accent' : ''}>
                      <RectangleHorizontal />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Shapes</TooltipContent>
                </Tooltip>
              </PopoverTrigger>
               <PopoverContent side="top" className="w-64 p-4">
                <h4 className="text-sm font-medium mb-2">Shape Options</h4>
                 <div className="flex items-center gap-1 mb-4">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Rectangle)} className={tool === Tool.Rectangle ? 'bg-accent' : ''}>
                          <RectangleHorizontal />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Rectangle</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Circle)} className={tool === Tool.Circle ? 'bg-accent' : ''}>
                          <Circle />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Circle</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Diamond)} className={tool === Tool.Diamond ? 'bg-accent' : ''}>
                          <Diamond />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Diamond</TooltipContent>
                    </Tooltip>
                  </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-muted-foreground">Color</label>
                    <ColorPicker color={color} onChange={handleColorChange} presets={COLORS} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground">Stroke Width ({size}px)</label>
                    <Slider value={[size]} onValueChange={handleSizeChange} min={1} max={50} step={1} />
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
          
          <Separator orientation="vertical" className="h-6" />

          {/* Other Tools Group */}
          <div className="flex items-center gap-1">
            <TemplateGenerator>
              <Tooltip>
                <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Sparkles />
                    </Button>
                </TooltipTrigger>
                <TooltipContent>Generate with AI</TooltipContent>
              </Tooltip>
            </TemplateGenerator>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Upload />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Upload</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={onClearCanvas}>
                  <Trash2 />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear Canvas</TooltipContent>
            </Tooltip>
             <Popover>
                <PopoverTrigger asChild>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="ghost" size="icon">
                          <div className="w-6 h-6 rounded-full border border-muted-foreground" style={{backgroundColor: canvasColor}}></div>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>Canvas Color</TooltipContent>
                  </Tooltip>
                </PopoverTrigger>
                <PopoverContent side="top" className="w-64 p-4">
                  <h4 className="text-sm font-medium mb-2">Canvas Color</h4>
                  <ColorPicker color={canvasColor} onChange={handleCanvasColorChange} presets={['hsl(0 0% 100%)', 'hsl(240 6% 10%)', '#F3E5F5', '#E3F2FD', '#E8F5E9']} />
                </PopoverContent>
              </Popover>
          </div>
      </div>
    </TooltipProvider>
    </div>
  );
}

    