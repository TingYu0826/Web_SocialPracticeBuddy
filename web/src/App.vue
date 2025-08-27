/**
 * 获取用户当天的挑战状态
 * @param {string|number} userId - 用户ID
 * @returns {string} 状态: 'not-accepted' | 'in-progress' | 'completed'
 */
export function getTodayStatus(userId) {
  // 这里应该根据实际业务逻辑来判断状态
  // 为了示例，我们随机返回一个状态
  // 实际使用时应该从store或API获取真实数据
  const statuses = ['not-accepted', 'in-progress', 'completed']
  const randomIndex = Math.floor(Math.random() * statuses.length)
  return statuses[randomIndex]
}
<!--<template>-->
<!--  <div>-->
<!--    &lt;!&ndash; 導覽列 &ndash;&gt;-->
<!--    <nav class="navbar">-->
<!--      <h1 class="logo">社交訓練蕉流網</h1>-->

<!--      &lt;!&ndash; 主要導覽 &ndash;&gt;-->
<!--      <ul class="nav-links" v-if="$route.name !== 'Login'">-->
<!--        <li>-->
<!--          <router-link to="/" exact-active-class="active">首頁</router-link>-->
<!--        </li>-->
<!--        <li :class="{ active: $route.path.startsWith('/challenges') }">-->
<!--          <a href="#" @click.prevent="goToChallenge">挑戰</a>-->
<!--        </li>-->
<!--        <li>-->
<!--          <router-link to="/community" active-class="active">蕉流區</router-link>-->
<!--        </li>-->
<!--        <li>-->
<!--          <router-link to="/profile" active-class="active">個人資料</router-link>-->
<!--        </li>-->
<!--      </ul>-->


<!--      &lt;!&ndash; 右側使用者區 &ndash;&gt;-->
<!--      <div class="user-area" v-if="$route.name !== 'Login'">-->
<!--        <template v-if="user.isLoggedIn">-->
<!--          <div class="streak-badge" title="連續完成天數">-->
<!--            🔥 {{ user.profile?.streakDays ?? 0 }}-->
<!--          </div>-->
<!--          <img-->
<!--              v-if="user.profile?.avatarUrl"-->
<!--              :src="user.profile.avatarUrl"-->
<!--              alt="avatar"-->
<!--              class="avatar"-->
<!--          />-->
<!--          <div class="nickname">{{ user.profile?.nickname || '未命名' }}</div>-->
<!--          <button class="btn-outline" @click="onLogout">登出</button>-->
<!--        </template>-->
<!--        <template v-else>-->
<!--          <router-link class="btn-outline" to="/login">登入</router-link>-->
<!--        </template>-->
<!--      </div>-->
<!--    </nav>-->

<!--    &lt;!&ndash; 主要頁面內容 &ndash;&gt;-->
<!--    <main class="container">-->
<!--      <router-view />-->
<!--    </main>-->
<!--  </div>-->
<!--</template>-->




<template>
  <div>
    <!-- 導覽列 -->
    <nav class="navbar">
      <h1 class="logo">社交訓練蕉流網</h1>

      <!-- 主要導覽 -->
      <ul class="nav-links" v-if="$route.name !== 'Login'">
        <li>
          <router-link to="/" exact-active-class="active">首頁</router-link>
        </li>
        <li :class="{ active: $route.path.startsWith('/challenges') }">
          <!-- 改為 router-link，但仍先跑你的 goToChallenge -->
          <router-link
              to="/challenges/play"
              active-class="active"
              @click.prevent="goToChallenge"
          >
            挑戰
          </router-link>
        </li>
        <li>
          <router-link to="/community" active-class="active">蕉流區</router-link>
        </li>
        <li>
          <router-link to="/profile" active-class="active">個人資料</router-link>
        </li>
      </ul>

      <!-- 右側使用者區 -->
      <div class="user-area" v-if="$route.name !== 'Login'">
        <template v-if="user.isLoggedIn">
          <div class="streak-badge" title="連續完成天數">
            🔥 {{ user.profile?.streakDays ?? 0 }}
          </div>

          <!-- 改：永遠有圖；失敗自動 fallback 成本地圖 -->
          <img
              :src="avatarSrc"
              alt="avatar"
              class="avatar"
              @error="onAvatarErr"
          />

          <div class="nickname">{{ user.profile?.nickname || '未命名' }}</div>
          <button class="btn-outline" @click="onLogout">登出</button>
        </template>
        <template v-else>
          <router-link class="btn-outline" to="/login">登入</router-link>
        </template>
      </div>
    </nav>

    <!-- 主要頁面內容 -->
    <main class="container">
      <router-view />
    </main>
  </div>
</template>




<script setup>
import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from './stores/user'
import { getTodayStatus } from './utils/challengeState'
import avatarPh from './assets/avatar-placeholder.jpg'   // ⬅️ 新增：本地預設圖

const router = useRouter()
const user = useUserStore()

// ✅ 頭像來源：有值用使用者的，否則用本地圖
const avatarSrc = computed(() => {
  const u = user.profile?.avatarUrl
  return u && u.trim() ? u : avatarPh
})

// ✅ 圖片載入錯誤時，fallback 成本地圖
function onAvatarErr(e) {
  e.target.src = avatarPh
}

// 根据用户状态导航到相应的挑战页面
function goToChallenge() {
  const userId = user.profile?.id
  const status = getTodayStatus(userId)

  if (status === 'completed') {
    // 如果已完成，导航到完成页面
    router.push('/challenges/done')
  } else {
    // 如果未完成或未接受，导航到挑战页面
    router.push('/challenges/play')
  }
}

onMounted(() => {
  // App 啟動時：若已登入則檢查是否跨日，避免 streak / todayStatus 錯亂
  if (user.isLoggedIn) user.rolloverCheck()
})

function onLogout() {
  user.logout()
  router.push({ name: 'Login' })
}
</script>





<!--<script setup>-->
<!--import { onMounted } from 'vue'-->
<!--import { useRouter } from 'vue-router'-->
<!--import { useUserStore } from './stores/user'-->
<!--import { getTodayStatus } from './utils/challengeState'-->

<!--const router = useRouter()-->
<!--const user = useUserStore()-->

<!--// 根据用户状态导航到相应的挑战页面-->
<!--function goToChallenge() {-->
<!--  const userId = user.profile?.id-->
<!--  const status = getTodayStatus(userId)-->
<!--  -->
<!--  if (status === 'completed') {-->
<!--    // 如果已完成，导航到完成页面-->
<!--    router.push('/challenges/done')-->
<!--  } else {-->
<!--    // 如果未完成或未接受，导航到挑战页面-->
<!--    router.push('/challenges/play')-->
<!--  }-->
<!--}-->

<!--onMounted(() => {-->
<!--  // App 啟動時：若已登入則檢查是否跨日，避免 streak / todayStatus 錯亂-->
<!--  if (user.isLoggedIn) user.rolloverCheck()-->
<!--})-->

<!--function onLogout() {-->
<!--  user.logout()-->
<!--  router.push({ name: 'Login' })-->
<!--}-->
<!--</script>-->



<style>
body {
  margin: 0;
  font-family: "Microsoft JhengHei", sans-serif;
  overflow-x: hidden;
}

body::before {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('/images/background-bananas.png');
  background-size: cover;
  background-position: center;
  z-index: -1;
}

body::after {
  content: "";
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(255, 255, 255, 0.7);
  z-index: -1;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 40px;
  background: rgba(255, 121, 0, 0.7);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
  border: none;
  border-radius: 0 0 12px 12px;
}

.logo {
  font-size: 28px;
  font-weight: bold;
  white-space: nowrap;
  color: white;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
}

.nav-links li {
  position: relative;
}

.nav-links a {
  text-decoration: none;
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
  padding: 4px 16px;
  border-radius: 20px;
  transition: all 0.3s ease;
  display: block;
  font-weight: 500;
}

.nav-links a:hover {
  color: white;
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-links a.router-link-exact-active,
.nav-links a.router-link-active {
  color: white;
  background: rgba(255, 255, 255, 0.3);
  font-weight: 600;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* 選中狀態樣式 */
.active > a, .active a {
  color: white;
  background: rgba(255, 255, 255, 0.3);
  font-weight: 600;
}

/* 右側使用者區 */
.user-area {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 121, 0, 0.3);
  padding: 4px 16px;
  border-radius: 999px;
  backdrop-filter: blur(5px);
  animation: userAreaAppear 1s ease-out;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  object-fit: cover;
  border: 2px solid white;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.nickname {
  font-size: 14px;
  color: white;
  font-weight: 500;
  max-width: 140px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.2);
}

.streak-badge {
  font-size: 14px;
  background: rgba(255, 121, 0, 0.8);
  color: white;
  border: none;
  padding: 4px 10px;
  border-radius: 999px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  animation: pulse 2s infinite;
}

.btn-outline {
  appearance: none;
  background: rgba(255, 121, 0, 0.8);
  color: white;
  border: none;
  padding: 6px 16px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.btn-outline:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

/* 手機排版優化 */
@media (max-width: 768px) {
  .navbar {
    padding: 8px 16px;
    flex-wrap: wrap;
  }
  .nav-links a {
    font-size: 16px;
    padding: 4px 12px;
  }
  .logo {
    font-size: 22px;
  }
  .nickname {
    display: none; /* 手機上省空間 */
  }
  .user-area {
    padding: 4px 12px;
  }
}
</style>










