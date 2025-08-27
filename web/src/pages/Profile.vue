<!-- web/src/pages/Profile.vue -->
<template>
  <div class="profile">
    <h2 class="title">個人資料</h2>

    <div v-if="loading" class="loading">載入中…</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <section v-else class="card">
      <div class="header">
        <img :src="profile.avatarUrl || fallbackAvatar" alt="頭像" class="avatar" />
        <div class="head-text">
          <h3 class="nickname">{{ profile.nickname || '未命名' }}</h3>
        </div>
        <!-- 原本的：更換頭像 -->
        <button class="edit-btn" @click="openEdit">更換頭像</button>
        <!-- 新增：修改暱稱 -->
        <button class="edit-btn" @click="openNameEdit">修改暱稱</button>
      </div>

      <div class="stats">
        <div class="stat">
          <div class="stat-num">{{ profile.streakDays }}</div>
          <div class="stat-label">連續天數</div>
        </div>
        <div class="stat">
          <div class="stat-num" :class="statusClass">{{ statusText }}</div>
          <div class="stat-label">今日狀態</div>
        </div>
      </div>
    </section>

    <!-- 單一欄位：頭像 URL 編輯 -->
    <dialog ref="dlg" class="dialog" :open="editing">
      <form @submit.prevent="save">
        <h4>更換頭像</h4>
        <label class="f">
          <span>頭像 URL</span>
          <input v-model.trim="avatarInput" placeholder="https://..." />
        </label>
        <div class="dialog-actions">
          <button type="button" @click="editing=false">取消</button>
          <button type="submit" class="primary">儲存</button>
        </div>
      </form>
    </dialog>

    <!-- 新增：修改暱稱對話框 -->
    <dialog class="dialog" :open="editingName">
      <form @submit.prevent="saveName">
        <h4>修改暱稱</h4>
        <label class="f">
          <span>暱稱</span>
          <input v-model.trim="nickInput" maxlength="20" placeholder="輸入暱稱" />
        </label>
        <div class="dialog-actions">
          <button type="button" @click="editingName=false">取消</button>
          <button type="submit" class="primary">儲存</button>
        </div>
      </form>
    </dialog>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useUserStore } from '../stores/user.js' // 注意：從 pages/ 到 stores/ 的相對路徑

const user = useUserStore()
const { profile, loading, error } = storeToRefs(user)

const fallbackAvatar = 'https://avatars.githubusercontent.com/u/9919?s=200&v=4'

const statusText = computed(() => {
  switch (profile.value.todayStatus) {
    case 'accepted': return '進行中'
    case 'completed': return '已完成 ✅'
    default: return '尚未開始'
  }
})

const statusClass = computed(() => ({
  ok:  profile.value.todayStatus === 'completed',
  wip: profile.value.todayStatus === 'accepted',
}))

// —— 更換頭像 —— //
const editing = ref(false)
const avatarInput = ref('')
function openEdit () {
  avatarInput.value = profile.value.avatarUrl || ''
  editing.value = true
}
function save () {
  user.updateAvatar(avatarInput.value)
  editing.value = false
}

// —— 修改暱稱（新增） —— //
const editingName = ref(false)
const nickInput = ref('')
function openNameEdit () {
  nickInput.value = profile.value.nickname || ''
  editingName.value = true
}
function saveName () {
  user.updateNickname(nickInput.value)
  editingName.value = false
}
</script>

<style scoped>
/* 原有樣式保持不變 */
.profile { max-width: 840px; margin: 0 auto; padding: 20px 16px 48px; }
.title { font-size: 22px; margin: 8px 0 16px; }
.loading, .error { padding: 12px; }
.card { background: #fff; border-radius: 16px; box-shadow: 0 8px 24px rgba(0,0,0,.06); padding: 16px; }
.header { display: flex; align-items: center; gap: 14px; }
.avatar { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; background: #f3f3f3; }
.head-text { flex: 1; min-width: 0; }
.nickname { font-size: 20px; margin: 2px 0 4px; color: #000; }
.stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 16px; }
.stat { background: #fafafa; border-radius: 12px; padding: 12px; text-align: center; }
.stat-num { font-size: 22px; font-weight: 700; }
.stat-num.ok { color: #2e7d32; }
.stat-num.wip { color: #ff9800; }
.stat-label { color: #777; font-size: 12px; margin-top: 2px; }
.dialog { width: min(560px, 92vw); border: none; border-radius: 16px; padding: 0; }
.dialog form { padding: 16px; }
.dialog h4 { margin: 0 0 12px; }
.f { display: grid; gap: 6px; margin: 10px 0; }
.f input { border: 1px solid #ddd; border-radius: 10px; padding: 10px; font-size: 14px; }
.dialog-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; }
button.primary { background: #0ea5e9; border: none; color: #fff; border-radius: 10px; padding: 8px 12px; cursor: pointer; }
.edit-btn { padding: 8px 12px; border-radius: 999px; border: 1px solid #ddd; background: #fafafa; cursor: pointer; }
</style>
