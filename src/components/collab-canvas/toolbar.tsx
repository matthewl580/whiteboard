import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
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
} from "lucide-react";
import TemplateGenerator from "./template-generator";

type ToolbarProps = {
  onTemplateGenerated: (content: string) => void;
};

export default function Toolbar({ onTemplateGenerated }: ToolbarProps) {
  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left">
      <SidebarContent className="p-2 flex-1">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Pen" size="lg">
              <PenLine />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Highlighter" size="lg">
              <Highlighter />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Eraser" size="lg">
              <Eraser />
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarSeparator className="my-2" />

          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Rectangle" size="lg">
              <RectangleHorizontal />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Circle" size="lg">
              <Circle />
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Diamond" size="lg">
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
