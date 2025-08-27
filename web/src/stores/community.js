// src/stores/community.js
import { defineStore } from 'pinia'
const LS_KEY = 'spb_community_v1'
const today = () => new Date().toISOString().slice(0,10)

function load() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || null } catch { return null }
}
function save(s) { localStorage.setItem(LS_KEY, JSON.stringify(s)) }

export const useCommunityStore = defineStore('community', {
    state: () => load() || {
        posts: []
        // 文章格式：
        // { id, date:'YYYY-MM-DD', userId, nickname, text, mood:'brave'|'ok'|'awkward', bananas: 0 }
    },
    getters: {
        todayPosts(state) { return state.posts.filter(p => p.date === today()) },
        // 依 user 聚合今日拿到的香蕉數，並由多到少排序
        todayBananaLeaderboard(state) {
            const map = new Map()
            for (const p of state.posts) {
                if (p.date !== today()) continue
                const key = p.userId || p.nickname || 'unknown'
                const prev = map.get(key) || { userId: p.userId, nickname: p.nickname || '匿名', bananas: 0 }
                prev.bananas += (p.bananas ?? 0)
                map.set(key, prev)
            }
            return Array.from(map.values()).sort((a,b) => b.bananas - a.bananas)
        }
    },
    actions: {
        addPost({ userId, nickname, text, mood }) {
            const p = {
                id: crypto.randomUUID(),
                date: today(),
                userId,
                nickname: nickname || '我',
                text,
                mood,
                bananas: 0
            }
            this.posts.unshift(p)
            save(this.$state)
        },
        // 允許無限按香蕉：每點一次就 +1
        giveBanana({ postId }) {
            const p = this.posts.find(x => x.id === postId)
            if (!p) return
            p.bananas ??= 0
            p.bananas += 1
            save(this.$state)
        }
    }
})
