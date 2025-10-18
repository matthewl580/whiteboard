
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
  Paintbrush,
  Palette,
  Move,
  MousePointer,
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

const COLORS = ['#000000', '#ef4444', '#3b82f6', '#22c55e', '#f97316', '#a855f7', '#06b6d4'];
const HIGHLIGHTER_COLORS = ['#fef08a', '#c4b5fd', '#bfdbfe', '#a7f3d0', '#fed7aa', '#f5d0fe', '#a5f3fc'];
const CANVAS_COLORS = ['hsl(0 0% 100%)', 'hsl(240 6% 10%)', '#F3E5F5', '#E3F2FD', '#E8F5E9'];

export default function Toolbar({ drawingOptions, setDrawingOptions, onClearCanvas }: ToolbarProps) {
  const { tool, size, color, canvasColor } = drawingOptions;

  const handleToolChange = (newTool: Tool) => {
    setDrawingOptions(prev => ({ ...prev, tool: newTool }));
  };

  const handleSizeChange = (newSize: number) => {
    setDrawingOptions(prev => ({ ...prev, size: newSize }));
  };

  const handleColorChange = (newColor: string) => {
    setDrawingOptions(prev => ({ ...prev, color: newColor }));
  };
  
  const handleCanvasColorChange = (newColor: string) => {
    setDrawingOptions(prev => ({ ...prev, canvasColor: newColor }));
  };

  const isShapeTool = tool === Tool.Rectangle || tool === Tool.Circle || tool === Tool.Diamond;
  const isPenTool = tool === Tool.Pen || tool === Tool.Highlighter;
  const isEraser = tool === Tool.Eraser;
  const isMoveOrSelect = tool === Tool.Move || tool === Tool.Select;

  const showOptionsBar = isPenTool || isShapeTool || isEraser;

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2">
       {/* Options Bar */}
      {showOptionsBar && (
        <div className="flex items-center gap-4 p-2 rounded-lg bg-card border shadow-lg animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
           { (isPenTool || isShapeTool) && (
              <>
                 <div className='flex items-center gap-2'>
                    <Palette className='w-5 h-5 text-muted-foreground'/>
                    <ColorPicker
                      color={color}
                      onChange={handleColorChange}
                      presets={tool === Tool.Highlighter ? HIGHLIGHTER_COLORS : COLORS}
                      className="w-48"
                    />
                 </div>
                 <Separator orientation="vertical" className="h-8" />
              </>
            )}

            {(isPenTool || isShapeTool || isEraser) && (
               <div className='flex items-center gap-2'>
                  <Paintbrush className='w-5 h-5 text-muted-foreground' />
                  <div className='flex flex-col w-48'>
                      <Slider
                        value={[size]}
                        onValueChange={(newSize) => handleSizeChange(newSize[0])}
                        min={isPenTool || isEraser ? 10 : 1}
                        max={isEraser ? 100 : 50}
                        step={1}
                      />
                      <span className='text-xs text-muted-foreground text-center mt-1'>{size}px</span>
                  </div>
               </div>
            )}
        </div>
      )}

      {/* Main Toolbar */}
      <TooltipProvider>
        <div className="flex items-center gap-1 p-2 rounded-lg bg-card border shadow-lg">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Select)} className={tool === Tool.Select ? 'bg-accent' : ''}>
                  <MousePointer />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Select</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Move)} className={tool === Tool.Move ? 'bg-accent' : ''}>
                  <Move />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Move</TooltipContent>
            </Tooltip>
            
            <Separator orientation="vertical" className="h-6" />

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Pen)} className={tool === Tool.Pen ? 'bg-accent' : ''}>
                  <PenLine />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Pen</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Highlighter)} className={tool === Tool.Highlighter ? 'bg-accent' : ''}>
                  <Highlighter />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Highlighter</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => handleToolChange(Tool.Eraser)} className={tool === Tool.Eraser ? 'bg-accent' : ''}>
                  <Eraser />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Eraser</TooltipContent>
            </Tooltip>
          
          <Separator orientation="vertical" className="h-6" />

          <div className="flex items-center gap-1">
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
          
          <Separator orientation="vertical" className="h-6" />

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
                  <ColorPicker color={canvasColor} onChange={handleCanvasColorChange} presets={CANVAS_COLORS} />
                </PopoverContent>
              </Popover>
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}
