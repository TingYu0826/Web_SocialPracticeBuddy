// src/services/dailyChallenge.js
import crypto from 'crypto';
import { prisma } from '../prisma.js';
import { getTodayDateKey } from '../utils/dateKey.js';

function hashInt(s) {
  const hex = crypto.createHash('sha256').update(s).digest('hex');
  return parseInt(hex.slice(0, 8), 16);
}

export async function getChallengeOf(dateKey = getTodayDateKey()) {
  const scheduled = await prisma.dailyChallenge.findUnique({ where: { dateKey } });
  if (scheduled) {
    return await prisma.challenge.findUnique({ where: { id: scheduled.challengeId } });
  }

  const list = await prisma.challenge.findMany({ where: { isActive: true }, orderBy: { id: 'asc' } });
  if (!list.length) throw new Error('No active challenges.');

  const yyyyMMdd = new Date(dateKey).toISOString().slice(0, 10);
  return list[hashInt(yyyyMMdd) % list.length];
}
