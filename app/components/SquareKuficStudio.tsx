'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Header } from './Header';
import { Canvas } from './Canvas';
import { Sidebar } from './Sidebar';
import { useCanvasRenderer } from './hooks/useCanvasRenderer';
import { usePaintCell } from './hooks/usePaintCell';
import { generateMaze, rasterizeText, resizeGrid, clearGrid } from './utils/generators';

type GridData = number[][];

interface GridSize {
  rows: number;
  cols: number;
}

export const SquareKuficStudio: React.FC = () => {
  // --- State ---
  const [gridSize, setGridSize] = useState<GridSize>({ rows: 25, cols: 25 });
  const [inputText, setInputText] = useState('الله');
  const [brushMode, setBrushMode] = useState<'draw' | 'erase'>('draw');
  const [isDrawing, setIsDrawing] = useState(false);
  const [gridData, setGridData] = useState<GridData>([]);
  const [showGridLines, setShowGridLines] = useState(false);
  const [symmetry, setSymmetry] = useState(true);
  const [boldness, setBoldness] = useState(0.3);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Config
  const cellSize = 30;
  const gridColor = isDarkMode ? '#111827' : '#FFFFFF';
  const cellColor = isDarkMode ? '#FFFFFF' : '#000000';
  const lineColor = isDarkMode ? '#374151' : '#E5E7EB';

  // Hooks
  const { renderCanvas: renderCanvasFunc } = useCanvasRenderer();
  const { paintCell } = usePaintCell(
    { gridSize, cellSize, brushMode, symmetry, gridData },
    setGridData
  );

  // --- Initialization ---
  useEffect(() => {
    if (gridData.length === 0) {
      const initialGrid: GridData = Array(gridSize.rows)
        .fill(null)
        .map(() => Array(gridSize.cols).fill(0));
      setGridData(initialGrid);
    }
  }, []);

  // --- Canvas Rendering ---
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    renderCanvasFunc(canvas, {
      cols: gridSize.cols,
      rows: gridSize.rows,
      cellSize,
      gridColor,
      cellColor,
      lineColor,
      showGridLines,
      boldness,
      gridData,
    });
  }, [renderCanvasFunc, gridSize, cellSize, gridColor, cellColor, lineColor, showGridLines, boldness, gridData]);

  // --- Interaction Logic ---
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    if (canvasRef.current) {
      paintCell(e, canvasRef.current);
    }
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isDrawing && canvasRef.current) {
      paintCell(e, canvasRef.current);
    }
  };

  // --- Generators ---
  const handleGenerateMaze = () => {
    setGridData(generateMaze(gridSize, symmetry));
  };

  const handleRasterizeText = () => {
    setGridData(rasterizeText(inputText, gridSize));
  };

  const handleResize = (dRow: number, dCol: number) => {
    const newRows = Math.max(10, gridSize.rows + dRow);
    const newCols = Math.max(10, gridSize.cols + dCol);

    setGridSize({ rows: newRows, cols: newCols });
    setGridData((prev) => resizeGrid(prev, newRows, newCols));
  };

  const handleClearGrid = () => {
    setGridData(clearGrid(gridSize));
  };

  const handleDownloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `kufic-art.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100 font-sans overflow-hidden select-none">
      <Header
        isDarkMode={isDarkMode}
        showGridLines={showGridLines}
        onThemeToggle={() => setIsDarkMode(!isDarkMode)}
        onGridLinesToggle={() => setShowGridLines(!showGridLines)}
        onDownload={handleDownloadImage}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          gridSize={gridSize}
          inputText={inputText}
          brushMode={brushMode}
          symmetry={symmetry}
          boldness={boldness}
          onTextChange={setInputText}
          onBrushModeChange={setBrushMode}
          onSymmetryToggle={() => setSymmetry(!symmetry)}
          onBoldnessChange={setBoldness}
          onGenerateMaze={handleGenerateMaze}
          onRasterizeText={handleRasterizeText}
          onResize={handleResize}
          onClearGrid={handleClearGrid}
        />

        <Canvas
          ref={canvasRef}
          width={gridSize.cols * cellSize}
          height={gridSize.rows * cellSize}
          brushMode={brushMode}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        />
      </div>

      {/* Font Loader Hack */}
      <div style={{ opacity: 0, position: 'absolute', pointerEvents: 'none', fontFamily: '"Changa", sans-serif' }}>
        Font Loader Check
      </div>
    </div>
  );
};
