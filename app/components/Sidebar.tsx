'use client';

import React from 'react';
import { PatternGeneratorSection } from './PatternGeneratorSection';
import { TextRasterizerSection } from './TextRasterizerSection';
import { GridSizeSection } from './GridSizeSection';
import { ToolsSection } from './ToolsSection';

interface GridSize {
  rows: number;
  cols: number;
}

interface SidebarProps {
  gridSize: GridSize;
  inputText: string;
  brushMode: 'draw' | 'erase';
  symmetry: boolean;
  boldness: number;
  onTextChange: (text: string) => void;
  onBrushModeChange: (mode: 'draw' | 'erase') => void;
  onSymmetryToggle: () => void;
  onBoldnessChange: (value: number) => void;
  onGenerateMaze: () => void;
  onRasterizeText: () => void;
  onResize: (dRow: number, dCol: number) => void;
  onClearGrid: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  gridSize,
  inputText,
  brushMode,
  symmetry,
  boldness,
  onTextChange,
  onBrushModeChange,
  onSymmetryToggle,
  onBoldnessChange,
  onGenerateMaze,
  onRasterizeText,
  onResize,
  onClearGrid,
}) => {
  return (
    <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col z-20 shadow-xl h-full overflow-y-auto custom-scrollbar">
      <div className="p-5 space-y-8">
        <PatternGeneratorSection
          symmetry={symmetry}
          boldness={boldness}
          onSymmetryToggle={onSymmetryToggle}
          onBoldnessChange={onBoldnessChange}
          onGenerateMaze={onGenerateMaze}
        />

        <div className="w-full h-px bg-gray-700"></div>

        <TextRasterizerSection inputText={inputText} onTextChange={onTextChange} onRasterizeText={onRasterizeText} />

        <div className="w-full h-px bg-gray-700"></div>

        <GridSizeSection gridSize={gridSize} onResize={onResize} />

        <ToolsSection brushMode={brushMode} onBrushModeChange={onBrushModeChange} onClearGrid={onClearGrid} />
      </div>
    </div>
  );
};
