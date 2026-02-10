import { useCallback } from 'react';

interface CanvasConfig {
  cols: number;
  rows: number;
  cellSize: number;
  gridColor: string;
  cellColor: string;
  lineColor: string;
  showGridLines: boolean;
  boldness: number;
  gridData: number[][];
}

export const useCanvasRenderer = () => {
  const renderCanvas = useCallback((canvas: HTMLCanvasElement, config: CanvasConfig) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { cols, rows, cellSize, gridColor, cellColor, lineColor, showGridLines, boldness, gridData } = config;
    const width = cols * cellSize;
    const height = rows * cellSize;

    // 1. Clear & Background
    ctx.fillStyle = gridColor;
    ctx.fillRect(0, 0, width, height);

    // 2. Draw Active Cells with "Bleed" (Boldness)
    ctx.fillStyle = cellColor;
    const bleed = cellSize * boldness;

    gridData.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell === 1) {
          ctx.fillRect(c * cellSize - bleed, r * cellSize - bleed, cellSize + bleed * 2, cellSize + bleed * 2);
        }
      });
    });

    // 3. Draw Grid Lines (Only if requested)
    if (showGridLines) {
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();

      // Verticals
      for (let c = 0; c <= cols; c++) {
        ctx.moveTo(c * cellSize, 0);
        ctx.lineTo(c * cellSize, height);
      }
      // Horizontals
      for (let r = 0; r <= rows; r++) {
        ctx.moveTo(0, r * cellSize);
        ctx.lineTo(width, r * cellSize);
      }
      ctx.stroke();
    }
  }, []);

  return { renderCanvas };
};
