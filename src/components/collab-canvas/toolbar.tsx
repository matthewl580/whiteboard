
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
} from 'lucide-react';
import TemplateGenerator from './template-generator';
import { Popover, PopoverTrigger, PopoverContent } from '../ui/popover';
import { Slider } from '../ui/slider';
import { Button } from '../ui/button';
import { Tool, type DrawingOptions } from '@/types';
import { cn } from '@/lib/utils';
import ColorPicker from './color-picker';

type ToolbarProps = {
  onTemplateGenerated: (content: string) => void;
  drawingOptions: DrawingOptions;
  setDrawingOptions: React.Dispatch<React.SetStateAction<DrawingOptions>>;
};

export default function Toolbar({ onTemplateGenerated, drawingOptions, setDrawingOptions }: ToolbarProps) {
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

  const COLORS = ['#000000', '#FF0000', '#0000FF', '#00FF00', '#FFFF00', '#FF00FF', '#00FFFF'];
  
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
                  <ColorPicker color={color} onChange={handleColorChange} presets={COLORS.map(c => c + '80')} />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Brush Size ({size}px)</label>
                  <Slider value={[size]} onValueChange={handleSizeChange} min={10} max={50} step={1} />
                </div>
              </div>
            </PopoverContent>
          </Popover>

          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Eraser" size="lg" isActive={tool === Tool.Eraser} onClick={() => handleToolChange(Tool.Eraser)}>
              <Eraser />
            </SidebarMenuButton>
          </SidebarMenuItem>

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
          <SidebarMenuItem>
            <TemplateGenerator onTemplateGenerated={onTemplateGenerated}>
              <SidebarMenuButton tooltip="Generate with AI" size="lg">
                <Sparkles />
              </SidebarMenuButton>
            </TemplateGenerator>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Upload" size="lg">
              <Upload />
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
               <ColorPicker color={canvasColor} onChange={handleCanvasColorChange} presets={['hsl(0 0% 96.1%)', 'hsl(240 6% 10%)', '#F3E5F5', '#E3F2FD', '#E8F5E9']} />
            </PopoverContent>
          </Popover>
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
