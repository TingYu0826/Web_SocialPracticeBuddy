<!-- src/views/Community.vue -->
<template>
  <div class="community fx-container">
    <!-- 今日情緒分布（僅顯示統計） -->
    <section class="card">
      <h3>今日蕉友們的情緒分布</h3>
      <div class="counts">
        <span>我超勇 💪：{{ counts.brave }}</span>
        <span>還行啦 🙂：{{ counts.ok }}</span>
        <span>超尷尬 😖：{{ counts.awkward }}</span>
      </div>
<!--      <p class="desc">※ 情緒在挑戰區選；這裡只顯示統計與心得。</p>-->
    </section>

    <!-- 今日香蕉排行榜（依個人總香蕉數，從多到少） -->
    <section class="card">
      <h3>今日香蕉榜 🏆</h3>
      <div v-if="leaderboard.length === 0" class="empty">今天還沒有香蕉紀錄～</div>
      <ol v-else class="leaderboard">
        <li v-for="row in leaderboard" :key="row.userId || row.nickname">
          <span class="name">{{ row.nickname }}</span>
          <span class="score">🍌 × {{ row.bananas }}</span>
        </li>
      </ol>
    </section>

    <!-- 今日心得牆（依貼文香蕉數由多到少） -->
    <section class="card">
      <h3>今日心得牆</h3>
      <div v-if="sortedPosts.length === 0" class="empty">
        今天還沒有心得～完成挑戰並送出心得後會自動出現在這裡
      </div>

      <div v-for="p in sortedPosts" :key="p.id" class="post">
        <div class="meta">
          <span class="nick">{{ p.nickname }}</span>
          <span class="date">· {{ p.date }}</span>
          <span class="mood">{{ moodBadge(p.mood) }}</span>
        </div>
        <p class="text">{{ p.text }}</p>

        <div class="actions">
          <button
              class="banana"
              @click="onBananaClick(p.id, $event)"
              title="按一下送一根香蕉"
          >
            🍌 給你香蕉
          </button>
          <span class="banana-count">× {{ p.bananas ?? 0 }}</span>
        </div>
      </div>
    </section>

    <!-- 飄香蕉特效層 -->
    <span
        v-for="fx in fxBananas"
        :key="fx.id"
        class="banana-fx"
        :style="{
        left: fx.x + 'px',
        top: fx.y + 'px',
        '--dx': fx.dx + 'px',
        '--scale': fx.scale
      }"
    >🍌</span>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useCommunityStore } from '../stores/community'

const community = useCommunityStore()

// 情緒統計（沿用你既有的 todayMoodCounts 寫法，如果你放在別的 store 也可替換）
const counts = computed(() => {
  const c = { brave:0, ok:0, awkward:0 }
  for (const p of community.todayPosts) {
    if (p.mood && c[p.mood] !== undefined) c[p.mood]++
  }
  return c
})

// 今日香蕉排行榜
const leaderboard = computed(() => community.todayBananaLeaderboard)

// 貼文：依香蕉數由多到少排序（同分則時間順序）
const sortedPosts = computed(() => {
  return [...community.todayPosts].sort((a, b) => {
    const da = a.bananas ?? 0
    const db = b.bananas ?? 0
    if (db !== da) return db - da
    return a.id.localeCompare(b.id) // 次序穩定
  })
})

const moodBadge = (m) => ({ brave:'💪 我超勇', ok:'🙂 還行啦', awkward:'😖 超尷尬' }[m] || '')

// 飄香蕉特效：在點擊位置生成 🍌，往上飄＋淡出
const fxBananas = reactive([]) // {id, x, y, dx, scale}
const spawnBananaFx = (evt) => {
  const rect = evt.currentTarget.closest('.fx-container')?.getBoundingClientRect()
  const baseX = rect ? evt.clientX - rect.left : evt.clientX
  const baseY = rect ? evt.clientY - rect.top  : evt.clientY
  const fx = {
    id: crypto.randomUUID(),
    x: baseX - 8,
    y: baseY - 8,
    dx: (Math.random() * 60 - 30).toFixed(1),   // 左右飄
    scale: (0.9 + Math.random() * 0.6).toFixed(2)
  }
  fxBananas.push(fx)
  // 動畫 800ms，之後移除
  setTimeout(() => {
    const i = fxBananas.findIndex(b => b.id === fx.id)
    if (i >= 0) fxBananas.splice(i, 1)
  }, 900)
}

const onBananaClick = (postId, evt) => {
  community.giveBanana({ postId })
  spawnBananaFx(evt)
}
</script>

<style scoped>
.community { display: grid; gap: 16px; padding: 16px; position: relative; }
.card { background:#fff; border-radius:16px; padding:16px; box-shadow:0 6px 20px rgba(0,0,0,.06); }
.counts { display:flex; gap:12px; flex-wrap:wrap; color:#444; }
.desc { margin-top:6px; color:#777; font-size:13px; }

.leaderboard { margin: 8px 0 0; padding-left: 18px; }
.leaderboard li { display:flex; justify-content:space-between; padding:4px 0; }
.leaderboard .name { font-weight:600; }
.leaderboard .score { color:#6b5500; font-weight:700; }

.post { border-top:1px dashed #eee; padding-top:12px; margin-top:12px; }
.meta { font-size:12px; color:#888; display:flex; gap:8px; align-items:center; }
.nick { color:#333; font-weight:600; }
.mood { margin-left:auto; font-size:12px; }
.text { margin:8px 0; white-space:pre-wrap; color:#222; }

.actions { display:flex; align-items:center; gap:8px; margin-top:6px; }
.banana { border:1px solid #ffd966; background:#fffbea; border-radius:999px; padding:6px 10px; }
.banana-count { color:#6b5500; font-weight:600; }
.empty { color:#888; }

/* 飄香蕉特效 */
.fx-container { position: relative; overflow: hidden; }

/* 預設宣告，讓編輯器別再抱怨 */
.banana-fx {
  --dx: 0px;
  --scale: 1;

  position: absolute;
  pointer-events: none;
  animation: float-up 0.8s ease-out forwards;
  font-size: 18px;
  transform: translateX(0) translateY(0) scale(var(--scale, 1));
  will-change: transform, opacity;
}

@keyframes float-up {
  0% {
    opacity: 1;
    transform: translateX(0) translateY(0) scale(var(--scale, 1));
  }
  70% {
    opacity: .9;
    transform: translateX(var(--dx, 0px))
    translateY(-60px)
    scale(calc(var(--scale, 1) * 1.05));
  }
  100% {
    opacity: 0;
    transform: translateX(calc(var(--dx, 0px) * 1.2))
    translateY(-90px)
    scale(calc(var(--scale, 1) * 1.08));
  }
}

</style>
