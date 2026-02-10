'use client';

import React from 'react';
import { Icons } from './icons';

interface HeaderProps {
  isDarkMode: boolean;
  showGridLines: boolean;
  onThemeToggle: () => void;
  onGridLinesToggle: () => void;
  onDownload: () => void;
}

const { Grid, Download, Sun, Moon } = Icons;

export const Header: React.FC<HeaderProps> = ({
  isDarkMode,
  showGridLines,
  onThemeToggle,
  onGridLinesToggle,
  onDownload,
}) => {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gray-800 border-b border-gray-700 shadow-md z-10">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Grid size={20} className="text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wide text-white">Kufic Studio</h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest">Square Kufic Generator</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={onThemeToggle}
          className="p-2 rounded hover:bg-gray-700 transition text-gray-400 hover:text-white"
          title="Toggle Theme"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button
          onClick={onGridLinesToggle}
          className={`p-2 rounded hover:bg-gray-700 transition ${!showGridLines ? 'text-gray-600' : 'text-emerald-400'}`}
          title="Toggle Grid Lines"
        >
          <Grid size={20} />
        </button>
        <button
          onClick={onDownload}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg font-medium transition shadow-lg shadow-emerald-900/50 hover:shadow-emerald-500/20"
        >
          <Download size={18} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
};
