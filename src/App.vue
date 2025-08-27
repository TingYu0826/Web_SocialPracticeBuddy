<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/user'

const user = useUserStore()
onMounted(() => {
  if (user.isLoggedIn) {
    user.rolloverCheck() // 這個會處理 streakDays / todayStatus 的使用者層級邏輯
  }
})
</script>


<template>
  <main style="padding:20px">
    <h2>每日社交挑戰</h2>

    <!-- 顯示載入狀態 -->
    <p v-if="store.loading">載入中…</p>
    <p v-if="store.error" style="color:red">錯誤：{{ store.error }}</p>

    <!-- 顯示挑戰內容 -->
    <div v-if="store.challenge">
      <strong>{{ store.challenge.title }}</strong>
      <p>{{ store.challenge.description }}</p>
    </div>

    <!-- 按鈕 -->
    <div v-if="!store.completed">
      <button v-if="!store.accepted" @click="store.accept">接受挑戰</button>
      <button v-else @click="store.complete">完成挑戰</button>
    </div>

    <!-- 完成頁 -->
    <div v-else>
      <h3>今日挑戰已完成 🎉</h3>
      <button @click="store.resetToday">重置今日（測試用）</button>
    </div>
  </main>
</template>
