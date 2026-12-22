import { isDdaItem, missingDdaDetail } from './dda-sale';

describe('DDA sale', () => {
  const ddaItem = { scheduleCode: { scheduleCategoryCode: 'X' } };
  const otherItem = { scheduleCode: { scheduleCategoryCode: null } };
  const complete = { patientName: 'Jane Doe', doctorName: 'Dr Otieno', prescriptionReceived: true };

  it('knows a DDA item by its schedule category', () => {
    expect(isDdaItem(ddaItem)).toBe(true);
    expect(isDdaItem(otherItem)).toBe(false);
    expect(isDdaItem({ scheduleCode: null })).toBe(false);
    expect(isDdaItem(undefined)).toBe(false);
  });

  it('needs the patient name, the doctor, then the prescription', () => {
    expect(missingDdaDetail([otherItem, ddaItem], 'Paid', { patientName: '  ' })).toContain('patient name');
    expect(missingDdaDetail([ddaItem], 'Paid', { ...complete, doctorName: ' ' })).toContain('doctor');
    expect(missingDdaDetail([ddaItem], 'Paid', { ...complete, prescriptionReceived: false })).toContain('prescription');
    expect(missingDdaDetail([ddaItem], 'Paid', complete)).toBeUndefined();
  });

  it('asks nothing when no DDA item is dispensed', () => {
    expect(missingDdaDetail([otherItem], 'Paid', {})).toBeUndefined();
    expect(missingDdaDetail([ddaItem], 'Dummy Bill', {})).toBeUndefined();
    expect(missingDdaDetail([ddaItem], 'Cancel', {})).toBeUndefined();
  });
});
