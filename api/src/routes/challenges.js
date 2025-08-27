import { Router } from 'express'
import { PrismaClient } from '@prisma/client'
import { DateTime } from 'luxon'
import crypto from 'crypto'

const prisma = new PrismaClient()
const router = Router()
const getUserId = (req) => Number(req.user?.id ?? 1)

// 取得台灣當地今日 00:00 對應的 UTC（存進 dateKey）
function getTodayDateKey() {
    const tpe = DateTime.now().setZone('Asia/Taipei').startOf('day')
    return new Date(tpe.toUTC().toISO())
}
function hashInt(s) {
    const hex = crypto.createHash('sha256').update(s).digest('hex')
    return parseInt(hex.slice(0, 8), 16)
}
async function getChallengeOf(dateKey = getTodayDateKey()) {
    const scheduled = await prisma.dailyChallenge.findUnique({ where: { dateKey } })
    if (scheduled) return prisma.challenge.findUnique({ where: { id: scheduled.challengeId } })

    const list = await prisma.challenge.findMany({ where: { isActive: true }, orderBy: { id: 'asc' } })
    if (!list.length) throw new Error('No active challenges.')
    const yyyyMMdd = new Date(dateKey).toISOString().slice(0,10)
    return list[hashInt(yyyyMMdd) % list.length]
}

// today（你前端會叫這條）
router.get('/today', async (req, res) => {
    try {
        const userId = getUserId(req)
        const dateKey = getTodayDateKey()
        const challenge = await getChallengeOf(dateKey)
        const state = await prisma.userChallenge.findUnique({
            where: { userId_dateKey: { userId, dateKey } }
        })
        res.json({
            dateKey,
            challenge,
            status: state
                ? { acceptedAt: state.acceptedAt, completedAt: state.completedAt, resetByUser: state.resetByUser }
                : null
        })
    } catch (e) {
        res.status(400).json({ error: String(e.message || e) })
    }
})

// 其餘流程
router.post('/accept', async (req, res) => {
    const userId = getUserId(req)
    const dateKey = getTodayDateKey()
    const ch = await getChallengeOf(dateKey)
    const up = await prisma.userChallenge.upsert({
        where: { userId_dateKey: { userId, dateKey } },
        create: { userId, dateKey, challengeId: ch.id, acceptedAt: new Date() },
        update: { challengeId: ch.id, acceptedAt: new Date() }
    })
    res.json({ ok: true, status: up })
})
router.post('/complete', async (req, res) => {
    const userId = getUserId(req)
    const dateKey = getTodayDateKey()
    const up = await prisma.userChallenge.update({
        where: { userId_dateKey: { userId, dateKey } },
        data: { completedAt: new Date() }
    }).catch(()=>null)
    if (!up) return res.status(400).json({ error: 'Not accepted yet' })
    res.json({ ok: true, status: up })
})
router.post('/reset-today', async (req, res) => {
    const userId = getUserId(req)
    const dateKey = getTodayDateKey()
    await prisma.userChallenge.deleteMany({ where: { userId, dateKey } })
    res.json({ ok: true })
})
router.get('/history', async (req, res) => {
    const userId = getUserId(req)
    const items = await prisma.userChallenge.findMany({
        where: { userId },
        include: { challenge: true },
        orderBy: { dateKey: 'desc' }
    })
    res.json(items)
})

export default router
