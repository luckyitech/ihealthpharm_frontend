import { daysToExpiry, expiryLevel } from './expiry-colours';

describe('expiry colours', () => {
  const today = new Date(2026, 11, 21, 15, 30);
  const cssClass = (expiry: string) => (expiryLevel(expiry, today) || { cssClass: undefined }).cssClass;

  it('counts whole calendar days', () => {
    expect(daysToExpiry('2026-12-20', today)).toBe(-1);
    expect(daysToExpiry('2026-12-21', today)).toBe(0);
    expect(daysToExpiry('2027-03-21', today)).toBe(90);
  });

  it('changes level after 90 and 180 days', () => {
    expect(cssClass('2026-12-20')).toBe('expiry-near');
    expect(cssClass('2027-03-21')).toBe('expiry-near');
    expect(cssClass('2027-03-22')).toBe('expiry-medium');
    expect(cssClass('2027-06-19')).toBe('expiry-medium');
    expect(cssClass('2027-06-20')).toBe('expiry-far');
  });

  it('gives no level without a usable date', () => {
    [null, undefined, '', '0000-00-00'].forEach(expiry => expect(cssClass(expiry)).toBeUndefined());
  });
});
