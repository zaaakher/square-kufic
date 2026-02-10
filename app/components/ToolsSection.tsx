'use client';

import React from 'react';
import { Icons } from './icons';

interface ToolsSectionProps {
  brushMode: 'draw' | 'erase';
  onBrushModeChange: (mode: 'draw' | 'erase') => void;
  onClearGrid: () => void;
}

const { Trash2 } = Icons;

export const ToolsSection: React.FC<ToolsSectionProps> = ({ brushMode, onBrushModeChange, onClearGrid }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Manual Edit</h2>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => onBrushModeChange('draw')}
          className={`flex flex-col items-center justify-center p-3 rounded-lg border transition ${
            brushMode === 'draw'
              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]'
              : 'bg-gray-700 border-transparent hover:bg-gray-600'
          }`}
        >
          <span className="text-xs font-bold">DRAW</span>
        </button>
        <button
          onClick={() => onBrushModeChange('erase')}
          className={`flex flex-col items-center justify-center p-3 rounded-lg border transition ${
            brushMode === 'erase'
              ? 'bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              : 'bg-gray-700 border-transparent hover:bg-gray-600'
          }`}
        >
          <span className="text-xs font-bold">ERASE</span>
        </button>
      </div>
      <button
        onClick={onClearGrid}
        className="w-full flex items-center justify-center space-x-2 bg-red-900/20 hover:bg-red-900/40 text-red-400 py-3 rounded-lg transition border border-red-500/20"
      >
        <Trash2 size={16} />
        <span>Clear All</span>
      </button>
    </div>
  );
};
