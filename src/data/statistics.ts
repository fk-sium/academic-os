export type NumericPair = { x: number; y: number };

export function numericColumn(rows: string[][], column: number): number[] {
  return rows.map((row) => (row[column] ?? "").trim()).filter((raw) => raw !== "").map(Number).filter(Number.isFinite);
}

export function missingByColumn(headers: string[], rows: string[][]) {
  return headers.map((header, column) => ({
    header,
    missing: rows.filter((row) => (row[column] ?? "").trim() === "").length,
    nonNumeric: rows.filter((row) => {
      const raw = (row[column] ?? "").trim();
      return raw !== "" && !Number.isFinite(Number(raw));
    }).length,
  }));
}

export function duplicateRowCount(rows: string[][]): number {
  const seen = new Set<string>();
  let duplicates = 0;
  for (const row of rows) {
    const key = JSON.stringify(row.map((cell) => cell.trim()));
    if (seen.has(key)) duplicates += 1;
    else seen.add(key);
  }
  return duplicates;
}

export function pairedNumericRows(rows: string[][], xColumn: number, yColumn: number): NumericPair[] {
  return rows.flatMap((row) => {
    const xRaw = (row[xColumn] ?? "").trim();
    const yRaw = (row[yColumn] ?? "").trim();
    if (!xRaw || !yRaw) return [];
    const x = Number(xRaw), y = Number(yRaw);
    return Number.isFinite(x) && Number.isFinite(y) ? [{ x, y }] : [];
  });
}

export function correlationAndRegression(pairs: NumericPair[]) {
  const n = pairs.length;
  if (n < 2) return null;
  const meanX = pairs.reduce((sum, pair) => sum + pair.x, 0) / n;
  const meanY = pairs.reduce((sum, pair) => sum + pair.y, 0) / n;
  const sxx = pairs.reduce((sum, pair) => sum + (pair.x - meanX) ** 2, 0);
  const syy = pairs.reduce((sum, pair) => sum + (pair.y - meanY) ** 2, 0);
  const sxy = pairs.reduce((sum, pair) => sum + (pair.x - meanX) * (pair.y - meanY), 0);
  if (sxx === 0 || syy === 0) return { n, correlation: null, slope: null, intercept: null, rSquared: null };
  const correlation = sxy / Math.sqrt(sxx * syy);
  const slope = sxy / sxx;
  const intercept = meanY - slope * meanX;
  return { n, correlation, slope, intercept, rSquared: correlation ** 2 };
}

export function histogram(values: number[], bins = 8) {
  if (!values.length) return [];
  const min = Math.min(...values), max = Math.max(...values);
  if (min === max) return [{ label: String(min), count: values.length }];
  const width = (max - min) / bins;
  const counts = Array.from({ length: bins }, () => 0);
  values.forEach((value) => {
    const index = Math.min(bins - 1, Math.floor((value - min) / width));
    counts[index] += 1;
  });
  return counts.map((count, index) => ({
    label: `${Number((min + index * width).toFixed(2))}–${Number((index === bins - 1 ? max : min + (index + 1) * width).toFixed(2))}`,
    count,
  }));
}
