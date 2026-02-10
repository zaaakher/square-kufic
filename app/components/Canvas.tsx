'use client';

import React, { ForwardedRef, forwardRef } from 'react';

interface CanvasProps {
  width: number;
  height: number;
  brushMode: 'draw' | 'erase';
  onPointerDown: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLCanvasElement>) => void;
  onPointerUp: () => void;
  onPointerLeave: () => void;
}

export const Canvas = forwardRef<HTMLCanvasElement, CanvasProps>(
  (
    { width, height, brushMode, onPointerDown, onPointerMove, onPointerUp, onPointerLeave },
    ref: ForwardedRef<HTMLCanvasElement>
  ) => {
    return (
      <div
        className="flex-1 bg-gray-950 overflow-auto flex items-center justify-center relative pattern-grid"
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerLeave}
      >
        <canvas
          ref={ref}
          width={width}
          height={height}
          className="shadow-2xl shadow-black border-4 border-gray-800 rounded-sm touch-none"
          style={{ cursor: brushMode === 'draw' ? 'crosshair' : 'not-allowed' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
        />
      </div>
    );
  }
);

Canvas.displayName = 'Canvas';
