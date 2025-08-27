// src/prisma.js
import { PrismaClient } from '@prisma/client';

// 避免開發熱重載重複連線
const g = globalThis;
export const prisma = g.__prisma || new PrismaClient({ log: ['error', 'warn'] });
if (process.env.NODE_ENV !== 'production') g.__prisma = prisma;
