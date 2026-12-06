/**
 * Generates an SVG string or matrix representation for a QR-code style digital pass.
 * Uses a deterministic hash matrix with standard QR finder patterns at the three corners.
 */

export function generateQrMatrix(data: string, size = 25): boolean[][] {
  const matrix: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  // Helper to draw a finder pattern (7x7) at (r, c)
  const drawFinder = (row: number, col: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[row + r][col + c] = isBorder || isCenter;
      }
    }
    // Add white separator around finder patterns
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const targetR = row + r;
        const targetC = col + c;
        if (
          targetR >= 0 &&
          targetR < size &&
          targetC >= 0 &&
          targetC < size &&
          !(r >= 0 && r < 7 && c >= 0 && c < 7)
        ) {
          matrix[targetR][targetC] = false;
        }
      }
    }
  };

  // Draw 3 corner finder patterns
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing lines
  for (let i = 8; i < size - 8; i++) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  // Populate remaining matrix with deterministic pseudorandom data based on hash of `data`
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    hash = (hash * 31 + data.charCodeAt(i)) >>> 0;
  }

  let lcg = hash;
  const nextRand = () => {
    lcg = (lcg * 1664525 + 1013904223) >>> 0;
    return lcg / 4294967296;
  };

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      // Avoid overwriting finder patterns
      const inTopLeft = r <= 7 && c <= 7;
      const inTopRight = r <= 7 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c <= 7;
      const inTiming = r === 6 || c === 6;

      if (!inTopLeft && !inTopRight && !inBottomLeft && !inTiming) {
        matrix[r][c] = nextRand() > 0.48;
      }
    }
  }

  return matrix;
}
