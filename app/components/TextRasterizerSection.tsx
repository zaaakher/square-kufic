'use client';

import React from 'react';
import { Icons } from './icons';

interface TextRasterizerSectionProps {
  inputText: string;
  onTextChange: (text: string) => void;
  onRasterizeText: () => void;
}

const { Type } = Icons;

export const TextRasterizerSection: React.FC<TextRasterizerSectionProps> = ({
  inputText,
  onTextChange,
  onRasterizeText,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 text-gray-400">
        <Type size={16} />
        <h2 className="text-xs font-bold uppercase tracking-wider">Text Draft</h2>
      </div>

      <div className="space-y-3">
        <input
          type="text"
          value={inputText}
          onChange={(e) => onTextChange(e.target.value)}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-right text-lg text-white focus:border-emerald-500 outline-none transition"
          dir="rtl"
          placeholder="Type Arabic..."
        />
        <button
          onClick={onRasterizeText}
          className="w-full flex items-center justify-center space-x-2 bg-gray-700 hover:bg-gray-600 border border-gray-600 hover:border-emerald-500/50 text-gray-200 py-2 rounded-lg transition text-xs"
        >
          <span>Rasterize Text</span>
        </button>
      </div>
    </div>
  );
};
