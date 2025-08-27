// // web/src/utils/challengeState.js
//
// // ------- 常數與工具 -------
// export const LS_DATE_KEY = 'spb_today_date'
// export const LS_STATUS_KEY = 'spb_today_status'  // 'none' | 'accepted' | 'completed'
//
// /** 以本地時區回傳 YYYY-MM-DD（避免 UTC 跨日誤差） */
// export function todayStr() {
//   return new Date().toLocaleDateString('en-CA') // e.g. 2025-08-27
// }
//
// /** 讀寫封裝 */
// function readStatus() {
//   return localStorage.getItem(LS_STATUS_KEY) || 'none'
// }
// function writeStatus(st) {
//   localStorage.setItem(LS_STATUS_KEY, st)
// }
//
// // ------- 跨日重置（不碰 Pinia） -------
// /**
//  * 若不是今天，清掉「當日狀態」並把日期設為今天。
//  * 純 localStorage，不依賴 Pinia。
//  * 回傳 rolled 代表是否有發生跨日重置。
//  */
// export function rolloverIfNeeded() {
//   const savedDate = localStorage.getItem(LS_DATE_KEY)
//   const today = todayStr()
//
//   if (savedDate !== today) {
//     localStorage.setItem(LS_DATE_KEY, today)
//     localStorage.removeItem(LS_STATUS_KEY)
//     return { rolled: true, today }
//   }
//   return { rolled: false, today }
// }
//
// // ------- 對外 API（給頁面/路由守衛使用） -------
// /** 取得今日狀態：'none' | 'accepted' | 'completed' */
// export function getTodayStatus() {
//   // 保險：先做一次跨日檢查（不會動到 Pinia）
//   rolloverIfNeeded()
//   return readStatus()
// }
//
// /** 設定今日狀態（一般不直接用，建議用下方語意化方法） */
// export function setTodayStatus(status /* 'none' | 'accepted' | 'completed' */) {
//   rolloverIfNeeded()
//   if (!['none', 'accepted', 'completed'].includes(status)) {
//     throw new Error(`Invalid todayStatus: ${status}`)
//   }
//   writeStatus(status)
// }
//
// /** 使用者點「接受挑戰」時呼叫 */
// export function acceptChallenge() {
//   // 若今天已完成就不覆蓋；否則標記為 accepted
//   rolloverIfNeeded()
//   if (readStatus() !== 'completed') writeStatus('accepted')
// }
//
// /** 當天挑戰完成時呼叫（只處理 localStorage；streak 交給 Pinia 的 userStore） */
// export function markCompleted() {
//   rolloverIfNeeded()
//   writeStatus('completed')
// }
//
// /** 重置今日狀態（給你測試/「重置今日挑戰」按鈕用） */
// export function resetToday() {
//   localStorage.setItem(LS_DATE_KEY, todayStr())
//   writeStatus('none')
// }







// src/utils/challengeState.js
const LS_PREFIX = 'spb_today_v2'  // 新前綴，與舊版脫鉤

// 本地時區的 YYYY-MM-DD（避免 UTC 跨日問題）
function todayStr() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

function k(uid) {
  const id = uid || 'anon'
  return `${LS_PREFIX}:${id}`
}

/** 讀取當日狀態：'none' | 'accepted' | 'completed' */
export function getTodayStatus(userId) {
  try {
    const raw = localStorage.getItem(k(userId))
    if (!raw) return 'none'
    const obj = JSON.parse(raw)
    return obj.date === todayStr() ? (obj.status || 'none') : 'none'
  } catch {
    return 'none'
  }
}

/** 設定當日狀態 */
export function setTodayStatus(userId, status) {
  const data = { date: todayStr(), status }
  localStorage.setItem(k(userId), JSON.stringify(data))
}

/** ⬅️ 新增：跨日檢查，若已經過日自動重置為 none */
export function rolloverIfNeeded(userId) {
  const key = k(userId)
  const t = todayStr()
  try {
    const raw = localStorage.getItem(key)
    if (!raw) {
      localStorage.setItem(key, JSON.stringify({ date: t, status: 'none' }))
      return 'none'
    }
    const obj = JSON.parse(raw)
    if (obj.date !== t) {
      localStorage.setItem(key, JSON.stringify({ date: t, status: 'none' }))
      return 'none'
    }
    return obj.status || 'none'
  } catch {
    localStorage.setItem(key, JSON.stringify({ date: t, status: 'none' }))
    return 'none'
  }
}

/** 清掉舊版（一次性遷移用，可留著不叫） */
export function clearLegacyTodayKeys() {
  const LEGACY = ['spb_today_status', 'spb_today_date', 'SPB_TODAY_STATUS', 'SPB_TODAY_DATE']
  LEGACY.forEach(x => localStorage.removeItem(x))
}

/** ⬅️ 新增：手動重置今日狀態 */
export function resetToday(userId) {
  const data = { date: todayStr(), status: 'none' }
  localStorage.setItem(k(userId), JSON.stringify(data))
}
