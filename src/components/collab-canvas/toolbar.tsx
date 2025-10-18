
'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  PenLine,
  Highlighter,
  Eraser,
  RectangleHorizontal,
  Circle,
  Diamond,
  StickyNote,
  Upload,
  MessageSquare,
  Video,
  Sparkles,
  Download,
  FolderSync,
  HelpCircle,
  Trash2,
} from 'lucide-react';
import TemplateGenerator from './template-generator';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Slider } from '../ui/slider';
import { Tool, type DrawingOptions } from '@/types';
import ColorPicker from './color-picker';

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
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarContent className="p-2 flex-1">
        <SidebarMenu>
          <Popover>
            <PopoverTrigger asChild>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Pen" size="lg" isActive={tool === Tool.Pen} onClick={() => handleToolChange(Tool.Pen)}>
                  <PenLine />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </PopoverTrigger>
            <PopoverContent side="right" className="w-64 p-4">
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
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Highlighter" size="lg" isActive={tool === Tool.Highlighter} onClick={() => handleToolChange(Tool.Highlighter)}>
                  <Highlighter />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </PopoverTrigger>
            <PopoverContent side="right" className="w-64 p-4">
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
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Eraser" size="lg" isActive={tool === Tool.Eraser} onClick={() => handleToolChange(Tool.Eraser)}>
                  <Eraser />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </PopoverTrigger>
            <PopoverContent side="right" className="w-64 p-4">
              <h4 className="text-sm font-medium mb-2">Eraser Size ({size}px)</h4>
              <Slider value={[size]} onValueChange={handleSizeChange} min={10} max={100} step={1} />
            </PopoverContent>
          </Popover>

          <SidebarSeparator className="my-2" />

          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Rectangle" size="lg" isActive={tool === Tool.Rectangle} onClick={() => handleToolChange(Tool.Rectangle)}>
              <RectangleHorizontal />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Circle" size="lg" isActive={tool === Tool.Circle} onClick={() => handleToolChange(Tool.Circle)}>
              <Circle />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Diamond" size="lg" isActive={tool === Tool.Diamond} onClick={() => handleToolChange(Tool.Diamond)}>
              <Diamond />
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarSeparator className="my-2" />

          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Sticky Note" size="lg">
              <StickyNote />
            </SidebarMenuButton>
          </SidebarMenuItem>
          
          <SidebarSeparator className="my-2" />

          <TemplateGenerator>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Generate with AI" size="lg">
                <Sparkles />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </TemplateGenerator>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Upload" size="lg">
              <Upload />
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarSeparator className="my-2" />
          
           <SidebarMenuItem>
            <SidebarMenuButton tooltip="Clear Canvas" size="lg" onClick={onClearCanvas}>
              <Trash2 />
            </SidebarMenuButton>
          </SidebarMenuItem>

        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2">
        <SidebarMenu>
          <Popover>
            <PopoverTrigger asChild>
                <SidebarMenuItem>
                    <SidebarMenuButton tooltip="Canvas Color" size="lg">
                        <div className="w-6 h-6 rounded-full border border-muted-foreground" style={{backgroundColor: canvasColor}}></div>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </PopoverTrigger>
            <PopoverContent side="right" className="w-64 p-4">
              <h4 className="text-sm font-medium mb-2">Canvas Color</h4>
               <ColorPicker color={canvasColor} onChange={handleCanvasColorChange} presets={['hsl(0 0% 100%)', 'hsl(240 6% 10%)', '#F3E5F5', '#E3F2FD', '#E8F5E9']} />
            </PopoverContent>
          </Popover>
          <SidebarSeparator className="my-2" />
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Chat" size="lg">
              <MessageSquare />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Video Call" size="lg">
              <Video />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarSeparator className="my-2" />
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Export" size="lg">
              <Download />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Cloud Sync" size="lg">
              <FolderSync />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarSeparator className="my-2" />
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Help" size="lg">
              <HelpCircle />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
