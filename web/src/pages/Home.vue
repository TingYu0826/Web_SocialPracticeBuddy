<!--<script setup>-->
<!--import { ref, onMounted } from "vue";-->
<!--import { useRouter } from 'vue-router'-->

<!--const daily = ref(null);-->
<!--const loading = ref(true);-->
<!--const error = ref("");-->
<!--const router = useRouter()-->

<!--async function loadToday() {-->
<!--  const res = await fetch('/api/challenges/today');-->
<!--  if (!res.ok) throw new Error('today failed');-->
<!--  const data = await res.json();-->
<!--  console.log('today:', data);-->
<!--  return data;-->
<!--}-->

<!--async function acceptToday() {-->
<!--  const res = await fetch('/api/challenges/accept', { method: 'POST' });-->
<!--  if (!res.ok) throw new Error('accept failed');-->
<!--  return res.json();-->
<!--}-->

<!--async function completeToday() {-->
<!--  const res = await fetch('/api/challenges/complete', { method: 'POST' });-->
<!--  if (!res.ok) throw new Error('complete failed');-->
<!--  return res.json();-->
<!--}-->

<!--async function loadDaily() {-->
<!--  loading.value = true;-->
<!--  error.value = "";-->
<!--  try {-->
<!--    const data = await loadToday();-->
<!--    daily.value = data;-->
<!--  } catch (e) {-->
<!--    // 当无法从API获取数据时，使用默认数据-->
<!--    console.error("API请求失败，使用默认数据:", e);-->
<!--    daily.value = {-->
<!--      id: 1,-->
<!--      title: "主动和同学/同事聊天下 3 分钟",-->
<!--      description: "关心他们今天过 得如何、最近在忙什么。",-->
<!--      level: "初阶",-->
<!--      coverUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"-->
<!--    };-->
<!--  } finally {-->
<!--    loading.value = false;-->
<!--  }-->
<!--}-->

<!--function accept() {-->
<!--  router.push({ name: 'ChallengePlay' }) // 對齊檔名-->
<!--}-->

<!--onMounted(loadDaily);-->
<!--</script>-->

<!--<template>-->
<!--  <div class="home">-->
<!--    &lt;!&ndash; 添加导航栏 &ndash;&gt;-->
<!--    <nav class="navbar">-->
<!--      <ul class="nav-items">-->
<!--        <li><router-link to="/">首页</router-link></li>-->
<!--        <li><router-link to="/challenges">挑战</router-link></li>-->
<!--        <li><router-link to="/community">社群</router-link></li>-->
<!--        <li><router-link to="/profile">个人资料</router-link></li>-->
<!--      </ul>-->
<!--    </nav>-->

<!--    <h2 class="title">每日社交挑戰</h2>-->

<!--    <div v-if="loading">載入中…</div>-->
<!--    <div v-else-if="error">{{ error }}</div>-->

<!--    <div v-else-if="daily" class="card">-->
<!--      <img :src="daily.coverUrl" alt="挑戰圖片" class="card-img" />-->
<!--      <div class="card-content">-->
<!--        <h3 class="card-title">{{ daily.level }}：{{ daily.title }}</h3>-->
<!--        <p class="card-text">{{ daily.description }}</p>-->
<!--        <button class="accept-btn" @click="accept">接受挑戰</button>-->
<!--      </div>-->
<!--    </div>-->

<!--    &lt;!&ndash; 当没有任何数据时显示默认内容 &ndash;&gt;-->
<!--    <div v-else class="card">-->
<!--      <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"-->
<!--           alt="默认挑战图片" class="card-img" />-->
<!--      <div class="card-content">-->
<!--        <h3 class="card-title">初阶：主动和同学/同事聊天下 3 分钟</h3>-->
<!--        <p class="card-text">关心他们今天过得如何、最近在忙什么。</p>-->
<!--        <button class="accept-btn" @click="accept">接受挑戰</button>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<style scoped>-->
<!--.home {-->
<!--  padding: 20px;-->
<!--  background: url('https://placehold.co/600x400/png?text=Bananas') no-repeat center center / cover;-->
<!--}-->
<!--.title {-->
<!--  font-size: 28px;-->
<!--  font-weight: bold;-->
<!--  margin-bottom: 24px;-->
<!--}-->

<!--/* 添加导航栏样式 */-->
<!--.navbar {-->
<!--  display: flex;-->
<!--  justify-content: flex-end;-->
<!--  margin-bottom: 20px;-->
<!--}-->
<!--.nav-items {-->
<!--  list-style: none;-->
<!--  display: flex;-->
<!--}-->
<!--.nav-items li {-->
<!--  margin-left: 10px;-->
<!--}-->
<!--.nav-items a {-->
<!--  text-decoration: none;-->
<!--  color: #333;-->
<!--  font-weight: bold;-->
<!--}-->

<!--.card {-->
<!--  display:flex;-->
<!--  align-items:center;-->
<!--  background:#fff;-->
<!--  border-radius:12px;-->
<!--  box-shadow:0 4px 12px rgba(0,0,0,.08);-->
<!--  overflow:hidden;-->
<!--  max-width:800px;-->
<!--}-->
<!--.card-img {-->
<!--  width:300px;-->
<!--  height:auto;-->
<!--  object-fit:cover;-->
<!--  background:#f0f0f0;-->
<!--}-->
<!--.card-content {-->
<!--  padding:20px;-->
<!--}-->
<!--.card-title {-->
<!--  font-size:20px;-->
<!--  font-weight:bold;-->
<!--  margin-bottom:12px;-->
<!--}-->
<!--.card-text {-->
<!--  font-size:16px;-->
<!--  color:#555;-->
<!--  margin-bottom:16px;-->
<!--  line-height:1.6;-->
<!--}-->
<!--.accept-btn {-->
<!--  background:#ff6600;-->
<!--  color:#fff;-->
<!--  border:0;-->
<!--  border-radius:8px;-->
<!--  padding:10px 20px;-->
<!--  font-size:16px;-->
<!--  cursor:pointer;-->
<!--}-->
<!--.accept-btn:hover {-->
<!--  background:#e65c00;-->
<!--}-->
<!--</style>-->







<!--<template>-->
<!--  <div class="home">-->
<!--    <h2 class="title">每日社交挑戰</h2>-->

<!--    &lt;!&ndash; 今日已完成提示 &ndash;&gt;-->
<!--    <div v-if="status === 'completed'" class="banner">-->
<!--      <span>今日挑戰已完成 ✅ 明天再來！</span>-->
<!--      <router-link class="banner-link" to="/challenges/done">查看</router-link>-->
<!--    </div>-->

<!--    &lt;!&ndash; 載入 / 錯誤 &ndash;&gt;-->
<!--    <div v-if="loading" class="loading">載入中…</div>-->
<!--    <div v-else-if="error" class="error">{{ error }}</div>-->

<!--    &lt;!&ndash; 今日挑戰卡片 &ndash;&gt;-->
<!--    <div v-else-if="daily" class="card">-->
<!--      <img-->
<!--          :src="daily.coverUrl || fallback.cover"-->
<!--          alt="挑戰圖片"-->
<!--          class="card-img"-->
<!--          loading="eager"-->
<!--      />-->
<!--      <div class="card-content">-->
<!--        <h3 class="card-title">-->
<!--          {{ daily.level || '初階' }}：{{ daily.title || fallback.title }}-->
<!--        </h3>-->
<!--        <p class="card-text">{{ daily.description || fallback.desc }}</p>-->
<!--        <button class="accept-btn" @click="goPlay">-->
<!--          {{ status === 'accepted' ? '前往挑戰' : '接受挑戰' }}-->
<!--        </button>-->
<!--      </div>-->
<!--    </div>-->

<!--    &lt;!&ndash; 沒資料時的預設卡片 &ndash;&gt;-->
<!--    <div v-else class="card">-->
<!--      <img :src="fallback.cover" alt="預設挑戰圖片" class="card-img" loading="eager" />-->
<!--      <div class="card-content">-->
<!--        <h3 class="card-title">初階：主動和同學/同事聊天下 3 分鐘</h3>-->
<!--        <p class="card-text">關心他們今天過得如何、最近在忙什麼。</p>-->
<!--        <button class="accept-btn" @click="goPlay">-->
<!--          {{ status === 'accepted' ? '前往挑戰' : '接受挑戰' }}-->
<!--        </button>-->
<!--      </div>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->


<!--<script setup>-->
<!--import { ref, onMounted, onBeforeUnmount } from 'vue'-->
<!--import { useRouter } from 'vue-router'-->
<!--import { useUserStore } from '../stores/user.js'                   // ⬅️ 新增-->
<!--import { getTodayStatus, rolloverIfNeeded } from '../utils/challengeState'-->
<!--import { api } from '../utils/api'-->

<!--const router = useRouter()-->
<!--const user = useUserStore()                                        // ⬅️ 新增-->

<!--const loading = ref(true)-->
<!--const error = ref('')-->
<!--const daily = ref(null)-->
<!--const status = ref('none')                                         // 先給預設-->

<!--const fallback = {-->
<!--  cover: '/images/background-bananas.jpg', // 使用本地图片路径-->
<!--  title: '主動和同學/同事聊天下 3 分鐘',-->
<!--  desc: '關心他們今天過得如何、最近在忙什麼。'-->
<!--}-->

<!--function goPlay() {-->
<!--  router.push('/challenges/play')-->
<!--}-->

<!--async function fetchDaily() {-->
<!--  try {-->
<!--    loading.value = true-->
<!--    error.value = ''-->
<!--    const data = await api('/daily')-->
<!--    daily.value = data || null-->
<!--  } catch (e) {-->
<!--    console.error(e)-->
<!--    // 检查是否是网络错误-->
<!--    if (e.message.includes('Failed to fetch') || e.name === 'TypeError') {-->
<!--      error.value = '网络连接错误，请检查API服务是否运行'-->
<!--    } else {-->
<!--      error.value = '无法载入今日挑战，稍后再试'-->
<!--    }-->
<!--    daily.value = null-->
<!--  } finally {-->
<!--    loading.value = false-->
<!--  }-->
<!--}-->

<!--// 🔁 其他分頁更新 localStorage 後，同步當前頁的狀態-->
<!--function onStorageSync(e) {-->
<!--  if (e.key && e.key.startsWith('spb_today_v2')) {                // 只處理新版 key-->
<!--    status.value = getTodayStatus(user.profile.id)                // ⬅️ 帶 userId-->
<!--  }-->
<!--}-->

<!--onMounted(async () => {-->
<!--  // 检查环境变量是否已设置-->
<!--  if (!import.meta.env.VITE_API_BASE_URL) {-->
<!--    error.value = '环境变量未配置，请检查.env文件'-->
<!--    loading.value = false-->
<!--    return-->
<!--  }-->
<!--  -->
<!--  console.log('API_BASE =', import.meta.env.VITE_API_BASE_URL)-->
<!--  rolloverIfNeeded(user.profile.id)                                // ⬅️ 帶 userId-->
<!--  status.value = getTodayStatus(user.profile.id)                   // ⬅️ 帶 userId-->
<!--  window.addEventListener('storage', onStorageSync)-->
<!--  await fetchDaily()-->
<!--})-->

<!--onBeforeUnmount(() => {-->
<!--  window.removeEventListener('storage', onStorageSync)-->
<!--})-->
<!--</script>-->







<template>
  <div class="home">
    <h2 class="page-title">每日社交挑戰</h2>

    <!-- 載入 / 錯誤 -->
    <div v-if="loading" class="hint">載入中…</div>
    <div v-else-if="error" class="hint error">{{ error }}</div>

    <!-- 完成提示（可留） -->
    <div v-else-if="status === 'completed'" class="banner">
      今日挑戰已完成 ✅ 明天再來！
      <router-link class="banner-link" to="/challenges/done">查看</router-link>
    </div>

    <!-- 卡片 -->
    <div v-else-if="daily" class="card">
      <div class="card-media">
        <img
            :src="daily.coverUrl || coverPh"
            alt="挑戰圖片"
            class="card-img"
            loading="eager"
        />
      </div>

      <div class="card-body">
        <h3 class="card-title">
          {{ daily.level || '初階' }}：{{ daily.title || '在公共場所（如咖啡廳或公園）與陌生人進行簡短對話。保持輕鬆友好，不必拘泥結果。' }}
        </h3>
        <p class="card-desc">
          {{ daily.desc || '從簡單的問候或稱讚開始。提出開放式問題以鼓勵回應，注意對方的肢體語言，並自然地結束對話。' }}
        </p>

        <router-link to="/challenges/play" class="btn-primary">接受挑戰</router-link>
      </div>
    </div>

    <!-- 沒任務時 -->
    <div v-else class="hint">今天沒有可接取的挑戰</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/user'
import { getTodayStatus } from '../utils/challengeState'
import coverPh from '../assets/avatar-placeholder.jpg' // 先用這張當封面預設

// —— 這四個就是 template 會用到的狀態 —— //
const loading = ref(false)
const error = ref(null)

const daily = ref({
  level: '初階',
  title: '在公共場所與陌生人進行簡短對話。',
  desc: '從簡單的問候或稱讚開始，保持輕鬆友好，不必拘泥結果，並自然地結束對話。',
  coverUrl: '' // 沒有就會 fallback 到 coverPh
})

const user = useUserStore()
const status = computed(() => getTodayStatus(user.profile?.id) ?? 'none')

// 若你有 API，在這裡真正抓資料：
// loading.value = true
// fetch('/api/daily')
//   .then(r => r.json())
//   .then(d => { daily.value = d })
//   .catch(e => { error.value = e?.message || '載入失敗' })
//   .finally(() => { loading.value = false })
</script>

<style scoped>
.home { padding: 32px 0 80px; }
.page-title { font-size: 28px; font-weight: 700; margin: 0 0 16px 64px; }
.hint { margin-left: 64px; color: #555; }
.hint.error { color: #d24747; }

/* 完成提示 */
.banner {
  margin: 24px 64px;
  background: #fff8e1;
  border: 1px solid #ffe4a3;
  padding: 12px 16px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.banner-link { color: #ff7a00; text-decoration: underline; }

/* 卡片 */
.card {
  width: 920px;
  margin: 12px 0 0 64px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0,0,0,.08);
  display: flex;
  overflow: hidden;
}
.card-media {
  flex: 0 0 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f7f7f7;
}
.card-img {
  width: 100%;
  height: 220px;
  object-fit: cover;
}
.card-body {
  flex: 1;
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.card-title { font-size: 20px; font-weight: 700; margin: 0; color: #1f2937; }
.card-desc { margin: 0; color: #6b7280; line-height: 1.6; }

/* 按鈕 */
.btn-primary {
  align-self: flex-start;
  margin-top: 6px;
  padding: 10px 16px;
  background: linear-gradient(90deg,#ff9a3c,#ff7a00);
  color: #fff;
  border-radius: 10px;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 6px 16px rgba(255,122,0,.25);
  transition: transform .05s ease, box-shadow .15s ease;
}
.btn-primary:active {
  transform: translateY(1px);
  box-shadow: 0 3px 10px rgba(255,122,0,.25);
}

/* RWD */
@media (max-width: 980px) {
  .card { width: calc(100% - 40px); margin: 12px 20px; flex-direction: column; }
  .page-title { margin-left: 20px; }
  .card-media { flex-basis: auto; }
  .card-img { height: 200px; }
}
</style>

