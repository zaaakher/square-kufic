import { useCallback } from 'react';

type GridData = number[][];

interface GridSize {
  rows: number;
  cols: number;
}

interface UsePaintCellConfig {
  gridSize: GridSize;
  cellSize: number;
  brushMode: 'draw' | 'erase';
  symmetry: boolean;
  gridData: GridData;
}

export const usePaintCell = (config: UsePaintCellConfig, onGridDataChange: (grid: GridData) => void) => {
  const paintCell = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>, canvasRef: HTMLCanvasElement) => {
      const { gridSize, cellSize, brushMode, symmetry, gridData } = config;

      if (!canvasRef) return;

      const rect = canvasRef.getBoundingClientRect();
      const scaleX = (gridSize.cols * cellSize) / rect.width;
      const scaleY = (gridSize.rows * cellSize) / rect.height;

      const clientX = e.clientX;
      const clientY = e.clientY;

      const x = (clientX - rect.left) * scaleX;
      const y = (clientY - rect.top) * scaleY;

      const col = Math.floor(x / cellSize);
      const row = Math.floor(y / cellSize);

      if (row >= 0 && row < gridSize.rows && col >= 0 && col < gridSize.cols) {
        const newValue = brushMode === 'draw' ? 1 : 0;

        if (gridData[row] && gridData[row][col] !== newValue) {
          const newGrid = gridData.map((r, idx) => (idx === row ? [...r] : r));
          newGrid[row][col] = newValue;

          if (symmetry) {
            const symCol = gridSize.cols - 1 - col;
            newGrid[row][symCol] = newValue;
          }

          onGridDataChange(newGrid);
        }
      }
    },
    [config]
  );

  return { paintCell };
};
