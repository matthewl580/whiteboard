export type CanvasItem = {
  id: string;
  type: "sticky-note" | "template";
  content: string;
  position: { x: number; y: number };
  color: string;
  title: string;
};
