type GridData = number[][];

interface GridSize {
  rows: number;
  cols: number;
}

export const generateMaze = (gridSize: GridSize, symmetry: boolean): GridData => {
  // Start with a blank grid
  const newGrid: GridData = Array(gridSize.rows)
    .fill(null)
    .map(() => Array(gridSize.cols).fill(0));
  const stack: Array<{ r: number; c: number }> = [];

  // Start inside borders
  const startR = 1;
  const startC = 1;

  if (startR >= gridSize.rows || startC >= gridSize.cols) return newGrid;

  const mark = (r: number, c: number, val: number) => {
    if (newGrid[r] !== undefined && newGrid[r][c] !== undefined) {
      newGrid[r][c] = val;
      if (symmetry) {
        const symC = gridSize.cols - 1 - c;
        if (newGrid[r][symC] !== undefined) newGrid[r][symC] = val;
      }
    }
  };

  mark(startR, startC, 1);
  stack.push({ r: startR, c: startC });

  const dirs = [{ dr: -2, dc: 0 }, { dr: 2, dc: 0 }, { dr: 0, dc: -2 }, { dr: 0, dc: 2 }];

  while (stack.length > 0) {
    const current = stack[stack.length - 1];

    // Shuffle neighbors
    const shuffled = [...dirs].sort(() => Math.random() - 0.5);
    let moved = false;

    for (let d of shuffled) {
      const nr = current.r + d.dr;
      const nc = current.c + d.dc;
      const mr = current.r + d.dr / 2; // mid point
      const mc = current.c + d.dc / 2;

      // Check bounds (leaving 1px border)
      if (nr > 0 && nr < gridSize.rows - 1 && nc > 0 && nc < gridSize.cols - 1) {
        // If unvisited
        if (newGrid[nr][nc] === 0) {
          mark(mr, mc, 1); // Carve path (wall)
          mark(nr, nc, 1); // Carve target

          stack.push({ r: nr, c: nc });
          moved = true;
          break;
        }
      }
    }

    if (!moved) {
      stack.pop();
    }
  }

  return newGrid;
};

export const rasterizeText = (text: string, gridSize: GridSize): GridData => {
  if (!text) return Array(gridSize.rows)
    .fill(null)
    .map(() => Array(gridSize.cols).fill(0));

  const tempCanvas = document.createElement('canvas');
  const ctx = tempCanvas.getContext('2d');
  if (!ctx)
    return Array(gridSize.rows)
      .fill(null)
      .map(() => Array(gridSize.cols).fill(0));

  const width = gridSize.cols;
  const height = gridSize.rows;

  tempCanvas.width = width;
  tempCanvas.height = height;

  // Fill "Background" (as black) for checking logic
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, width, height);

  const fontSize = Math.floor(gridSize.rows * 0.75);
  ctx.font = `900 ${fontSize}px "Changa", "Arial Black", sans-serif`;
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillText(text, width / 2, height / 2 + fontSize * 0.1);

  const imageData = ctx.getImageData(0, 0, width, height);
  const pixels = imageData.data;
  const newGrid: GridData = Array(gridSize.rows)
    .fill(null)
    .map(() => Array(gridSize.cols).fill(0));

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = (y * width + x) * 4;
      if (pixels[index] > 128) {
        newGrid[y][x] = 1;
      }
    }
  }

  return newGrid;
};

export const resizeGrid = (gridData: GridData, newRows: number, newCols: number): GridData => {
  return Array(newRows)
    .fill(null)
    .map((_, r) => {
      return Array(newCols)
        .fill(null)
        .map((_, c) => {
          // Copy existing data if within bounds
          return r < gridData.length && gridData[r] && c < gridData[r].length ? gridData[r][c] : 0;
        });
    });
};

export const clearGrid = (gridSize: GridSize): GridData => {
  return Array(gridSize.rows)
    .fill(null)
    .map(() => Array(gridSize.cols).fill(0));
};
