// src/utils/dateKey.js
import { DateTime } from 'luxon';

export function getTodayDateKey() {
  const tpe = DateTime.now().setZone('Asia/Taipei').startOf('day');
  return new Date(tpe.toUTC().toISO());
}
