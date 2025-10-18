
"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-4 md:px-6 z-20 relative">
      <div className="flex items-center gap-4">
        <h1 className="font-headline text-xl font-semibold tracking-tight">
          CollabCanvas
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <Dialog>
          <DialogTrigger asChild>
            <Button>Share</Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Share Whiteboard</DialogTitle>
              <DialogDescription>
                Anyone with the link can view and edit this board.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-center space-x-2">
              <div className="grid flex-1 gap-2">
                <Label htmlFor="link" className="sr-only">
                  Link
                </Label>
                <Input
                  id="link"
                  defaultValue="https://collabcanvas.com/boards/sh4re-l1nk-h4sh"
                  readOnly
                />
              </div>
              <Button type="submit" size="sm" className="px-3">
                <span className="sr-only">Copy</span>
                <Link className="h-4 w-4" />
              </Button>
            </div>
             <DialogFooter className="sm:justify-start pt-4">
              <p className="text-sm text-muted-foreground">Or invite by email</p>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
}
