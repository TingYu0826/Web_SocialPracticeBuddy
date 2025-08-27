// web/src/stores/user.js
import { defineStore } from 'pinia'

const LS_KEY = 'spb_user_profile_v2' // 存整個使用者資料的 key（含 todayStatus / streakDays 等）

/** 依使用者 id 產生「當日完成日期」的 key，避免不同帳號互相覆蓋 */
function lastKeyFor(userId) {
    return `spb_last_completed_date_${userId || 'anon'}`
}

/** 取得本地日期 yyyy-mm-dd（用瀏覽器本地時區，避免 UTC 跨日誤差） */
function todayLocalISO() {
    // en-CA 會輸出 'YYYY-MM-DD'
    return new Date().toLocaleDateString('en-CA')
}

function loadFromLS() {
    try {
        const raw = localStorage.getItem(LS_KEY)
        return raw ? JSON.parse(raw) : null
    } catch {
        return null
    }
}

function saveToLS(profile) {
    localStorage.setItem(LS_KEY, JSON.stringify(profile))
}

export const useUserStore = defineStore('user', {
    state: () => ({
        // 一開始先看 localStorage，有的話用它；沒有就等登入後 setUserFromLogin
        profile: loadFromLS() || null,
        loading: false,
        error: null,
    }),

    getters: {
        isLoggedIn: (s) => !!s.profile,
    },

    actions: {
        /** ✅ 登入成功時呼叫，把後端回傳的 user 存進來（之後都以此為準） */
        setUserFromLogin(userData) {
            this.profile = {
                id: userData.id,
                nickname: userData.nickname || '未命名',
                avatarUrl: userData.avatarUrl || '',
                // 後端若有帶 streak/todayStatus 就沿用，否則給預設
                streakDays: Number(userData.streakDays ?? 0),
                todayStatus: userData.todayStatus || 'none',
            }
            saveToLS(this.profile)
        },

        /** ✅ 登出：清掉快取，回到未登入狀態 */
        logout() {
            const uid = this.profile?.id
            this.profile = null
            localStorage.removeItem(LS_KEY)
            if (uid) localStorage.removeItem(lastKeyFor(uid))
        },

        /** 修改狀態（需已登入） */
        setTodayStatus(status) {
            if (!this.profile) return
            this.profile.todayStatus = status
            saveToLS(this.profile)
        },

        updateAvatar(url) {
            if (!this.profile) return
            this.profile.avatarUrl = url || ''
            saveToLS(this.profile)
        },

        updateNickname(name) {
            if (!this.profile) return
            this.profile.nickname = name || '未命名'
            saveToLS(this.profile)
        },

        /** （可選）從 /api/me 拉個人資料；若你之後要串後端就把註解打開 */
        async fetchProfile() {
            try {
                this.loading = true
                this.error = null
                // const res = await fetch('/api/me', { credentials: 'include' })
                // if (!res.ok) throw new Error('無法取得使用者資料')
                // const me = await res.json()
                // this.setUserFromLogin(me)
            } catch (e) {
                this.error = e?.message || '載入失敗'
            } finally {
                this.loading = false
            }
        },

        /** 👉 每次進頁或 app 啟動時檢查：若跨日且昨天沒完成 → 斷軌歸 0 */
        rolloverCheck() {
            if (!this.profile) return
            const uid = this.profile.id
            const today = todayLocalISO()
            const lastKey = lastKeyFor(uid)
            const last = localStorage.getItem(lastKey)

            // 若跨日而且「上一個記錄日不是今天」且「昨天未完成」，就重置
            // （這裡假設在每天第一次打開時呼叫，若你有更嚴謹的「昨天是否完成」需要，改成後端判定）
            if (last !== today && this.profile.todayStatus !== 'completed') {
                this.profile.streakDays = 0
                this.profile.todayStatus = 'none'
                saveToLS(this.profile)
            }
        },

        /** 👉 完成挑戰 → 每天只 +1 一次 */
        bumpStreakIfNeeded() {
            if (!this.profile) return
            const uid = this.profile.id
            const today = todayLocalISO()
            const lastKey = lastKeyFor(uid)
            const last = localStorage.getItem(lastKey)

            if (last !== today) {
                this.profile.streakDays = Number(this.profile.streakDays || 0) + 1
                localStorage.setItem(lastKey, today)
                saveToLS(this.profile)
            }
        },

        /** 👉 包裝：完成今日挑戰（會設狀態並處理 streak） */
        markCompletedToday() {
            if (!this.profile) return
            this.setTodayStatus('completed')
            this.bumpStreakIfNeeded()
        },
    },
})
