<script setup>
import { ref, onMounted } from "vue";

const testingMode = true; // 測試時 true，上線可改 false

const acceptedChallenge = ref(null);
const finishedToday = ref(false);

function loadState() {
  const saved = localStorage.getItem("acceptedChallenge");
  acceptedChallenge.value = saved ? JSON.parse(saved) : null;

  const finishedDate = localStorage.getItem("challengeFinishedDate");
  const today = new Date().toISOString().split("T")[0];
  finishedToday.value = finishedDate === today;
}

function resetChallenge() {
  localStorage.removeItem("acceptedChallenge");
  localStorage.removeItem("challengeFinishedDate");
  loadState();
  alert("已重置，回到未接受挑戰狀態。");
}

onMounted(loadState);
</script>

<template>
  <div class="challenges">
    <div class="head">
      <h2>我的挑戰</h2>

      <!-- 測試用工具列 -->
      <button v-if="testingMode" class="reset-btn" @click="resetChallenge">
        重置挑戰
      </button>
    </div>

    <!-- 今天完成過 -->
    <div v-if="finishedToday">
      <p>🎉 你今天已經完成挑戰了！明天再來新的挑戰吧！</p>
    </div>

    <!-- 還沒接受挑戰 -->
    <div v-else-if="!acceptedChallenge">
      <p>你目前還沒有挑戰，快回首頁接受一個吧！</p>
    </div>

    <!-- 進行中的挑戰 -->
    <router-link v-else to="/challenges/play" class="card-link">
      <div class="card">
        <!-- 如果没有coverUrl，使用默认图片 -->
        <img :src="acceptedChallenge.coverUrl || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop'" 
             alt="挑戰圖片" class="card-img" />
        <div class="card-content">
          <h3>{{ acceptedChallenge.level || '初阶' }}：{{ acceptedChallenge.title || '默认挑战标题' }}</h3>
          <p>{{ acceptedChallenge.description || '默认挑战描述' }}</p>
          <p><b>狀態：</b>進行中 🚀</p>
        </div>
      </div>
    </router-link>
  </div>
</template>

<style scoped>
.challenges { padding: 20px; }
.head { display:flex; align-items:center; gap:12px; }
.reset-btn {
  margin-left: auto;
  padding: 6px 12px; border-radius: 8px; border: 1px solid #ddd;
  background: #fff; cursor: pointer;
}
.reset-btn:hover { background:#f7f7f7; }
.card-link { text-decoration: none; color: inherit; }
.card { display:flex; align-items:center; background:#fff; border-radius:12px;
  box-shadow:0 4px 12px rgba(0,0,0,.08); overflow:hidden; max-width:800px; }
.card-img { width:300px; height:auto; object-fit:cover; background:#f0f0f0; }
.card-content { padding:20px; }
</style>