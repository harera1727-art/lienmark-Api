import { sumAmounts as sumXlmAmounts } from '../common/amount';
import { randomBytes } from 'crypto';

/**
 * Generate a unique identifier with a descriptive prefix.
 * Uses timestamp + crypto random suffix since the `uuid` package is not a dependency.
 */
export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${randomBytes(4).toString('hex')}`;
}

/**
 * Sum a list of numeric strings (XLM amounts) and return the result as a
 * string. Uses Number arithmetic — sufficient for this in-memory prototype;
 * a production system would use BigInt or a decimal library for precision.
 */
export function sumAmounts(amounts: string[]): string {
  return sumXlmAmounts(amounts.map(a => a || '0'));
}
