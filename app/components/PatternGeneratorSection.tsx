'use client';

import React from 'react';
import { Icons } from './icons';

interface PatternGeneratorProps {
  symmetry: boolean;
  boldness: number;
  onSymmetryToggle: () => void;
  onBoldnessChange: (value: number) => void;
  onGenerateMaze: () => void;
}

const { Dices, RefreshCw } = Icons;

export const PatternGeneratorSection: React.FC<PatternGeneratorProps> = ({
  symmetry,
  boldness,
  onSymmetryToggle,
  onBoldnessChange,
  onGenerateMaze,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-emerald-400">
        <Dices size={16} />
        <h2 className="text-xs font-bold uppercase tracking-wider">Pattern Generator</h2>
      </div>

      <div className="bg-gray-900 p-4 rounded-lg border border-gray-700 space-y-4">
        <p className="text-[11px] text-gray-400 leading-relaxed">
          Generates a dense, maze-like pattern. Use "Line Thickness" to adjust the weight of the black strokes.
        </p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-300">Symmetry</span>
          <button
            onClick={onSymmetryToggle}
            className={`w-10 h-5 rounded-full relative transition ${symmetry ? 'bg-emerald-600' : 'bg-gray-700'}`}
          >
            <div
              className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all duration-200 ${
                symmetry ? 'left-6' : 'left-1'
              }`}
            ></div>
          </button>
        </div>

        {/* Thickness / Boldness Control */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>Line Thickness</span>
          </div>
          <input
            type="range"
            min="0"
            max="0.45"
            step="0.01"
            value={boldness}
            onChange={(e) => onBoldnessChange(parseFloat(e.target.value))}
            className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        <button
          onClick={onGenerateMaze}
          className="w-full flex items-center justify-center space-x-2 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/50 text-emerald-400 py-3 rounded-lg transition group"
        >
          <RefreshCw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          <span className="font-medium">Generate Design</span>
        </button>
      </div>
    </div>
  );
};
