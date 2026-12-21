// Expiry colours on the sales screen. EXPIRY_LEVELS is the only place that holds
// the day limits: the grid cells and the colour key are both built from it.
// The colour of each cssClass is in styles.scss.
export interface ExpiryLevel {
  cssClass: string;
  maxDays: number;
  label: string;
}

const NEAR_MAX_DAYS = 90;
const MEDIUM_MAX_DAYS = 180;

// Nearest expiry first. Batches that have already expired count as near.
export const EXPIRY_LEVELS: ExpiryLevel[] = [
  { cssClass: 'expiry-near', maxDays: NEAR_MAX_DAYS, label: `Expired, or expires within ${NEAR_MAX_DAYS} days` },
  { cssClass: 'expiry-medium', maxDays: MEDIUM_MAX_DAYS, label: `Expires in ${NEAR_MAX_DAYS + 1} to ${MEDIUM_MAX_DAYS} days` },
  { cssClass: 'expiry-far', maxDays: Infinity, label: `Expires after ${MEDIUM_MAX_DAYS} days` }
];

const MS_PER_DAY = 24 * 60 * 60 * 1000;

// Whole calendar days from today to a yyyy-MM-dd date, negative once it has passed.
// NaN when there is no usable date.
export function daysToExpiry(expiry: string, today: Date = new Date()): number {
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return (Date.parse(expiry) - todayUtc) / MS_PER_DAY;
}

// Undefined when there is no usable date, so the cell stays uncoloured.
export function expiryLevel(expiry: string, today?: Date): ExpiryLevel {
  const days = daysToExpiry(expiry, today);
  return EXPIRY_LEVELS.find(level => days <= level.maxDays);
}

// ag-grid cellClassRules for an Expiry column.
export const EXPIRY_CELL_CLASS_RULES = EXPIRY_LEVELS.reduce((rules, level) => {
  rules[level.cssClass] = params => expiryLevel(params.value) === level;
  return rules;
}, {});
