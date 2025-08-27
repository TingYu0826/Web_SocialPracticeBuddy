<!--<template>-->
<!--  <div class="done-wrap">-->
<!--    &lt;!&ndash; 將 h1 和 canvas 结合在一起 &ndash;&gt;-->
<!--    <div class="content-wrap">-->
<!--      <h1>今日挑戰已完成 🎉</h1>-->
<!--      <canvas ref="canvasEl" class="canvas"></canvas>-->
<!--    </div>-->

<!--    <div class="bottom">-->
<!--      <button class="reset-btn" @click="resetToday">-->
<!--        重置今日挑戰-->
<!--      </button>-->
<!--    </div>-->
<!--  </div>-->
<!--</template>-->

<!--<script setup>-->
<!--import { onMounted, onBeforeUnmount, ref } from 'vue'-->
<!--import confetti from 'canvas-confetti'-->
<!--import { useRouter } from 'vue-router'-->

<!--const router = useRouter()-->
<!--const canvasEl = ref(null)-->
<!--let intervalId-->

<!--function fire () {-->
<!--  if (!canvasEl.value) return-->
<!--  const myConfetti = confetti.create(canvasEl.value, { resize: true })-->

<!--  // 調整煙花發射位置，對應文字回到畫面正中間的位置-->
<!--  const originX = 0.5  // 水平中心-->
<!--  const originY = 0.5  // 改回 0.5，對應文字的 top: 50% 位置-->

<!--  myConfetti({-->
<!--    particleCount: 100,-->
<!--    spread: 120,-->
<!--    origin: { x: originX, y: originY }, // 從文字實際位置發射-->
<!--    startVelocity: 25,-->
<!--    gravity: 0.6,-->
<!--    scalar: 1.2,-->
<!--    colors: ['#ff4fa1', '#ff6b9d', '#ff8fb3', '#ffb3d1']-->
<!--  })-->

<!--  // 添加第二波煙花效果，稍微延遲-->
<!--  setTimeout(() => {-->
<!--    myConfetti({-->
<!--      particleCount: 50,-->
<!--      spread: 80,-->
<!--      origin: { x: originX, y: originY },-->
<!--      startVelocity: 35,-->
<!--      gravity: 0.4,-->
<!--      scalar: 0.8,-->
<!--      colors: ['#ffd700', '#ffed4e', '#fff59d']-->
<!--    })-->
<!--  }, 300)-->
<!--}-->

<!--onMounted(() => {-->
<!--  // 每隔一段時間觸發一次煙花動畫-->
<!--  fire()-->
<!--  intervalId = setInterval(fire, 2000)-->
<!--})-->

<!--onBeforeUnmount(() => {-->
<!--  clearInterval(intervalId)-->
<!--})-->

<!--function resetToday() {-->
<!--  // TODO: 這裡之後要串 Pinia / API，把「今日完成狀態」清掉-->
<!--  router.push('/challenges/play')-->
<!--}-->
<!--</script>-->

<!--<style scoped>-->
<!--  .done-wrap {-->
<!--    display: flex;-->
<!--    flex-direction: column;-->
<!--    align-items: center;-->
<!--    justify-content: space-between;-->
<!--    height: 100vh;-->
<!--    width: 100vw;-->
<!--    position: fixed;-->
<!--    top: 0;-->
<!--    left: 0;-->
<!--    overflow: hidden;-->
<!--    margin: 0;-->
<!--    padding: 0;-->
<!--    z-index: 500; /* 降低層級，確保低於導覽列的 1000 */-->
<!--  }-->

<!--  /* 修改 .content-wrap 樣式讓內容回到畫面正中間 */-->
<!--  .content-wrap {-->
<!--    display: flex;-->
<!--    flex-direction: column;-->
<!--    align-items: center;-->
<!--    justify-content: center;-->
<!--    position: absolute;-->
<!--    top: 50%; /* 改回 50%，讓內容回到畫面正中間 */-->
<!--    left: 50%;-->
<!--    transform: translate(-50%, -50%);-->
<!--    width: 100%;-->
<!--    height: 100%;-->
<!--    z-index: 5;-->
<!--    pointer-events: none; /* 讓canvas事件能穿透 */-->
<!--  }-->

<!--  h1 {-->
<!--    font-size: 32px; /* 稍微增大字體 */-->
<!--    font-weight: 700;-->
<!--    color: #ff4fa1;-->
<!--    z-index: 10;-->
<!--    margin: 0;-->
<!--    text-align: center;-->
<!--    position: relative; /* 確保文字在煙花上方 */-->
<!--    text-shadow: 2px 2px 4px rgba(0,0,0,0.1); /* 添加陰影讓文字更突出 */-->
<!--    pointer-events: auto; /* 允許文字被選取 */-->
<!--  }-->

<!--  .canvas {-->
<!--    position: fixed; /* 改為fixed定位覆蓋整個視窗 */-->
<!--    top: 0;-->
<!--    left: 0;-->
<!--    width: 100vw;-->
<!--    height: 100vh;-->
<!--    pointer-events: none;-->
<!--    z-index: 1; /* 保持在文字下方 */-->
<!--  }-->

<!--  .bottom {-->
<!--    position: absolute; /* 改為絕對定位 */-->
<!--    bottom: 0; /* 固定在頁面最下方 */-->
<!--    left: 0;-->
<!--    right: 0;-->
<!--    padding-bottom: 40px;-->
<!--    z-index: 10;-->
<!--    width: 100%;-->
<!--    display: flex;-->
<!--    justify-content: center;-->
<!--    flex-shrink: 0; /* 防止被壓縮 */-->
<!--  }-->

<!--  .reset-btn {-->
<!--    padding: 14px 22px;-->
<!--    border-radius: 12px;-->
<!--    border: none;-->
<!--    background: #444;-->
<!--    color: #fff;-->
<!--    cursor: pointer;-->
<!--    font-size: 16px;-->
<!--    pointer-events: auto; /* 確保按鈕可以點擊 */-->
<!--  }-->

<!--  .reset-btn:hover {-->
<!--    background: #666;-->
<!--  }-->
<!--</style>-->




<template>
  <div class="done-wrap">
    <!-- h1 疊在 canvas 上 -->
    <div class="content-wrap">
      <h1 class="done-title">今日挑戰已完成 🎉</h1>
      <canvas ref="canvasEl" class="canvas"></canvas>
    </div>

    <div class="bottom">
      <button class="reset-btn" @click="resetToday">
        重置今日挑戰
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import confetti from 'canvas-confetti'
import { useRouter } from 'vue-router'
import { getTodayStatus, resetToday as resetState } from '../utils/challengeState'
import { useUserStore } from '../stores/user.js'   // 新增：Pinia user

const router = useRouter()
const user = useUserStore()                        // 新增
const canvasEl = ref(null)
let intervalId

function fire () {
  if (!canvasEl.value) return
  const myConfetti = confetti.create(canvasEl.value, { resize: true })

  const originX = 0.5
  const originY = 0.5

  myConfetti({
    particleCount: 100,
    spread: 120,
    origin: { x: originX, y: originY },
    startVelocity: 25,
    gravity: 0.6,
    scalar: 1.2,
    colors: ['#ff4fa1', '#ff6b9d', '#ff8fb3', '#ffb3d1']
  })

  setTimeout(() => {
    myConfetti({
      particleCount: 50,
      spread: 80,
      origin: { x: originX, y: originY },
      startVelocity: 35,
      gravity: 0.4,
      scalar: 0.8,
      colors: ['#ffd700', '#ffed4e', '#fff59d']
    })
  }, 300)
}

onMounted(() => {
  // 只有今天狀態為 completed 才允許停留在完成頁
  const st = getTodayStatus(user.profile?.id)  // ⬅️ 改
  if (st !== 'completed') {
    router.replace(st === 'accepted' ? '/challenges/play' : '/')
    return
  }

  // ✅ 新增：Pinia 保險設 completed 並處理 streak（每日只+1）
  if (user.profile) {
    user.setTodayStatus('completed')
    user.markCompletedToday()
  }

  fire()
  intervalId = setInterval(fire, 2000)
})

onBeforeUnmount(() => {
  clearInterval(intervalId)
})

function resetToday() {
  // 清掉今天的完成/接取狀態（沿用你的 utils）
  resetState(user.profile.id)   // ⬅️ 改：帶 userId
  // ✅ 新增：Pinia 同步為 none
  user.setTodayStatus('none')

  // 回到（維持你的導頁）
  router.replace('/')
  // 如果想回挑戰進行頁，改成：router.push('/challenges/play')
}
</script>




<style scoped>
.done-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 100vh;
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  overflow: hidden;
  margin: 0;
  padding: 0;
  z-index: 500; /* 降低層級，確保低於導覽列的 1000 */
}

/* 修改 .content-wrap 樣式讓內容回到畫面正中間 */
.content-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%; /* 改回 50%，讓內容回到畫面正中間 */
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  z-index: 5;
  pointer-events: none; /* 讓canvas事件能穿透 */
}

h1 {
  font-size: 32px; /* 稍微增大字體 */
  font-weight: 700;
  color: #ff4fa1;
  z-index: 10;
  margin: 0;
  text-align: center;
  position: relative; /* 確保文字在煙花上方 */
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1); /* 添加陰影讓文字更突出 */
  pointer-events: auto; /* 允許文字被選取 */
}

.canvas {
  position: fixed; /* 改為fixed定位覆蓋整個視窗 */
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  pointer-events: none;
  z-index: 1; /* 保持在文字下方 */
}

.bottom {
  position: absolute; /* 改為絕對定位 */
  bottom: 0; /* 固定在頁面最下方 */
  left: 0;
  right: 0;
  padding-bottom: 40px;
  z-index: 10;
  width: 100%;
  display: flex;
  justify-content: center;
  flex-shrink: 0; /* 防止被壓縮 */
}

.reset-btn {
  padding: 14px 22px;
  border-radius: 12px;
  border: none;
  background: #444;
  color: #fff;
  cursor: pointer;
  font-size: 16px;
  pointer-events: auto; /* 確保按鈕可以點擊 */
}

.reset-btn:hover {
  background: #666;
}
</style>









