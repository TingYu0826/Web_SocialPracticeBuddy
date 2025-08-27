<template>
  <div class="play-wrap">
    <h1>挑戰：開啟對話</h1>

    <section class="block">
      <h2>任務</h2>
      <p>在公共場所（如咖啡廳或公園）與陌生人進行短對話。保持輕鬆友好，不必拘泥結果。</p>
    </section>

    <section class="block">
      <h2>小提示</h2>
      <p>從簡單的問候或稱讚開始。提出開放式問題以鼓勵回應，注意對方的肢體語言，並自然地結束對話。</p>
    </section>

    <section class="block">
      <h2>分享你的經驗</h2>
      <textarea
          v-model="note"
          placeholder="情況如何？學到了什麼？"
      />
    </section>

    <section class="block">
      <h2>感覺如何？</h2>
      <div class="feeling-btns">
        <button
            v-for="opt in feelings"
            :key="opt"
            :class="{ active: feeling === opt }"
            @click="feeling = opt"
            type="button"
        >
          {{ opt }}
        </button>
      </div>
    </section>

    <!-- 已完成提示（可留著做為保險訊息） -->
    <p v-if="status === 'completed'" class="done-text">已完成</p>

    <!-- 右下角操作區 -->
    <div class="actions">
      <button
          class="submit-btn"
          :class="{ disabled: !canSubmit || submitting }"
          :disabled="!canSubmit || submitting"
          @click="submit"
      >
        {{ submitting ? '提交中…' : '完成挑戰' }}
      </button>
    </div>
  </div>
</template>

<!--<script setup>-->
<!--import { ref, computed, onMounted } from 'vue'-->
<!--import { useRouter } from 'vue-router'-->
<!--import { getTodayStatus, setTodayStatus } from '../utils/challengeState'-->
<!--import { useUserStore } from '../stores/user.js'   // Pinia user-->
<!--import { useCommunityStore } from '../stores/community.js'  // ⬅️ 新增-->

<!--const router = useRouter()-->
<!--const user = useUserStore()-->
<!--const community = useCommunityStore()             // ⬅️ 新增-->

<!--/* 表單狀態 */-->
<!--const note = ref('')-->
<!--const feelings = ['我超勇', '還行啦', '超尷尬']-->
<!--const feeling = ref('')-->
<!--const submitting = ref(false)-->

<!--/* 今日狀態（none | accepted | completed） */-->
<!--const status = ref(getTodayStatus())-->

<!--/* 送出條件：有文字且已選感受 */-->
<!--const canSubmit = computed(() => note.value.trim().length > 0 && !!feeling.value)-->

<!--async function submit () {-->
<!--  if (!canSubmit.value || submitting.value) return-->
<!--  submitting.value = true-->
<!--  try {-->
<!--    // TODO: 串 API 上傳 { note: note.value, feeling: feeling.value }-->

<!--    // 原本的 utils 狀態維持-->
<!--    setTodayStatus('completed')-->
<!--    status.value = 'completed'-->

<!--    // ✅ 新增：Pinia 同步（含每日只加一次 streak）-->
<!--    user.markCompletedToday()-->
<!--    user.setTodayStatus(feeling.value)   // 把當下的情緒也記進 user-->

<!--    // ✅ 新增：推送到社群牆-->
<!--    community.addPost({-->
<!--      userId: user.profile.id,-->
<!--      nickname: user.profile.nickname || '我',-->
<!--      text: note.value.trim(),-->
<!--      // 轉成 mood key（brave/ok/awkward）-->
<!--      mood:-->
<!--          feeling.value === '我超勇' ? 'brave'-->
<!--              : feeling.value === '還行啦' ? 'ok'-->
<!--                  : 'awkward'-->
<!--    })-->

<!--    router.push('/challenges/done')-->
<!--  } finally {-->
<!--    submitting.value = false-->
<!--  }-->
<!--}-->

<!--onMounted(() => {-->
<!--  // 已完成就直接到完成頁；否則確保標成 accepted-->
<!--  if (status.value === 'completed') {-->
<!--    router.push('/challenges/done')-->
<!--    return-->
<!--  }-->
<!--  if (status.value !== 'accepted') {-->
<!--    // 原本的 utils 狀態維持-->
<!--    setTodayStatus('accepted')-->
<!--    status.value = 'accepted'-->

<!--    // ✅ 新增：Pinia 同步-->
<!--    user.setTodayStatus('accepted')-->
<!--  }-->
<!--})-->
<!--</script>-->

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getTodayStatus, setTodayStatus } from '../utils/challengeState'
import { useUserStore } from '../stores/user.js'
import { useCommunityStore } from '../stores/community.js'   // ⬅️ 新增

const router = useRouter()
const user = useUserStore()
const community = useCommunityStore()                        // ⬅️ 新增

/* 表單狀態 */
const note = ref('')
const feelings = ['我超勇', '還行啦', '超尷尬']
const feeling = ref('')
const submitting = ref(false)

/* 今日狀態（none | accepted | completed） */
const status = ref(getTodayStatus(user.profile?.id))          // ⬅️ 改

/* 送出條件：有文字且已選感受 */
const canSubmit = computed(() => note.value.trim().length > 0 && !!feeling.value)

async function submit () {
  if (!canSubmit.value || submitting.value) return
  submitting.value = true
  try {
    // TODO: 串 API 上傳 { note: note.value, feeling: feeling.value }

    // 原本的 utils 狀態維持
    setTodayStatus(user.profile?.id, 'completed')             // ⬅️ 改
    status.value = 'completed'

    // ✅ 更新 user streak & 情緒
    user.markCompletedToday()
    user.setTodayStatus('completed')  // 存回今天的感受

    // ✅ 新增：推送到社群牆
    community.addPost({
      userId: user.profile?.id || 'anon',
      nickname: user.profile?.nickname || '我',
      text: note.value.trim(),
      mood:
          feeling.value === '我超勇' ? 'brave'
              : feeling.value === '還行啦' ? 'ok'
                  : 'awkward'
    })

    router.push('/challenges/done')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  // 已完成就直接到完成頁；否則確保標成 accepted
  if (status.value === 'completed') {
    router.push('/challenges/done')
    return
  }
  if (status.value !== 'accepted') {
    setTodayStatus(user.profile?.id, 'accepted')              // ⬅️ 改
    status.value = 'accepted'
    user.setTodayStatus('accepted')
  }
})
</script>




<style scoped>
.play-wrap{
  max-width: 960px;
  margin: 0 auto;
  padding: 28px 20px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,.08);
}
h1{
  font-size: 28px;
  font-weight: 700;
  margin: 8px 0 20px;
}
.block{ 
  margin-bottom: 22px; 
  background: #fff;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,.05);
}
.block h2{
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 8px;
}
.block p{
  color: #444;
  line-height: 1.7;
  margin: 0;
}
textarea{
  width: 100%;
  min-height: 180px;
  resize: vertical;
  padding: 14px;
  font-size: 16px;
  border: 1px solid #ddd;
  border-radius: 12px;
  outline: none;
  background: #fff;
}
textarea:focus{
  border-color: #ff79a8;
  box-shadow: 0 0 0 3px rgba(255,121,168,.15);
}
.feeling-btns{
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.feeling-btns button{
  padding: 8px 16px;
  border: 1px solid #ccc;
  border-radius: 20px;
  background: #fff;
  cursor: pointer;
  font-size: 14px;
}
.feeling-btns button:hover{
  background: #f5f5f5;
}
.feeling-btns button.active{
  border-color: #ff79a8;
  background: #ffe4ee;
}

.actions{
  margin-top: 28px;
  display: flex;
  justify-content: flex-end;
  background: #fff;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,.05);
}
.submit-btn{
  padding: 12px 18px;
  border: none;
  border-radius: 12px;
  background: #ff79a8;
  color: #fff;
  font-size: 16px;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(255, 121, 168, .25);
  transition: transform .05s ease, opacity .2s ease;
}
.submit-btn:hover{ transform: translateY(-1px); }
.submit-btn.disabled{
  background: #ddd;
  box-shadow: none;
  cursor: not-allowed;
  opacity: .8;
}
</style>
