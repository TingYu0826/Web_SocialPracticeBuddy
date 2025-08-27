<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const testingMode = true;

const challenge = ref(null);
const experience = ref("");
const feeling = ref("");
const finished = ref(false);

onMounted(() => {
  const saved = localStorage.getItem("acceptedChallenge");
  if (saved) {
    challenge.value = JSON.parse(saved);
  } else {
    // 如果localStorage中没有数据，使用默认数据
    challenge.value = {
      id: 1,
      title: "主动和同学/同事聊天下 3 分钟",
      description: "关心他们今天过 得如何、最近在忙什么。",
      level: "初阶",
      coverUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"
    };
  }
});

function completeChallenge() {
  finished.value = true;
  // 測試中先不記錄完成日、不清挑戰（或依需要打開）
  // const today = new Date().toISOString().split("T")[0];
  // localStorage.setItem("challengeFinishedDate", today);
  // localStorage.removeItem("acceptedChallenge");
  alert("挑戰完成！👍");
  router.push("/challenges");
}

function resetChallenge() {
  localStorage.removeItem("acceptedChallenge");
  localStorage.removeItem("challengeFinishedDate");
  alert("已重置挑戰資料。");
  router.push("/challenges");
}
</script>

<template>
  <div class="challenge-detail">
    <div class="toolbar" v-if="testingMode">
      <button class="reset-btn" @click="resetChallenge">重置挑戰</button>
    </div>
    
    <h2>挑戰詳情</h2>

    <div v-if="!challenge">
      <p>沒有找到挑戰，請回首頁接受一個。</p>
    </div>

    <div v-else class="card">
      <img :src="challenge.coverUrl || 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop'" 
           class="card-img" />
      <div class="card-content">
        <h3>{{ challenge.level || '初阶' }}：{{ challenge.title || '默认挑战标题' }}</h3>
        <p>{{ challenge.description || '默认挑战描述' }}</p>

        <!-- 額外資訊 -->
        <p><b>狀態：</b>進行中 🚀</p>
        <p><b>目標：</b>完成後記得打勾！ ✅</p>
        
        <div v-if="!finished" class="actions">
          <button @click="completeChallenge">完成挑戰</button>
        </div>
        <div v-else>
          <p class="completed">🎉 挑戰已完成！</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.challenge-detail { padding: 20px; }
.toolbar { display:flex; justify-content:flex-end; }
.reset-btn {
  padding: 6px 12px; border-radius: 8px; border: 1px solid #ddd;
  background:#fff; cursor:pointer;
}
.reset-btn:hover { background:#f7f7f7; }
.card { display:flex; flex-direction:column; background:#fff; border-radius:12px;
  box-shadow:0 4px 12px rgba(0,0,0,.08); overflow:hidden; max-width:800px; }
.card-img { width:100%; height:250px; object-fit:cover; }
.card-content { padding:20px; }
.actions { margin-top: 20px; }
.completed { color: green; font-weight: bold; text-align: center; }
</style>