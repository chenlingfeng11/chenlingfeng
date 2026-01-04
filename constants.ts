
// Standard E96 series base values (1% precision)
export const E96_BASE = [
  1.00, 1.02, 1.05, 1.07, 1.10, 1.13, 1.15, 1.18, 1.21, 1.24, 1.27, 1.30, 1.33, 1.37, 1.40, 1.43, 1.47, 1.50, 1.54, 1.58, 
  1.62, 1.65, 1.69, 1.74, 1.78, 1.82, 1.87, 1.91, 1.96, 2.00, 2.05, 2.10, 2.15, 2.21, 2.26, 2.32, 2.37, 2.43, 2.49, 2.55, 
  2.61, 2.67, 2.74, 2.80, 2.87, 2.94, 3.01, 3.09, 3.16, 3.24, 3.32, 3.40, 3.48, 3.57, 3.65, 3.74, 3.83, 3.92, 4.02, 4.12, 
  4.22, 4.32, 4.42, 4.53, 4.64, 4.75, 4.87, 4.99, 5.11, 5.23, 5.36, 5.49, 5.62, 5.76, 5.90, 6.04, 6.19, 6.34, 6.49, 6.65, 
  6.81, 6.98, 7.15, 7.32, 7.50, 7.68, 7.87, 8.06, 8.25, 8.45, 8.66, 8.87, 9.09, 9.31, 9.53, 9.76
];

export const MULTIPLIERS = [1, 10, 100, 1000, 10000, 100000, 1000000];

// Flatten all available E96 values in typical ranges (1 ohm to 10 megaohm)
export const ALL_E96_VALUES: number[] = [];
MULTIPLIERS.forEach(m => {
  E96_BASE.forEach(base => {
    ALL_E96_VALUES.push(Number((base * m).toFixed(2)));
  });
});

/**
 * Finds the index of the closest E96 resistor value in the flattened array.
 */
export const findClosestResistorIndex = (target: number): number => {
  let low = 0;
  let high = ALL_E96_VALUES.length - 1;
  let closestIdx = 0;
  let minDiff = Infinity;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const diff = Math.abs(ALL_E96_VALUES[mid] - target);
    if (diff < minDiff) {
      minDiff = diff;
      closestIdx = mid;
    }
    if (ALL_E96_VALUES[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return closestIdx;
};

/**
 * Formats resistor value into a human readable string (e.g. 10.2k).
 */
export const formatResistor = (val: number): string => {
  if (val >= 1000000) return (val / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
  if (val >= 1000) return (val / 1000).toFixed(2).replace(/\.00$/, '') + 'k';
  return val.toFixed(2).replace(/\.00$/, '') + '';
};
