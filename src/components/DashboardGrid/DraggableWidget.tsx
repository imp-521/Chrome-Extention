"use client";

import { useDraggable } from "@dnd-kit/react";
import type { ReactNode } from "react";

type DraggableWidgetProps = {
  id: string;
  children: ReactNode;
  disabled?: boolean;
};

const DraggableWidget = ({
  id,
  children,
  disabled = false,
}: DraggableWidgetProps) => {
  const { ref, handleRef, isDragging } = useDraggable({
    id,
    disabled,
  });

  return (
    <div
      ref={ref}
      className={`relative h-full w-full ${
        isDragging ? "opacity-60" : ""
      }`}
    >
      <button
        ref={handleRef}
        type="button"
        aria-label="Drag widget"
        className="absolute left-2 top-2 z-20 cursor-grab"
      >
        ⠿
      </button>

      {children}
    </div>
  );
};

export default DraggableWidget;