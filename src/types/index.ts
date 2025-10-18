

export type CanvasItem = {
  id: string;
  type: "sticky-note" | "template";
  content: string;
  position: { x: number; y: number };
  color: string;
  title: string;
};

export enum Tool {
    Pen = "pen",
    Highlighter = "highlighter",
    Eraser = "eraser",
    Rectangle = "rectangle",
    Circle = "circle",
    Diamond = "diamond",
    Move = "move",
    Select = "select",
}

export type DrawingOptions = {
    tool: Tool;
    color: string;
    size: number;
    canvasColor: string;
}

export type CanvasPath = {
    id: string;
    points: number[];
    color: string;
    size: number;
    tool: Tool;
}
