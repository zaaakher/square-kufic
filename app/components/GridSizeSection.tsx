'use client';

import React from 'react';
import { Icons } from './icons';

interface GridSize {
  rows: number;
  cols: number;
}

interface GridSizeSectionProps {
  gridSize: GridSize;
  onResize: (dRow: number, dCol: number) => void;
}

const { Maximize, Minus, Plus } = Icons;

export const GridSizeSection: React.FC<GridSizeSectionProps> = ({ gridSize, onResize }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-gray-400">
        <Maximize size={16} />
        <h2 className="text-xs font-bold uppercase tracking-wider">Grid Size</h2>
      </div>

      <div className="flex items-center justify-between bg-gray-900 p-2 rounded-lg border border-gray-700">
        <span className="text-xs text-gray-400 ml-2">Columns</span>
        <div className="flex items-center space-x-1">
          <button onClick={() => onResize(0, -1)} className="p-1 hover:text-emerald-400 hover:bg-gray-800 rounded">
            <Minus size={14} />
          </button>
          <span className="text-sm font-mono w-8 text-center">{gridSize.cols}</span>
          <button onClick={() => onResize(0, 1)} className="p-1 hover:text-emerald-400 hover:bg-gray-800 rounded">
            <Plus size={14} />
          </button>
        </div>
      </div>
      <div className="flex items-center justify-between bg-gray-900 p-2 rounded-lg border border-gray-700">
        <span className="text-xs text-gray-400 ml-2">Rows</span>
        <div className="flex items-center space-x-1">
          <button onClick={() => onResize(-1, 0)} className="p-1 hover:text-emerald-400 hover:bg-gray-800 rounded">
            <Minus size={14} />
          </button>
          <span className="text-sm font-mono w-8 text-center">{gridSize.rows}</span>
          <button onClick={() => onResize(1, 0)} className="p-1 hover:text-emerald-400 hover:bg-gray-800 rounded">
            <Plus size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
