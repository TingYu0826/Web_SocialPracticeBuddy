// web/src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import ChallengePlay from '../pages/ChallengePlay.vue'
import ChallengeDone from '../pages/ChallengeDone.vue'
import { getTodayStatus } from '../utils/challengeState'
import { useUserStore } from '../stores/user'
import LoginView from '../views/LoginView.vue' // 假登入頁

const router = createRouter({
    history: createWebHistory(),
    routes: [
        // 需要登入的頁面
        { path: '/', name: 'Home', component: Home, meta: { requiresAuth: true } },
        { path: '/challenges', name: 'Challenges', component: () => import('../pages/Challenges.vue'), meta: { requiresAuth: true } },
        { path: '/community', name: 'Community', component: () => import('../pages/Community.vue'), meta: { requiresAuth: true } },
        { path: '/profile', name: 'Profile', component: () => import('../pages/Profile.vue'), meta: { requiresAuth: true } },
        { path: '/challenges/play', name: 'ChallengePlay', component: ChallengePlay, meta: { requiresAuth: true } },
        { path: '/challenges/done', name: 'ChallengeDone', component: ChallengeDone, meta: { requiresAuth: true } },

        // 不需要登入
        { path: '/login', name: 'Login', component: LoginView },
    ],
})

router.beforeEach((to, from, next) => {
    const user = useUserStore()

    // ---- localStorage 後援：Pinia 還沒就緒時也能判斷登入 ----
    const cachedRaw = localStorage.getItem('spb_user_profile_v2')
    const cached = cachedRaw ? JSON.parse(cachedRaw) : null

    // 已登入條件：Pinia 有 or localStorage 有
    const isLoggedIn = user?.isLoggedIn || !!cached

    // 若已登入但 Pinia 還沒 hydrate，補上一次（不觸發額外 I/O）
    if (isLoggedIn && !user.profile && cached) {
        user.profile = cached
    }

    // 已登入就做一次跨日檢查，避免 streak / 狀態錯亂
    if (isLoggedIn) {
        try { user.rolloverCheck() } catch {}
    }

    // 需要登入但尚未登入 → 去登入頁
    if (to.meta?.requiresAuth && !isLoggedIn) {
        return next({ name: 'Login', query: { redirect: to.fullPath } })
    }

    // 已登入卻進登入頁 → 回首頁（用路徑較不受 name 大小寫影響）
    if (to.name === 'Login' && isLoggedIn) {
        return next({ path: '/' })
    }

    // ---- 挑戰頁導轉規則（none / accepted / completed）----
    // 來源優先 Pinia，其次取快取，最後退回 util
    const st =
        user?.profile?.todayStatus ??
        cached?.todayStatus ??
        getTodayStatus()

    if (to.name === 'ChallengePlay' && st === 'completed') {
        return next({ name: 'ChallengeDone' })
    }

    if (to.name === 'ChallengeDone' && st !== 'completed') {
        return next(st === 'accepted' ? { name: 'ChallengePlay' } : { path: '/' })
    }

    return next()
})

export default router
