// A DDA (controlled) drug is an item whose Schedule Category is X on the item
// screen. The server applies the same rule when the sale is saved.
const DDA_SCHEDULE_CODE = 'X';

// Nothing leaves the pharmacy on these bills, so they need no DDA details.
const NOT_DISPENSED = ['Dummy Bill', 'Cancel', 'Delete'];

export function isDdaItem(item: object): boolean {
  const schedule = item && item['scheduleCode'];
  return !!schedule && schedule['scheduleCategoryCode'] === DDA_SCHEDULE_CODE;
}

// What the cashier still has to do before the bill can be saved, or undefined when nothing.
export function missingDdaDetail(items: object[], paymentStatus: string, details: object): string {
  if (NOT_DISPENSED.indexOf(paymentStatus) !== -1 || !items.some(isDdaItem)) {
    return undefined;
  }
  if (!(details['patientName'] || '').trim()) {
    return 'Please enter the patient name';
  }
  if (!(details['doctorName'] || '').trim()) {
    return 'Please enter the doctor\'s name';
  }
  if (!details['prescriptionReceived']) {
    return 'Please confirm the prescription was received for the DDA file';
  }
  return undefined;
}
