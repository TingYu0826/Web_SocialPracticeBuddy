// src/stores/challenge.js
import { defineStore } from 'pinia'

export const useChallengeStore = defineStore('challenge', {
    state: () => ({
        dateKey: '',
        challenge: null, // { id, title, description, ... }
        status: null,    // { acceptedAt, completedAt, resetByUser } | null
        loading: false,
        error: ''
    }),
    getters: {
        accepted: (s) => !!s.status?.acceptedAt,
        completed: (s) => !!s.status?.completedAt,
        showCompletedPage: (s) => !!s.status?.completedAt,
    },
    actions: {
        async fetchToday() {
            this.loading = true; this.error = ''
            try {
                const res = await fetch('/api/challenges/today')
                const data = await res.json()
                if (!res.ok || data?.error) throw new Error(data?.error || `HTTP ${res.status}`)
                this.dateKey = data.dateKey
                this.challenge = data.challenge
                this.status = data.status
            } catch (e) {
                this.error = String(e.message || e)
            } finally {
                this.loading = false
            }
        },
        async accept() {
            const res = await fetch('/api/challenges/accept', { method: 'POST' })
            if (!res.ok) throw new Error('accept failed')
            await this.fetchToday()
        },
        async complete() {
            const res = await fetch('/api/challenges/complete', { method: 'POST' })
            if (!res.ok) throw new Error('complete failed')
            await this.fetchToday()
        },
        async resetToday() { // 方便測試
            const res = await fetch('/api/challenges/reset-today', { method: 'POST' })
            if (!res.ok) throw new Error('reset failed')
            await this.fetchToday()
        }
    }
})
